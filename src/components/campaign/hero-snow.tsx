"use client";

import { useEffect, useRef } from "react";

/**
 * Hero snowfall that LANDS (2026-12-24, Edgar: snow should fall onto the
 * baubles and the other hero objects, "snowing on top of them").
 *
 * One 2-D canvas over the hero. Flakes fall with depth (size, speed, opacity),
 * sway and a gusting breeze. Any object marked `data-snow-land="<kind>"` is a
 * landing target: a near flake that reaches its upper surface stops there,
 * stays as a bright speck that slowly melts into the drift, and feeds that
 * object's snow cap — the engine raises `--snow` (0.4 → 1) on the element
 * and the caps drawn inside it (`.snow-cap`, globals.css) grow with it. So
 * the longer you watch, the more snow sits on the baubles, the gift lids and
 * the ice %. Small, far flakes fall past (they are "behind" the objects).
 *
 * Surfaces are described in each object's own viewBox units (SURFACES below)
 * and mapped through the element's live box every frame, so they follow the
 * swinging baubles and the floating %.
 *
 * COST: ~150 sprites drawn with drawImage, no per-frame allocation, a handful
 * of getBoundingClientRect reads. Starts after the load event, idles when the
 * hero is off screen or the tab is hidden. Off for reduced motion and Save-Data.
 */

type Poly = [number, number][];
type Surface = { vb: [number, number, number, number]; polys: Poly[] };

const arcBand = (cx: number, cy: number, r0: number, r1: number, from: number, to: number): Poly => {
  const outer: Poly = [];
  const inner: Poly = [];
  for (let d = from; d <= to; d += 6) {
    const a = (d * Math.PI) / 180;
    outer.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]);
    inner.unshift([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0]);
  }
  return [...outer, ...inner];
};

const SURFACES: Record<string, Surface> = {
  // Crown of the sphere (r 44 at 50,58) plus the top of the metal cap.
  bauble: {
    vb: [0, -6, 100, 112],
    polys: [arcBand(50, 58, 40, 47, -140, -40), [[41, 1], [59, 1], [59, 4], [41, 4]]],
  },
  // The two lids, seen from above: a flake lands anywhere across the face.
  gifts: {
    vb: [0, 0, 300, 220],
    polys: [
      [[20, 92], [72, 66], [222, 66], [170, 92]],
      [[178, 146], [206, 132], [290, 132], [262, 146]],
    ],
  },
  // The tops of the two rings of the %.
  ice: {
    vb: [-10, -10, 230, 230],
    polys: [arcBand(58, 56, 40, 47, -155, -25), arcBand(142, 144, 40, 47, -155, -25)],
  },
};

/** Top and bottom of a polygon along the vertical line x, or null. */
function span(poly: Poly, x: number): [number, number] | null {
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i];
    const [x2, y2] = poly[(i + 1) % poly.length];
    if ((x < x1) === (x < x2)) continue;
    const y = y1 + ((x - x1) / (x2 - x1)) * (y2 - y1);
    if (y < lo) lo = y;
    if (y > hi) hi = y;
  }
  return lo === Infinity ? null : [lo, hi];
}

type Flake = { x: number; y: number; r: number; z: number; v: number; phase: number; sway: number; depth: number };
type Settled = { t: number; vx: number; vy: number; r: number; born: number };
type Target = { el: Element; s: Surface; level: number; shown: number; box: DOMRect | null };

const SETTLE_LIFE = 9; // seconds a landed speck stays visible
const LEVEL_START = 0.4;

