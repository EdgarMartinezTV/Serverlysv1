import type { FaqItem } from "@/components/ref/faqs";

/**
 * Custom development page content (2026-12-22).
 *
 * WHAT THIS PAGE IS. The request page for one-off custom work: a WordPress
 * plugin built for one business, a change to an existing website, a CRM
 * customised or connected to the rest of the stack. Edgar asked for it "just
 * like /automations", so it reuses that page's dark layout band for band; only
 * the proposition and the artwork are new.
 *
 * How it differs from /website-development: that page sells HOURS (book $129/h
 * or a retainer straight into the cart). This one sells a PROJECT: describe
 * what you need, we scope it on a call and quote it in writing. Both are true
 * and both point at the same WHMCS products for billing, so the FAQ links
 * across instead of repeating the rate card.
 *
 * ⚠ CLAIMS TO KEEP HONEST, same spirit as /automations:
 *   · no testimonials, ratings, logos-as-endorsement or client names;
 *   · no promise that code never breaks — the promise is staging first,
 *     tested before it reaches the live site, and fixed if it does break.
 *     That is why the release-log art shows one failed check that was
 *     fixed BEFORE going live. Do not tidy that row away;
 *   · prices quoted are only the real WHMCS ones ($129/h, retainers from
 *     $119/month = 1 h; 5 h = $495 → $99/h).
 */

/* ==========================================================================
   Hero
   ======================================================================== */

export const HERO = {
  eyebrowPrefix: "Built for ",
  eyebrowAccent: "your",
  eyebrowSuffix: " business, not everyone's",
  title: "Custom development",
  bullets: [
    "Custom WordPress plugins built for exactly what you need",
    "Changes, fixes and new features on your existing website",
    "CRM setup, customisation and integrations",
  ],
  cta: "Request a project",
  guarantee: "A call first — we scope it and quote in writing before any work",
};

/** The embedded Google Calendar booking band (#book). */
export const BOOKING = {
  title: "Book your free scoping call",
  lede: "Pick a time for a 30-minute video call with Edgar, founder of Serverlys. Tell us what you need built or changed; we work out the scope together and send a written quote, before anything is charged.",
  frameTitle: "Book a call with Serverlys",
  openLabel: "Book a call",
  fallbackPrefix: "Calendar not loading?",
  fallbackLink: "Open the booking page",
  planQuestion: "Which plan is this call about?",
  planUnsure: "Not sure yet",
  planNote: "Not sure? That's fine. We confirm the size of the job on the call.",
};

export const SUBNAV = [
  { id: "plans", label: "Plans" },
  { id: "how-it-works", label: "How it works" },
  { id: "what-we-build", label: "What we build" },
  { id: "platforms", label: "Platforms" },
  { id: "book", label: "Book a call" },
  { id: "faq", label: "FAQ" },
] as const;

/* ==========================================================================
   Plans
   ======================================================================== */

export const PLANS_HEAD = {
  title: "Pick the size of the job",
  description: "Every project starts with a free scoping call. You get a written quote before any work begins.",
};

export const PLANS = [
  {
    name: "Small change",
    summary: "A fix, a tweak or one new feature on a site you already have.",
    specs: ["Bug fixes and broken pages", "Layout, form and content changes", "Tested on staging first", "Usually done in days"],
  },
  {
    name: "Custom build",
    summary: "A plugin, an integration or a CRM set up the way you work.",
    featured: true,
    specs: ["Custom WordPress plugin or feature", "CRM setup and integrations", "Written scope and fixed quote", "Code and documentation handed over"],
  },
  {
    name: "Ongoing development",
    summary: "Hours every month for changes, without starting a new project.",
    specs: ["Monthly hours that roll into work", "Your requests prioritised", "Updates and fixes to what we built", "Extra hours added any time"],
  },
] as const;

export const PLAN_CARD = {
  featuredRibbon: "Most requested",
  price: "Custom quote",
  priceNote: "After a free scoping call",
  cta: "Book the scoping call",
  footnote: "Written quote first. Nothing to sign before the call.",
};

