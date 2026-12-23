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
  { id: "book", label: "Book a call" },
  { id: "faq", label: "FAQ" },
] as const;

/* ==========================================================================
   Plans
   ======================================================================== */

export const PLANS_HEAD = {
  title: "Pick how you want to start",
  description: "Set it up yourself on ConvoAI Pro, or let us connect, train and run your AI Employee for you.",
};

export type WaPlan = {
  name: string;
  summary: string;
  price: string;
  priceNote: string;
  cta: string;
  href: string;
  footnote: string;
  featured?: boolean;
  specs: readonly string[];
};

export const PLANS: readonly WaPlan[] = [
  {
    name: "Do it yourself",
    summary: "ConvoAI Pro: connect your number and train your AI Employee yourself.",
    price: `${PRO}/mo`,
    priceNote: `ConvoAI Pro, or ${PRO_YEAR} a year`,
    cta: "Start on ConvoAI Pro",
    href: billing.order("convoai", "convoai-pro"),
    footnote: "Meta's WhatsApp conversation charges are billed by Meta.",
    specs: [
      "WhatsApp, website chat and email",
      "Unlimited AI replies",
      "CRM pipeline, tags and lead scoring",
      "Appointment booking and reminders",
    ],
  },
  {
    name: "Done-for-you setup",
    summary: "We connect your number, train your AI Employee and build your pipeline.",
    featured: true,
    price: "Custom quote",
    priceNote: "After a free setup call",
    cta: "Book the setup call",
    href: "#book",
    footnote: "Quoted in writing. Nothing to sign before the call.",
    specs: [
      "Number connected to the official API",
      "Trained on your prices, services and policies",
      "Pipeline and tags built around how you sell",
      "Reply templates submitted for approval",
    ],
  },
  {
    name: "AI Employee + automations",
    summary: "Everything in setup, plus WhatsApp connected to the rest of your tools.",
    price: "Custom quote",
    priceNote: "After a free setup call",
    cta: "Book the setup call",
    href: "#book",
    footnote: "Quoted in writing. Nothing to sign before the call.",
    specs: [
      "Leads sent to your other CRM or sheets",
      "Orders, invoices and calendars connected",
      "Follow-up and broadcast flows built for you",
      "Changes made by us on request",
    ],
  },
];

export const PLAN_CARD = {
  featuredRibbon: "Most requested",
};

export type IncludedItem = { label: string; addon?: boolean };

export const INCLUDED: {
  titleBefore: string;
  titleAccent: string;
  titleAfter: string;
  columns: readonly (readonly IncludedItem[])[];
  addonLabel: string;
} = {
  titleBefore: "Every setup does ",
  titleAccent: "what a phone full of chats can't",
  titleAfter: "",
  columns: [
    [
      { label: "One shared inbox for your team" },
      { label: "Every contact saved with full history" },
      { label: "Tags, pipeline and lead scores" },
    ],
    [
      { label: "Handoff to a person, chat attached" },
      { label: "24-hour window shown on each chat" },
      { label: "Opted-out contacts skipped" },
    ],
    [
      { label: "Your number on the official API" },
      { label: "Analytics and reports" },
      { label: "Your customer data stays yours", addon: true },
    ],
  ],
  addonLabel: "Never resold",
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
            text: "WhatsApp is a Meta product, so Meta's business policies, template approval and conversation charges apply, and Meta can limit a number that breaks its rules. We set things up to stay within them: templates for messages outside the 24-hour window, and opt-outs respected.",
          },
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
