/**
 * One article published 2026-12-10 (AI).
 *
 *   · ai-chatbot-vs-live-chat
 *                         "ai chatbot vs live chat", "do I need live chat on
 *                         my website", "chatbot for small business website",
 *                         "live chat or chatbot". Defines live chat, old
 *                         rule-based chatbots and AI chat agents, compares
 *                         them in a table, says when each alone is enough,
 *                         explains the hybrid (AI first, handoff with history,
 *                         contact capture after hours), what to set up either
 *                         way, how to measure it and the common mistakes.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences.
 *                         answer-every-website-visitor-with-convoai (the
 *                         product walkthrough), write-the-answers-your-ai-
 *                         assistant-gives (writing the knowledge),
 *                         what-ai-agents-can-do-for-a-small-business (where AI
 *                         fails), ai-receptionist-for-small-business (the phone
 *                         version) and gdpr-website-compliance (privacy
 *                         notices) are linked, not repeated.
 *
 * Serverlys / ConvoAI facts and where they come from:
 *   - ConvoAI Essentials is included with every Serverlys hosting plan; 1 AI
 *     agent in the website messenger, quick answers, hallucination prevention
 *     built in, built-in CRM contacts, instant human handoff:
 *     src/data/ai-agent-plans.ts (essentials). Never called "Free" (rule in
 *     that file's header).
 *   - Pro adds the knowledge base (answers from your docs), WhatsApp and email
 *     channels for the same agent, and "Analytics and reports":
 *     src/data/ai-agent-plans.ts (pro).
 *   - Handoff "with a fallback message you write", "One shared inbox", "It
 *     introduces itself as an assistant", "Decide where it stops" (refunds,
 *     complaints), name/need/contact captured to CRM contacts, says so instead
 *     of inventing an answer: src/app/(en)/ai-agents/page.tsx (steps, chat and
 *     handover showcases).
 *   - "It hands over rather than guesses … picks up in the same inbox with the
 *     conversation attached"; replies in the customer's language across more
 *     than 30 languages; one script tag to install; data kept separate and
 *     used only to power your own agent: src/data/faqs.ts (/ai-agents scope).
 *   - The AI pauses on a conversation once a teammate replies:
 *     src/data/articles/original.ts (answer-every-website-visitor-with-convoai,
 *     "Knows when to bring in a person").
 * No invented stats, no competitor named, no price.
 */
import type { Article } from "./types";