export type IncludedItem = { label: string; addon?: boolean };

export const INCLUDED: {
  titleBefore: string;
  titleAccent: string;
  titleAfter: string;
  columns: readonly (readonly IncludedItem[])[];
  addonLabel: string;
} = {
  titleBefore: "Every project comes with ",
  titleAccent: "the parts freelancers skip",
  titleAfter: "",
  columns: [
    [
      { label: "Written scope before any work" },
      { label: "Built and tested on staging" },
      { label: "Backup taken before going live" },
    ],
    [
      { label: "Code kept in version control" },
      { label: "Plain-English handover notes" },
      { label: "Fixes if our work breaks" },
    ],
    [
      { label: "Updates while it is being built" },
      { label: "No surprise invoices" },
      { label: "The code is yours", addon: true },
    ],
  ],
  addonLabel: "No lock-in",
};

/* ==========================================================================
   How it works
   ======================================================================== */

export const PROCESS = {
  title: "How a custom project gets built",
  description:
    "You do not need a technical brief. Tell us the problem in your own words, and we turn it into something that works on your site.",
  steps: [
    {
      key: "scope",
      n: "01",
      title: "We scope it",
      body: "A call about what you need, who uses it and what it has to connect to. You get the scope and the quote in writing.",
    },
    {
      key: "build",
      n: "02",
      title: "We build it",
      body: "On a staging copy of your site, never on the live one. You see progress as it happens, not a surprise at the end.",
    },
    {
      key: "test",
      n: "03",
      title: "You test it",
      body: "You try it on staging and tell us what to change. It goes live when you are happy with it, with a backup taken first.",
    },
    {
      key: "own",
      n: "04",
      title: "You own it",
      body: "The code is yours, with notes on how it works. Keep it with us, hand it to another developer, or change it later.",
    },
  ],
  cta: "Book the scoping call",
};

/* ==========================================================================
   What we build — bento
   ======================================================================== */

export const BENTO = {
  title: "What people ask us to build",
  cards: [
    {
      key: "plugin",
      title: "Custom WordPress plugins",
      body: "The feature no plugin in the directory does quite right — a booking rule, a pricing calculator, a WooCommerce checkout step, a members area. Built for your site, without the bloat of a plugin made for everyone.",
    },
    {
      key: "site",
      title: "Website changes and fixes",
      body: "The broken form, the slow page, the layout that falls apart on a phone, the feature you were promised and never got.",
    },
    {
      key: "crm",
      title: "CRM customisation",
      body: "Fields, pipelines and automations that match how you actually sell, plus your website's leads landing in the CRM on their own.",
    },
    {
      key: "integrations",
      title: "Integrations between your tools",
      body: "Your website, store, CRM, payments and email talking to each other through their APIs, so nobody copies data between them by hand.",
    },
  ],
} as const;

/* ==========================================================================
   Platforms
   ======================================================================== */

export const INTEGRATE = {
  title: "Works on the platforms you already run",
  body: "Most of our work is on WordPress and WooCommerce, and on connecting them to the CRM, payment and email tools a business already pays for. If a tool has an API, we can usually connect it. Nothing here asks you to rebuild your site from scratch.",
  chips: ["WordPress and WooCommerce", "HubSpot, Zoho, GoHighLevel and more", "Stripe, PayPal and Square", "Any tool with an API"],
  cta: "Ask about your setup",
};

/* ==========================================================================
   Quality — the release-log band
   ======================================================================== */

export const RELIABILITY = {
  title: "Tested before it touches your live site",
  /** ⚠ Deliberately does not claim nothing ever breaks. See the file header. */
  body: "The usual way custom work goes wrong is a change made straight on the live site, at the worst possible moment. We build on a staging copy, check it on desktop and mobile, take a backup, and only then release it. And if something we built does break later, we fix it.",
  points: [
    { label: "Staging first", detail: "Your live site keeps working while we build." },
    { label: "Checked before release", detail: "Forms, checkout and mobile tested, not assumed." },
    { label: "A way back", detail: "A backup before every release, so any change can be undone." },
  ],
  cta: "Talk through your project",
};

