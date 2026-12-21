/**
 * One article published 2026-12-20 (AI), written for a live news topic.
 *
 *   · search-console-generative-ai-performance-report
 *                         "search console ai performance report", "search
 *                         console generative ai report", "ai overviews clicks
 *                         search console", "ai mode traffic search console",
 *                         "search generative ai control", "opt out of ai
 *                         overviews", "impression share search console"
 *                         (estimated targets, volumes not verified). Google's
 *                         own name is "Generative AI performance report", so
 *                         the slug uses it. The question is the first H2 and is
 *                         answered in its first two sentences. Covers: what
 *                         changed on Dec 1 2026 (clicks + CTR, Insights query
 *                         groups + impression share), what the report shows,
 *                         how to open it, how to read it, the Settings >
 *                         Search generative AI control and its trade-offs, the
 *                         GA4 Generative AI report, and what earns visibility.
 *
 * Linked, not repeated:
 *   - get-recommended-by-chatgpt-and-ai-search (being found by ChatGPT and
 *     other assistants; llms.txt; OAI-SearchBot),
 *   - should-you-block-ai-crawlers (robots.txt, Google-Extended in depth),
 *   - website-not-showing-on-google (indexing problems, Search Console setup),
 *   - how-to-rank-on-google (SEO fundamentals),
 *   - google-december-2026-core-update (reading traffic during core updates),
 *   - google-analytics-4-guide (GA4 basics).
 *
 * External facts (checked 2026-12-20), all on Google's own pages:
 *   - Dec 1 2026 Search Central post (Samet, Maoz): clicks + average CTR added
 *     to the generative AI performance reports (Search and Discover); Insights
 *     report "Queries leading to your site" gets a "Generative AI features"
 *     card with top / trending up / trending down query groups; impression
 *     share = "percentage of Search generative AI responses for a specific
 *     query group that included at least one link to your property", shown in
 *     20% bands for groups with more than 100 impressions; query groups card
 *     rolling out gradually to a subset first; property groups:
 *     developers.google.com/search/blog/2026/12/search-generative-ai-insights
 *   - Report launched Jun 3 2026 (impressions only, subset of sites), rolled
 *     out to all properties worldwide as of Aug 31 2026; generative AI data is
 *     also included in the overall performance report:
 *     developers.google.com/search/blog/2026/06/gen-ai-performance-reports
 *   - Report definitions: clicks, impressions, CTR; dimensions Pages,
 *     Countries, Dates, Devices; Pacific Time; Pages = final URL after
 *     redirects; covers AI Overviews and AI Mode; excludes Search Labs, Gemini
 *     app, other non-Search products and excluded properties; search types
 *     "Web: text-based" and "Web: multimodal"; one site counted once per AI
 *     response in the chart; missing report usually = not enough impressions;
 *     export; 1,000-row table limit; direct link
 *     search.google.com/search-console/performance/search-analytics/ai:
 *     support.google.com/webmasters/answer/16984139
 *   - Search generative AI control: Settings > Search generative AI; options
 *     Include (default) / Exclude / Inherit from parent; exclude = no links,
 *     content not used as input, no traffic or impressions from AI Overviews,
 *     AI Mode, Discover AI features; not a ranking signal elsewhere; does not
 *     affect training (use Google-Extended); typically 1-2 days to exclude;
 *     domain property is parent of subdomains; rolled out to all websites as
 *     of Aug 31 2026: support.google.com/webmasters/answer/16908024
 *   - Google-Extended "doesn't affect a site's inclusion in Search";
 *     nosnippet / max-snippet can keep content from being direct input:
 *     developers.google.com/search/docs/fundamentals/gen-ai-controls
 *   - Requirements (indexed + snippet-eligible + included in the control), no
 *     llms.txt / special markup needed, non-commodity content, structured data
 *     not required, scaled content abuse warning, measurement tips (high CTR
 *     pages, Compare mode, Insights trending up, impression share):
 *     developers.google.com/search/docs/fundamentals/ai-optimization-guide
 *   - Dec 1 2026 Danny Sullivan post: AI features "are built on our core
 *     Search ranking and quality systems"; average AI Mode search is "triple
 *     the length"; one in five AI Mode searches use voice, images or documents:
 *     developers.google.com/search/blog/2026/12/the-ai-search-conversation
 *   - AI Mode "has surpassed one billion monthly users"; Gemini 3.5 Flash
 *     default model in AI Mode for everyone globally (May 19 2026):
 *     blog.google/products-and-platforms/products/search/search-io-2026/
 *   - GA4 Generative AI report: Reports > Search Console > Generative AI, needs
 *     Search Console link, impressions/clicks/CTR by page/country/device, data
 *     from May 18 2026, not combined with sessions:
 *     support.google.com/analytics/answer/19061024
 *   NOT stated: an exact sidebar label for the report (Google's help page
 *   gives only the direct link and "Performance reports"), any minimum
 *   impression threshold, re-inclusion time after switching back, AI
 *   Overviews user counts, whether AI Mode has moved past 3.5 Flash.
 *
 * Serverlys facts and where they come from:
 *   - SEO service: technical audit, monthly plain-English reports, no ranking
 *     guarantees, white-hat only: src/app/(en)/seo/_content.tsx.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor, no invented stats.
 */
