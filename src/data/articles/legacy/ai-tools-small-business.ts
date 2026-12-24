import type { Article } from "../types";

/**
 * Rewritten 2026-12-13 (batch 5 of the 30-article program). Slug kept: it is
 * an indexed legacy URL. Every third-party price below was read from the
 * vendor's own pricing page on 2026-12-13 and is stated "as of December 2026"
 * with the page linked. Exceptions, worded accordingly in the text:
 *   - Canva's pricing page refused automated access, so no Canva price is
 *     quoted (free plan only, which is not in doubt).
 *   - Fireflies' prices come from its own help guide, not the pricing page.
 *   - Make's paid price was ambiguous on the page, so only the free tier is quoted.
 * Promotional/intro prices are not quoted; regular list prices are.
 * Training/data-use statements are only made where the vendor's pricing page
 * says so (ChatGPT Business, Claude Team, Google Workspace, Fireflies).
 * ConvoAI facts: src/data/ai-agent-plans.ts (Essentials $0 with hosting, never
 * "Free"; Pro $49/mo or $468/yr). It is disclosed as our product.
 */
export const article: Article = {
  slug: "ai-tools-small-business",
  title: "Best AI Tools for Small Businesses",
  seoTitle: "Best AI Tools for Small Businesses in 2027: Prices & Picks",
  description:
    "The best AI tools for small businesses for 2027, by job: writing, website chat, meeting notes, design, bookkeeping, automation and websites, with prices.",
  category: "AI",
  published: "2026-05-30",
  updated: "2026-12-13",
  body: [
    {
      type: "p",
      text: "There are thousands of AI tools, and most small businesses need about three. The useful question is not \"which AI is best?\" but \"which job is eating my week, and is there a tool that does that job well enough to trust?\" Writing first drafts, answering the same customer questions, taking meeting notes, making social graphics, categorizing transactions and moving data between apps are the jobs where AI reliably saves time today.",
    },
    {
      type: "p",
      text: "This guide picks one to three well-established tools for each of those jobs, with the free tier and starting price as listed on each vendor's pricing page **as of December 2026**, an honest limitation for each, and the privacy points to check before you paste in customer data. Prices change often, so every tool links to its pricing page. One disclosure up front: ConvoAI, listed under customer service chat, is Serverlys' own product.",
    },
    {
      type: "callout",
      title: "The short version",
      text: "Start with one general assistant (ChatGPT, Claude or Gemini) for writing and thinking, then add a tool for whichever job costs you the most hours: a website chat agent if customers ask the same questions, a meeting note-taker if you live on calls, an automation tool if you copy data between apps. Use free tiers to test before paying. Choose business or team plans when staff will enter customer data, because those plans typically do not train on your content by default. Always review what AI produces before it reaches a customer.",
    },
    { type: "h2", id: "at-a-glance", text: "The best AI tools for small businesses at a glance" },
    {
      type: "table",
      head: ["Job", "Tools", "Free tier?", "Starting paid price (Dec 2026)"],
      rows: [
        ["Writing and general help", "ChatGPT, Claude, Gemini in Google Workspace", "ChatGPT and Claude: yes", "$20/mo (ChatGPT Plus, Claude Pro); Workspace from $7/user/mo"],
        ["Customer service chat", "ConvoAI (ours), Tidio, Intercom Fin", "ConvoAI Essentials $0 with Serverlys hosting; Tidio: yes", "ConvoAI Pro $49/mo; Tidio Starter $33/mo; Fin $0.99 per outcome plus seats"],
        ["Meetings and notes", "Otter.ai, Fireflies.ai", "Yes", "Otter Pro $16.99/mo monthly; Fireflies Pro $18/mo monthly"],
        ["Design", "Canva, Adobe Express", "Yes", "Adobe Express Premium $9.99/mo"],
        ["Bookkeeping", "QuickBooks Online, Xero", "Varies", "QuickBooks Simple Start $38/mo; Xero Early $27/mo"],
        ["Automation", "Zapier, Make", "Yes", "Zapier Professional $29.99/mo monthly"],
        ["Coding and websites", "GitHub Copilot, Lovable", "Yes", "Copilot Pro $10/mo; Lovable Pro $25/mo"],
      ],
    },
    { type: "h2", id: "writing", text: "Writing and general assistants" },
    {
      type: "p",
      text: "A general AI assistant is the most versatile tool on this list: drafting emails, product descriptions and blog outlines, rewriting a policy in plain English, summarizing a long document, brainstorming offers, or explaining a spreadsheet formula. Pick one and learn it well rather than paying for all three.",
    },
    { type: "h3", text: "ChatGPT" },
    {
      type: "p",
      text: "OpenAI's assistant has a free plan with usage limits, **Plus at $20 a month**, and a **Business plan (formerly Team) at $25 per user per month billed monthly or $20 billed annually**, according to [OpenAI's business pricing](https://openai.com/business/chatgpt-pricing/) and [ChatGPT pricing](https://chatgpt.com/pricing) pages. OpenAI says Business plans do not train on your business data by default; on personal plans you can turn model training off in settings. Limitation: the free and Plus tiers have usage caps that heavy users hit, and like every assistant it can state wrong facts confidently.",
    },
    { type: "h3", text: "Claude" },
    {
      type: "p",
      text: "Anthropic's Claude has a free plan, **Pro at $20 a month (or $17 a month billed annually)**, and a **Team plan from $25 per seat per month, or $20 billed annually**, per [Claude's pricing page](https://claude.com/pricing). It is strong at long documents and careful writing. Anthropic lists Team plans as not training on your content by default; on Free and Pro, you choose in your privacy settings. Limitation: usage limits reset on a schedule and are not published as exact numbers, so heavy days can run out.",
    },
    { type: "h3", text: "Gemini in Google Workspace" },
    {
      type: "p",
      text: "If your business already runs on Gmail and Google Drive, Gemini comes inside Workspace. [Google's pricing page](https://workspace.google.com/pricing) lists **Business Starter at $7 per user per month**, which includes Gemini in Gmail and the Gemini app; Gemini inside Docs, Sheets, Slides, Drive and Meet needs a higher plan. Google states that your company data is not used to train its models. Limitation: the most useful in-document features are not in the cheapest plan.",
    },
    {
      type: "p",
      text: "For writing your website's pages specifically, see our guide to [using AI to write website content](/blog/use-ai-to-write-website-content) without it sounding generic.",
    },
    { type: "h2", id: "customer-service-chat", text: "Customer service chat for your website" },
    {
      type: "p",
      text: "For most small businesses, a website chat agent is the AI tool with the most direct effect on revenue: it answers the questions that would otherwise wait for a callback, at the moment someone is deciding whether to buy, and it captures the contact details of people who would otherwise leave. Our guide on [building an AI customer service agent](/blog/build-an-ai-customer-service-agent) covers how to set one up well, and [AI chatbot vs live chat](/blog/ai-chatbot-vs-live-chat) covers when you still want a human.",
    },
    { type: "h3", text: "ConvoAI (our product)" },
    {
      type: "p",
      text: "ConvoAI is the AI chat agent Serverlys makes, so weigh this entry accordingly. It runs in the messenger on your website, answers from the content you give it, adds visitors to a built-in CRM and hands the conversation to a person instantly when needed. **ConvoAI Essentials is $0 and included with every Serverlys hosting plan** (1 AI agent, 65 AI replies every 2 weeks, hallucination prevention, quick answers and human handoff). **ConvoAI Pro is $49 a month or $468 a year** and adds unlimited AI replies, the same agent on WhatsApp and email, a knowledge base that answers from your documents, appointment booking, automation workflows and an API. Limitation: the Essentials reply allowance suits a small site; busier sites need Pro. Details are on our [AI chatbot](/ai-chatbot) page.",
    },
    {
      type: "image",
      src: "/blog/plans/ai-agent-plans.webp",
      alt: "Serverlys AI agent plan cards: ConvoAI Essentials at $0 a month included with every Serverlys hosting plan, ConvoAI Pro at $49 a month or $468 a year, ConvoAI Enterprise with custom pricing, and CallFlow voice, usage-based and quoted.",
      w: 1408,
      h: 1760,
      caption:
        "Serverlys AI agent plans as shown on [serverlys.com/ai-agents](/ai-agents), December 2026. Prices in USD; check the page for current pricing.",
      href: "/ai-agents",
    },
    { type: "h3", text: "Tidio with Lyro AI" },
    {
      type: "p",
      text: "Tidio combines live chat with its Lyro AI agent and is popular with small online stores. [Tidio's pricing](https://www.tidio.com/pricing/) lists a free plan with 50 human-handled conversations a month and a one-time allowance of 50 Lyro AI conversations, and **Starter with Lyro at $33 a month**, which includes 50 conversations a month shared between AI and humans. Limitation: conversation quotas are small on the entry plans, so check what your monthly volume would cost.",
    },
    { type: "h3", text: "Intercom Fin" },
    {
      type: "p",
      text: "Intercom's Fin AI agent is aimed at businesses with a real support operation. [Intercom's pricing](https://www.intercom.com/pricing) lists Fin at **$0.99 per outcome** (charged at most once per conversation) on top of helpdesk seats, with the Essential seat listed at $29 per seat per month billed annually; there is a 14-day trial. Limitation: per-outcome pricing scales with volume, which makes monthly costs harder to predict for a small budget.",
    },
    { type: "h2", id: "meetings-and-notes", text: "Meetings and notes" },
    {
      type: "p",
      text: "If you spend hours on sales calls, client meetings or team calls, an AI note-taker records, transcribes and summarizes them with action items, so you can listen instead of typing. Always tell participants a call is being recorded and transcribed; in some places consent from everyone on the call is a legal requirement.",
    },
    { type: "h3", text: "Otter.ai" },
    {
      type: "p",
      text: "[Otter's pricing](https://otter.ai/pricing) lists a free plan with 300 minutes a month, capped at 30 minutes per conversation, and **Pro at $16.99 a month billed monthly (or $8.33 a month billed annually)**. Limitation: the 30-minute cap on the free plan cuts most real meetings short, so treat it as a trial.",
    },
    { type: "h3", text: "Fireflies.ai" },
    {
      type: "p",
      text: "Fireflies joins your calls on the major meeting platforms and produces searchable transcripts and summaries. Its own help guide lists **Pro at $18 per user per month billed monthly, or $10 billed annually**, and the [pricing page](https://fireflies.ai/pricing) shows a free plan. Fireflies states it does not use your meeting data to train AI models. Limitation: free-plan limits are not spelled out on the pricing page, so check them in the app.",
    },
    { type: "h2", id: "design", text: "Design and social graphics" },
    {
      type: "p",
      text: "AI design tools turn a rough idea into a social post, flyer, menu or presentation in minutes, resize it for every platform, and remove backgrounds from product photos. They are best for everyday marketing graphics, not for your logo or brand identity.",
    },
    { type: "h3", text: "Canva" },
    {
      type: "p",
      text: "Canva's free plan covers templates and basic design, and its paid plans add the Magic Studio AI tools, brand kits and more storage. Canva's pricing page could not be checked for this update, so see [Canva's pricing](https://www.canva.com/pricing/) for current plan prices. Limitation: templates are used by millions of businesses, so customize them enough that your posts look like you.",
    },
    { type: "h3", text: "Adobe Express" },
    {
      type: "p",
      text: "[Adobe Express](https://www.adobe.com/express/pricing) has a free plan with daily generative AI allowances and **Premium at $9.99 a month** with 250 generative credits a month. Adobe says its Firefly models are trained on licensed and public-domain content, which matters if you worry about using AI images commercially. Limitation: heavy AI image use runs through the monthly credit allowance.",
    },
    {
      type: "p",
      text: "One caution for any business website: real photos of your work, team and premises build more trust than AI-generated images. Our guide to [website photos with your phone](/blog/website-photos-with-your-phone) shows how to take good ones.",
    },
    { type: "h2", id: "bookkeeping", text: "Bookkeeping and finance" },
    {
      type: "p",
      text: "Accounting software increasingly uses AI to categorize bank transactions, match receipts, chase invoices and answer questions about your numbers. The AI is a helper inside software you need anyway; your accountant still signs off on tax.",
    },
    { type: "h3", text: "QuickBooks Online" },
    {
      type: "p",
      text: "[QuickBooks pricing](https://quickbooks.intuit.com/pricing/) lists **Simple Start at $38 a month** at its regular price (introductory discounts are common). Intuit's AI features are branded Intuit Intelligence, and several are labelled beta. Limitation: AI categorization still needs a monthly review; wrong categories become wrong tax numbers.",
    },
    { type: "h3", text: "Xero" },
    {
      type: "p",
      text: "[Xero's US pricing](https://www.xero.com/us/pricing-plans/) lists the **Early plan at $27 a month**, limited to 20 invoices and 5 bills a month, and promotes JAX as its AI finance assistant. Limitation: the Early plan's invoice and bill caps are tight for an active business, and the pricing page does not spell out which plans include each AI feature.",
    },
    { type: "h2", id: "automation", text: "Automation" },
    {
      type: "p",
      text: "Automation tools connect the apps you already use: a new form submission becomes a CRM contact, a Slack alert and a follow-up email; a new order updates a spreadsheet. Both tools below now include AI steps that can classify, summarize or draft text inside a workflow. Our guide to [automating your business with AI](/blog/automate-your-business-with-ai) shows which workflows to start with.",
    },
    { type: "h3", text: "Zapier" },
    {
      type: "p",
      text: "[Zapier's pricing](https://zapier.com/pricing) lists a free plan with 100 tasks a month and two-step workflows, and **Professional at $29.99 a month billed monthly ($19.99 billed annually)** for 750 tasks. Limitation: costs rise with task volume, so a busy workflow can move you up a tier quickly.",
    },
    { type: "h3", text: "Make" },
    {
      type: "p",
      text: "[Make](https://www.make.com/en/pricing) is a visual automation builder that suits more complex, branching workflows. Its free plan includes 1,000 credits a month and two active scenarios; paid plans are listed on the pricing page. Limitation: the visual builder is powerful but has a steeper learning curve than Zapier.",
    },
    {
      type: "p",
      text: "If you would rather own the automation platform, n8n can be self-hosted; our tutorial on [self-hosting n8n on a VPS](/tutorials/self-host-n8n-on-a-vps) walks through it. If you want automations built for you, see our [automations](/automations) service.",
    },
    { type: "h2", id: "coding-and-websites", text: "Coding and websites" },
    {
      type: "p",
      text: "AI coding tools let a non-developer build a simple tool or page and let a developer work faster. They are impressive, but what they produce still has to be hosted, secured and maintained. When a job needs more than a prompt, such as a WordPress plugin or a CRM integration, our [custom development](/custom-development) team quotes it in writing first.",
    },
    { type: "h3", text: "GitHub Copilot" },
    {
      type: "p",
      text: "[GitHub Copilot](https://github.com/features/copilot/plans) has a free plan with 2,000 code completions a month and limited chat, and **Pro at $10 a month**. It is the right pick if you or someone on your team already writes code. Limitation: it speeds up developers; it does not replace knowing what the code does.",
    },
    { type: "h3", text: "Lovable" },
    {
      type: "p",
      text: "[Lovable](https://lovable.dev/pricing) builds web apps and sites from a chat description. It has a free plan with 5 credits a day (up to 30 a month) and **Pro at $25 a month** with 100 credits. Limitation: getting from a good demo to a secure, fast, maintainable business website takes more than prompts. Our guide to [putting an AI-built website online](/blog/put-your-ai-built-website-online) covers the hosting side.",
    },
    { type: "h2", id: "privacy", text: "Privacy: what to check before you paste in customer data" },
    {
      type: "ul",
      items: [
        "**Training on your data.** Check whether the plan uses your inputs to train models. Business and team plans from the major assistants say they do not by default; on personal plans, look for the setting and turn it off if you handle client information.",
        "**What you share.** Do not paste card numbers, passwords, health information or anything covered by a confidentiality agreement into a general AI tool. Remove names when you only need help with the wording.",
        "**Accounts, not personal logins.** Use a business plan with an admin, so you can remove access when someone leaves and keep the history.",
        "**Retention and deletion.** Check how long conversations and files are kept, and whether you can delete them.",
        "**Recording consent.** Meeting note-takers record people. Tell participants, and follow the consent laws where you and they are.",
        "**Your own customers' expectations.** If an AI chat agent talks to your customers, say so in the chat and in your privacy policy, and give them a way to reach a person.",
      ],
    },
    { type: "h2", id: "how-to-choose", text: "How to choose (and not waste money)" },
    {
      type: "ol",
      items: [
        "**List the three tasks that take you the most hours each week.** Pick a tool for the biggest one only.",
        "**Test on the free tier with real work** for two weeks before paying.",
        "**Measure the time saved.** If a tool does not save noticeably more time than it costs, cancel it.",
        "**Pay monthly first.** Switch to annual billing only once a tool has proved itself.",
        "**Give it context.** Your services, prices, tone of voice and common questions make every tool's output better.",
        "**Keep a human in the loop.** Review anything that reaches a customer, a tax form or your website.",
      ],
    },
    {
      type: "p",
      text: "For a broader look at where AI is genuinely helping small firms, and where it is not yet, read [how AI is helping small businesses](/blog/how-ai-is-helping-small-businesses).",
    },
    { type: "h2", id: "common-mistakes", text: "Common mistakes" },
    {
      type: "ul",
      items: [
        "**Subscribing to five tools at once** and using none of them well.",
        "**Publishing AI drafts unedited.** Readers and customers notice generic, error-prone copy.",
        "**Letting an AI agent answer without a handoff.** Customers need a route to a person when the question is unusual or they are upset.",
        "**Pasting sensitive data into personal plans** that may train on it.",
        "**Forgetting renewals.** Introductory prices end; check the regular price before you commit.",
      ],
    },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "What is the best free AI tool for a small business?" },
    {
      type: "p",
      text: "A general assistant such as ChatGPT or Claude on its free plan covers the widest range of tasks, from drafting emails to summarizing documents. If customers ask the same questions on your website, a chat agent with a free or included tier is the next most useful free tool.",
    },
    { type: "h3", text: "How much should a small business spend on AI tools?" },
    {
      type: "p",
      text: "Many small businesses get most of the value from one paid assistant at around $20 a month plus one specialist tool for their biggest time sink. Start on free tiers, pay monthly, and keep only the tools that save clearly more time than they cost.",
    },
    { type: "h3", text: "Is it safe to put customer information into AI tools?" },
    {
      type: "p",
      text: "It depends on the plan and the data. Use business or team plans that state they do not train on your data by default, avoid pasting payment, password or health details, and check retention settings. When in doubt, remove names and identifying details before asking for help.",
    },
    { type: "h3", text: "Is AI-generated content bad for SEO?" },
    {
      type: "p",
      text: "Google says it rewards helpful content however it is produced, and that using automation mainly to manipulate rankings breaks its spam policies. AI-assisted pages that add real expertise, accurate facts and your own experience can rank; mass-produced, unedited pages generally do not.",
    },
    { type: "h3", text: "Which AI tool has the biggest impact on a small business website?" },
    {
      type: "p",
      text: "For most businesses, a website chat agent, because it answers visitors at the moment they are deciding and captures leads outside business hours. It works best when you give it accurate answers about your services and prices and a clear handoff to a person.",
    },
    { type: "h2", id: "next-step", text: "Start with your website" },
    {
      type: "p",
      text: "Most AI tools on this list either send people to your website or work on it. If you host with Serverlys, ConvoAI Essentials is already included with your plan, so you can add an AI chat agent to your site at no extra cost. See the [AI agents](/ai-agents) page for the plans, or [hosting](/hosting) to get started.",
    },
  ],
};
