import type { Article } from "../types";

/**
 * Rewritten 2026-12-13 (batch 4). The original carried unsourced statistics
 * ("70% of clicks", "2.7x more likely", "42% more direction requests", "500%
 * growth", review-revenue figures) and a stale claim that posts expire after
 * 7 days; all removed. Google Business Profile rules are from Google's
 * "Guidelines for representing your business on Google" (support answer
 * 3038177), local ranking factors from support answer 7091, review rules from
 * Google's contributed-content policy (7400114) and "Tips to get more reviews"
 * (3474122), and the FTC rule from its 2024-08-14 press release and the
 * Federal Register notice (16 CFR Part 465, effective 2024-10-21). SEO plan
 * prices are from src/data/seo-plans.ts and the screenshot.
 */
export const article: Article = {
  slug: "local-seo-guide",
  title: "Local SEO for Small Businesses: Complete Guide",
  description:
    "Local SEO for small businesses: a Google Business Profile that follows Google's rules, consistent NAP, honest reviews, local pages, citations and tracking.",
  category: "Marketing",
  published: "2026-06-24",
  updated: "2026-12-13",
  body: [
    {
      type: "p",
      text: "When someone searches “plumber near me” or “coffee shop in [your town]”, Google usually shows a map with a few business listings before the regular results. Those listings come from Google Business Profile, and the order they appear in is decided by local ranking signals that work differently from ordinary SEO.",
    },
    {
      type: "p",
      text: "Local SEO is the work of earning a place in those results and in the local organic results below them. This guide covers everything a small business needs: how local ranking works, setting up your Google Business Profile within Google's rules, consistent business details, reviews (including what Google and the FTC prohibit), local pages on your website, citations, links and how to track results.",
    },
    {
      type: "callout",
      title: "The short version",
      text: "Claim and verify your Google Business Profile, use your real business name with no added keywords, and if you serve customers at their location, hide your address and set a realistic service area. Keep your name, address and phone number identical everywhere. Ask every happy customer for an honest review, never pay or reward people for reviews, and reply to the reviews you get. Give each service and area a genuinely useful page on your website, then track calls, direction requests and website visits from your profile.",
    },
    { type: "h2", id: "how-local-rankings-work", text: "How local rankings work" },
    {
      type: "p",
      text: "Google says local results are based mainly on [three factors](https://support.google.com/business/answer/7091): relevance, distance and prominence. It doesn't publish exact weights, but each one points to things you can work on.",
    },
    {
      type: "table",
      head: ["Factor", "What Google means", "What you can do"],
      rows: [
        ["Relevance", "How well your profile matches what the person searched", "Choose accurate categories, list your services, and describe your business clearly and completely"],
        ["Distance", "How far your business is from the searcher or the location in the search", "Use an accurate address or service area; you can't move closer, so don't fake it"],
        ["Prominence", "How well known your business is, online and off", "Earn reviews, links, mentions in local media and directories, and keep a strong website"],
      ],
    },
    {
      type: "p",
      text: "Google says prominence is also based on things like [how many websites link to your business and how many reviews you have](https://support.google.com/business/answer/7091), so local SEO and your website's SEO work together. Our guide to [how to rank your website on Google](/blog/how-to-rank-on-google) covers the website side.",
    },
    { type: "h2", id: "google-business-profile", text: "Set up your Google Business Profile the right way" },
    {
      type: "p",
      text: "Your Google Business Profile is free, and it's the single most important piece of local SEO. Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) are strict, and breaking them can get a profile suspended, so set it up correctly from the start. For a field-by-field walkthrough, see our [Google Business Profile setup guide](/blog/google-business-profile-setup).",
    },
    { type: "h3", text: "Check that you're eligible" },
    {
      type: "p",
      text: "A business qualifies if it has a physical location customers can visit during stated hours, or if it travels to customers at their locations. A rented mailbox or a virtual office where you don't actually work isn't eligible, and Google says a service-area business can't list a virtual office unless it's staffed during business hours. Purely online businesses with no in-person contact don't qualify.",
    },
    { type: "h3", text: "Use your real business name, with no extra keywords" },
    {
      type: "p",
      text: "Your profile name must match the name you use in the real world, on your signage, website and stationery. Google says including unnecessary information in your business name isn't permitted and could result in suspension. That rules out adding marketing taglines, service descriptions, locations, phone numbers or website addresses. “Rivera Plumbing” is correct; “Rivera Plumbing - 24/7 Emergency Plumber Downtown” is keyword stuffing.",
    },
    { type: "h3", text: "Address or service area" },
    {
      type: "ul",
      items: [
        "**Storefront businesses** (shops, restaurants, offices clients visit) show their exact address.",
        "**Service-area businesses** (cleaners, plumbers, mobile groomers, contractors who go to the customer) should hide their address, per Google's guidelines, and list the areas they serve instead. This is how you work from home without publishing your home address.",
        "**Hybrid businesses** that serve customers at an address and also travel can show both.",
        "**Keep the service area realistic.** Google says its boundaries shouldn't extend farther than about two hours of driving time from where you're based, though some businesses may justify more.",
      ],
    },
    { type: "h3", text: "Phone, categories and the rest of the profile" },
    {
      type: "ul",
      items: [
        "**Phone:** a number that connects to your business and that you control directly. Google prefers a local number over a central call-center line.",
        "**Primary category:** the most important choice on the profile. Google advises using as few categories as possible and choosing ones that complete the sentence “this business IS a”, not “this business HAS a”. Don't use categories as keywords.",
        "**Hours:** keep regular and holiday hours accurate.",
        "**Services and products:** list what you actually offer, with clear descriptions.",
        "**Description:** explain what you do, for whom and where, in plain language.",
        "**Photos:** real photos of your premises, team, vehicles and work. Avoid stock photos.",
        "**Website link:** point it to your homepage or the most relevant location page.",
      ],
    },
    { type: "h3", text: "Verify and keep it active" },
    {
      type: "p",
      text: "Google asks you to verify that you own the business before your profile is fully live; the method it offers (video, phone, email or others) varies by business. After that, keep the profile current: answer questions, add new photos, update hours and use posts for offers, events and news.",
    },
    {
      type: "callout",
      title: "Your website matters to your profile",
      text: "Many people tap through from your profile to your website before calling. Make sure it loads fast on a phone, shows the same business details and makes the next step obvious. Our [cloud hosting](/cloud-hosting) includes free SSL and LiteSpeed caching, and our [website design team](/website-design) can build a site for you.",
    },
    { type: "h2", id: "nap-consistency", text: "Keep your name, address and phone consistent (NAP)" },
    {
      type: "p",
      text: "NAP stands for name, address and phone number. Search engines compare your details across your profile, your website, directories and social profiles. When they all match, it's easier to be confident they describe the same real business.",
    },
    {
      type: "ul",
      items: [
        "Pick one exact format and use it everywhere: the same business name, the same street abbreviations (“St” or “Street”, not both), the same suite format and the same phone number.",
        "Put your NAP in your website's footer or contact page as text, not only in an image.",
        "Update every listing when you move or change numbers. Old listings with the wrong phone send customers to a dead end.",
        "If you're a service-area business with a hidden address, keep your name and phone consistent and don't publish the address elsewhere either.",
      ],
    },
    { type: "h2", id: "reviews", text: "Reviews: earn them honestly" },
    {
      type: "p",
      text: "Reviews help people choose you, and they contribute to prominence. They're also where small businesses most often get into trouble, because both Google and the U.S. Federal Trade Commission have clear rules.",
    },
    { type: "h3", text: "What Google prohibits" },
    {
      type: "p",
      text: "Google's [policy on contributed content](https://support.google.com/contributionpolicy/answer/7400114) prohibits reviews posted because of an incentive, reviews that have been paid for “directly or in kind”, and reviews from people with a conflict of interest, such as current or former employees. Merchants may not offer discounts, free goods or services in exchange for reviews, may not discourage negative reviews and may not selectively ask only happy customers. Google's [tips to get more reviews](https://support.google.com/business/answer/3474122) repeat that incentives are strictly prohibited, including incentives to change or remove a negative review.",
    },
    { type: "h3", text: "What the FTC rule prohibits" },
    {
      type: "p",
      text: "In the U.S., the FTC's [rule on consumer reviews and testimonials](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials), announced on August 14, 2024 and in effect since [October 21, 2024](https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials), lets the FTC seek civil penalties from businesses that knowingly break it. Among other things, it prohibits:",
    },
    {
      type: "ul",
      items: [
        "Creating, buying or selling fake reviews or testimonials, including AI-generated ones and reviews from people who never used the business.",
        "Offering compensation or incentives in exchange for reviews that express a particular sentiment, positive or negative.",
        "Reviews by owners, managers, employees or their relatives without clear disclosure of the connection, in certain circumstances.",
        "Suppressing negative reviews through groundless legal threats, intimidation or false accusations.",
        "Buying or selling fake social media indicators, such as bot followers or views.",
      ],
    },
    { type: "h3", text: "How to get more reviews the right way" },
    {
      type: "ol",
      items: [
        "**Ask every customer,** not only the ones you expect to be happy, soon after the job or visit.",
        "**Make it easy.** Share the review link or QR code from your Business Profile by text, email, receipt or a card at the counter.",
        "**Never offer anything in return.** No discounts, entries into prize draws or freebies for reviews.",
        "**Reply to reviews.** Google recommends replying: thank people for positive reviews, and answer negative ones calmly and briefly, without sharing private details. Offer to resolve the problem offline.",
        "**Report reviews that break the rules** (spam, conflicts of interest, offensive content) through your profile instead of arguing publicly.",
      ],
    },
    { type: "h2", id: "local-pages", text: "Build useful local pages on your website" },
    {
      type: "p",
      text: "Your website supports your profile and ranks in the regular results below the map. For local search, three things matter most:",
    },
    {
      type: "ul",
      items: [
        "**A page for each main service,** explaining what's included, who it's for, the areas you serve, typical prices or how quotes work, and how to book.",
        "**Location pages only where you have something real to say.** If you serve several towns, a page per area can help, but it has to be useful: jobs you've done there, local details, specific service notes. Pages that only swap the town name are what Google calls doorway pages in its [spam policies](https://developers.google.com/search/docs/essentials/spam-policies).",
        "**Your business details on the site:** NAP in the footer or contact page, opening hours, a map for storefronts and a tap-to-call phone number.",
      ],
    },
    {
      type: "p",
      text: "You can also add [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) to tell Google your business type, address, hours and contact details in a machine-readable way. It helps Google understand the page; it doesn't guarantee a rich result or a higher ranking. If your site runs on WordPress, our [WordPress SEO guide](/blog/wordpress-seo-guide) shows how plugins add it.",
    },
    { type: "h2", id: "citations", text: "Citations and directories" },
    {
      type: "p",
      text: "Citations are listings of your business on other sites: maps, directories and social platforms. They help customers find you and back up your details. Focus on accuracy and relevance, not volume.",
    },
    {
      type: "table",
      head: ["Where", "Why it matters", "Cost to list"],
      rows: [
        ["Google Business Profile", "Google Maps and local results", "Free"],
        ["Bing Places for Business", "Bing and services that use Bing's data", "Free"],
        ["Apple Maps", "iPhone users searching in Maps and Siri", "Free"],
        ["Facebook business page", "Discovery, reviews and messages", "Free"],
        ["Yelp", "Reviews and discovery in many categories", "Free basic listing; ads are optional"],
        ["Industry directories and associations", "Customers in your trade search there; often a strong link", "Varies; some require membership"],
        ["Chamber of commerce", "Local credibility and a local link", "Membership fee"],
      ],
    },
    {
      type: "p",
      text: "Start with the free listings and make them identical. Only pay for a directory if your customers actually use it.",
    },
    { type: "h2", id: "local-links", text: "Earn local links and mentions" },
    {
      type: "ul",
      items: [
        "**Sponsor local events, teams or charities** that list their sponsors on their websites.",
        "**Join local and trade associations** with member directories.",
        "**Work with complementary businesses:** a florist and a wedding venue, a realtor and a cleaner. Link to each other where it helps customers.",
        "**Pitch local media** when you have real news: an opening, a milestone, a community project.",
        "**Publish something locally useful,** like a seasonal maintenance checklist for your area, that others want to reference.",
      ],
    },
    {
      type: "p",
      text: "For more safe tactics, see our guide to [how to get backlinks](/blog/how-to-get-backlinks).",
    },
    { type: "h2", id: "tracking", text: "Track your local SEO results" },
    {
      type: "table",
      head: ["What to track", "Where", "What it tells you"],
      rows: [
        ["Profile views and searches", "Google Business Profile performance", "How often you appear, and which searches show you"],
        ["Calls, messages and direction requests", "Google Business Profile performance", "Real customer actions from your listing"],
        ["Website clicks from your profile", "Google Analytics 4, with a tagged link on your profile", "How much traffic your profile sends and what those visitors do"],
        ["Local queries and pages", "Google Search Console", "Which local searches bring visitors to your website"],
        ["Review count, rating and replies", "Google Business Profile", "Whether reviews keep coming in and get answered"],
      ],
    },
    {
      type: "p",
      text: "A simple trick: add UTM tags to the website link on your profile (for example `?utm_source=google&utm_medium=organic&utm_campaign=gbp`) so [Google Analytics 4](/blog/google-analytics-4-guide) can separate visitors from your profile from other Google traffic. Remember that results vary by where the searcher is standing, so checking your ranking from your own office only shows one point on the map.",
    },
    { type: "h2", id: "common-mistakes", text: "Common local SEO mistakes" },
    {
      type: "ul",
      items: [
        "**Adding keywords to your business name.** It breaks Google's guidelines and risks suspension.",
        "**Showing a home address as a service-area business,** or using a virtual office to appear in a town where you don't work.",
        "**Offering rewards for reviews,** or asking only happy customers. Both break Google's policy, and sentiment-conditioned incentives break the FTC rule.",
        "**Inconsistent NAP** across your profile, website and directories.",
        "**Copy-paste location pages** that only swap the town name.",
        "**Picking many loosely related categories** instead of the one or few that describe what you are.",
        "**Ignoring negative reviews.** A calm, helpful reply shows future customers how you treat people.",
        "**Not measuring.** Without tracking calls and visits, you can't tell what's working.",
      ],
    },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "How long does local SEO take to show results?" },
    {
      type: "p",
      text: "It varies with competition and how much needs fixing. Correcting your profile and details can help within weeks, while reviews, links and local pages build up over months. Local SEO is ongoing work rather than a one-time project, and no one can honestly guarantee a position in the map results.",
    },
    { type: "h3", text: "Do I need a physical address for local SEO?" },
    {
      type: "p",
      text: "You need either a location customers can visit or a business that travels to customers. Service-area businesses, such as cleaners or plumbers, can verify with an address and then hide it, showing only their service area. Rented mailboxes and unstaffed virtual offices aren't eligible, and businesses with no in-person contact can't have a Business Profile.",
    },
    { type: "h3", text: "Can I put keywords in my Google Business Profile name?" },
    {
      type: "p",
      text: "No. Google's guidelines say your profile name must reflect your real-world business name, and that adding unnecessary information such as services, locations or taglines isn't permitted and can lead to suspension. Put your services in your categories, services list and description instead.",
    },
    { type: "h3", text: "Is it legal to offer a discount for a review?" },
    {
      type: "p",
      text: "Google prohibits any incentive for reviews on its platform, so offering a discount for a Google review breaks its policy. In the U.S., the FTC's rule, in effect since October 21, 2024, prohibits incentives conditioned on a review expressing a particular sentiment and lets the FTC seek civil penalties. The safe approach is simple: ask everyone, offer nothing in return.",
    },
    { type: "h3", text: "How many Google reviews do I need?" },
    {
      type: "p",
      text: "Google publishes no target number. Aim for a steady flow of genuine, recent reviews by asking every customer, and reply to them. A consistent stream of honest reviews is more convincing to customers than a sudden burst.",
    },
    { type: "h3", text: "Does website speed affect local SEO?" },
    {
      type: "p",
      text: "Indirectly, yes. Your website's performance in regular search contributes to prominence, and page experience is part of how Google evaluates pages. More importantly, most local searches happen on phones, and a slow page loses customers your profile sent you. Our guide to [how website speed affects SEO](/blog/website-speed-seo) explains what to fix.",
    },
    { type: "h2", id: "get-help", text: "Get help with local SEO" },
    {
      type: "image",
      src: "/blog/plans/seo-plans.webp",
      alt: "Serverlys SEO plan cards billed monthly: SEO Starter $249 with local SEO for 1 location, SEO Growth $499 with up to 3 locations, and SEO Elite $1,190 with multi-location SEO, each including Google Business Profile optimization",
      w: 1408,
      h: 1632,
      caption:
        "Serverlys SEO plans as shown on [serverlys.com/seo](/seo), December 2026. Prices in USD; check the page for current pricing.",
      href: "/seo",
    },
    {
      type: "p",
      text: "Everything in this guide can be done yourself in a few focused hours, then a little each week. If you'd rather hand it off, our [SEO services](/seo) include Google Business Profile optimization, local SEO for one or more locations, technical fixes and a monthly report, using white-hat methods only.",
    },
  ],
};