import type { Article } from "./types";

export const batch20261220Ai: readonly Article[] = [
  {
    slug: "search-console-generative-ai-performance-report",
    title: "Google Search Console now shows your AI Overviews and AI Mode clicks: how to read it",
    seoTitle: "Search Console AI report: AI Overviews and AI Mode clicks",
    description:
      "Search Console's Generative AI performance report now shows clicks and CTR from AI Overviews and AI Mode. How to find it, read it, and use the AI control.",
    category: "AI",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "For most of the last two years, small business owners had no way to see how their website was doing in Google's AI answers. Clicks from AI Overviews were mixed into the normal Search numbers, and nobody could tell whether those AI summaries were sending visitors or quietly keeping them on Google.",
      },
      {
        type: "p",
        text: "That has changed. On **December 1, 2026**, Google [announced](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) that the **Generative AI performance report** in Search Console now shows **clicks and average CTR**, not just impressions, for AI Overviews and AI Mode. The same update adds AI query groups and an **impression share** figure to the Insights report. Both build on the report and the AI-features setting Google rolled out to every website at the end of August. With AI Mode now past [one billion monthly users](https://blog.google/products-and-platforms/products/search/search-io-2026/), this is data worth ten minutes a month.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Open Search Console and find the **Generative AI performance report**. It shows how often your pages were linked in AI Overviews and AI Mode, and since December 1 how many people clicked. A separate setting under **Settings > Search generative AI** decides whether your site can appear there at all. It is on by default, and switching it off means no AI traffic from Google. To earn more AI visibility, do normal SEO well and publish things only you can say.",
      },
      {
        type: "h2",
        id: "what-the-report-shows",
        text: "What does Search Console's AI report show?",
      },
      {
        type: "p",
        text: "The Generative AI performance report shows how often links to your site appeared in Google's AI features, and how many people clicked them. According to [Google's help page](https://support.google.com/webmasters/answer/16984139), it currently covers **AI Overviews and AI Mode** in Google Search, with a matching report for AI features in Discover.",
      },
      {
        type: "p",
        text: "It has three numbers, the same ones you know from the main Performance report:",
      },
      {
        type: "table",
        head: ["Metric", "What Google counts"],
        rows: [
          ["Impressions", "How many times a link to your site was shown to someone in an AI Overview or AI Mode answer"],
          ["Clicks", "How many times someone clicked through to your site from one of those answers"],
          ["CTR", "Clicks divided by impressions"],
        ],
      },
      {
        type: "p",
        text: "You can break those numbers down by **page**, **country**, **device** and **date**. There is a search type filter too: **Web: text-based** covers questions typed into the Google search bar, and **Web: multimodal** covers searches made with images, such as Google Lens or Circle to Search.",
      },
      {
        type: "p",
        text: "Two things are missing, and it helps to know before you go looking. There is **no position metric**, because an AI answer is not a ranked list. And there is **no queries table** in this report. Google shows the searches behind your AI appearances as grouped topics in the Insights report instead, which we cover below.",
      },
      {
        type: "h3",
        text: "What it leaves out",
      },
      {
        type: "ul",
        items: [
          "**The Gemini app.** Google says data from the Gemini app and other non-Search products is not included.",
          "**Search Labs experiments**, which Google describes as still in active development.",
          "**ChatGPT, Perplexity and other assistants.** This is Google's report about Google's features only. Visits from other AI tools show up as referrals in your analytics; our guide to [getting recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search) covers those.",
        ],
      },
      {
        type: "h2",
        id: "timeline",
        text: "How we got here",
      },
      {
        type: "table",
        head: ["Date (2026)", "What Google did"],
        rows: [
          ["May 19", "Made Gemini 3.5 Flash the default model in AI Mode for everyone globally and said AI Mode had passed one billion monthly users ([Google](https://blog.google/products-and-platforms/products/search/search-io-2026/))"],
          ["June 3", "Launched the generative AI performance reports, impressions only, for a subset of sites ([Google](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports))"],
          ["August 31", "Rolled the reports and the new Search generative AI control out to all websites worldwide ([Google](https://support.google.com/webmasters/answer/16908024))"],
          ["December 1", "Added clicks and average CTR, plus AI query groups and impression share in the Insights report ([Google](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights))"],
        ],
      },
      {
        type: "h2",
        id: "how-to-find-it",
        text: "How to find the report, step by step",
      },
      {
        type: "ol",
        items: [
          "Sign in to [Google Search Console](https://search.google.com/search-console/about) and pick your website's property. If you have never set Search Console up, our guide to [why a website is not showing on Google](/blog/website-not-showing-on-google) walks you through verifying it first.",
          "Look for the **Generative AI** report for Search results among the **Performance** reports in the left-hand menu. Google's help page also gives a [direct link](https://search.google.com/search-console/performance/search-analytics/ai) that opens it for whichever property you pick.",
          "Above the chart, switch on **Total clicks**, **Total impressions** and **Average CTR** so you see all three lines.",
          "Set the date range to the last 3 months, then use the tabs under the chart (Pages, Countries, Devices, Dates) to see where the numbers come from.",
          "Click **Export** if you want the chart and table in a spreadsheet. Values shown as `~` or `-` become zeros in the download.",
        ],
      },
      {
        type: "callout",
        title: "Don't see the report?",
        text: "Google says this usually means your property has not had enough impressions in AI features yet. It does not publish a threshold. It can also mean the site has been excluded in Settings, which is the next thing to check.",
      },
      {
        type: "h2",
        id: "how-to-read-it",
        text: "How to read the numbers without fooling yourself",
      },
      {
        type: "p",
        text: "AI numbers behave differently from classic search numbers, so a few rules of thumb help.",
      },
      {
        type: "h3",
        text: "Expect a lower CTR than normal search",
      },
      {
        type: "p",
        text: "An AI answer often satisfies the question on the page, and your link may sit among several. A low CTR on its own is not a problem. What matters is which pages buck the trend. Google's own [optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) suggests looking at the pages with a relatively high CTR and asking what they do differently.",
      },
      {
        type: "h3",
        text: "One site counts once per answer",
      },
      {
        type: "p",
        text: "If an AI Overview links two of your pages, the chart total counts that as **one** impression for your site. In the Pages table, though, each page gets its own impression. So the pages in the table can add up to more than the chart total. That is expected, not a bug.",
      },
      {
        type: "h3",
        text: "These clicks are already in your main report",
      },
      {
        type: "p",
        text: "Google says the generative AI data is [also included](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) in the overall Performance report, under the Web search type. The new report is a separate view, not extra traffic. Don't add the two together.",
      },
      {
        type: "h3",
        text: "Compare periods, not single days",
      },
      {
        type: "p",
        text: "Use the **Compare** option to put the last 28 days next to the 28 days before. Google suggests checking which pages keep earning impressions and clicks consistently and which spike and fade. Be extra careful around core updates: Google's [December 2026 core update](/blog/google-december-2026-core-update) only finished on December 18, so recent swings may have nothing to do with AI. Dates in the report use Pacific Time, and the newest data is preliminary for a few hours.",
      },
      {
        type: "h2",
        id: "impression-share",
        text: "The Insights report: query groups and impression share",
      },
      {
        type: "p",
        text: "The other half of the December update lives in the **Insights** report. In the section called **Queries leading to your site**, Google is adding a **Generative AI features** card. Instead of single searches, it shows groups of similar searches: your top groups, the ones trending up and the ones trending down.",
      },
      {
        type: "p",
        text: "For groups with more than 100 impressions you also get **impression share**. Google [defines it](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) as the percentage of AI responses for that group of searches that included at least one link to your site. It is shown as a band (0–20%, 20–40% and so on) rather than an exact figure.",
      },
      {
        type: "p",
        text: "This is the most useful number for a small business. If you are a bakery and your impression share for \"custom birthday cakes\" sits at 0–20%, AI answers on that topic mostly link somebody else. That tells you where a better page would pay off. Google notes this card is rolling out gradually, starting with a subset of properties, so you may not see it yet.",
      },
      {
        type: "h2",
        id: "ai-setting",
        text: "The Search generative AI setting: what it does",
      },
      {
        type: "p",
        text: "Since August 31, every Search Console property has a switch under **Settings > Search generative AI**. Google's [help page for the control](https://support.google.com/webmasters/answer/16908024) lists three options:",
      },
      {
        type: "table",
        head: ["Option", "What happens"],
        rows: [
          ["Include my site's links and content", "The default. Your pages can be linked in AI Overviews, AI Mode and Discover's AI features and can help ground the answers. You can earn impressions and clicks from them"],
          ["Exclude my site's links and content", "Your links and content stop appearing in those features, your pages are not used as input for the answers, and you get no traffic or impressions from them"],
          ["Inherit control from parent", "A subdomain or folder property follows the setting of the property above it. This is the default when a property has a parent"],
        ],
      },
      {
        type: "p",
        text: "Exclusion usually takes effect within 1–2 days, though Google warns some content can take longer because of caching. If you use a domain property (for example `example.com`), it is the parent of your subdomains, so one change can cover `www`, `shop` and `blog` at once.",
      },
      {
        type: "h3",
        text: "What it does not do",
      },
      {
        type: "ul",
        items: [
          "**It is not a ranking factor.** Google says the control is not used as a ranking or inclusion signal for the rest of Search. Your normal blue-link rankings stay the same.",
          "**It does not stop AI training.** Training is controlled by the `Google-Extended` token in robots.txt, which in turn [does not affect](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) your inclusion in Search. Our post on [whether to block AI crawlers](/blog/should-you-block-ai-crawlers) explains that file in full.",
          "**It does not hide the topic.** Answers built from other sites still appear, and Google notes they may look similar to what you would have said.",
        ],
      },
      {
        type: "h3",
        text: "Should you switch it off?",
      },
      {
        type: "p",
        text: "For almost every small business, no. If a customer asks AI Mode for \"a reliable plumber who can come today\" and your site is excluded, the answer simply links someone else. You lose the citation and gain nothing in return. Exclusion mostly makes sense for publishers whose business is the content itself, and who would rather give up the traffic than have their work summarized.",
      },
      {
        type: "p",
        text: "If you only want to keep specific text out of AI answers, Google offers narrower tools: the `nosnippet` and `max-snippet` rules can keep content on a page from being used as a direct input for AI Overviews and AI Mode. Those also shrink your normal search snippet, so use them on purpose, not by default.",
      },
      {
        type: "callout",
        title: "Check this today",
        text: "Open **Settings > Search generative AI** and confirm it says Include. A web developer, an SEO plugin audit or a past owner of the account may have changed it, and Google's [optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) lists being included as one of the requirements for appearing.",
      },
      {
        type: "h2",
        id: "google-analytics",
        text: "The same data in Google Analytics",
      },
      {
        type: "p",
        text: "If you live in Google Analytics rather than Search Console, there is a [Generative AI report](https://support.google.com/analytics/answer/19061024) there too. Link your Search Console property to GA4, then go to **Reports > Search Console > Generative AI**. It shows the same impressions, clicks and CTR by page, country and device, with data starting May 18, 2026. Google keeps these figures separate from sessions and conversions, and recommends Search Console as the main source for SEO work. New to GA4? Start with our [GA4 guide](/blog/google-analytics-4-guide).",
      },
      {
        type: "h2",
        id: "earn-ai-visibility",
        text: "How to earn more visibility in AI answers",
      },
      {
        type: "p",
        text: "Google's line on this has been consistent all year. Its AI features \"are built on our core Search ranking and quality systems,\" Danny Sullivan [wrote on December 1](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation), so the SEO advice of the last decade still applies. Google's guide adds a few specifics:",
      },
      {
        type: "ol",
        items: [
          "**Be eligible first.** A page must be indexed and allowed to show a snippet, and your site must be included in the AI setting. If pages are missing from Google entirely, fix that first; see [why a website is not showing on Google](/blog/website-not-showing-on-google).",
          "**Say what only you can say.** Google asks for \"non-commodity\" content: first-hand experience, your own photos, your actual policies and process, real answers from your own customers' questions. A page that repeats what ten other sites say gives the AI no reason to link you.",
          "**Organize pages for people.** Clear headings, short paragraphs, one topic per page. Google says you don't need to chop content into chunks or rewrite it \"for AI\".",
          "**Add good images and video.** Google says one in five AI Mode searches use voice, images or documents, and the multimodal filter in the report shows whether yours are being picked up.",
          "**Skip the gimmicks.** Google says you don't need llms.txt files, special AI markup or Markdown copies to appear in Google Search, and that structured data is not required for its AI features (it still helps rich results). Mass-producing pages for every query variation can break its spam policy on scaled content.",
          "**Fix pages with high impressions and low clicks.** Those are pages the AI already trusts. A clearer title, a sharper first paragraph and an obvious next step (call, book, buy) give people a reason to click.",
        ],
      },
      {
        type: "p",
        text: "None of this is guaranteed, and nobody outside Google controls what an AI answer cites. For the wider picture, including ChatGPT and other assistants, read [how to get recommended by ChatGPT and Google's AI answers](/blog/get-recommended-by-chatgpt-and-ai-search) and our [guide to ranking on Google](/blog/how-to-rank-on-google). If you would rather hand it over, our [SEO service](/seo) starts with a technical audit and sends a plain-English report every month, with no ranking guarantees, because nobody can honestly promise those.",
      },
      {
        type: "h2",
        id: "monthly-routine",
        text: "A 10-minute monthly routine",
      },
      {
        type: "ol",
        items: [
          "Check **Settings > Search generative AI** still says Include.",
          "In the Generative AI report, compare the last 28 days with the previous 28. Note total clicks and impressions.",
          "Sort the Pages tab by impressions. Write down the top five and their CTR.",
          "Pick one page with many impressions and a weak CTR and improve its title, intro and call to action.",
          "In Insights, look at the trending-up AI query groups. If one matches a service you offer and you have no page for it, write one.",
        ],
      },
      {
        type: "h2",
        id: "faq",
        text: "Questions people are asking",
      },
      {
        type: "h3",
        text: "Is the report available for my site?",
      },
      {
        type: "p",
        text: "Google says it rolled the report out to all properties worldwide as of August 31, 2026. If you still don't see it, your site probably has too few AI impressions so far, or it has been excluded in Settings.",
      },
      {
        type: "h3",
        text: "Can I see which searches triggered my AI appearances?",
      },
      {
        type: "p",
        text: "Not as individual queries in this report. The Insights report shows them as query groups, with impression share for larger groups, and that card is still rolling out.",
      },
      {
        type: "h3",
        text: "Will excluding my site from AI features hurt my Google rankings?",
      },
      {
        type: "p",
        text: "Google says the control is not a ranking signal for the rest of Search. You would lose AI Overviews and AI Mode traffic, not your normal results. To leave Google Search completely you would need `noindex`, which is a much bigger step.",
      },
      {
        type: "h3",
        text: "Does blocking Google-Extended remove me from AI Overviews?",
      },
      {
        type: "p",
        text: "No. Google says `Google-Extended` does not affect inclusion in Search. It covers training and grounding for products such as the Gemini app. The Search Console setting is what controls AI Overviews and AI Mode.",
      },
      {
        type: "h3",
        text: "Why does the report show impressions but almost no clicks?",
      },
      {
        type: "p",
        text: "Often because the AI answer covered the basics. That still puts your name in front of people. Make the linked page worth the click, with something the summary can't give: availability, photos, details of how you work, a booking button. Questions? Our team is on [support](/support) by email and chat.",
      },
    ],
  },
];
