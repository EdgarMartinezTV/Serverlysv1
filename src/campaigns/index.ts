import type { ActiveCampaign, Campaign } from "./types";
import { OFFERS } from "./offers";
import { CHRISTMAS_SALE } from "./christmas";
import { WINTER_SALE } from "./winter-sale";
import { BLACK_FRIDAY_2026, CYBER_WEEK_2026, NEW_YEAR_2027, VALENTINES_2027, SUMMER_2027 } from "./classic";

export type { ActiveCampaign, Campaign } from "./types";

/**
 * Every seasonal campaign, in priority order. The first one that is enabled,
 * has a live offer, and is inside its dates wins; none → evergreen hero.
 */
export const CAMPAIGNS: Campaign[] = [
  CHRISTMAS_SALE,
  WINTER_SALE,
  CYBER_WEEK_2026,
  BLACK_FRIDAY_2026,
  NEW_YEAR_2027,
  VALENTINES_2027,
  SUMMER_2027,
];

/** "{pct}" → "37%". (No "{ends}": the offer is open-ended since 2026-12-04.) */
export function fillOffer(s: string, c: ActiveCampaign): string {
  return s.replaceAll("{pct}", `${Math.round(c.discountPct * 100)}%`);
}

/**
 * The campaign running on `now` (UTC calendar day, same rule as
 * blackFridayActive()). The homepage revalidates hourly (app/(en)/page.tsx),
 * so campaigns switch on and off by themselves without a deploy.
 *
 * SITE_CAMPAIGN (server env) overrides the dates for previews and emergencies:
 * a campaign id forces that campaign (still needs an offer), "none" forces the
 * evergreen hero.
 */
export function activeCampaign(now: Date = new Date()): ActiveCampaign | null {
  const force = process.env.SITE_CAMPAIGN;
  if (force === "none") return null;
  const day = now.toISOString().slice(0, 10);
  for (const c of CAMPAIGNS) {
    if (!c.offer) continue;
    const offer = OFFERS[c.offer];
    const live = force ? c.id === force : c.enabled && c.startsAt <= day && (offer.ends === null || day <= offer.ends);
    if (live) return { ...c, discountPct: offer.pct, endsAt: offer.ends };
  }
  return null;
}
