import { BLACK_FRIDAY } from "@/data/pricing";
import type { OfferKey } from "./types";

/**
 * The only bridge between campaigns and money. Each entry mirrors a WHMCS
 * promotion that already exists; a campaign names one by key. To run a new
 * sale, create the promotion in WHMCS first, mirror it in data/pricing.ts,
 * then add it here.
 */
/** `ends`: last valid day (inclusive), or null while the promotion has no expiry. */
export type Offer = { pct: number; ends: string | null; code: string };

export const OFFERS: Record<OfferKey, Offer> = {
  // WHMCS promotion BLACKFRIDAY: 37% off the first payment, no end date (2026-12-04).
  BLACK_FRIDAY: { pct: BLACK_FRIDAY.pct, ends: BLACK_FRIDAY.ends, code: BLACK_FRIDAY.code },
};
