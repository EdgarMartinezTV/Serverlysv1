import { useId } from "react";
import type { CampaignDecoration } from "@/campaigns/types";

/**
 * Midnight Blue Christmas set pieces, drawn in code (house rule: no
 * AI-generated imagery; no stock assets to license, nothing to download —
 * every object is a few KB of SVG in the HTML and costs no request).
 *
 *   PineBranch  frosted spruce growing in from a top corner: navy needles with
 *               frost on the tips, snow along the upper side, warm-white lights
 *   Bauble      metallic electric blue · silver · clear glass, hung on a silver
 *               thread from the branch and swinging gently (CSS rotate)
 *   GiftBoxes   a blue box with a silver satin bow and a silver box with a blue
 *               ribbon, snow on the lids, a contact shadow on the ground
 *
 * PERFORMANCE: each SVG is static (rasterised once). Everything that moves —
 * bauble swing, light twinkle — is a transform/opacity animation on its own
 * small element, so it runs on the compositor and never re-rasterises the
 * thousands of needles. All motion stops under reduced motion.
 */

function rand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Pine branch ──────────────────────────────────────────────────────────── */

const VB_W = 420;
const VB_H = 300;

type Pt = [number, number];
type Stem = { p: [Pt, Pt, Pt, Pt]; needle: number; width: number };

function bez(s: Stem, t: number): { pt: Pt; tan: Pt } {
  const [a, b, c, d] = s.p;
  const u = 1 - t;
  const pt: Pt = [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
  const tx = 3 * u * u * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0]);
  const ty = 3 * u * u * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1]);
  const len = Math.hypot(tx, ty) || 1;
  return { pt, tan: [tx / len, ty / len] };
}

/** The branch, drawn growing in from the LEFT edge; the right one is mirrored. */
const STEMS: Stem[] = [
  { p: [[-30, 34], [110, 18], [250, 46], [404, 98]], needle: 30, width: 5 },
  { p: [[96, 36], [130, 70], [160, 110], [196, 150]], needle: 22, width: 2.6 },
  { p: [[214, 48], [246, 34], [282, 22], [318, 16]], needle: 20, width: 2.4 },
  { p: [[268, 62], [296, 92], [322, 122], [346, 160]], needle: 21, width: 2.4 },
  { p: [[30, 34], [44, 70], [52, 100], [58, 132]], needle: 20, width: 2.4 },
];

function buildBranch(seed: number) {
  const r = rand(seed);
  let back = "";
  let mid = "";
  let frost = "";
  let snow: { x: number; y: number; rx: number; ry: number; rot: number }[] = [];
  for (const [si, stem] of STEMS.entries()) {
    const steps = si === 0 ? 84 : 32;
    for (let i = 2; i < steps; i++) {
      const t = i / steps;
      const { pt, tan } = bez(stem, t);
      const taper = 0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.1));
      for (const side of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          // Needles sweep forward along the twig, both sides, some toward and
          // some away from the viewer (shorter on screen = foreshortened).
          const ang = Math.atan2(tan[1], tan[0]) + side * (0.55 + r() * 0.55);
          const len = stem.needle * taper * (k ? 0.55 + r() * 0.3 : 0.8 + r() * 0.35);
          const ex = pt[0] + Math.cos(ang) * len;
          const ey = pt[1] + Math.sin(ang) * len;
          // Integer, relative coordinates: these paths ship twice (HTML + RSC
          // payload), so every character counts.
          const x0 = Math.round(pt[0]);
          const y0 = Math.round(pt[1]);
          const seg = `M${x0} ${y0}l${Math.round(ex - x0)} ${Math.round(ey - y0)}`;
          if (k) back += seg;
          else mid += seg;
          // Hoar frost on the outer third of the needle.
          if (r() < 0.45) {
            const fx = Math.round(pt[0] + Math.cos(ang) * len * 0.62);
            const fy = Math.round(pt[1] + Math.sin(ang) * len * 0.62);
            frost += `M${fx} ${fy}l${Math.round(ex - fx)} ${Math.round(ey - fy)}`;
          }
        }
      }
      // Snow settles in broken, lumpy clumps on the upper side of the twig —
      // never one continuous roll.
      if (i % (si === 0 ? 3 : 4) === 0 && t > 0.06 && t < 0.9 && r() > 0.3) {
        const lumps = 1 + Math.floor(r() * 3);
        for (let q = 0; q < lumps; q++) {
          const rx = stem.needle * (0.16 + r() * 0.2) * taper * (si === 0 ? 1.25 : 1);
          snow.push({
            x: pt[0] + (r() - 0.5) * 10,
            y: pt[1] - stem.needle * 0.18 - r() * 4,
            rx,
            ry: rx * (0.45 + r() * 0.25),
            rot: (Math.atan2(tan[1], tan[0]) * 180) / Math.PI + (r() - 0.5) * 30,
          });
        }
      }
    }
  }
  snow = snow.filter((s) => s.x > -10);
  const stems = STEMS.map((s) => ({ d: `M${s.p[0].join(" ")}C${s.p[1].join(" ")} ${s.p[2].join(" ")} ${s.p[3].join(" ")}`, w: s.width }));
  // Light string: bulbs hang just under the main stem.
  const bulbs = [0.1, 0.22, 0.35, 0.48, 0.6, 0.72, 0.84].map((t, i) => {
    const { pt } = bez(STEMS[0], t);
    return { x: pt[0], y: pt[1] + 9 + (i % 2) * 4, dur: 3.6 + r() * 4.2, delay: -r() * 6 };
  });
  bulbs.push(
    ...[0.35, 0.7].map((t) => {
      const { pt } = bez(STEMS[1], t);
      return { x: pt[0] + 6, y: pt[1] + 4, dur: 4 + r() * 4, delay: -r() * 6 };
    }),
  );
  const wire = `M${bulbs
    .slice(0, 7)
    .map((b) => `${b.x.toFixed(1)} ${(b.y - 3).toFixed(1)}`)
    .join(" L")}`;
  return { back, mid, frost, snow, stems, bulbs, wire };
}

