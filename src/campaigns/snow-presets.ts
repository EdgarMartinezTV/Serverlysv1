import type { SnowLayer } from "./types";

/**
 * Four planes of one snowfall, as a long lens sees it at night: a dense veil of
 * tiny distant flakes, the readable middle, a few large soft flakes close by,
 * and the rare out-of-focus disc drifting right past the camera.
 * Sprite indices: 0–1 dendrites, 2 plate, 3–4 aggregates, 5 clump, 6–7 grains.
 */
export const NIGHT_SNOW_LAYERS: SnowLayer[] = [
  {
    name: "background",
    plane: "back",
    perMegapixel: 520,
    size: [1.8, 4.2],
    speed: [20, 40],
    alpha: [0.3, 0.7],
    focus: 1,
    parallax: 0.35,
    sway: [4, 14],
    sprites: [6, 7, 5],
  },
  {
    name: "middle",
    plane: "back",
    perMegapixel: 190,
    size: [5, 13],
    speed: [40, 76],
    alpha: [0.6, 0.95],
    focus: 0,
    parallax: 0.7,
    sway: [10, 28],
    // Mostly aggregates and clumps: at this size a camera sees soft, irregular
    // flakes, not textbook stars. One crystal in nine.
    sprites: [3, 4, 5, 6, 7, 3, 4, 5, 0],
  },
  {
    name: "foreground",
    plane: "front",
    perMegapixel: 26,
    size: [18, 38],
    speed: [85, 140],
    alpha: [0.5, 0.85],
    focus: 2,
    parallax: 1.25,
    sway: [18, 44],
    sprites: [3, 4, 5, 2],
  },
  {
    name: "extreme",
    plane: "front",
    perMegapixel: 1.6,
    size: [70, 150],
    speed: [150, 230],
    alpha: [0.1, 0.22],
    focus: 3,
    parallax: 1.9,
    sway: [30, 70],
    sprites: [5],
  },
];

/** Midnight black under the nav, sinking into logo blue (#0000FF) at the foot. */
export const MIDNIGHT_BLUE_GROUND =
  "bg-[radial-gradient(80%_60%_at_80%_110%,rgb(31_85_255/0.75)_0%,transparent_70%),radial-gradient(60%_50%_at_10%_115%,rgb(0_0_255/0.6)_0%,transparent_70%),linear-gradient(180deg,#000_0%,#01040f_30%,#050f2e_62%,#0a1f86_100%)]";

export const STANDARD_TICKER = [
  "Hosting, email and ConvoAI Pro",
  "30-day money-back guarantee",
  "Free migration",
  "Renewal price shown before you buy",
];
