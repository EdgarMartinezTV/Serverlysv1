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
export const PATH = "/squarespace-alternative";


/**
 * /squarespace-alternative — commercial-investigation page for "squarespace
 * alternative(s)". Built on the /godaddy-alternative rules, framed like
 * /wix-alternative: Squarespace is a website BUILDER with hosting included,
 * not a host, so the comparison is "build it yourself on a platform" against
 * "a designed site on WordPress hosting that you own".
 *
 *   1. Every Squarespace figure was read off squarespace.com on SOURCE_DATE and
 *      is printed with that date and its URL. Each plan card carries a monthly
 *      and an annual price; which is which was confirmed from the page markup
 *      (the "monthly" and "annual" price elements), not inferred. The page's
 *      "save up to 36%" headline is not repeated: the card prices themselves
 *      show smaller savings, and we print the card prices. A figure we could
 *      not read there is left out, not estimated (for example the standard
 *      domain renewal rate, which the page refers to but does not print).
 *      Re-verify before changing a number, and change SOURCE_DATE in the same
 *      edit.
 *   2. Squarespace wins rows on this page, and the page says so: a much lower
 *      cost to start, monthly billing you can cancel any time, a free trial,
 *      its templates and commerce tools, and a free first-year domain and
 *      Google Workspace seat on qualifying plans.
 *   3. Serverlys figures come from data/pricing.ts, data/design-plans.ts,
 *      data/business-plans.ts, data/care-plans.ts and data/tld-catalog.ts and
 *      are never typed here. Design prices are one-time STARTING prices,
 *      scoped in writing; hosting is a plain MONTHLY rate.
 *   4. The export row quotes Squarespace's own help article.
 *   5. No Squarespace logo, colours or wordmark. No ratings, reviews or scores.
 */

export const SOURCE_DATE = "2026-10-26";
export const SOURCE_LABEL = "26 October 2026";
export const SQ_PRICING = "https://www.squarespace.com/pricing";
export const SQ_EXPORT = "https://support.squarespace.com/hc/en-us/articles/206566687-Exporting-your-site";

/**
 * Read off squarespace.com/pricing on SOURCE_DATE: each card's monthly price
 * and annual price per month, plus the online-store transaction fee and the
 * contributor limit from the same card.
 */
export const SQ = [
  { name: "Basic", monthly: 25, annual: 19, storeFee: "2%" },
  { name: "Core", monthly: 39, annual: 29, storeFee: "0%" },
  { name: "Plus", monthly: 65, annual: 49, storeFee: "0%" },
  { name: "Advanced", monthly: 139, annual: 99, storeFee: "0%" },
] as const;
export const SQ_TRIAL_DAYS = 14;

/**
 * From SQ_EXPORT on SOURCE_DATE: the export is an .xml file for WordPress;
 * only one blog page exports; store pages, product, audio and video blocks,
 * drafts, style settings and custom CSS do not.
 */
export const SQ_NOT_EXPORTED = "store pages, product, audio and video blocks, drafts, style settings or custom CSS";

export const wpHosting = groupById("wordpress");
export const PLANS = wpHosting?.plans ?? [];
export const starter = PLANS[0];
export const com = tldBySlug("com");
export const growth = businessPlans.find((p) => p.id === "growth");

export const dollars = (values: readonly number[]) => values.map((n) => `$${n}`).join(" / ");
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
export const sqBasic = SQ[0];

export const ROWS: ReadonlyArray<{ label: string; serverlys: React.ReactNode; squarespace: React.ReactNode }> = [
  {
    label: "Who builds the site",
    serverlys: <>Our designers: a custom homepage, your subpages, a web style guide and analytics, built on WordPress</>,
    squarespace: <>You, starting from Squarespace templates and its built-in AI tools; Squarespace also offers to match you with a hired expert</>,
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
    squarespace: (
      <>
        {dollars(SQ.map((p) => p.monthly))} per month billed monthly, or {dollars(SQ.map((p) => p.annual))} per month
        on an annual plan ({SQ.map((p) => p.name).join(" / ")}). No free plan; a {SQ_TRIAL_DAYS}-day free trial.
      </>
    ),
  },
  {
    label: "Hosting",
    serverlys: <>WordPress hosting with daily backups, free restores and the renewal rate printed</>,
    squarespace: <>Included in every plan: &ldquo;fully-managed cloud hosting&rdquo;</>,
  },
  {
    label: "Your own domain",
    serverlys: (
      <>
        A .com is {comRegister} to register and {comRenew} a year to renew, or bring the one you have
      </>
    ),
    squarespace: <>One year free on annual plans, then renewing at Squarespace&rsquo;s standard rate; you can also connect a domain you own</>,
  },
  {
    label: "Selling online",
    serverlys: (
      <>
        <Link href="/ecommerce-hosting" className="underline underline-offset-2 hover:text-primary">
          WooCommerce hosting
        </Link>{" "}
        for a store you own
      </>
    ),
    squarespace: <>Built in. Online store transaction fee: {SQ.map((p) => `${p.name} ${p.storeFee}`).join(", ")}, plus card processing</>,
  },
  {
    label: "Taking the site elsewhere",
    serverlys: <>Possible. It is a standard WordPress site, and your files and database are yours to take.</>,
    squarespace: <>Partly. An .xml export for WordPress covers layout pages and one blog, but not {SQ_NOT_EXPORTED}.</>,
  },
  {
    label: "Billing and cancelling",
    serverlys: <>Hosting is billed month to month, with a 30-day money-back guarantee</>,
    squarespace: <>Monthly or annual; cancel any time, and service runs to the end of the period paid for</>,
  },
  {
    label: "After launch",
    serverlys: (
      <>
        Optional site management from {formatCarePrice(careFromPrice)}/mo, and ConvoAI website chat with every hosting plan
      </>
    ),
    squarespace: <>Self-serve: marketing, SEO and analytics tools, more of them on higher plans</>,
  },
];
