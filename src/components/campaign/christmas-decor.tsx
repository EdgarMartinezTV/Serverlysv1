import { useId } from "react";
import Image from "next/image";
import pineLights from "./pine-lights.json";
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

/*
 * 2026-12-24 (Edgar: "something more real"): the branch is a rendered image of
 * a procedural frosted blue spruce — ~30,000 individually shaded needles,
 * bark, snow drifts, hoar frost, a defocused far branch and a string of warm
 * bulbs. Drawn in code by scripts/xmas-pine (pine.html + render.mjs), not AI
 * and not a photo; re-run that script to change it. Rendered once to WebP
 * (~125 KB each) because drawing 30k needles in the visitor's browser would
 * cost far more than the download. The bulbs' positions come out of the same
 * render (pine-lights.json) so the twinkling glows sit exactly on them.
 */
const VB_W = 420;
const VB_H = 300;
const LIGHTS = pineLights as unknown as Record<string, [number, number][]>;

const FROM: Record<string, string> = { sm: "hidden sm:block", md: "hidden md:block", lg: "hidden lg:block" };

export function PineBranch({ d }: { d: Extract<CampaignDecoration, { kind: "pine" }> }) {
  const mirror = d.side === "right";
  const xPct = (x: number) => (mirror ? 100 - (x / VB_W) * 100 : (x / VB_W) * 100);
  const bulbs = LIGHTS[String(d.seed)] ?? LIGHTS["5"];
  const r = rand(d.seed);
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

        <Image
          src={`/campaign/pine-${d.seed}.webp`}
          alt=""
          width={840}
          height={600}
          sizes="(min-width: 1280px) 420px, (min-width: 1024px) 360px, 300px"
          className={`relative block h-auto w-full select-none ${mirror ? "-scale-x-100" : ""}`}
          draggable={false}
          unoptimized
        />

        {/* Light glow: separate elements (never repaints the branch). Every
            other bulb breathes; the rest hold steady. */}
        {d.lights &&
          bulbs.map(([x, y], i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`pointer-events-none absolute aspect-square w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full ${i % 2 ? "xmas-glow-still" : "xmas-glow"}`}
              style={{ left: `${xPct(x)}%`, top: `${(y / VB_H) * 100}%`, ...(i % 2 ? {} : { animationDuration: `${(3.6 + r() * 4.2).toFixed(1)}s`, animationDelay: `${(-r() * 6).toFixed(1)}s` }) }}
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
    <svg viewBox="0 -6 100 112" className="block h-auto w-full overflow-visible" aria-hidden="true" data-snow-land="bauble">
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
        <linearGradient id={`sn${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#f1f5ff" />
          <stop offset="1" stopColor="#b9cbf0" />
        </linearGradient>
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

      {/* Snow settled on the crown. Grows as flakes land (hero-snow.tsx sets
          --snow on the svg); a cool underside, a white body. */}
      <g className="snow-cap">
        <path d="M16 30.5C16 24 20 19 25 16.5C27 12 31 9.5 35 9C38 7 42 6.5 45 7L55 7C58 6.5 62 7 65 9C69 9.5 73 12 75 16.5C80 19 84 24 84 30.5A44 44 0 0 0 16 30.5Z" fill={`url(#sn${id})`} />
      </g>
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
      <svg viewBox="0 0 300 220" className="block h-auto w-full overflow-visible" aria-hidden="true" data-snow-land="gifts">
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
        {/* Snow on the lid: a settled blanket over the whole top (with a soft
            overhang on the front edge), then heaps that grow as flakes land. */}
        <path d="M17 93C30 84 56 68 72 61C110 57 160 59 224 62C214 74 192 86 172 94C160 99 150 95 138 97C120 99 104 95 88 98C70 100 54 95 40 97C30 98 22 97 17 93Z" fill="#7d97cf" opacity="0.6" transform="translate(0 2.2)" />
        <path d="M17 93C30 84 56 68 72 61C110 57 160 59 224 62C214 74 192 86 172 94C160 99 150 95 138 97C120 99 104 95 88 98C70 100 54 95 40 97C30 98 22 97 17 93Z" fill={`url(#${g("sn")})`} />
        <g className="snow-cap" fill={`url(#${g("sn")})`}>
          <path d="M28 90C34 74 62 66 86 70C98 74 100 84 96 90Z" />
          <path d="M140 84C142 68 168 58 196 61C214 63 220 72 212 80C196 88 160 90 140 84Z" />
          <path d="M94 74C100 62 122 58 140 62C150 66 150 74 142 78C126 82 104 82 94 74Z" />
          <path d="M60 64C70 56 92 54 104 58C108 62 102 66 90 67C76 68 64 68 60 64Z" />
          <path d="M150 62C164 55 190 54 208 57C214 60 208 64 194 64C176 65 158 66 150 62Z" />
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
        <path d="M176 147C186 140 198 133 206 129C230 127 260 127 292 130C286 138 274 144 263 148C252 151 240 148 228 150C214 152 200 149 188 151C182 151 178 150 176 147Z" fill="#7d97cf" opacity="0.55" transform="translate(0 1.8)" />
        <path d="M176 147C186 140 198 133 206 129C230 127 260 127 292 130C286 138 274 144 263 148C252 151 240 148 228 150C214 152 200 149 188 151C182 151 178 150 176 147Z" fill={`url(#${g("sn")})`} />
        <g className="snow-cap" fill={`url(#${g("sn")})`}>
          <path d="M184 146C188 134 206 128 222 132C228 136 226 143 220 146Z" />
          <path d="M240 140C244 128 266 124 284 128C290 132 284 140 272 143C260 145 248 145 240 140Z" />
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
