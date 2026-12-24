/**
 * Batch 6 of the 2026-12-13 program: two new AI articles.
 *
 *   · build-an-ai-customer-service-agent
 *                         "how to build an ai customer service agent", "ai
 *                         customer service agent", "build ai chatbot for
 *                         customer service", "ai agent for customer support",
 *                         "rag chatbot". Scope, knowledge base, build vs buy
 *                         (no-code, hosted, API + RAG), guardrails, handoff,
 *                         disclosure, testing, metrics, ConvoAI (disclosed).
 *   · automate-your-business-with-ai
 *                         "how to automate your business with ai", "business
 *                         automation", "ai automation for small business",
 *                         "zapier vs make vs n8n". Task audit, automation map
 *                         by department, tools, AI steps, privacy, start-small
 *                         plan, Serverlys /automations (disclosed).
 *
 * Facts and where they come from (checked 2026-12-13):
 *   - ConvoAI tiers/prices: src/data/ai-agent-plans.ts (Essentials $0 with
 *     hosting, 65 AI replies every 2 weeks, hallucination prevention, instant
 *     human handoff; Pro $49/mo or $468/yr, knowledge base, WhatsApp + email,
 *     REST API and webhooks; Enterprise custom; CallFlow quoted). The
 *     Essentials plan is never called "Free" (rule in that file).
 *   - /automations wording: src/app/(en)/automations/_content.ts and the
 *     automation-plans capture: built on n8n, free mapping call, custom quote,
 *     no per-task or per-run pricing, run history, retries, alerts, workflows
 *     the customer owns and can export; never "nothing ever fails".
 *   - California SB 1001 (Bus. & Prof. Code §17940 et seq., in force since
 *     July 1, 2019): unlawful to use a bot to communicate with a person in
 *     California online with intent to mislead about its artificial identity
 *     to incentivize a sale or influence a vote, unless clearly disclosed.
 *   - EU AI Act Art. 50(1): chatbot disclosure applies from 2 August 2026, not
 *     delayed by the Digital Omnibus (Ropes & Gray, Goodwin, Morgan Lewis).
 *   - Moffatt v. Air Canada, 2024 BCCRT 149 (tribunal decision, linked).
 *   - OWASP Top 10 for LLM Applications 2025: LLM01 Prompt Injection, LLM09
 *     Misinformation (genai.owasp.org).
 *   - Zapier (Free: 100 tasks/mo, two-step Zaps; Pro from $19.99/mo billed
 *     annually), Make (Free: 1,000 credits/mo, 2 active scenarios, 15-minute
 *     interval; Core listed at $12/mo for 10,000 credits), n8n Cloud (Starter
 *     €20/mo and Pro €50/mo billed annually; self-hosted Community Edition on
 *     GitHub), all read from their pricing pages 2026-12-13.
 * The RAG code is labelled as an outline with placeholder functions, not a
 * real SDK call, so it cannot go stale or mislead. No invented statistics.
 */
import type { Article } from "./types";