export const batch20261210Ai: readonly Article[] = [
  {
    slug: "ai-chatbot-vs-live-chat",
    title: "AI chatbot vs live chat for a small business website: which do you need?",
    seoTitle: "AI chatbot vs live chat: which does your website need?",
    description:
      "Live chat needs a person online; an AI chat agent answers any time from your own content. Here is when each one is enough, and why most small businesses want both.",
    category: "AI",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "A chat bubble in the corner of a website has become normal, and visitors use it the way they would use a shop counter: a quick question before they buy, book or call. For a small business, the hard part is deciding who, or what, answers it.",
      },
      {
        type: "p",
        text: "There are three very different things that all get called \"website chat\": a real person typing back, an old-style bot with buttons, and an AI agent that understands questions in plain language. This guide explains each one, compares them side by side, and shows the setup most small businesses end up choosing.",
      },
      {
        type: "h2",
        id: "ai-chatbot-vs-live-chat",
        text: "Do you need an AI chatbot or live chat on your website?",
      },
      {
        type: "p",
        text: "Most small businesses need both, in that order: an AI chat agent that answers the routine questions instantly, at any hour, and a clear handoff to a real person for everything else. Live chat on its own only works if someone can reliably answer within a minute or two whenever the chat shows as open.",
      },
      {
        type: "p",
        text: "If you cannot staff a chat window, an AI agent trained on your own information is better than an empty \"we are offline\" box. If your conversations are mostly sensitive, emotional or high-value, a person should lead and AI should only help with the simple questions around them.",
      },
      { type: "h2", id: "three-kinds-of-website-chat", text: "Live chat, rule-based chatbots and AI chat agents" },
      {
        type: "ul",
        items: [
          "**Live chat** means a person on your team answers in real time. The visitor types, your staff see it in a dashboard or app, and they type back. It is the most personal option, and it only works while someone is watching.",
          "**Rule-based chatbots** are the older kind of bot. They show a menu of buttons (\"Opening hours\", \"Prices\", \"Talk to us\") and follow a fixed script. They cannot understand a question typed in the visitor's own words, so anything off the menu ends in \"Sorry, I didn't get that\".",
          "**AI chat agents** read the question as it is written, in natural language, and answer from information you give them: your services, hours, policies and FAQs. A good one says when it does not know, and passes the conversation to a person instead of guessing.",
        ],
      },
      {
        type: "p",
        text: "When people search for \"AI chatbot vs live chat\" today, they usually mean the third kind. The button bots are still around, but they have the same weakness they always had: customers rarely phrase a question the way the menu expects.",
      },
      { type: "h2", id: "comparison", text: "AI chatbot vs live chat, side by side" },
      {
        type: "table",
        head: ["", "Live chat (a person)", "Rule-based chatbot", "AI chat agent"],
        rows: [
          ["Hours covered", "Only while someone is available", "Any time", "Any time"],
          ["Speed of first reply", "Depends on who is free", "Instant", "Instant"],
          ["Cost model", "Staff time, plus the chat tool", "Usually a software subscription", "Usually a software subscription, often with reply or usage limits"],
          ["Accuracy", "As good as the person answering", "Accurate only for the questions on the menu", "As good as the information you give it; needs checking"],
          ["Complex or emotional issues", "Best option", "Cannot handle them", "Should hand them to a person"],
          ["Understands free-typed questions", "Yes", "No", "Yes"],
          ["Setup work", "Install the widget, plan who answers and when", "Build every menu branch by hand", "Write your answers, set handoff rules, test it"],
        ],
      },
      {
        type: "p",
        text: "The table shows why the debate is a bit of a false choice. A person is better at judgement and empathy; software is better at being there at 11 pm on a Sunday. The useful question is which conversations each one should take.",
      },
      { type: "h2", id: "when-live-chat-alone-is-enough", text: "When live chat alone is enough" },
      {
        type: "p",
        text: "Plain live chat, with no AI in front of it, can be the right call when:",
      },
      {
        type: "ul",
        items: [
          "Someone is genuinely free to answer during the hours the chat shows as online, and the chat switches to a message form when nobody is.",
          "You get a handful of chats a day, so answering them yourself is not a burden.",
          "Most conversations need judgement: custom quotes, sensitive personal situations, or complaints that need a human tone from the first message.",
          "Your customers come from a small, local audience who expect to talk to you, not to software.",
        ],
      },
      {
        type: "p",
        text: "The weak spot is the hours nobody covers. A chat window that says \"online\" and then takes twenty minutes to answer is worse than no chat at all, because the visitor waited and then left. If you cannot answer quickly, a good [contact form](/blog/contact-form-guide) that promises a realistic reply time is more honest.",
      },
      { type: "h2", id: "when-ai-alone-makes-sense", text: "When an AI chat agent alone makes sense" },
      {
        type: "p",
        text: "Running AI with no person behind it is rarely a good idea for a business, because some questions always need one. But AI can carry almost all of the load when:",
      },
      {
        type: "ul",
        items: [
          "Most questions repeat: hours, location, delivery areas, what a service includes, how booking works.",
          "Many visitors arrive outside business hours, or you are a one-person business who is busy with customers all day.",
          "Your answers are stable and written down, so the agent has something reliable to answer from.",
          "You are happy to reply to the few handed-off conversations later the same day instead of instantly.",
        ],
      },
      {
        type: "p",
        text: "Even then, the human route has to exist. Our guide to [what an AI agent can genuinely do](/blog/what-ai-agents-can-do-for-a-small-business) covers where it works and where it fails.",
      },
      { type: "h2", id: "the-hybrid", text: "Why most small businesses want AI first, a person second" },
      {
        type: "p",
        text: "The setup that suits most small businesses combines the two. In practice a conversation goes like this:",
      },
      {
        type: "ol",
        items: [
          "**AI answers first.** The visitor gets an instant reply to the routine question, any time of day, from your own information.",
          "**It recognises its limits.** When the question is outside what it knows, or on your list of topics it must not handle alone (refunds, complaints, anything unusual), it says so and offers a person.",
          "**The handoff carries the history.** Your teammate sees the whole conversation and picks up where the AI stopped, so the customer never has to repeat themselves.",
          "**After hours, it collects contact details.** If nobody is available, the agent takes the visitor's name, what they need and how to reach them, so you can follow up first thing in the morning instead of never knowing they were there.",
        ],
      },
      {
        type: "callout",
        title: "The handoff is the feature",
        text: "When you compare chat tools, test the moment the AI hands over. Does the visitor know a person is coming? Does your team get the full conversation? Does the AI stop talking once a teammate replies? A tool that answers well but hands over badly will still lose the customers who matter most.",
      },
      { type: "h2", id: "what-to-set-up", text: "What to set up, whichever you choose" },
      { type: "h3", text: "Your answers and knowledge" },
      {
        type: "p",
        text: "An AI agent is only as good as the information behind it, and a person answering live chat works faster with the same notes. Write down the questions you hear every week and the answer you would actually give. Our guide to [writing the answers your AI assistant gives](/blog/write-the-answers-your-ai-assistant-gives) walks through it step by step.",
      },
      { type: "h3", text: "Handoff rules" },
      {
        type: "p",
        text: "Decide in advance which topics always go to a person, who receives them, and what the visitor is told while they wait, for example \"A member of our team will reply by email within one business day.\" Write the message for out-of-hours handoffs too, so nobody is promised an instant reply at midnight.",
      },
      { type: "h3", text: "Tone" },
      {
        type: "p",
        text: "Pick a voice that matches how you talk at the counter: friendly and short for a café, calm and precise for an accountant. Give the AI a few example replies in that tone, and keep the same tone in your team's live replies so the handoff does not feel like a different company.",
      },
      { type: "h3", text: "What it must never say" },
      {
        type: "ul",
        items: [
          "**Prices it does not know.** If a price is not in its information, it should say a person will confirm it, not estimate one.",
          "**Medical, legal or financial advice**, diagnoses, or promises about results. Point those to a qualified person on your team.",
          "**Commitments you have not approved**, such as discounts, refunds, delivery dates or exceptions to your policies.",
          "**Anything about other customers**, or personal details it should not repeat.",
        ],
      },
      { type: "h3", text: "A privacy notice" },
      {
        type: "p",
        text: "Chat collects personal data: names, emails, phone numbers and whatever people type. Mention the chat tool in your privacy policy, say what you collect and why, and tell visitors in the chat window that they are talking to an AI assistant. If you have visitors from the EU or UK, our [GDPR guide](/blog/gdpr-website-compliance) covers what that law expects.",
      },
      { type: "h3", text: "How to measure it" },
      {
        type: "table",
        head: ["Measure", "What it tells you"],
        rows: [
          ["Resolution", "How many conversations ended with the visitor's question answered, without a person stepping in"],
          ["Handoff rate", "How often the AI passes conversations to your team; a sudden rise usually means a gap in its information"],
          ["Response time", "How fast the first reply arrives, and how long handed-off visitors wait for a person"],
          ["Contacts captured", "How many after-hours visitors left details you could follow up"],
        ],
      },
      {
        type: "p",
        text: "Numbers only tell half the story. Read a sample of real conversations every week: they show you which answers are missing or wrong, and the fix is almost always to improve the information rather than the wording.",
      },
      { type: "h2", id: "mistakes", text: "Common chat mistakes to avoid" },
      {
        type: "ul",
        items: [
          "**Hiding the human option.** A bot that loops visitors around without ever offering a person turns a simple question into a complaint. Make \"talk to a person\" easy to find and always honoured.",
          "**A bot that pretends to be a person.** Giving the AI a human name and photo and letting visitors believe it is staff damages trust the first time someone notices, and some places have rules about disclosing bots. Say it is an AI assistant.",
          "**An untrained bot.** Switching on an AI agent with no information about your business invites vague or invented answers. Give it your real answers before it goes live, then test it with the awkward questions customers actually ask.",
          "**An \"online\" badge nobody watches.** If no one is available, the chat should say so and offer to take a message.",
          "**Never reading the transcripts.** The conversations are free market research about what your website fails to explain.",
        ],
      },
      { type: "h2", id: "serverlys", text: "AI chat with a human handoff on Serverlys" },
      {
        type: "p",
        text: "Every Serverlys [hosting plan](/hosting) includes ConvoAI Essentials: an [AI agent](/ai-agents) in the messenger on your website that answers visitors from the quick answers you write, with hallucination prevention built in, so when it does not have an answer it says so instead of inventing one. It saves the visitor's name, need and contact to built-in CRM contacts, and introduces itself as an assistant.",
      },
      {
        type: "p",
        text: "Instant human handoff is included on every ConvoAI plan, with a fallback message you write. You choose what the agent should never answer alone, and handed-off conversations land in one shared inbox with the conversation attached; once a teammate replies, the AI pauses on that conversation. It replies in the customer's language across more than 30 languages, and setup is one script tag pasted into your site. Our [AI agents page](/ai-agents) has the plans and how setup works.",
      },
      {
        type: "p",
        text: "ConvoAI Pro adds a knowledge base so the agent answers from your own documents, [the same agent on WhatsApp](/whatsapp-automation) and email, and analytics and reports. To see a full day with it, read [how ConvoAI answers every website visitor](/blog/answer-every-website-visitor-with-convoai). If your customers mostly phone rather than chat, our [AI receptionist guide](/blog/ai-receptionist-for-small-business) covers the voice version, and CallFlow is our [AI voice agent](/ai-agents) for the business line. Questions about setting it up? Our team is happy to help through [support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is an AI chatbot better than live chat?" },
      {
        type: "p",
        text: "Neither is better at everything. An AI chat agent wins on availability and speed for routine questions; a person wins on judgement, empathy and complex cases. For most small businesses the best result comes from AI answering first and handing over to a person when needed.",
      },
      { type: "h3", text: "Do I need live chat on my website?" },
      {
        type: "p",
        text: "Not necessarily. Live chat helps when visitors have questions before they buy or book, but only if someone can answer quickly. If you cannot staff it, an AI agent with a handoff to you, or a clear contact form, serves visitors better than a chat window nobody answers.",
      },
      { type: "h3", text: "Will customers mind talking to a bot?" },
      {
        type: "p",
        text: "Most people mind slow or useless answers more than they mind software. What frustrates them is a bot that cannot understand them, pretends to be human, or blocks the way to a person. Be open that it is an AI assistant and keep the human option one step away.",
      },
      { type: "h3", text: "Can an AI chatbot replace my staff?" },
      {
        type: "p",
        text: "It can take the repetitive questions off their hands, which frees time for the conversations that need them. It should not replace the people who handle complaints, refunds, sensitive issues and decisions, and it needs someone to keep its information up to date.",
      },
      { type: "h3", text: "How much work is it to set up a chatbot for a small business website?" },
      {
        type: "p",
        text: "Installing one is usually a single snippet of code. The real work is writing down your answers, deciding what goes to a person, and testing it with real questions. Plan an afternoon for the first version and a few minutes each week to improve it from the transcripts.",
      },
      { type: "h3", text: "Do I have to tell visitors they are chatting with AI?" },
      {
        type: "p",
        text: "You should, and in some places you may be required to. A short line such as \"I'm an AI assistant, and a person can step in anytime\" sets the right expectations and costs nothing.",
      },
    ],
  },
];
