import { SaleBar } from "@/components/campaign/sale-bar";
import { DealPlans } from "@/components/home/deal-plans";
import Link from "next/link";
import { BLUEHOST, BLUEHOST_TERM, BLUEHOST_SHARED } from "@/data/competitor-pricing";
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
import { bfPrice, blackFridayActive, groupById, formatPrice, saleMonthly, type Plan } from "@/data/pricing";
import { tldBySlug } from "@/data/tld-catalog";
import { designFromPrice, formatDesignPrice } from "@/data/design-plans";

/* Moved out of page.tsx (2026-12-06) so /hosting-alternatives can render the same sourced rows. */
export const PATH = "/bluehost-alternative";


/**
 * /bluehost-alternative — commercial-investigation page for "bluehost
 * alternative(s)". Built on the /hostinger-alternative pattern and bound by
 * the same rules (see /hosting-alternatives for why the site otherwise names
 * no competitor):
 *
 *   1. Every Bluehost figure was read off bluehost.com on SOURCE_DATE and is
 *      printed with that date and its URL. A figure we could not read there is
 *      left out, not estimated. (Not found on SOURCE_DATE, so NOT printed: the
 *      price of any paid migration service, whether the 36-month price is paid
 *      upfront, monthly-term prices.) Re-verify before changing a number, and
 *      change SOURCE_DATE in the same edit.
 *   2. Bluehost wins rows on this page, and the page says so: lower entry
 *      price on a 36-month term, lower entry renewal, more sites on the entry
 *      plan, a free first-year domain, and a WordPress.org recommendation.
 *   3. Serverlys figures come from data/pricing.ts and data/tld-catalog.ts and
 *      are never typed here. They are a plain MONTHLY rate. This page never
 *      describes a Serverlys price as tied to a multi-year commitment — see the
 *      header of data/pricing.ts.
 *   4. No Bluehost logo, colours or wordmark. No ratings, reviews or scores.
 */

export const SOURCE_DATE = "2026-10-26";
export const SOURCE_LABEL = "26 October 2026";
export const BLUEHOST_WP = "https://www.bluehost.com/wordpress/wordpress-hosting";


export const cloud = groupById("cloud");
export const PLANS = cloud?.plans ?? [];
export const starter = PLANS[0];
export const wpStarter = groupById("wordpress")?.plans[0];
export const dotCom = tldBySlug("com");

export const jump = (from: number, to: number) => `${Math.round(((to - from) / from) * 100)}%`;

/*
 * Black Friday 2026 (WHMCS code BLACKFRIDAY, auto-applied in the cart): 37% off
 * the first payment. WHMCS renews every plan at its own monthly
 * price, so the renewal figure on this page is `monthly`, never `standard`.
 */
export const BF_ON = blackFridayActive();
export const firstInvoice = starter
  ? BF_ON
    ? Math.round((bfPrice(starter.monthly) + (starter.setupFee ? bfPrice(starter.setupFee) : 0)) * 100) / 100
    : starter.monthly + (starter.setupFee ?? 0)
  : 0;
export const setupNow = starter?.setupFee ? (BF_ON ? bfPrice(starter.setupFee) : starter.setupFee) : 0;
/** "$7.95/mo", or during the sale "$5.01 first month (Christmas Sale), then $7.95/mo". */
export const priceText = (p: Plan) =>
  BF_ON
    ? `${formatPrice(bfPrice(p.monthly))} first month (Christmas Sale), then ${formatPrice(p.monthly)}/mo`
    : `${formatPrice(p.monthly)}/mo`;

export const priceList = (values: readonly number[]) => values.map(formatPrice).join(" / ");

export const SourceLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} rel="nofollow noopener" className="underline underline-offset-2 hover:text-fg">
    {children}
  </a>
);

/** One row per decision the comparison actually turns on. */
export const ROWS: ReadonlyArray<{ label: string; serverlys: React.ReactNode; bluehost: React.ReactNode }> = [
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
    bluehost: <>{priceList(BLUEHOST.map((p) => p.intro))} per month (Starter / Business / eCommerce Essentials)</>,
  },
  {
    label: "Renewal price",
    serverlys: <>{priceList(PLANS.map((p) => p.monthly))} per month, the same as the regular monthly price</>,
    bluehost: <>{priceList(BLUEHOST.map((p) => p.renews))} per month, printed on each plan card</>,
  },
  {
    label: "Term shown with the advertised price",
    serverlys: <>None. The advertised price is the month-to-month rate.</>,
    bluehost: <>&ldquo;For {BLUEHOST_TERM}&rdquo; on every priced plan</>,
  },
  {
    label: "Websites and storage",
    serverlys: <>{PLANS.map((p) => `${p.name}: ${p.specs.sites}, ${p.specs.storage} storage`).join("; ")}</>,
    bluehost: <>{BLUEHOST.map((p) => `${p.name}: ${p.sites}, ${p.storage}`).join("; ")}</>,
  },
  {
    label: "Domain",
    serverlys: (
      <>
        {dotCom ? `.com ${formatPrice(dotCom.register)}/yr to register, ${formatPrice(dotCom.renew)}/yr to renew. ` : ""}
        WHOIS privacy free where the registry allows.
      </>
    ),
    bluehost: (
      <>
        Free domain for the first year with a 12- or 36-month hosting term, then &ldquo;the then current
        rate&rdquo;. Domain privacy free for the first year on Business and eCommerce Essentials.
      </>
    ),
  },
  {
    label: "Free migration",
    serverlys: <>Yes. We do it, staged first, and switch DNS only when you approve.</>,
    bluehost: (
      <>
        &ldquo;Free Site Migration Tool&rdquo; on every plan. Their WordPress page adds: &ldquo;up to 5 sites
        for free within your first 30 days&rdquo;.
      </>
    ),
  },
  {
    label: "Backups",
    serverlys: <>Daily on every plan. Restores are free and we run them for you.</>,
    bluehost: (
      <>
        &ldquo;Weekly Website Backups&rdquo; on every plan card. Their WordPress page FAQ also says
        &ldquo;daily off-site automatic backups with multiple restore points&rdquo;.
      </>
    ),
  },
  {
    label: "Support",
    serverlys: <>24/7 support. One queue and one team on every plan, with no priority tier to buy.</>,
    bluehost: <>&ldquo;24/7 Chat Support&rdquo; on every plan. Phone support not included on Starter; included on Business and eCommerce Essentials.</>,
  },
  {
    label: "Money-back guarantee",
    serverlys: <>30 days</>,
    bluehost: <>30 days. &ldquo;Does not apply to most add-on products, such as domains&rdquo;.</>,
  },
  {
    label: "Done-for-you services",
    serverlys: <>Website design, site management, an AI website chatbot (ConvoAI) and an AI phone receptionist (CallFlow)</>,
    bluehost: <>Not compared here: we only list what we read on the two plan pages above.</>,
  },
];
