import type { FaqItem } from "@/components/ref/faqs";
import { billing } from "@/data/company";
import { convoPro, formatAgentPrice } from "@/data/ai-agent-plans";

/**
 * WhatsApp CRM automation page content (2026-12-22).
 *
 * WHO IT IS FOR. Businesses that run their sales on WhatsApp: the owner's
 * phone is the CRM, labels are the pipeline, and a lead is lost whenever
 * nobody answers in time. Edgar asked for it "like /automations", with the
 * focus on ConvoAI, the AI Employee that works the chats like a trained
 * staff member, 24/7.
 *
 * ⚠ CLAIMS TO KEEP HONEST. Every feature named here is a real ConvoAI feature,
 * taken from data/ai-agent-plans.ts (Pro) and convoai.cloud/omnichannel:
 *   · WhatsApp is Meta's official Cloud API, connected with Embedded Signup.
 *     It is a Pro feature, so the do-it-yourself plan is Pro at the real price;
 *   · broadcasts are APPROVED TEMPLATES sent to a segment, and opted-out
 *     contacts are skipped. Never imply free-form bulk messaging;
 *   · Meta's own policies and conversation charges apply, and Meta can limit
 *     a number. The FAQ says so. Do not remove it;
 *   · the AI Employee hands over to a person. Never promise it handles
 *     everything with no human. "Like a trained employee, 24/7" is fine,
 *     "replaces your team" is not;
 *   · do NOT claim a language count, a free trial, or coexistence with the
 *     WhatsApp Business app. Whether a number can stay on the app is checked
 *     on the call, and the FAQ says exactly that;
 *   · no testimonials, ratings, client names or WhatsApp/Meta logos. Every
 *     business and customer in the mockups is a fictional example.
 */

const PRO = formatAgentPrice(convoPro.monthly ?? 0);
const PRO_YEAR = formatAgentPrice(convoPro.yearly ?? 0);

/* ==========================================================================
   Hero
   ======================================================================== */

