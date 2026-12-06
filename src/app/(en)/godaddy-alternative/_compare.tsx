import { SaleBar } from "@/components/campaign/sale-bar";
import { DealPlans } from "@/components/home/deal-plans";
import Link from "next/link";
import { GD_HOSTING, GD_HOSTING_TERM, GD_WEB } from "@/data/competitor-pricing";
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
export const PATH = "/godaddy-alternative";


/**
 * /godaddy-alternative — commercial-investigation page for "godaddy
 * alternative(s)". Built on the same rules as /hostinger-alternative:
 *
 *   1. Every GoDaddy figure was read off godaddy.com on SOURCE_DATE and is
 *      printed with that date and its URL. A figure we could not read there is
 *      left out, not estimated. GoDaddy's hosting cards print no renewal
 *      figure, only a struck-through price and a disclaimer, so this page
 *      quotes exactly that and never calls the struck-through price a renewal
 *      rate. Re-verify before changing a number, and change SOURCE_DATE in the
 *      same edit.
 *   2. GoDaddy wins rows on this page, and the page says so: its prepaid entry
 *      price, 24/7 phone support, registrar scale and domain aftermarket.
 *   3. Serverlys figures come from data/pricing.ts and data/tld-catalog.ts and
 *      are never typed here. Hosting is a plain MONTHLY rate; this page never
 *      ties a Serverlys price to any multi-year commitment.
 *   4. No GoDaddy logo, colours or wordmark. No ratings, reviews or scores
 *      (GoDaddy's own pages show a star rating; it is deliberately not
 *      repeated).
 */

export const SOURCE_DATE = "2026-10-26";
export const SOURCE_LABEL = "26 October 2026";
export const GD_WP = "https://www.godaddy.com/hosting/wordpress-hosting";
export const GD_COM = "https://www.godaddy.com/tlds/com-domain";
export const GD_DOMAINS = "https://www.godaddy.com/domains";
export const GD_REFUNDS = "https://www.godaddy.com/legal/agreements/refund-policy";


/** Read off godaddy.com/hosting/wordpress-hosting on SOURCE_DATE ("For first 1-yr term"). */
export const GD_WORDPRESS = [
  { name: "Basic", price: 6.99, struck: 14.99 },
  { name: "Deluxe", price: 10.99, struck: 19.99 },
  { name: "Ultimate", price: 14.99, struck: 26.99 },
] as const;
export const GD_WORDPRESS_TERM = "first 1-yr term";

/**
 * Read off godaddy.com/tlds/com-domain on SOURCE_DATE: "$0.01 /1st yr —
 * 3-year purchase required. Additional year(s) $22.99", with "All prices
 * exclude applicable taxes and fees (including ICANN fees)."
 */
export const GD_COM_PRICE = { firstYear: 0.01, minYears: 3, additionalYear: 22.99 } as const;

/** godaddy.com/domains on SOURCE_DATE: "GoDaddy manages over 82+ million domains." */
export const GD_DOMAINS_MANAGED = "82+ million";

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
/** Regular monthly price (no term). */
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

export const ROWS: ReadonlyArray<{ label: string; serverlys: React.ReactNode; godaddy: React.ReactNode }> = [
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
    godaddy: (
      <>
        {priceList(GD_HOSTING.map((p) => p.price))} per month, &ldquo;For {GD_HOSTING_TERM}&rdquo; (
        {GD_HOSTING.map((p) => p.name).join(" / ")})
      </>
    ),
  },
  {
    label: "Renewal price",
    serverlys: <>{priceList(PLANS.map((p) => p.monthly))} per month, the same as the regular monthly price</>,
    godaddy: (
      <>
        No renewal figure on the plan cards. They show {priceList(GD_HOSTING.map((p) => p.struck))} struck
        through, and say &ldquo;Special introductory pricing valid for the initial purchase term only.
        Product renewal pricing subject to change.&rdquo;
      </>
    ),
  },
  {
    label: "Term needed for the advertised price",
    serverlys: <>None. The advertised price is the month-to-month rate.</>,
    godaddy: (
      <>
        Web Hosting: the {GD_HOSTING_TERM}. WordPress plans ({priceList(GD_WORDPRESS.map((p) => p.price))}/mo):
        the {GD_WORDPRESS_TERM}.
      </>
    ),
  },
  {
    label: ".com domain",
    serverlys: (
      <>
        {comRegister} to register, {comRenew} a year to renew
      </>
    ),
    godaddy: (
      <>
        {formatPrice(GD_COM_PRICE.firstYear)} for the first year, {GD_COM_PRICE.minYears}-year purchase required,
        additional years {formatPrice(GD_COM_PRICE.additionalYear)}; prices exclude taxes and ICANN fees
      </>
    ),
  },
  {
    label: "WHOIS privacy",
    serverlys: <>Free, where the registry allows it</>,
    godaddy: <>Free domain privacy listed with every registration</>,
  },
  {
    label: "Free migration",
    serverlys: <>Yes. We do it, staged first, and switch DNS only when you approve.</>,
    godaddy: <>Yes. A free Site Auto Migration Tool during onboarding: &ldquo;answer a few simple questions and we&rsquo;ll move your site.&rdquo;</>,
  },
  {
    label: "Backups",
    serverlys: <>Daily on every plan. Restores are free and we run them for you.</>,
    godaddy: <>Web Hosting: automatic daily backups to recover the account from the previous day. WordPress: daily plus on-demand, kept 30 days.</>,
  },
  {
    label: "Support",
    serverlys: <>24/7 support. One queue and one team on every plan, with no priority tier to buy.</>,
    godaddy: <>Free 24/7 support by phone and chat, including SMS</>,
  },
  {
    label: "Money-back guarantee",
    serverlys: <>30 days</>,
    godaddy: <>30 days on annual hosting plans, 48 hours on monthly plans; 5 days on a new domain registration</>,
  },
  {
    label: "Done-for-you services",
    serverlys: <>Website design, site management, an AI website chatbot (ConvoAI) and an AI phone receptionist (CallFlow)</>,
    godaddy: <>Building tools and AI, or &ldquo;let our experts do it for you&rdquo;</>,
  },
];
