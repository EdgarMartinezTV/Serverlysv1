import { useId } from "react";
import type { IceTone } from "@/campaigns/types";

/**
 * A % sign carved from ice, drawn in code (house rule: no AI-generated art).
 * Same geometry as GlossyPercent, rebuilt as a transparent solid:
 *
 *   caustic   blue light pooled under the object, where ice focuses it
 *   body      translucent extrusion: denser toward the back, like thick ice
 *   face      bright edges + clearer interior (glass edges catch more light)
 *   core      refracted light running through the middle of each stroke
 *   frost     fractal noise, clipped to the face (feTurbulence, rendered once)
 *   speculars rim light along the lit edges + two pin-point sparkles
 *   snow      a soft drift resting on the upward faces of the rings
 *   glint     a band of light that sweeps across now and then — a SEPARATE
 *             svg on its own compositor layer, so the frost filter beneath
 *             is never re-rasterised while it moves
 *
 * Decorative: callers wrap it aria-hidden.
 */

type Look = {
  side: string;
  sideOpacity: number;
  edge: [string, string, string];
  inner: [string, string, string];
  innerOpacity: [number, number, number];
  core: string;
  frost: number;
  rim: number;
  caustic: string;
};

const LOOKS: Record<IceTone, Look> = {
  // Clear blue ice, the hero piece.
  clear: {
    side: "#0b2fb0",
    sideOpacity: 0.2,
    edge: ["#ffffff", "#bcd2ff", "#5f8bff"],
    inner: ["#e9f1ff", "#6f98ff", "#1f55ff"],
    innerOpacity: [0.42, 0.16, 0.3],
    core: "#ffffff",
    frost: 0.1,
    rim: 0.9,
    caustic: "#3d6bff",
  },
  // Deep midnight ice beside the headline.
  deep: {
    side: "#000a3a",
    sideOpacity: 0.32,
    edge: ["#c9d9ff", "#3a5ccc", "#0b1a66"],
    inner: ["#5f7fd9", "#0d1d63", "#020824"],
    innerOpacity: [0.55, 0.6, 0.75],
    core: "#8fb0ff",
    frost: 0.08,
    rim: 0.95,
    caustic: "#1f55ff",
  },
  // Frosted, almost white, slightly out of focus at the bottom left.
  frost: {
    side: "#8fa6e6",
    sideOpacity: 0.16,
    edge: ["#ffffff", "#eef3ff", "#b6c8f5"],
    inner: ["#ffffff", "#dfe8ff", "#a9bdf0"],
    innerOpacity: [0.7, 0.55, 0.5],
    core: "#ffffff",
    frost: 0.26,
    rim: 0.8,
    caustic: "#9db6ff",
  },
  // Small clear shard, the accent (was sale red).
  shard: {
    side: "#2c56d6",
    sideOpacity: 0.18,
    edge: ["#ffffff", "#d4e2ff", "#7aa2ff"],
    inner: ["#ffffff", "#a9c2ff", "#3d6bff"],
    innerOpacity: [0.5, 0.25, 0.4],
    core: "#ffffff",
    frost: 0.06,
    rim: 1,
    caustic: "#5f8bff",
  },
};

function Strokes({ stroke, width, opacity }: { stroke: string; width: number; opacity?: number }) {
  return (
    <g fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" opacity={opacity}>
      <circle cx="58" cy="56" r="30" />
      <circle cx="142" cy="144" r="30" />
      <path d="M150 34 50 166" />
    </g>
  );
}

