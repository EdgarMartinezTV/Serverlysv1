/**
 * One article published 2026-12-14 (AI).
 *
 *   · chatgpt-prompts-for-small-business
 *                         "chatgpt prompts for small business", "ai prompts
 *                         for small business", "chatgpt prompts for business
 *                         owners", "best prompts for customer emails"
 *                         (estimated targets, volumes not verified). 25
 *                         copy-paste prompts grouped by task (customer
 *                         emails, website copy, social posts, FAQs, policy
 *                         drafts, ads, review replies, planning), plus how to
 *                         write a good prompt, what never to paste in and how
 *                         to check the output. Tool-neutral: works in
 *                         ChatGPT, Claude or Gemini; no model versions, no
 *                         feature or price claims about any of them.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences (reel method).
 *                         Linked, not repeated: use-ai-to-write-website-content
 *                         (full page-writing process + Google's stance on AI
 *                         content), ai-tools-small-business (which tools, and
 *                         their privacy settings), automate-your-business-with-ai
 *                         (wiring AI into workflows), write-the-answers-your-
 *                         ai-assistant-gives (answers for a chat agent),
 *                         build-an-ai-customer-service-agent.
 *
 * External facts (checked 2026-12-14):
 *   - FTC Consumer Reviews and Testimonials Rule, in effect October 21, 2024,
 *     bans fake reviews including AI-generated ones attributed to people who
 *     do not exist or have no real experience: ftc.gov press release
 *     (2024-08) and the rule's Q&A page.
 *   - OpenAI Help Center "Prompt engineering best practices for ChatGPT"
 *     (be clear and specific, refine iteratively, set the tone) and
 *     Anthropic's prompt engineering overview (clarity, examples, roles):
 *     linked as references for the prompt-writing section.
 *
 * Serverlys facts and where they come from:
 *   - ConvoAI = Serverlys' AI website chat agent, product page /ai-agents;
 *     answers from content you give it, hands off to a person:
 *     src/data/ai-agent-plans.ts (features "Quick answers", "Instant human
 *     handoff"). No plan prices are discussed, so no plan screenshot.
 *   - /automations is the done-for-you automation service (custom quote):
 *     src/app/(en)/automations/_content.ts, as summarised in
 *     batch-2026-12-13-b6.ts.
 * No invented stats, no competitor disparaged, no testimonials.
 */
import type { Article } from "./types";

