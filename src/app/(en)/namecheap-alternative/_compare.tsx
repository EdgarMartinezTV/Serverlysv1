import { SaleBar } from "@/components/campaign/sale-bar";
import { DealPlans } from "@/components/home/deal-plans";
import Link from "next/link";
import { NC_HOSTING, NC_RENEWAL_NOTE, NC_SHARED } from "@/data/competitor-pricing";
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
export const PATH = "/namecheap-alternative";


/**
 * /namecheap-alternative — commercial-investigation page for "namecheap
 * alternative(s)". Built on the /godaddy-alternative pattern and bound by the
 * same rules (see /hosting-alternatives for why the site otherwise names no
 * competitor):
 *
 *   1. Every Namecheap figure was read off namecheap.com on SOURCE_DATE and is
 *      printed with that date and its URL. namecheap.com refuses plain HTTP
 *      clients, so the pages were read in a real browser (US data center
 *      selected, USD). A figure we could not read there is left out, not
 *      estimated. Namecheap's hosting cards print no renewal figure, only a
 *      discount and the line "This discount offer does not apply to
 *      renewals", so this page quotes exactly that and never states a renewal
 *      rate for its hosting. Re-verify before changing a number, and change
 *      SOURCE_DATE in the same edit.
 *   2. Namecheap wins rows on this page, and the page says so: lower hosting
 *      prices on every billing period (monthly included), a 30-day free trial,
 *      mailboxes included, a cheaper first-year .com and .com transfer, and
 *      free lifetime domain privacy.
 *   3. Serverlys figures come from data/pricing.ts and data/tld-catalog.ts and
 *      are never typed here. Hosting is a plain MONTHLY rate; this page never
 *      ties a Serverlys price to any multi-year commitment.
 *   4. No Namecheap logo, colours or wordmark. No ratings, reviews or scores.
 *      (Namecheap's page also carries its own price table of other hosts; none
 *      of it is repeated here.)
 */

export const SOURCE_DATE = "2026-10-26";
export const SOURCE_LABEL = "26 October 2026";
export const NC_COM = "https://www.namecheap.com/domains/registration/gtld/com/";

export const NC_TRIAL_DAYS = 30;

/**
 * Read off namecheap.com/domains/registration/gtld/com on SOURCE_DATE: 1-year
 * registration "$11.28 … 25% off 1st year $14.98", 1-year renewal "$18.48",
 * transfer "$11.48", "New customer special: $6.48" (promo code, first-year
 * registration, one per household), "Free lifetime privacy protection".
 */
export const NC_COM_PRICE = { firstYear: 11.28, renew: 18.48, transfer: 11.48, newCustomer: 6.48 } as const;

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
export const comTransfer = com ? formatPrice(com.transfer) : "";
export const stellar = NC_HOSTING[0];

export const ROWS: ReadonlyArray<{ label: string; serverlys: React.ReactNode; namecheap: React.ReactNode }> = [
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
    namecheap: (
      <>
        {priceList(NC_HOSTING.map((p) => p.yearly))} per month billed yearly; {priceList(NC_HOSTING.map((p) => p.biyearly))}{" "}
        bi-yearly; {priceList(NC_HOSTING.map((p) => p.monthly))} billed monthly ({NC_HOSTING.map((p) => p.name).join(" / ")})
      </>
    ),
  },
  {
    label: "Renewal price",
    serverlys: <>{priceList(PLANS.map((p) => p.monthly))} per month, the same as the regular monthly price</>,
    namecheap: (
      <>
        No renewal figure on the plan cards. The disclaimer says: &ldquo;{NC_RENEWAL_NOTE}&rdquo;
      </>
    ),
  },
  {
    label: "Free trial",
    serverlys: <>None. A 30-day money-back guarantee instead.</>,
    namecheap: <>{NC_TRIAL_DAYS} days free, one per account</>,
  },
  {
    label: "Websites and mailboxes",
    serverlys: (
      <>
        {PLANS.map((p) => `${p.name}: ${p.specs.sites.toLowerCase()}`).join("; ")}. Email is a separate{" "}
        <Link href="/business-email" className="underline underline-offset-2 hover:text-primary">
          business email plan
        </Link>
        .
      </>
    ),
    namecheap: <>{NC_HOSTING.map((p) => `${p.name}: ${p.sites.toLowerCase()}, ${p.mail}`).join("; ")}</>,
  },
  {
    label: "Backups",
    serverlys: <>Daily on every plan. Restores are free and we run them for you.</>,
    namecheap: <>{NC_HOSTING.map((p) => `${p.name}: ${p.backups}`).join("; ")}</>,
  },
  {
    label: ".com domain",
    serverlys: (
      <>
        {comRegister} to register, {comRenew} a year to renew, {comTransfer} to transfer in
      </>
    ),
    namecheap: (
      <>
        {formatPrice(NC_COM_PRICE.firstYear)} for the first year ({formatPrice(NC_COM_PRICE.newCustomer)} for new
        customers with a promo code), {formatPrice(NC_COM_PRICE.renew)} a year to renew,{" "}
        {formatPrice(NC_COM_PRICE.transfer)} to transfer in
      </>
    ),
  },
  {
    label: "WHOIS privacy",
    serverlys: <>Free, where the registry allows it</>,
    namecheap: <>Free for life on eligible domains</>,
  },
  {
    label: "Free migration",
    serverlys: <>Yes. We do it, staged first, and switch DNS only when you approve.</>,
    namecheap: <>Free website migration listed on every shared hosting plan</>,
  },
  {
    label: "Support",
    serverlys: <>24/7 support. One queue and one team on every plan, with no priority tier to buy.</>,
    namecheap: <>24/7 support from &ldquo;real people&rdquo;</>,
  },
  {
    label: "Money-back guarantee",
    serverlys: <>30 days</>,
    namecheap: <>30 days, for first-time shared hosting customers who start without the free trial</>,
  },
  {
    label: "Done-for-you services",
    serverlys: <>Website design, site management, an AI website chatbot (ConvoAI) and an AI phone receptionist (CallFlow)</>,
    namecheap: <>Self-serve building tools listed on the plans: AI for WordPress and an AI website builder</>,
  },
];
