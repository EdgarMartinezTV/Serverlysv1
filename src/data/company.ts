import { publicEnv } from "@/lib/env";

/**
 * Serverlys identity and the external systems this site links out to.
 *
 * Every fact here is taken from the live site (~/Desktop/Archive). Nothing is
 * invented. If a value is not verified it is not in this file — notably
 * foundingDate and founder, which are deliberately absent from the schema
 * graph until confirmed.
 */
export const company = {
  legalName: "Serverlys, LLC",
  name: "Serverlys",
  domain: "serverlys.com",
  /**
   * The SEO identity of THIS deployment — canonicals, og:url, JSON-LD, sitemap.
   * Set by NEXT_PUBLIC_SITE_URL (see lib/env.ts); never hard-code a host.
   */
  url: publicEnv.siteUrl,
  tagline: "Premium web hosting, domains and cloud solutions",
  description:
    "Managed cloud, WordPress and ecommerce hosting with free migration, free SSL and daily backups. Renewal pricing shown up front.",
  email: "support@serverlys.com",
} as const;

/**
 * The author of the blog and tutorials. Only facts the site already states:
 * his name and that he founded and runs Serverlys. `linkedin` is his own
 * profile — exact URL (the "edgartmartineztv" spelling is someone else).
 * Client-safe (no server imports), so client components can render the byline.
 */
export const AUTHOR_PERSON = {
  name: "Edgar Martinez",
  jobTitle: "Founder of Serverlys",
  path: "/authors/edgar-martinez",
  linkedin: "https://www.linkedin.com/in/edgarmartineztv",
} as const;

/**
 * The support address as it is SHOWN to a reader — capitalised local part.
 *
 * Derived from `company.email` rather than written out a second time, so the
 * two can never disagree about the domain or the mailbox.
 *
 * ⚠ Display only. `company.email` stays canonical lowercase and is what every
 * `mailto:` href and the Organization schema use: the local part of an address
 * is case-sensitive by RFC 5321 even though effectively every provider folds
 * it, and a machine-readable identifier should never carry presentation
 * styling. Render `emailDisplay`; link and publish `company.email`.
 */
export const emailDisplay =
  company.email.charAt(0).toUpperCase() + company.email.slice(1);

/**
 * WHMCS. Load-bearing: this is the entire checkout path, and it is NOT served
 * by this Next.js app. It runs on the existing cPanel host and is served at
 * the site root by the Easypanel front-door nginx (WHMCS paths only; see
 * WHMCS_PATH in lib/analytics/attribution.ts and DEPLOY.md).
 */
const BILLING = publicEnv.billingOrigin;

/**
 * Edgar's Google Calendar appointment schedule "Serverlys Demo" (30-minute
 * Google Meet call, weekdays, account edgarmartinez2320). Public booking page;
 * `?gv=true` is Google's embeddable view. Also used by /bio. Pages that iframe
 * it need frame-src https://calendar.google.com in next.config.ts.
 */
export const BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2e7ke_k-LEC2skuFUn3QtgqmajTKqZ--6pmjWhFRVIIkU9GKcuvKOvKq5L2-uLSSThIdPmRjjD";
export const BOOKING_EMBED_URL = `${BOOKING_URL}?gv=true`;

export const billing = {
  /** Origin WHMCS paths hang off. Not a page on its own (it is the homepage). */
  root: BILLING,
  /** The signed-in client area (logged-out visitors land on the login page). */
  clientArea: `${BILLING}/clientarea.php`,
  login: `${BILLING}/login`,
  /** Sales department ticket — used by every "talk to an expert" CTA. */
  sales: `${BILLING}/submitticket.php?step=2&deptid=1`,
  /**
   * Free-migration request: a Technical Support ticket (dept 2; WHMCS has no
   * migration department or product, checked 2026-11-23). Tickets are
   * clients-only, so this is the after-checkout step; logged-out visitors are
   * sent to the WHMCS login first and land back on the ticket form.
   */
  migrationRequest: `${BILLING}/submitticket.php?step=2&deptid=2&subject=${encodeURIComponent("Website migration request")}`,
  registerDomain: `${BILLING}/cart.php?a=add&domain=register`,
  /**
   * The domain cart with the search prefilled — the handoff for every result
   * row and for any name we cannot answer for ourselves.
   *
   * WHMCS is the authority on what is actually sellable and at what price: it
   * knows the TLDs configured on this install, premium/aftermarket flags and
   * the registry's own answer. Our RDAP check is a fast first opinion, never
   * the last word, so anything uncertain goes here rather than to a dead end.
   */
  searchDomain: (domain: string) =>
    `${BILLING}/cart.php?a=add&domain=register&query=${encodeURIComponent(domain)}`,
  /**
   * Puts the name straight into the WHMCS cart and lands on its domain
   * configuration step (verified live 2026-10-05: GET `domains[]` adds it and
   * 302s to cart.php?a=confdomains). Use only for a name WHMCS itself just
   * reported available — this path skips WHMCS's own lookup. (Re-verified
   * 2026-11-01: `searchDomain`'s `query` prefill fills the cart search box and
   * runs the lookup on load, so it IS a working handoff too.)
   */
  addDomain: (domain: string) =>
    `${BILLING}/cart.php?a=add&domain=register&domains[]=${encodeURIComponent(domain)}&domainsregperiod[${encodeURIComponent(domain)}]=1`,
  /**
   * Several names into the cart in ONE request (verified live 2026-11-01:
   * three `domains[]` → cartItemCount 3; re-adding a name already in the cart
   * is ignored by WHMCS). The bundle card and in-place "Get it" use this.
   */
  addDomains: (domains: readonly string[]) =>
    `${BILLING}/cart.php?a=add&domain=register&${domains
      .map((d) => `domains[]=${encodeURIComponent(d)}&domainsregperiod[${encodeURIComponent(d)}]=1`)
      .join("&")}`,
  /** The cart itself. Carries `#cartItemCount`, which lib/domains/cart reads. */
  viewCart: `${BILLING}/cart.php?a=view`,
  /**
   * Web development (WHMCS group 13, created 2026-11-25). Hourly = product 47:
   * one-time, the customer picks the hours ($129 each) on the configure step.
   * Retainers = products 48/49/50, monthly. Extra hours on an existing service
   * are the "Extra development hours" add-on (id 2), bought from the client area.
   */
  webDevHourly: `${BILLING}/cart.php?a=add&pid=47`,
  webDevRetainers: `${BILLING}/store/web-development`,
  /**
   * The transfer cart, prefilled. Same `query` contract as `searchDomain`, and
   * verified the same way: the transfer page fills `#inputTransferDomain` from
   * it. A name that came back registered is not a dead end — it is a transfer
   * candidate, and this is where that intent goes.
   */
  transferDomainSearch: (domain: string) =>
    `${BILLING}/cart.php?a=add&domain=transfer&query=${encodeURIComponent(domain)}`,
  transferDomain: `${BILLING}/cart.php?a=add&domain=transfer`,
  /** Product group index, e.g. store("cloud-hosting"). */
  store: (group: string) => `${BILLING}/store/${group}`,
  /** Specific plan, e.g. order("cloud-hosting", "turbo-cloud"). */
  order: (group: string, plan: string) => `${BILLING}/store/${group}/${plan}`,
} as const;

/** Sister products, cross-linked from the current site. */
export const sisterProducts = [
  {
    name: "ConvoAI",
    href: "https://convoai.cloud/",
    description: "AI agents and your team, answering customers together, day and night.",
  },
  {
    name: "CallFlow",
    href: "https://callflow.serverlys.com/",
    description: "Picks up the phone when you cannot.",
  },
] as const;