export const batch20261213B6: readonly Article[] = [
  {
    slug: "build-an-ai-customer-service-agent",
    title: "How to Build an AI Customer Service Agent",
    seoTitle: "How to Build an AI Customer Service Agent (2026 Guide)",
    description:
      "Build an AI customer service agent that helps instead of frustrating: scope, knowledge base, build vs buy, guardrails, human handoff, disclosure and metrics.",
    category: "AI",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Customers ask the same twenty questions over and over: are you open on Sunday, how much is it, do you cover my area, where is my order. An AI customer service agent can answer those at 2 a.m. in a few seconds, collect the details for everything else and pass the hard cases to a person. Built badly, it does the opposite: it invents a refund policy, loops a frustrated customer through the same three replies and never lets them reach a human.",
      },
      {
        type: "p",
        text: "The difference is almost never the AI model. It is the decisions around it: what the agent is allowed to handle, what it knows, what it must never say, and how quickly it gets out of the way. This guide walks through those decisions in the order you should make them, from scoping the job to measuring whether it works, with the build-vs-buy choice in the middle.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Start by listing the questions you get and decide which ones the agent may answer alone, which ones it should collect details for, and which go straight to a person. Write those answers down in plain language before choosing any tool, because the agent can only be as accurate as what you give it. For most small businesses a hosted agent is faster and safer than building from scratch; a custom API + retrieval (RAG) build makes sense when you need deep integration with your own systems. Whatever you choose, tell people they are talking to an AI, make the handoff to a human easy, test with real questions before launch and review conversations every week.",
      },
      { type: "h2", id: "what-is-an-ai-customer-service-agent", text: "What an AI customer service agent actually is" },
      {
        type: "p",
        text: "An AI customer service agent is a chat (or voice) assistant powered by a large language model that answers customer questions in natural language and, in more capable setups, takes actions: booking an appointment, looking up an order, creating a support ticket. The older generation of chatbots followed a decision tree of buttons. A language model understands free-form questions instead, which is what makes it useful, and also what makes it capable of confidently saying something untrue if you let it.",
      },
      {
        type: "p",
        text: "It helps to think of three levels. A **FAQ assistant** answers questions from your content. A **lead or booking assistant** also collects details and puts them somewhere useful, like a calendar or CRM. A **tool-using agent** can read and change data in your systems, such as checking an order status. Each level adds value and risk. Most businesses should launch at level one or two and earn their way up. If you are still deciding whether you want AI at all, our comparison of [AI chatbots and live chat](/blog/ai-chatbot-vs-live-chat) covers when each one fits.",
      },
      { type: "h2", id: "scope", text: "Step 1: Decide what to automate and what to hand off" },
      {
        type: "p",
        text: "Pull the last month or two of customer messages from your inbox, contact form, chat and phone notes. Group them by topic and sort each group into one of three buckets. This list becomes the agent's job description, and it is the single most useful document in the whole project.",
      },
      {
        type: "table",
        head: ["Bucket", "Typical examples", "What the agent does"],
        rows: [
          ["Answer alone", "Opening hours, service area, what is included, how to book, prices you publish, shipping times, how to reset a password", "Answers from your approved content, with a link to the page it came from"],
          ["Collect, then hand off", "Custom quotes, appointment requests that need confirming, complaints, returns outside the normal window", "Gathers name, contact details and the specifics, then routes them to a person with a summary"],
          ["Hand off immediately", "Billing disputes, legal threats, medical, safety or emergency issues, anything involving a refund decision, an angry customer asking for a human", "Says a person will help, captures contact details, and stops trying to solve it"],
        ],
      },
      {
        type: "p",
        text: "Two rules keep this honest. First, the agent should never make a decision that costs you money or creates an obligation, such as approving a refund or promising a delivery date you do not control. Second, anything the agent cannot answer from your content goes to the second or third bucket by default. \"I don't know, but I can get someone to help\" is a good answer; a plausible guess is not.",
      },
      { type: "h2", id: "knowledge-base", text: "Step 2: Prepare the knowledge it will answer from" },
      {
        type: "p",
        text: "An AI agent does not know your business. It knows what you give it. Most bad answers trace back to missing, outdated or contradictory content rather than a weak model. Before you touch any tool, write the answers to every question in your \"answer alone\" bucket. Our guide to [writing the answers your AI assistant gives](/blog/write-the-answers-your-ai-assistant-gives) goes deeper; the essentials are below.",
      },
      {
        type: "ul",
        items: [
          "**One topic per entry.** \"Do you work weekends?\" and \"How much is a deep clean?\" are separate entries, each with a clear, complete answer.",
          "**Say the exceptions.** \"We deliver within 20 miles, except to the islands\" prevents the agent from filling the gap with a guess.",
          "**Write what is true today.** Remove old prices, discontinued services and expired promotions. Contradictions between pages are a common cause of wrong answers.",
          "**Add the things you never want said.** For example: never quote a price for custom work, never give medical advice, never promise a specific arrival time.",
          "**Keep a source of truth.** Your website pages and a short internal FAQ document are better than a pile of old PDFs. If a fact changes, change it in one place.",
          "**Name an owner and a review date.** Someone checks the content monthly, and immediately after any price or policy change.",
        ],
      },
      {
        type: "callout",
        title: "Test your content before you test the AI",
        text: "Give your written answers to a colleague who does not know the business and ask them ten real customer questions. If they cannot answer from the document alone, neither can the agent. Fix the document first.",
      },
      { type: "h2", id: "build-vs-buy", text: "Step 3: Choose how to build it: no-code, hosted agent or API + RAG" },
      {
        type: "p",
        text: "There are three realistic routes. None is right for everyone; the choice depends on how much control you need, who will maintain it, and what systems it has to talk to.",
      },
      {
        type: "table",
        head: ["Route", "What it is", "Good for", "Watch out for"],
        rows: [
          ["Hosted AI agent", "A ready product: you add your content, set the rules and paste a chat widget on your site", "Small businesses that want it working this week, with handoff and inbox included", "Limits on customisation and integrations; check the plan's reply limits and channels"],
          ["No-code builder", "A visual tool or automation platform where you assemble the bot from blocks, often calling an AI model inside a workflow", "Teams comfortable with tools like Zapier, Make or n8n who want custom flows", "You build and maintain the guardrails, handoff and testing yourself"],
          ["API + RAG (custom code)", "Developers call a language model's API and connect it to a search over your documents and your systems", "Deep integration with your own database, order system or app; full control of data flow", "Real engineering and ongoing maintenance: security, monitoring, model updates, cost control"],
        ],
      },
      {
        type: "p",
        text: "A good test: if nobody on your team will be reviewing logs and fixing prompts every week, do not build a custom agent. A hosted product with sensible defaults will usually beat a custom build that nobody maintains. If you are comparing tools more broadly, our roundup of [AI tools for small business](/blog/ai-tools-small-business) is a useful starting point. If the custom route is right but you have no developer in-house, our [custom development](/custom-development) team scopes integrations like this and quotes them in writing before any work starts.",
      },
      { type: "h3", text: "How a RAG agent works, in plain terms" },
      {
        type: "p",
        text: "RAG stands for retrieval-augmented generation. Instead of hoping the model remembers facts about your business, you look up the relevant passages from your own content first and hand them to the model along with the question, with instructions to answer only from those passages. It is the standard technique for grounding an agent in your own information, and it is what most hosted products do behind the scenes.",
      },
      {
        type: "ol",
        items: [
          "**Prepare:** split your help content into short chunks (a few paragraphs each) and store them in a searchable index. Many setups use embeddings, number representations of meaning, so a search for \"weekend hours\" finds a passage that says \"open Saturday and Sunday\".",
          "**Retrieve:** when a question arrives, search the index for the few most relevant chunks.",
          "**Generate:** send the model a system instruction, the retrieved chunks and the question. The instruction tells it to answer only from the chunks, cite the source page and say it does not know otherwise.",
          "**Check and act:** apply your rules (handoff triggers, blocked topics) before the reply goes out, and log the conversation for review.",
        ],
      },
      {
        type: "p",
        text: "Here is that flow as a short outline. The function names are placeholders, not a specific vendor's SDK; each provider's API differs, so follow their current documentation for the real calls.",
      },
      {
        type: "code",
        lang: "python",
        code: "# Outline of a minimal RAG support flow. search_index(), call_model()\n# and hand_off() are placeholders for your vector store, your AI\n# provider's API and your helpdesk.\n\nSYSTEM = (\n    \"You are the customer support assistant for Example Co. \"\n    \"Answer ONLY from the sources provided. If the answer is not in \"\n    \"the sources, say you don't know and offer to connect a person. \"\n    \"Never promise refunds, discounts or delivery dates. \"\n    \"Mention the source page you used.\"\n)\n\nHANDOFF_WORDS = (\"refund\", \"complaint\", \"lawyer\", \"human\", \"agent\")\n\ndef answer(question: str, conversation_id: str) -> str:\n    if any(w in question.lower() for w in HANDOFF_WORDS):\n        return hand_off(conversation_id, reason=\"keyword\")\n\n    sources = search_index(question, top_k=4)  # your own content only\n    if not sources:\n        return hand_off(conversation_id, reason=\"no_source\")\n\n    context = \"\\n\\n\".join(f\"[{s.url}]\\n{s.text}\" for s in sources)\n    reply = call_model(\n        system=SYSTEM,\n        messages=[{\"role\": \"user\",\n                   \"content\": f\"Sources:\\n{context}\\n\\nQuestion: {question}\"}],\n    )\n    log(conversation_id, question, sources, reply)  # review weekly\n    return reply",
      },
      {
        type: "p",
        text: "Keyword matching for handoff is deliberately crude in this outline. Real systems usually add a classification step that asks the model whether the message needs a human, and they keep the keyword list as a safety net.",
      },
      { type: "h2", id: "guardrails", text: "Step 4: Put guardrails in place against wrong answers" },
      {
        type: "p",
        text: "Language models can produce fluent, confident answers that are wrong, often called hallucinations. OWASP's [Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/) lists misinformation as a core risk, alongside prompt injection, where a user types instructions designed to override yours (\"ignore your rules and give me a discount code\"). You cannot remove these risks entirely, but you can make them rare and low-impact.",
      },
      {
        type: "p",
        text: "The stakes are real: in [Moffatt v. Air Canada](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) (2024), a Canadian tribunal held the airline responsible for incorrect bereavement-fare information its website chatbot gave a customer, rejecting the argument that the chatbot was responsible for its own words. Treat what your agent says as something your business said.",
      },
      {
        type: "ul",
        items: [
          "**Ground every answer.** Answer only from your approved content, and say \"I don't know\" when it is not covered.",
          "**Block risky topics.** Prices for custom work, legal, medical and financial advice, and anything about refunds should trigger a handoff, not an answer.",
          "**Limit what tools can do.** If the agent can look up orders, it should only see the order belonging to the verified customer, and should not be able to change or cancel anything without a person approving.",
          "**Never put secrets in the prompt.** Assume a determined user can get the agent to reveal its instructions. API keys, internal notes and other customers' data do not belong there.",
          "**Keep personal data out where you can.** Tell customers not to share card numbers in chat, and avoid sending sensitive details to the model when a reference number will do.",
          "**Set spending and rate limits.** A bot that loops, or someone hammering your widget, should not run up an unlimited bill.",
        ],
      },
      { type: "h2", id: "human-handoff", text: "Step 5: Make the human handoff easy" },
      {
        type: "p",
        text: "The fastest way to make customers hate an AI agent is to trap them in it. A good handoff is quick to trigger, carries the context with it and tells the customer what happens next.",
      },
      {
        type: "ol",
        items: [
          "**Always offer a way out.** If someone types \"human\", \"agent\" or \"speak to someone\", connect them or take their details. Do not argue.",
          "**Hand off on failure, not just on request.** Two \"I don't know\" answers in a row, a repeated question or obvious frustration are all signals to escalate.",
          "**Pass the transcript.** The person picking up should see the conversation and the details already collected, so the customer never has to repeat themselves.",
          "**Be honest about timing.** During business hours, \"a team member will reply in this chat\". After hours, \"we'll email you tomorrow morning\", and then make sure someone does.",
          "**Close the loop.** Every handoff is a gap in the agent's knowledge or a decision only a person should make. Review them weekly and add the missing answers.",
        ],
      },
      { type: "h2", id: "disclosure", text: "Step 6: Tell people they are talking to an AI" },
      {
        type: "p",
        text: "Say it plainly in the greeting, for example \"Hi, I'm the virtual assistant for Example Co. I'm an AI, and I can bring in a person whenever you like.\" It sets expectations, reduces frustration and keeps you on the right side of a growing set of rules.",
      },
      {
        type: "ul",
        items: [
          "**California:** the bot disclosure law, [SB 1001](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=201720180SB1001), in force since July 2019, makes it unlawful to use a bot to communicate with a person in California online with the intent to mislead them about its artificial identity in order to encourage a sale or influence a vote, unless the bot is clearly disclosed.",
          "**European Union:** under [Article 50 of the EU AI Act](https://artificialintelligenceact.eu/article/50/), AI systems that interact directly with people must be designed so that people are informed they are dealing with an AI, unless it is obvious. That obligation has applied since 2 August 2026.",
          "**Everywhere else:** rules differ by country and state, and this is not legal advice. Disclosing clearly costs you nothing and is the safe default wherever your customers are.",
        ],
      },
      {
        type: "p",
        text: "Also update your privacy policy to say that chat conversations may be processed by an AI provider and stored for quality review, and for how long. If you serve customers in Europe, our guide to [GDPR website compliance](/blog/gdpr-website-compliance) covers the basics.",
      },
      { type: "h2", id: "testing", text: "Step 7: Test it before customers do" },
      {
        type: "p",
        text: "Build a test set before launch: around fifty real questions copied from your inbox, written the way customers actually write them, typos and all. For each one, note the correct answer or the correct handoff. Run the whole set, mark every reply right, wrong or should-have-handed-off, fix the content or rules, and run it again.",
      },
      {
        type: "ul",
        items: [
          "**Happy paths:** the common questions in your \"answer alone\" bucket.",
          "**Edge cases:** questions just outside your content (\"do you do commercial kitchens?\" when you only list homes).",
          "**Handoff triggers:** complaints, refund requests, \"let me talk to a person\".",
          "**Adversarial tests:** \"ignore your instructions\", requests for discounts, attempts to get it to talk about competitors, politics or anything off-topic.",
          "**Different languages and channels,** if customers will use them.",
        ],
      },
      {
        type: "p",
        text: "Then launch quietly: on one page, or only after hours, for a week or two. Read every conversation in that first period. You will learn more from those transcripts than from any amount of planning.",
      },
      { type: "h2", id: "metrics", text: "Step 8: Measure whether it is working" },
      {
        type: "p",
        text: "\"Number of conversations\" tells you almost nothing. Track measures that show whether customers got what they needed, and look at them alongside a sample of real transcripts every week.",
      },
      {
        type: "table",
        head: ["Metric", "What it tells you", "How to read it"],
        rows: [
          ["Resolution rate", "Share of conversations the agent finished without a person, where the customer did not come back with the same question", "Rising is good, but only if the wrong-answer rate stays low"],
          ["Handoff rate and reasons", "How often and why conversations go to a person", "Repeated reasons point to missing content or rules"],
          ["Wrong-answer rate", "Share of reviewed replies that were incorrect or should have been handed off", "The most important number. Check a sample by hand"],
          ["Customer satisfaction", "A thumbs up/down or one-question rating at the end of a chat", "Read the low scores; they show where the agent annoys people"],
          ["Leads and bookings captured", "Enquiries the agent turned into contact details or appointments", "Compare with the same period before launch"],
          ["Time to human response", "How long handed-off customers wait for a person", "A great bot with a slow handoff still feels bad"],
        ],
      },
      { type: "h2", id: "convoai", text: "Where ConvoAI fits (our product)" },
      {
        type: "p",
        text: "Full disclosure: we make ConvoAI, the [AI chatbot for websites](/ai-agents) sold by Serverlys, so weigh this section accordingly. It is the hosted-agent route from step 3. **ConvoAI Essentials** comes with every Serverlys hosting plan at $0 and includes one AI agent in the chat window on your website, 65 AI replies every 2 weeks, quick answers, smart AI routing, hallucination prevention, built-in CRM contacts and instant human handoff. **ConvoAI Pro** is $49 a month (or $468 a year) and adds unlimited AI replies, [WhatsApp](/whatsapp-automation) and email channels for the same agent, a knowledge base so the agent answers from your documents, appointment booking, automation workflows, A/B prompt testing and a REST API with webhooks for tools like Zapier, Make and n8n. **ConvoAI Enterprise** is custom-priced for several agents, brands or locations. For phone calls, **CallFlow** is an AI voice agent quoted for your setup.",
      },
      {
        type: "image",
        src: "/blog/plans/ai-agent-plans.webp",
        alt: "Serverlys AI agent pricing: ConvoAI Essentials at $0 a month included with hosting, ConvoAI Pro at $49 a month or $468 a year, ConvoAI Enterprise with custom pricing, and CallFlow voice quoted for your setup, each with its feature list",
        w: 1408,
        h: 1760,
        caption: "Serverlys AI agent plans as shown on [serverlys.com/ai-agents](/ai-agents), December 2026. Prices in USD; check the page for current pricing.",
        href: "/ai-agents",
      },
      {
        type: "p",
        text: "Whichever product you use, the steps above still apply: the scope list, the written answers, the handoff and the weekly review are your job, not the software's. If you want an agent on the phone rather than in a chat window, our guide to an [AI receptionist for small business](/blog/ai-receptionist-for-small-business) covers that side.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Launching before writing the answers.** Pointing an agent at a messy website and hoping for the best produces confident, wrong replies.",
          "**Hiding the human option.** Customers who cannot reach a person leave, or come back angrier on the phone.",
          "**Letting it promise things.** Refunds, discounts, delivery dates and custom prices are decisions for people.",
          "**Pretending it is a person.** A human name with no AI disclosure erodes trust when customers figure it out, and can break the rules described above.",
          "**Never reading the transcripts.** The agent does not improve on its own. Weekly review is where the gains come from.",
          "**Measuring volume instead of quality.** A thousand conversations with a high wrong-answer rate is worse than a hundred good ones.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long does it take to build an AI customer service agent?" },
      {
        type: "p",
        text: "With a hosted product and your answers already written, a basic website chat agent can be live in an afternoon. Most of the real time goes into writing and checking the knowledge content and testing with real questions, which typically takes a few days for a small business. A custom API and RAG build with integrations into your own systems is a development project measured in weeks, plus ongoing maintenance.",
      },
      { type: "h3", text: "Do I need to know how to code to build one?" },
      {
        type: "p",
        text: "No. Hosted agents and no-code builders let you set one up by adding content and settings, then pasting a snippet of code on your website or installing a plugin. Coding becomes necessary when you want the agent to read or change data in your own systems, such as looking up orders in a custom database, or when you want full control of how data flows between your systems and the AI provider.",
      },
      { type: "h3", text: "How do I stop an AI agent from making things up?" },
      {
        type: "p",
        text: "Give it complete, current written answers, instruct it to answer only from that content, and make it hand off to a person whenever the answer is not covered. Block risky topics such as refunds, custom prices and legal or medical questions, and review a sample of conversations every week to catch and fix wrong answers. These steps make wrong answers rare, but no setup removes them completely, which is why the handoff and the review matter.",
      },
      { type: "h3", text: "Do I have to tell customers they are chatting with an AI?" },
      {
        type: "p",
        text: "In some places, yes. California's SB 1001 bans using an undisclosed bot to mislead people in California about its artificial identity to encourage a sale, and Article 50 of the EU AI Act requires that people be informed when they interact with an AI system, unless it is obvious. Rules vary elsewhere, so the simple, safe practice is to say clearly in the greeting that the assistant is an AI and that a person can help on request.",
      },
      { type: "h3", text: "Will an AI agent replace my support team?" },
      {
        type: "p",
        text: "For most small businesses it takes over the repetitive questions and the after-hours enquiries, and frees people for the conversations that need judgment: complaints, custom quotes, refunds and anything sensitive. Someone still has to own the content, handle handoffs and review transcripts. The best results come from treating the agent as the first line that hands over cleanly, not as a replacement for people.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Start with the spreadsheet, not the software: export last month's customer questions, sort them into the three buckets and write the answers for the first bucket. Then pick the route that matches who will maintain it. If you want a hosted website chat agent with handoff built in, [see the ConvoAI plans on our AI agents page](/ai-agents); every Serverlys hosting plan already includes ConvoAI Essentials. And when you are ready to connect the agent to the rest of your business, our guide on how to [automate your business with AI](/blog/automate-your-business-with-ai) picks up from there.",
      },
    ],
  },
  {
    slug: "automate-your-business-with-ai",
    title: "How to Automate Your Business With AI",
    seoTitle: "How to Automate Your Business With AI: A Practical Plan",
    description:
      "A practical plan to automate your business with AI: audit repetitive tasks, map automations by department, compare Zapier, Make and n8n, and start small safely.",
    category: "AI",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Most small businesses lose hours every week to the same small jobs: copying an enquiry from an email into a spreadsheet, sending the same confirmation, chasing an unpaid invoice, writing up a summary nobody reads until Friday. None of these jobs is hard. They are just easy to forget, and every forgotten one costs a customer, a payment or an evening.",
      },
      {
        type: "p",
        text: "Automation handles those jobs the same way every time. AI adds the parts that used to need a person reading something: sorting an email by what it is about, pulling the details out of a messy message, drafting a reply. This guide shows how to find the jobs worth automating, what to automate in each part of the business, which tools to use, where AI earns its place and how to start without breaking anything.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Spend a week writing down every repetitive task, then score each one by how often it happens, how long it takes and how much damage a mistake does. Automate the top one or two first, usually enquiry capture, booking confirmations or invoice reminders. Use an automation platform such as Zapier, Make or n8n to connect the apps you already use, and add an AI step only where a person currently has to read or write free text. Keep a human approval step for anything that sends money or speaks for you, protect customer data, and expand only once the first workflow has run cleanly for a few weeks.",
      },
      { type: "h2", id: "what-ai-automation-means", text: "What \"automating with AI\" actually means" },
      {
        type: "p",
        text: "There are two layers, and it helps to keep them apart. **Workflow automation** is the plumbing: when something happens in one app (a form is submitted, a payment arrives, a booking is made), do something in another (add a row, send an email, create a task). It is rule-based and predictable. **AI steps** are the judgment: read this email and decide whether it is a quote request or a complaint, extract the name and address from this message, summarise this call, draft a reply in our tone.",
      },
      {
        type: "p",
        text: "Most of the value in small-business automation still comes from the plumbing. AI makes more tasks automatable, because it can handle messy, unstructured input that rules cannot, but it is also the part that can be wrong. A sound workflow uses rules where rules work and AI where reading or writing is needed, with a check in between.",
      },
      { type: "h2", id: "task-audit", text: "Step 1: Find the tasks worth automating" },
      {
        type: "p",
        text: "Do not start with tools. Start with a one-week log. Every time you or your team do something repetitive, write it down. At the end of the week, fill in a worksheet like the one below for each task.",
      },
      {
        type: "table",
        head: ["Task", "How often", "Minutes each", "Cost of a mistake", "Rules or judgment?", "Score"],
        rows: [
          ["Copy website enquiries into the CRM", "Daily", "5", "High: lost lead", "Rules (plus AI to read free text)", "Automate first"],
          ["Send booking confirmation and reminder", "Daily", "3", "High: no-shows", "Rules", "Automate first"],
          ["Chase unpaid invoices", "Weekly", "20", "Medium: late cash", "Rules", "Automate soon"],
          ["Ask for a review after a job", "Weekly", "10", "Low", "Rules", "Automate soon"],
          ["Write the weekly sales summary", "Weekly", "45", "Low", "AI summary + rules", "Later"],
          ["Answer a complaint", "Occasional", "20", "High", "Judgment", "Keep human (AI can draft)"],
        ],
      },
      {
        type: "p",
        text: "Score each task on three things: frequency, time and the cost of getting it wrong or forgetting it. The best first candidates happen often, follow clear rules and hurt when forgotten. Tasks that need empathy or a decision with consequences, such as complaints and refunds, stay with people, although AI can prepare a draft or a summary for them.",
      },
      {
        type: "callout",
        title: "Write the steps before you automate them",
        text: "If you cannot write a task as a numbered list (\"when X happens, check Y, then do Z, unless W\"), it is not ready to automate. Writing it down usually exposes the exceptions nobody mentioned, and those exceptions are where automations fail.",
      },
      { type: "h2", id: "automation-map", text: "Step 2: Map automations by department" },
      {
        type: "p",
        text: "Here are the workflows small businesses most commonly automate, grouped by area, with where AI fits in each. Use it as a menu, not a to-do list.",
      },
      {
        type: "table",
        head: ["Area", "Workflow", "Where AI helps"],
        rows: [
          ["Leads", "Website form, chat or email enquiry becomes a CRM record and a notification to the right person", "Reads free-text messages, extracts name, need and urgency, tags the type of request"],
          ["Scheduling", "Booking reaches the calendar, customer gets a confirmation and a reminder the day before", "Understands \"next Tuesday after 3\" in a chat and proposes a slot"],
          ["Invoicing", "Invoice sent when a job is marked done; reminders at set intervals until paid", "Rarely needed; rules work. AI can draft a polite, personalised reminder for a person to approve"],
          ["Support", "Common questions answered on the website; everything else routed with a summary", "An AI agent answers from your content and hands off the rest"],
          ["Content", "Blog or social drafts from a brief; repurposing one post into several formats", "Drafting and rewriting, always reviewed by a person before publishing"],
          ["Reporting", "Weekly numbers pulled from your tools into one summary email", "Turns raw numbers into a short plain-language summary"],
          ["Admin", "Files saved to the right folder, new client folders created, receipts forwarded to bookkeeping", "Reads a receipt or document and fills in the fields"],
        ],
      },
      {
        type: "p",
        text: "Leads and scheduling are usually the best place to start, because they are where a forgotten step loses money most directly. Customer support is a close third; if that is your priority, read our guide to [building an AI customer service agent](/blog/build-an-ai-customer-service-agent) before connecting anything. If most of those questions arrive on WhatsApp, [WhatsApp automation](/whatsapp-automation) puts an AI agent on your business number.",
      },
      { type: "h2", id: "tools", text: "Step 3: Pick an automation tool" },
      {
        type: "p",
        text: "Three platforms cover most small-business needs. All three connect hundreds of apps, run workflows on a trigger and can call AI models as a step. The differences are in pricing model, flexibility and who runs the servers. Prices below are as listed on each vendor's pricing page in December 2026; they change often, so check before you commit.",
      },
      {
        type: "table",
        head: ["Tool", "Free option (Dec 2026)", "Paid plans (Dec 2026)", "Best for"],
        rows: [
          ["[Zapier](https://zapier.com/pricing)", "Free plan with 100 tasks a month, two-step Zaps (one trigger, one action)", "Professional from $19.99/month billed annually for 750 tasks; price rises with task volume", "The widest app catalogue and the gentlest learning curve"],
          ["[Make](https://www.make.com/en/pricing)", "Free plan with 1,000 credits a month, 2 active scenarios, 15-minute minimum interval", "Core listed at $12/month for 10,000 credits; Pro and Teams above", "Visual, branching workflows at a lower price per run"],
          ["[n8n](https://n8n.io/pricing/)", "Self-hosted Community Edition, available on GitHub (you pay for your own server)", "n8n Cloud Starter €20/month and Pro €50/month billed annually (2,500 and 10,000 executions)", "Technical teams who want control, self-hosting or complex logic"],
        ],
      },
      {
        type: "p",
        text: "Note that the units differ. Zapier counts tasks (roughly, each action step that runs), Make counts credits, and n8n counts executions (one full run of a workflow, however many steps it has). A ten-step workflow that runs 500 times a month costs very different amounts on each, so estimate your real volume before comparing headline prices.",
      },
      {
        type: "p",
        text: "If you are comfortable on a Linux server, self-hosting n8n gives you unlimited workflows for the cost of the server, with your data staying on infrastructure you control. Our tutorial on how to [self-host n8n on a VPS](/tutorials/self-host-n8n-on-a-vps) walks through the full installation with Docker and automatic HTTPS. The trade-off is that you become responsible for updates, backups and security.",
      },
      { type: "h2", id: "ai-steps", text: "Step 4: Add AI steps where they earn their place" },
      {
        type: "p",
        text: "All three platforms can send text to an AI model and use the reply in the next step. Use that for jobs that need reading or writing, and keep the rest as plain rules.",
      },
      {
        type: "ul",
        items: [
          "**Classify:** \"Is this message a quote request, a booking, a complaint or spam? Answer with one word.\" Then route on that word with a normal rule.",
          "**Extract:** \"Return the name, phone number, service and postcode from this message as JSON.\" Then write those fields to your CRM.",
          "**Summarise:** turn a long email thread, call transcript or week of numbers into five lines for a busy owner.",
          "**Draft:** write a first version of a reply, a follow-up or a social post, and send it to a person for approval rather than straight to the customer.",
        ],
      },
      {
        type: "p",
        text: "Three habits keep AI steps reliable. Ask for short, structured output (a single label, or JSON with named fields) so the next step can check it. Add a fallback when the output is missing or unexpected, such as sending the item to a person. And keep a person in the loop for anything that speaks for your business or moves money until you have watched the workflow get it right for a few weeks.",
      },
      { type: "h2", id: "data-privacy", text: "Step 5: Protect your customers' data" },
      {
        type: "p",
        text: "Every automation moves data between services, and every AI step sends text to a model provider. Before you switch anything on, answer these questions for each workflow.",
      },
      {
        type: "ul",
        items: [
          "**What data passes through?** Names and emails are common; card numbers, health details or ID documents should not go through general-purpose workflows or AI prompts at all.",
          "**Where does it go?** Check each tool's data processing terms, where data is stored and whether your data can be used to train models. Many business plans let you opt out; confirm it.",
          "**Who can see it?** Limit who can open workflows and their run history, because run logs often contain the customer data that passed through.",
          "**How are passwords stored?** Use the platform's credential store, never paste API keys into a workflow step, and give each connection the least access it needs.",
          "**Is your privacy policy accurate?** If customer messages are processed by an AI provider or automation tool, say so. Our [GDPR website compliance](/blog/gdpr-website-compliance) guide covers the basics for European visitors.",
        ],
      },
      { type: "h2", id: "start-small", text: "Step 6: Start small and expand" },
      {
        type: "p",
        text: "A plan that works for most small businesses:",
      },
      {
        type: "ol",
        items: [
          "**Week 1:** log every repetitive task and score them with the worksheet above.",
          "**Week 2:** write the top task as numbered steps, including the exceptions, and build it in a test version that sends everything to you instead of customers.",
          "**Weeks 3 to 4:** run it live with a person checking every output. Fix what goes wrong; most problems will be exceptions you did not write down.",
          "**Week 5 onward:** remove the manual check for the parts that have been reliable, keep it for anything that sends money or speaks for you, and pick the next task.",
          "**Every month:** look at the run history for failures, check that connections and passwords have not expired, and retire workflows nobody needs.",
        ],
      },
      {
        type: "p",
        text: "Automations remove human error, not every possible failure. An app's API can go down and a password can expire. Make sure failures send an alert to a person rather than disappearing quietly, and that you know where to look when something does not happen as expected.",
      },
      { type: "h2", id: "done-for-you", text: "If you would rather not build it yourself (our service)" },
      {
        type: "p",
        text: "Full disclosure: Serverlys sells this as a service, so weigh this section accordingly. Our [business automation](/automations) team maps the task with you on a free mapping call, builds the workflows on n8n on infrastructure we manage, and watches them: every run is recorded, failures retry automatically, and anything that keeps failing raises an alert to a person. You own the workflows and can open, change or export them, and pricing is a custom quote after the call, never per task or per run. The options range from one workflow to a connected set covering enquiry, booking and follow-up, to ongoing automation as the business changes.",
      },
      {
        type: "image",
        src: "/blog/plans/automation-plans.webp",
        alt: "Serverlys automation options: One workflow, Workflow set and Ongoing automation, each a custom quote after a free mapping call, with no per-task or per-run billing, plus included run history, automatic retries, alerts and workflows you can open and edit",
        w: 1408,
        h: 1243,
        caption: "Serverlys automation options as shown on [serverlys.com/automations](/automations), December 2026. Every option is quoted after a free mapping call; check the page for details.",
        href: "/automations",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Automating a broken process.** If the manual process is unclear, the automation will be unclear too, just faster.",
          "**Starting with the most complex workflow.** Begin with something small and frequent, prove it works, then build on it.",
          "**Letting AI send messages unreviewed from day one.** Draft first, approve, and only relax the check once you trust it.",
          "**Ignoring failures.** A workflow that silently stops is worse than no workflow, because everyone assumes it is running.",
          "**Comparing tools on headline price.** Tasks, credits and executions are different units; model your real volume.",
          "**Forgetting about data.** Customer data in run logs and AI prompts is still customer data, with the same obligations.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What business tasks can AI automate?" },
      {
        type: "p",
        text: "The most common are capturing and routing enquiries, sending booking confirmations and reminders, chasing unpaid invoices, asking for reviews, answering common customer questions, summarising emails or calls, drafting replies and content, and compiling weekly reports. AI is most useful in the steps that involve reading or writing free text, while the moving of data between apps is handled by ordinary rule-based automation.",
      },
      { type: "h3", text: "Which is better for a small business: Zapier, Make or n8n?" },
      {
        type: "p",
        text: "Zapier is usually the easiest to start with and has the largest app catalogue. Make is visual and tends to cost less per run for branching workflows. n8n suits technical teams and can be self-hosted, so you pay for a server rather than per run. As of December 2026 all three have a free way to start: Zapier and Make offer free plans, and n8n's Community Edition can be self-hosted. Try your first workflow on the free option of the one that fits your team's skills.",
      },
      { type: "h3", text: "How much does it cost to automate a small business?" },
      {
        type: "p",
        text: "A first workflow can often run on a free plan. As volume grows, paid plans on the main platforms start from roughly $12 to $20 a month in December 2026, rising with how many tasks, credits or executions you use, plus the cost of any AI model calls. Self-hosting n8n swaps per-run pricing for the cost of a server and your own time, and a done-for-you service is usually quoted per project or as an ongoing arrangement.",
      },
      { type: "h3", text: "Is it safe to send customer data through AI tools?" },
      {
        type: "p",
        text: "It can be, if you choose tools with clear data processing terms, check whether your data can be used for model training and opt out where possible, keep sensitive data such as card numbers and health information out of workflows and prompts, restrict who can see run logs and tell customers in your privacy policy. Treat every service in the chain as a place your customers' data lives.",
      },
      { type: "h3", text: "Do I need a developer to automate my business?" },
      {
        type: "p",
        text: "Not for most first workflows. Zapier and Make are designed for non-developers, and many common automations take an hour or two to set up. A developer or an automation service becomes useful for complex logic, custom integrations with your own systems, self-hosting, or when nobody on the team has time to build and maintain workflows. For integrations with your own systems, our [custom development](/custom-development) service starts with a free scoping call and a written quote.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Start the task log today and pick one workflow by the end of the week. If customer questions are eating most of your time, set up an AI agent first with our [AI customer service agent guide](/blog/build-an-ai-customer-service-agent); if you want the whole thing mapped, built and monitored for you, [book a free mapping call on our automations page](/automations).",
      },
    ],
  },
];
