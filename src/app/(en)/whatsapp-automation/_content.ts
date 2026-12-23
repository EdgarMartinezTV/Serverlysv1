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
 * LAYOUT (third pass; plans on 2026-12-23: Starter = ConvoAI Essentials (website chat, NO WhatsApp), Professional = ConvoAI Pro (store feature list), Enterprise = ConvoAI Enterprise (Edgar: "one is the enterprise plan"), Edgar: "look exactly like hostinger.com/self-hosted-n8n").
 * Band order and shapes follow the live reference as captured 2026-12-22:
 * hero → rail → 3 plan cards + "Included in every plan" → split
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

/** The sticky rail. Meta rules left out at Edgar's request (2026-12-23); the band itself stays. */
export const SUBNAV = [
  { id: "plans", label: "Pricing" },
  { id: "what-it-does", label: "What it does" },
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
    id: "essentials",
    name: "Starter",
    badge: "Website chat",
    description: "An AI Employee in the chat on your website, at no cost. WhatsApp starts on Professional.",
    price: "$0.00",
    per: "/mo",
    note: "ConvoAI Essentials, with the same features as the store. Website chat only: WhatsApp comes with Professional.",
    cta: "Choose plan",
    href: billing.order("convoai", "convoai-essentials"),
    specs: [
      { icon: "users", strong: "1", rest: " AI Employee" },
      { icon: "chat", strong: "65 AI replies", rest: " every 2 weeks" },
      { icon: "plug", strong: "Website chat", rest: "" },
      { icon: "bolt", strong: "AI auto-replies", rest: " on your website" },
      { icon: "doc", strong: "Quick answers", rest: "" },
      { icon: "funnel", strong: "Built-in CRM", rest: " contacts" },
      { icon: "check", strong: "Instant", rest: " human handoff" },
    ],
  },
  {
    id: "setup",
    name: "Professional",
    badge: SALE_ON ? `Most requested · ${SALE_PCT} off` : "Most requested",
    description: "ConvoAI Pro on WhatsApp, website chat and email, set up and trained for you.",
    featured: true,
    ...(SALE_ON ? { was: PRO } : {}),
    price: SALE_ON ? PRO_SALE : PRO,
    per: "/mo + setup",
    note: SALE_ON
      ? `ConvoAI Pro at the store price: ${PRO_SALE} for the first month (Christmas Sale), then ${PRO}/mo, plus a one-time setup quoted after a free call.`
      : `ConvoAI Pro at the store price, ${PRO}/mo, plus a one-time setup quoted in writing after a free call.`,
    cta: "Choose plan",
    href: "#book",
    specs: [
      { icon: "users", strong: "1", rest: " AI Employee" },
      { icon: "bolt", strong: "Unlimited", rest: " AI replies" },
      { icon: "chat", strong: "WhatsApp and email", rest: " channels, plus website chat" },
      { icon: "users", strong: "Up to 10", rest: " team members" },
      { icon: "doc", strong: "Knowledge base:", rest: " answers from your docs" },
      { icon: "refresh", strong: "Automation", rest: " workflows" },
      { icon: "funnel", strong: "CRM pipeline", rest: " with lead scoring and tags" },
      { icon: "plug", strong: "REST API and webhooks", rest: " (Zapier, Make, n8n)" },
      { icon: "star", strong: "Analytics", rest: " and reports" },
      { icon: "check", strong: "Priority support", rest: " from real humans" },
      { icon: "brain", strong: "Setup and training", rest: " done for you" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Fully managed",
    description: "Everything in Professional, plus ConvoAI Enterprise: unlimited AI Employees, your brand, SSO and an SLA.",
    price: "Custom",
    note: "ConvoAI Enterprise with our full build and management, priced for your locations and volume after a free call.",
    cta: "Choose plan",
    href: "#book",
    specs: [
      { icon: "users", strong: "Unlimited", rest: " AI Employees and teammates" },
      { icon: "building", strong: "Several locations", rest: " or brands" },
      { icon: "refresh", strong: "Custom integrations", rest: " with your CRM and tools" },
      { icon: "brain", strong: "Custom fine-tuning", rest: " on your playbook" },
      { icon: "brand", strong: "White label,", rest: " your brand everywhere" },
      { icon: "shield", strong: "SSO / SAML,", rest: " security and audit logs" },
      { icon: "check", strong: "SLA guarantee", rest: " and GDPR DPA" },
      { icon: "star", strong: "Dedicated", rest: " account manager" },
    ],
  },
];

/** "Included in every plan" — dotted-underline items explain themselves on hover/focus, like the reference. */
export const INCLUDED = {
  title: "Included with WhatsApp: Professional and Enterprise",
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
  footnote: "Starter is ConvoAI Essentials, Professional is ConvoAI Pro, and Enterprise is ConvoAI Enterprise. Prices in USD. Meta's WhatsApp message charges are separate and billed by Meta.",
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
        { label: "Official WhatsApp Cloud API", values: [false, true, true] },
        { label: "Number connection", values: [false, "Done for you", "Done for you"] },
        { label: "Meta business verification", values: [false, "Guided by us", "Guided by us"] },
        { label: "Templates (images, buttons, lists)", values: [false, "Written by us", "Written by us"] },
        { label: "Broadcasts to segments", values: [false, true, true] },
        { label: "Opted-out contacts skipped", values: [false, true, true] },
        { label: "Click-to-WhatsApp ads attribution", values: [false, true, true] },
      ],
    },
    {
      title: "AI Employee",
      rows: [
        { label: "AI replies", values: ["65 every 2 weeks", "Unlimited", "Unlimited"] },
        { label: "Knowledge base from your documents", values: [false, true, true] },
        { label: "Appointment booking and reminders", values: [false, true, true] },
        { label: "Handoff to a person", values: [true, true, true] },
        { label: "Training on your business", values: ["You", "Done by us", "Done by us"] },
        { label: "Number of AI Employees", values: ["1", "1", "Unlimited"] },
        { label: "Custom fine-tuning on your playbook", values: [false, false, true] },
        { label: "Monthly check of answers", values: [false, false, true] },
      ],
    },
    {
      title: "CRM and inbox",
      rows: [
        { label: "Team members in the shared inbox", values: [false, "Up to 10", "Unlimited"] },
        { label: "Contacts, tags and lead scoring", values: ["Contacts", true, true] },
        { label: "Sales pipeline", values: [false, "Built for you", "Built for you"] },
        { label: "Website chat and email in the same inbox", values: ["Website chat", true, true] },
        { label: "Analytics and reports", values: [false, true, true] },
      ],
    },
    {
      title: "Automation, enterprise and support",
      rows: [
        { label: "ConvoAI automation workflows", values: [false, true, true] },
        { label: "REST API and webhooks", values: [false, true, true] },
        { label: "Custom integrations with your other tools", values: [false, false, true] },
        { label: "Changes made by us on request", values: [false, false, true] },
        { label: "Several locations or brands", values: [false, false, true] },
        { label: "Full white label, your brand everywhere", values: [false, false, true] },
        { label: "SSO / SAML for your organization", values: [false, false, true] },
        { label: "Enterprise security and audit logs", values: [false, false, true] },
        { label: "Training data export and ownership", values: [false, false, true] },
        { label: "SLA guarantee and GDPR DPA", values: [false, false, true] },
        { label: "Dedicated account manager", values: [false, false, true] },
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
  /* The 15-rule list below is no longer rendered (Edgar 2026-12-23 removed
     "Every rule a business owner should know"); kept as the reviewed source
     for the FAQ and the ConvoAI knowledge base. */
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
  tag: "Use case",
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
    { key: "design", title: "A website built to bring in leads", href: "/website-design" },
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
        runs: [{ text: "Starter covers website chat only. To put your AI Employee on WhatsApp, choose Professional or Enterprise." }],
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
