import { SaleBar } from "@/components/campaign/sale-bar";
import { DealPlans } from "@/components/home/deal-plans";
import Link from "next/link";
import { SG_HOSTING, SG_TERM_MONTHS, SG_WEB } from "@/data/competitor-pricing";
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
import { tldBySlug } from "@/data/tld-catalog";
import { designFromPrice, formatDesignPrice } from "@/data/design-plans";

/* Moved out of page.tsx (2026-12-06) so /hosting-alternatives can render the same sourced rows. */
export const PATH = "/siteground-alternative";


/**
 * /siteground-alternative — commercial-investigation page for "siteground
 * alternative(s)". Built on the /godaddy-alternative pattern and bound by the
 * same rules (see /hosting-alternatives for why the site otherwise names no
 * competitor):
 *
 *   1. Every SiteGround figure was read off siteground.com on SOURCE_DATE and
 *      is printed with that date and its URL. A figure we could not read there
 *      is left out, not estimated. (Not printed, because not found on
 *      SOURCE_DATE: a monthly-billing price for the hosting plans, the price of
 *      domain privacy after its free 12 months.) Re-verify before changing a
 *      number, and change SOURCE_DATE in the same edit.
 *   2. SiteGround wins rows on this page, and the page says so: a lower
 *      first-year price when prepaid, unlimited email accounts included, a
 *      free first-year domain, staging and on-demand backups on the upper
 *      plans, and published phone support.
 *   3. Serverlys figures come from data/pricing.ts and data/tld-catalog.ts and
 *      are never typed here. Hosting is a plain MONTHLY rate; this page never
 *      ties a Serverlys price to any multi-year commitment.
 *   4. No SiteGround logo, colours or wordmark. No ratings, reviews or scores
 *      (SiteGround's pages show a star rating and customer quotes; neither is
 *      repeated).
 */

export const SOURCE_DATE = "2026-10-26";
export const SOURCE_LABEL = "26 October 2026";
export const SG_WP = "https://www.siteground.com/wordpress-hosting.htm";
export const SG_DOMAINS = "https://www.siteground.com/domain_names";


/**
 * Read off siteground.com/domain_names on SOURCE_DATE: ".com -48% $22.99 /yr
 * $11.99/yr", with "Discounted prices apply to the first invoice only. Regular
 * prices apply for all consecutive renewals unless explicitly stated
 * otherwise." The same page: "Get 12 months free domain privacy."
 */
export const SG_COM = { firstYear: 11.99, regular: 22.99 } as const;

export const cloud = groupById("cloud");
export const PLANS = cloud?.plans ?? [];
export const starter = PLANS[0];
export const com = tldBySlug("com");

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
export const priceList = (values: readonly number[]) => values.map(formatPrice).join(" / ");
export const starterRate = starter ? formatPrice(starter.monthly) : "";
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
export const sgStartUp = SG_HOSTING[0];

export const ROWS: ReadonlyArray<{ label: string; serverlys: React.ReactNode; siteground: React.ReactNode }> = [
  {
    label: "Advertised hosting price",
    serverlys: (
      <>
        {BF_ON
          ? `${priceList(PLANS.map(saleMonthly))} for the first month (Christmas Sale), then ${priceList(PLANS.map((p) => p.monthly))} per month`
          : `${priceList(PLANS.map((p) => p.monthly))} per month`}
        {setupNow ? ` (Starter adds a one-off ${formatPrice(setupNow)} setup fee)` : ""}
      </>
    ),
    siteground: (
      <>
        {priceList(SG_HOSTING.map((p) => p.intro))} per month ({SG_HOSTING.map((p) => p.name).join(" / ")})
      </>
    ),
  },
  {
    label: "Renewal price",
    serverlys: <>{priceList(PLANS.map((p) => p.monthly))} per month, the same as the regular monthly price</>,
    siteground: <>{priceList(SG_HOSTING.map((p) => p.renews))} per month, printed on each plan card</>,
  },
  {
    label: "Billing needed for the advertised price",
    serverlys: <>None. The advertised price is the month-to-month rate.</>,
    siteground: <>&ldquo;Prepaid for {SG_TERM_MONTHS} months&rdquo;</>,
  },
  {
    label: "Websites and storage",
    serverlys: (
      <>
        {PLANS.map((p) => `${p.name}: ${p.specs.sites.toLowerCase()}`).join("; ")}. {starter?.specs.storage} storage.
      </>
    ),
    siteground: <>{SG_HOSTING.map((p) => `${p.name}: ${p.sites.toLowerCase()}, ${p.storage}`).join("; ")}</>,
  },
  {
    label: ".com domain",
    serverlys: (
      <>
        {comRegister} to register, {comRenew} a year to renew
      </>
    ),
    siteground: (
      <>
        {formatPrice(SG_COM.firstYear)} for the first year, {formatPrice(SG_COM.regular)} a year after that. Free
        for the first year with a hosting plan (.com, .org or .net).
      </>
    ),
  },
  {
    label: "WHOIS privacy",
    serverlys: <>Free, where the registry allows it</>,
    siteground: <>12 months free</>,
  },
  {
    label: "Free migration",
    serverlys: <>Yes. We do it, staged first, and switch DNS only when you approve.</>,
    siteground: <>Yes. Their experts transfer the site, or you use their automatic migrator for WordPress.</>,
  },
  {
    label: "Backups",
    serverlys: <>Daily on every plan. Restores are free and we run them for you.</>,
    siteground: <>Free daily backups with up to 30 days of restore points; on-demand backups on GrowBig and GoGeek</>,
  },
  {
    label: "Business email",
    serverlys: (
      <>
        Separate{" "}
        <Link href="/business-email" className="underline underline-offset-2 hover:text-primary">
          business email plans
        </Link>
      </>
    ),
    siteground: <>Unlimited email accounts at your domain, included in every web hosting plan</>,
  },
  {
    label: "Support",
    serverlys: <>24/7 support. One queue and one team on every plan, with no priority tier to buy.</>,
    siteground: <>24/7 live chat and a published phone line; &ldquo;Priority support&rdquo; listed on GoGeek</>,
  },
  {
    label: "Money-back guarantee",
    serverlys: <>30 days</>,
    siteground: <>30 days</>,
  },
  {
    label: "Done-for-you services",
    serverlys: <>Website design, site management, an AI website chatbot (ConvoAI) and an AI phone receptionist (CallFlow)</>,
    siteground: <>Self-serve tools listed on the plans: a drag-and-drop website builder and an AI agent for WordPress</>,
  },
];
