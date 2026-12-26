/**
 * One article published 2026-12-26 (Marketing).
 *
 *   · google-ads-for-small-business
 *                         "Google Ads for small business", "is Google Ads
 *                         worth it for small business", "how much should a
 *                         small business spend on Google Ads", "Google Ads
 *                         daily budget" (estimated targets, volumes not
 *                         verified). Answered in the first two paragraphs.
 *
 * Linked, not repeated:
 *   - facebook-ads-for-small-business, chatgpt-ads-for-small-business (the
 *     other ad channels), small-business-marketing-budget-2027 (total budget),
 *     google-analytics-4-guide, conversion-rate-optimization,
 *     google-business-profile-setup, how-to-rank-on-google,
 *     get-leads-without-angi-or-homeadvisor, contact-form-guide.
 *
 * External facts (Google Ads Help, support.google.com/google-ads/answer/…,
 * all read 2026-12-26):
 *   - Auction, six factors, "often less" than your bid: 6366577.
 *   - Quality Score 1-10, three components, "not an input in the ad auction":
 *     6167118.
 *   - Campaign types; Performance Max may be the only option shown until you
 *     choose no goal's guidance: 2567043. Performance Max inventory, brand
 *     exclusions and negative keywords, exact match priority: 10724817.
 *   - Local Services Ads moving into Google Ads as Performance Max with
 *     pay-per-lead goals; phases Aug 2026 / late 2026 / 2027: 17213585;
 *     eligibility, keywordless: 17325249; new ones cannot be created directly
 *     in Google Ads "at this time": 17325352.
 *   - Match types and syntax, broad is the default, use Smart Bidding with
 *     broad: 7478529. Negatives need plurals and synonyms, not misspellings:
 *     2453972. Search terms report path: 2472708.
 *   - Budgets: 2x daily, 30.4x monthly, $10 -> $20 / $304 example, Google
 *     covers the difference: 10486637.
 *   - AI Max on by default in new Search campaigns, with text customization
 *     and final URL expansion on: 15909989. Turning off text customization
 *     also turns off URL expansion: 16230205.
 *   - Search partners included by default: 1722047. Display Network checkbox in
 *     Search setup: 9510373 (the page does not say it is ticked by default, so
 *     neither does the article).
 *   - Presence or Interest is the default location option: 1722038.
 *   - Auto-apply on/off at account level: 10279006.
 *   - Keyword Planner needs billing details entered: 7337243; top of page bid
 *     low/high = 20th/80th percentile: 3022575.
 *   - Conversion sources, primary vs secondary, GA import 24-48 h: 1722022.
 *   - Sign-up, account without a campaign: 6366720.
 *   - Smart Bidding strategies: 7065882.
 * No CPC averages are quoted. The $6 click, 5%, 1 in 3 and $400 figures are
 * labelled as a made-up example.
 *   Check: 20*30.4=608; 608/6=101; 101*5%=5; /3=1.7; 6/.05=120; 120*3=360;
 *   break-even click = 400*(1/3)*.05 = 6.67.
 *
 * Serverlys facts: paid ads are not part of the SEO service (src/data/llms.ts,
 * src/data/seo-plans.ts); one social plan lists ads setup only
 * (src/data/social-plans.ts). The article makes no offer to manage ads and
 * discusses no plan or price, so no plan screenshot is used.
 */
import type { Article } from "./types";

