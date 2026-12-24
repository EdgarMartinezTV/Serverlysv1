/**
 * One article published 2026-12-16.
 *
 *   · small-business-website-trends-2027
 *                         "small business website trends 2027", "website
 *                         trends 2027", "web design trends 2027", "what does
 *                         a small business website need in 2027" — seasonal
 *                         query peaking Dec–Jan. Hub post: links out to the
 *                         detailed guides for each trend. Supports /hosting,
 *                         /website-design, /ai-agents.
 *
 * Every figure has a primary source (checked 2026-12-16):
 *   seranking.com/blog/ai-traffic-research-study/ (Jun 18 2026): AI platforms
 *       0.32% of website traffic, 0.24% in 2025, 0.02% in 2024; 101,574 GA
 *       sites, Jan 2025–Apr 2026
 *   developers.google.com/search/docs/appearance/ai-features: "Structured
 *       data isn't required for generative AI search", no special schema
 *   gs.statcounter.com/platform-market-share/desktop-mobile-tablet: Nov 2026
 *       mobile 60.9%, desktop 37.52%, tablet 1.58%
 *   web.dev/articles/inp: good INP ≤ 200 ms at the 75th percentile
 *   EAA (Directive 2019/882) applies from 28 June 2025
 *   talkdesk.com small-business-ai-survey (Oct 7 2025; 400 US owners,
 *       Pollfish, Aug 2025): 51% use AI in customer service, 94% keep/grow
 *       staff. Vendor research — labelled as such.
 *   zendesk.com CX Trends 2026 press release (Nov 18 2025; 6,182 consumers):
 *       74% expect 24/7 service due to AI, 74% frustrated repeating info,
 *       95% expect an explanation for AI-made decisions
 *   w3techs (see batch-2026-12-16-market-share.ts), Google Status Dashboard
 *       (see batch-2026-12-16-google.ts)
 * Deliberately NOT stated: the "no additional requirements for AI Overviews"
 * line (not on Google's current page), Google's AI-features Search Console
 * setting (unverified by hand), the EAA micro-enterprise exemption
 * (unverified), any 2027 prediction presented as fact. Same editorial rules
 * as original.ts. No price quoted. No cover photo yet.
 */
import type { Article } from "./types";