const BRANCHES = new Map<number, ReturnType<typeof buildBranch>>();
function branch(seed: number) {
  let b = BRANCHES.get(seed);
  if (!b) BRANCHES.set(seed, (b = buildBranch(seed)));
  return b;
}

const FROM: Record<string, string> = { sm: "hidden sm:block", md: "hidden md:block", lg: "hidden lg:block" };

export function PineBranch({ d }: { d: Extract<CampaignDecoration, { kind: "pine" }> }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const b = branch(d.seed);
  const mirror = d.side === "right";
  const xPct = (x: number) => (mirror ? 100 - (x / VB_W) * 100 : (x / VB_W) * 100);
  return (
    <div className={`absolute ${d.className}`}>
      <div className="relative">
        {/* Baubles hang BEHIND the branch they hang from. */}
        {d.ornaments?.map((o, i) => (
          <div
            key={i}
            className={`absolute -translate-x-1/2 ${o.from ? FROM[o.from] : ""}`}
            style={{ left: `${xPct((o.at[0] / 100) * VB_W)}%`, top: `${o.at[1]}%`, width: `${(o.size / VB_W) * 100}%` }}
          >
            <div className="xmas-sway origin-top" style={{ animationDuration: `${o.sway}s`, animationDelay: `${-i * 1.7}s` }}>
              <div className="mx-auto w-px bg-gradient-to-b from-white/30 via-[#cfd6e4]/80 to-[#cfd6e4]" style={{ paddingTop: `${(o.drop / o.size) * 100}%` }} />
              <Bauble style={o.style} seed={d.seed * 7 + i} />
            </div>
          </div>
        ))}

        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className={`relative block h-auto w-full overflow-visible ${mirror ? "-scale-x-100" : ""}`}>
          <defs>
            <radialGradient id={`sn${id}`} cx="0.45" cy="0.35" r="0.7">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.7" stopColor="#eef3ff" />
              <stop offset="1" stopColor="#b8cbf2" />
            </radialGradient>
          </defs>
          {/* Twigs */}
          <g fill="none" stroke="#1a1724" strokeLinecap="round">
            {b.stems.map((s, i) => (
              <path key={i} d={s.d} strokeWidth={s.w} />
            ))}
          </g>
          {/* Needles: far set darker, near set lit by the blue night */}
          <path d={b.back} stroke="#071a33" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          {/* Stroke on the group, not the path, so the <use> below can recolour it. */}
          <g stroke="#15385c" strokeWidth="1.6" strokeLinecap="round" fill="none">
            <path id={`nd${id}`} d={b.mid} />
          </g>
          {/* Blue night light on the near needles: the same path, reused. */}
          <use href={`#nd${id}`} stroke="#5f8bff" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.16" transform="translate(-0.6 -0.8)" />
          {/* Hoar frost */}
          <path d={b.frost} stroke="#dce8fb" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.55" />
          {/* Snow on top: shadow, then the drift */}
          <g fill="#0b2a8f" opacity="0.3">
            {b.snow.map((s, i) => (
              <ellipse key={i} cx={s.x + 0.8} cy={s.y + 2.4} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot} ${s.x} ${s.y})`} />
            ))}
          </g>
          <g fill={`url(#sn${id})`}>
            {b.snow.map((s, i) => (
              <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} transform={`rotate(${s.rot} ${s.x} ${s.y})`} />
            ))}
          </g>
          {d.lights && (
            <>
              <path d={b.wire} fill="none" stroke="#2b2f3d" strokeWidth="0.9" opacity="0.9" />
              <g>
                {b.bulbs.map((l, i) => (
                  <g key={i}>
                    <circle cx={l.x} cy={l.y} r="3.4" fill="#fff4dc" />
                    <circle cx={l.x - 0.8} cy={l.y - 0.8} r="1.2" fill="#ffffff" />
                  </g>
                ))}
              </g>
            </>
          )}
        </svg>

        {/* Light glow: separate elements (never repaints the needles). Every other
            bulb breathes; the rest hold steady — fewer moving layers, and real
            strings are mostly steady anyway. */}
        {d.lights &&
          b.bulbs.map((l, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`pointer-events-none absolute aspect-square w-[11%] -translate-x-1/2 -translate-y-1/2 rounded-full ${i % 2 ? "xmas-glow-still" : "xmas-glow"}`}
              style={{ left: `${xPct(l.x)}%`, top: `${(l.y / VB_H) * 100}%`, ...(i % 2 ? {} : { animationDuration: `${l.dur}s`, animationDelay: `${l.delay}s` }) }}
            />
          ))}
      </div>
    </div>
  );
}

