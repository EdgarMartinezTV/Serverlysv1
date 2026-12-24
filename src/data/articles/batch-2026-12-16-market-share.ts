/**
 * One article published 2026-12-16.
 *
 *   · wordpress-market-share-2027
 *                         "wordpress market share", "is wordpress dying",
 *                         "wordpress market share decline", "should I still
 *                         use wordpress in 2027" — trending after SEJ's
 *                         2026-11-24 piece on WordPress dropping ~5 points.
 *                         Supports /wordpress-hosting and /website-design.
 *                         Complements wordpress-vs-webflow-squarespace (the
 *                         platform comparison) — this one is about the data
 *                         and what it means for a business choosing now.
 *
 * Figures (checked 2026-12-16):
 *   w3techs.com/technologies/overview/content_management  (16 Dec 2026)
 *       WordPress 37.6% of all sites / 57.2% of CMS sites; none-detected 34.2%;
 *       Shopify 5.6/8.5, Wix 4.1/6.2, Squarespace 2.4/3.6, Webflow 0.8/1.2,
 *       Lovable 0.6/0.9
 *   w3techs.com/technologies/history_overview/content_management/all
 *       1 Dec 2025 → 16 Dec 2026: WordPress 43.2→37.6, Shopify 4.9→5.6,
 *       Wix 4.1→4.1, Squarespace 2.4→2.4, Webflow 0.9→0.8, none 28.6→34.2
 *   w3techs.com/technologies/history_overview/content_management  (CMS share)
 *       WordPress 60.4→57.2, Shopify 6.8→8.5
 *   searchenginejournal.com/wordpress-drops-to-38-5-of-the-web-...   (Nov 24)
 * The "why" section is labelled as our reading: no primary source gives a
 * cause. BuiltWith not checked (blocked). Same editorial rules as
 * original.ts. No price quoted. No cover photo yet.
 */
import type { Article } from "./types";

