/**
 * One article published 2026-12-10 (Getting started).
 *
 *   · write-an-about-page
 *                         "how to write an about us page", "about us page
 *                         examples small business", "about page template",
 *                         "what to put on an about page". Covers what
 *                         visitors check on an About page (real, reachable,
 *                         experienced, a fit), the six parts to include, a
 *                         fill-in-the-blanks outline, a weak-vs-strong
 *                         wording table, common mistakes and the SEO / AI
 *                         search angle (consistent name, address and phone).
 *                         The question is the first H2 and is answered in its
 *                         first two sentences (reel method). Linked, not
 *                         repeated: pages-every-small-business-website-needs
 *                         (where About sits among the core pages),
 *                         website-photos-with-your-phone (how to take the
 *                         team photos), why-your-brand-name-matters (the
 *                         name itself), local-seo-guide (Google Business
 *                         Profile and NAP consistency in depth),
 *                         get-recommended-by-chatgpt-and-ai-search (why
 *                         consistent facts help AI answers) and
 *                         conversion-rate-optimization (testing the CTA).
 *
 * Serverlys facts and where they come from:
 *   · Design plans are built on WordPress with a web style guide, so the
 *     owner can edit the About page later: src/data/design-plans.ts
 *     (designIncludes "WordPress implementation", "Web style guide").
 *   · The Structure stage delivers "The content each page needs, listed" and
 *     needs "Content decisions — what you will supply and what we write"; the
 *     Design stage needs "Photography, or a decision to commission it"; the
 *     Build stage delivers "Metadata, structured data, sitemap and
 *     redirects": src/app/(en)/our-process/page.tsx (STAGES 02, 03, 04).
 *   · Routes linked: /website-design, /our-process, /hosting (src/app/(en)).
 *
 * No invented stats, no example business presented as real, no testimonial,
 * no competitor, no price. Example sentences use [brackets] for the reader's
 * own facts rather than made-up years or numbers.
 */
import type { Article } from "./types";

