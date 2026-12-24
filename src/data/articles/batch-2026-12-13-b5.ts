/**
 * Batch 5 of the 2026-12-13 30-article program (Marketing). Four new articles:
 *
 *   · how-to-get-backlinks
 *       "how to get backlinks", "how to get high quality backlinks", "white hat
 *       link building", "local backlinks", "broken link building",
 *       "backlink outreach email". Google's link spam policy is quoted from
 *       Search Central (spam-policies#link-spam) and rel="sponsored"/"nofollow"
 *       from qualify-outbound-links. The Search Console Links report caveats
 *       (a sample, 1,000-row tables, no nofollow flag) are from Google's help
 *       article 9049606.
 *   · get-leads-without-angi-or-homeadvisor
 *       "how to get leads without angi", "homeadvisor alternatives", "how to
 *       get cleaning / plumbing / roofing leads". Angi facts are Angi's own
 *       pro FAQ (pro.homeadvisor.com/help/faqs, © 2026 Angi, Inc.: per-lead
 *       fee, "Different sized jobs have different Lead Fees", customers are
 *       connected with multiple pros). No lead price is quoted because Angi
 *       publishes none. LSA facts are Google's "How leads work" page
 *       (localservices/answer/7195435): weekly budget, pay per valid lead,
 *       what counts as a call lead, automatic credits within 30 days.
 *       Nextdoor Business Page "free" is from business.nextdoor.com. Review
 *       rules are Google's Maps contribution policy (no incentives, no review
 *       gating) and the FTC consumer review rule (2024).
 *   · facebook-ads-for-small-business
 *       Objective names and descriptions are Meta's "How to choose an ad
 *       objective" (help/1438417719786914). Pixel steps: help/952192354843755.
 *       Conversions API options: help/433493041367251. Special ad categories
 *       (housing, employment, financial products and services, which replaced
 *       credit from January 2025, and social issues/elections/politics) and the
 *       audience limits: help/298000447747885 and help/399587795372584. "About
 *       50 optimization events in the week after your last significant edit"
 *       is help/269269737396981. No CPC/CPM benchmark is quoted.
 *   · get-your-first-100-customers
 *       A phased playbook. No case studies, no conversion-rate figures.
 *
 * Serverlys facts: SEO/marketing plans from src/data/seo-plans.ts (Starter
 * $249: "Basic backlink strategy (local directories)"; Growth $499: "Manual
 * backlink outreach"; Elite $1,190: "High-authority link building (outreach,
 * guest posts, PR backlinks)"). /marketing sells the same plans, and its copy
 * says paid ads are not in any of them. Social media plans from
 * src/data/social-plans.ts: only Pro ($999.95) lists "Paid ads setup (Meta or
 * Google, setup only)". ConvoAI from src/data/ai-agent-plans.ts (Essentials
 * $0 with hosting, 65 AI replies every 2 weeks; Pro $49/mo). Never "Free" for
 * Essentials.
 */
import type { Article } from "./types";

const SEO_PLANS_IMG = {
  type: "image",
  src: "/blog/plans/seo-plans.webp",
  alt: "Serverlys SEO plan cards: SEO Starter at $249 a month with backlinks from local directories, SEO Growth at $499 a month adding manual niche backlink outreach, and SEO Elite at $1,190 a month adding guest posts and PR backlinks and a dedicated SEO manager.",
  w: 1408,
  h: 1632,
  caption:
    "Serverlys SEO plans as shown on [serverlys.com/seo](/seo), December 2026. Prices in USD; check the page for current pricing.",
  href: "/seo",
} as const;

const MARKETING_PLANS_IMG = {
  type: "image",
  src: "/blog/plans/marketing-plans.webp",
  alt: "Serverlys marketing plan cards, powered by the SEO plans: SEO Starter $249 a month, SEO Growth $499 a month and SEO Elite $1,190 a month, billed monthly, white-hat only, with a report every month.",
  w: 1408,
  h: 1632,
  caption:
    "Serverlys marketing plans as shown on [serverlys.com/marketing](/marketing), December 2026. Prices in USD; check the page for current pricing.",
  href: "/marketing",
} as const;

const AI_AGENT_PLANS_IMG = {
  type: "image",
  src: "/blog/plans/ai-agent-plans.webp",
  alt: "Serverlys AI agent plan cards: ConvoAI Essentials at $0 a month included with every Serverlys hosting plan, ConvoAI Pro at $49 a month or $468 a year, ConvoAI Enterprise with custom pricing, and CallFlow voice, usage-based and quoted.",
  w: 1408,
  h: 1760,
  caption:
    "Serverlys AI agent plans as shown on [serverlys.com/ai-agents](/ai-agents), December 2026. Prices in USD; check the page for current pricing.",
  href: "/ai-agents",
} as const;

