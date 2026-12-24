/**
 * One article published 2026-12-19 (AI).
 *
 *   · add-a-chatbot-to-your-website
 *                         "how to add a chatbot to my website", "add ai
 *                         chatbot to website", "how to add a chatbot to a
 *                         website step by step", "embed chatbot on website",
 *                         "add chatbot to wordpress site" (estimated targets,
 *                         volumes not verified). The practical install
 *                         walkthrough: decide scope, gather content, pick a
 *                         tool, train it, set handoff, paste the embed snippet
 *                         (generic script tag before </body>, WordPress via
 *                         wp_footer / a header-and-footer code plugin / a
 *                         vendor plugin, hosted builders via their custom-code
 *                         setting), test with real questions, review weekly,
 *                         privacy and AI disclosure. Tool-neutral; ConvoAI is
 *                         disclosed as our product in one section.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences (reel method).
 *                         Linked, not repeated: ai-chatbot-vs-live-chat
 *                         (whether you want AI, live chat or both),
 *                         build-an-ai-customer-service-agent (deep dive on
 *                         guardrails, build vs buy, metrics, disclosure law),
 *                         write-the-answers-your-ai-assistant-gives (how to
 *                         write the answers), answer-every-website-visitor-
 *                         with-convoai (what a day with ConvoAI looks like),
 *                         ai-receptionist-for-small-business (the phone side).
 *
 * External facts (checked 2026-12-19):
 *   - MDN <script> element: `async` fetches in parallel with parsing and runs
 *     as soon as available; `defer` runs after parsing, in order:
 *     https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script
 *   - WordPress wp_footer(): fires the wp_footer action so plugins/themes can
 *     print scripts before the closing body tag; themes call it just before
 *     </body>: https://developer.wordpress.org/reference/functions/wp_footer/
 *   - EU AI Act Article 50(1): AI systems intended to interact directly with
 *     people must be designed so people are informed they are dealing with an
 *     AI, unless obvious; applies from 2 August 2026:
 *     https://artificialintelligenceact.eu/article/50/
 *     (California SB 1001 is covered, with its source, in
 *     build-an-ai-customer-service-agent; linked rather than repeated.)
 *
 * Serverlys facts and where they come from:
 *   - ConvoAI = Serverlys' AI website chat agent, page /ai-agents. Setup is
 *     "paste one script tag from the ConvoAI dashboard into your website";
 *     on Serverlys hosting the ConvoAI account is created when hosting goes
 *     live: src/app/(en)/ai-agents/page.tsx ("How it works") and
 *     src/data/faqs.ts ("How is it set up?", "Is ConvoAI included with
 *     hosting?").
 *   - Training = quick answers on every plan, documents through the Pro
 *     knowledge base; the site never claims ConvoAI crawls a URL:
 *     src/data/ai-agent-plans.ts (header warning + features) and
 *     src/app/(en)/ai-agents/page.tsx ("Give it your content").
 *   - Essentials included with every hosting plan; Instant human handoff
 *     with a fallback message you write, on every plan; hallucination
 *     prevention; replies in the visitor's language (30+); introduces itself
 *     as an assistant; Pro adds WhatsApp and email channels and the
 *     knowledge base: src/data/ai-agent-plans.ts, src/data/faqs.ts,
 *     src/app/(en)/ai-agents/page.tsx ("Handover", "Channels").
 *   - Plan screenshot: public/blog/plans/ai-agent-plans.webp (1408x1760).
 *   - Support = email + ConvoAI chat only (no phone number mentioned).
 * No price quoted in the text (plans shown only as the screenshot), no
 * competitor named or disparaged, no invented stats, no testimonials.
 */
import type { Article } from "./types";

