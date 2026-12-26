/**
 * One article published 2026-12-26 (AI).
 *
 *   · ai-policy-for-small-business
 *                         "AI policy for small business", "AI policy
 *                         template", "AI acceptable use policy small
 *                         business", "ChatGPT policy for employees"
 *                         (estimated targets, volumes not verified). Answers
 *                         what the policy is and what goes in it in the first
 *                         two paragraphs, then the reasons, the six sections,
 *                         a complete copy-ready template, a filled-in tool
 *                         table and a rollout plan. A starting point, not
 *                         legal advice, and it says so twice.
 *
 * Linked, not repeated:
 *   - chatgpt-prompts-for-small-business (prompts), ai-tools-small-business
 *     (which tools, prices, privacy checks before buying),
 *     use-ai-to-write-website-content (publishing AI copy),
 *     write-the-answers-your-ai-assistant-gives (customer-facing assistant),
 *     password-manager-for-small-business, two-factor-authentication,
 *     who-has-access-to-your-website, how-to-spot-phishing-emails.
 *
 * External facts (checked 2026-12-26):
 *   - SBA, "AI for small business" (page now headed "SI for small
 *     businesses"): sba.gov/business-guide/manage-your-business/ai-small-business
 *     — "Try not to feed any sensitive data or proprietary information",
 *     "have another person review", "Consider drafting a public statement that
 *     discloses how your small business uses SI". The same page says no
 *     federal or state law requires disclosure; NOT repeated, because
 *     California's bot law (below) is narrower but real.
 *   - Federal wording: agencies now write "Super Intelligence (SI)" for AI
 *     under an executive order of 2026-09-29: csrc.nist.gov/si-note.
 *   - NIST: AI RMF 1.0 (2023) is voluntary; draft SI RMF 2.0 released
 *     2026-12-09, comments until 2027-02-08; Govern/Map/Measure/Manage:
 *     nist.gov/itl/ai-risk-management-framework.
 *   - FTC 2024-09 release: "there is no AI exemption from the laws on the
 *     books" (then-Chair Khan): ftc.gov/news-events/news/press-releases/
 *     2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes.
 *   - FTC "Protecting Personal Information": access only to what each job
 *     needs: ftc.gov/business-guidance/resources/
 *     protecting-personal-information-guide-business.
 *   - OpenAI data use: help.openai.com/en/articles/5722486 — individual plans
 *     may be used for training with an opt-out; Business/Enterprise/API not by
 *     default; feedback caveat.
 *   - Anthropic: privacy.claude.com/en/articles/10023580 — consumer plans,
 *     user choice, plus safety-review and feedback cases.
 *   - Google Workspace privacy hub: support.google.com/a/answer/15706919 —
 *     customer data not used to train without permission.
 *   - California Bus. & Prof. Code 17941 (bot disclosure), read at
 *     california.public.law; the official leginfo site blocked automated
 *     access, so the wording was not compared against it.
 *
 * Serverlys facts: ConvoAI is our AI website chat agent (/ai-agents). No
 * prices, no plans quoted. The example business is fictional.
 */
import type { Article } from "./types";