export const batch20261213B5: readonly Article[] = [
  // ───────────────────────────────────────────────────────────── backlinks
  {
    slug: "how-to-get-backlinks",
    title: "How to Get More High-Quality Backlinks",
    seoTitle: "How to Get High-Quality Backlinks (White-Hat Guide)",
    description:
      "How to get high-quality backlinks the white-hat way: what makes a link valuable, Google's link spam rules, eight tactics that work and an outreach template.",
    category: "Marketing",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "A backlink is a link from someone else's website to yours. Search engines treat a good one as a vote of confidence: another site thought your page was worth sending its readers to. That is why links are still one of the signals that help a page [rank on Google](/blog/how-to-rank-on-google), and why so many people try to shortcut them.",
      },
      {
        type: "p",
        text: "This guide is about the version that lasts: earning links real people would choose to give you. It covers what makes one link worth more than a hundred others, what Google's spam policies say you must not do, eight tactics that work for small businesses, an outreach email you can adapt, and how to see your links in Search Console.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "One link from a relevant, trusted site that real people read is worth more than hundreds of links from directories nobody visits. Google's spam policies forbid buying links that pass ranking credit, excessive link swaps and automated link building, so paid placements must carry rel=\"sponsored\" or rel=\"nofollow\". The links that last come from being genuinely useful: a resource worth citing, local relationships, data or stories for journalists, and polite outreach. Track progress in Search Console's Links report and judge the work by rankings and enquiries, not link counts.",
      },
      { type: "h2", id: "what-makes-a-backlink-valuable", text: "What makes a backlink valuable" },
      {
        type: "p",
        text: "Not all links are equal, and the count on its own tells you little. When you look at a site that might link to you, ask these questions:",
      },
      {
        type: "ul",
        items: [
          "**Is it relevant?** A link from a regional trade association or a home-improvement blog means more to a roofer than a link from a random recipe site. Relevance to your topic or your area is the first filter.",
          "**Do real people read it?** Sites with an actual audience (a local news site, a well-run industry blog, a supplier's customer page) tend to be the ones search engines trust. A site that exists only to sell links usually has no readers at all.",
          "**Is the link editorial?** The best links sit inside the content because someone chose to cite you, not in a footer, a sidebar of 200 logos or an author bio stuffed with keywords.",
          "**Would it send visitors on its own?** A useful test: if Google disappeared tomorrow, would you still want this link because people would click it? If yes, it is probably a good one.",
          "**Does it point to the right page?** A link to a useful guide or a specific service page helps that page. Links to your homepage are fine, but deep links to your best content are often more valuable.",
        ],
      },
      {
        type: "p",
        text: "Anchor text (the clickable words) matters too, but it should look natural: your business name, the page title or a plain description. A profile where most links use the exact phrase you want to rank for looks manufactured, because real people do not link that way.",
      },
      { type: "h2", id: "google-link-spam-rules", text: "What Google's spam policies say about links" },
      {
        type: "p",
        text: "Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies#link-spam) define link spam as creating links \"primarily for the purpose of manipulating search rankings\". The examples they list are the shortcuts most link sellers offer:",
      },
      {
        type: "ul",
        items: [
          "Buying or selling links for ranking purposes, including exchanging money, goods or services for a link.",
          "Excessive link exchanges (\"link to me and I'll link to you\").",
          "Using automated programs or services to create links to your site.",
          "Links with optimized anchor text in articles, guest posts or press releases distributed on other sites, when they are paid for or done at scale.",
          "Low-quality directory or bookmark site links, and links widely distributed in the footers or templates of many sites.",
        ],
      },
      {
        type: "p",
        text: "Paying for advertising or sponsorship is not banned. Google says paid links are fine as long as they are marked with [rel=\"sponsored\" or rel=\"nofollow\"](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links), which tells search engines not to pass ranking credit. So you can sponsor the local Little League and accept a sponsored link; what you cannot do is pay a blog to publish a \"natural\" link and pretend it was editorial.",
      },
      {
        type: "callout",
        title: "Why this matters for a small business",
        text: "Link schemes can earn a manual action in Search Console or simply be ignored by Google's systems, which means money spent for nothing. A site that relies on bought links also has to keep paying, while earned links keep working. If an agency promises a fixed number of links per month at a low price, ask exactly where they come from.",
      },
      { type: "h2", id: "tactics-that-work", text: "Eight white-hat tactics that work for small businesses" },
      {
        type: "p",
        text: "None of these are tricks. Each one gives another site a real reason to link to you. Start with the two or three that fit your business best. If the asset you have in mind is an interactive tool, such as a quote calculator, and nothing off the shelf does it, that's a job for [custom web development](/website-development).",
      },
      { type: "h3", text: "1. Create one linkable asset" },
      {
        type: "p",
        text: "People link to pages that help their readers. For a small business that usually means a resource nobody else in your area or niche has made well: a pricing guide with real ranges, a seasonal maintenance checklist, a permit guide for your city, a calculator, a glossary of terms customers ask about, or original photos and data from your own work. One genuinely useful page will attract more links over time than ten generic blog posts. Google's guidance on [helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) is the right brief to write it against.",
      },
      { type: "h3", text: "2. Local partnerships and sponsorships" },
      {
        type: "p",
        text: "Local links are some of the easiest to earn and the most relevant for [local SEO](/blog/local-seo-guide). Think about the organizations you already have a relationship with: a charity run you sponsor, the school fundraiser you donate to, the business improvement district, a co-working space you belong to, a venue you work with. Many list their sponsors or members with a link. If the link is given in return for money, it should be marked sponsored, and that is fine: the visibility to local readers is the real value.",
      },
      { type: "h3", text: "3. Supplier, manufacturer and association listings" },
      {
        type: "p",
        text: "If you are a certified installer, authorized dealer, stockist or member of a trade association, check whether that organization has a \"find a pro\", \"where to buy\" or member directory. These are relevant, trusted, and often free with the relationship you already have. Ask your account manager or the association office to add or update your listing with your website address.",
      },
      { type: "h3", text: "4. Digital PR: give journalists something to report" },
      {
        type: "p",
        text: "Local and trade journalists need stories, data and expert comment. You can supply all three: a short survey of your own customers, a trend you see in your bookings, a seasonal tip with real substance, or a quote on a topic in the news. Build a list of the reporters who cover your industry or town, read what they write, and send a short, specific pitch. Services that connect journalists with sources can help, but a direct relationship with three local reporters is often worth more.",
      },
      { type: "h3", text: "5. Turn unlinked mentions into links" },
      {
        type: "p",
        text: "Sometimes sites already mention your business without linking to it: an event recap, a local roundup, a supplier's case page. Search for your business name in quotes (and your owner's name, and your product names), note pages that mention you without a link, and send a friendly thank-you asking whether they would add one. This has a high success rate because the writer already chose to talk about you.",
      },
      { type: "h3", text: "6. Broken-link outreach" },
      {
        type: "p",
        text: "Resource pages (\"useful links for new homeowners\", \"local business resources\") often point to pages that no longer exist. If you have a page that covers the same thing, let the site owner know about the dead link and suggest yours as a replacement. You are fixing a problem for them, which makes this one of the more welcome kinds of outreach. A crawler or a browser extension that checks links will show you the broken ones.",
      },
      { type: "h3", text: "7. Guest posts, done the right way" },
      {
        type: "p",
        text: "Writing an article for another site is fine when the goal is reaching that site's readers: a real publication in your field, a piece you would be proud to have your name on, and a link that is natural (usually in your author bio, or where it genuinely helps the reader). It becomes link spam when it is done at scale with keyword-rich anchors on sites that publish anything for anyone. One good guest piece a quarter on a site your customers read beats twenty on a guest-post farm.",
      },
      { type: "h3", text: "8. Be the expert people quote" },
      {
        type: "p",
        text: "Answer questions where your customers and peers ask them: podcasts in your niche, local radio, industry forums, community Q&A, webinars run by suppliers. Many of these come with a profile or show-notes link. Even when they do not, they build the reputation that leads to mentions later.",
      },
      { type: "h2", id: "outreach-email-template", text: "An outreach email you can adapt" },
      {
        type: "p",
        text: "Good outreach is short, specific and about the other person. Here is a template for a broken-link or resource-page pitch. Change every bracketed part; a message that looks like a mail merge gets deleted.",
      },
      {
        type: "code",
        lang: "text",
        code: "Subject: Broken link on your [page name] page\n\nHi [first name],\n\nI was reading your [page name] page while looking for [topic] and\nnoticed the link to \"[old resource title]\" goes to an error page now.\n\nIn case it's useful, we keep an up-to-date guide on the same topic:\n[your URL]\nIt covers [one specific thing it does better, e.g. 2026 permit fees\nfor the county, with the official links].\n\nEither way, thanks for putting the page together - it's a handy list.\n\n[Your name]\n[Business name] | [phone]",
      },
      {
        type: "ul",
        items: [
          "**Send it from a real address on your own domain.** A [business email address](/blog/setup-business-email) gets opened; a free webmail address from a stranger often does not.",
          "**One follow-up, then stop.** If there is no reply after a week, one polite nudge is fine. More than that is spam.",
          "**Never offer money or a swap for a followed link.** That turns a legitimate request into exactly what Google's policies forbid.",
          "**Keep a simple sheet:** site, contact, date sent, reply, link live (yes/no). It stops you emailing the same person twice and shows what works.",
        ],
      },
      { type: "h2", id: "what-to-avoid", text: "What to avoid" },
      {
        type: "table",
        head: ["Offer", "Why to avoid it"],
        rows: [
          ["\"100 high-DA backlinks for $50\"", "Almost always automated, directory or link-network links; this is the definition of link spam."],
          ["Private blog networks (PBNs)", "Sites built only to link to clients. Paid links that pass ranking credit, against Google's policies."],
          ["Paid guest posts with a followed link", "A paid link pretending to be editorial. If you pay, it must be marked sponsored."],
          ["Link exchanges at scale", "Google lists excessive \"link to me and I'll link to you\" schemes as spam."],
          ["Mass directory and bookmark submissions", "Low-quality directory links are on the spam list. A handful of real, relevant listings is fine."],
          ["Comment and forum spam", "Usually nofollow or ugc anyway, and it damages your reputation with the people who matter."],
        ],
      },
      {
        type: "p",
        text: "Genuine directories are different. Your [Google Business Profile](https://support.google.com/business/answer/3038177), the main review sites in your industry, your chamber of commerce and trade associations are real listings people use. Keep your name, address and phone consistent across them; that matters for local search more than the link itself.",
      },
      { type: "h2", id: "measure-in-search-console", text: "How to measure your links in Search Console" },
      {
        type: "p",
        text: "Google Search Console has a free [Links report](https://support.google.com/webmasters/answer/9049606) (Links in the left menu). It shows your top linked pages, the top sites linking to you and the most common link text. Check it once a month and note new linking sites.",
      },
      {
        type: "ul",
        items: [
          "**It is a sample, not a complete list.** Google says the report isn't a comprehensive list of every link, tables stop at 1,000 rows, and it does not show whether a link is nofollow.",
          "**Look for the pages you worked on.** If your new resource page starts appearing under top linked pages, the outreach is working.",
          "**Watch the result, not the count.** Use the Performance report to see whether the pages you built links to are gaining impressions, clicks and better average positions over the following months. Links take time to be found and to have an effect.",
          "**Check Manual actions occasionally.** If there is ever a problem with unnatural links, Google tells you there.",
        ],
      },
      {
        type: "p",
        text: "If you have never set Search Console up, our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) walks through verifying your site and submitting a sitemap.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Building links to a weak page.** Links amplify a page; they do not fix thin content. Make the page worth linking to first.",
          "**Chasing a third-party authority score.** Metrics such as domain authority are estimates made by SEO tool companies, not Google signals. Use them to sort a list, not as the goal.",
          "**Same anchor text every time.** Let people link with your name or the page title. Natural variety is a feature.",
          "**Giving up after a month.** Link building compounds slowly. A few good links a month, every month, is a strong result for a small business.",
          "**Ignoring internal links.** Link from your own popular pages to the page you want to rank. It is free and fully in your control.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How many backlinks do I need to rank?" },
      {
        type: "p",
        text: "There is no fixed number. It depends on how competitive the search is and how strong the pages already ranking are. For many local searches, a well-optimized page, a complete Google Business Profile and a handful of relevant local links is enough to compete. Compare the pages ranking above you rather than aiming for a target count.",
      },
      { type: "h3", text: "Is it illegal to buy backlinks?" },
      {
        type: "p",
        text: "It is not illegal, but buying links that pass ranking credit breaks Google's spam policies, and Google can ignore those links or take manual action against the site. Paid placements are acceptable only when the link carries rel=\"sponsored\" or rel=\"nofollow\", which means it will not help rankings directly.",
      },
      { type: "h3", text: "Are nofollow links worthless?" },
      {
        type: "p",
        text: "No. A nofollow link from a popular site can still send visitors, enquiries and attention from people who later link to you normally. Google treats nofollow, sponsored and ugc as hints about the link rather than a guarantee it will be ignored, but you should value them mainly for the traffic they bring.",
      },
      { type: "h3", text: "How long do backlinks take to work?" },
      {
        type: "p",
        text: "Google first has to crawl the page that links to you, which can take days or weeks, and the effect on rankings builds gradually after that. Expect to judge a link-building effort over several months, not several days, and watch impressions and positions in Search Console rather than daily rank checks.",
      },
      { type: "h3", text: "Should I disavow bad backlinks?" },
      {
        type: "p",
        text: "Most small businesses never need to. Google says that in most cases it can assess which links to trust without help, so most sites will not need its [disavow tool](https://support.google.com/webmasters/answer/2648487). The tool is meant for sites that built or bought unnatural links, or that have a manual action for unnatural links in Search Console.",
      },
      { type: "h2", id: "get-help", text: "Want help earning links?" },
      {
        type: "p",
        text: "Link building is the slowest part of SEO and the easiest to get wrong. Our [SEO plans](/seo) are white-hat only and include link work at every level, as listed on the cards: Starter builds backlinks from local directories, Growth adds manual outreach for niche links, and Elite adds guest posts and PR backlinks, alongside keyword research, on-page fixes and a monthly report. If you want the whole picture of how ranking works first, start with [how to rank on Google](/blog/how-to-rank-on-google).",
      },
      SEO_PLANS_IMG,
    ],
  },

  // ───────────────────────────────────────────────── leads without Angi
  {
    slug: "get-leads-without-angi-or-homeadvisor",
    title: "How to Generate Leads Without Paying Angi or HomeAdvisor",
    seoTitle: "How to Get Leads Without Angi or HomeAdvisor",
    description:
      "How home-service businesses can get leads they own: website, Google Business Profile, Local Services Ads, reviews, referrals, Nextdoor and fast follow-up.",
    category: "Marketing",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "If you run a cleaning, plumbing, roofing, landscaping or handyman business, lead marketplaces are often the first place new work comes from. You sign up, set your services and area, and requests start arriving. The trade-off is that you pay for each lead and you are renting the customer relationship rather than building your own.",
      },
      {
        type: "p",
        text: "This guide explains how pay-per-lead marketplaces work, then lays out the channels you can own: a website, your Google Business Profile, Google's Local Services Ads, reviews, referrals, Nextdoor and [local SEO marketing](/marketing), plus the habit that makes all of them work better: answering fast. You do not have to quit any platform to start. The goal is that, over time, more of your work comes from channels you control.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Marketplaces charge per lead, and the same request may go to several pros. Owned channels take longer to build but keep paying off. Start with a simple website and a complete Google Business Profile, ask every happy customer for a review, run a referral program, and consider Local Services Ads if you want pay-per-lead from Google instead. Whatever the channel, the business that replies first usually wins the job, so make it easy to reach you and answer quickly, including outside business hours.",
      },
      { type: "h2", id: "how-pay-per-lead-works", text: "How pay-per-lead marketplaces work" },
      {
        type: "p",
        text: "Angi (which now includes the former HomeAdvisor pro network, rebranded as Angi Leads) connects homeowners who submit a project request with local service pros. According to Angi's own [pro FAQ](https://pro.homeadvisor.com/help/faqs), pros pay a fee for each lead they are matched to, \"different sized jobs have different Lead Fees\", and customers are connected with multiple pros. Angi does not publish a standard price list, so what you pay depends on your trade, the job type and your area.",
      },
      {
        type: "p",
        text: "For many businesses this works well, especially when starting out: it brings demand you would not otherwise see. The points to understand before relying on it are practical, not moral:",
      },
      {
        type: "ul",
        items: [
          "**You pay for the lead, not the job.** You are charged when the request is delivered, whether or not you win the work.",
          "**Leads can be shared.** When a homeowner is matched with several pros, speed and price pressure decide who gets it.",
          "**The relationship lives on the platform.** Reviews and repeat customers on a marketplace profile build that profile, not your own brand.",
          "**Costs scale with volume.** The more leads you want, the more you spend, every month.",
        ],
      },
      {
        type: "p",
        text: "Check your current terms in your account, and track your real numbers: leads received, jobs won and revenue per channel. That tells you whether the marketplace is profitable for you and how much you can afford to invest in owned channels instead.",
      },
      { type: "h2", id: "owned-vs-rented", text: "Owned channels vs rented leads" },
      {
        type: "table",
        head: ["Channel", "How you pay", "Who owns the customer", "Speed to first lead"],
        rows: [
          ["Lead marketplace", "Per lead (and plan fees, if any)", "Shared with the platform", "Fast"],
          ["Google Local Services Ads", "Per valid lead, within a weekly budget", "You, after first contact", "Fast once verified"],
          ["Website + local SEO", "Your time or an SEO service", "You", "Slow, then steady"],
          ["Google Business Profile", "Free", "You", "Weeks"],
          ["Reviews", "Free (your time)", "You", "Builds over months"],
          ["Referrals", "Whatever reward you choose", "You", "As fast as you ask"],
          ["Nextdoor Business Page", "Free page; ads optional", "You", "Weeks"],
        ],
      },
      { type: "h2", id: "website-and-google-business-profile", text: "Start with a website and your Google Business Profile" },
      {
        type: "p",
        text: "These two work as a pair. Your [Google Business Profile](https://support.google.com/business/answer/3038177) is what appears in Google Maps and the local results when someone searches \"house cleaning near me\". Your website is where they go to decide whether to trust you. Both are free or cheap to run and both keep working while you sleep.",
      },
      {
        type: "ul",
        items: [
          "**Complete every field of your profile:** primary category, services, service area, hours, photos of real jobs, and your website link. Post updates and answer questions occasionally.",
          "**Give each service its own page on your website.** \"Deep cleaning\", \"move-out cleaning\" and \"office cleaning\" are different searches; one page each helps you show up for all of them.",
          "**Make contacting you effortless:** a tap-to-call button, a short quote form, your service area and your hours on every page.",
          "**Show proof:** before-and-after photos you took yourself, your license or insurance details if your trade requires them, and real reviews.",
        ],
      },
      {
        type: "p",
        text: "If you clean homes or offices, our [cleaning company websites](/cleaning-company-websites) page shows how we build sites for exactly this kind of business, and the [local SEO guide](/blog/local-seo-guide) covers the profile and on-page work in depth. Starting from zero? [How to start a cleaning business](/blog/how-to-start-a-cleaning-business) covers the first steps before the marketing.",
      },
      { type: "h2", id: "local-services-ads", text: "Google Local Services Ads: pay per lead, from Google" },
      {
        type: "p",
        text: "If you like the pay-per-lead model but want the lead to come straight to you, Google's [Local Services Ads](https://ads.google.com/local-services-ads/) are worth a look. They appear at the top of some local searches for eligible service categories, and the business has to pass Google's verification checks first. According to Google's [How leads work](https://support.google.com/localservices/answer/7195435) page:",
      },
      {
        type: "ul",
        items: [
          "**You set an average weekly budget** and pay for valid leads, not clicks. Prices vary by location, job type, lead type and bidding mode.",
          "**A lead is a contact:** a phone call you answer (or a missed call during business hours where the caller stays on the line more than 20 seconds), a message, or a booking request where available.",
          "**Invalid leads are credited.** Google reviews charged leads over a 30-day period and credits poor-quality, duplicate or invalid ones automatically; you can also flag a lead through feedback on the Leads page.",
        ],
      },
      {
        type: "p",
        text: "The difference from a marketplace is that the customer contacts you directly, from an ad that shows your own reviews. It is still a rented channel, so treat it as one input alongside the owned channels below.",
      },
      { type: "h2", id: "reviews", text: "Reviews: the free channel that compounds" },
      {
        type: "p",
        text: "Reviews on your Google Business Profile help you appear in local results and help people choose you once you do. The single most effective habit is asking every satisfied customer, at the moment they are happiest (right after the job), with a direct link that opens the review form.",
      },
      {
        type: "ul",
        items: [
          "**Ask everyone, not only the happy ones.** Google's [Maps content policy](https://support.google.com/contributionpolicy/answer/7400114) forbids selectively soliciting positive reviews, often called review gating.",
          "**Do not pay for reviews.** Google prohibits offering discounts, free services or payment in exchange for a review, and the FTC's [rule on consumer reviews](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials) bans fake reviews and buying reviews in the US.",
          "**Reply to every review,** including the critical ones. Calm, specific replies show future customers how you treat people.",
          "**Make it a routine:** a text with the review link the same day, and one reminder a few days later.",
        ],
      },
      { type: "h2", id: "referrals", text: "Referrals and repeat work" },
      {
        type: "p",
        text: "Your existing customers already trust you, and their neighbors trust them. Most service businesses get some referrals by accident; very few ask systematically.",
      },
      {
        type: "ol",
        items: [
          "**Make a simple offer.** For example, a credit on the next visit for both the customer and the friend they refer. Keep it easy to explain in one sentence.",
          "**Ask at the right moment:** when they thank you, when they leave a review, or with the invoice.",
          "**Give them something to share:** a short text message or a card with your website and the offer.",
          "**Book the next visit before you leave.** For recurring services such as cleaning, lawn care or pest control, a recurring schedule is the cheapest \"lead\" you will ever get.",
          "**Partner with adjacent trades.** A realtor, property manager, moving company or handyman sees the jobs you want. Agree to refer each other's customers.",
        ],
      },
      {
        type: "p",
        text: "Note that a referral reward is fine; a reward for a review is not. Keep the two separate.",
      },
      { type: "h2", id: "nextdoor-and-community", text: "Nextdoor and your local community" },
      {
        type: "p",
        text: "Nextdoor lets you create a [free Business Page](https://business.nextdoor.com/en-us/small-business) where neighbors can recommend you, and you can post updates and offers to the neighborhood feed; paid ads are optional. Ask happy customers who use Nextdoor to recommend you there, respond helpfully when someone asks for a recommendation, and avoid posting the same sales message over and over.",
      },
      {
        type: "p",
        text: "Offline still counts: vehicle signage with your web address, yard signs (where permitted) at jobs you are working, door hangers on the street after a job, and a presence at local events. Each of these should point people to your website or your Google profile, so that the attention turns into a lead you own.",
      },
      { type: "h2", id: "local-seo", text: "Local SEO: the long-term engine" },
      {
        type: "p",
        text: "Local SEO is what makes your website and profile show up for the searches that matter, without paying per click or per lead. The basics: service pages for each service and the main areas you cover, consistent name, address and phone everywhere you are listed, a fast mobile site, a steady flow of reviews, and a few relevant local links (sponsorships, supplier listings, associations). Our guides on [how to rank on Google](/blog/how-to-rank-on-google) and [getting high-quality backlinks](/blog/how-to-get-backlinks) go deeper.",
      },
      {
        type: "p",
        text: "It is slower than buying leads; expect months, not days. But a page that ranks for \"carpet cleaning in [your town]\" keeps bringing enquiries without a per-lead fee. If you would rather have it done for you, our [SEO plans](/seo) include Google Business Profile optimization and local SEO on every tier.",
      },
      SEO_PLANS_IMG,
      { type: "h2", id: "follow-up-speed", text: "Speed of follow-up decides who gets the job" },
      {
        type: "p",
        text: "On a shared lead, and often on your own leads too, the homeowner contacts more than one business and books whoever answers first with a clear next step. For a small crew that is on jobs all day, that is the hardest part. A few fixes help regardless of where the lead came from:",
      },
      {
        type: "ul",
        items: [
          "**Turn on instant notifications** for form submissions, Google Business Profile messages and calls you miss, and reply with a quick text when you cannot pick up. If missed calls are the bigger leak, an [AI voice agent](/ai-agents) can answer them and book the job.",
          "**Use a short quote form** that captures the essentials (service, address or zip, size, preferred date) so your first reply can include a price range or a booking time.",
          "**Publish your answers.** A clear pricing and FAQ page answers the questions that would otherwise wait for a callback.",
          "**Answer after hours.** Many people request quotes in the evening. An AI chat agent on your website can answer common questions, collect the job details and contact information, and hand the conversation to you in the morning.",
        ],
      },
      {
        type: "p",
        text: "That last point is what our own product does. ConvoAI is the Serverlys [AI chatbot for your website](/ai-agents): it answers visitors in the messenger on your site, captures them as contacts in a built-in CRM, and hands off to a person instantly when needed. ConvoAI Essentials is included at $0 with every Serverlys hosting plan (1 agent, 65 AI replies every 2 weeks), and ConvoAI Pro at $49 a month adds unlimited replies, [WhatsApp automation](/whatsapp-automation) and email channels, a knowledge base and appointment booking. We cover the setup in [what AI agents can do for a small business](/blog/what-ai-agents-can-do-for-a-small-business).",
      },
      AI_AGENT_PLANS_IMG,
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Quitting a marketplace before anything replaces it.** Build owned channels first, then reduce spend as they start producing.",
          "**Not tracking where jobs come from.** Ask every new customer how they found you and write it down. Without it, you cannot tell which channel pays.",
          "**A website with no clear way to book.** If a visitor has to hunt for your phone number, they go back to the search results.",
          "**Letting reviews stop.** A profile whose newest review is a year old looks less active than one with reviews from last week.",
          "**Slow replies.** Every channel is wasted if the enquiry sits until the next day.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is Angi the same as HomeAdvisor now?" },
      {
        type: "p",
        text: "They belong to the same company, Angi Inc. Angi's pro help pages say the HomeAdvisor pro product is now called Angi Leads, and pros manage leads through the Angi for Pros app. HomeAdvisor branding still appears on some pages.",
      },
      { type: "h3", text: "Do Google Local Services Ads charge per click?" },
      {
        type: "p",
        text: "No. Local Services Ads charge for valid leads, such as a qualifying phone call, message or booking request, within a weekly budget you set. Google reviews charged leads and automatically credits ones it finds invalid or duplicate within a 30-day window.",
      },
      { type: "h3", text: "How long does it take for a website to bring in leads?" },
      {
        type: "p",
        text: "A website linked from your Google Business Profile can bring enquiries soon after launch, because people who find your profile click through to it. Ranking the website itself for competitive local searches usually takes several months of local SEO work, reviews and links.",
      },
      { type: "h3", text: "Can I offer customers a discount for leaving a review?" },
      {
        type: "p",
        text: "No. Google's policy forbids offering discounts, free services or payment in exchange for reviews, and US law bans buying reviews. You can, however, reward customers for referring a friend, as long as the reward is not tied to writing a review.",
      },
      { type: "h3", text: "What is the cheapest way to get home-service leads?" },
      {
        type: "p",
        text: "The lowest-cost channels are the ones you own: a complete Google Business Profile, reviews from every happy customer, a referral offer, and booking repeat visits before you leave a job. They cost time rather than money, and they keep working without a per-lead fee.",
      },
      { type: "h2", id: "next-step", text: "Build the channels you own" },
      {
        type: "p",
        text: "You do not need to do everything at once. A practical order: complete your Google Business Profile this week, start asking every customer for a review, put up a simple website with a quote form, then add referrals and local SEO. If you want a site built for the job, see our [cleaning company websites](/cleaning-company-websites) or [website design](/website-design) plans; if you want the SEO handled, see [SEO plans](/seo).",
      },
    ],
  },

  // ──────────────────────────────────────────────────────── Facebook ads
  {
    slug: "facebook-ads-for-small-business",
    title: "How to Run Facebook Ads for Small Businesses",
    seoTitle: "How to Run Facebook Ads for Small Business (Step by Step)",
    description:
      "Step-by-step guide to Facebook ads for small businesses: Ads Manager setup, Pixel and Conversions API, objectives, audiences, budget, creative and measurement.",
    category: "Marketing",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Facebook and Instagram ads let a small business put an offer in front of people in a specific area, with specific interests, for whatever budget it chooses. That flexibility is also why so many first campaigns waste money: the platform will happily spend your budget on the wrong goal, the wrong people or an ad that nobody stops for.",
      },
      {
        type: "p",
        text: "This guide walks through running Meta ads (Facebook, Instagram and Meta's other placements are all bought in the same place) step by step: setting up your accounts, installing the Meta Pixel and Conversions API, choosing the right campaign objective, building audiences, setting a budget, making creative that works, the special rules for some industries, and how to tell whether it is paying off. Settings and names below are as Meta documents them in December 2026; Meta changes its interface often, so the official help pages are linked throughout.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Set up a business portfolio, an ad account and a Facebook Page, then install the Meta Pixel and the Conversions API so Meta can see what people do on your website. Pick the objective that matches the result you actually want (usually Leads or Sales for a small business, not Traffic or Engagement), start with a broad local audience and a budget you can afford to lose while learning, and run two or three distinct ads. Housing, employment, financial and political ads have special rules. Judge results by cost per lead or sale and by real customers, not likes or clicks.",
      },
      { type: "h2", id: "before-you-start", text: "Before you spend anything: three questions" },
      {
        type: "p",
        text: "Ads amplify what you already have. If the basics are missing, they amplify that too. Answer these first:",
      },
      {
        type: "ol",
        items: [
          "**What is the one action you want?** A phone call, a quote request, a booking, a purchase, a message. Pick one per campaign.",
          "**Where will people take that action?** A landing page on your website, a Meta instant form, Messenger or [WhatsApp](/whatsapp-automation). If it is your website, the page must load fast on a phone and make the action obvious.",
          "**What is a customer worth?** Roughly how much profit does a new customer bring in, including repeat business? This tells you how much you can afford to pay per lead or sale.",
        ],
      },
      {
        type: "p",
        text: "If you do not have a page that converts yet, fix that first. Our guide to [conversion rate optimization](/blog/conversion-rate-optimization) covers what makes a landing page work, and [pages every small business website needs](/blog/pages-every-small-business-website-needs) covers the rest of the site.",
      },
      { type: "h2", id: "step-1-account-setup", text: "Step 1: Set up Meta Business Suite and Ads Manager" },
      {
        type: "p",
        text: "You can boost a post straight from your Page, but for anything beyond a quick test you should use Ads Manager, which gives you control over the objective, audience, placements and measurement. The pieces you need:",
      },
      {
        type: "ul",
        items: [
          "**A Facebook Page for your business** (and, ideally, a linked Instagram professional account). Ads run from your Page's identity.",
          "**A business portfolio** (formerly called Business Manager), managed through Meta Business Suite. It owns your Page, ad account and pixel, so access does not depend on one person's personal profile.",
          "**An ad account** inside that portfolio, with your business details, currency and time zone set correctly. These are hard or impossible to change later.",
          "**A payment method** on the ad account, and a spending limit if you want a hard ceiling while you learn.",
          "**People access:** add a second admin you trust, and give any agency partner access through the portfolio rather than sharing your login.",
        ],
      },
      {
        type: "callout",
        title: "Use two-factor authentication",
        text: "Ad accounts with a saved card are a common target for account takeovers. Turn on two-factor authentication for every admin and keep a second admin on the business portfolio, so one compromised profile cannot lock you out of your own ads.",
      },
      { type: "h2", id: "step-2-pixel-and-conversions-api", text: "Step 2: Install the Meta Pixel and Conversions API" },
      {
        type: "p",
        text: "Without measurement, Meta can only optimize for what happens on its own apps (clicks, likes, video views). With it, Meta can see who requested a quote or bought, and find more people like them. Meta offers two complementary tools:",
      },
      {
        type: "ul",
        items: [
          "**The Meta Pixel** is a piece of code on your website that records actions in the visitor's browser. Meta's [setup guide](https://www.facebook.com/business/help/952192354843755) has two steps: create the pixel in Events Manager and add the base code to every page (or use a partner integration), then set up events such as Lead or Purchase.",
          "**The Conversions API** sends the same events from your server, which helps when browsers block or limit tracking. Meta's [comparison of setup options](https://www.facebook.com/business/help/433493041367251) lists a one-click, web-only \"Meta-enabled\" option, partner integrations (Shopify, WooCommerce, Wix and others take a few clicks), and a direct integration that needs a developer. Events sent through both are deduplicated.",
        ],
      },
      {
        type: "ol",
        items: [
          "In Events Manager, choose **Connect data**, then **Web**, name your pixel and enter your website address to check for a partner integration.",
          "If you are on WordPress or WooCommerce, use Meta's official integration or a well-maintained plugin; otherwise paste the base code just before the closing head tag on every page.",
          "Set up the events that matter: usually **Lead** on your quote-form thank-you page, **Contact** for click-to-call, **Schedule** for bookings, and **Purchase** for online sales.",
          "Turn on the Conversions API using the simplest option your platform supports.",
          "Use **Test events** in Events Manager to confirm each event fires once when you complete the action yourself.",
        ],
      },
      {
        type: "p",
        text: "Two housekeeping points. First, update your privacy policy to say you use Meta's tools, and follow the consent rules that apply where your visitors are (cookie consent is required in many countries). Second, keep the event names consistent; changing them later breaks your reporting history.",
      },
      { type: "h2", id: "step-3-choose-objective", text: "Step 3: Choose the right campaign objective" },
      {
        type: "p",
        text: "The objective tells Meta's delivery system what result to find. This is the single most important setting, because Meta will optimize for exactly what you choose. Ads Manager has six simplified objectives, described in Meta's guide on [how to choose an ad objective](https://www.facebook.com/business/help/1438417719786914):",
      },
      {
        type: "table",
        head: ["Objective", "What Meta optimizes for", "Good small-business use"],
        rows: [
          ["Awareness", "Reaching the most people likely to remember your ad", "A new business or a rebrand in a defined area"],
          ["Traffic", "Sending people to a destination (website, app, Page)", "Rarely the best choice; finds clickers, not buyers"],
          ["Engagement", "Messages, video views, post engagement and other on-ad or Page actions", "Starting conversations in Messenger or WhatsApp"],
          ["Leads", "Leads via instant forms, messages, calls or sign-ups", "Quote requests, consultations, bookings for service businesses"],
          ["App promotion", "App installs and in-app actions", "Only if you have an app"],
          ["Sales", "People likely to buy (and other conversion events)", "Online stores and bookable services with tracked conversions"],
        ],
      },
      {
        type: "p",
        text: "For most local and service businesses, **Leads** is the right starting point. For online stores with the Pixel firing on purchases, **Sales**. Choosing Traffic because clicks are cheaper is the classic mistake: Meta will dutifully find the people who click most, who are not necessarily the people who buy.",
      },
      {
        type: "p",
        text: "Inside the campaign you also choose a **conversion location** (website, instant form, Messenger, WhatsApp, calls) and a **performance goal** (for example, maximize number of leads). Instant forms are quick to set up and keep people on Facebook, but leads can be lower intent; a short form on your website plus the Pixel often gives better-qualified enquiries. Test both if volume allows.",
      },
      { type: "h2", id: "step-4-audiences", text: "Step 4: Build your audience" },
      {
        type: "p",
        text: "Meta's delivery system has become good at finding buyers inside a broad audience once it has conversion data, so for a small business the main job is getting location right and not over-narrowing.",
      },
      {
        type: "ul",
        items: [
          "**Location first.** Set the area you actually serve: a radius around your address or a list of towns or postal codes. For local businesses, choose people who live in or were recently in the area.",
          "**Start broad.** Age and gender ranges that match your real customers, and few or no interest layers. Very narrow audiences cost more and give the system less room to learn.",
          "**Custom audiences** are people who already know you: website visitors (from the Pixel), people who engaged with your Page or Instagram, and customer lists you upload (only with a lawful basis, such as customers who agreed to marketing).",
          "**Lookalike audiences** find people similar to a source audience, such as past customers. They need a decent-sized source to work well.",
          "**Retargeting** (showing ads to recent website visitors) is usually the cheapest source of leads, but the audience is small. Run it alongside a prospecting campaign, not instead of one.",
        ],
      },
      {
        type: "p",
        text: "Meta also offers an automated audience option (Advantage+ audience) that treats your selections as suggestions and expands beyond them when it predicts better results. It is worth testing once your Pixel is recording conversions.",
      },
      { type: "h2", id: "step-5-budget", text: "Step 5: Set a budget and let it learn" },
      {
        type: "p",
        text: "There is no universal right budget, and anyone quoting a typical cost per click for your industry without knowing your area, offer and audience is guessing. What matters is the cost per result you can afford, which you worked out in the first section. Some practical rules:",
      },
      {
        type: "ul",
        items: [
          "**Daily or lifetime budget.** A daily budget is easiest to manage for an ongoing campaign; a lifetime budget suits a dated promotion or event.",
          "**Budget for learning.** Each new ad set goes through a learning phase in which results are less stable. Meta says an ad set becomes [\"learning limited\"](https://www.facebook.com/business/help/269269737396981) when it is unlikely to get about 50 optimization events in the week after your last significant edit. If your budget cannot produce that many leads, consolidate into fewer ad sets or optimize for a more frequent event.",
          "**Fewer ad sets, more budget each.** One campaign with one or two ad sets usually beats ten tiny ones for a small budget.",
          "**Do not tinker daily.** Changing targeting, creative or the optimization event counts as a [significant edit](https://www.facebook.com/business/help/316478108955072) and restarts learning. Give changes several days before judging.",
          "**Set an account spending limit** while you are learning, so a mistake cannot run away with your card.",
        ],
      },
      { type: "h2", id: "step-6-creative", text: "Step 6: Make ads people stop for" },
      {
        type: "p",
        text: "Creative (the image or video and the words) does more of the targeting work than it used to: the right people stop for an ad that speaks to them. For a small business, real and specific beats polished and generic.",
      },
      {
        type: "ul",
        items: [
          "**Show the real thing.** Your team, your work, the before-and-after, the product in someone's hands. Photos and short videos shot on a phone often outperform stock imagery.",
          "**Lead with the customer's problem or result** in the first line and the first second of video. \"Move-out cleaning, deposit-ready, booked this week\" beats \"Welcome to Sparkle Co.\"",
          "**Make an offer clear:** what they get, where, and what to do next. A specific call to action (Get quote, Book now, Send message) matched to the objective.",
          "**Design for vertical and sound-off.** Most placements are on phones; add captions to video and use a 4:5 or 9:16 version.",
          "**Run two or three genuinely different ads** per ad set (a different angle, not a different shade of blue), then keep the winners and replace the losers every few weeks.",
          "**Keep claims honest.** Meta's ad policies and consumer law apply. Do not promise results you cannot show, and do not use before-and-after images in categories where Meta restricts them.",
        ],
      },
      {
        type: "p",
        text: "A free way to research ideas is Meta's public Ad Library, which shows active ads from any Page. Look at what businesses in other cities in your trade are running for long periods; long-running ads tend to be the ones that work.",
      },
      { type: "h2", id: "special-ad-categories", text: "Special ad categories: housing, employment, financial and political ads" },
      {
        type: "p",
        text: "Some ads must be declared in a special ad category when you create the campaign. Meta's guide on [how to choose a special ad category](https://www.facebook.com/business/help/298000447747885) lists four:",
      },
      {
        type: "ul",
        items: [
          "**Housing:** listings for sale or rent, homeowners and mortgage insurance, mortgage loans, housing repairs, home equity and appraisal services.",
          "**Employment:** job openings, internships, certification programs, job fairs and job boards.",
          "**Financial products and services:** this replaced the older credit category; since January 21, 2025 it is required for US advertisers or US audiences, and covers loans, credit cards, banking, insurance, investment and buy-now-pay-later offers, among others (Meta's [financial products page](https://www.facebook.com/business/help/567423788405762) lists what is in and out).",
          "**Social issues, elections or politics:** requires authorization and a \"paid for by\" disclaimer.",
        ],
      },
      {
        type: "p",
        text: "For housing, employment and financial ads, audience tools are restricted: you cannot target by age, gender or postal code, lookalike and exclusion targeting are unavailable, some interests are removed, and city or pin-drop locations use an expanded radius. That matters for small businesses more often than people expect: a real estate agent, a mortgage broker, a staffing agency, an insurance agent, or a recruiting post for your own business all fall in. Note that Meta's housing examples include housing repairs, so if you are unsure whether your home-service ad is covered, read Meta's examples before launching; ads that should be in a category and are not can be rejected.",
      },
      { type: "h2", id: "step-7-measure", text: "Step 7: Measure what matters" },
      {
        type: "p",
        text: "Ads Manager reports a lot of numbers. A small business needs only a few, and the most important ones are outside Ads Manager.",
      },
      {
        type: "table",
        head: ["Metric", "What it tells you", "Watch out for"],
        rows: [
          ["Cost per result (lead, purchase)", "What each outcome costs on Meta's count", "Meta's attribution counts results it believes the ad influenced"],
          ["Results vs your own records", "Whether the leads are real and turn into jobs", "Spam form fills, duplicates, wrong area"],
          ["Click-through rate (link)", "Whether the ad is relevant enough to click", "High CTR with no leads points to the landing page"],
          ["Frequency", "How often the same person sees the ad", "Rising frequency and falling results mean creative fatigue"],
          ["Cost per customer", "The number that decides profitability", "Needs your own tracking of which leads became customers"],
        ],
      },
      {
        type: "ul",
        items: [
          "**Tag your links with UTM parameters** so [Google Analytics](/blog/google-analytics-4-guide) shows which visits and conversions came from Meta, as a second opinion beside Ads Manager.",
          "**Ask every new customer how they found you** and record it. Simple, and often the most honest data you have.",
          "**Compare channels on cost per customer,** not cost per click. A pricier lead that books is cheaper than a cheap one that does not.",
          "**Give it a fair test window.** Decide in advance how much you will spend before judging (enough for several dozen results, if your budget allows), then stop, change one thing, or scale.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Boosting posts as a strategy.** Boosting is fine for a quick test; it hides most of the controls that make ads profitable.",
          "**Choosing Traffic or Engagement when you want customers.** Meta optimizes for exactly what you choose.",
          "**No Pixel or broken events.** The system cannot find buyers it cannot see. Test events before launch.",
          "**Too many tiny ad sets.** Spreading a small budget across many audiences keeps everything stuck in learning.",
          "**Changing things every day.** Each significant edit restarts learning.",
          "**Sending ads to the homepage.** Send them to a page about the specific offer in the ad, with one clear action.",
          "**Slow follow-up on leads.** A lead from an ad goes cold fast; reply within minutes if you can. An AI chat agent on your site, such as [ConvoAI](/ai-agents), can answer and capture visitors around the clock.",
          "**Ignoring special ad categories.** Rejected ads and restricted accounts cost more time than the setting does.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How much should a small business spend on Facebook ads?" },
      {
        type: "p",
        text: "Start from what a customer is worth to you and how many leads you need, not from a generic figure. Choose a test budget you can afford to spend while learning, ideally enough for each ad set to generate a steady flow of results, then scale what produces customers at a profitable cost.",
      },
      { type: "h3", text: "Is boosting a post the same as running an ad?" },
      {
        type: "p",
        text: "A boost is a simplified ad created from an existing post, with limited choices of goal, audience and placement. Ads Manager gives you the full set of objectives, conversion locations, audiences and reporting, which is why it is the better tool once you are spending regularly.",
      },
      { type: "h3", text: "Do I need the Meta Pixel to run ads?" },
      {
        type: "p",
        text: "No, but without the Pixel or the Conversions API, Meta cannot see leads or sales on your website, so it can only optimize for on-platform actions and you cannot measure website results in Ads Manager. If your ads send people to your website, install both.",
      },
      { type: "h3", text: "Which campaign objective is best for a local service business?" },
      {
        type: "p",
        text: "Usually Leads, with a website form, an instant form, calls or Messenger as the conversion location. If you sell online with purchase tracking set up, use Sales. Traffic and Engagement optimize for clicks and interactions, which are not the same as customers.",
      },
      { type: "h3", text: "How long should I run a Facebook ad before judging it?" },
      {
        type: "p",
        text: "Long enough to get past the learning phase and collect a meaningful number of results, which for most small budgets means at least a week or two without significant edits. Decide your test budget and success metric up front, and judge on cost per lead or customer rather than first-day results.",
      },
      { type: "h2", id: "get-help", text: "Get the foundation right" },
      {
        type: "p",
        text: "Ads work best on top of a fast website with a clear offer and a steady organic presence. If you want social handled for you, our [social media management](/social-media) plans cover posting and community management, and the Pro plan includes paid ads setup on Meta or Google (setup only; the ad spend is yours). For search, our [marketing plans](/marketing) are powered by our [SEO plans](/seo): local SEO, Google Business Profile optimization, content, links and a monthly report. They do not include paid ads, which keeps the two jobs separate and the reporting honest.",
      },
      MARKETING_PLANS_IMG,
      {
        type: "p",
        text: "Building the rest of the funnel? See [how to get your first 100 customers](/blog/get-your-first-100-customers) for a channel-by-channel plan, or [how to generate leads without paying Angi or HomeAdvisor](/blog/get-leads-without-angi-or-homeadvisor) if you run a home-service business.",
      },
    ],
  },

  // ─────────────────────────────────────────────── first 100 customers
  {
    slug: "get-your-first-100-customers",
    title: "How to Get Your First 100 Customers",
    description:
      "A phased playbook for your first 100 customers: 10 from your network, 40 from local partnerships and community, 50 from repeatable channels, with scripts.",
    category: "Marketing",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "The first customer is the hardest, and the next 99 are not much easier if you are guessing. There is no single trick that gets a new business to 100 customers. What works is a sequence: start with the people who already know you, widen to your local community and partners, then build one or two channels you can repeat every week.",
      },
      {
        type: "p",
        text: "This playbook splits the first 100 into three phases, with scripts you can adapt, a simple tracking sheet, a referral program, and the website basics that turn interest into paying customers. It works for service businesses, local shops and small online businesses alike. The numbers per phase are a planning guide, not a rule.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Customers 1 to 10 come from people who already know you: ask directly and personally. Customers 11 to 50 come from local partnerships, communities and doing things that do not scale, like personal follow-ups. Customers 51 to 100 come from one or two repeatable channels (search, a referral program, ads or content) that you measure and improve. Track every lead in one sheet, ask every customer for a review and a referral, and make sure your website makes buying or booking obvious.",
      },
      { type: "h2", id: "before-you-start", text: "Before you start: be clear on who and what" },
      {
        type: "p",
        text: "Outreach is much easier when you can say in one sentence who you help and what you do for them. Write it down before you message anyone:",
      },
      {
        type: "code",
        lang: "text",
        code: "I help [specific customer] with [specific problem]\nso they can [result they care about].\n\nExample: I help busy families in [town] keep their home clean\nwith a reliable fortnightly clean, so weekends are for them.",
      },
      {
        type: "ul",
        items: [
          "**Pick a starter offer** that is easy to say yes to: a first visit, a fixed-price package, a trial month, a starter bundle. Clear price, clear outcome.",
          "**Have one place to send people:** a simple website with your offer, price or price range, and a way to book or buy. A social profile alone makes it harder to look established.",
          "**Decide how you will take payment** and bookings before the first yes, so you do not lose momentum.",
        ],
      },
      {
        type: "p",
        text: "The SBA's free guide to [marketing and sales](https://www.sba.gov/business-guide/manage-your-business/marketing-sales) is a useful companion for defining your customer. Still choosing what to sell? See [profitable business ideas](/blog/profitable-business-ideas) and [how to start a business with $500](/blog/start-a-business-with-500-dollars) first.",
      },
      { type: "h2", id: "phase-1-first-10", text: "Phase 1: Your first 10 customers from your network" },
      {
        type: "p",
        text: "Your first customers almost always come from people who already know and trust you: friends, family, former colleagues, neighbors, people from your gym, church, school or clubs. The aim is not to pressure anyone; it is to tell people clearly what you now do and ask whether they, or someone they know, need it.",
      },
      {
        type: "ol",
        items: [
          "**List 50 to 100 people** you could message personally. Go through your phone contacts, social connections and email.",
          "**Message them one by one,** not in a group blast. Personal messages get replies; announcements get likes.",
          "**Ask for two things:** whether they need it, and whether they know someone who does.",
          "**Follow up once** a few days later if they do not reply. Then leave it.",
          "**Over-deliver for these customers** and ask each one for an honest review and a referral when the job is done.",
        ],
      },
      { type: "h3", text: "A message you can adapt" },
      {
        type: "code",
        lang: "text",
        code: "Hi [name], hope you're well! Quick news: I've started [business],\nhelping [customer type] with [problem]. I'm taking on my first\nclients this month and offering [starter offer].\n\nWould that be useful for you? And if not, do you know anyone who\nmight need it? I'd really appreciate an intro.\n\nHere's the page with details: [link]",
      },
      {
        type: "p",
        text: "Should you give friends a discount? A modest launch offer is fine, but avoid working for free: paying customers give you real feedback, real testimonials and proof the offer works at your price.",
      },
      { type: "h2", id: "phase-2-next-40", text: "Phase 2: The next 40 from local, community and partnerships" },
      {
        type: "p",
        text: "Once your inner circle is tapped, widen to places where your customers already gather and to businesses that serve the same customers. This is the \"do things that don't scale\" phase: personal, hands-on, and the best way to learn what customers really want.",
      },
      { type: "h3", text: "Get listed where people look" },
      {
        type: "ul",
        items: [
          "**Google Business Profile.** If you serve a local area, set up and complete your [Business Profile](https://support.google.com/business/answer/3038177) now. It is free and it is how people find local businesses on Google Maps. Our [local SEO guide](/blog/local-seo-guide) covers it step by step.",
          "**Industry directories and marketplaces** that customers in your field actually use.",
          "**Nextdoor, local Facebook groups and community boards,** following each group's rules about promotion.",
        ],
      },
      { type: "h3", text: "Partner with businesses that share your customers" },
      {
        type: "p",
        text: "A wedding photographer and a florist, a cleaner and a realtor, an accountant and a business lawyer, a dog groomer and a pet store: each sees the other's customers first. Offer to refer customers both ways, swap flyers, or create a joint offer. One good partner can send more customers than a month of posting.",
      },
      {
        type: "code",
        lang: "text",
        code: "Hi [name], I run [business] - we [what you do] for [customers].\nA lot of my customers ask me about [their service], and I'd love to\nhave someone reliable to recommend.\n\nWould you be open to a quick coffee to see if we could refer\ncustomers to each other? Happy to come to you.",
      },
      { type: "h3", text: "Show up in your community" },
      {
        type: "ul",
        items: [
          "**Local events, markets and meetups** where your customers are. Bring a simple way to book or sign up on the spot.",
          "**Teach something:** a free workshop, a talk at the library, a short how-to video. Teaching builds trust faster than selling.",
          "**Help in public:** answer questions in local groups and industry forums without pitching. People remember who was useful.",
        ],
      },
      { type: "h3", text: "Follow up personally" },
      {
        type: "p",
        text: "At this stage, every enquiry deserves a fast, personal reply and a follow-up if they go quiet. Handwritten thank-you notes, a check-in call after the first job, and remembering details are what turn early customers into fans who refer others.",
      },
      { type: "h2", id: "phase-3-next-50", text: "Phase 3: The next 50 from repeatable channels" },
      {
        type: "p",
        text: "By now you know who buys, why, and what they say about you. The job in this phase is to pick one or two channels you can run every week, measure them, and improve them. Do not try them all at once.",
      },
      {
        type: "table",
        head: ["Channel", "Best for", "Time to results", "Main cost"],
        rows: [
          ["Local SEO and Google Business Profile", "Local services and shops", "Months, then steady", "Time or an SEO service"],
          ["Content and SEO", "Businesses customers research before buying", "Months", "Time"],
          ["Referral program", "Everyone with happy customers", "Weeks", "The reward you give"],
          ["Paid social (Facebook, Instagram)", "Visual offers, local promotions, ecommerce", "Days", "Ad spend"],
          ["Search ads", "High-intent services people search for", "Days", "Ad spend"],
          ["Email list", "Repeat purchases, seasonal offers", "Weeks", "Low"],
        ],
      },
      {
        type: "p",
        text: "For ads, our step-by-step guide to [running Facebook ads for small businesses](/blog/facebook-ads-for-small-business) covers setup, objectives and budgets. For search, [how to rank on Google](/blog/how-to-rank-on-google) is the place to start, or our [SEO services](/seo) can do that work for you. If you serve homes, [how to generate leads without paying Angi or HomeAdvisor](/blog/get-leads-without-angi-or-homeadvisor) compares the options side by side.",
      },
      { type: "h2", id: "referral-program", text: "Build a simple referral program" },
      {
        type: "p",
        text: "A referral program turns your growing customer base into a channel. Keep it simple enough to explain in one sentence.",
      },
      {
        type: "ol",
        items: [
          "**Choose a reward** that costs you less than finding a customer another way and feels generous: a credit, a free add-on, or a discount for both sides.",
          "**Make it easy to share:** a short link or code, and a ready-written message customers can forward.",
          "**Ask at the high points:** right after a great result, when someone thanks you, and in your follow-up email.",
          "**Track who referred whom** in your sheet and deliver the reward promptly. A forgotten reward kills the program.",
          "**Keep rewards for referrals, not reviews.** Google's policies forbid incentives for reviews, and if customers promote you publicly in exchange for a reward, US rules on endorsements expect that connection to be disclosed.",
        ],
      },
      { type: "h2", id: "tracking-sheet", text: "A tracking sheet for your first 100" },
      {
        type: "p",
        text: "You do not need a CRM to start. A spreadsheet with these columns is enough to see which channels work and who needs a follow-up:",
      },
      {
        type: "table",
        head: ["Column", "Example", "Why"],
        rows: [
          ["Date", "2027-01-08", "See trends by week"],
          ["Name and contact", "J. Rivera, phone/email", "Follow-up"],
          ["Source", "Referral: A. Chen", "Know which channel works"],
          ["What they want", "Fortnightly clean, 3-bed", "Quote quickly"],
          ["Stage", "Quoted / Booked / Lost", "See where people drop off"],
          ["Value", "$140 per visit", "Know what each channel brings in"],
          ["Next step and date", "Call back Friday", "Nothing slips"],
          ["Review / referral asked?", "Yes / Yes", "Build the next channel"],
        ],
      },
      {
        type: "p",
        text: "Once a week, count customers by source. After a month or two you will see which one or two channels are worth doubling down on, which is the whole point of Phase 3.",
      },
      { type: "h2", id: "website-conversion-basics", text: "Website basics that turn visitors into customers" },
      {
        type: "p",
        text: "Nearly every channel above sends people to your website at some point. If the site is confusing, slow or hard to act on, you pay for that leak in every channel. The basics:",
      },
      {
        type: "ul",
        items: [
          "**Say what you do, for whom and where** in the first screen, in plain words.",
          "**One primary action** on every page: book, call, get a quote or buy, as a clear button.",
          "**Prices or price ranges** where you can. Hidden pricing makes many people leave instead of asking.",
          "**Proof:** real reviews, photos of your work, your face and name. Never invent testimonials.",
          "**Fast and mobile-friendly.** Most visitors are on a phone; a slow page loses them before they read anything.",
          "**Answer questions instantly.** A clear FAQ helps, and a [website chat agent](/ai-agents) can answer questions and capture contacts when you are busy.",
        ],
      },
      {
        type: "p",
        text: "Our guide on [conversion rate optimization](/blog/conversion-rate-optimization) goes deeper, and [small business website examples](/blog/small-business-website-examples) shows what good looks like.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Waiting for the perfect brand or website** before telling anyone. Start conversations now; polish as you learn.",
          "**Mass messages instead of personal ones.** Ten personal messages beat a hundred copy-paste ones.",
          "**Trying every channel at once.** Spread thin, nothing gets good enough to work.",
          "**Not asking.** Not for the sale, not for the review, not for the referral. Most people are happy to help when asked directly.",
          "**Not tracking sources,** so you cannot tell what to repeat.",
          "**Discounting too deep.** Customers won on a huge discount often leave when the price returns.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long does it take to get 100 customers?" },
      {
        type: "p",
        text: "It varies widely with the business, the price point and how much time you put into outreach. A low-priced local service can reach 100 customers far faster than a high-ticket consultancy. Track your weekly numbers by source and you will see your own pace within the first month or two.",
      },
      { type: "h3", text: "Should I offer my first customers a discount?" },
      {
        type: "p",
        text: "A modest launch offer or a founding-customer rate can help early customers take a chance on you. Keep it time-limited and avoid working for free, because paying customers give better feedback and prove the business works at a real price.",
      },
      { type: "h3", text: "Do I need a website to get my first customers?" },
      {
        type: "p",
        text: "You can win your first few from your network without one, but a simple website with your offer, prices and a way to book makes you look established and gives every other channel somewhere to send people. It also lets you own your customer relationships instead of relying on a social platform.",
      },
      { type: "h3", text: "Are paid ads a good way to get the first customers?" },
      {
        type: "p",
        text: "They can be, once you know who buys and have a page that converts. Before that, ads mostly buy expensive lessons. Most businesses do better getting the first customers through their network and community, then using ads to scale an offer that already works.",
      },
      { type: "h3", text: "How do I ask for referrals without being pushy?" },
      {
        type: "p",
        text: "Ask right after a good result, keep it short, and make it easy: tell customers who you help best and give them a link or message they can forward. Offering a reward for both sides makes the ask feel like a favor to their friend rather than to you.",
      },
      { type: "h2", id: "next-step", text: "Give every channel a place to land" },
      {
        type: "p",
        text: "Every phase of this playbook points people to one place: your website. If you do not have one yet, or yours does not make booking easy, our [website design](/website-design) plans build a site around your offer for a one-time price (Starter starts at $1,399 for six designed pages, with WordPress, a blog and analytics set up), and [business email](/business-email) gives you a professional address for outreach. When you reach Phase 3, our [marketing plans](/marketing) can run local SEO, content and links for you.",
      },
      {
        type: "image",
        src: "/blog/plans/design-plans.webp",
        alt: "Serverlys website design plan cards with one-time prices: Starter from $1,399 for 6 designed pages, Plus from $1,899, Pro from $2,699 and Signature from $5,295.95 with an online store, bookings, ConvoAI chat and 12 months of hosting.",
        w: 1408,
        h: 1654,
        caption:
          "Serverlys website design plans as shown on [serverlys.com/website-design](/website-design), December 2026. Prices in USD; check the page for current pricing.",
        href: "/website-design",
      },
    ],
  },
];
