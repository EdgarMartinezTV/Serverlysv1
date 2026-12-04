import type { Campaign } from "./types";
import { MIDNIGHT_BLUE_GROUND, NIGHT_SNOW_LAYERS, STANDARD_TICKER } from "./snow-presets";

/**
 * Winter Sale — built 2026-12-04, then superseded the same day by the
 * Christmas Sale (christmas.ts) on Edgar's brief. Kept as a ready theme:
 * set `enabled: true` (and put it ahead of Christmas in CAMPAIGNS) to run it.
 */
export const WINTER_SALE: Campaign = {
  id: "winter-sale-2026",
  name: "Winter Sale",
  enabled: false,
  startsAt: "2026-12-01",
  offer: "BLACK_FRIDAY",
  theme: "winter",
  background: MIDNIGHT_BLUE_GROUND,
  decorations: [
    { kind: "ice-percent", tone: "deep", className: "left-1/2 top-[17%] ml-[250px] hidden w-[110px] rotate-[14deg] md:block lg:ml-[330px] lg:w-[130px] xl:ml-[420px] xl:w-[160px]", float: "float", snowCap: true, glintEvery: 11, seed: 3 },
    { kind: "ice-percent", tone: "clear", className: "bottom-6 right-[5%] w-[130px] -rotate-[18deg] sm:bottom-8 sm:w-[170px] lg:right-[6%] lg:w-[200px] xl:right-[9%] xl:w-[240px]", float: "float-slow", snowCap: true, glintEvery: 8, seed: 7 },
    { kind: "ice-percent", tone: "frost", className: "bottom-8 left-[4%] hidden w-[140px] rotate-[24deg] opacity-85 sm:block lg:left-[6%] lg:w-[170px] xl:left-[10%] xl:w-[200px]", float: "float-slow", delay: "-4s", snowCap: true, glintEvery: 13, seed: 11 },
    { kind: "ice-percent", tone: "shard", className: "left-[9%] top-[30%] hidden w-[64px] -rotate-12 lg:block", float: "float", delay: "-2s", glintEvery: 9, seed: 19 },
  ],
  effect: {
    engine: "snow",
    density: 1,
    wind: { base: 9, gust: 26, gustEvery: [6, 15] },
    lighting: {
      groundTint: [0.42, 0.58, 1.0],
      key: { x: 0.5, y: -0.08, radius: 0.62, strength: 0.55 },
      mist: { height: 0.42, strength: 0.22, tint: [0.78, 0.85, 1.0] },
    },
    textClearance: 0.6,
    layers: NIGHT_SNOW_LAYERS,
  },
  cta: { label: "Claim deal", href: "/pricing" },
  ticker: {
    items: ["Winter Sale: {pct} off", ...STANDARD_TICKER],
    summary: "Winter Sale: {pct} off your first payment on hosting, email and ConvoAI Pro. 30-day money-back guarantee, free migration.",
  },
};
