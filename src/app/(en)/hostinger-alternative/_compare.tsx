import { SaleBar } from "@/components/campaign/sale-bar";
import { DealPlans } from "@/components/home/deal-plans";
import Link from "next/link";
import { HOSTINGER, HOSTINGER_WEB } from "@/data/competitor-pricing";
import { Container } from "@/components/ui/container";
import { Band, Heading, Pill, Stage, Tick } from "../hosting/_components/band";
import { Button } from "@/components/ui/button";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { pageMetadata, faqGraph } from "@/lib/seo";
import type { Faq } from "@/data/faqs";
import { billing } from "@/data/company";
import { breadcrumbTrail } from "@/data/routes";
import { bfPrice, blackFridayActive, groupById, formatPrice, saleMonthly } from "@/data/pricing";
import { designFromPrice, formatDesignPrice } from "@/data/design-plans";

/* Moved out of page.tsx (2026-12-06) so /hosting-alternatives can render the same sourced rows. */
export const PATH = "/hostinger-alternative";


/**
 * /hostinger-alternative — commercial-investigation page for "hostinger
 * alternative(s)".
 *
 * This is the one place the site names a competitor, and /hosting-alternatives
 * explains why it otherwise does not: the author picks the criteria and the
 * author always wins. The rules that make THIS page acceptable anyway:
 *
 *   1. Every Hostinger figure was read off hostinger.com on SOURCE_DATE and is
 *      printed with that date and its URL. A figure we could not read there is
 *      left out, not estimated. Re-verify before changing a number, and change
 *      SOURCE_DATE in the same edit.
 *   2. Hostinger wins rows on this page, and the page says so. Their prepaid
 *      entry price is lower than ours and their entry renewal rate is too.
 *   3. Serverlys figures come from data/pricing.ts and are never typed here.
 *      They are a plain MONTHLY rate (the store's 1-month period is $7.95 for
 *      Starter, checked 2026-10-26). This page never describes a Serverlys
 *      price as tied to any multi-year commitment — see the header of
 *      data/pricing.ts.
 *   4. No Hostinger logo, colours or wordmark. No ratings, reviews or scores.
 */

export const SOURCE_DATE = "2026-10-26";
export const SOURCE_LABEL = "26 October 2026";
export const HOSTINGER_WP = "https://www.hostinger.com/wordpress-hosting";
export const HOSTINGER_MIGRATION = "https://www.hostinger.com/website-migration";
export const HOSTINGER_TUTORIALS = "https://www.hostinger.com/tutorials/";


export const cloud = groupById("cloud");
export const PLANS = cloud?.plans ?? [];
export const starter = PLANS[0];

export const jump = (from: number, to: number) => `${Math.round(((to - from) / from) * 100)}%`;

/*
 * Black Friday 2026 (WHMCS code BLACKFRIDAY, auto-applied in the cart): 37% off
 * the first payment. WHMCS renews every plan at its own monthly
 * price, so the renewal figure on this page is `monthly`, never `standard`.
 */
export const BF_ON = blackFridayActive();
export const setupNow = starter?.setupFee ? (BF_ON ? bfPrice(starter.setupFee) : starter.setupFee) : 0;
export const firstInvoice = starter
  ? Math.round(((BF_ON ? bfPrice(starter.monthly) : starter.monthly) + setupNow) * 100) / 100
  : 0;
/** "$7.95/mo", or during the sale "$5.01 first month (Christmas Sale), then $7.95/mo". */
export const starterFrom = starter
  ? BF_ON
    ? `${formatPrice(bfPrice(starter.monthly))} first month (Christmas Sale), then ${formatPrice(starter.monthly)}/mo`
    : `${formatPrice(starter.monthly)}/mo`
  : "";
/** starterFrom without the "then $X/mo" tail, for sentences that state the renewal right after it. */
export const starterFromShort = starter
  ? BF_ON
    ? `${formatPrice(bfPrice(starter.monthly))} first month (Christmas Sale)`
    : `${formatPrice(starter.monthly)}/mo`
  : "";

export const priceList = (values: readonly number[]) => values.map(formatPrice).join(" / ");

/** One row per decision the comparison actually turns on. */
export const ROWS: ReadonlyArray<{ label: string; serverlys: React.ReactNode; hostinger: React.ReactNode }> = [
  {
    label: "Advertised price",
    serverlys: (
      <>
        {BF_ON
          ? `${priceList(PLANS.map(saleMonthly))} for the first month (Christmas Sale), then ${priceList(PLANS.map((p) => p.monthly))} per month`
          : `${priceList(PLANS.map((p) => p.monthly))} per month`}
        {setupNow ? ` (Starter adds a one-off ${formatPrice(setupNow)} setup fee)` : ""}
      </>
    ),
    hostinger: <>{priceList(HOSTINGER.map((p) => p.intro))} per month (Premium / Unlimited / Cloud Startup)</>,
  },
  {
    label: "Renewal price",
    serverlys: <>{priceList(PLANS.map((p) => p.monthly))} per month, the same as the regular monthly price</>,
    hostinger: <>{priceList(HOSTINGER.map((p) => p.renews))} per month, printed on each plan card</>,
  },
  {
    label: "Billing needed for the advertised price",
    serverlys: <>None. The advertised price is the month-to-month rate.</>,
    hostinger: (
      <>
        A {HOSTINGER[0].months}-month plan paid upfront: {priceList(HOSTINGER.map((p) => p.upfront))} at checkout
      </>
    ),
  },
  {
    label: "Free migration",
    serverlys: <>Yes. We do it, staged first, and switch DNS only when you approve.</>,
    hostinger: <>Yes. Unlimited free migrations with a hosting plan; you submit a form and their team moves the site.</>,
  },
  {
    label: "Backups",
    serverlys: <>Daily on every plan. Restores are free and we run them for you.</>,
    hostinger: <>{HOSTINGER.map((p) => `${p.name}: ${p.backups.toLowerCase()}`).join("; ")}</>,
  },
  {
    label: "Support",
    serverlys: <>24/7 support. One queue and one team on every plan, with no priority tier to buy.</>,
    hostinger: <>&ldquo;Priority 24/7 expert support&rdquo; listed on every plan</>,
  },
  {
    label: "Money-back guarantee",
    serverlys: <>30 days</>,
    hostinger: <>30 days</>,
  },
  {
    label: "Done-for-you services",
    serverlys: <>Website design, site management, an AI website chatbot (ConvoAI) and an AI phone receptionist (CallFlow)</>,
    hostinger: <>Self-serve building tools listed on the plans: AI Builder and a WordPress AI assistant</>,
  },
];
