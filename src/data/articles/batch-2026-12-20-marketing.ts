/**
 * One article published 2026-12-20 (Marketing).
 *
 *   · chatgpt-ads-for-small-business
 *                         "chatgpt ads", "ads in chatgpt", "chatgpt ads for
 *                         small business", "how to advertise on chatgpt",
 *                         "openai ads manager", "chatgpt ads cost",
 *                         "chatgpt ads targeting" (estimated targets, volumes
 *                         not verified). The question is the first H2 and is
 *                         answered in its first two sentences. Covers: what
 *                         launched and when, who sees the ads, formats,
 *                         sign-up, budgets and bidding, targeting, the
 *                         policies (answer independence, sensitive topics,
 *                         privacy, allowed categories), how the approach
 *                         differs from search and social ads, whether a small
 *                         business should test it in 2027, and the organic
 *                         route (being recommended in answers).
 *
 * Linked, not repeated:
 *   - get-recommended-by-chatgpt-and-ai-search (the organic side in depth),
 *   - get-your-products-into-chatgpt-shopping (product feeds / shopping),
 *   - facebook-ads-for-small-business (Meta objectives, pixel, CAPI),
 *   - local-seo-guide, how-to-get-more-google-reviews, how-to-rank-on-google.
 *
 * External facts (all on OpenAI's own pages, checked 2026-12-20):
 *   - Test announced 2026-02-09, US first, logged-in adults on Free and Go;
 *     later UK, Mexico, Brazil, Japan, South Korea; principles: "Ads do not
 *     influence the answers ChatGPT gives you", advertisers have no access to
 *     chats, no ads near "health, mental health or politics", no ads to
 *     accounts that say or are predicted to be under 18:
 *     openai.com/index/testing-ads-in-chatgpt/
 *   - Self-serve Ads Manager (beta) and CPC bidding announced 2026-05-05,
 *     "of all sizes", agency + technology partners, Conversions API and pixel:
 *     openai.com/index/new-ways-to-buy-chatgpt-ads/
 *   - 2026-10-21: 26 more countries, 89 in total, over 100,000 advertisers
 *     (OpenAI's own figure), ads only on Free and Go, ads.openai.com:
 *     openai.com/index/chatgpt-ads-expands-26-new-countries/
 *   - 2026-10-05: visual ad format test during image generation (US),
 *     Negative Phrases for qualifying advertisers:
 *     openai.com/index/new-chatgpt-ads-format-and-measurement/
 *   - Formats (below the response, name, favicon, 50-char headline, 100-char
 *     description, image or 4-6 image carousel, product-feed ads), billing per
 *     view or valid click, context hints "are not exact-match keywords",
 *     personalization signals, reporting metrics, UTM parameters, no ads on
 *     Plus/Pro/Business: help.openai.com/en/articles/20001207
 *   - Beta status after a February-April pilot, account review before ads
 *     serve, verification, budgets, creating an account in an unsupported
 *     country does not give access: help.openai.com/en/articles/20001220
 *   - Objectives Views / Clicks / Conversions; daily vs campaign-total
 *     budget; standard minimum daily budget per billing currency (the USD
 *     figure is NOT quoted in text: no prices rule); "doesn't require an
 *     upfront spending commitment"; location targeting below country level
 *     (states/regions, cities, markets, postal codes where available); new
 *     self-serve accounts may be limited to their home country:
 *     help.openai.com/en/articles/20001210
 *   - US listed as Available; advertiser legal entity must be based in an
 *     available country: help.openai.com/en/articles/20001245
 *   - User controls (turn off personalization, hide/report, About this ad,
 *     clear ad data), aggregated non-identifying reporting, Plus/Pro/
 *     Business/Enterprise/Edu ad-free, ads-free option for Free users with
 *     lower limits, political ads not allowed:
 *     help.openai.com/en/articles/20001047
 *   - Ad policies (updated 2026-12-09, v1.8): launch categories include
 *     local services; finance/legal/healthcare only when pre-approved;
 *     prohibited list; truthful claims; landing page may not link to
 *     Instagram or straight into messaging chats: openai.com/policies/ad-policies/
 *   Not used: OpenAI's partner case-study percentages (brand results, not
 *   small-business benchmarks), the suggested starting CPC bid and the
 *   minimum budget amount (prices).
 *
 * Serverlys facts and where they come from:
 *   - SEO Starter includes Google Business Profile optimization and local SEO:
 *     src/data/seo-plans.ts. Paid ads are in no /seo or /marketing plan
 *     (src/app/(en)/marketing/_content.tsx), so the article does not offer
 *     ad management.
 *   - Website design service: src/app/(en)/website-design.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No competitor disparaged, no invented stats, no prices in text.
 */
