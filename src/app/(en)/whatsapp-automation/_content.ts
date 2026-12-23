import type { FaqItem } from "@/components/ref/faqs";
import { billing } from "@/data/company";
import { convoPro, formatAgentPrice } from "@/data/ai-agent-plans";
import { BLACK_FRIDAY, bfPrice, blackFridayActive } from "@/data/pricing";

/**
 * WhatsApp CRM automation page content (2026-12-22).
 *
 * WHO IT IS FOR. Businesses that run their sales on WhatsApp: the owner's
 * phone is the CRM, labels are the pipeline, and a lead is lost whenever
 * nobody answers in time. Sold on ConvoAI, the AI Employee that works the
 * chats like a trained staff member, 24/7.
 *
 * LAYOUT (third pass, Edgar: "look exactly like hostinger.com/self-hosted-n8n").
 * Band order and shapes follow the live reference as captured 2026-12-22:
 * hero → 4-item rail → 4 plan cards + "Included in every plan" → split
 * integrate band → bento → (their global-infrastructure band = our Meta
 * rules) → (their review carousel = our example chats, NOT reviews) →
 * related guides → angled banner → booking → two-column FAQ.
 *
 * ⚠ CLAIMS TO KEEP HONEST. Every feature named here is a real ConvoAI feature
 * (data/ai-agent-plans.ts, convoai.cloud/omnichannel):
 *   · WhatsApp = Meta's official Cloud API via Embedded Signup, a Pro feature;
 *   · broadcasts are APPROVED TEMPLATES to a segment, opted-out skipped;
 *   · Meta's policies and charges apply, billed by Meta (no "no markup" claim:
 *     unverified);
 *   · the AI Employee hands over to a person: never "replaces your team";
 *   · no language count, no free trial, no WhatsApp Business app coexistence
 *     claim, no money-back guarantee (none exists for ConvoAI);
 *   · no testimonials, ratings, client names or WhatsApp/Meta logos. The
 *     example chats are labelled as examples; every name is fictional.
 *   · the sale price is the real Christmas Sale (data/pricing.ts BLACK_FRIDAY)
 *     on ConvoAI Pro's first month, and disappears after it ends.
 */

const PRO_N = convoPro.monthly ?? 0;
const PRO = formatAgentPrice(PRO_N);
const PRO_YEAR = formatAgentPrice(convoPro.yearly ?? 0);
export const SALE_ON = blackFridayActive();
const PRO_SALE = formatAgentPrice(bfPrice(PRO_N));
const SALE_PCT = `${Math.round(BLACK_FRIDAY.pct * 100)}%`;

/* ==========================================================================
   Hero
   ======================================================================== */

export const HERO = {
  eyebrowPrefix: SALE_ON ? "Up to " : "For businesses that sell on ",
  eyebrowAccent: SALE_ON ? `${SALE_PCT} off` : "WhatsApp",
  eyebrowSuffix: SALE_ON ? " WhatsApp automation" : "",
  title: "WhatsApp CRM automation: an AI Employee, 24/7",
  bullets: [
    "Answer every chat in seconds, day and night",
    "Save, tag and follow up every lead automatically",
    "Book appointments and send reminders in the chat",
  ],
  cta: "Choose your plan",
  guarantee: "Official WhatsApp Cloud API by Meta",
};

/** The embedded Google Calendar booking band (#book). */
export const BOOKING = {
  title: "Book your free WhatsApp setup call",
  lede: "Pick a time for a 30-minute video call with Edgar, founder of Serverlys. Show us how you sell on WhatsApp today; we show you what your AI Employee would handle, before anything is charged.",
  frameTitle: "Book a call with Serverlys",
  openLabel: "Book a call",
  fallbackPrefix: "Calendar not loading?",
  fallbackLink: "Open the booking page",
  planQuestion: "Which plan is this call about?",
  planUnsure: "Not sure yet",
  planNote: "Not sure? That's fine. We work out the right setup on the call.",
};

/** The sticky rail: four items, like the reference. */
export const SUBNAV = [
  { id: "plans", label: "Pricing" },
  { id: "what-it-does", label: "What it does" },
  { id: "meta-rules", label: "Meta rules" },
  { id: "faq", label: "FAQ" },
] as const;