/* ==========================================================================
   Request — the conversation band
   ======================================================================== */

export const TRIGGERS = {
  title: "It starts with you describing the problem",
  body: "You do not need to know what a hook or an endpoint is. Tell us what is slowing you down or what you wish your site did, and we will work out how to build it — and tell you honestly if an existing plugin already does the job for less.",
  cta: "Request a project",
  ctaHref: "#book",
  features: [
    {
      icon: "chart",
      title: "A written scope",
      body: "What will be built, what will not, and when — agreed before any work starts.",
    },
    {
      icon: "shield",
      title: "A quote you can hold us to",
      body: "Priced from the scope, so the invoice matches what you agreed to.",
    },
    {
      icon: "restore",
      title: "Progress you can see",
      body: "A staging link to try as it is built, so feedback happens early instead of at the end.",
    },
  ],
} as const;

/* ==========================================================================
   Related
   ======================================================================== */

export const TUTORIALS = {
  title: "Related ways we can help",
  cta: "All services",
  ctaHref: "/sitemap",
  cards: [
    { key: "hours", title: "Book development hours", href: "/website-development" },
    { key: "automations", title: "Automate your daily admin", href: "/automations" },
    { key: "hosting", title: "WordPress hosting for your site", href: "/wordpress-hosting" },
  ],
} as const;

/* ==========================================================================
   Closing banner
   ======================================================================== */

export const BANNER = {
  overline: "Start with one request",
  title: "Tell us what you wish your website did",
  cta: "Book the scoping call",
};

/* ==========================================================================
   FAQs
   ======================================================================== */

export const FAQ_HEAD = {
  title: "Questions about custom development",
  description: "What we build, what it costs, and what happens after it goes live.",
};

export const FAQS: readonly FaqItem[] = [
  {
    q: "What kind of custom work do you do?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Custom WordPress plugins, new features and fixes on existing websites, WooCommerce changes, CRM setup and customisation, and integrations between the tools a business uses — website, store, CRM, payments, email. If it runs on the web and has an API, we can usually work with it.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          {
            text: "If an existing plugin or tool already does what you need, we will tell you on the call rather than build something you do not need.",
          },
        ],
      },
    ],
  },
  {
    q: "Do I need a technical brief?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "No. Describe the problem in your own words — screenshots and examples of sites you like help. We turn that into a written scope you can check before anything is built.",
          },
        ],
      },
    ],
  },
  {
    q: "What does it cost?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Every project is quoted in writing after the scoping call, so you know the price before work starts. Our development rate is $129 an hour, and monthly retainers bring it down to as low as $99 an hour for ongoing work.",
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "If you already know you just need a few hours, you can " },
          { text: "book development hours", href: "/website-development" },
          { text: " directly. Otherwise, " },
          { text: "book a call", href: "#book" },
          { text: "." },
        ],
      },
    ],
  },
  {
    q: "How long does a project take?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "A small change is usually days. A custom plugin or CRM integration is usually one to a few weeks, depending on how much it has to connect to. The written scope includes a timeline, so you know before we start.",
          },
        ],
      },
    ],
  },
  {
    q: "Will it break my live website?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "We build and test on a staging copy, so your live site keeps working while we work. Before anything is released we take a backup, so a change can be rolled back if it causes a problem. If something we built breaks later, we fix it.",
          },
        ],
      },
    ],
  },
  {
    q: "Does my site need to be hosted with Serverlys?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "No. We work on sites hosted anywhere, as long as we can get the access we need. If you would like to move it to us as well, migrations are free.",
          },
        ],
      },
    ],
  },
  {
    q: "Who owns the code?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "You do, once the project is paid. You get the code and plain-English notes on how it works, so you can keep working with us or hand it to another developer later.",
          },
        ],
      },
    ],
  },
  {
    q: "What happens after it goes live?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "If something we built does not work as agreed, we fix it. For new changes, updates and requests as your business grows, a monthly retainer keeps hours ready so you do not have to start a new project each time.",
          },
        ],
      },
    ],
  },
];