export const batch20261210GettingStarted: readonly Article[] = [
  {
    slug: "write-an-about-page",
    title: "How to write an About page for your small business (with a simple template)",
    seoTitle: "How to write an About Us page, with a template",
    description:
      "What visitors are really checking on your About page, the six things to include, a fill-in-the-blanks template and the mistakes that make small businesses look less trustworthy.",
    category: "Getting started",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "Someone finds your website, likes what you offer and is nearly ready to get in touch. Before they do, many of them click one more link: **About**. They want to know who they would be dealing with.",
      },
      {
        type: "p",
        text: "On a lot of small business sites, that page lets them down. It opens with a founding date, uses words like \"passionate\" and \"solutions\", shows a stock photo of strangers in suits and ends without telling the visitor what to do next. This guide shows you how to write one that does its job: build trust, then get people to contact you.",
      },
      {
        type: "h2",
        id: "what-should-an-about-page-say",
        text: "What should a small business About page say?",
      },
      {
        type: "p",
        text: "A good About page tells visitors who you are, who you help and why they can trust you, then gives them a clear next step. Lead with the customer and the problem you solve, add a short story, show the real people with names and photos, back it up with proof that is true, and finish with your contact details and a button.",
      },
      {
        type: "p",
        text: "It does not need to be long. A few short sections that answer the visitor's real questions will do far more than a page of history.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Who you serve and where, a short story, real people with real photos, proof you can back up, what makes you different in specific terms, and one clear call to action. Write in plain first person plural (\"we\"), and cut every word that could describe any business.",
      },
      { type: "h2", id: "what-visitors-check", text: "What visitors are really checking" },
      {
        type: "p",
        text: "The About page is often one of the most visited pages on a small business website, because people want to know who they are dealing with before they let you into their home, trust you with their money or hand over their project. Few of them read every word. They scan for answers to four quiet questions:",
      },
      {
        type: "table",
        head: ["The visitor wonders", "What answers it"],
        rows: [
          ["Are you real?", "Real names, real photos of the owner and team, a real address or service area"],
          ["Can I reach you?", "A phone number, an email, opening hours and where you work"],
          ["Do you know what you are doing?", "Licenses, certifications, training and real reviews"],
          ["Are you right for me?", "Who you usually work with, what you do and do not do, and how you work"],
        ],
      },
      {
        type: "p",
        text: "Every section below exists to answer one of those questions. If a sentence does not help with any of them, it can probably go.",
      },
      { type: "h2", id: "what-to-include", text: "What to include on your About page" },
      { type: "h3", text: "1. Who you are and who you serve" },
      {
        type: "p",
        text: "Start with the customer, not the company. \"Founded in [year], we are a leading provider of…\" tells the visitor nothing they care about yet. Compare it with: \"We help homeowners in [area] keep their gardens tidy all year, without having to think about it.\" In one sentence, the visitor knows what you do, where and whether it is for them.",
      },
      {
        type: "p",
        text: "Use your exact business name, say plainly what you do, and name the town, city or area you serve. That helps people and search engines alike.",
      },
      { type: "h3", text: "2. Your story, briefly" },
      {
        type: "p",
        text: "A short story makes a business feel human. Two or three short paragraphs are enough: why you started, what you noticed that others were getting wrong, and what you decided to do differently. Keep the focus on what it means for the customer. \"I started this business after [what happened]\" is good; a timeline of every move and every van you have owned is not.",
      },
      { type: "h3", text: "3. The people, with real photos and names" },
      {
        type: "p",
        text: "People buy from people. Show the owner and, if you have one, the team: a real photo, a first name, a role and one line about what each person does for the customer. A photo of the person who will actually turn up at someone's door is one of the strongest trust signals you can give.",
      },
      {
        type: "p",
        text: "You do not need a photographer for this. Our guide to [taking website photos with your phone](/blog/website-photos-with-your-phone) covers light, framing and asking your staff for permission before you publish their photos.",
      },
      { type: "h3", text: "4. Proof that is real" },
      {
        type: "p",
        text: "Visitors trust what they can check. Include only what is true and current:",
      },
      {
        type: "ul",
        items: [
          "**Licenses and insurance**, with license numbers where your trade or state requires you to show them.",
          "**Certifications and training** from the body that issued them, using their exact name.",
          "**Years in business**, only if the number is accurate. If you are new, say so with confidence: \"a new business with [years] of experience in the trade\" is honest and appealing.",
          "**Real reviews**, quoted word for word, with the customer's permission and the first name or initials they agreed to. Linking to your Google reviews lets people check them for themselves.",
          "**Memberships and awards** you actually hold, named exactly.",
        ],
      },
      { type: "h3", text: "5. What makes you different, stated specifically" },
      {
        type: "p",
        text: "\"Quality service\" and \"customer satisfaction\" are what every competitor says. Specific facts are what make a visitor choose you. Think about what you actually do that others in your area often do not, and say it plainly:",
      },
      {
        type: "table",
        head: ["Vague", "Specific"],
        rows: [
          ["We are passionate about quality", "We photograph every finished job and send you the photos before we leave"],
          ["Excellent customer service", "You get a text with the technician's name and photo the morning of your appointment"],
          ["Innovative solutions for your business", "We set up your bookkeeping in the software you already use, so nothing changes for your staff"],
          ["Affordable prices", "Written quotes before any work starts, and the price on the quote is the price you pay"],
        ],
      },
      {
        type: "p",
        text: "Only promise what you really do every time. A specific promise you break is worse than a vague one.",
      },
      { type: "h3", text: "6. Contact details and a clear next step" },
      {
        type: "p",
        text: "A visitor who reaches the end of your About page has just decided they like you. Do not leave them there. Repeat your phone number, email and service area or address, then give them one obvious button: \"Get a free quote\", \"Book a visit\" or \"Call us\". Pick the action you most want, and make it the biggest thing at the bottom of the page.",
      },
      {
        type: "p",
        text: "If you are not sure which call to action works best, try one for a month, then another, and compare how many enquiries each brings in. Our guide to [conversion rate optimization](/blog/conversion-rate-optimization) explains how to test changes like this without guessing.",
      },
      { type: "h2", id: "about-page-template", text: "A fill-in-the-blanks About page template" },
      {
        type: "p",
        text: "Copy this outline into a document and fill in the brackets with your own facts. Delete any line you cannot fill in truthfully rather than inventing something to put there.",
      },
      {
        type: "ol",
        items: [
          "**Headline:** \"We help [who you serve] in [area] [get the result they want].\"",
          "**Opening paragraph:** what you do, for whom and where, in two or three sentences, using your exact business name.",
          "**Our story:** \"[Name] started [business name] after [what happened or what you noticed]. We wanted [what you set out to do differently].\" Keep it to two or three short paragraphs.",
          "**Who we are:** a photo, first name, role and one customer-focused line for each person, such as \"[Name], [role], is the person who [what they do for customers].\"",
          "**How we work:** three or four specific promises, such as written quotes, arrival windows, cleanup or follow-up.",
          "**Proof:** licenses, insurance, certifications, years in business (if true) and two or three real reviews used with permission.",
          "**Where we work:** your address or the towns and neighborhoods you serve, plus opening hours.",
          "**Next step:** your phone number, email and one button, such as \"[Get a free quote]\".",
        ],
      },
      {
        type: "p",
        text: "Your About page is one of several core pages every site needs. If you are building the whole site, our list of [the pages every small business website needs](/blog/pages-every-small-business-website-needs) shows how it fits with the rest.",
      },
      { type: "h2", id: "tone", text: "How to write it: tone and length" },
      {
        type: "ul",
        items: [
          "**Write as \"we\", talk to \"you\".** First person plural sounds like a real team. For a one-person business, \"I\" is perfectly fine and often warmer.",
          "**Use plain words.** Write the way you would explain your business to a neighbor. If you would not say a sentence out loud, rewrite it.",
          "**Keep paragraphs short.** Two to four sentences each, with headings so a scanning visitor can find the part they want.",
          "**Be specific.** Names, places, real habits and real details beat adjectives every time.",
        ],
      },
      { type: "h2", id: "mistakes", text: "Common About page mistakes" },
      {
        type: "ul",
        items: [
          "**A wall of text.** One long block with no headings or photos gets skipped. Break it up.",
          "**Buzzwords.** \"Passionate\", \"solutions\", \"world-class\", \"one-stop shop\" and \"dedicated team of professionals\" could describe anyone. Replace each with a fact.",
          "**Stock team photos.** Visitors recognize them, and a photo of people who do not work for you undermines everything else on the page. The same goes for AI-generated \"team\" pictures.",
          "**No call to action.** The page ends, and so does the visit. Always finish with contact details and a button.",
          "**Invented or inflated claims.** \"Award-winning\" with no award, \"thousands of happy customers\" you never counted, or reviews you wrote yourself. They can mislead customers, may break advertising rules, and once someone spots one, they stop trusting the rest.",
          "**Out-of-date details.** Staff who left a year ago, an old address or a phone number nobody answers. Check the page every few months.",
        ],
      },
      { type: "h2", id: "seo-and-ai-search", text: "Help search engines and AI search understand you" },
      {
        type: "p",
        text: "Your About page is also where search engines and AI assistants look for the basic facts about your business. A few simple habits make those facts easy to find and easy to trust:",
      },
      {
        type: "ul",
        items: [
          "**Use your business name clearly and consistently,** spelled the same way everywhere. Our guide on [why your brand name matters](/blog/why-your-brand-name-matters) covers choosing one that is easy to remember and search for.",
          "**Say what you do and where** in plain words, near the top of the page.",
          "**Keep your name, address and phone number identical** to your Google Business Profile and other listings. Small differences, such as \"St.\" on one and \"Street\" on another, or an old phone number, make it harder for search engines to be sure they are all the same business. The [local SEO guide](/blog/local-seo-guide) explains how to keep them in line.",
          "**Give the page a clear title and heading,** such as \"About [Business name], [what you do] in [area]\", rather than just \"About us\".",
        ],
      },
      {
        type: "p",
        text: "Consistent facts matter even more for AI search. Tools such as ChatGPT build their answers from what they can find about you across the web, and when your website, your Google Business Profile and your listings all agree, they have a clear, confident picture to recommend. Our guide to [getting recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search) covers the rest.",
      },
      { type: "h2", id: "serverlys", text: "Your About page on a Serverlys website" },
      {
        type: "p",
        text: "On our [website design](/website-design) projects, the About page is planned before anything is designed. In the structure stage of [our process](/our-process), we list the content every page needs and agree with you which parts you will supply and which we write. In the design stage we ask for photography, or a decision to commission it, so your About page shows your real team instead of stock images. When the site is built, we add the metadata and structured data that help search engines read your business details.",
      },
      {
        type: "p",
        text: "Every design plan is built on WordPress with a web style guide, so when someone joins the team or you earn a new certification, you can update the About page yourself and it will still match the rest of the site. If you are writing and building your own site, Serverlys [web hosting](/hosting) gives you a home for it.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long should an About Us page be?" },
      {
        type: "p",
        text: "Long enough to answer who you are, who you help, why you can be trusted and how to contact you. For most small businesses that is a few short sections, often a few hundred words up to around a thousand, broken up with headings and photos.",
      },
      { type: "h3", text: "Should I write the About page in first or third person?" },
      {
        type: "p",
        text: "First person usually works best: \"we\" for a team, \"I\" for a one-person business. It sounds like a real person talking. Third person (\"Jane founded the company…\") can feel distant, though it works for short team bios under each photo.",
      },
      { type: "h3", text: "What if my business is new and I have no reviews yet?" },
      {
        type: "p",
        text: "Be honest about it and lean on what you do have: your training, licenses, experience in the trade before you started and specific promises about how you work. Add real reviews as they come in, with permission. Never invent them to fill the gap.",
      },
      { type: "h3", text: "Can I use AI to write my About page?" },
      {
        type: "p",
        text: "AI can help with structure and a first draft, but the facts must come from you: your story, your people, your proof. Check every claim it writes, and remove anything that is generic or not true about your business.",
      },
    ],
  },
];