import type { Article } from "./types";

export const batch20261220Marketing: readonly Article[] = [
  {
    slug: "chatgpt-ads-for-small-business",
    title: "ChatGPT ads for small business: what to know before you test them in 2027",
    seoTitle: "ChatGPT ads for small business: what to know in 2027",
    description:
      "ChatGPT ads are open to businesses through OpenAI's self-serve Ads Manager: who sees them, how targeting works, the rules, and whether to test them.",
    category: "Marketing",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "In 2026, ChatGPT became an advertising channel. OpenAI started [testing ads in ChatGPT](https://openai.com/index/testing-ads-in-chatgpt/) in the United States in February, opened a [self-serve Ads Manager](https://openai.com/index/new-ways-to-buy-chatgpt-ads/) to businesses \"of all sizes\" in May, and in October said ChatGPT Ads had [expanded to 89 countries](https://openai.com/index/chatgpt-ads-expands-26-new-countries/), with more than 100,000 advertisers having used the platform. On December 9, OpenAI updated its [ad policies](https://openai.com/policies/ad-policies/) again, and \"local services\" is one of the categories ads are open to.",
      },
      {
        type: "p",
        text: "So if you run a small business, the question is now real: should you spend part of next year's marketing budget on ads inside ChatGPT? This guide sets out what OpenAI itself says about how the ads work, who sees them, what they cost to start, the rules, and a sensible way to decide. Every fact here comes from OpenAI's own pages, linked as we go.",
      },
      { type: "h2", id: "can-small-businesses-advertise-on-chatgpt", text: "Can a small business advertise on ChatGPT?" },
      {
        type: "p",
        text: "Yes. Any business whose legal entity is based in a supported country, which includes the United States, can sign up at ads.openai.com, create campaigns and pay per view or per click, with no upfront spending commitment. The ads show below ChatGPT's answers to people on the Free and Go plans, never to paying Plus, Pro or Business users, and OpenAI says they do not change what ChatGPT answers.",
      },
      {
        type: "p",
        text: "OpenAI still calls the program a **beta**. Its [advertiser FAQ](https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers) says that after a February to April pilot, access is growing through self-serve sign-up, and that delivery, inventory, ad formats and buying options will keep changing. Treat it as a new channel that works today, not a finished one.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "ChatGPT ads are live for US businesses through a self-serve Ads Manager. They appear under answers for Free and Go users, they are labeled, and you pay per view, per click or for conversions. You describe the conversations you want to appear in with \"context hints\", not exact keywords, and you can target down to states, cities or postal codes where available. Health, finance and legal ads need OpenAI's approval first, and some categories are banned. If your local SEO, Google Business Profile and website are already in good shape, a small, carefully tracked test in 2027 is reasonable. If they are not, fix those first: they also decide whether ChatGPT recommends you for free.",
      },
      { type: "h2", id: "who-sees-chatgpt-ads", text: "Who sees ChatGPT ads, and where they appear" },
      {
        type: "p",
        text: "According to OpenAI's [ads and privacy help page](https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt), ads can appear for users on the **Free** and **Go** plans. Plus, Pro, Business, Enterprise and Edu accounts do not get ads, and Free users can choose an ads-free option that comes with lower usage limits. OpenAI also says it does not show ads to accounts that tell it, or that it predicts, belong to someone under 18.",
      },
      {
        type: "p",
        text: "The ad itself sits **below ChatGPT's response**, labeled as sponsored and visually separate from the answer. OpenAI's [overview for advertisers](https://help.openai.com/en/articles/20001207-chatgpt-ads-overview-for-advertisers) describes what an ad contains:",
      },
      {
        type: "ul",
        items: [
          "Your business name and favicon (the small icon of your website).",
          "A headline of up to 50 characters and a description of up to 100 characters.",
          "A landing page on your website.",
          "Either a single image (square, or a wide hero image that is still rolling out) or a carousel of 4 to 6 square images.",
          "Online stores can also run **product-feed ads**, built from a product catalog, as a single product or a product carousel.",
        ],
      },
      {
        type: "p",
        text: "In October, OpenAI also began [testing a visual ad format](https://openai.com/index/new-chatgpt-ads-format-and-measurement/) shown while ChatGPT generates images, with a small group of US advertisers. For most small businesses, the text-and-image ad under an answer is the format that matters today.",
      },
      { type: "h2", id: "how-targeting-works", text: "How ChatGPT ad targeting works" },
      {
        type: "p",
        text: "This is the part that feels most different from other ad platforms. You do not bid on exact keywords. Instead, each ad group has **context hints**: a plain description of the conversations, topics or keywords your ad is relevant to. OpenAI is direct about what they are not: context hints \"are not exact-match keywords and do not guarantee delivery in specific conversations.\"",
      },
      {
        type: "p",
        text: "To decide where an ad appears, OpenAI's system also reads your **landing page, headline and ad copy**, and, for users who have ad personalization turned on, some signals from their wider use of ChatGPT. That means your landing page is part of your targeting. A vague page about \"quality services\" gives the system little to match. A page that clearly says \"emergency water heater repair in Tampa, same-day appointments\" gives it a lot.",
      },
      {
        type: "p",
        text: "For a local business, the useful control is **location**. OpenAI's [campaign setup guide](https://help.openai.com/en/articles/20001210-creating-campaigns-for-chatgpt-ads) says that beyond countries you can target states or regions, cities, markets and postal codes where they are available. Two details to know: you must explicitly include the United States if you only want US delivery, and new self-serve accounts may at first be limited to their home country.",
      },
      { type: "h2", id: "sign-up-and-budget", text: "How to sign up, and what it costs to start" },
      {
        type: "p",
        text: "Small businesses buy through the self-serve **Ads Manager** at ads.openai.com. Larger advertisers can also go through agency or technology partners. The [availability page](https://help.openai.com/en/articles/20001245-ads-manager-availability) lists the US as available and says the legal entity that advertises and is billed must be based in a listed country. Creating an account in an unsupported country only puts you on a list to be notified.",
      },
      {
        type: "ol",
        items: [
          "**Create your account** at ads.openai.com and add a payment method. Unverified accounts may not serve, so complete verification when Ads Manager asks.",
          "**Choose an objective.** The options are Views (you pay per thousand impressions), Clicks (you pay per valid click) or Conversions (optimized for an action such as a lead or purchase, still billed per click or impression, not per conversion).",
          "**Set a budget.** Pick a daily budget, which is an average over a seven-day period, or a campaign-total budget, which is the stricter cap. OpenAI publishes a standard minimum daily budget for each billing currency in its campaign guide, and says opening an account needs no upfront commitment.",
          "**Pick locations and dates.** Add the country, then narrow to the state, city or postal codes you serve.",
          "**Create an ad group** with context hints that describe the conversations you want, in your customers' words.",
          "**Write the ad** (headline, description, image) and point it at a specific landing page, not your homepage.",
          "**Wait for review.** OpenAI says ads \"must be reviewed before they can serve\". Ads Manager shows Serving or Not serving.",
        ],
      },
      {
        type: "p",
        text: "OpenAI's FAQ is honest that there are **no published benchmarks** for what good performance looks like across industries. Nobody can tell you today what a lead from ChatGPT ads will cost a plumber in Ohio. That is the main reason to start small.",
      },
      { type: "h2", id: "openai-ad-rules", text: "The rules: what OpenAI promises users, and what it won't run" },
      {
        type: "p",
        text: "OpenAI has put a lot in writing about how ads behave. These promises matter to advertisers too, because they shape where your ad can and cannot appear:",
      },
      {
        type: "table",
        head: ["Rule", "What OpenAI says", "What it means for you"],
        rows: [
          ["Answers stay independent", "\"Ads do not influence the answers ChatGPT gives you\"", "Buying ads will not get you recommended in the answer itself"],
          ["Ads are labeled", "Ads are labeled and kept separate from the answer", "Your ad competes for attention below the answer, not inside it"],
          ["Sensitive topics", "No ads near personal health, mental health or politics; political ads are not allowed", "Some conversations will never carry ads, whatever your context hints say"],
          ["Privacy", "Advertisers do not get chats, history, memories or personal details, only aggregated, non-identifying results", "You see views, clicks, spend and conversions, never who the person was or what they asked"],
          ["User controls", "Users can turn off personalization, hide or report ads, see why they got an ad, and clear ad data", "A weak or misleading ad can be hidden and reported"],
          ["Under 18", "No ads to accounts identified or predicted as under 18", "Youth-focused offers have a smaller audience here"],
        ],
      },
      {
        type: "p",
        text: "The [ad policies](https://openai.com/policies/ad-policies/) also limit **what** can be advertised. At this stage, ads are mainly open to lifestyle and household goods, local services, travel and experiences, and digital products or education. Financial and legal services and healthcare are allowed only on a limited basis with OpenAI's pre-approval (legal services only for licensed professionals in the US). Banned outright are categories such as adult content, alcohol and tobacco, gambling with limited exceptions, recreational drugs, individual job and housing listings, political content and unsubstantiated wellness claims.",
      },
      {
        type: "p",
        text: "Two policy details catch small businesses out. Ads must be truthful, with no unfounded claims about pricing or results. And your landing page cannot link to Instagram, or send people straight into a messaging chat or group, so \"DM us to book\" campaigns need a real page on your own website. If you do not have one, that is the first job: see our [website design service](/website-design) or build a simple booking page yourself.",
      },
      { type: "h2", id: "compared-with-google-and-meta", text: "How ChatGPT ads compare with search and social ads" },
      {
        type: "p",
        text: "Each platform reaches people at a different moment, and none of them replaces the others. Here is the difference in approach, in plain terms:",
      },
      {
        type: "table",
        head: ["", "Search ads", "Social ads (Facebook, Instagram)", "ChatGPT ads"],
        rows: [
          ["The moment", "Someone types a search", "Someone scrolls a feed", "Someone is in a conversation, often comparing options or planning"],
          ["How you target", "Keywords and locations", "Audiences, interests and locations", "Context hints, your landing page, and locations"],
          ["Where the ad sits", "Among the search results", "Between posts and stories", "Below the AI's answer"],
          ["Maturity", "Many years of tools and benchmarks", "Many years of tools and benchmarks", "Beta, no published benchmarks, features still being added"],
          ["Best first use", "Customers already looking for your service", "Building demand and retargeting", "Testing whether people researching your type of service will click"],
        ],
      },
      {
        type: "p",
        text: "The practical lesson: ChatGPT ads are closest to search ads in **intent** (people are asking about something), but closer to social ads in **control** (you describe the situation rather than buy a list of exact words). If you already run Meta campaigns, many habits carry over, especially tracking. Our guide to [Facebook ads for small business](/blog/facebook-ads-for-small-business) covers objectives, the pixel and the Conversions API; ChatGPT ads offer a pixel and a Conversions API too, plus UTM tags on your landing page links.",
      },
      { type: "h2", id: "should-you-test-in-2027", text: "Should a small business test ChatGPT ads in 2027?" },
      {
        type: "p",
        text: "It depends less on ChatGPT and more on what you already have in place. A quick way to decide:",
      },
      {
        type: "table",
        head: ["Your situation", "Suggested move"],
        rows: [
          ["No website, or a homepage only, and few reviews", "Skip ads for now. Build the site, the Google Business Profile and reviews first"],
          ["Good local SEO, steady search and social ads, clear service pages", "Run a small test with a fixed campaign-total budget"],
          ["Online store with a product catalog", "Look at product-feed ads, and make sure your products can appear in ChatGPT shopping results"],
          ["Health, finance or legal business", "Expect a pre-approval step, and check whether OpenAI is accepting applications in your category"],
          ["Adult, alcohol, gambling, cannabis or political offers", "Not eligible under the current policies"],
        ],
      },
      {
        type: "p",
        text: "If you do test, set it up so the result means something:",
      },
      {
        type: "ul",
        items: [
          "**Use a campaign-total budget**, not just a daily one, so you know exactly what the test can cost.",
          "**Send each ad to one focused landing page** that names the service, the area and the next step. Remember it also feeds the targeting.",
          "**Add UTM tags** to the landing page link and set up conversion tracking, so ChatGPT visitors show up separately in your analytics.",
          "**Write context hints in your customers' words**: \"my AC is blowing warm air\", \"best place for a birthday cake near me\", not your internal service names.",
          "**Give it a few weeks** and compare cost per lead with your search and social campaigns before you scale. OpenAI says delivery and spend can fluctuate during the beta.",
          "**Read the report for what it is**: views, clicks, spend, click-through rate and conversions, in aggregate. You will not see the questions people asked.",
        ],
      },
      { type: "h2", id: "the-organic-alternative", text: "The free alternative: being recommended in the answer" },
      {
        type: "p",
        text: "OpenAI's own rule cuts both ways. Ads do not influence the answers, so **the answer itself cannot be bought**. When someone asks ChatGPT for a good roofer or a bakery that does custom cakes, the businesses it names in the answer are there because of what it can find and trust about them on the web.",
      },
      {
        type: "p",
        text: "That is the same groundwork that makes ads work: a fast website with a clear page for each service and area, accurate business details everywhere, real reviews, and being mentioned by other sites. We cover the full method in [how to get recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search). For stores, see [how to get your products into ChatGPT Shopping](/blog/get-your-products-into-chatgpt-shopping). For local businesses, the [local SEO guide](/blog/local-seo-guide) and [how to get more Google reviews](/blog/how-to-get-more-google-reviews) are the best place to start.",
      },
      {
        type: "p",
        text: "If you would rather hand that groundwork to someone, our [SEO plans](/seo) include local SEO and Google Business Profile optimization. We do not run paid ad campaigns in those plans, so a ChatGPT ads test stays in your hands, built on a site that is ready for it.",
      },
      { type: "h2", id: "faq", text: "ChatGPT ads: common questions" },
      { type: "h3", text: "Are ChatGPT ads available in the US?" },
      {
        type: "p",
        text: "Yes. The US was the first market and is listed as available for self-serve Ads Manager. OpenAI says ChatGPT Ads reached 89 countries in October 2026, and its help center keeps the current country list.",
      },
      { type: "h3", text: "Can I pay to have ChatGPT recommend my business?" },
      {
        type: "p",
        text: "No. OpenAI says ads do not influence ChatGPT's answers. An ad appears below the answer and is labeled as sponsored. Being named in the answer depends on your website, reviews and reputation across the web.",
      },
      { type: "h3", text: "Do paying ChatGPT users see ads?" },
      {
        type: "p",
        text: "No. Ads appear only for Free and Go users. Plus, Pro, Business, Enterprise and Edu accounts are ad-free, and accounts identified as under 18 do not see ads.",
      },
      { type: "h3", text: "Will advertisers see what people typed?" },
      {
        type: "p",
        text: "No. OpenAI says advertisers do not get access to chats, chat history, memories or personal details, only aggregated performance data such as views and clicks. If a user sends a message directly to an advertiser, that message is visible to the advertiser.",
      },
      { type: "h3", text: "Is there a minimum budget?" },
      {
        type: "p",
        text: "There is a standard minimum daily budget per billing currency, listed in OpenAI's [campaign setup guide](https://help.openai.com/en/articles/20001210-creating-campaigns-for-chatgpt-ads), and campaign-total budgets have their own minimum. There is no upfront spending commitment to open an account, and charges are based on actual delivery.",
      },
      {
        type: "p",
        text: "If you would rather put next year's budget into search and local visibility first, our [marketing plans](/marketing) are built on our SEO plans. Questions about getting your website ready for ads or AI search? Ask us through [support](/support), by email or ConvoAI chat.",
      },
    ],
  },
];
