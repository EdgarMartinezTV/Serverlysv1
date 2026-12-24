/**
 * One article published 2026-12-20 (Business).
 *
 *   · small-business-marketing-budget-2027
 *                         "small business marketing budget 2027", "how much
 *                         should a small business spend on marketing",
 *                         "marketing budget percentage of revenue", "how to
 *                         set a marketing budget", "marketing budget template
 *                         small business", "localiq small business marketing
 *                         trends 2027" (all estimated, volumes not verified).
 *                         Trending hook: LocaliQ's 2027 Small Business
 *                         Marketing Trends Report (press release 2026-11-16).
 *                         The question is the first H2 and is answered in its
 *                         first two sentences. Covers: what the report found,
 *                         three ways to set the number (percent of revenue,
 *                         goal-based / cost per customer, test-and-scale),
 *                         fixed costs first (website, hosting, domain, email,
 *                         tools), then ads, content, reviews, email; a sample
 *                         split in PERCENTAGES of the marketing budget (no
 *                         dollar quotes), tracking, and a monthly review.
 *
 * Linked, not repeated:
 *   - how-to-price-your-services (margins, what a customer is worth),
 *   - how-to-write-a-business-plan (marketing section, break-even),
 *   - website-cost-guide, web-hosting-cost-2026,
 *     how-much-does-a-domain-name-cost (what the fixed lines cost),
 *   - email-marketing-for-small-business, facebook-ads-for-small-business,
 *     how-to-get-more-google-reviews, local-seo-guide,
 *     get-your-first-100-customers.
 *
 * External facts (checked 2026-12-20):
 *   - LocaliQ, "2027 Small Business Marketing Trends Report" page
 *     (https://localiq.com/blog/small-business-marketing-trends-report-2027/,
 *     "Last Updated: November 18, 2026"): 389 respondents, small business
 *     owners and marketers, fielded Sep 28 - Oct 12, 2026, 98% North America.
 *     53% plan to increase 2027 marketing budgets, 40% keep the same, 7%
 *     decrease; 71% of increasers want more leads and sales; 83% of
 *     decreasers cite the economy; 62% expect economic uncertainty to be
 *     somewhat/very challenging; 47% worry about new leads/customers, 45%
 *     about making the most of their budget; 67% use paid social ads, 61%
 *     unpaid social, 50% email; referrals top lead source 75% (83% last
 *     year); digital marketing/ads 57% (46%); organic/direct website traffic
 *     42% (51%); 60% use AI for marketing, 69% of them for content; SEO
 *     investment 53% -> 30%, satisfaction among SEO users 67% -> 76%; nearly
 *     60% use website analytics; sales/revenue "very important" metric 79%,
 *     ROI 70%.
 *   - Business Wire release, New York, Nov 16, 2026, "LocaliQ Report: Small
 *     Businesses Plan to Increase Marketing Spend Despite Economic
 *     Uncertainty" (read via the Business Wire-labelled syndicated copy at
 *     finviz.com/news/423302/...; the businesswire.com URL itself could not be
 *     retrieved, so only the LocaliQ page is linked in the text). Confirms the
 *     53% / 7% / 62% / 67% (from 56%) / 30% SEO (from 53%) / 75% / 60% AI
 *     figures and "surveyed 389 small business owners and marketers".
 *   - SBA "Marketing and sales" guide
 *     (https://www.sba.gov/business-guide/manage-your-business/marketing-sales):
 *     marketing plan should "Include a complete breakdown of the costs of
 *     your marketing plan"; compare marketing costs with revenue to measure
 *     ROI; update the plan at least annually. The current sba.gov guide gives
 *     NO percent-of-revenue figure. The often-quoted "7-8% of revenue" comes
 *     from a 2012 SBA community blog post that only survives in a web archive,
 *     so it is NOT attributed to the SBA here and no outside percentage is
 *     quoted; the article tells readers to choose their own percentage.
 *
 * Serverlys facts and where they come from:
 *   - Free SSL and daily backups on hosting plans: src/data/pricing.ts (INCLUDES).
 *   - Annual hosting plans include a free domain for the first year:
 *     src/data/faqs.ts.
 *   - Business email, website design, support routes: src/app/(en)/business-email,
 *     /website-design, /support. Support = email + ConvoAI chat, no phone.
 * No price quoted in text, no competitor named, no invented stats. The sample
 * budget split is clearly labelled as an example, in percentages only.
 */
