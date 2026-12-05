import type { FaqItem } from "@/components/ref/faqs";
import { BLACK_FRIDAY, blackFridayActive, formatPrice, groupById, maxDealPct, quote } from "@/data/pricing";

const CLOUD_PLANS = groupById("cloud")?.plans ?? [];
const SALE = blackFridayActive();
const UP_TO = `${maxDealPct("cloud")}%`;
const PROMO = `${Math.round(BLACK_FRIDAY.pct * 100)}%`;

/**
 * Cloud hosting page content.
 *
 * Started as a 1:1 rebuild of hostinger.com/cloud-hosting. 2026-12-05 (Edgar:
 * "ensure the cloud hosting has sale strategy wording and anything that
 * doesn't belong there remove it or replace it") every claim that was the
 * reference's rather than ours was removed or replaced: no dedicated IP, no
 * "4x speed / 20x resources", no CDN "+40%", no 1-minute / 10-language
 * priority support, no Node.js, no free email, no tags/client-access panel.
 * What is left is what the WHMCS product description and the store sell:
 * tblproducts pid 1, 4, 2, 5 and data/pricing.ts. Sale copy switches itself
 * off when the Christmas Sale ends (blackFridayActive()).
 */

export const HERO = {
  title: "Cloud hosting: power without the complexity",
  /** The sale hero's headline (BlackFridayProductHero). */
  saleHeadline: "Managed cloud hosting this Christmas",
  /** Every line is on the WHMCS product description, or the plan's own price terms. */
  bullets: [
    "Free domain for 1 year and free website migration",
    "Unlimited NVMe storage on LiteSpeed servers",
    "Free SSL and daily backups on every plan",
    "AI website chat that answers your visitors 24/7",
  ],
  guarantee: "30-day money-back guarantee",
};

export const PRICING_HEAD = {
  title: SALE ? "Lock in your Christmas deal on cloud hosting" : "Choose the right cloud hosting plan",
  description: SALE
    ? `Up to ${UP_TO} off on 36 months, a free domain for 1 year and free migration. 30 days to change your mind.`
    : "Get started in complete confidence. Our 30-day money-back guarantee means it’s risk-free.",
  cta: "Choose plan",
  compare: "View all features",
  disclaimer: SALE
    ? `Prices are per month for the term you pick, paid upfront for that term. The Christmas Sale takes ${PROMO} off your first payment; renewals are at the regular price. Taxes are added at checkout.`
    : "Prices are shown per month for the term you pick and are paid upfront for that term; every term renews at the same price. Taxes, and any setup fee shown on the plan, are added at checkout.",
};

export const DASHBOARD = {
  badge: "Serverlys client area",
  title: "All your sites in one account",
  description:
    "Manage hosting, domains and invoices from your Serverlys client area, and open cPanel in one click for your files, databases and WordPress installs.",
  cta: SALE ? "Claim deal" : "Choose your plan",
};

export const BANNER = {
  title: SALE ? "Your Christmas deal is one click away" : "Your website is one step away",
  description: SALE
    ? `Up to ${UP_TO} off cloud hosting, a free domain for 1 year and free migration. If it is not right, tell us within 30 days for a refund.`
    : "Try Serverlys cloud hosting risk-free. If it is not right, tell us within 30 days for a refund.",
  cta: SALE ? "Claim deal" : "View plans",
};

export const FAQ_HEAD = {
  title: "Cloud hosting FAQs",
  description:
    "Find answers to frequently asked questions about cloud web hosting services.",
};

/** "Starter Cloud: $3.12/mo on 36 months ($112.27 today), renews at $178.20" — real quote() figures. */
const PRICE_LINES = CLOUD_PLANS.map((p) => {
  const q = quote(p, "triennially");
  return q.bf
    ? `${p.name}: ${formatPrice(q.bf.perMonth)}/mo on 36 months (${formatPrice(q.bf.today)} today with the Christmas Sale), renews at ${formatPrice(q.total)}`
    : `${p.name}: ${formatPrice(q.perMonth)}/mo on 36 months (${formatPrice(q.today)} today), renews at the same price`;
});

const SPEC_LINES = CLOUD_PLANS.map((p) => `${p.name}: ${p.specs.sites}, ${p.specs.visits}, ${p.specs.memory} RAM`);

