import type { Campaign } from "./types";
import { STANDARD_TICKER } from "./snow-presets";

/**
 * Campaigns on the CLASSIC sale look — the Hostinger-style red badge and
 * glossy % shapes the homepage ran for Black Friday / Cyber Week 2026. Kept
 * switchable; all disabled now that Christmas is running.
 *
 * New Year, Valentine's and Summer are TEMPLATES: `offer: null` means there is
 * no WHMCS promotion behind them yet, so activeCampaign() will never show
 * them. Create the promotion in WHMCS, add it to offers.ts, point `offer` at
 * it, set the dates, and they go live on their own.
 */
const GROUND =
  "bg-[radial-gradient(80%_60%_at_80%_110%,rgb(31_85_255/0.75)_0%,transparent_70%),radial-gradient(60%_50%_at_10%_115%,rgb(0_0_255/0.55)_0%,transparent_70%),linear-gradient(180deg,#000_0%,#020617_35%,#061433_70%,#0b2080_100%)]";

const SHAPES: Campaign["decorations"] = [
  { kind: "glossy-percent", tone: "dark", className: "left-1/2 top-[17%] ml-[250px] hidden w-[110px] rotate-[14deg] md:block lg:ml-[330px] lg:w-[130px] xl:ml-[420px] xl:w-[160px]", float: "float", seed: 1 },
  { kind: "glossy-percent", tone: "blue", className: "bottom-6 right-[5%] w-[130px] -rotate-[18deg] sm:bottom-8 sm:w-[170px] lg:right-[6%] lg:w-[200px] xl:right-[9%] xl:w-[240px]", float: "float-slow", seed: 2 },
  { kind: "glossy-percent", tone: "ghost", className: "bottom-8 left-[4%] hidden w-[140px] rotate-[24deg] opacity-80 sm:block lg:left-[6%] lg:w-[170px] xl:left-[10%] xl:w-[200px]", float: "float-slow", delay: "-4s", seed: 3 },
  { kind: "glossy-percent", tone: "red", className: "left-[9%] top-[30%] hidden w-[64px] -rotate-12 lg:block", float: "float", delay: "-2s", seed: 4 },
];

function classic(id: string, name: string, startsAt: string, offer: Campaign["offer"], enabled: boolean): Campaign {
  return {
    id,
    name,
    enabled,
    startsAt,
    offer,
    theme: "classic",
    background: GROUND,
    decorations: SHAPES,
    effect: { engine: "none" },
    cta: { label: "Claim deal", href: "/pricing" },
    ticker: {
      items: [`${name}: {pct} off`, ...STANDARD_TICKER],
      summary: `${name}: {pct} off your first payment on hosting, email and ConvoAI Pro. 30-day money-back guarantee, free migration.`,
    },
  };
}

export const BLACK_FRIDAY_2026 = classic("black-friday-2026", "Black Friday", "2026-10-31", "BLACK_FRIDAY", false);
export const CYBER_WEEK_2026 = classic("cyber-week-2026", "Cyber Week", "2026-11-30", "BLACK_FRIDAY", false);
export const NEW_YEAR_2027 = classic("new-year-2027", "New Year Sale", "2026-12-26", null, false);
export const VALENTINES_2027 = classic("valentines-2027", "Valentine's Sale", "2027-02-07", null, false);
export const SUMMER_2027 = classic("summer-2027", "Summer Sale", "2027-06-15", null, false);
