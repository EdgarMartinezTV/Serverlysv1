import { SaleBar } from "@/components/campaign/sale-bar";
import { DealPlans } from "@/components/home/deal-plans";
import Link from "next/link";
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
import { bfPrice, blackFridayActive, groupById, formatPrice } from "@/data/pricing";
import { tldBySlug } from "@/data/tld-catalog";
import { designPlans, designFromPrice, formatDesignPrice } from "@/data/design-plans";
import { businessPlans, formatBusinessPrice } from "@/data/business-plans";
import { careFromPrice, formatCarePrice } from "@/data/care-plans";

/* Moved out of page.tsx (2026-12-06) so /hosting-alternatives can render the same sourced rows. */
export const PATH = "/wix-alternative";


/**
 * /wix-alternative — commercial-investigation page for "wix alternative(s)".
 * Built on the /godaddy-alternative rules, with one difference of framing:
 * Wix is a website BUILDER, not a host. The honest comparison is not hosting
 * plan against hosting plan, it is "build it yourself on a platform" against
 * "a designed site on WordPress hosting that you own". The page says so.
 *
 *   1. Every Wix figure was read off wix.com on SOURCE_DATE and is printed
 *      with that date and its URL. wix.com localises prices by visitor, so the
 *      plans page was read in a browser with a US locale; it showed USD and
 *      the note "Displayed prices are for yearly subscriptions, paid in full
 *      at the time of purchase." Monthly-billing prices were not shown, so none
 *      are printed. A figure we could not read there is left out, not
 *      estimated. Re-verify before changing a number, and change SOURCE_DATE
 *      in the same edit.
 *   2. Wix wins rows on this page, and the page says so: a free plan, a much
 *      lower cost to start, building and editing it yourself, built-in
 *      business apps, and a free first-year domain voucher.
 *   3. Serverlys figures come from data/pricing.ts, data/design-plans.ts,
 *      data/business-plans.ts, data/care-plans.ts and data/tld-catalog.ts and
 *      are never typed here. Design prices are one-time STARTING prices,
 *      scoped in writing; hosting is a plain MONTHLY rate.
 *   4. The "cannot move to another host" row quotes Wix's own help article.
 *   5. No Wix logo, colours or wordmark. No ratings, reviews or scores.
 */

export const SOURCE_DATE = "2026-10-26";
export const SOURCE_LABEL = "26 October 2026";
export const WIX_PLANS = "https://www.wix.com/plans";
export const WIX_EXPORT = "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere";

/**
 * Read off wix.com/plans on SOURCE_DATE (US locale, USD). Each card read e.g.
 * "Light … $17/mo … Free domain for 1 year · 2 GB storage space". Below the
 * cards: "Displayed prices are for yearly subscriptions, paid in full at the
 * time of purchase. … Prices do not include applicable taxes".
 */
export const WIX = [
  { name: "Light", price: 17, storage: "2 GB" },
  { name: "Core", price: 29, storage: "50 GB" },
  { name: "Business", price: 39, storage: "100 GB" },
  { name: "Business Elite", price: 159, storage: "Unlimited" },
] as const;
export const WIX_REFUND_DAYS = 14;

/** Quoted from WIX_EXPORT on SOURCE_DATE. */
export const WIX_EXPORT_QUOTE = "Since Wix is a SaaS solution, your site must run on Wix's servers.";

export const wpHosting = groupById("wordpress");
export const PLANS = wpHosting?.plans ?? [];
export const starter = PLANS[0];
export const com = tldBySlug("com");
export const growth = businessPlans.find((p) => p.id === "growth");

export const wholeDollars = (n: number) => `$${n.toLocaleString("en-US")}`;
export const starterRate = starter ? formatPrice(starter.monthly) : "";
/*
 * Black Friday 2026 (WHMCS code BLACKFRIDAY, auto-applied in the cart): 37% off
 * the first payment. WHMCS renews every plan at its own monthly
 * price, so the renewal figure on this page is `monthly`, never `standard`.
 */
