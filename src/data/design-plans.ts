import { billing } from "./company";

/**
 * Website design plans — one-time project prices, set by Edgar on
 * 2026-10-13 ("our price plans, just $100 less" than DreamHost's custom web
 * design tiers). Starting prices: every project is scoped in writing first.
 *
 * Each plan is a WHMCS product in the "website-design" group (pids 33/34/35,
 * added 2026-10-13), so the call to action is a direct cart link. They are a
 * different offer from the store's monthly "Contractor Website Plans" (pids
 * 23/24).
 */

export type DesignPlan = {
  id: "starter" | "plus" | "pro" | "signature";
  name: string;
  /** WHMCS product id in the "website-design" group. */
  pid: number;
  /** One-time starting price in USD. */
  price: number;
  subpages: number;
  summary: string;
  /** Marketing label on the card ("Most popular", "High-end"). */
  badge?: string;
  /**
   * The plan's own full feature list, when it is not "the standard list with a
   * different subpage count" (the high-end plan). Mirrors its WHMCS description.
   */
  features?: readonly string[];
};

export const designPlans: readonly DesignPlan[] = [
  {
    id: "starter",
    name: "Starter",
    pid: 33,
    price: 1399,
    subpages: 5,
    summary:
      "For a new or smaller business: a custom homepage, the core pages and a blog ready to rank.",
  },
  {
    id: "plus",
    name: "Plus",
    pid: 34,
    price: 1899,
    subpages: 10,
    badge: "Most popular",
    summary:
      "For a bigger site with more services to show, more content and some custom functionality.",
  },
  {
    id: "pro",
    name: "Pro",
    pid: 35,
    price: 2699,
    subpages: 15,
    summary:
      "For content-heavy sites with lots of pages, products and more complex requirements.",
  },
  /*
   * High-end plan, 2026-12-05 (Edgar): the premium anchor. Priced at
   * $5,295.95 so the full-service option is real AND the three core plans read
   * as the good deal beside it (price anchoring). Everything listed is a real
   * deliverable, mirrored 1:1 in WHMCS product 51's description, so it must
   * stay deliverable: change both together.
   */
  {
    id: "signature",
    name: "Signature",
    pid: 51,
    price: 5295.95,
    subpages: 30,
    badge: "High-end",
    summary:
      "Our full-service build: a custom design on every page, an online store, payments, bookings and a year of hosting.",
    features: [
      "100% custom design on every page",
      "30 subpages",
      "WooCommerce online store (up to 100 products added)",
      "Online payments set up (Stripe and PayPal)",
      "Online booking or quote request system",
      "Custom logo and brand kit",
      "On-page SEO for every page",
      "Speed and Core Web Vitals optimization",
      "ConvoAI AI chat trained on your business",
      "12 months of Business Cloud hosting included",
      "Dedicated project manager",
      "3 rounds of revisions",
      "30 days of post-launch support",
      "WordPress training session",
    ],
  },
];

/** What every plan includes, besides its subpage count. */
export const designIncludes = [
  "100% custom homepage",
  "WordPress implementation",
  "Web style guide",
  "SEO-friendly blog",
  "Analytics setup",
] as const;

export const designFeatures = (plan: DesignPlan): readonly string[] =>
  plan.features ?? [designIncludes[0], `${plan.subpages} subpages`, ...designIncludes.slice(1)];

export const designOrderUrl = (plan: DesignPlan) =>
  `${billing.root}/cart.php?a=add&pid=${plan.pid}&carttpl=Serverlys`;

/** "$1,399" for whole prices, "$5,295.95" when there are cents. */
export const formatDesignPrice = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const designFromPrice = Math.min(...designPlans.map((p) => p.price));