/* ==========================================================================
   Plans — the reference's four VM cards
   ======================================================================== */

export const PLANS_HEAD = {
  title: "Choose a plan for WhatsApp automation",
};

export type SpecIconName = "bolt" | "chat" | "funnel" | "calendar" | "plug" | "brain" | "doc" | "check" | "refresh" | "star" | "users" | "building" | "brand" | "shield";

export type WaPlan = {
  id: string;
  name: string;
  badge: string;
  description: string;
  was?: string;
  price: string;
  per?: string;
  note: string;
  cta: string;
  href: string;
  featured?: boolean;
  specs: readonly { icon: SpecIconName; strong: string; rest: string }[];
};

export const PLANS: readonly WaPlan[] = [
  {
    id: "diy",
    name: "Do it yourself",
    badge: SALE_ON ? `${SALE_PCT} off` : "Self-serve",
    description: "Connect your number and train your AI Employee yourself, in ConvoAI.",
    ...(SALE_ON ? { was: PRO } : {}),
    price: SALE_ON ? PRO_SALE : PRO,
    per: "/mo",
    note: SALE_ON
      ? `Christmas Sale: ${PRO_SALE} for the first month, then ${PRO}/mo, or ${PRO_YEAR} a year. Meta's message charges are billed by Meta.`
      : `ConvoAI Pro. Or ${PRO_YEAR} a year. Meta's message charges are billed by Meta.`,
    cta: "Choose plan",
    href: billing.order("convoai", "convoai-pro"),
    specs: [
      { icon: "bolt", strong: "Unlimited", rest: " AI replies, 24/7" },
      { icon: "chat", strong: "WhatsApp,", rest: " website chat and email" },
      { icon: "funnel", strong: "CRM pipeline", rest: " and lead scoring" },
      { icon: "calendar", strong: "Bookings", rest: " and reminders" },
    ],
  },
  {
    id: "setup",
    name: "Done for you",
    badge: "Most requested",
    description: "We connect your number, train your AI Employee and build your pipeline.",
    featured: true,
    price: PRO,
    per: "/mo + setup",
    note: "ConvoAI Pro plus a one-time setup, quoted in writing after a free call. Nothing to sign before the call.",
    cta: "Choose plan",
    href: "#book",
    specs: [
      { icon: "plug", strong: "Number connected", rest: " for you" },
      { icon: "brain", strong: "AI Employee trained", rest: " on your business" },
      { icon: "doc", strong: "Templates written", rest: " and submitted to Meta" },
      { icon: "check", strong: "Opt-in", rest: " added to your forms" },
    ],
  },
  {
    id: "managed",
    name: "Fully managed",
    badge: "Automations",
    description: "Everything in Done for you, plus WhatsApp connected to all your other tools.",
    price: PRO,
    per: "/mo + build",
    note: "ConvoAI Pro plus the build, quoted in writing after a free call. Changes made by us on request.",
    cta: "Choose plan",
    href: "#book",
    specs: [
      { icon: "refresh", strong: "Leads synced", rest: " to your CRM or sheets" },
      { icon: "bolt", strong: "Follow-up flows", rest: " built for you" },
      { icon: "star", strong: "Review requests", rest: " after every job" },
      { icon: "shield", strong: "Monthly check", rest: " of answers" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Multi-location",
    description: "Several AI Employees for several locations or brands, with your brand on everything.",
    price: "Custom",
    note: "ConvoAI Enterprise, priced for your locations and volume. Talk to us about your setup.",
    cta: "Choose plan",
    href: "#book",
    specs: [
      { icon: "users", strong: "Unlimited", rest: " AI Employees" },
      { icon: "building", strong: "Several locations", rest: " or brands" },
      { icon: "brand", strong: "White label,", rest: " your brand everywhere" },
      { icon: "shield", strong: "SLA", rest: " and GDPR DPA" },
    ],
  },
];

/** "Included in every plan" — dotted-underline items explain themselves on hover/focus, like the reference. */
export const INCLUDED = {
  title: "Included in every plan",
  items: [
    { label: "Official WhatsApp Cloud API", tip: "Your number runs on Meta's own API, connected with Embedded Signup. No unofficial tools." },
    { label: "Shared team inbox", tip: "Everyone on your team sees and answers the same WhatsApp number from the browser." },
    { label: "Contacts with full history", tip: "Each customer becomes a contact with every message, tag and booking in one place." },
    { label: "Handoff to a person", tip: "The AI Employee passes the chat to your team with a summary, whenever it should." },
    { label: "24-hour window tracking", tip: "Each chat shows whether Meta's customer-service window is open and how long is left." },
    { label: "Opt-outs skipped", tip: "Contacts who asked you to stop are left out of every broadcast automatically." },
    { label: "Approved templates", tip: "Reminders, follow-ups and offers with images, buttons and lists, approved by Meta." },
    { label: "Click-to-WhatsApp ads attribution", tip: "See which ad each conversation came from." },
    { label: "Analytics and reports", tip: "Conversations, leads, bookings and handoffs, over any period." },
  ],
  footnote: "Every plan except Enterprise runs on ConvoAI Pro. Meta's WhatsApp message charges are separate and billed by Meta.",
  compareLabel: "Compare all features",
  compareHide: "Hide comparison",
};

/** The comparison table behind "Compare all features". true = included. */
export const COMPARE: {
  sections: readonly { title: string; rows: readonly { label: string; values: readonly (boolean | string)[] }[] }[];
} = {
  sections: [
    {
      title: "WhatsApp on Meta's official API",
      rows: [
        { label: "Official WhatsApp Cloud API", values: [true, true, true, true] },
        { label: "Number connection", values: ["You", "Done for you", "Done for you", "Done for you"] },
        { label: "Meta business verification", values: ["You", "Guided by us", "Guided by us", "Guided by us"] },
        { label: "Templates (images, buttons, lists)", values: ["You write them", "Written by us", "Written by us", "Written by us"] },
        { label: "Broadcasts to segments", values: [true, true, true, true] },
        { label: "Opted-out contacts skipped", values: [true, true, true, true] },
        { label: "Click-to-WhatsApp ads attribution", values: [true, true, true, true] },
      ],
    },
    {
      title: "AI Employee",
      rows: [
        { label: "Unlimited AI replies, 24/7", values: [true, true, true, true] },
        { label: "Knowledge base from your documents", values: [true, true, true, true] },
        { label: "Appointment booking and reminders", values: [true, true, true, true] },
        { label: "Handoff to a person with a summary", values: [true, true, true, true] },
        { label: "Training on your business", values: ["You", "Done by us", "Done by us", "Done by us"] },
        { label: "Number of AI Employees", values: ["1", "1", "1", "Unlimited"] },
        { label: "Monthly check of answers", values: [false, false, true, true] },
      ],
    },
    {
      title: "CRM and inbox",
      rows: [
        { label: "Shared team inbox", values: [true, true, true, true] },
        { label: "Contacts, tags and lead scoring", values: [true, true, true, true] },
        { label: "Sales pipeline", values: ["You set it up", "Built for you", "Built for you", "Built for you"] },
        { label: "Website chat and email in the same inbox", values: [true, true, true, true] },
        { label: "Analytics and reports", values: [true, true, true, true] },
      ],
    },
    {
      title: "Automation and support",
      rows: [
        { label: "ConvoAI automation workflows", values: [true, true, true, true] },
        { label: "REST API and webhooks", values: [true, true, true, true] },
        { label: "Connected to your other tools (n8n)", values: [false, false, true, true] },
        { label: "Changes made by us on request", values: [false, false, true, true] },
        { label: "White label and SSO", values: [false, false, false, true] },
        { label: "Dedicated account manager", values: [false, false, false, true] },
      ],
    },
  ],
};

/* ==========================================================================
   Integrate — the reference's "Connect workflows. Integrate data"
   ======================================================================== */

export const INTEGRATE = {
  title: "Connect WhatsApp. Organise every lead",
  body: "ConvoAI turns your WhatsApp into a real CRM: one shared inbox, every customer saved as a contact with their full history, and a pipeline your whole team can see. Your AI Employee answers, books and follows up, then sends the details to the tools you already use.",
  chips: ["Shared team inbox", "Pipeline and lead scoring", "Bookings and reminders", "REST API and webhooks"],
  cta: "Get started",
};

/* ==========================================================================
   Bento — the reference's "No-code automation"
   ======================================================================== */

export const BENTO = {
  title: "What your AI Employee does on WhatsApp",
  cards: [
    {
      key: "answer",
      title: "Answers every message, day and night",
      body: "Prices, availability, hours and delivery areas, answered from your own information the moment a message arrives. Short, natural WhatsApp replies.",
    },
    {
      key: "capture",
      title: "Turns chats into leads",
      body: "Name, need and timing saved while the chat happens, tagged and scored.",
    },
    {
      key: "book",
      title: "Books and reminds",
      body: "Open slots offered, the appointment booked, the reminder sent.",
    },
    {
      key: "follow",
      title: "Follows up, so nobody goes quiet",
      body: "Quotes chased, no-shows rebooked and past customers invited back, with approved templates sent to the right segment. Contacts who opted out are skipped.",
    },
  ],
} as const;

/* ==========================================================================
   Meta rules
   --------------------------------------------------------------------------
   Edgar 2026-12-22: "include Meta API rules to ensure everyone understands we
   follow the official Meta API and their own rules, with all the details a
   business owner should know".

   ⚠ Checked against Meta's docs and 2026 coverage on 2026-12-22. Exact
   numbers Meta changes often (country prices, every messaging-limit tier) are
   deliberately NOT printed: the copy describes the rule and links to Meta.
   The one figure used, 250 a day for new accounts, is the documented start.
   If Meta changes a rule, update it here and the "as of" date below.
   ======================================================================== */

export const META = {
  eyebrow: "Official WhatsApp Business Platform",
  title: "We follow Meta's rules, so your number stays safe",
  intro:
    "Serverlys connects your WhatsApp only through Meta's official WhatsApp Business Platform, the Cloud API run by Meta. No unofficial apps, no WhatsApp Web bots, no bulk-sending tools: those break Meta's terms and are the fastest way to get a business number banned. Here is everything Meta requires, in plain English, and what we do about each rule.",
  pillars: [
    {
      title: "Official Cloud API",
      body: "Messages travel through Meta's own WhatsApp Cloud API, connected from the ConvoAI dashboard with Meta's Embedded Signup.",
    },
    {
      title: "Your account, not ours",
      body: "Your WhatsApp Business Account sits in your own Meta business portfolio. You can disconnect ConvoAI at any time and keep it.",
    },
    {
      title: "Meta's policies on every message",
      body: "The WhatsApp Business Messaging Policy, Commerce Policy and Business Solution Terms apply to every chat, and we set you up to follow them.",
    },
  ],
  windowTitle: "The rule everything else depends on: the 24-hour window",
  windowBody:
    "When a customer messages you, a 24-hour customer-service window opens. Inside it, you can reply however you like. Once it closes, the only way to message that customer first is a template Meta has approved. Every new message from the customer opens a new window. ConvoAI shows on each chat whether the window is open and how long is left.",
  rulesTitle: "Every rule a business owner should know",
  rulesLede: "Fifteen rules, grouped the way they affect your day. Pick one to see what Meta requires and exactly how we handle it for you.",
  checklistTitle: "Meta compliance",
  checklistStatus: "15 of 15 handled",
  ruleWord: "Rule",
  sourceLabel: "Read the source",
  prevLabel: "Previous rule",
  nextLabel: "Next rule",
  /** Indexes into rules[]; every rule appears exactly once. */
  groups: [
    { title: "Your account and number", rules: [0, 1, 12, 14] },
    { title: "Sending messages", rules: [2, 3, 6, 7, 11] },
    { title: "Consent and privacy", rules: [4, 5, 13] },
    { title: "AI and what you sell", rules: [8, 9, 10] },
  ],
  /** Rule index → index into links[]: the official document each rule comes from. */
  ruleSource: [2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 3, 0, 0, 2],
  meansLabel: "What Meta requires",
  weDoLabel: "How we handle it",
  rules: [
    {
      icon: "shield",
      title: "Official API only",
      means: "Automating WhatsApp through unofficial apps, browser bots or modified WhatsApp versions is against Meta's terms, and numbers caught doing it get restricted or banned.",
      weDo: "We only use Meta's Cloud API. Nothing on your number runs through an unofficial tool.",
    },
    {
      icon: "id",
      title: "Business verification and display name",
      means: "Meta reviews the display name your customers see, and verifying your business in your Meta business portfolio unlocks higher messaging limits.",
      weDo: "We help you choose a display name Meta will approve and guide you through verification.",
    },
    {
      icon: "clock",
      title: "The 24-hour customer-service window",
      means: "Free-form replies are only allowed within 24 hours of the customer's last message. After that, you need an approved template.",
      weDo: "Your AI Employee answers inside the window; follow-ups after it use approved templates. Each chat shows its window status.",
    },
    {
      icon: "doc",
      title: "Templates need Meta's approval",
      means: "Every message you send first (reminders, follow-ups, offers) must be a template Meta has reviewed, in one of its categories: Marketing, Utility or Authentication. Meta can reject a template or move it to another category.",
      weDo: "On the done-for-you plans we write your templates to Meta's guidelines and submit them for you.",
    },
    {
      icon: "check",
      title: "Opt-in before you message first",
      means: "You may only start conversations with people who agreed to hear from your business on WhatsApp, and who know what kind of messages to expect.",
      weDo: "We add a clear WhatsApp opt-in to your forms, booking and chat, and ConvoAI records each customer's consent.",
    },
    {
      icon: "stop",
      title: "Opt-outs must be respected",
      means: "Anyone can ask you to stop, and you must stop messaging them. Marketing templates can carry a \"Stop promotions\" button.",
      weDo: "Contacts who opted out are skipped automatically by every broadcast.",
    },
    {
      icon: "gauge",
      title: "Messaging limits",
      means: "Meta limits how many different customers you can start conversations with in 24 hours. New accounts start at 250, and Meta raises the limit as you verify your business and keep quality high. Replying to customers who message you does not count.",
      weDo: "We plan broadcasts within your limit and grow it the way Meta rewards: relevant messages to people who asked for them.",
    },
    {
      icon: "star",
      title: "Quality rating",
      means: "When customers block or report your messages, your number's quality rating drops. Low quality can lower your limits or pause templates.",
      weDo: "We keep messages segmented, relevant and spaced out, and the AI Employee never spams.",
    },
    {
      icon: "person",
      title: "A clear way to reach a person",
      means: "Meta's Business Messaging Policy requires automated chats to offer a clear path to a human or another contact option.",
      weDo: "Your AI Employee hands the chat to your team with everything already said attached, whenever the customer asks or it cannot help.",
    },
    {
      icon: "bot",
      title: "AI must serve your business",
      means: "Since January 15, 2026, Meta's Business Solution Terms do not allow general-purpose AI chatbots on the WhatsApp Business Platform. AI that handles your own customer service, bookings and sales is allowed.",
      weDo: "Your AI Employee only talks about your business, trained on your own information. It is not a general chatbot.",
    },
    {
      icon: "bag",
      title: "What you can sell",
      means: "Meta's Commerce Policy does not allow some products and services to be sold on WhatsApp, for example weapons, drugs, tobacco and adult products, and restricts others.",
      weDo: "We check your business against the Commerce Policy on the first call, before anything is connected.",
    },
    {
      icon: "card",
      title: "Meta's message charges",
      means: "Meta charges per delivered template message, priced by category (Marketing, Utility, Authentication) and the customer's country, and prices replies inside the window separately. Meta sets and changes these rates.",
      weDo: "Meta's charges are separate from your ConvoAI plan and are billed by Meta. We explain the current rates for your country on the call, so there are no surprises.",
    },
    {
      icon: "id",
      title: "An accurate business profile",
      means: "Your WhatsApp business profile must show real, up-to-date details so customers know who they are talking to and how else to reach you.",
      weDo: "We fill in your profile: description, hours, address, website and email, matching your other channels.",
    },
    {
      icon: "shield",
      title: "No sensitive data in the chat",
      means: "Meta's policy does not allow asking customers in chat for sensitive details such as full payment card numbers, bank account numbers or national ID numbers.",
      weDo: "We set up your AI Employee to send secure payment or booking links instead of asking for card or ID details in the chat.",
    },
    {
      icon: "phone",
      title: "Your number on the API",
      means: "A number registered on the Cloud API is managed through the platform. Depending on how it is used today, it may need to leave the regular WhatsApp Business app.",
      weDo: "We check your number on the call and explain exactly what changes before we connect anything.",
    },
  ],
  linksTitle: "Read Meta's official rules",
  links: [
    { label: "WhatsApp Business Messaging Policy", href: "https://business.whatsapp.com/policy" },
    { label: "WhatsApp Commerce Policy", href: "https://www.whatsapp.com/legal/commerce-policy" },
    { label: "WhatsApp Business Solution Terms", href: "https://www.whatsapp.com/legal/business-solution-terms" },
    { label: "WhatsApp Business Platform pricing", href: "https://developers.facebook.com/docs/whatsapp/pricing" },
  ],
  disclaimer:
    "Summary as of December 2026. Meta can change its rules and prices at any time, and its own documents always take priority over this summary. Serverlys is not affiliated with Meta. WhatsApp is a trademark of Meta Platforms, Inc.",
} as const;

/** The small status widget top-right of the Meta band (the reference's location picker). */
export const META_STATUS = {
  label: "Connection",
  value: "Official WhatsApp Cloud API",
  ok: "No unofficial tools, ever",
  cta: "Get started",
};

/* ==========================================================================
   Example chats — sits where the reference has its review carousel.
   ⚠ These are EXAMPLES of messages an AI Employee handles, labelled as such
   on every card. They are not reviews and must never be presented as ones.
   ======================================================================== */

export const EXAMPLES = {
  title: "Chats your AI Employee handles every day",
  tag: "Example",
  items: [
    { who: "maria", name: "Maria · nail studio", text: "Hi! how much is a gel manicure? anything open Saturday?", outcome: "Answered and booked, 11:48 PM" },
    { who: "daniel", name: "Daniel · roofing", text: "Got a leak after the storm, I'm in Coral Gables. Can someone come this week?", outcome: "Saved as a hot lead, team alerted" },
    { who: "priya", name: "Priya · online store", text: "My order arrived damaged and I'd rather talk to a person", outcome: "Handed to Lucia with a summary" },
    { who: "jordan", name: "Jordan · bakery", text: "Do you deliver to Doral? Need 3 dozen for Friday", outcome: "Delivery area checked, order taken" },
    { who: "nina", name: "Nina · dental clinic", text: "Can I move my cleaning to next week?", outcome: "Rescheduled, reminder updated" },
    { who: "sam", name: "Sam · auto shop", text: "How much for an oil change on a 2019 Civic?", outcome: "Price from the list, slot offered" },
  ],
};

/* ==========================================================================
   Related — the reference's "Want to dive deeper"
   ======================================================================== */

export const TUTORIALS = {
  title: "Want to do more with your AI Employee?",
  cta: "See all",
  ctaHref: "/sitemap",
  cards: [
    { key: "chatbot", title: "ConvoAI on your website", href: "/ai-chatbot" },
    { key: "automations", title: "Automate the rest of your admin", href: "/automations" },
    { key: "voice", title: "An AI voice agent for your phone line", href: "/ai-voice-agent" },
  ],
} as const;

/* ==========================================================================
   Closing banner (angled panel)
   ======================================================================== */

export const BANNER = {
  overline: "Start with tonight's messages",
  title: "Let your AI Employee answer the chats you can't get to",
  cta: "Get started",
};

/* ==========================================================================
   FAQs (two-column, like the reference)
   ======================================================================== */

export const FAQ_HEAD = {
  title: "WhatsApp CRM automation FAQs",
  description: "Answers to the questions business owners ask most about putting an AI Employee on their WhatsApp.",
  more: "Didn't find your answer?",
  ask: "Ask ConvoAI",
  askPrompt: "I have a question about WhatsApp automation with ConvoAI",
};

export const FAQS: readonly FaqItem[] = [
  {
    q: "What is WhatsApp CRM automation?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "It means your WhatsApp chats stop living only on one phone. Every conversation lands in a shared inbox, every customer becomes a contact with their history, and the repetitive work (answering, qualifying, booking, following up) is done by an AI Employee instead of whoever happens to see the message first.",
          },
        ],
      },
    ],
  },
  {
    q: "What is an AI Employee?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "It is ConvoAI's AI agent, trained on your business. It does the chat work a trained team member does: answers questions from your information, captures the customer's details, books appointments, sends reminders and follow-ups, and hands the conversation to a person when it should. Unlike a person, it works 24 hours a day, every day.",
          },
        ],
      },
    ],
  },
  {
    q: "How does setup work?",
    a: [
      {
        type: "ul",
        items: [
          "We map how you sell: the questions you answer every day, how a chat becomes a sale, and where leads go quiet.",
          "We connect your number to Meta's official WhatsApp Cloud API from the ConvoAI dashboard.",
          "We train your AI Employee on your prices, services, hours, policies and tone, and test it on example chats.",
          "It goes live. Every chat lands in your inbox, and you can step into any conversation at any time.",
        ],
      },
      {
        type: "p",
        runs: [{ text: "On the Do it yourself plan you follow the same steps yourself in ConvoAI, with our support team a message away." }],
      },
    ],
  },
  {
    q: "Do I keep my WhatsApp number?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Yes, your customers keep messaging the number they already know. It is connected to Meta's official WhatsApp Cloud API from the ConvoAI dashboard. Depending on how the number is used today, it may need to move off the regular WhatsApp Business app, so we check that with you on the call before anything changes.",
          },
        ],
      },
    ],
  },
  {
    q: "Do I need a WhatsApp API provider?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "No. ConvoAI connects to Meta's official Cloud API directly with Embedded Signup, so there is no separate provider and no extra provider fee.",
          },
        ],
      },
    ],
  },
  {
    q: "What happens when it doesn't know the answer?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "It says so, rather than inventing one, and offers to connect the customer with your team. The chat is handed over with everything already said attached, and you can step into any conversation yourself at any time.",
          },
        ],
      },
    ],
  },
  {
    q: "Can my team still reply from WhatsApp?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Your team replies from the ConvoAI inbox, which works in the browser on any computer or phone. That is the point: several people can see and answer the same WhatsApp number, with the history and the customer's details beside each chat.",
          },
        ],
      },
    ],
  },
  {
    q: "Can I send broadcasts and follow-ups?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Yes, on Pro: approved WhatsApp templates (with images, buttons or lists) to a segment of your contacts, sent now or scheduled. Contacts who opted out are skipped. Outside the 24-hour customer-service window WhatsApp only allows approved templates, and the inbox shows whether each chat's window is open.",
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
            text: `ConvoAI Pro, which includes WhatsApp, is ${PRO} a month or ${PRO_YEAR} a year. If you want us to set it up, train it and connect it to your other tools, we quote that in writing after the free call. Meta charges for some WhatsApp conversations, such as template messages, and those charges are billed by Meta.`,
          },
        ],
      },
      {
        type: "p",
        runs: [
          { text: "To talk it through first, " },
          { text: "book a call", href: "#book" },
          { text: "." },
        ],
      },
    ],
  },
  {
    q: "Are there any WhatsApp rules I should know about?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Yes. WhatsApp is a Meta product, so Meta's policies apply: the 24-hour customer-service window, template approval, opt-in and opt-out, messaging limits, quality rating, the Commerce Policy and Meta's message charges. Meta can limit a number that breaks them. We set everything up to follow them, and ",
          },
          { text: "every rule is explained on this page", href: "#meta-rules" },
          { text: "." },
        ],
      },
    ],
  },
  {
    q: "What happens to my customers' data?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "It stays yours. Conversations and contacts are stored in your ConvoAI workspace, credentials are encrypted, and we do not sell or resell your business data.",
          },
        ],
      },
    ],
  },
];