export const batch20261216Trends: readonly Article[] = [
  {
    slug: "small-business-website-trends-2027",
    title: "Small business website trends for 2027: what actually matters (and what doesn't)",
    seoTitle: "Small business website trends 2027: what matters",
    description:
      "AI search, longer Google queries, 24/7 answers, phones, accessibility and security: the 2027 website trends that matter for small businesses, with real data.",
    category: "Getting started",
    published: "2026-12-16",
    body: [
      {
        type: "p",
        text: "Every December brings a wave of \"website trends for next year\" lists, and most of them are design fashions: a new colour, a new kind of animation, a new font style. Those come and go. This article is about the changes that actually affect whether a small business website brings in customers in 2027, and every number in it links to where it came from.",
      },
      {
        type: "p",
        text: "Where something is a measured fact as of December 2026, we say so. Where it is a prediction, we say that too.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "For 2027: write pages that **answer specific questions** clearly, because both Google and AI assistants reward it. Make sure the site works properly **on a phone**, since that is where most visits happen. **Answer visitors outside office hours**, with AI if it suits you, but with a clear route to a person. Treat **accessibility** as a requirement, not an extra. And keep the site **updated and backed up**, because attacks on popular plugins are getting more sophisticated.",
      },
      { type: "h2", id: "ai-search", text: "1. AI search is growing, but Google is still where customers come from" },
      {
        type: "p",
        text: "People now ask ChatGPT and other AI assistants for recommendations, and those tools sometimes send visitors to websites. But it is worth keeping the scale in proportion. An [SE Ranking study](https://seranking.com/blog/ai-traffic-research-study/) of more than 100,000 websites found that AI platforms accounted for **0.32% of all website traffic** in early 2026, up from 0.24% in 2025 and 0.02% in 2024.",
      },
      {
        type: "p",
        text: "So AI referrals are growing fast from a very small base, and ordinary search is still many times bigger. The good news is that you do not need two strategies. What helps you appear in AI answers is mostly what helps you rank on Google: clear pages that answer real questions, accurate business details, and a site those tools are allowed to read. Google's own guidance on [AI features in Search](https://developers.google.com/search/docs/appearance/ai-features) says structured data \"isn't required for generative AI search\" and that there is no special schema markup to add.",
      },
      {
        type: "p",
        text: "**What to do:** read [how to get recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search), and check you are not accidentally blocking the AI search bots you want. See [should you block AI crawlers?](/blog/should-you-block-ai-crawlers)",
      },
      { type: "h2", id: "longer-questions", text: "2. Google is getting better at long, specific questions" },
      {
        type: "p",
        text: "Google's [December 2026 core update](/blog/google-december-2026-core-update), which started on December 2, is described by Google as improving how it understands and ranks content \"for longer and more complex questions\", and as improving personalised results. This is a measured fact about where Google is heading, not a prediction.",
      },
      {
        type: "p",
        text: "For a small business, it means a page that says \"We offer quality plumbing services\" loses to a page that answers what a customer actually typed: what a job costs, how soon you can come, which areas you cover, what is included. **What to do:** list the ten questions customers ask you most on the phone, and make sure your website answers each one clearly. An FAQ section on each service page is a simple way to start.",
      },
      { type: "h2", id: "ai-customer-service", text: "3. Customers expect an answer at any hour" },
      {
        type: "p",
        text: "Zendesk's [CX Trends 2026](https://www.zendesk.com/newsroom/press-releases/contextual-intelligence-becomes-the-new-standard-for-exceptional-customer-experience-in-2026/) survey of more than 6,000 consumers found that **74% now expect customer service to be available 24/7 because of AI**, and 74% are frustrated when they have to repeat information. On the business side, a [Talkdesk survey](https://www.talkdesk.com/news-and-press/press-releases/small-business-ai-survey/) of 400 US small business owners found **51% had already added AI to their customer service**, and 94% expected to keep or grow their human service team. Both companies sell customer service software, so treat these as industry surveys rather than independent research.",
      },
      {
        type: "p",
        text: "The pattern that emerges is **AI for the first answer, people for the rest**: an assistant that answers common questions and takes enquiries at night and at weekends, and hands over to a person for anything that needs judgement. The same Zendesk survey found that 95% of consumers expect an explanation when AI makes a decision, which is another reason to keep a person in the loop.",
      },
      {
        type: "p",
        text: "**What to do:** first, make sure every enquiry gets a fast reply. Then decide whether you need live chat, an AI assistant or both. Our [AI chatbot vs live chat guide](/blog/ai-chatbot-vs-live-chat) compares them, and [write the answers your AI assistant gives](/blog/write-the-answers-your-ai-assistant-gives) covers setting one up properly.",
      },
      { type: "h2", id: "mobile", text: "4. Your phone visitors are the majority" },
      {
        type: "p",
        text: "According to [StatCounter](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet), phones accounted for **60.9% of worldwide web traffic** in November 2026, against 37.5% for desktops. For many local businesses the mobile share is higher still, because people search while they are out.",
      },
      {
        type: "p",
        text: "Being \"mobile-friendly\" is no longer enough. The page also has to respond quickly when tapped. Google measures this with **Interaction to Next Paint (INP)**, and [web.dev](https://web.dev/articles/inp) defines a good score as **200 milliseconds or less**. Heavy page builders, chat widgets and tracking scripts are the usual reasons a site feels sluggish on a phone. **What to do:** open your own site on your phone on mobile data, not Wi-Fi, and try to call, book or send the form. Then read [Core Web Vitals for small sites](/blog/core-web-vitals-for-small-sites).",
      },
      { type: "h2", id: "accessibility", text: "5. Accessibility is a requirement, not a nice-to-have" },
      {
        type: "p",
        text: "The **European Accessibility Act** has applied since **June 28, 2025**, and it covers services such as online shops selling to customers in the EU, including businesses based outside the EU. In the US, website accessibility claims under the ADA remain a real risk for businesses that serve the public. Beyond the legal side, an accessible site is simply easier for everyone: clear text, enough contrast, forms that work with a keyboard, and images with descriptions.",
      },
      {
        type: "p",
        text: "**What to do:** work through our [website accessibility checklist (WCAG 2.2)](/blog/website-accessibility-checklist). Most fixes are small, and they help your search rankings and conversions too.",
      },
      { type: "h2", id: "platforms", text: "6. More ways to build a website, and that's fine" },
      {
        type: "p",
        text: "WordPress went from 43.2% to 37.6% of all websites in the year to December 2026, according to W3Techs, while sites built without any detectable CMS, including many made with AI tools, grew. It is still by far the most used platform. We cover the numbers in [WordPress lost 5 points of market share](/blog/wordpress-market-share-2027).",
      },
      {
        type: "p",
        text: "The trend to watch is not which platform wins. It is that **AI tools now make a first version of a website quick to produce**. That makes the parts AI cannot do for you more valuable: real photos of your work and your team, accurate prices and details, and a site that is hosted, secured and kept up to date. **What to do:** if you built a site with an AI tool, read [how to put your AI-built website online](/blog/put-your-ai-built-website-online). And use real photos rather than stock or generated images. See [taking website photos with your phone](/blog/website-photos-with-your-phone).",
      },
      { type: "h2", id: "security", text: "7. Security threats are getting smarter" },
      {
        type: "p",
        text: "In just three weeks of November and December 2026, Wordfence reported attacks that abused the **dashboard notices of trusted WordPress plugins** to create hidden administrator accounts, and a fake plugin that survives password changes. We covered what happened and how to check your site in [December's WordPress plugin attacks](/blog/wordpress-plugin-supply-chain-attacks-december-2026).",
      },
      {
        type: "p",
        text: "At the same time, **PHP 8.2**, which many sites still run on, stops receiving security fixes on December 31, 2026. **What to do:** keep WordPress and plugins updated, remove plugins you do not use, keep daily backups you can restore from a specific date, and [update your PHP version](/blog/php-8-2-end-of-life-update-php-version).",
      },
      { type: "h2", id: "what-not-to-chase", text: "What not to chase in 2027" },
      {
        type: "ul",
        items: [
          "**A full redesign because a list said so.** A site that loads fast, works on a phone and answers questions beats a fashionable one that does not.",
          "**\"AI SEO\" packages that promise ChatGPT rankings.** Nobody controls what an AI assistant recommends. Clear, accurate content and normal SEO are what work.",
          "**Pages generated in bulk.** Dozens of near-identical pages, one per town or per keyword, are exactly what Google's core updates and spam policies are designed to push down.",
          "**Heavy animation on every section.** It often makes pages slower and harder to use on a phone, which costs more than it adds.",
        ],
      },
      { type: "h2", id: "checklist", text: "Your 2027 website checklist" },
      {
        type: "ol",
        items: [
          "Each service page answers the questions customers actually ask, including price ranges where you can give them.",
          "Your name, address or service area, phone number and opening hours are correct everywhere, including your Google Business Profile.",
          "The site loads quickly and works properly on a phone, on mobile data.",
          "Every enquiry gets a quick answer, including evenings and weekends.",
          "Forms, buttons and images pass a basic accessibility check.",
          "WordPress, plugins, themes and PHP are up to date, and daily backups are running.",
          "Photos show your real work, team and premises.",
        ],
      },
      {
        type: "p",
        text: "If you are starting the year with a review, our [year-end website checklist](/blog/year-end-website-checklist) covers the housekeeping side: renewals, backups, logins and legal pages.",
      },
      { type: "h2", id: "serverlys", text: "How Serverlys can help" },
      {
        type: "p",
        text: "Serverlys covers each part of this list. Our [web hosting](/hosting) runs on NVMe storage with LiteSpeed caching, free SSL and daily backups. Our [website design](/website-design) team builds fast, accessible sites with your real photos. And [ConvoAI](/ai-agents) answers your website visitors around the clock and hands conversations to your team when a person is needed. Our [SEO services](/seo) cover the search side, from a technical audit to monthly content on the Growth and Elite plans. Not sure where to start? [Contact support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What is the biggest website trend for small businesses in 2027?" },
      {
        type: "p",
        text: "Answering specific customer questions clearly. Google's December 2026 core update focuses on longer and more complex questions, and AI assistants recommend businesses whose websites explain clearly what they do, where, and for how much.",
      },
      { type: "h3", text: "How much traffic comes from ChatGPT and AI assistants?" },
      {
        type: "p",
        text: "Still a small share. An SE Ranking study of more than 100,000 websites found AI platforms accounted for 0.32% of all website traffic in early 2026, up from 0.24% in 2025 and 0.02% in 2024. It is growing quickly, but search engines still send far more visitors.",
      },
      { type: "h3", text: "Do I need special markup to appear in Google's AI answers?" },
      {
        type: "p",
        text: "No. Google's guidance on AI features in Search says structured data is not required for generative AI search and that there is no special schema markup to add. Your page must be indexed and eligible to appear in Google with a snippet.",
      },
      { type: "h3", text: "Should my small business website have an AI chatbot in 2027?" },
      {
        type: "p",
        text: "It is worth it if you get enquiries outside office hours or the same questions over and over. In Zendesk's CX Trends 2026 survey, 74% of consumers said they expect 24/7 service because of AI, and 95% expect an explanation for decisions AI makes, so choose an assistant that answers around the clock and hands over to your team.",
      },
      { type: "h3", text: "Do I need to redesign my website for 2027?" },
      {
        type: "p",
        text: "Usually not. If your site is fast, works well on a phone, is secure and answers customers' questions, improving the content will do more than a redesign. Redesign when the site fails those basics or no longer reflects your business.",
      },
    ],
  },
];