export const batch20261226Ai: readonly Article[] = [
  {
    slug: "ai-policy-for-small-business",
    title: "AI policy for small business: what to include, plus a one-page template",
    seoTitle: "AI policy for small business: free one-page template",
    description:
      "What a small business AI policy should cover, from approved tools to data you must never paste, with a complete one-page template to copy and adapt.",
    category: "AI",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "An AI policy for a small business is a one-page set of rules that tells your team which AI tools they may use, what information must never go into them, who checks the output, when customers are told, and who to ask. It does not need legal language. If someone can read it in three minutes and know what to do, it works.",
      },
      {
        type: "p",
        text: "Below you will find the six sections to include, the reasoning behind each, and a complete template you can copy, fill in and share today. Treat it as a starting point, not legal advice: if you handle health, financial, children's or employment data, or have clients with strict contracts, have a lawyer read your version.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Name the approved tools and accounts. List the data nobody may paste. Require a person to check anything that reaches a customer or affects money, safety or someone's job. Be honest with customers when they are talking to AI. Put one named person in charge, and review the page every six months.",
      },
      { type: "h2", id: "why-a-small-team-needs-one", text: "Why a five-person company needs an AI policy" },
      {
        type: "p",
        text: "In a small team, nobody announces that they have started using AI. Someone pastes a customer complaint into a free chatbot to soften the reply. Someone else lets a note-taker join a client call. Each choice is reasonable alone, but nobody has decided whether it is acceptable.",
      },
      {
        type: "ul",
        items: [
          "**Personal accounts have different data terms.** The same product can treat your information differently depending on whether the account is a personal or a business one.",
          "**You remain responsible for the result.** When the US Federal Trade Commission announced a set of AI cases in 2024, its chair at the time said there is [\"no AI exemption from the laws on the books\"](https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes). A false claim in your ad is your false claim, whoever drafted it.",
          "**Clients may ask.** A client's contract or questionnaire can ask how you use AI.",
          "**It gives permission too.** Without rules, careful people avoid useful tools and careless people use them anyway. Clear limits help both.",
        ],
      },
      {
        type: "p",
        text: "The US Small Business Administration gives similar advice in its [AI guidance for small businesses](https://www.sba.gov/business-guide/manage-your-business/ai-small-business): start small, keep sensitive or proprietary information out, have a person review the output, and consider a public statement about how you use it.",
      },
      {
        type: "callout",
        title: "Why government pages now say \"SI\"",
        text: "Many US federal websites have replaced \"artificial intelligence (AI)\" with \"super intelligence (SI)\" following an executive order of September 29, 2026, as this [NIST note](https://csrc.nist.gov/si-note) explains. When you read the SBA or NIST pages linked here, SI means what most people call AI.",
      },
      { type: "h2", id: "what-to-include", text: "What to include: the six sections" },
      { type: "h3", text: "1. Approved tools" },
      {
        type: "p",
        text: "List tools by name, along with the plan and what each may be used for. \"Use AI responsibly\" is not a rule; \"use the company ChatGPT Business workspace for drafting\" is. Remember AI features inside software you already use, such as email, accounting and meeting apps, plus browser extensions. Then say how someone requests a new tool. If you have not chosen yet, our guide to [AI tools for small businesses](/blog/ai-tools-small-business) compares them by job.",
      },
      { type: "h3", text: "2. Data that must never be pasted in" },
      {
        type: "p",
        text: "This is the section that prevents the most harm, so be specific. Passwords, card and bank numbers, government IDs, health details, employee records and anything under a confidentiality agreement belong on the list for almost every business. Include screenshots, file uploads and call recordings, because people think of \"pasting\" as text only. Offer a safe alternative: replace names with \"Customer A\" and remove account numbers first.",
      },
      { type: "h3", text: "3. Human review" },
      {
        type: "p",
        text: "AI can state wrong things confidently, so decide where a person must check. A useful dividing line is consequence: brainstorming needs no sign-off, but anything a customer will read, anything with a price, date, legal or safety claim, and any decision about a person does.",
      },
      { type: "h3", text: "4. Telling customers" },
      {
        type: "p",
        text: "You do not need a label on every email AI helped to tidy. Do be open when someone is talking to a bot, when a realistic image or voice is synthetic, or when a call is being transcribed by a tool. Rules vary by place: California, for example, [prohibits using a bot to mislead a person about its artificial identity](https://california.public.law/codes/business_and_professions_code_section_17941) in order to sell something, and protects those who clearly disclose it. Recording and transcription have their own consent rules, so check what applies where you and your customers are.",
      },
      { type: "h3", text: "5. Accounts and access" },
      {
        type: "p",
        text: "Work belongs in accounts the company controls, opened with work email addresses, protected by [two-factor authentication](/blog/two-factor-authentication) and stored in a [password manager](/blog/password-manager-for-small-business). Be especially careful when connecting an AI tool to a mailbox, a shared drive or a customer database. The FTC's [guide to protecting personal information](https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business) puts it well: each employee should have access only to what their particular job needs. Apply the same test to software. When someone leaves, close their AI accounts along with [everything else they could reach](/blog/who-has-access-to-your-website).",
      },
      { type: "h3", text: "6. An owner, and what happens when things go wrong" },
      {
        type: "p",
        text: "Name one person, not \"management\". They approve tools, answer questions, receive reports of mistakes and keep the page current. Ask people to report slips immediately and make it safe to do so. A leak you hear about in ten minutes is far easier to handle than one you discover months later.",
      },
      { type: "h2", id: "check-vendor-data-terms", text: "Check the vendor's data terms before you approve a tool" },
      {
        type: "p",
        text: "Read the vendor's own page about data use, for the exact plan you will buy. Here is what three major providers said when we checked on December 26, 2026:",
      },
      {
        type: "table",
        head: ["Provider", "Personal plans", "Business products"],
        rows: [
          ["[OpenAI (ChatGPT)](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance)", "Free, Plus and Pro content may be used for training; you can opt out in the data controls", "ChatGPT Business, Enterprise and the API are not used to improve models by default"],
          ["[Anthropic (Claude)](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)", "Chats may be used for training if you allow it, with exceptions such as safety reviews and feedback", "Covered by separate commercial terms; read those for your plan"],
          ["[Google (Gemini in Workspace)](https://support.google.com/a/answer/15706919)", "Not covered by the Workspace page; check the personal product's own terms", "Workspace customer data is not used to train models without the customer's permission"],
        ],
      },
      {
        type: "p",
        text: "Two details are easy to miss. Pressing thumbs up or down can share the whole conversation with the vendor, even where training is otherwise off. And \"not used for training\" does not mean \"not stored\", so check retention as well. Terms change, so recheck them at each review.",
      },
      { type: "h2", id: "ai-policy-template", text: "One-page AI policy template" },
      {
        type: "p",
        text: "Copy this into a document, replace everything in square brackets, and delete lines that do not fit.",
      },
      {
        type: "code",
        lang: "AI policy template",
        code: `[COMPANY NAME] AI USE POLICY
Effective: [date]    Next review: [date, within 6 months]
Policy owner: [name, email]
Applies to: everyone who works for us, including contractors.

1. PURPOSE
We use AI to save time on routine work. People stay responsible
for everything we send, publish or decide.

2. APPROVED TOOLS
Use only these tools, signed in with your work account:
- [Tool and plan]: [what it may be used for]
- [Tool and plan]: [what it may be used for]
- AI features inside [email / accounting / meeting app]: [yes / no]
Want another tool? Ask the policy owner before you use it for work,
including free trials and browser extensions.

3. NEVER ENTER THIS INTO ANY AI TOOL
- Passwords, security codes, API keys or recovery codes
- Card, bank, tax or government ID numbers
- Health information
- Employee, payroll or job applicant records
- Customer lists, or details that identify a customer
- Anything covered by a confidentiality agreement
- Unpublished financials, bids or [other trade secrets]
This includes screenshots, uploads and recordings.
Exceptions: [none / named tool + type of data + who approved it]
If you need help with a real case, remove names, contact details
and numbers first.

4. HUMAN REVIEW
A person must check AI output before it is:
- sent to a customer or published
- used for prices, contracts, legal, tax, medical or safety content
- used in code or settings on a live system
Check facts, figures, names and links against the original source.
Do not use AI to decide on hiring, firing, pay, credit or
refusing service.

5. BEING HONEST WITH CUSTOMERS
- Chat or voice assistants must say they are AI and offer a way
  to reach a person.
- Tell people before an AI tool records or transcribes a call,
  and get consent where required.
- Never create fake reviews, testimonials, people or results.
- If a customer asks whether we used AI, tell the truth.

6. ACCOUNTS AND ACCESS
- Use company accounts with two-factor authentication turned on.
- Do not share logins.
- Do not connect AI tools to email, files, customer records or
  the website without approval from the policy owner.
- We close AI accounts on a person's last day.

7. IF SOMETHING GOES WRONG
Tell [name] straight away if private data was entered, or if wrong
AI content reached a customer. Do not delete the conversation
first. Reporting quickly will not be held against you.

8. QUESTIONS
If you are not sure, ask [name] before you paste.

I have read and understood this policy.
Name: ____________________    Date: ____________`,
      },
      {
        type: "callout",
        title: "This is a starting point, not legal advice",
        text: "Privacy, employment, recording and advertising laws differ by state, country and industry. The template does not account for yours. Have a qualified professional review your final version if you work in a regulated field or handle sensitive data.",
      },
      { type: "h2", id: "filled-in-example", text: "What the filled-in parts look like" },
      {
        type: "p",
        text: "The approved tools section is where most people get stuck. Here is how a fictional five-person company, Juniper Lane Interiors, might complete it:",
      },
      {
        type: "table",
        head: ["Tool", "Allowed for", "Not allowed for"],
        rows: [
          ["General assistant, business plan", "Drafting emails, captions, checklists, summaries of public documents", "Client addresses, floor plans, budgets"],
          ["Meeting note-taker", "Internal meetings; client calls after everyone agrees", "Calls about contracts, staff or disputes"],
          ["Website chat assistant", "Opening hours, services, booking questions", "Quotes, discounts, complaints: hand to a person"],
          ["Personal chatbot accounts", "Nothing work-related", "All company work"],
        ],
      },
      {
        type: "p",
        text: "Notice that each limit names a real task. For safe everyday uses to list, see our [ChatGPT prompts for small business](/blog/chatgpt-prompts-for-small-business). If you publish AI-assisted pages, add your own rules from [using AI to write website content](/blog/use-ai-to-write-website-content).",
      },
      { type: "h2", id: "roll-it-out", text: "How to roll it out this week" },
      {
        type: "ol",
        items: [
          "**Ask what people already use.** Make it a no-blame question, and include note-takers, extensions and phone apps.",
          "**Choose the approved list.** Keep it short, and move work from personal accounts to company ones.",
          "**Check the settings.** Review training, retention, sharing and connected apps in each tool.",
          "**Fill in the template** and ask one team member to read it cold. Rewrite anything they have to ask about.",
          "**Walk through it together** for 15 minutes, using two or three examples from your own week.",
          "**Save it where people work,** collect acknowledgments, and add it to your new-starter and leaver checklists.",
          "**Put the review date in the calendar.** Review sooner if you add a tool, a vendor changes its terms, or something goes wrong.",
        ],
      },
      {
        type: "p",
        text: "If you want more structure later, NIST publishes a voluntary [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) built around four functions: govern, map, measure and manage. Version 1.0 dates from 2023, and a draft 2.0 was released on December 9, 2026, with comments open until February 8, 2027. Most five-person teams will not need it on day one.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Banning everything.** People may simply stop telling you what they use. Approve something useful.",
          "**Writing \"be careful with sensitive data\".** Without examples, everyone draws the line in a different place.",
          "**Forgetting contractors.** Your freelancer or virtual assistant may handle the same information as staff.",
          "**Promising more than you do.** If your website says a person checks everything, make sure that is true.",
          "**Letting AI-written scams slip by.** Polished wording is no longer a sign that a message is genuine; teach the checks in [how to spot phishing emails](/blog/how-to-spot-phishing-emails).",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is a small business legally required to have an AI policy?" },
      {
        type: "p",
        text: "It depends on where you operate, your industry and your contracts, so ask a professional about your case. Even where no rule demands a written policy, existing privacy, advertising and employment laws still apply to work done with AI, and a policy helps you follow them.",
      },
      { type: "h3", text: "How long should an AI policy be?" },
      {
        type: "p",
        text: "One page is enough for most small teams. Put detailed how-to instructions in a separate document.",
      },
      { type: "h3", text: "Can employees use free AI tools for work?" },
      {
        type: "p",
        text: "Only if you have checked the terms and approved the use. Free and personal plans can have different data rules from business plans, and the company does not control the account. If you allow one, limit it to information that is already public.",
      },
      { type: "h3", text: "Do we have to tell customers we use AI?" },
      {
        type: "p",
        text: "Requirements vary by location and use. A sound default is to say so whenever a customer might otherwise believe they are dealing with a person, or that a synthetic image, voice or review is real. Routine help with spelling or drafting usually does not need a notice.",
      },
      { type: "h3", text: "What should we do if someone pastes private data into a chatbot?" },
      {
        type: "p",
        text: "Record what was entered, which tool and account were used, and when. Then follow the vendor's deletion process, change any exposed passwords or keys immediately, and find out whether you must notify a client, a customer or a regulator. For anything sensitive, get professional advice quickly, because notification deadlines can be short.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Copy the template, name an owner and fill in the approved tools today; the rest can be improved next week. If a website assistant is on your list, decide what it may say using our guide to [writing the answers your AI assistant gives](/blog/write-the-answers-your-ai-assistant-gives), then see how [ConvoAI](/ai-agents), the Serverlys AI chat agent for websites, could fit those rules. Questions? Reach us through [support](/support) by email or chat.",
      },
    ],
  },
];