export const batch20261226Marketing: readonly Article[] = [
  {
    slug: "google-ads-for-small-business",
    title: "Google Ads for small business: how to start without wasting your budget",
    seoTitle: "Google Ads for small business: a starter guide",
    description:
      "How Google Ads works for a small business: when it pays, which campaign to pick, keywords, daily budget limits, tracking, and the defaults to check first.",
    category: "Marketing",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "Google Ads can work well for a small business when people already search for what you sell, each new customer is worth clearly more than the clicks it takes to win one, and you can track which clicks turn into calls, forms or sales. If those three things are true, start with one Search campaign, a short list of specific keywords, one service area and a budget you can afford to spend while you learn.",
      },
      {
        type: "p",
        text: "If they are not true yet, wait. Ads do not fix a weak offer or a page that does not convert. Details here come from Google's help pages, checked in December 2026.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Set up conversion tracking first. Run one Search campaign on phrase and exact match keywords. Work out the most you can afford per click. Review the settings that widen your reach. Read the search terms report every week and add negative keywords.",
      },
      { type: "h2", id: "how-the-auction-works", text: "How the Google Ads auction works" },
      {
        type: "p",
        text: "Every search triggers a new auction, and the highest bid does not automatically win. Google's page on [how the auction works](https://support.google.com/google-ads/answer/6366577) lists six factors:",
      },
      {
        type: "ul",
        items: [
          "**Your bid:** the most you will pay for a click. You often pay less.",
          "**The quality of your ad and landing page:** how relevant and useful they are to that searcher.",
          "**Your ad assets:** extras such as phone numbers and links to specific pages.",
          "**Ad Rank thresholds:** minimum quality levels an ad must meet to appear.",
          "**Context:** the search words, location, device and time.",
          "**Competition:** how close the other advertisers are.",
        ],
      },
      {
        type: "p",
        text: "So a relevant ad and page can beat a bigger bidder at a lower price. The 1 to 10 [Quality Score](https://support.google.com/google-ads/answer/6167118) you see beside each keyword is a diagnostic tool, Google says, not an input in the auction.",
      },
      { type: "h2", id: "is-it-worth-it", text: "When Google Ads is worth it, and when it is not" },
      {
        type: "table",
        head: ["Good fit", "Poor fit for now"],
        rows: [
          ["People search for your service by name (\"emergency electrician\", \"bookkeeper for contractors\")", "Nobody searches for it yet because the idea is new"],
          ["One customer brings solid profit or repeat work", "Low-margin sales where one click could eat the profit"],
          ["You answer the phone and reply to forms quickly", "Leads wait days for a reply"],
          ["You can fund a test for a month or two", "The money is needed for rent or payroll"],
        ],
      },
      {
        type: "p",
        text: "If people need to see your product before they want it, [Facebook ads](/blog/facebook-ads-for-small-business) may suit you better, and we also cover the newer [ChatGPT ads](/blog/chatgpt-ads-for-small-business). Local businesses should complete their free [Google Business Profile](/blog/google-business-profile-setup) first.",
      },
      { type: "h2", id: "estimate-your-costs", text: "Estimate your costs before you spend" },
      {
        type: "p",
        text: "We won't quote an average cost per click, because it varies too much by trade, city and season to help you. Keyword Planner gives you figures for your own keywords. It is free, although you have to [enter billing information](https://support.google.com/google-ads/answer/7337243) before you can use it.",
      },
      {
        type: "ol",
        items: [
          "Create your Google Ads account. Google's [sign-up guide](https://support.google.com/google-ads/answer/6366720) says you can do this without a campaign, but screens vary, so look carefully for that option.",
          "Open **Tools**, then **Keyword Planner**, then **Discover new keywords**.",
          "Enter two or three services in a customer's words, and set the location to the area you serve.",
          "Note the two **top of page bid** columns. Google [defines them](https://support.google.com/google-ads/answer/3022575) as roughly the 20th and 80th percentile of what advertisers have paid for the top of the page.",
          "Do the sums below with the high figure first.",
        ],
      },
      { type: "h3", text: "A worked example (made-up numbers)" },
      {
        type: "p",
        text: "These figures are invented to show the method, not benchmarks. A fictional repair company sees about $6 a click in the planner. It assumes 5 in 100 visitors get in touch, one in three of those becomes a customer, and a job brings $400 in profit before advertising.",
      },
      {
        type: "table",
        head: ["Step", "Sum", "Example result"],
        rows: [
          ["Monthly limit", "$20 × 30.4", "$608"],
          ["Clicks", "$608 ÷ $6", "About 101"],
          ["Leads", "101 × 5%", "About 5"],
          ["Cost per lead", "$6 ÷ 5%", "$120"],
          ["Cost per customer", "$120 × 3", "$360"],
          ["Profit left per job", "$400 − $360", "$40"],
          ["Break-even click price", "$400 ÷ 3 × 5%", "About $6.67"],
        ],
      },
      {
        type: "p",
        text: "The last row matters most. This business loses money once clicks average more than about $6.67, so at $6 it has very little room. It could improve the page, win more of its leads, or advertise a more profitable service. Replace every number with your own.",
      },
      { type: "h2", id: "choose-a-campaign-type", text: "Choose a campaign type: Search first" },
      {
        type: "p",
        text: "Of Google's [campaign types](https://support.google.com/google-ads/answer/2567043), three matter to most small businesses.",
      },
      {
        type: "table",
        head: ["Type", "Where it shows", "What you control", "Best for"],
        rows: [
          ["Search", "Text ads on Google results", "Keywords, ads, landing page", "Most first campaigns"],
          ["Performance Max", "Search, YouTube, Display, Discover, Gmail and Maps", "Goals, creative, search themes, exclusions", "Accounts with reliable conversion data"],
          ["Local Services Ads", "Google Search and Maps", "Service types, areas, hours", "Eligible local services that want to pay per lead"],
        ],
      },
      { type: "h3", text: "Search" },
      {
        type: "p",
        text: "Search reaches people who are looking for what you sell and shows you many of the words they typed, so it is the easiest type to learn from. If the setup screen offers only Performance Max, Google says to choose **Create a campaign without a goal's guidance** to reveal the other types.",
      },
      { type: "h3", text: "Performance Max" },
      {
        type: "p",
        text: "[Performance Max](https://support.google.com/google-ads/answer/10724817) covers all of Google's ad space from one campaign and lets automation decide who sees what. It optimizes toward the conversions you define, so it is only as good as your tracking. Add it once your tracking has proven itself.",
      },
      { type: "h3", text: "Local Services Ads are moving" },
      {
        type: "p",
        text: "With Local Services Ads you pay for leads, such as calls, instead of clicks. In 2026 Google began [moving them into Google Ads](https://support.google.com/google-ads/answer/17213585) as Performance Max campaigns with pay-per-lead goals. The first phase started in August with selected US home services, including plumbing, HVAC and house cleaning, and the remaining categories are due in 2027. They use your service types and areas, not keywords.",
      },
      {
        type: "p",
        text: "For now, Google says you [cannot create a new pay-per-lead campaign](https://support.google.com/google-ads/answer/17325352) directly inside Google Ads, so new advertisers still start from the Local Services page. You also need an eligible category and a verified Business Profile. Our guide to [getting leads without Angi or HomeAdvisor](/blog/get-leads-without-angi-or-homeadvisor) has other options.",
      },
      { type: "h2", id: "keywords-and-match-types", text: "Keywords, match types and negatives" },
      {
        type: "p",
        text: "Start with 10 to 20 keywords that describe a service someone is ready to buy. \"Water heater repair\" is better than \"water heater\", which also attracts parts shoppers. Give each group of related keywords its own ad and page.",
      },
      {
        type: "p",
        text: "The punctuation around a keyword sets its [match type](https://support.google.com/google-ads/answer/7478529), which controls how loosely Google can interpret it:",
      },
      {
        type: "table",
        head: ["Match type", "How you type it", "Ads may show on"],
        rows: [
          ["Broad (the default)", "`water heater repair`", "Searches related to the keyword, even without its direct meaning"],
          ["Phrase", "`\"water heater repair\"`", "Searches that include the meaning of the keyword"],
          ["Exact", "`[water heater repair]`", "Searches with the same meaning or intent"],
        ],
      },
      {
        type: "p",
        text: "Use phrase and exact match to begin with. Google says broad match should be used with Smart Bidding, its automated bidding for conversions, and a new account has little conversion history to work from. Test broad match later, once your tracking is dependable.",
      },
      { type: "h3", text: "Negative keywords" },
      {
        type: "p",
        text: "Negative keywords block searches you do not want. Common starters are `jobs`, `salary`, `training`, `free`, `DIY`, `used`, and services or towns you do not cover. Skip `free` if you advertise free estimates. Google's [negative keyword rules](https://support.google.com/google-ads/answer/2453972) have a catch: they handle misspellings for you but not plurals or synonyms. Blocking `flowers` still lets `red flower` through, so add both forms.",
      },
      { type: "h2", id: "daily-budget", text: "Set a daily budget, and know what Google can really charge" },
      {
        type: "p",
        text: "You set an **average** daily budget, not a hard cap for each day. Google's [spending limits](https://support.google.com/google-ads/answer/10486637) for most campaigns are:",
      },
      {
        type: "ul",
        items: [
          "**On any one day:** up to 2 times your average daily budget.",
          "**In a month:** up to 30.4 times your average daily budget, which is 365 days divided by 12.",
        ],
      },
      {
        type: "p",
        text: "So $20 a day can mean $40 on a busy Tuesday, but not more than $608 over a full month. If ads run past a limit, Google says it covers the difference. A campaign scheduled only for weekdays still aims for the full 30.4 days of budget.",
      },
      {
        type: "p",
        text: "Work backward: for $450 a month, divide by 30.4 and set about $14.80 a day. The limits apply **per campaign**, so two campaigns at $20 can spend twice as much. To see how ads fit your wider spending, use our [2027 marketing budget guide](/blog/small-business-marketing-budget-2027).",
      },
      { type: "h2", id: "conversion-tracking", text: "Set up conversion tracking before you launch" },
      {
        type: "p",
        text: "A conversion is an action that matters to you. Google's [conversion guide](https://support.google.com/google-ads/answer/1722022) covers websites, phone calls, apps and offline sales. For a typical service business:",
      },
      {
        type: "ol",
        items: [
          "**Track completed forms,** ideally by counting visits to a thank-you page. Our [contact form guide](/blog/contact-form-guide) covers building one.",
          "**Track calls** from your ads and from the number on your website. Set a minimum call length so wrong numbers are not counted.",
          "**Choose the source.** You can install the Google tag or import key events from Google Analytics. After you link the two accounts, events can take 24 to 48 hours to appear. Our [GA4 guide](/blog/google-analytics-4-guide) covers the basics.",
          "**Mark only real leads and sales as primary.** Bidding optimizes toward primary actions. Set softer signals, such as a page view, to secondary.",
          "**Send a test** form and make a test call before you spend anything.",
        ],
      },
      {
        type: "p",
        text: "Then keep a simple list of leads and whether each became a customer. Google Ads can count leads, but only you know which ones paid.",
      },
      { type: "h2", id: "landing-page", text: "Send clicks to a page that matches the ad" },
      {
        type: "p",
        text: "Someone who searched for water heater repair should land on a page about exactly that, with:",
      },
      {
        type: "ul",
        items: [
          "A headline that repeats the service and the area you cover.",
          "One main action, visible without scrolling: call, book or request a quote.",
          "Proof, such as real reviews, licenses and photos of your own work, plus plain answers on price and timing.",
          "A short form, and a phone number that can be tapped on mobile.",
          "Fast loading on a phone.",
        ],
      },
      {
        type: "p",
        text: "In the example above, going from 5 to 7 leads per 100 visitors would cut the cost per lead from $120 to about $86 without touching a bid. See [conversion rate optimization](/blog/conversion-rate-optimization) for what to test first.",
      },
      { type: "h2", id: "settings-to-review", text: "Settings to review before you publish" },
      {
        type: "p",
        text: "Google recommends several of these settings, and they can suit larger accounts. On a small first budget, narrower reach is usually better.",
      },
      {
        type: "table",
        head: ["Setting", "What Google says", "Suggested start for a small budget"],
        rows: [
          ["AI Max for Search", "[On by default](https://support.google.com/google-ads/answer/15909989) in new Search campaigns, including text customization and final URL expansion", "Turn it off for the first month, then test it"],
          ["Search partners", "[Included by default](https://support.google.com/google-ads/answer/1722047); clicks there \"may not always reflect highly targeted traffic\"", "Uncheck it"],
          ["Display Network", "A [checkbox](https://support.google.com/google-ads/answer/9510373) in Search setup that extends ads to other sites", "Make sure it is unchecked"],
          ["Location options", "Default is [Presence or Interest](https://support.google.com/google-ads/answer/1722038), which includes people interested in your area", "Choose Presence if you only serve people who are there"],
          ["Auto-apply recommendations", "Can be [turned on or off](https://support.google.com/google-ads/answer/10279006) at any time for the account", "Keep it off and review suggestions yourself"],
        ],
      },
      {
        type: "p",
        text: "AI Max deserves the closest look. It broadens which searches you match, can write ad text from your site, and can send clicks to a page you did not choose, so it is harder to tell what is working. If you keep it on, turning off text customization also [turns off final URL expansion](https://support.google.com/google-ads/answer/16230205).",
      },
      { type: "h2", id: "first-30-days", text: "Your first 30 days: a checklist" },
      {
        type: "ul",
        items: [
          "**Before launch:** test conversions, review the settings above and add starter negatives.",
          "**Days 1 to 3:** confirm ads are approved and showing. Watch spend, not results.",
          "**End of week 1:** open **Campaigns**, then **Insights and reports**, then **Search terms**. The [search terms report](https://support.google.com/google-ads/answer/2472708) shows what people typed, though rare searches are left out for privacy. Add negatives.",
          "**Week 2:** pause keywords that attract the wrong people.",
          "**Week 3:** review your leads. Were they the right customers, in the right area?",
          "**Day 30:** calculate cost per lead and cost per customer. Compare them with your break-even figures.",
        ],
      },
      {
        type: "p",
        text: "With only a few leads, one more or fewer is chance, not a trend. If the searches are wrong, work on keywords. If they are right but few people get in touch, work on the page. If both are fine and the sums still fail, stop and use the money elsewhere.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Splitting a small budget** across several campaigns.",
          "**Accepting every recommendation** to raise the optimization score. The score is not your profit.",
          "**Missing calls.** Schedule ads for the hours you can answer.",
          "**Letting an agency own the account.** Create it yourself and give others access.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How much should a small business spend on Google Ads?" },
      {
        type: "p",
        text: "Enough to buy a meaningful number of clicks on your own keywords, and no more than you can afford to lose while testing. Work out what around 100 clicks would cost at the Keyword Planner bids. If that does not fit your month, narrow the area or the service instead of spreading the budget thin.",
      },
      { type: "h3", text: "Can Google charge more than my daily budget?" },
      {
        type: "p",
        text: "Yes, on a single day. For most campaigns the limit is twice your average daily budget in a day, and 30.4 times that budget in a month.",
      },
      { type: "h3", text: "How long does Google Ads take to work?" },
      {
        type: "p",
        text: "Clicks can start soon after your ads are approved, but allow at least a month to judge results, longer if leads are few.",
      },
      { type: "h3", text: "Should I hire someone to run my Google Ads?" },
      {
        type: "p",
        text: "You can run one small Search campaign yourself. Consider help once the account pays for itself and the fee is small next to the ad spend. Ask for reports on cost per customer, not only clicks and impressions.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Look up your three best services in Keyword Planner and work out your break-even click price. If it leaves room, set up tracking and launch one Search campaign.",
      },
      {
        type: "p",
        text: "If the page is the weak link, fix that before you pay for traffic. We don't manage Google Ads campaigns as part of our [SEO service](/seo), but we do [design websites](/website-design) with clear service pages to send visitors to. For the unpaid side of search, read [how to rank on Google](/blog/how-to-rank-on-google).",
      },
    ],
  },
];