/* ── Baubles ──────────────────────────────────────────────────────────────── */

const BAUBLE: Record<"metallic-blue" | "silver" | "glass", { stops: [number, string, number][]; env: number }> = {
  "metallic-blue": {
    stops: [
      [0, "#d6e0ff", 1],
      [0.1, "#7aa2ff", 1],
      [0.3, "#1f55ff", 1],
      [0.55, "#0000e0", 1],
      [0.8, "#00007a", 1],
      [1, "#000028", 1],
    ],
    env: 0.55,
  },
  silver: {
    stops: [
      [0, "#ffffff", 1],
      [0.14, "#eef1f7", 1],
      [0.38, "#b7bfcd", 1],
      [0.65, "#626c80", 1],
      [0.88, "#262c39", 1],
      [1, "#0c0f17", 1],
    ],
    env: 0.6,
  },
  glass: {
    stops: [
      [0, "#ffffff", 0.06],
      [0.6, "#c9d8ff", 0.06],
      [0.86, "#c9d8ff", 0.18],
      [0.97, "#eef3ff", 0.62],
      [1, "#ffffff", 0.2],
    ],
    env: 0.35,
  },
};

export function Bauble({ style, seed }: { style: "metallic-blue" | "silver" | "glass"; seed: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const L = BAUBLE[style];
  const glass = style === "glass";
  const r = rand(seed);
  const warmX = 66 + r() * 8;
  return (
    <svg viewBox="0 -6 100 112" className="block h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id={`b${id}`} cx="0.36" cy="0.32" r="0.78">
          {L.stops.map(([o, c, a]) => (
            <stop key={o} offset={o} stopColor={c} stopOpacity={a} />
          ))}
        </radialGradient>
        {/* The blue ground reflected in the lower half. */}
        <linearGradient id={`v${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#3d6bff" stopOpacity="0" />
          <stop offset="0.85" stopColor="#5f8bff" stopOpacity={L.env} />
          <stop offset="1" stopColor="#9db6ff" stopOpacity={L.env * 0.6} />
        </linearGradient>
        {/* Fresnel rim. */}
        <radialGradient id={`r${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.82" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.96" stopColor="#fff" stopOpacity={glass ? 0.35 : 0.16} />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`h${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`w${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff1d6" stopOpacity="1" />
          <stop offset="0.4" stopColor="#ffd59a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd59a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`c${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5b6475" />
          <stop offset="0.3" stopColor="#f4f6fb" />
          <stop offset="0.55" stopColor="#a8b0c0" />
          <stop offset="0.8" stopColor="#e3e7ef" />
          <stop offset="1" stopColor="#4a5262" />
        </linearGradient>
      </defs>

      {/* Body */}
      <circle cx="50" cy="58" r="44" fill={`url(#b${id})`} />
      <circle cx="50" cy="58" r="44" fill={`url(#v${id})`} />
      {!glass && (
        // Horizon line every polished sphere carries.
        <path d="M8 63c14 9 70 9 84 0" fill="none" stroke="#000018" strokeOpacity="0.28" strokeWidth="5" strokeLinecap="round" />
      )}
      {glass && (
        <>
          {/* Light focused through the glass onto its far wall. */}
          <path d="M22 84c12 12 44 13 58-3-14 8-40 9-58 3Z" fill="#dfe8ff" opacity="0.55" />
          {/* A frosted snowflake etched into the glass. */}
          <g stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" fill="none" transform="translate(50 58)">
            {[0, 60, 120].map((a) => (
              <g key={a} transform={`rotate(${a})`}>
                <path d="M0 -15V15M0 -9l-4-4M0 -9l4-4M0 9l-4 4M0 9l4 4" />
              </g>
            ))}
          </g>
        </>
      )}
      <circle cx="50" cy="58" r="44" fill={`url(#r${id})`} />
      {/* Window highlight + pin-point specular */}
      <ellipse cx="33" cy="38" rx="13" ry="7.5" fill={`url(#h${id})`} transform="rotate(-38 33 38)" opacity={glass ? 0.85 : 0.7} />
      <circle cx="30" cy="34" r="2.4" fill="#fff" />
      {/* Warm reflection of the string lights */}
      <ellipse cx={warmX} cy="30" rx="5" ry="3.4" fill={`url(#w${id})`} />

      {/* Cap, loop, and a pinch of snow */}
      <circle cx="50" cy="-1" r="4" fill="none" stroke="#cfd6e4" strokeWidth="1.6" />
      <path d="M40 15h20l-1.5-12h-17Z" fill={`url(#c${id})`} />
      <path d="M43 4v10M47 4v10M51 4v10M55 4v10" stroke="#000" strokeOpacity="0.18" strokeWidth="0.8" />
      <ellipse cx="50" cy="3" rx="9" ry="2.4" fill="#ffffff" />
    </svg>
  );
}

/* ── Gift boxes ───────────────────────────────────────────────────────────── */

export function GiftBoxes({ d }: { d: Extract<CampaignDecoration, { kind: "gifts" }> }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const g = (n: string) => `${n}${id}`;
  return (
    <div className={`absolute ${d.className}`}>
      <svg viewBox="0 0 300 220" className="block h-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={g("bf")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3a6bff" />
            <stop offset="0.45" stopColor="#0000e0" />
            <stop offset="1" stopColor="#00008a" />
          </linearGradient>
          <linearGradient id={g("bs")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000096" />
            <stop offset="1" stopColor="#000040" />
          </linearGradient>
          <linearGradient id={g("bt")} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#6f97ff" />
            <stop offset="1" stopColor="#1f55ff" />
          </linearGradient>
          <linearGradient id={g("sf")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6f8fc" />
            <stop offset="0.5" stopColor="#bfc7d6" />
            <stop offset="1" stopColor="#7d879b" />
          </linearGradient>
          <linearGradient id={g("ss")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6c768a" />
            <stop offset="1" stopColor="#353c4b" />
          </linearGradient>
          <linearGradient id={g("st")} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d7dde8" />
          </linearGradient>
          {/* Silver satin: banded highlights like folded fabric. */}
          <linearGradient id={g("rib")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8e97aa" />
            <stop offset="0.25" stopColor="#f7f9fd" />
            <stop offset="0.5" stopColor="#b6bfcf" />
            <stop offset="0.75" stopColor="#ffffff" />
            <stop offset="1" stopColor="#7f899c" />
          </linearGradient>
          <linearGradient id={g("ribB")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0000a8" />
            <stop offset="0.35" stopColor="#5f8bff" />
            <stop offset="0.6" stopColor="#1f55ff" />
            <stop offset="1" stopColor="#00008a" />
          </linearGradient>
          <radialGradient id={g("sh")} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#000010" stopOpacity="0.65" />
            <stop offset="1" stopColor="#000010" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={g("sn")} cx="0.45" cy="0.3" r="0.7">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.75" stopColor="#f0f4ff" />
            <stop offset="1" stopColor="#b9cbf2" />
          </radialGradient>
        </defs>

        {/* Contact shadow */}
        <ellipse cx="150" cy="206" rx="150" ry="14" fill={`url(#${g("sh")})`} />

        {/* ── Big blue box ── */}
        <path d="M20 92 170 92 170 202 20 202Z" fill={`url(#${g("bf")})`} />
        <path d="M170 92 222 66 222 176 170 202Z" fill={`url(#${g("bs")})`} />
        <path d="M20 92 72 66 222 66 170 92Z" fill={`url(#${g("bt")})`} />
        {/* Lit top edge, warm from the string lights */}
        <path d="M20 92H170" stroke="#ffe7c2" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M170 92 222 66" stroke="#c9d8ff" strokeOpacity="0.5" strokeWidth="1" />
        {/* Ribbons */}
        <path d="M86 92h16v110H86Z" fill={`url(#${g("rib")})`} />
        <path d="M193 80l8-4v110l-8 4Z" fill="#8e97aa" />
        <path d="M86 92h16l52-26h-16Z" fill="#dfe4ee" />
        <path d="M43 81 193 81 199 78 49 78Z" fill="#c9d0dc" />
        {/* Snow on the lid */}
        <g fill={`url(#${g("sn")})`}>
          <ellipse cx="62" cy="82" rx="30" ry="7" />
          <ellipse cx="172" cy="73" rx="34" ry="6.5" />
          <ellipse cx="120" cy="86" rx="22" ry="5" />
          <ellipse cx="196" cy="70" rx="18" ry="4.5" />
        </g>
        {/* Bow */}
        <g>
          <path d="M120 78c-30-26-52-14-44 2 6 12 30 6 44-2Z" fill={`url(#${g("rib")})`} />
          <path d="M120 78c30-26 54-12 44 4-7 11-30 4-44-4Z" fill={`url(#${g("rib")})`} />
          <path d="M120 78c-22-14-36-12-36-4" fill="none" stroke="#7f899c" strokeWidth="1.2" opacity="0.6" />
          <path d="M120 78c22-14 38-10 36-2" fill="none" stroke="#7f899c" strokeWidth="1.2" opacity="0.6" />
          <path d="M116 82c-6 14-16 26-24 32l9 2c8-8 14-20 19-31Z" fill="#cfd6e3" />
          <path d="M124 82c6 14 14 26 20 34l-9 1c-6-8-12-21-15-31Z" fill="#aeb7c8" />
          <ellipse cx="120" cy="79" rx="8" ry="6" fill="#eef1f7" />
          <ellipse cx="118" cy="77" rx="3" ry="1.8" fill="#fff" />
          <ellipse cx="120" cy="73" rx="7" ry="2" fill="#ffffff" />
        </g>

        {/* ── Small silver box, in front ── */}
        <path d="M178 146 262 146 262 210 178 210Z" fill={`url(#${g("sf")})`} />
        <path d="M262 146 290 132 290 196 262 210Z" fill={`url(#${g("ss")})`} />
        <path d="M178 146 206 132 290 132 262 146Z" fill={`url(#${g("st")})`} />
        <path d="M214 146h11v64h-11Z" fill={`url(#${g("ribB")})`} />
        <path d="M214 146h11l28-14h-11Z" fill="#1f55ff" />
        <path d="M192 140 276 140 280 138 196 138Z" fill="#0000d4" />
        <path d="M274 139l5-2.5v64l-5 2.5Z" fill="#00009a" />
        <g fill={`url(#${g("sn")})`}>
          <ellipse cx="200" cy="141" rx="18" ry="4" />
          <ellipse cx="262" cy="136" rx="20" ry="3.8" />
        </g>
        <path d="M232 139c-14-14-28-6-22 2 4 5 15 2 22-2Z" fill={`url(#${g("ribB")})`} />
        <path d="M232 139c14-14 30-6 22 2-4 5-15 2-22-2Z" fill={`url(#${g("ribB")})`} />
        <ellipse cx="232" cy="139.5" rx="4.5" ry="3.5" fill="#3d6bff" />
        {/* Blue ground bounce on the front faces */}
        <path d="M20 180H170V202H20Z" fill="#5f8bff" opacity="0.18" />
        <path d="M178 196h84v14h-84Z" fill="#5f8bff" opacity="0.22" />
      </svg>
    </div>
  );
}