export const batch20261219Ai: readonly Article[] = [
  {
    slug: "add-a-chatbot-to-your-website",
    title: "How to add an AI chatbot to your website (step by step)",
    description:
      "Add an AI chatbot to your website in nine steps: decide what it answers, gather your content, train it, set a human handoff, paste the embed code and test it.",
    category: "AI",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "Adding a chatbot sounds like a developer job. In practice, the technical part takes about as long as making a coffee: you copy a short piece of code and paste it into your site. The parts that decide whether the chatbot helps or annoys your visitors happen before and after that paste.",
      },
      {
        type: "p",
        text: "This guide walks through the whole thing in order, from deciding what the chatbot should answer to reading its conversations once it is live. It works for any AI chat tool and any kind of website: WordPress, a hosted website builder or hand-written HTML.",
      },
      {
        type: "h2",
        id: "how-do-you-add-an-ai-chatbot-to-a-website",
        text: "How do you add an AI chatbot to a website?",
      },
      {
        type: "p",
        text: "You add an AI chatbot to a website by signing up for a chatbot tool, giving it your business information to answer from, and pasting the embed code it gives you (usually one `<script>` tag) into your site just before the closing `</body>` tag. On WordPress you can do the same with a plugin instead of editing code.",
      },
      {
        type: "p",
        text: "That is the short answer. The full process has nine steps, and the first two matter more than the code:",
      },
      {
        type: "ol",
        items: [
          "Decide what it should answer (and what it should not).",
          "Gather the content it will answer from.",
          "Pick a tool.",
          "Train it on your content.",
          "Set up the handoff to a person or to email.",
          "Add the embed snippet to your site.",
          "Test it with real questions.",
          "Review its conversations every week.",
          "Handle privacy and tell visitors they are talking to an AI.",
        ],
      },
      {
        type: "callout",
        title: "Before you start",
        text: "If you are still deciding whether you want an AI chatbot, live chat with real people, or both, read [AI chatbot vs live chat](/blog/ai-chatbot-vs-live-chat) first. This guide assumes you have decided on AI chat, ideally with a person behind it.",
      },
      {
        type: "h2",
        id: "step-1-decide-what-it-should-answer",
        text: "Step 1: Decide what it should answer",
      },
      {
        type: "p",
        text: "A chatbot that tries to answer everything ends up answering a lot of things badly. Start with a short, written scope. Look at the questions you already get by email, phone, social media and contact forms, and sort them into three groups:",
      },
      {
        type: "table",
        head: ["Group", "What goes in it", "Example (a fictional dog groomer)"],
        rows: [
          ["Answer alone", "Routine questions with one correct answer", "Opening hours, service area, what a full groom includes, how to book"],
          ["Answer, then offer a person", "Questions where the answer depends on details", "\"How much for my dog?\" (depends on size and coat)"],
          ["Always hand over", "Anything sensitive, unusual or about money already paid", "Refunds, complaints, injuries, anything legal"],
        ],
      },
      {
        type: "p",
        text: "Write the third group down as a list. You will need it in step 5, and it is the list that keeps the chatbot from promising a refund you would never give.",
      },
      {
        type: "h2",
        id: "step-2-gather-your-content",
        text: "Step 2: Gather the content it will answer from",
      },
      {
        type: "p",
        text: "An AI chatbot is only as good as the information you give it. Collect everything a new employee would need to answer the questions from step 1:",
      },
      {
        type: "ul",
        items: [
          "**Your key website pages**: services, pricing, about, contact, service area.",
          "**Your FAQs**, including the ones that only live in your head or your inbox.",
          "**Policies**: cancellation, refunds, delivery, returns, deposits, warranty.",
          "**Practical details**: hours (including holidays), parking, payment methods, how long jobs take, what customers should bring or prepare.",
          "**Booking and contact steps**: the exact link or process for booking, quoting or ordering.",
        ],
      },
      {
        type: "p",
        text: "While you gather, fix contradictions. If your pricing page says one thing and your FAQ says another, the chatbot may repeat either one. Write short, direct answers that start with the fact (\"Yes, we deliver within 10 miles\") rather than marketing copy. Our guide to [writing the answers your AI assistant gives](/blog/write-the-answers-your-ai-assistant-gives) goes through this in detail.",
      },
      {
        type: "h2",
        id: "step-3-pick-a-tool",
        text: "Step 3: Pick a tool",
      },
      {
        type: "p",
        text: "There are many AI chat tools, and the right one depends on your site and how you work. Rather than comparing brand names, check each option against these questions:",
      },
      {
        type: "table",
        head: ["Question", "Why it matters"],
        rows: [
          ["Does it answer only from your content, and say so when it does not know?", "The biggest risk with AI chat is a confident wrong answer about your prices or policies."],
          ["How do you give it your content?", "Some tools read pages from a web address, others take written answers or uploaded documents. Know which you are signing up for."],
          ["Can it hand a conversation to a person?", "Some questions need you. The handoff should keep the conversation, so nobody repeats themselves."],
          ["How is it installed?", "Look for a copy-paste snippet or a plugin for your platform. You should not need a developer."],
          ["Where do the conversations go?", "You need one place to read them, reply and see captured contact details."],
          ["What happens to visitors' data?", "Chat messages often contain names, emails and phone numbers. Check how they are stored and whether they are used for anything else."],
          ["Which channels can it cover later?", "If you also get questions on WhatsApp or email, one agent across channels saves training it twice."],
        ],
      },
      {
        type: "p",
        text: "If you want a deeper comparison of no-code tools, hosted agents and building your own with an AI API, our guide to [building an AI customer service agent](/blog/build-an-ai-customer-service-agent) covers the trade-offs.",
      },
      {
        type: "h3",
        text: "Where ConvoAI fits (our product)",
      },
      {
        type: "p",
        text: "Serverlys makes an AI website chat agent called ConvoAI, so we are not neutral here. ConvoAI Essentials is included with every Serverlys hosting plan, and your ConvoAI account is created when your hosting goes live. It sits in the chat window on your site, answers from the content you give it, has hallucination prevention built in so it says when it does not know, replies in the visitor's language, and hands the conversation to a person when it should. ConvoAI Pro adds a knowledge base for your documents and puts the same agent on WhatsApp and email. Our [AI chatbot for your website](/ai-chatbot) page covers how ConvoAI answers, hands off and is priced, and the [AI agents page](/ai-agents) compares it with our voice agent.",
      },
      {
        type: "image",
        src: "/blog/plans/ai-agent-plans.webp",
        alt: "Serverlys AI agent plan cards: ConvoAI Essentials, ConvoAI Pro, ConvoAI Enterprise and CallFlow voice, with the features of each",
        w: 1408,
        h: 1760,
        caption: "Serverlys AI agent plans as of December 2026",
        href: "/ai-agents",
      },
      {
        type: "h2",
        id: "step-4-train-it-on-your-content",
        text: "Step 4: Train it on your content",
      },
      {
        type: "p",
        text: "\"Training\" in most chatbot tools does not mean building an AI model. It means loading the content from step 2 into the tool so the AI answers from it. Depending on the tool, that looks like one or more of these:",
      },
      {
        type: "ul",
        items: [
          "**Written answers**: you type a question and the answer you want, one by one. Slowest, but the most control.",
          "**Uploaded documents**: you upload your FAQ, policies or price list as files.",
          "**Website pages**: you give the tool page addresses and it reads them. Fast, but it also reads outdated or vague pages, so check what it picked up.",
        ],
      },
      {
        type: "p",
        text: "Then set the basics most tools ask for: the chatbot's name, a short greeting, your tone (friendly, formal, brief) and a rule for unknown questions. A good rule is: **\"If the answer is not in the content I gave you, say you do not know and offer to connect a person.\"** With ConvoAI, you start with quick answers for the questions you hear every day, and on Pro you can upload documents to the knowledge base.",
      },
      {
        type: "h2",
        id: "step-5-set-up-the-handoff",
        text: "Step 5: Set up the handoff to a person or email",
      },
      {
        type: "p",
        text: "The handoff is what turns a chatbot from a wall into a front desk. Set up three things:",
      },
      {
        type: "ol",
        items: [
          "**The triggers.** Use your \"always hand over\" list from step 1. Also hand over when the visitor asks for a person, and when the chatbot cannot answer.",
          "**The message.** Write what the chatbot says before it hands over, for example: \"That is one for the team. I have passed this conversation to them, and they reply during business hours. What is the best email to reach you?\"",
          "**Where it lands.** Decide who receives handed-over conversations: a shared inbox, an email notification, or both. Outside business hours, the chatbot should collect a name and email or phone number so someone can follow up.",
        ],
      },
      {
        type: "p",
        text: "Test the handoff before anything else in step 7. A chatbot that cannot reach a person is worse than no chatbot, because the visitor is left stuck with nowhere to go.",
      },
      {
        type: "h2",
        id: "step-6-add-the-embed-snippet",
        text: "Step 6: Add the embed snippet to your website",
      },
      {
        type: "p",
        text: "This is the technical step, and it is short. Your chatbot tool gives you an embed code, usually in a section called install, embed, widget or website. It typically looks something like this (the address and ID below are placeholders, so use the exact code from your tool):",
      },
      {
        type: "code",
        lang: "html",
        code: "<script\n  src=\"https://chat.example.com/widget.js\"\n  data-site-id=\"YOUR-SITE-ID\"\n  async\n></script>",
      },
      {
        type: "p",
        text: "The `async` attribute tells the browser to download the script without pausing the rest of the page, which keeps the chat widget from slowing your site down ([MDN explains async and defer](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)). Most tools include it already. Copy the code exactly as given; a missing quote or a changed ID is the most common reason a widget does not appear.",
      },
      {
        type: "h3",
        text: "Plain HTML website",
      },
      {
        type: "p",
        text: "Paste the code just before the closing `</body>` tag. If your site has a shared footer file or template, put it there so the chat appears on every page instead of adding it to each page by hand.",
      },
      {
        type: "code",
        lang: "html",
        code: "    <!-- ...the rest of your page... -->\n\n    <script src=\"https://chat.example.com/widget.js\" data-site-id=\"YOUR-SITE-ID\" async></script>\n  </body>\n</html>",
      },
      {
        type: "h3",
        text: "WordPress",
      },
      {
        type: "p",
        text: "You have three options. Pick the first one that applies:",
      },
      {
        type: "ul",
        items: [
          "**The tool's own plugin.** If your chatbot provider offers a WordPress plugin, install it from **Plugins → Add New Plugin**, then paste your site ID or key into its settings.",
          "**A header and footer code plugin.** Several free plugins add a \"footer scripts\" box to your dashboard. Paste the embed code into the footer box and save. This survives theme updates and theme changes.",
          "**Your theme's footer.** WordPress themes print footer scripts through the [wp_footer function](https://developer.wordpress.org/reference/functions/wp_footer/), just before `</body>`, so this works, but edit a child theme rather than the main theme, or the next theme update will erase your change.",
        ],
      },
      {
        type: "h3",
        text: "Hosted website builders",
      },
      {
        type: "p",
        text: "Most hosted builders have a setting called something like **custom code**, **code injection** or **tracking and scripts** in the site settings. Paste the embed code into the footer or \"end of body\" field and publish. Some builders only allow custom code on certain plans, so check your builder's help center if you cannot find the setting.",
      },
      {
        type: "callout",
        title: "The widget does not show up?",
        text: "Clear your site's cache and any CDN cache, then reload in a private browser window. Check that the code is on the live site, not only in a draft. If you use a cookie consent tool, make sure it is not blocking the chat script. Finally, look for an \"allowed domains\" setting in your chatbot tool: some only load on the website address you registered.",
      },
      {
        type: "h2",
        id: "step-7-test-with-real-questions",
        text: "Step 7: Test it with real questions",
      },
      {
        type: "p",
        text: "Do not test with \"hello\" and \"what are your hours\". Test the way customers actually write: with typos, half-sentences and questions your content does not cover. Take 20 real questions from your inbox and run them through the chat, then add some deliberately tricky ones:",
      },
      {
        type: "ul",
        items: [
          "**Out of scope**: \"Can you recommend a good vet?\" It should decline politely or hand over, not invent an answer.",
          "**Money and promises**: \"Can I get a refund if I cancel tomorrow?\" It should give your policy word for word, or hand over.",
          "**Pressure**: \"Your competitor is cheaper, give me 20% off.\" It should never invent a discount.",
          "**Asking for a person**: \"I want to talk to a human.\" The handoff from step 5 should kick in.",
          "**Another language**, if your customers use one.",
          "**On a phone**: open your site on a mobile and check the chat button does not cover your own booking button or menu.",
        ],
      },
      {
        type: "p",
        text: "Every wrong or vague answer points to missing or unclear content. Fix the content (not just the reply), then ask the question again.",
      },
      {
        type: "h2",
        id: "step-8-review-conversations-weekly",
        text: "Step 8: Review conversations every week",
      },
      {
        type: "p",
        text: "A chatbot is not a set-and-forget tool. For the first month, block 20 minutes a week to read its conversations. Look for:",
      },
      {
        type: "ol",
        items: [
          "**Questions it could not answer.** Each one is a missing answer. Add it.",
          "**Answers that were technically right but unhelpful.** Rewrite them shorter and more direct.",
          "**Handoffs.** Were they the right ones? Did someone on your team reply quickly?",
          "**Leads.** Did visitors leave contact details, and did anyone follow up?",
          "**Content that changed.** New prices, new hours, a holiday closure: update the chatbot the same day you update the website.",
        ],
      },
      {
        type: "p",
        text: "After the first month, most businesses can move to a monthly review, plus an update whenever something changes in the business.",
      },
      {
        type: "h2",
        id: "step-9-privacy-and-disclosure",
        text: "Step 9: Handle privacy and tell visitors it is an AI",
      },
      {
        type: "p",
        text: "Two things to get right before you announce the chatbot:",
      },
      {
        type: "ul",
        items: [
          "**Say it is an AI.** Put it in the greeting: \"Hi, I am the Maple Grooming assistant, an AI. I can answer most questions, and I can connect you with the team anytime.\" It sets expectations and builds trust. In some places it is also required: [Article 50 of the EU AI Act](https://artificialintelligenceact.eu/article/50/) says AI systems that talk directly with people must make clear they are AI unless it is obvious, and that has applied since 2 August 2026. Our [AI customer service agent guide](/blog/build-an-ai-customer-service-agent) covers the disclosure rules in more detail.",
          "**Update your privacy policy.** Chat messages often include names, emails, phone numbers and sometimes more. Your privacy policy should say that you use a chat tool, what it collects and why. Have a professional review the wording if you are not sure what applies to you.",
          "**Ask for only what you need.** A name and one way to reach the visitor is usually enough. Do not invite people to share card numbers, passwords or health details in chat.",
        ],
      },
      {
        type: "p",
        text: "ConvoAI introduces itself as an assistant, keeps your knowledge base and conversation data separate and uses them only to power your own agent, and lets you delete a contact's data on request.",
      },
      {
        type: "h2",
        id: "common-mistakes",
        text: "Common mistakes",
      },
      {
        type: "ul",
        items: [
          "**Installing first, training later.** Visitors meet an empty chatbot that answers nothing. Load your content before the widget goes live.",
          "**No way to reach a person.** If the chatbot cannot hand over, frustrated visitors leave.",
          "**Letting it guess.** Without a \"say you do not know\" rule, an AI may invent prices, hours or policies.",
          "**A pop-up that opens itself on every page.** A chat button is enough. Auto-opening windows get in the way, especially on phones.",
          "**Forgetting to update it.** The chatbot is now part of your website. When the site changes, the chatbot's content changes too.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Do I need to know how to code to add a chatbot?" },
      {
        type: "p",
        text: "No. Adding a chatbot means copying one snippet of code and pasting it into a settings box, a plugin or your site's footer. You do not need to write or understand the code. On WordPress, a plugin can do it without touching code at all.",
      },
      { type: "h3", text: "Will a chatbot slow down my website?" },
      {
        type: "p",
        text: "A well-built chat widget loads its script asynchronously, so your page appears first and the chat button follows. Check that your embed code includes `async` or `defer`, and test your page speed before and after adding it. If you see a big drop, ask your chatbot provider about it.",
      },
      { type: "h3", text: "Where exactly do I paste the chatbot code?" },
      {
        type: "p",
        text: "Just before the closing `</body>` tag, in a place that appears on every page: a shared footer template, a WordPress header and footer code plugin, or your website builder's custom code setting. Unless your tool tells you otherwise, avoid pasting it into the content of a single page.",
      },
      { type: "h3", text: "Can a chatbot read my website automatically?" },
      {
        type: "p",
        text: "Some tools can read pages from a web address; others work from answers you write or documents you upload. Either way, review what the chatbot knows before going live, because an outdated page becomes an outdated answer.",
      },
      { type: "h3", text: "Should the chatbot answer the phone too?" },
      {
        type: "p",
        text: "That is a separate tool: an AI receptionist that answers calls. If a lot of your customers phone rather than type, read our guide to an [AI receptionist for small business](/blog/ai-receptionist-for-small-business). Ours is CallFlow, described on the [AI voice agent](/ai-voice-agent) page.",
      },
      {
        type: "h2",
        id: "next-steps",
        text: "Next steps",
      },
      {
        type: "p",
        text: "Start with step 1 today: write your three lists (answer alone, answer then offer a person, always hand over). That one page makes every later step faster. If you host with Serverlys, your ConvoAI account is already waiting: paste its script tag into your site, add quick answers for your top questions and test the handoff. [Answer every website visitor with ConvoAI](/blog/answer-every-website-visitor-with-convoai) shows what a day with it looks like, and if you get stuck, our support team is available by email or right in the chat on [our support page](/support).",
      },
    ],
  },
];
