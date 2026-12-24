import type { Campaign } from "./types";
import { MIDNIGHT_BLUE_GROUND, NIGHT_SNOW_LAYERS, STANDARD_TICKER } from "./snow-presets";

/**
 * Christmas Sale — "Midnight Blue Christmas", 2026-12-04 (Edgar's brief).
 * Brand blue, midnight, navy, white; silver, ice, frosted glass and a little
 * warm-white light. No red, no green, no cartoon art: every object is drawn in
 * code (house rule: no AI-generated imagery).
 *
 * ⚠ SAME OFFER: WHMCS promotion BLACKFRIDAY (37% off the first payment, last
 * day Dec 7). The Christmas look does not extend it. Running a Christmas Sale
 * past Dec 7 needs Edgar's approval and a WHMCS change first.
 *
 * COMPOSITION (desktop): ornaments hanging on threads in both top corners with
 * a swag of warm lights (pine branches dropped 2026-12-24); gifts bottom-left; one ice % bottom-right. The centre column
 * stays clean for the offer. Mobile keeps one light swag, one bauble, the gifts and
 * the % — smaller.
 */
export const CHRISTMAS_SALE: Campaign = {
  id: "christmas-sale-2026",
  name: "Christmas Sale",
  eyebrow: "The season of savings",
  enabled: true,
  startsAt: "2026-12-04",
  offer: "BLACK_FRIDAY",
  theme: "christmas",
  background: MIDNIGHT_BLUE_GROUND,
  decorations: [
    {
      kind: "hanging",
      side: "left",
      lights: true,
      className: "left-0 top-[68px] hidden w-[300px] md:block lg:w-[360px] xl:w-[420px]",
      seed: 5,
      ornaments: [
        { style: "snowflake", x: 9, drop: 40, size: 46, sway: 5.8, far: true, from: "lg" },
        { style: "metallic-blue", x: 24, drop: 120, size: 84, sway: 6.4 },
        { style: "glass", x: 44, drop: 62, size: 56, sway: 7.3, far: true, from: "lg" },
        { style: "silver", x: 60, drop: 168, size: 64, sway: 5.1, from: "lg" },
        { style: "snowflake", x: 80, drop: 92, size: 52, sway: 6.8 },
      ],
    },
    {
      kind: "hanging",
      side: "right",
      lights: true,
      className: "right-0 top-[60px] w-[210px] sm:top-[68px] sm:w-[280px] lg:w-[360px] xl:w-[420px]",
      seed: 9,
      ornaments: [
        { style: "silver", x: 14, drop: 70, size: 66, sway: 5.3 },
        { style: "snowflake", x: 32, drop: 150, size: 54, sway: 6.1, from: "md" },
        { style: "metallic-blue", x: 50, drop: 44, size: 48, sway: 7.6, far: true, from: "lg" },
        { style: "glass", x: 66, drop: 130, size: 78, sway: 7.1, from: "lg" },
        { style: "snowflake", x: 86, drop: 60, size: 40, sway: 5.5, far: true, from: "lg" },
      ],
    },
    { kind: "gifts", className: "bottom-4 left-[3%] w-[150px] sm:bottom-6 sm:w-[210px] lg:left-[5%] lg:w-[250px] xl:left-[8%] xl:w-[290px]", seed: 13 },
    {
      kind: "ice-percent",
      tone: "clear",
      className: "bottom-6 right-[4%] w-[110px] -rotate-[16deg] sm:bottom-8 sm:w-[160px] lg:right-[6%] lg:w-[190px] xl:right-[9%] xl:w-[220px]",
      float: "float-slow",
      snowCap: true,
      glintEvery: 9,
      seed: 7,
    },
  ],
  effect: {
    engine: "snow",
    density: 1,
    wind: { base: 8, gust: 24, gustEvery: [6, 15] },
    lighting: {
      groundTint: [0.42, 0.58, 1.0],
      key: { x: 0.5, y: -0.08, radius: 0.62, strength: 0.55 },
      // The string lights in the two branches.
      warm: [
        { x: 0.1, y: 0.16, radius: 0.32, strength: 0.32 },
        { x: 0.9, y: 0.16, radius: 0.32, strength: 0.32 },
      ],
      mist: { height: 0.42, strength: 0.22, tint: [0.78, 0.85, 1.0] },
    },
    textClearance: 0.6,
    layers: NIGHT_SNOW_LAYERS,
  },
  // Straight to the deal cards under the hero (homepage owns id="plans").
  cta: { label: "Claim deal", href: "#plans" },
  ticker: {
    items: ["Christmas Sale: {pct} off your first payment", "Free domain for 1 year with yearly plans", ...STANDARD_TICKER],
    summary: "Christmas Sale: {pct} off your first payment on hosting, email and ConvoAI Pro. 30-day money-back guarantee, free migration.",
  },
};