export const batch20261214Ai: readonly Article[] = [
  {
    slug: "chatgpt-prompts-for-small-business",
    title: "ChatGPT prompts for small business: 25 that do real work",
    description:
      "25 copy-paste ChatGPT prompts for small business owners: customer emails, website copy, social posts, FAQs, ads, review replies and planning, plus how to check them.",
    category: "AI",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "Most small business owners who try an AI chat tool give up after a few bland answers. The tool was not the problem. A one-line request like \"write a post about my bakery\" gets a one-size-fits-all reply, because the AI knows nothing about your bakery, your customers or how you talk.",
      },
      {
        type: "p",
        text: "This guide gives you 25 prompts you can copy, fill in and use today, grouped by the jobs that eat a small business owner's week. They work in ChatGPT, Claude, Gemini or any similar assistant. After the prompts, you will find the short checklist that keeps AI output accurate and safe to send.",
      },
      {
        type: "h2",
        id: "what-are-the-best-chatgpt-prompts-for-small-business",
        text: "What are the best ChatGPT prompts for small business?",
      },
      {
        type: "p",
        text: "The best ChatGPT prompts for small business are specific ones: they tell the AI who you are, who the reader is, the facts it must use, and the format you want back. A prompt that includes those four things turns a generic answer into a draft you can send after a quick edit.",
      },
      {
        type: "p",
        text: "Every prompt below follows that pattern. Replace anything in `[BRACKETS]` with your own details, and delete the lines that do not apply. The more real detail you give, the less you will have to rewrite.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Give the AI context (your business, your customer), a role, the facts it may use and the format you want. Never paste in passwords, card numbers or customers' personal details. Treat every answer as a first draft: check facts, prices and promises before anything goes out, and have a professional review anything legal. Save the prompts that work as templates so your whole team gets consistent results.",
      },
      {
        type: "h2",
        id: "how-to-write-a-good-prompt",
        text: "How to write a prompt that works",
      },
      {
        type: "p",
        text: "OpenAI's own [prompting best practices for ChatGPT](https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt) and Anthropic's [prompt engineering guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) say much the same thing in more detail. For business writing, it comes down to five ingredients:",
      },
      {
        type: "table",
        head: ["Ingredient", "What to write", "Example"],
        rows: [
          ["Context", "Your business, location type, what you sell, who buys", "\"We are a two-person pet grooming van serving suburban families.\""],
          ["Role", "Who the AI should write as", "\"Act as our friendly front-desk person.\""],
          ["Facts", "The only facts it may use, and a rule not to invent others", "\"Prices: small dog $60, large dog $85. Do not add other prices.\""],
          ["Format", "Length, structure, tone, reading level", "\"Under 120 words, plain English, no exclamation marks.\""],
          ["Example", "A sample of your own writing to copy the voice", "\"Match the tone of this email: [paste one you wrote].\""],
        ],
      },
      {
        type: "p",
        text: "Then iterate. If the first answer is too long, say \"half the length\". If it sounds stiff, say \"warmer, like you are talking to a regular customer\". A short follow-up usually beats starting again. Two lines worth adding to almost any prompt: **\"Ask me questions first if anything is missing\"** and **\"Mark anything you are unsure of with [CHECK]\"**.",
      },
      {
        type: "h2",
        id: "customer-emails",
        text: "Prompts for customer emails (1–4)",
      },
      {
        type: "p",
        text: "**1. Reply to an unhappy customer.** Paste their message with names and order numbers removed.",
      },
      {
        type: "code",
        lang: "text",
        code: "You are the owner of [BUSINESS], a [TYPE OF BUSINESS]. A customer sent the\ncomplaint below. Write a reply that: acknowledges the problem in one sentence\nwithout blaming them, explains what happened only if I gave you the reason,\noffers [WHAT YOU CAN OFFER], and ends with a direct way to reach me.\nUnder 150 words, calm and human, no corporate phrases.\n\nComplaint: [PASTE, WITH PERSONAL DETAILS REMOVED]",
      },
      {
        type: "p",
        text: "**2. Answer a price or quote request.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write a reply to a customer asking how much [SERVICE] costs. Our pricing:\n[PRICES OR \"we quote after a visit because ...\"]. Use only these prices.\nInclude what affects the price, the next step to book, and one question\nthat helps me quote accurately. Friendly, under 120 words.",
      },
      {
        type: "p",
        text: "**3. Follow up after a quote with no reply.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write two short follow-up emails for a customer who got a quote for\n[SERVICE] [NUMBER] days ago and has not replied. Email 1: helpful check-in,\nno pressure. Email 2 (a week later): last note, make it easy to say \"not\nnow\". Each under 80 words. No fake urgency or invented discounts.",
      },
      {
        type: "p",
        text: "**4. Turn your rough notes into a clear email.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Turn these notes into a clear, polite email to [RECIPIENT TYPE: customer /\nsupplier / landlord]. Keep every fact and number exactly as written, do not\nadd any. Put the main point in the first sentence and any request or\ndeadline in bold. Notes: [PASTE NOTES]",
      },
      {
        type: "h2",
        id: "website-copy",
        text: "Prompts for website copy (5–7)",
      },
      {
        type: "p",
        text: "For whole pages, follow the full process in [how to use AI to write your website content](/blog/use-ai-to-write-website-content), which covers what Google says about AI text and how to keep pages original. These prompts handle the smaller jobs:",
      },
      {
        type: "p",
        text: "**5. Rewrite your About page so it sounds like you.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Rewrite the About text below for [BUSINESS]. Keep every fact; remove\nbuzzwords like \"passionate\", \"world-class\" and \"one-stop shop\". Open with\nwho we help and what we do in one sentence. Short paragraphs, first person\nplural, around 200 words. Mark any claim you think needs proof with [CHECK].\n\nCurrent text: [PASTE]",
      },
      {
        type: "p",
        text: "**6. Headline and subheading options for a page.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Give me 8 headline + subheading pairs for the [SERVICE] page of [BUSINESS].\nReader: [WHO], who wants [OUTCOME] and worries about [MAIN WORRY].\nHeadlines under 9 words, plain language, no puns. Say which 2 you would\nchoose and why.",
      },
      {
        type: "p",
        text: "**7. A page title and meta description for search.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write 3 options for the page title (under 60 characters) and meta\ndescription (140-160 characters) for this page. Main search phrase:\n\"[PHRASE]\". Include it naturally once, describe what the page actually\noffers, no clickbait. Page content: [PASTE OR SUMMARIZE]",
      },
      {
        type: "h2",
        id: "social-posts",
        text: "Prompts for social media posts (8–10)",
      },
      {
        type: "p",
        text: "**8. A month of post ideas.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Plan 12 social posts for [BUSINESS] for [MONTH], for [PLATFORM].\nMix: 4 helpful tips our customers would save, 3 behind-the-scenes, 3 about\nour services, 2 questions that invite replies. For each: a one-line idea,\nthe photo or video I should take, and the caption hook. Table format.\nAvoid dates or events you are not sure of.",
      },
      {
        type: "p",
        text: "**9. Turn one job into a post.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write a short caption about a job we just finished: [WHAT WE DID, WHERE\nTYPE OF PLACE, THE PROBLEM, THE RESULT]. Start with the problem the\ncustomer had, end with how to book. Under 80 words, 3 relevant hashtags,\nno customer names or addresses.",
      },
      {
        type: "p",
        text: "**10. Repurpose a blog post.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Turn the article below into: 1 LinkedIn post (under 150 words), 3 short\nposts for [PLATFORM], and 1 email newsletter intro paragraph. Use only\nfacts from the article. Each should make sense on its own.\n\nArticle: [PASTE]",
      },
      {
        type: "h2",
        id: "faqs",
        text: "Prompts for FAQs (11–13)",
      },
      {
        type: "p",
        text: "**11. Find the questions customers actually ask.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Below are customer messages from the last few weeks, with names removed.\nGroup them into the 10 most common questions, worded the way customers\nask them. For each, count how many messages it appeared in.\n\nMessages: [PASTE]",
      },
      {
        type: "p",
        text: "**12. Draft FAQ answers from your facts.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write answers to these FAQs for [BUSINESS]. Use ONLY the facts I give\nyou; if a fact is missing, write [NEED INFO] instead of guessing. Start\neach answer with a direct yes/no or number, then one or two sentences of\ndetail. Questions: [LIST]. Facts: [HOURS, AREAS, PRICES, POLICIES]",
      },
      {
        type: "p",
        text: "**13. Spot gaps and contradictions.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Here is our FAQ page and our pricing page. List any place where they\ncontradict each other, any answer that is vague, and 5 questions a\nfirst-time customer would still have. Do not rewrite anything yet.\n\n[PASTE BOTH]",
      },
      {
        type: "p",
        text: "If those answers will also be used by an AI chat assistant on your website, [how to write the answers your AI assistant gives](/blog/write-the-answers-your-ai-assistant-gives) explains how to structure them so it answers correctly.",
      },
      {
        type: "h2",
        id: "policy-drafts",
        text: "Prompts for policy drafts (14–16)",
      },
      {
        type: "callout",
        title: "Have a professional review these",
        text: "AI can turn your rules into readable first drafts, but it does not know the laws that apply to your business, state or country, and it can state legal points confidently and wrongly. Use these drafts to decide what you want, then have a lawyer or qualified advisor review anything customers will agree to.",
      },
      {
        type: "p",
        text: "**14. A refund or cancellation policy in plain English.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Draft a plain-English [refund / cancellation / rescheduling] policy for\n[BUSINESS]. Our rules: [YOUR RULES, e.g. 24 hours notice, deposit\nnon-refundable]. Use only these rules. Short headings, under 300 words.\nAt the end, list questions a lawyer should check for [STATE/COUNTRY].",
      },
      {
        type: "p",
        text: "**15. A checklist for a privacy policy.**",
      },
      {
        type: "code",
        lang: "text",
        code: "We run [TYPE OF WEBSITE] and collect [WHAT: contact forms, bookings,\nnewsletter, analytics, payments through X]. Make a checklist of the topics\na privacy policy for us usually needs to cover, and the questions I should\nanswer before a professional drafts or reviews it. Do not write the\npolicy itself.",
      },
      {
        type: "p",
        text: "**16. Staff rules or a simple procedure.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Turn these notes into a one-page procedure for staff: [TASK, e.g. opening\nthe shop, handling a complaint]. Numbered steps, each starting with a verb,\nwho does it, and what to do if something goes wrong. Notes: [PASTE]",
      },
      {
        type: "h2",
        id: "ads",
        text: "Prompts for ads (17–19)",
      },
      {
        type: "p",
        text: "**17. Ad variations to test.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write 5 ad variations for [SERVICE/PRODUCT] for [PLATFORM]. Audience:\n[WHO]. Offer: [EXACT OFFER, OR \"no offer\"]. Each: headline under 40\ncharacters, primary text under 125 characters, and the angle you used\n(price, speed, trust, convenience, outcome). No claims I have not given you.",
      },
      {
        type: "p",
        text: "**18. Check an ad for risky claims.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Review this ad copy. Flag any claim that is absolute (\"best\", \"guaranteed\",\n\"#1\"), any number without a source, anything that could mislead, and\nanything about health, money or results that an ad platform might reject.\nSuggest safer wording for each. Ad: [PASTE]",
      },
      {
        type: "p",
        text: "**19. Landing page outline for an ad.**",
      },
      {
        type: "code",
        lang: "text",
        code: "My ad promises: [AD TEXT]. Outline the landing page it should send people\nto: the headline that matches the ad, 3 short sections, the questions to\nanswer, and one clear call to action. Keep the promise identical to the\nad's.",
      },
      {
        type: "h2",
        id: "review-replies",
        text: "Prompts for review replies (20–22)",
      },
      {
        type: "p",
        text: "Replying to reviews is a good use of AI. Writing reviews is not: the FTC's [rule on fake reviews and testimonials](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials), in effect since October 2024, bans fake reviews, including AI-generated ones attributed to people who do not exist or never used your business.",
      },
      {
        type: "p",
        text: "**20. Thank a happy customer without sounding canned.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write a reply to this 5-star review. Mention one specific detail from\ntheir review, thank them in plain words, and invite them back for [NEXT\nRELEVANT SERVICE]. Under 50 words. No \"we value your feedback\".\nReview: [PASTE]",
      },
      {
        type: "p",
        text: "**21. Respond to a negative review publicly.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write a public reply to this negative review. Stay calm, do not argue or\nshare private details, acknowledge their experience, state one fact if I\nprovide it ([FACT]), and invite them to contact [CONTACT] to sort it out.\nUnder 90 words. Future customers will read this. Review: [PASTE]",
      },
      {
        type: "p",
        text: "**22. Ask for reviews the right way.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Write a short text message and a short email asking a customer who just\nused [SERVICE] to leave an honest review at [LINK]. Do not offer anything in\nreturn and do not ask only for positive reviews. Under 50 words each.",
      },
      {
        type: "h2",
        id: "planning",
        text: "Prompts for planning and thinking (23–25)",
      },
      {
        type: "p",
        text: "**23. Pressure-test an idea.**",
      },
      {
        type: "code",
        lang: "text",
        code: "I am thinking of [IDEA, e.g. adding a monthly maintenance plan]. Act as a\nskeptical advisor. List the 5 biggest risks, the questions I should answer\nbefore deciding, and the cheapest way to test demand in 30 days.\nDo not invent market statistics.",
      },
      {
        type: "p",
        text: "**24. Plan a busy week.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Here is everything on my plate this week: [LIST]. My fixed commitments:\n[CALENDAR]. Sort the list into must do / should do / can wait, estimate\nrough time for each, and suggest what to delegate or drop. Be blunt.",
      },
      {
        type: "p",
        text: "**25. Find tasks to automate.**",
      },
      {
        type: "code",
        lang: "text",
        code: "Here are the repetitive tasks in my week, with rough time each: [LIST].\nFor each, say whether it could be automated, partly automated with AI, or\nshould stay manual, and why. Rank by time saved. Do not recommend specific\npaid tools unless I ask.",
      },
      {
        type: "p",
        text: "When you are ready to wire those tasks together so they run on their own, [how to automate your business with AI](/blog/automate-your-business-with-ai) takes it from there.",
      },
      {
        type: "h2",
        id: "what-not-to-paste",
        text: "What never to paste into an AI chat",
      },
      {
        type: "p",
        text: "Depending on your plan and settings, what you type may be stored and, on some consumer plans, used to improve the service. Check the data settings of the tool you use (our [AI tools guide](/blog/ai-tools-small-business) covers what to look for), and keep these out regardless:",
      },
      {
        type: "ul",
        items: [
          "**Passwords, API keys and login links.** Nothing that opens an account.",
          "**Payment details**: card numbers, bank details, tax IDs.",
          "**Customers' personal information**: names, addresses, phone numbers, emails, order numbers, health details. Replace them with \"[CUSTOMER]\" before pasting; the AI does not need them to write a good reply.",
          "**Staff records**: pay, performance reviews, medical notes.",
          "**Anything under a confidentiality agreement**, or a supplier's or client's private documents.",
        ],
      },
      {
        type: "h2",
        id: "check-the-output",
        text: "How to check AI output before you use it",
      },
      {
        type: "p",
        text: "AI assistants write fluently even when they are wrong, which makes mistakes easy to miss. A two-minute check catches most of them:",
      },
      {
        type: "ol",
        items: [
          "**Facts and numbers.** Every price, date, hour, address and figure must match what you gave it. Delete any statistic you did not supply.",
          "**Promises.** Look for \"guaranteed\", \"same day\", \"free\", \"always\". Would you honor each one tomorrow?",
          "**Voice.** Read it aloud. If it does not sound like you, ask for a rewrite \"in the style of this example\" and paste one of your own emails.",
          "**Legal and policy text.** Have a professional review it before customers see it.",
          "**Final read by a human.** Nothing AI-written goes to a customer unread.",
        ],
      },
      {
        type: "h2",
        id: "common-mistakes",
        text: "Common mistakes",
      },
      {
        type: "ul",
        items: [
          "**One-line prompts.** \"Write a Facebook post\" gets a generic post. Add context, facts and format.",
          "**Letting it fill gaps.** If you do not say \"use only these facts\", it may invent prices, opening hours or services.",
          "**Starting over instead of refining.** A follow-up like \"shorter and warmer\" is faster than a new prompt.",
          "**Not saving what works.** Keep your best prompts in a shared document so everyone on the team gets the same quality.",
          "**Publishing word for word.** Readers notice copy that sounds like everyone else's. Edit in your own details and opinions.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Do these prompts work in Claude or Gemini as well as ChatGPT?" },
      {
        type: "p",
        text: "Yes. These prompts use plain instructions, not features of one product, so they work in ChatGPT, Claude, Gemini and similar assistants. Results will differ a little between tools, so try the same prompt in two and keep the one whose style suits you.",
      },
      { type: "h3", text: "Is it safe to put customer emails into ChatGPT?" },
      {
        type: "p",
        text: "Only after removing personal details. Replace names, email addresses, phone numbers and order numbers with placeholders before you paste, and check your tool's data settings to see whether conversations are stored or used for training. Business and team plans often have different data terms from free consumer accounts, so read them before using AI for customer work.",
      },
      { type: "h3", text: "Can I use AI to write my terms or privacy policy?" },
      {
        type: "p",
        text: "You can use it to organize your rules and produce a readable first draft, but not as the final version. AI does not reliably know the laws that apply to your business and location, so have a lawyer or qualified advisor review any policy customers will agree to.",
      },
      { type: "h3", text: "Will Google penalize website text written with ChatGPT?" },
      {
        type: "p",
        text: "Google's published position is that it rewards helpful, original content however it is produced, and acts against content made mainly to manipulate rankings. AI drafts that you edit, fact-check and enrich with your own knowledge are fine; mass-produced pages with nothing original are the risk. Our guide to using AI for website content covers this in detail.",
      },
      { type: "h3", text: "Can I ask AI to write reviews for my business?" },
      {
        type: "p",
        text: "No. In the United States, the FTC's rule on consumer reviews and testimonials, in effect since October 21, 2024, bans fake reviews, including AI-generated reviews attributed to people who do not exist or have no real experience with the business. Use AI to reply to genuine reviews and to write honest requests for reviews instead.",
      },
      {
        type: "h2",
        id: "next-steps",
        text: "Next steps: let your answers work while you are busy",
      },
      {
        type: "p",
        text: "Start with three prompts from this list that match the jobs you put off most, fill them in with your real details, and save the versions that work. If prompts 11 to 13 left you with a solid set of FAQ answers, they can do more than sit on a page. ConvoAI, the [AI chatbot for websites from Serverlys](/ai-agents), answers visitors' questions from the content you give it, around the clock, and hands the conversation to a person when it should. Our guide to [building an AI customer service agent](/blog/build-an-ai-customer-service-agent) explains how to set one up well, whichever product you choose.",
      },
      {
        type: "p",
        text: "If you would rather have repetitive work handled end to end, our [automation service](/automations) maps your tasks with you and builds the workflows for you. And if you would rather not write social posts at all, our [social media plans](/social-media) handle posting for you.",
      },
    ],
  },
];