export const FAQS: FaqItem[] = [
  {
    q: "What is cloud hosting?",
    a: [
      {
        type: "p",
        runs: [{ text: "Cloud hosting is a faster, more powerful step up from entry-level shared hosting." }],
      },
      {
        type: "p",
        runs: [
          {
            text: "Serverlys managed cloud hosting runs on NVMe storage and LiteSpeed servers, with more memory and visits on every tier than an entry shared plan. It’s also fully managed, so we take care of the technical work and you can focus on the project.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "It’s the perfect solution for website owners looking for the power and stability of a virtual private server (VPS), without the complexity of managing one.",
          },
        ],
      },
    ],
  },
  {
    q: "Why should I get cloud hosting services?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Whether you run an online store or a busy business site, cloud hosting gives you more memory and room for traffic than entry-level hosting, so pages stay fast as you grow, and it stays as easy to use as any hosting account.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "It also suits web designers and agencies: Plus hosts up to 7 websites, and Turbo and Business host unlimited websites, all from one account.",
          },
        ],
      },
    ],
  },
  {
    q: "How can I migrate my websites to Serverlys’ cloud plan?",
    a: [
      {
        type: "p",
        runs: [
          { text: "Migrating your website to Serverlys", href: "/migrations" },
          {
            text: " is free. Choose your cloud plan and send a migration request, and our team moves your sites, up to your plan’s website limit. We copy everything to staging first, your site stays online while we work, and DNS switches only when you say. ",
          },
          { text: "See how migration works", href: "/migrations" },
          { text: "." },
        ],
      },
    ],
  },
  {
    q: "How much does cloud hosting cost? How easy is it to upgrade to a cloud plan?",
    a: [
      {
        type: "p",
        runs: [{ text: "Pick the plan that fits your project. These are the prices on a 36-month plan, the best value:" }],
      },
      /* Read from data/pricing.ts quote(), so these match the plan cards above. */
      { type: "ul", items: PRICE_LINES },
      {
        type: "p",
        runs: [
          {
            text: "Every cloud plan includes free SSL, daily backups, free migration, LiteSpeed caching, ConvoAI Essentials AI website chat and a 30-day money-back guarantee. Plans of 12 months or longer also include a free domain for the first year.",
          },
        ],
      },
      {
        type: "p",
        runs: [{ text: "Already a customer? You can upgrade to a bigger plan from your client area at any time." }],
      },
    ],
  },
  {
    q: "Is ConvoAI included with my hosting plan?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Yes. Every hosting plan comes with ConvoAI Essentials at no extra cost: an AI assistant that answers visitors in a chat window on your website, with 65 AI replies every 14 days. Your ConvoAI account is set up when your hosting goes live, and the sign-in email arrives with your hosting welcome email. ConvoAI Pro adds WhatsApp, email and higher limits if you need them.",
          },
        ],
      },
    ],
  },
  {
    q: "What is the difference between cloud and traditional hosting?",
    a: [
      {
        type: "p",
        runs: [
          { text: "Entry-level shared hosting", href: "/shared-hosting" },
          {
            text: " puts many sites on tightly limited resources. Our cloud plans give each account more memory (2 to 8 GB RAM), unlimited NVMe storage and LiteSpeed caching, so your site stays fast when traffic grows.",
          },
        ],
      },
    ],
  },
  {
    q: "What is the difference between VPS and cloud server hosting?",
    a: [
      {
        type: "p",
        runs: [
          { text: "VPS hosting", href: "/vps-hosting" },
          {
            text: " provides dedicated resources and root access, ensuring rock-solid performance and allowing you to self-manage the server and customize your hosting environment to your specific needs. Since it’s a self-managed service, VPS hosting requires more technical skills.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Meanwhile, cloud hosting combines the power of a VPS and the simplicity of managed web hosting. It features a pre-built environment and an easy-to-use control panel, so you can enjoy a fast and secure website without dealing with the complexity of VPS hosting.",
          },
        ],
      },
    ],
  },
  {
    q: "What’s the difference between a server and cloud hosting?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "A server is basically a physical machine or a computer that stores website files. When you buy a hosting service, you essentially rent space in a server to host your site.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "Now, you can rent the whole physical machine exclusively for your site. It’s called a dedicated server. However, it’s super expensive, and you need advanced technical knowledge to manage the server.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "An easier and more affordable solution is to host multiple websites in one server, which is called shared hosting. Here, server maintenance is handled by the hosting provider, and you’ll get a control panel to manage your account easily.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "But there’s also a downside to this: since you’re sharing server resources with other users, any issues experienced by other sites can directly affect your website too.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "If you want to get the power of a dedicated server and the ease of use of shared hosting, a managed cloud hosting solution is the perfect choice. It gives you a lot more server resources and power than shared hosting, while still providing an intuitive control panel.",
          },
        ],
      },
    ],
  },
  {
    q: "What support do I get?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "ConvoAI answers your questions on our website and in your client area 24/7, and hands you to our team when a person is the better answer. You can also open a support ticket from your client area at any time, in English or Spanish.",
          },
        ],
      },
    ],
  },
  {
    q: "What resources does each cloud plan include?",
    a: [
      { type: "p", runs: [{ text: "Each cloud plan has its own website, traffic and memory allowance:" }] },
      { type: "ul", items: SPEC_LINES },
      {
        type: "p",
        runs: [
          { text: "Storage is unlimited NVMe and bandwidth is unmetered on every plan, under fair use. See every plan side by side in the " },
          { text: "full plan comparison", href: "/pricing#compare-heading" },
          { text: "." },
        ],
      },
    ],
  },
  {
    q: "Are you using SSD as storage for managed cloud hosting plans?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "We use the NVMe SSD technology in all cloud hosting packages. It’s a storage protocol designed to read, write, and transfer data much faster than traditional solid-state drives (SSD).",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "NVMe SSD storage is suitable for projects that require high-speed data access and stable performance, such as eCommerce stores, online course platforms, community forums, travel aggregator sites, and others.",
          },
        ],
      },
    ],
  },
];