import type { Article } from "./types";

export const batch20261220Business: readonly Article[] = [
  {
    slug: "small-business-marketing-budget-2027",
    title: "How much should a small business spend on marketing in 2027?",
    seoTitle: "Small Business Marketing Budget 2027: How Much to Spend",
    description:
      "How to set a 2027 small business marketing budget: what LocaliQ's new survey found, three ways to pick the number, what goes on the list and how to track it.",
    category: "Business",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "On November 16, 2026, LocaliQ, the digital marketing arm of USA TODAY Co., released its [2027 Small Business Marketing Trends Report](https://localiq.com/blog/small-business-marketing-trends-report-2027/). The headline: **53% of the small businesses surveyed plan to increase their marketing budgets in 2027**, and only 7% plan to spend less, even though economic uncertainty is still their biggest worry.",
      },
      {
        type: "p",
        text: "That is a useful nudge if you are sitting down this month to plan next year. But \"most businesses will spend more\" does not tell you what *your* number should be. This guide covers what the report found, then gives you a simple method to set a 2027 marketing budget, what belongs on the list, a sample split you can copy, and how to track whether the money is working.",
      },
      {
        type: "h2",
        id: "how-much-to-spend",
        text: "How much should a small business spend on marketing?",
      },
      {
        type: "p",
        text: "Spend what your margins can carry and what your growth goal needs: pick a percentage of revenue you can afford, check it against how many new customers you want and what each one costs to win, and keep a slice for testing. There is no official percentage. The SBA's own [marketing and sales guide](https://www.sba.gov/business-guide/manage-your-business/marketing-sales) does not set one; it asks you to include \"a complete breakdown of the costs of your marketing plan\" and to compare marketing costs with the revenue they bring in.",
      },
      {
        type: "p",
        text: "So the right budget is the one you can justify line by line, not a number borrowed from someone else's business. A new business that needs to be found usually spends a bigger share of revenue than an established one living off repeat customers and referrals. A high-margin service business can afford more per customer than a low-margin shop.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "1. Start with fixed costs you need all year: website, hosting, domain, business email and a few tools. 2. Pick a percentage of expected revenue you can afford, then sanity-check it against a goal (new customers × what one costs to win). 3. Put most of the rest into the one or two channels that already bring customers, and keep a small test slice. 4. Track leads and sales by source every month and move money toward what works. Review the whole plan every quarter.",
      },
      { type: "h2", id: "what-the-report-found", text: "What LocaliQ's 2027 report found" },
      {
        type: "p",
        text: "LocaliQ surveyed **389 small business owners and marketers** between September 28 and October 12, 2026; 98% of respondents were in North America. It is a vendor survey, not a government statistic, and it is a few hundred businesses, so read it as a direction of travel rather than a rule. These are the numbers most relevant to budgeting:",
      },
      {
        type: "table",
        head: ["Finding", "Figure"],
        rows: [
          ["Plan to increase marketing budget in 2027", "53%"],
          ["Plan to keep it the same", "40%"],
          ["Plan to decrease it", "7%"],
          ["Of those increasing: main reason is more leads and sales", "71%"],
          ["Expect economic uncertainty to be a challenge", "62%"],
          ["Use paid social media ads (most-used tactic)", "67%, up from 56%"],
          ["Use unpaid social media / email marketing", "61% / 50%"],
          ["Customer referrals as a top lead source", "75%, down from 83%"],
          ["Digital marketing and ads as a top lead source", "57%, up from 46%"],
          ["Organic and direct website traffic as a top lead source", "42%, down from 51%"],
          ["Use AI for marketing", "60%"],
          ["Invest in SEO", "30%, down from 53%"],
        ],
      },
      {
        type: "p",
        text: "Source for every row: [LocaliQ's report page](https://localiq.com/blog/small-business-marketing-trends-report-2027/) and its November 16 press release. A few things stand out for planning:",
      },
      {
        type: "ul",
        items: [
          "**Budgets are going up for growth, not for fun.** 71% of the businesses raising budgets want more leads and sales, and 83% of the few cutting back blame the economy. Both groups are thinking about return.",
          "**Paid social overtook unpaid social.** Paid social ads were the most-used tactic at 67%. Organic posting alone is getting harder to rely on.",
          "**Referrals still lead, but less.** Word of mouth is still the top lead source, yet it dropped from 83% to 75% while paid digital rose. Plan for both: ask for referrals and reviews, and budget for ads.",
          "**Fewer businesses invest in SEO, but those who do are happier.** SEO investment fell to 30%, while satisfaction among the businesses still doing it rose from 67% to 76%. Fewer people competing for local search is not a reason to quit it.",
          "**Measurement matters.** 79% called sales and revenue a \"very important\" metric and 70% said the same of return on investment. You can only measure return if you track where customers come from, which is the last section of this guide.",
        ],
      },
      { type: "h2", id: "three-ways-to-set-the-number", text: "Three ways to set your 2027 number" },
      {
        type: "p",
        text: "Use all three together. The first gives you a ceiling, the second tells you whether that ceiling is enough, and the third tells you where to put the money.",
      },
      { type: "h3", text: "1. Percentage of revenue (the ceiling)" },
      {
        type: "p",
        text: "Take the revenue you expect in 2027 and choose a percentage you can spend without hurting cash flow. Base it on your margin, not on a rule of thumb: if you keep a thin slice of every sale, a big marketing percentage eats your profit; if your margins are healthy, you can afford more. If you have not worked out your margins yet, [how to price your services](/blog/how-to-price-your-services) walks through costs, overhead and markup first.",
      },
      {
        type: "p",
        text: "Two adjustments. A new business, or one entering a new area, usually needs a higher share at first because nobody knows it yet. A business that is already busy and mostly needs to stay visible can usually spend a lower share. Whatever you pick, write the reason next to it so you can judge it in a year.",
      },
      { type: "h3", text: "2. Goal-based (is it enough?)" },
      {
        type: "p",
        text: "Work backwards from what you want 2027 to look like:",
      },
      {
        type: "ol",
        items: [
          "**Set a goal in customers, not likes.** For example: 40 new customers next year.",
          "**Estimate what one customer costs to win.** Use your own numbers from 2026 if you have them: marketing spend divided by new customers. If you have nothing yet, use a cautious guess and fix it after the first quarter.",
          "**Multiply.** New customers × cost per customer = the budget the goal needs.",
          "**Compare it with your percentage ceiling.** If the goal needs more than you can afford, either lower the goal, raise prices, improve conversion (a better website or faster replies), or lean harder on cheap channels such as referrals, reviews and email.",
        ],
      },
      {
        type: "p",
        text: "Also check what one customer is worth over time. A client who books every month can justify a much higher cost to win than a one-off sale. Your [business plan](/blog/how-to-write-a-business-plan) is the place to keep these numbers together with your break-even point.",
      },
      { type: "h3", text: "3. Test and scale (where it goes)" },
      {
        type: "p",
        text: "Do not spread the money evenly across every channel. Put most of it into the one or two channels that already bring customers, keep a small slice, say a tenth of the variable budget, to test something new each quarter, and move money every month toward whatever produces customers at the lowest cost. A channel that has not produced a single lead after a fair test is a cost, not an investment.",
      },
      { type: "h2", id: "what-goes-on-the-list", text: "What goes on the 2027 marketing list" },
      {
        type: "p",
        text: "Split the budget into **fixed costs** you pay all year no matter what, and **variable spend** you can turn up or down every month.",
      },
      { type: "h3", text: "Fixed costs: the foundation" },
      {
        type: "ul",
        items: [
          "**Website.** Every ad, review, post and referral ends up on your site, so it is the first line, not an extra. A one-off build, a redesign or a yearly maintenance retainer all count. The [website cost guide](/blog/website-cost-guide) breaks down what each option involves.",
          "**Hosting and SSL.** The monthly or yearly cost of keeping the site online and secure. See [how much web hosting costs](/blog/web-hosting-cost-2026).",
          "**Domain name.** Usually a yearly renewal. [How much a domain name costs](/blog/how-much-does-a-domain-name-cost) covers first-year versus renewal prices.",
          "**Business email.** An address on your own domain looks more trustworthy than a free webmail address on an invoice or a quote.",
          "**Tools.** Email marketing software, a design tool, a scheduling or booking tool, a review request tool, a CRM. LocaliQ found 60% of small businesses now use AI for marketing, mostly for content; count any paid AI subscriptions here too.",
        ],
      },
      {
        type: "p",
        text: "Add these up first and subtract them from your total. What is left is your variable budget. At Serverlys, hosting plans include free SSL and daily backups, and annual plans include a free domain for the first year, which keeps a few of those fixed lines small; you can compare plans on the [pricing page](/pricing) or add [business email](/business-email) on your own domain.",
      },
      { type: "h3", text: "Variable spend: what you adjust" },
      {
        type: "ul",
        items: [
          "**Paid ads.** Social ads (the most-used tactic in the LocaliQ survey) and search ads. Start small, track every lead, and scale what works. [Facebook ads for small business](/blog/facebook-ads-for-small-business) covers a first campaign step by step.",
          "**Content.** Photos, short videos, blog posts and service pages. Mostly time rather than money, unless you hire help, such as a [social media management](/social-media) plan that handles posting for you.",
          "**Reviews and referrals.** A review request routine, a small referral reward, printed cards with a QR code. Cheap, and referrals are still the top lead source. See [how to get more Google reviews](/blog/how-to-get-more-google-reviews).",
          "**Email.** Your cheapest repeat-sales channel once a list exists. See [email marketing for small business](/blog/email-marketing-for-small-business).",
          "**Local search.** Keeping your Google Business Profile and directory listings accurate and active. The [local SEO guide](/blog/local-seo-guide) covers the free basics; our [small business marketing plans](/marketing) can take this on for you.",
          "**Events, sponsorships and print.** Fine if you can track them, for example with a dedicated phone extension, a promo code or a QR code that goes to a specific page.",
        ],
      },
      { type: "h2", id: "sample-budget", text: "A sample 2027 marketing budget split" },
      {
        type: "p",
        text: "Here is an example split for a local service business that already has some customers and wants steady growth. The percentages are shares of the total marketing budget, not of revenue, and they are an illustration, not a benchmark: change them to fit your business and your own results.",
      },
      {
        type: "table",
        head: ["Line", "Example share of marketing budget", "Notes"],
        rows: [
          ["Website, hosting, domain, business email", "15-20%", "Fixed. Higher in a year with a new build or redesign"],
          ["Marketing tools and subscriptions", "5-10%", "Email platform, design, booking, reviews, AI tools"],
          ["Paid social ads", "25-30%", "The main growth channel for many local businesses"],
          ["Search ads", "15-20%", "People searching for your service right now"],
          ["Content (photos, video, pages)", "10%", "Mostly time; money if you hire a photographer or writer"],
          ["Reviews and referral rewards", "5%", "Small cost, often the best return"],
          ["Test budget (new channel each quarter)", "10%", "Stop or scale after a fair test"],
        ],
      },
      {
        type: "p",
        text: "How it shifts in other situations:",
      },
      {
        type: "ul",
        items: [
          "**Brand new business:** a larger share on the website and getting found (the site, Google Business Profile, first ads) until reviews and referrals start coming in.",
          "**Mostly referral-based business:** less on ads, more on reviews, referral rewards, email and keeping past customers in touch.",
          "**Online store:** a larger share on ads and email, because each sale is smaller and repeat purchases matter more.",
          "**Redesign year:** the website line takes a much bigger slice for that one year, and the ads line waits until the new site is live so you are not paying to send visitors to a page you are about to replace.",
        ],
      },
      {
        type: "callout",
        title: "Spend on the website before the ads",
        text: "Ads, reviews and referrals all send people to the same place. A slow site, a hidden phone number or a contact form that never arrives wastes every other line in the budget. Fix the destination first, then turn up the traffic.",
      },
      { type: "h2", id: "how-to-track-it", text: "How to track your marketing budget" },
      {
        type: "p",
        text: "LocaliQ found that nearly 60% of small businesses use website analytics tools such as Google Analytics. Analytics is a start, but the goal is simpler: know, for every new customer, where they came from and what that source cost.",
      },
      {
        type: "ol",
        items: [
          "**One sheet, one row per month.** Columns: each budget line, planned, actually spent, leads, customers, revenue from those customers.",
          "**Ask every new customer how they found you.** Add it to your booking or contact form and note it in the sheet. It is the cheapest tracking you will ever do.",
          "**Tag your links.** Use UTM tags on ad and email links so your analytics shows which campaign sent each visitor.",
          "**Track form submissions and calls as conversions,** not just visits.",
          "**Calculate cost per customer per channel** every month: spend on that channel ÷ customers from it.",
          "**Review every quarter.** Move money from the worst channel to the best one, retire a failed test and start a new one. The SBA guide suggests updating your marketing plan at least once a year; quarterly is better for the budget itself.",
        ],
      },
      {
        type: "p",
        text: "If revenue drops, cut the test slice and the weakest paid channel first, and keep the fixed foundation and the review and referral work. Those are cheap and they keep working when ad spend is paused.",
      },
      { type: "h2", id: "faq", text: "Marketing budget FAQ" },
      { type: "h3", text: "Is there an official percentage of revenue for marketing?" },
      {
        type: "p",
        text: "No. You will see percentages attributed to various sources online, but the SBA's current [marketing and sales guide](https://www.sba.gov/business-guide/manage-your-business/marketing-sales) does not give one. It asks for a complete cost breakdown and a comparison of marketing costs with the revenue they bring in. Pick a percentage from your own margins and goals, and adjust it with real results.",
      },
      { type: "h3", text: "Does the website count as a marketing cost?" },
      {
        type: "p",
        text: "Yes, for planning purposes. Your accountant may treat a website build differently from monthly ad spend for tax purposes, so ask them how to book it. For the marketing plan, list it as a fixed line: it is where almost every other marketing channel sends people.",
      },
      { type: "h3", text: "Should I keep spending on marketing if 2027 looks uncertain?" },
      {
        type: "p",
        text: "Most businesses in the LocaliQ survey plan to, even with 62% expecting economic uncertainty to be a challenge. The safer move is not to stop, but to shift: spend on channels you can measure, keep the fixed foundation running, and pause tests before you pause what already works.",
      },
      { type: "h3", text: "Is SEO still worth budgeting for?" },
      {
        type: "p",
        text: "For local businesses, the basics usually are: an accurate Google Business Profile, a clear page for each service and area, and steady reviews. LocaliQ found fewer businesses investing in SEO in 2026 but higher satisfaction among those who did. Start with the free basics in the [local SEO guide](/blog/local-seo-guide) before paying for more; if you do budget for help, our [SEO services](/seo) list exactly what each monthly plan includes.",
      },
      { type: "h3", text: "Where do I start if I have almost no budget?" },
      {
        type: "p",
        text: "Cover the fixed foundation (website, domain, business email), then spend time rather than money on reviews, referrals, a Google Business Profile and email to past customers. [Get your first 100 customers](/blog/get-your-first-100-customers) has a step-by-step plan.",
      },
      {
        type: "p",
        text: "If the website line is the one you need help with in 2027, Serverlys can [design the site](/website-design) and host it in one place, and you can ask a question any time through [support](/support).",
      },
    ],
  },
];
