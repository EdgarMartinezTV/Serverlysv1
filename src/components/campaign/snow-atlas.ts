/**
 * Procedural snow texture atlas, drawn once on an OffscreenCanvas (inside the
 * snow worker) and uploaded to the GPU. No image files: every crystal is generated from a seeded RNG, so the
 * shapes are irregular but identical on every visit (no flash of new shapes).
 *
 * Layout: 8 sprite families across × 3 focus rows down.
 *   row 0 sharp · row 1 soft (slight defocus) · row 2 out of focus
 * Families:
 *   0–1 stellar dendrites (six arms, side branches, broken symmetry)
 *   2   sector plate (hexagon with ridged sectors)
 *   3–4 aggregates: several crystals stuck together — what most large flakes
 *       on a cold night actually are, and what a camera sees
 *   5   rounded clump (soft, used for close defocused flakes)
 *   6–7 tiny irregular grains (the distant veil)
 */

export const ATLAS_COLS = 8;
export const ATLAS_ROWS = 3;
export const CELL = 128;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Ctx = OffscreenCanvasRenderingContext2D;

/** One six-armed crystal centred at the origin, radius r. */
function dendrite(ctx: Ctx, r: number, rand: () => number, weight: number) {
  const rot = rand() * Math.PI;
  for (let a = 0; a < 6; a++) {
    // Real crystals are never perfectly symmetric: each arm grows a little
    // differently and some side branches break off.
    const ang = rot + (a * Math.PI) / 3 + (rand() - 0.5) * 0.08;
    const len = r * (0.78 + rand() * 0.22);
    const cx = Math.cos(ang);
    const sy = Math.sin(ang);
    ctx.lineWidth = weight * (1.1 + rand() * 0.3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(cx * len, sy * len);
    ctx.stroke();
    const branches = 3 + Math.floor(rand() * 3);
    for (let b = 1; b <= branches; b++) {
      if (rand() < 0.12) continue;
      const t = (b / (branches + 1)) * (0.85 + rand() * 0.1);
      const bx = cx * len * t;
      const by = sy * len * t;
      const bl = len * (0.42 - t * 0.3) * (0.7 + rand() * 0.5);
      ctx.lineWidth = weight * (0.7 + rand() * 0.3);
      for (const side of [-1, 1]) {
        if (rand() < 0.08) continue;
        const ba = ang + side * (Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(ba) * bl, by + Math.sin(ba) * bl);
        ctx.stroke();
      }
    }
  }
  // Dense core where the arms meet.
  ctx.beginPath();
  ctx.arc(0, 0, weight * 1.4, 0, Math.PI * 2);
  ctx.fill();
}

function plate(ctx: Ctx, r: number, rand: () => number) {
  const rot = rand() * Math.PI;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = rot + (i * Math.PI) / 3;
    const rr = r * (0.9 + rand() * 0.1);
    ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const a = rot + (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.8;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = rot + (i * Math.PI) / 3;
    ctx[i ? "lineTo" : "moveTo"](Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.globalAlpha = 1;
}

/** Several crystals tangled together, with a soft body of fused ice. */
function aggregate(ctx: Ctx, r: number, rand: () => number) {
  const body = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.75);
  body.addColorStop(0, "rgba(255,255,255,0.55)");
  body.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.75, r * (0.55 + rand() * 0.2), rand() * Math.PI, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  const n = 6 + Math.floor(rand() * 5);
  for (let i = 0; i < n; i++) {
    ctx.save();
    const d = r * 0.5 * Math.sqrt(rand());
    const a = rand() * Math.PI * 2;
    ctx.translate(Math.cos(a) * d, Math.sin(a) * d);
    ctx.globalAlpha = 0.55 + rand() * 0.45;
    dendrite(ctx, r * (0.22 + rand() * 0.25), rand, 1.6);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

/** Irregular soft blob from overlapping lumps. */
function clump(ctx: Ctx, r: number, rand: () => number, lumps: number) {
  for (let i = 0; i < lumps; i++) {
    const d = r * 0.45 * rand();
    const a = rand() * Math.PI * 2;
    const x = Math.cos(a) * d;
    const y = Math.sin(a) * d;
    const lr = r * (0.35 + rand() * 0.35);
    const g = ctx.createRadialGradient(x, y, 0, x, y, lr);
    g.addColorStop(0, `rgba(255,255,255,${0.5 + rand() * 0.4})`);
    g.addColorStop(0.55, `rgba(255,255,255,${0.25 + rand() * 0.2})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, lr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFamily(ctx: Ctx, family: number) {
  const rand = rng(1013 + family * 7919);
  const r = CELL * 0.4;
  ctx.strokeStyle = "#fff";
  ctx.fillStyle = "#fff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  switch (family) {
    case 0:
      dendrite(ctx, r, rand, 3.2);
      break;
    case 1:
      dendrite(ctx, r * 0.92, rand, 4);
      break;
    case 2:
      plate(ctx, r * 0.8, rand);
      break;
    case 3:
    case 4:
      aggregate(ctx, r, rand);
      break;
    case 5:
      clump(ctx, r * 0.85, rand, 9);
      break;
    default:
      clump(ctx, r * 0.7, rand, 4);
  }
}

/**
 * Disc blur by averaging jittered copies with additive compositing — works in
 * every browser (ctx.filter is missing in older Safari).
 */
function blurInto(dst: Ctx, src: OffscreenCanvas, sx: number, dx: number, dy: number, radius: number) {
  const taps = 24;
  dst.save();
  dst.globalCompositeOperation = "lighter";
  dst.globalAlpha = 1 / taps;
  for (let i = 0; i < taps; i++) {
    // Golden-angle spiral: even coverage of the disc.
    const rr = radius * Math.sqrt((i + 0.5) / taps);
    const a = i * 2.39996;
    dst.drawImage(src, sx, 0, CELL, CELL, dx + Math.cos(a) * rr, dy + Math.sin(a) * rr, CELL, CELL);
  }
  dst.restore();
}

/** Builds the atlas in slices, calling `breathe` between them (no long task). */
export async function buildSnowAtlas(breathe: () => Promise<void>): Promise<OffscreenCanvas> {
  const sharp = new OffscreenCanvas(CELL * ATLAS_COLS, CELL);
  const s = sharp.getContext("2d")!;
  for (let f = 0; f < ATLAS_COLS; f++) {
    if (f === 4) await breathe();
    s.save();
    s.translate(f * CELL + CELL / 2, CELL / 2);
    drawFamily(s, f);
    s.restore();
  }

  const atlas = new OffscreenCanvas(CELL * ATLAS_COLS, CELL * ATLAS_ROWS);
  const a = atlas.getContext("2d")!;
  a.drawImage(sharp, 0, 0);
  for (let f = 0; f < ATLAS_COLS; f++) {
    if (f % 2 === 0) await breathe();
    blurInto(a, sharp, f * CELL, f * CELL, CELL, 3.5);
    blurInto(a, sharp, f * CELL, f * CELL, CELL * 2, 9);
  }
  sharp.width = sharp.height = 0;
  return atlas;
}