function rand(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/**
 * Snow resting on the top of a ring (outer radius 45): one closed path whose
 * inner edge hugs the ice and whose outer edge rises to a soft, slightly
 * uneven crest at the crown and thins to nothing at the sides.
 */
function capPath(cx: number, cy: number, r: () => number, maxH: number) {
  const from = -158;
  const to = -22;
  const p1 = r() * 6.28;
  const p2 = r() * 6.28;
  const outer: string[] = [];
  const inner: string[] = [];
  for (let deg = from; deg <= to; deg += 3) {
    const u = (deg - from) / (to - from);
    const a = (deg * Math.PI) / 180;
    // Low-frequency unevenness: wind-packed, not beaded.
    const wobble = 1 + 0.16 * Math.sin(u * 9 + p1) + 0.08 * Math.sin(u * 23 + p2);
    const h = maxH * Math.pow(Math.sin(Math.PI * u), 0.85) * wobble;
    outer.push(`${(cx + Math.cos(a) * (43 + h)).toFixed(2)} ${(cy + Math.sin(a) * (43 + h)).toFixed(2)}`);
    inner.unshift(`${(cx + Math.cos(a) * 41).toFixed(2)} ${(cy + Math.sin(a) * 41).toFixed(2)}`);
  }
  return `M${outer.join(" L")} L${inner.join(" L")} Z`;
}

export function IcePercent({ tone, snowCap = false, seed = 1, glintEvery = 0, glintDelay = 0 }: { tone: IceTone; snowCap?: boolean; seed?: number; glintEvery?: number; glintDelay?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const L = LOOKS[tone];
  const depth = 14;
  const r = rand(seed);
  const caps = snowCap ? [capPath(58, 56, r, 17), capPath(142, 144, r, 14)] : [];

  return (
    <div className="relative">
      <svg viewBox="-10 -10 230 230" className="block h-auto w-full overflow-visible" data-snow-land={snowCap ? "ice" : undefined}>
        <defs>
          <linearGradient id={`e${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={L.edge[0]} stopOpacity="0.95" />
            <stop offset="0.5" stopColor={L.edge[1]} stopOpacity="0.75" />
            <stop offset="1" stopColor={L.edge[2]} stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={`i${id}`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor={L.inner[0]} stopOpacity={L.innerOpacity[0]} />
            <stop offset="0.5" stopColor={L.inner[1]} stopOpacity={L.innerOpacity[1]} />
            <stop offset="1" stopColor={L.inner[2]} stopOpacity={L.innerOpacity[2]} />
          </linearGradient>
          <radialGradient id={`c${id}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={L.caustic} stopOpacity="0.55" />
            <stop offset="1" stopColor={L.caustic} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#f3f6ff" />
            <stop offset="1" stopColor="#a9bff2" />
          </linearGradient>
          <filter id={`f${id}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed={seed} result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.8 0 0 0 -1.2" result="speck" />
            <feComposite in="speck" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>

        {/* Caustic: light focused through the ice onto whatever is below. */}
        <ellipse cx="108" cy="214" rx="92" ry="12" fill={`url(#c${id})`} />

        {/* Body: translucent extrusion, denser toward the back. */}
        {Array.from({ length: depth }, (_, i) => {
          const o = depth - i;
          return (
            <g key={i} transform={`translate(${o * 0.9} ${o * 1.1})`}>
              <Strokes stroke={L.side} width={30} opacity={L.sideOpacity + (i / depth) * 0.06} />
            </g>
          );
        })}

        {/* Face: bright edges, then a clearer interior inside them. */}
        <Strokes stroke={`url(#e${id})`} width={30} />
        <Strokes stroke={`url(#i${id})`} width={21} />
        {/* Refracted core light. */}
        <g transform="translate(1.5 1.8)">
          <Strokes stroke={L.core} width={5} opacity={0.28} />
        </g>
        {/* Frost: fractal specks, clipped to the face. */}
        <g filter={`url(#f${id})`} opacity={L.frost}>
          <Strokes stroke="#fff" width={30} />
        </g>

        {/* Rim light along the lit edges. */}
        <g transform="translate(-4 -5)" opacity={L.rim} fill="none" stroke="#fff" strokeLinecap="round">
          <path d="M34 44a30 30 0 0 1 40-16" strokeWidth="2.6" />
          <path d="M118 132a30 30 0 0 1 40-16" strokeWidth="2.6" />
          <path d="M150 34 118 76" strokeWidth="2.2" />
        </g>
        {/* Pin-point sparkles. */}
        <g fill="#fff">
          <Sparkle x={41} y={30} s={7} />
          <Sparkle x={128} y={112} s={5} />
        </g>

        {/* Snow resting on top: a cold contact shadow, the drift, a lit crest. */}
        {caps.length > 0 && (
          <>
            <g className="snow-cap" fill="#0b2a8f" opacity="0.35" transform="translate(0.8 2.4)">
              {caps.map((d, i) => <path key={i} d={d} />)}
            </g>
            <g className="snow-cap" fill={`url(#s${id})`}>
              {caps.map((d, i) => <path key={i} d={d} />)}
            </g>
            <g className="snow-cap" filter={`url(#f${id})`} opacity="0.35">
              {caps.map((d, i) => <path key={i} d={d} fill="#fff" />)}
            </g>
          </>
        )}
      </svg>

      {glintEvery > 0 && (
        <svg viewBox="-10 -10 230 230" aria-hidden="true" className="absolute inset-0 block h-auto w-full overflow-visible [will-change:transform]">
          <defs>
            <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="230" height="230">
              <Strokes stroke="#fff" width={30} />
            </mask>
            <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g mask={`url(#m${id})`}>
            <g transform="rotate(18)">
            <rect
              className="ice-glint"
              x="-130"
              y="-60"
              width="56"
              height="340"
              fill={`url(#g${id})`}
              style={{ animationDuration: `${glintEvery}s`, animationDelay: `${glintDelay}s` }}
            />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}

function Sparkle({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      d={`M${x} ${y - s}C${x + s * 0.12} ${y - s * 0.12} ${x + s * 0.12} ${y - s * 0.12} ${x + s} ${y}C${x + s * 0.12} ${y + s * 0.12} ${x + s * 0.12} ${y + s * 0.12} ${x} ${y + s}C${x - s * 0.12} ${y + s * 0.12} ${x - s * 0.12} ${y + s * 0.12} ${x - s} ${y}C${x - s * 0.12} ${y - s * 0.12} ${x - s * 0.12} ${y - s * 0.12} ${x} ${y - s}Z`}
      opacity="0.9"
    />
  );
}