export const BF_ON = blackFridayActive();
export const starterRenewal = starter ? formatPrice(starter.monthly) : "";
/** "$7.95/mo", or during the sale "$5.01 first month (Christmas Sale), then $7.95/mo". */
export const starterFrom = starter
  ? BF_ON
    ? `${formatPrice(bfPrice(starter.monthly))} first month (Christmas Sale), then ${starterRate}/mo`
    : `${starterRate}/mo`
  : "";
/** starterFrom without the "then $X/mo" tail, for sentences that state the renewal right after it. */
export const starterFromShort = starter
  ? BF_ON
    ? `${formatPrice(bfPrice(starter.monthly))} first month (Christmas Sale)`
    : `${formatPrice(starter.monthly)}/mo`
  : "";
export const comRegister = com ? formatPrice(com.register) : "";
export const comRenew = com ? formatPrice(com.renew) : "";
export const designFrom = formatDesignPrice(designFromPrice);
export const growthPrice = growth ? formatBusinessPrice(growth.price) : "";
export const wixLight = WIX[0];

export const ROWS: ReadonlyArray<{ label: string; serverlys: React.ReactNode; wix: React.ReactNode }> = [
  {
    label: "Who builds the site",
    serverlys: <>Our designers: a custom homepage, your subpages, a web style guide and analytics, built on WordPress</>,
    wix: <>You, with a drag-and-drop editor, an AI website builder and 2,000+ templates; Wix also lists professionals you can hire</>,
  },
  {
    label: "What it costs",
    serverlys: (
      <>
        Design from {designFrom}, one time ({designPlans.map((p) => `${p.name} ${formatDesignPrice(p.price)}`).join(" / ")}),
        plus hosting from {starterFrom}{BF_ON ? "." : `, renewing at ${starterRenewal}/mo.`}
        {growth ? ` Or ${growth.name}: ${growthPrice}/mo with a site of up to ${growth.pages} pages built for you.` : ""}
      </>
    ),
    wix: (
      <>
        A free plan, or Premium at {WIX.map((p) => wholeDollars(p.price)).join(" / ")} per month (
        {WIX.map((p) => p.name).join(" / ")}), for yearly subscriptions paid in full; taxes extra
      </>
    ),
  },
  {
    label: "Your own domain",
    serverlys: (
      <>
        A .com is {comRegister} to register and {comRenew} a year to renew, or bring the one you have
      </>
    ),
    wix: <>Needs a Premium plan. Most yearly Premium plans include a voucher for one free year on a new domain bought from Wix.</>,
  },
  {
    label: "Storage",
    serverlys: <>{starter?.specs.storage} on every hosting plan</>,
    wix: <>{WIX.map((p) => `${p.name}: ${p.storage}`).join("; ")}</>,
  },
  {
    label: "Editing it yourself",
    serverlys: <>Yes. It is WordPress: change text, swap photos and publish posts yourself, or have us do it.</>,
    wix: <>Yes, in the Wix editor</>,
  },
  {
    label: "Moving to another host later",
    serverlys: <>Possible. It is a standard WordPress site, and your files and database are yours to take.</>,
    wix: <>Not possible. Wix&rsquo;s help centre: &ldquo;{WIX_EXPORT_QUOTE}&rdquo;</>,
  },
  {
    label: "Money-back guarantee",
    serverlys: <>30 days on hosting</>,
    wix: <>{WIX_REFUND_DAYS} days, on the first upgrade to a Premium plan</>,
  },
  {
    label: "Support",
    serverlys: <>24/7 support. One queue and one team on every plan.</>,
    wix: <>24/7 customer care on every plan</>,
  },
  {
    label: "After launch",
    serverlys: (
      <>
        Optional site management from {formatCarePrice(careFromPrice)}/mo, and ConvoAI website chat with every hosting plan
      </>
    ),
    wix: <>Self-serve: built-in marketing, SEO and business tools, more of them on higher plans</>,
  },
];