export const batch20261216MarketShare: readonly Article[] = [
  {
    slug: "wordpress-market-share-2027",
    title: "WordPress lost 5 points of market share in a year. Should your business still use it?",
    seoTitle: "WordPress market share is falling: should you still use it?",
    description:
      "WordPress went from 43.2% to 37.6% of all websites in a year, per W3Techs. What the numbers really show, who gained, and whether it should change your choice.",
    category: "WordPress",
    published: "2026-12-16",
    body: [
      {
        type: "p",
        text: "According to [W3Techs](https://w3techs.com/technologies/overview/content_management), WordPress now runs **37.6% of all websites**, down from **43.2%** on December 1, 2025. That is the biggest drop in WordPress's history, and it has led to a lot of \"is WordPress dying?\" headlines since [Search Engine Journal reported it](https://www.searchenginejournal.com/wordpress-drops-to-38-5-of-the-web-down-nearly-5-points-in-a-year/598175/) in November.",
      },
      {
        type: "p",
        text: "If you are about to build a website, or you already have one on WordPress, the useful question is not whether WordPress is \"winning\". It is whether these numbers should change what you do. This article looks at what the data actually shows, and then answers that.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "WordPress still runs more than one in three websites and **57.2% of all sites that use a detectable CMS**, more than six times its nearest rival. Most of the drop came from a rise in sites with **no detectable CMS at all**, not from people moving to Wix or Squarespace. For a typical small business, the choice between WordPress, a site builder or a custom build should still come down to your needs, budget and who will maintain the site, not to market share.",
      },
      { type: "h2", id: "the-numbers", text: "The numbers" },
      {
        type: "p",
        text: "W3Techs measures the technology behind the top 10 million websites. Here is the share of **all websites** a year apart:",
      },
      {
        type: "table",
        head: ["Platform", "Dec 1, 2025", "Dec 16, 2026", "Change"],
        rows: [
          ["WordPress", "43.2%", "37.6%", "−5.6 points"],
          ["Shopify", "4.9%", "5.6%", "+0.7"],
          ["Wix", "4.1%", "4.1%", "No change"],
          ["Squarespace", "2.4%", "2.4%", "No change"],
          ["Webflow", "0.9%", "0.8%", "−0.1"],
          ["Lovable (AI site builder)", "Not listed", "0.6%", "New"],
          ["No CMS detected", "28.6%", "34.2%", "+5.6"],
        ],
      },
      {
        type: "p",
        text: "Source: [W3Techs historical trends](https://w3techs.com/technologies/history_overview/content_management/all). Two things stand out. First, WordPress's loss (5.6 points) is almost exactly the gain in sites with **no detectable content management system** (5.6 points). Second, apart from Shopify, the well-known site builders did not grow as a share of the whole web. Wix and Squarespace are exactly where they were.",
      },
      {
        type: "p",
        text: "Among sites that **do** use a CMS, WordPress fell from 60.4% to 57.2%, while Shopify rose from 6.8% to 8.5%. Wix (6.2%) and Squarespace (3.6%) rose slightly on this measure too, but as Search Engine Journal pointed out, that mostly reflects a smaller pool of CMS sites rather than real growth.",
      },
      { type: "h2", id: "why", text: "Why is WordPress's share falling?" },
      {
        type: "p",
        text: "Neither W3Techs nor Search Engine Journal gives a cause, so what follows is our reading of the numbers rather than an established fact.",
      },
      {
        type: "ul",
        items: [
          "**More sites are built without a CMS.** The \"no CMS detected\" group includes hand-coded sites, sites built with developer frameworks, and many of the sites now generated by AI tools and exported as plain code. If you have built a site that way, our guide on [putting an AI-built website online](/blog/put-your-ai-built-website-online) covers the hosting side.",
          "**AI site builders are now big enough to measure.** Lovable, which W3Techs describes as an AI-powered platform for building websites, did not appear in the list a year ago and now runs 0.6% of all sites, close to Webflow's 0.8%.",
          "**Online stores are going to Shopify.** Shopify is the only established platform that clearly gained on both measures.",
          "**Detection has limits.** W3Techs can only count what it can detect from the outside. A WordPress site run \"headless\", with a separate front end, may not be identified as WordPress. That probably explains part of the shift, but nobody has published how much.",
        ],
      },
      { type: "h2", id: "does-it-matter", text: "Does this matter for your business website?" },
      {
        type: "p",
        text: "For most small businesses, not much. What matters about a platform is whether it will still be supported, whether you can find help with it, and whether you can leave it. On those three points:",
      },
      {
        type: "ul",
        items: [
          "**Support.** WordPress released three major versions in 2026, the latest being [WordPress 7.2 in December](/blog/wordpress-7-2-is-out), and keeps publishing security releases. A platform on more than a third of the web is not going to be abandoned.",
          "**Help.** WordPress still has by far the largest pool of developers, themes, plugins and hosting companies. Whatever goes wrong, someone has seen it before.",
          "**Leaving.** WordPress is open source. Your site, your content and your database are yours, and you can move them to any host. On a closed site builder, your site lives on that company's platform.",
        ],
      },
      {
        type: "p",
        text: "Market share does matter in one practical way: **WordPress's size is also why attackers target it.** Most of the WordPress security news, such as [December's plugin supply-chain attacks](/blog/wordpress-plugin-supply-chain-attacks-december-2026), is a result of its popularity, and a WordPress site needs updates and backups to stay safe. That is the real cost of choosing it.",
      },
      { type: "h2", id: "which-to-choose", text: "Which should you choose in 2027?" },
      {
        type: "table",
        head: ["If you…", "Consider", "Why"],
        rows: [
          ["Want full ownership and room to grow", "WordPress", "Open source, any host, huge range of plugins, your data stays yours"],
          ["Mostly sell products online", "WooCommerce (WordPress) or a dedicated store platform", "Both work. WooCommerce keeps the store on [your own hosting](/ecommerce-hosting); a hosted platform handles more for you at a monthly cost"],
          ["Want to do everything yourself, quickly, and never touch updates", "A hosted site builder", "Simple, all-in-one, but harder to leave and less flexible"],
          ["Built a site with an AI tool", "Static or custom hosting", "Fast and simple, but every change needs the tool or code again"],
          ["Do not want to build or maintain it at all", "Have it built and managed for you", "You get the site; someone else handles updates and security"],
        ],
      },
      {
        type: "p",
        text: "For a deeper side-by-side, read [WordPress vs Webflow vs Squarespace](/blog/wordpress-vs-webflow-squarespace), and if you are still deciding whether WordPress-specific hosting is worth it, see [WordPress hosting vs web hosting](/blog/wordpress-hosting-vs-web-hosting).",
      },
      { type: "h2", id: "already-on-wordpress", text: "Already on WordPress? You do not need to move" },
      {
        type: "p",
        text: "A falling market share is not a reason to rebuild a website that works. Rebuilding costs money, risks your search rankings, and the new platform will need looking after too. Spend the effort on what actually affects your customers:",
      },
      {
        type: "ul",
        items: [
          "Keep WordPress, plugins and themes updated, and remove the plugins you do not use.",
          "Make sure you have daily backups you can actually restore.",
          "Move off old PHP versions: [PHP 8.2 reaches end of life on December 31, 2026](/blog/php-8-2-end-of-life-update-php-version).",
          "Check your site speed on a phone. See [why is my website slow?](/blog/why-is-my-website-slow)",
        ],
      },
      { type: "h2", id: "serverlys", text: "How Serverlys can help" },
      {
        type: "p",
        text: "We host and build both kinds of site. Our [WordPress hosting](/wordpress-hosting) includes daily backups, free SSL and LiteSpeed caching, and our [web hosting](/hosting) plans run static and custom-built sites as well. If you would rather not build it yourself, our [website design](/website-design) team can build it on whichever platform suits your business. Questions? [Contact support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What is WordPress's market share in 2026?" },
      {
        type: "p",
        text: "According to W3Techs on December 16, 2026, WordPress runs 37.6% of all websites and 57.2% of websites that use a content management system it can detect. A year earlier it ran 43.2% of all websites.",
      },
      { type: "h3", text: "Is WordPress dying?" },
      {
        type: "p",
        text: "No. It lost share over the past year, but it still runs more than a third of all websites and more than half of all sites with a detectable CMS, far ahead of any other platform. It released three major versions in 2026 and keeps receiving security updates.",
      },
      { type: "h3", text: "Who is gaining market share from WordPress?" },
      {
        type: "p",
        text: "Mostly sites with no detectable CMS at all, which rose from 28.6% to 34.2% of all websites. Among named platforms, Shopify gained the most, and the AI site builder Lovable appeared for the first time at 0.6%. Wix and Squarespace held steady as a share of all websites.",
      },
      { type: "h3", text: "Should I move my website off WordPress?" },
      {
        type: "p",
        text: "Not because of market share. If your WordPress site works and is kept updated, moving costs money and risks your search rankings for little benefit. Consider a change only if the platform genuinely does not fit your needs.",
      },
      { type: "h3", text: "Is WordPress still a good choice for a new small business website?" },
      {
        type: "p",
        text: "Yes, if you want to own your site, choose your own host and have room to grow. It needs regular updates and backups. If you want something you never have to maintain, a hosted site builder or a managed service may suit you better.",
      },
    ],
  },
];
