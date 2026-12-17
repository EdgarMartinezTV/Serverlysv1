import { designPlans, formatDesignPrice } from "@/data/design-plans";
import { company } from "@/data/company";

/**
 * /web-design-miami copy (2026-12-09). Edgar approved Miami targeting for the
 * web design service (hosting stays a global brand). Facts used: Serverlys,
 * LLC is a Miami company founded in 2022 (/about), the 305 phone number in
 * data/company.ts, the real design plans, and the site's own English/Spanish
 * support. No client names, reviews, rankings or turnaround times are claimed.
 */

export const AREAS = {
  "Miami-Dade": [
    "Downtown Miami",
    "Brickell",
    "Wynwood",
    "Little Havana",
    "Coral Gables",
    "Coconut Grove",
    "Doral",
    "Hialeah",
    "Miami Beach",
    "Kendall",
    "Homestead",
    "Aventura",
    "Miami Lakes",
    "North Miami",
  ],
  Broward: ["Fort Lauderdale", "Hollywood", "Pembroke Pines", "Miramar", "Weston", "Davie", "Plantation", "Coral Springs"],
} as const;

export const LOCAL = [
  {
    title: "In English and in Spanish",
    body: "Many of your customers search in Spanish. We work in both languages, and a Spanish version of your pages can be part of your written scope from day one.",
  },
  {
    title: "Found in Miami searches",
    body: "Service-area pages for the neighborhoods you work in, your phone and hours where Google reads them, and tap-to-call on every page, so “near me” searches can find you.",
  },
  {
    title: "A Miami team on your project",
    body: `Serverlys is a Miami company. Email ${company.email} or chat with us on any page and you reach the people who design, build and host your site, not a call centre.`,
  },
] as const;

export const MIAMI_FAQS = [
  {
    question: "How much does a website cost in Miami?",
    answer: `Our prices are the same fixed one-time project prices wherever you are: ${designPlans
      .map((p) => `${p.name} from ${formatDesignPrice(p.price)} (${p.subpages} subpages)`)
      .join(", ")}. Every plan includes a custom homepage, WordPress build, web style guide, SEO-friendly blog and analytics. Your final price is agreed in a written scope before any work starts.`,
  },
  {
    question: "Are you based in Miami?",
    answer: `Yes. Serverlys, LLC is a Miami company, founded in 2022. We design and build websites for businesses across Miami-Dade and Broward, and you can reach us at ${company.email} or through the chat on any page.`,
  },
  {
    question: "Can you build my website in English and Spanish?",
    answer:
      "Yes. We work in both languages. Tell us which pages you need in Spanish and they go into your written scope, with the price agreed before we start.",
  },
  {
    question: "Will my website show up when people in Miami search for my business?",
    answer:
      "Every site is built with the foundations search engines need: clean structure, page titles, speed, your business details and pages for the areas you serve. Ranking for competitive Miami searches takes ongoing work, which is what our SEO plans are for. We never promise a position.",
  },
  {
    question: "Do you only work with Miami businesses?",
    answer:
      "No. We work with businesses anywhere in the US, and most projects run on calls and screen shares. Being in Miami means we know the market, the neighborhoods and the bilingual customers your site has to speak to.",
  },
  {
    question: "What if I don’t like the design?",
    answer:
      "You see your custom homepage and web style guide before anything else is built. If you cancel before we deliver your first design draft, we refund the package in full. After that, everything delivered is yours to keep.",
  },
  {
    question: "Do I own my website?",
    answer:
      "Yes. The design, the content and the WordPress site belong to you, and you keep everything you have paid for if you ever leave.",
  },
  {
    question: "Is hosting included?",
    answer:
      "On Signature, 12 months of Business Cloud hosting are included. Starter, Plus and Pro are design and build only; the site can run on our hosting or on hosting you already have.",
  },
] as const;