export const HERO = {
  eyebrowPrefix: "For businesses that sell on ",
  eyebrowAccent: "WhatsApp",
  eyebrowSuffix: "",
  title: "WhatsApp CRM automation",
  bullets: [
    "An AI Employee answers every chat, 24/7, like a trained team member",
    "Every lead saved, tagged and followed up, never lost in a phone",
    "Quotes, bookings and reminders handled inside the same chat",
  ],
  cta: "Book a free setup call",
  guarantee: "Your number on Meta's official WhatsApp Cloud API",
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

export const SUBNAV = [
  { id: "plans", label: "Plans" },
  { id: "how-it-works", label: "How it works" },
  { id: "what-it-does", label: "What it does" },
  { id: "crm", label: "Your CRM" },
  { id: "meta-rules", label: "Meta rules" },
  { id: "book", label: "Book a call" },
  { id: "faq", label: "FAQ" },
] as const;

/* ==========================================================================
   Plans
   ======================================================================== */

export const PLANS_HEAD = {
  title: "Pick how you want to start",
  description:
    "Every plan runs on ConvoAI Pro and Meta's official WhatsApp Cloud API. The difference is how much of the setup and upkeep we do for you.",
};

export type PlanGroup = { title: string; items: readonly string[] };

export type WaPlan = {
  id: string;
  name: string;
  tag: string;
  bestFor: string;
  price: string;
  pricePer?: string;
  priceNote: string;
  cta: string;
  href: string;
  featured?: boolean;
  youDo: string;
  lead?: string;
  groups: readonly PlanGroup[];
};

export const PLANS: readonly WaPlan[] = [
  {
    id: "diy",
    name: "Do it yourself",
    tag: "Self-serve",
    bestFor: "Owners who are happy to connect the number and train the AI Employee themselves.",
    price: PRO,
    pricePer: "/month",
    priceNote: `ConvoAI Pro · or ${PRO_YEAR} a year`,
    cta: "Start on ConvoAI Pro",
    href: billing.order("convoai", "convoai-pro"),
    youDo: "You connect the number, write the templates and train the AI Employee, with our support team a message away.",
    groups: [
      {
        title: "WhatsApp, the official way",
        items: [
          "Meta's official Cloud API, connected with Embedded Signup",
          "Rich templates: images, buttons and lists",
          "Broadcasts to a segment, now or scheduled",
          "Click-to-WhatsApp ads attribution",
        ],
      },
      {
        title: "Your AI Employee",
        items: [
          "Unlimited AI replies, 24/7",
          "Trained on your documents and FAQs",
          "Books appointments and sends reminders",
          "Hands over to a person with the chat attached",
        ],
      },
      {
        title: "CRM and inbox",
        items: [
          "Shared inbox for your whole team",
          "Contacts with full history, tags and lead scores",
          "Sales pipeline",
          "Website chat and email in the same inbox",
          "Analytics and reports",
        ],
      },
    ],
  },
  {
    id: "setup",
    name: "Done-for-you setup",
    tag: "Most requested",
    bestFor: "Busy owners who want it working properly from day one, without learning the setup.",
    featured: true,
    price: PRO,
    pricePer: "/month + setup",
    priceNote: "One-time setup, quoted in writing after a free call",
    cta: "Book the setup call",
    href: "#book",
    youDo: "You answer our questions on one call and approve the result. We do the rest.",
    lead: "Everything in Do it yourself, plus:",
    groups: [
      {
        title: "We connect it",
        items: [
          "Your number moved onto the official Cloud API",
          "Guided through Meta business verification",
          "Display name and business profile set up",
        ],
      },
      {
        title: "We train it",
        items: [
          "Your prices, services, hours and policies",
          "Your tone of voice, in short WhatsApp replies",
          "Clear rules for when to hand over to a person",
          "Tested on real example chats before going live",
        ],
      },
      {
        title: "We build your system",
        items: [
          "Pipeline stages and tags for how you sell",
          "Templates written and submitted to Meta",
          "Opt-in added to your website forms",
          "Your team shown how to use the inbox",
        ],
      },
    ],
  },
  {
    id: "automations",
    name: "AI Employee + automations",
    tag: "Fully managed",
    bestFor: "Teams that want WhatsApp connected to every other tool, and someone looking after it.",
    price: PRO,
    pricePer: "/month + build",
    priceNote: "Build quoted in writing after a free call",
    cta: "Book the setup call",
    href: "#book",
    youDo: "You tell us what should happen. We build it, watch it and change it when you ask.",
    lead: "Everything in Done-for-you, plus:",
    groups: [
      {
        title: "Connected to your tools",
        items: [
          "Leads sent to your CRM or Google Sheets",
          "Orders, invoices and calendars linked",
          "Built on n8n, owned by you",
        ],
      },
      {
        title: "Follow-up that runs itself",
        items: [
          "Quote and no-show follow-up flows",
          "Review requests after the job",
          "Broadcast calendar planned with you",
        ],
      },
      {
        title: "Looked after",
        items: [
          "Monthly check of chats and answers",
          "Changes made by us on request",
          "Alerts when something needs a person",
        ],
      },
    ],
  },
];

export const PLAN_CARD = {
  bestForLabel: "Best for",
  youDoLabel: "Your part",
  footnote: "Meta's WhatsApp message charges are billed by Meta, on every plan.",
};

/** The comparison table under the cards. true = included, string = detail. */
export const COMPARE: {
  title: string;
  description: string;
  sections: readonly { title: string; rows: readonly { label: string; values: readonly (boolean | string)[] }[] }[];
} = {
  title: "Compare every detail",
  description: "What each plan includes, line by line.",
  sections: [
    {
      title: "WhatsApp on Meta's official API",
      rows: [
        { label: "Official WhatsApp Cloud API", values: [true, true, true] },
        { label: "Number connection", values: ["You, with Embedded Signup", "Done for you", "Done for you"] },
        { label: "Meta business verification", values: ["You", "Guided by us", "Guided by us"] },
        { label: "Templates (images, buttons, lists)", values: ["You write them", "Written and submitted by us", "Written and submitted by us"] },
        { label: "Broadcasts to segments, now or scheduled", values: [true, true, true] },
        { label: "Opted-out contacts skipped automatically", values: [true, true, true] },
        { label: "Click-to-WhatsApp ads attribution", values: [true, true, true] },
      ],
    },
    {
      title: "AI Employee",
      rows: [
        { label: "Unlimited AI replies, 24/7", values: [true, true, true] },
        { label: "Knowledge base from your documents", values: [true, true, true] },
        { label: "Appointment booking and reminders", values: [true, true, true] },
        { label: "Handoff to a person with a summary", values: [true, true, true] },
        { label: "Training on your business", values: ["You", "Done by us", "Done by us"] },
        { label: "Tested before going live", values: [false, true, true] },
        { label: "Monthly check of answers", values: [false, false, true] },
      ],
    },
    {
      title: "CRM and inbox",
      rows: [
        { label: "Shared team inbox", values: [true, true, true] },
        { label: "Contacts, tags and lead scoring", values: [true, true, true] },
        { label: "Sales pipeline", values: ["You set it up", "Built for you", "Built for you"] },
        { label: "Website chat and email in the same inbox", values: [true, true, true] },
        { label: "Analytics and reports", values: [true, true, true] },
        { label: "Team shown how to use it", values: [false, true, true] },
      ],
    },
    {
      title: "Automation",
      rows: [
        { label: "ConvoAI automation workflows", values: [true, true, true] },
        { label: "REST API and webhooks", values: [true, true, true] },
        { label: "Connected to your other tools (n8n)", values: [false, false, true] },
        { label: "Follow-up and review flows built for you", values: [false, false, true] },
        { label: "Changes made by us on request", values: [false, false, true] },
      ],
    },
    {
      title: "Price",
      rows: [
        { label: "ConvoAI Pro", values: [`${PRO}/month`, `${PRO}/month`, `${PRO}/month`] },
        { label: "Setup or build", values: ["None", "One-time, quoted", "Quoted"] },
        { label: "Meta message charges", values: ["Billed by Meta", "Billed by Meta", "Billed by Meta"] },
      ],
    },
  ],
};

/* ==========================================================================
   How it works
   ======================================================================== */

export const PROCESS = {
  title: "How your AI Employee starts work",
  description:
    "No new app for your customers and nothing technical for you. They keep messaging the number they already know; the difference is that every message now gets answered.",
  steps: [
    {
      key: "map",
      n: "01",
      title: "We map how you sell",
      body: "The questions you answer twenty times a day, how a chat becomes a sale, and where leads go quiet today.",
    },
    {
      key: "connect",
      n: "02",
      title: "We connect your number",
      body: "Your WhatsApp Business number goes onto Meta's official Cloud API, from the ConvoAI dashboard. No third-party provider in the middle.",
    },
    {
      key: "train",
      n: "03",
      title: "We train your AI Employee",
      body: "On your prices, services, opening hours, policies and tone, so it answers the way your best person would.",
    },
    {
      key: "run",
      n: "04",
      title: "It works, you watch",
      body: "Every chat lands in your inbox. Read along, step into any conversation, or let it run through the night.",
    },
  ],
  cta: "Book the setup call",
};

/* ==========================================================================
   What it does — bento
   ======================================================================== */

export const BENTO = {
  title: "What your AI Employee does on WhatsApp",
  cards: [
    {
      key: "answer",
      title: "Answers every message, day and night",
      body: "Prices, availability, opening hours, delivery areas: answered from your own information the moment the message arrives, at 2 pm or 2 am. Short, natural WhatsApp replies, not an email pasted into a chat.",
    },
    {
      key: "capture",
      title: "Turns chats into leads",
      body: "Name, need, budget and timing saved to the contact while the conversation is happening, tagged and scored so you know who is ready to buy.",
    },
    {
      key: "book",
      title: "Books and reminds",
      body: "Offers open slots, books the appointment, and sends the confirmation and reminder in the same chat.",
    },
    {
      key: "follow",
      title: "Follows up, so nobody goes quiet",
      body: "The quote chased after a few days, the customer who asked and never booked, the offer to past buyers. Sent as approved WhatsApp templates to the right segment, now or scheduled, and contacts who opted out are skipped.",
    },
  ],
} as const;

/* ==========================================================================
   Your CRM
   ======================================================================== */

export const INTEGRATE = {
  title: "Your WhatsApp, finally organised like a CRM",
  body: "Labels and starred chats on one phone are not a sales pipeline. ConvoAI puts every WhatsApp conversation in a shared inbox, turns each customer into a contact with their full history, and moves them through a pipeline your whole team can see. And if you already use another CRM, leads can go there too.",
  chips: [
    "Shared inbox for your team",
    "Pipeline with lead scoring and tags",
    "Website chat and email in the same place",
    "REST API and webhooks (n8n, Zapier, Make)",
  ],
  cta: "Show us your current setup",
};

/* ==========================================================================
   Handoff — the reliability band
   ======================================================================== */

export const RELIABILITY = {
  title: "Works like an employee, and knows when to ask",
  /** ⚠ Deliberately does not claim it handles everything alone. See the file header. */
  body: "A good employee does not guess when they are unsure, and neither does your AI Employee. It answers from the information you gave it, says so when it does not know, and hands the chat to a person with everything already said attached. You can also step into any conversation yourself, at any time.",
  points: [
    { label: "Answers from your content", detail: "Hallucination prevention is built in, so it does not invent prices." },
    { label: "Hands over with context", detail: "Your team picks up the chat without asking the customer to repeat anything." },
    { label: "You stay in control", detail: "Take over any chat, change what it knows, see every reply it sent." },
  ],
  cta: "See it on your chats",
};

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

/* ==========================================================================
   Ads — the conversation band
   ======================================================================== */

export const TRIGGERS = {
  title: "Turn click-to-WhatsApp ads into booked customers",
  body: "Paying for ads that open a WhatsApp chat only works if someone answers fast. Your AI Employee replies the moment the chat opens, qualifies the lead and books them, and ConvoAI records which ad each conversation came from.",
  cta: "See the ConvoAI chatbot",
  ctaHref: "/ai-chatbot",
  features: [
    {
      icon: "chart",
      title: "Knows which ad they came from",
      body: "Click-to-WhatsApp ads attribution on every conversation, on Pro.",
    },
    {
      icon: "shield",
      title: "Replies before they lose interest",
      body: "The lead that clicked at 11 pm is answered at 11 pm, not the next morning.",
    },
    {
      icon: "restore",
      title: "Shows what each ad brought in",
      body: "Conversations, leads and bookings in the reports, so you know which ads to keep paying for.",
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
    { key: "chatbot", title: "ConvoAI on your website", href: "/ai-chatbot" },
    { key: "automations", title: "Automate the rest of your admin", href: "/automations" },
    { key: "voice", title: "An AI voice agent for your phone line", href: "/ai-voice-agent" },
  ],
} as const;

/* ==========================================================================
   Closing banner
   ======================================================================== */

export const BANNER = {
  overline: "Start with tonight's messages",
  title: "Let your AI Employee answer the chats you can't get to",
  cta: "Book the setup call",
};

/* ==========================================================================
   FAQs
   ======================================================================== */

export const FAQ_HEAD = {
  title: "Questions about WhatsApp CRM automation",
  description: "How it works with your number, what it costs, and what happens when it doesn't know the answer.",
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