export function HeroSnow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Soft flake sprite, drawn once.
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    {
      const g = sprite.getContext("2d")!;
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.45, "rgba(255,255,255,0.9)");
      grad.addColorStop(0.75, "rgba(235,242,255,0.35)");
      grad.addColorStop(1, "rgba(235,242,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
    }

    let W = 0;
    let H = 0;
    let dpr = 1;
    const flakes: Flake[] = [];
    let settled: Settled[] = [];
    const targets: Target[] = [];

    const spawn = (f: Partial<Flake> = {}, top = false): Flake => {
      const z = Math.random() ** 1.6; // most flakes are far and small
      return {
        x: Math.random() * W,
        y: top ? -10 - Math.random() * 40 : Math.random() * H,
        r: 0.7 + z * 3.4,
        z,
        v: 26 + z * 62 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
        sway: 6 + Math.random() * 18,
        depth: Math.random(),
        ...f,
      };
    };

    const resize = () => {
      const b = host.getBoundingClientRect();
      W = b.width;
      H = b.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      const want = Math.round(Math.min(220, Math.max(70, (W * H) / 9000)));
      while (flakes.length < want) flakes.push(spawn());
      flakes.length = want;
    };

    const findTargets = () => {
      const seen = new Set<Element>(targets.map((t) => t.el));
      for (const el of host.querySelectorAll("[data-snow-land]")) {
        const s = SURFACES[(el as HTMLElement).dataset.snowLand ?? ""];
        if (s && !seen.has(el)) targets.push({ el, s, level: LEVEL_START, shown: LEVEL_START, box: null });
      }
    };

    resize();
    findTargets();
    // Decorations are client-rendered after this; pick them up when they appear.
    const mo = new MutationObserver(findTargets);
    mo.observe(host, { childList: true, subtree: true });
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let running = true;
    let onScreen = true;
    let raf = 0;
    let last = performance.now();
    let clock = 0;

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      const hb = host.getBoundingClientRect();
      for (const t of targets) {
        if (!t.el.isConnected) { t.box = null; continue; }
        const b = t.el.getBoundingClientRect();
        t.box = b.width > 0 ? new DOMRect(b.left - hb.left, b.top - hb.top, b.width, b.height) : null;
      }
      const wind = 10 + Math.sin(clock * 0.21) * 9 + Math.sin(clock * 0.53 + 1.3) * 5;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const py = f.y;
        f.y += f.v * dt;
        f.x += (wind * (0.5 + f.z) + Math.cos(clock * 1.3 + f.phase) * f.sway * 0.6) * dt;
        if (f.x < -20) f.x += W + 40;
        else if (f.x > W + 20) f.x -= W + 40;

        // Near flakes can land on an object's upper surface.
        if (f.z > 0.32) {
          for (const t of targets) {
            const b = t.box;
            if (!b || f.x < b.left || f.x > b.right || f.y < b.top - 4 || py > b.bottom) continue;
            const [mx, my, vw, vh] = t.s.vb;
            const vx = mx + ((f.x - b.left) / b.width) * vw;
            let hit = false;
            for (const poly of t.s.polys) {
              const sp = span(poly, vx);
              if (!sp) continue;
              const vy = sp[0] + f.depth * (sp[1] - sp[0]);
              const sy = b.top + ((vy - my) / vh) * b.height;
              if (py <= sy && f.y >= sy) {
                settled.push({ t: targets.indexOf(t), vx, vy, r: f.r * 0.85, born: clock });
                // Small objects fill up as fast as big ones: scale by width.
                t.level = Math.min(1, t.level + (f.r * 1.1) / b.width);
                hit = true;
                break;
              }
            }
            if (hit) {
              Object.assign(f, spawn({}, true));
              break;
            }
          }
        }
        if (f.y > H + 10) Object.assign(f, spawn({}, true));

        const a = 0.35 + f.z * 0.6;
        const s = f.r * 2.6;
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, f.x - s / 2, f.y - s / 2, s, s);
      }

      // Landed specks: bright on contact, melting into the drift.
      if (settled.length > 500) settled = settled.slice(-500);
      let keep = 0;
      for (const p of settled) {
        const age = clock - p.born;
        if (age > SETTLE_LIFE) continue;
        settled[keep++] = p;
        const t = targets[p.t];
        const b = t?.box;
        if (!b) continue;
        const [mx, my, vw, vh] = t.s.vb;
        const x = b.left + ((p.vx - mx) / vw) * b.width;
        const y = b.top + ((p.vy - my) / vh) * b.height;
        const k = age / SETTLE_LIFE;
        ctx.globalAlpha = (1 - k) * 0.95;
        const s = p.r * 2.4 * (1 + k * 0.4);
        ctx.drawImage(sprite, x - s / 2, y - s * 0.38, s, s * 0.75);
      }
      settled.length = keep;
      ctx.globalAlpha = 1;

      // Let the caps catch up in visible steps (no style write every frame).
      for (const t of targets) {
        if (t.level - t.shown >= 0.01) {
          t.shown = t.level;
          (t.el as HTMLElement | SVGElement).style.setProperty("--snow", t.shown.toFixed(3));
        }
      }

      if (running && onScreen) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf && running && onScreen) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      kick();
    });
    io.observe(host);
    const onVis = () => {
      running = document.visibilityState === "visible";
      kick();
    };
    document.addEventListener("visibilitychange", onVis);

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      canvas.style.opacity = "1";
      kick();
    };
    const timer = window.setTimeout(start, document.readyState === "complete" ? 600 : 1500);
    window.addEventListener("load", start, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
      if (raf) cancelAnimationFrame(raf);
      mo.disconnect();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-0 transition-opacity duration-[1500ms]"
    />
  );
}
