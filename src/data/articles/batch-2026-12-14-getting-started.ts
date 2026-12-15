/**
 * One article published 2026-12-14 (Getting started).
 *
 *   · how-to-make-a-website-for-free
 *                         "how to make a website for free", "free website",
 *                         "make a free website", "free website builder",
 *                         "is it really free to make a website" (estimated
 *                         targets, no volumes verified). The question is the
 *                         first H2 and is answered in its first two sentences.
 *                         Covers the four real free routes (builder free
 *                         plans, Google Sites, free static hosts, WordPress.com
 *                         free) with their limits dated "as of December 2026",
 *                         what free never includes, a step-by-step Google
 *                         Sites build, and the signs it is time to pay.
 *
 * Linked, not repeated:
 *   - how-to-get-a-free-domain-name (free domain routes, renewal, ownership)
 *   - can-i-host-my-own-website (GitHub Pages in depth, home hosting)
 *   - build-website-from-scratch (the full domain + hosting + WordPress path)
 *   - website-cost-guide (what a paid website costs)
 *   - put-your-ai-built-website-online (AI-built sites)
 *   - pages-every-small-business-website-needs (what pages to write)
 *   - setup-business-email (email on your own domain)
 *
 * Third-party facts (all checked 2026-12-14 on the provider's own pages):
 *   - WordPress.com free plan: wordpress.com subdomain, 1 GB storage, shows
 *     WordPress.com ads, no custom domain, no plugin installation, community
 *     forum help — wordpress.com/pricing.
 *   - Wix free site: assigned siteprefix.wixsite.com/siteaddress URL, Wix ads
 *     on every page, up to 500MB storage, online payments not included —
 *     support.wix.com/en/article/wix-premium-plans. Connect Domain plan does
 *     not remove Wix ads and is not available everywhere —
 *     support.wix.com/en/article/connect-domain-premium-plan-overview.
 *   - GitHub Pages: 1 GB published site, soft 100 GB/month bandwidth, soft
 *     10 builds/hour, not for running an online business or commercial
 *     transactions — docs.github.com github-pages-limits.
 *   - Cloudflare Pages Free: 500 builds/month, 20,000 files, 100 custom
 *     domains per project — developers.cloudflare.com/pages/platform/limits.
 *   - Google Sites: create at sites.google.com/new, pick a template, Publish,
 *     enter a web address (support.google.com/sites/answer/6372878); custom
 *     domain via Settings > Custom domains, owner only, verify in Search
 *     Console, up to 48 hours, site must be public
 *     (support.google.com/sites/answer/9068867). "Free with a Google account"
 *     is common knowledge; Google's help pages do not state a price.
 *
 * Serverlys facts and where they come from:
 *   - Starter Cloud $4.95/mo on the 36-month plan ($178.20 upfront, renews at
 *     the same total) or $7.95/mo monthly + $2.95 setup:
 *     src/data/pricing.ts (TERM_PRICES) and /blog/plans/hosting-plans.webp.
 *   - Free domain for the first year on 12/24/36-month plans (.com, .net,
 *     .org or .info): pricing.ts FREE_DOMAIN_TERMS + the screenshot footer.
 *   - Free SSL, daily backups, free migration, 30-day money-back: pricing.ts
 *     INCLUDES.
 * No competitor disparaged, no invented statistics, no sale mentioned.
 */
import type { Article } from "./types";

export const batch20261214GettingStarted: readonly Article[] = [
  {
    slug: "how-to-make-a-website-for-free",
    title: "How to make a website for free (and what 'free' really costs)",
    seoTitle: "How to make a website for free (and what it really costs)",
    description:
      "The real ways to make a website for free in 2026, what each free plan leaves out, a step-by-step free build, and the signs it is time to pay for hosting.",
    category: "Getting started",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "You want a website, and you would rather not pay for one yet. Maybe you are testing a business idea, putting a portfolio together, or just want something to point people to while you work out the rest.",
      },
      {
        type: "p",
        text: "Good news: you genuinely can publish a website without paying anything. The catch is that every free option makes a trade, and it is better to know the trade before you spend a weekend building. This guide walks through the real free options, what each one leaves out, one free route step by step, and how to tell when it is time to move to something paid.",
      },
      { type: "h2", id: "can-you-make-a-website-for-free", text: "Can you make a website for free?" },
      {
        type: "p",
        text: "Yes. Free website builder plans, Google Sites and free static hosts like GitHub Pages all let you publish a working website for $0, as long as you accept their address (such as `yourname.wixsite.com`), their branding or ads, and their limits. What you cannot get free for the long term is a custom domain name of your own, email on that domain, and real support.",
      },
      {
        type: "p",
        text: "So the honest answer is: free is great for trying things out, learning and personal pages. For a business that wants customers to trust it, free is a starting point rather than a place to stay.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "For the easiest free site, use a builder's free plan or Google Sites: drag in your text and photos and click Publish. If you can edit HTML, a free static host gives you more control and lets you connect your own domain. Every free option leaves something out: usually your own domain, email, ads-free pages, payments or support. When people start finding you, paying you or emailing you, a basic paid plan with your own domain is worth it.",
      },
      { type: "h2", id: "free-options", text: "The real free options, compared" },
      {
        type: "p",
        text: "There are four kinds of free website worth knowing about. The limits below come from each provider's own pages, checked as of December 2026. Free plans change, so check the linked page before you commit.",
      },
      {
        type: "table",
        head: ["Option", "Your address", "Main limits on the free version", "Best for"],
        rows: [
          ["Wix free site", "`siteprefix.wixsite.com/siteaddress`", "Wix ads on every page, up to 500MB storage, online payments not included", "Trying a drag-and-drop builder"],
          ["WordPress.com free plan", "`yoursite.wordpress.com`", "WordPress.com ads shown to visitors, 1 GB storage, no custom domain, no plugins", "Blogs and simple personal sites"],
          ["Google Sites", "An address on `sites.google.com`", "Simple layouts only; a custom domain needs one you have bought", "Very simple info pages, clubs, internal sites"],
          ["Free static hosts (GitHub Pages, Cloudflare Pages)", "`yourname.github.io` or a similar address, or your own domain", "You write or generate the files yourself; no server-side code, no email; usage limits", "Portfolios, project pages, people comfortable with code"],
        ],
      },
      { type: "h3", text: "Free website builder plans" },
      {
        type: "p",
        text: "Builders let you design a page visually, with no code. Their free plans are real, but they are built to show you the product and nudge you to upgrade. Wix's help center says free sites get an assigned `wixsite.com` address, show Wix ads on every page, get up to 500MB of storage, and do not include online payments ([Wix: upgrading your site](https://support.wix.com/en/article/wix-premium-plans)). Wix also notes that its cheapest domain-only plan connects your domain but does not remove the ads, and that plan is not available in every country ([Wix: Connect Domain plan](https://support.wix.com/en/article/connect-domain-premium-plan-overview)).",
      },
      {
        type: "p",
        text: "WordPress.com is a hosted service, different from the free WordPress software you install on your own hosting. Its pricing page says the free plan uses a `wordpress.com` subdomain, includes 1 GB of storage, shows WordPress.com ads to visitors, and does not include a custom domain or plugin installation; help comes from community forums ([WordPress.com pricing](https://wordpress.com/pricing/)).",
      },
      { type: "h3", text: "Google Sites" },
      {
        type: "p",
        text: "Google Sites works with an ordinary Google account and is about as simple as website building gets: choose a template, type, drop in images, publish. The designs are plain and the features are limited, but for a one-page information site it does the job. It can also use a domain you own, which we cover in the steps below.",
      },
      { type: "h3", text: "Free static hosting" },
      {
        type: "p",
        text: "Static hosts publish a folder of HTML, CSS and images. They are fast and free, and both of the big ones let you connect your own domain with HTTPS. The trade-off is that you need to make the files yourself, by hand or with a tool, and there is nothing running on a server behind them: no contact form processing, no database, no email.",
      },
      {
        type: "p",
        text: "As of December 2026, GitHub's documentation limits a published Pages site to 1 GB, with soft limits of 100 GB of bandwidth a month and 10 builds an hour, and says Pages is not meant to be free hosting for an online business or a site mainly for commercial transactions ([GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)). Cloudflare Pages' free plan allows 500 builds a month, up to 20,000 files per site and 100 custom domains per project ([Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)). Our guide to [hosting your own website](/blog/can-i-host-my-own-website) goes deeper on GitHub Pages and on hosting from a computer at home.",
      },
      { type: "h2", id: "what-free-does-not-include", text: "What you can't get for free" },
      {
        type: "p",
        text: "Whichever option you choose, a few things are not free in the long run. These are the costs that \"free website\" headlines tend to leave out:",
      },
      {
        type: "ul",
        items: [
          "**Your own domain name.** A free site lives on someone else's domain. A domain like `yourbusiness.com` costs money every year, even if some plans include the first year. Our guide on [how to get a free domain name](/blog/how-to-get-a-free-domain-name) covers every legitimate route and what each one renews at.",
          "**Business email.** None of the free website options give you `you@yourbusiness.com`. Email on your own domain comes from a hosting plan or an email service; see [how to set up business email](/blog/setup-business-email).",
          "**A clean, ad-free page.** Free builder sites carry the builder's ads or branding. That is how the free plan pays for itself.",
          "**Selling online.** Taking payments is usually a paid feature on builders, and static hosts cannot process payments on their own.",
          "**Support.** Free plans rely on help articles and community forums. When something breaks the day before a launch, you are on your own.",
          "**Control.** Moving a free builder site to another platform usually means rebuilding it. The free plan's terms, limits and features are also the provider's to change.",
        ],
      },
      {
        type: "callout",
        title: "Your address is the expensive part to change later",
        text: "Every business card, social profile and Google listing you create points at your website's address. If that address is `yourname.wixsite.com` today and `yourname.com` next year, you will be updating all of them. If you are serious about the project, buying the domain early is the one cost worth paying from day one.",
      },
      { type: "h2", id: "step-by-step", text: "How to make a free website with Google Sites, step by step" },
      {
        type: "p",
        text: "Here is one fully free route from blank page to live website. We use Google Sites because it needs no code, shows no builder ads on your pages and can later use your own domain. The steps follow Google's help center ([create a site](https://support.google.com/sites/answer/6372878)).",
      },
      {
        type: "ol",
        items: [
          "**Plan your pages first.** On paper, list what visitors need: what you do, who it is for, where you work, and how to contact you. Our list of [pages every small business website needs](/blog/pages-every-small-business-website-needs) is a good checklist.",
          "**Sign in to your Google account** and open `sites.google.com/new`.",
          "**Pick a template** under \"Start a new site\", or start from a blank page.",
          "**Edit the site.** Add your business name, a clear headline, your services, photos you own the rights to, and your contact details. Use the Pages panel to add separate pages, for example Services and Contact.",
          "**Preview it** on a phone-sized screen with the preview button, and fix anything that looks cramped.",
          "**Click Publish** at the top right, enter the web address you want for the site, and publish. Share the published address, not the editing link.",
          "**Optional: connect your own domain.** If you buy a domain later, the site owner can go to Settings, then Custom domains, then Start setup. Google may ask you to verify the domain in Search Console with a DNS record, the site must be shared publicly, and changes can take up to 48 hours to appear ([use a custom domain](https://support.google.com/sites/answer/9068867)).",
        ],
      },
      {
        type: "p",
        text: "Edits in Google Sites save automatically, but they only appear on the live site after you click Publish again. If you built your site with an AI tool and have a folder of files instead, a free static host is the better fit; our guide to [putting an AI-built website online](/blog/put-your-ai-built-website-online) walks through that path.",
      },
      { type: "h2", id: "when-to-pay", text: "When to move from free to paid" },
      {
        type: "p",
        text: "There is no rule that says you must pay on day one. Move when the free plan starts costing you something other than money. These are the usual triggers:",
      },
      {
        type: "table",
        head: ["Sign", "What it means", "What to get"],
        rows: [
          ["You are putting the address on cards, vans or ads", "Changing it later will be painful", "Your own domain"],
          ["Customers email you, or you want to email them", "A free Gmail address looks less established than one on your domain", "Business email on your domain"],
          ["You want to take bookings or payments", "Free plans and static hosts usually cannot", "A paid builder plan or hosting with WordPress"],
          ["You need a plugin, form or feature the free plan blocks", "You have outgrown it", "Hosting where you can install what you need"],
          ["The ads on your pages are for things you do not sell", "Visitors notice", "Any paid plan without ads"],
          ["Something broke and nobody answered", "Your site is now important to you", "A plan with real support and backups"],
        ],
      },
      {
        type: "p",
        text: "When you do move, there are two main paths. A paid builder plan keeps the drag-and-drop editor you know. Hosting with WordPress costs about the same or less, lets you install any theme or plugin, and lets you move to another host whenever you like. Our [website cost guide](/blog/website-cost-guide) breaks down what each path costs per year, and [building a website from scratch](/blog/build-website-from-scratch) walks through the domain, hosting and WordPress route in full.",
      },
      { type: "h3", text: "What it costs with Serverlys" },
      {
        type: "p",
        text: "If you go the hosting route with us, every plan includes a free SSL certificate, daily backups, free migration of an existing site, a free WordPress install and a 30-day money-back guarantee. On 12, 24 and 36-month plans the first year of one .com, .net, .org or .info domain is free, then it renews at the regular domain price.",
      },
      {
        type: "image",
        src: "/blog/plans/hosting-plans.webp",
        alt: "Serverlys Cloud hosting plan cards: Starter Cloud $4.95 a month, Plus Cloud $8.95, Turbo Cloud $14.95 and Business Cloud $20.95 on a 36-month plan, each with a free domain for 1 year, free SSL, daily backups and free migration.",
        w: 1408,
        h: 1749,
        caption: "Serverlys hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD; check the page for current pricing.",
        href: "/hosting",
      },
      {
        type: "p",
        text: "Starter Cloud is $4.95 a month on the 36-month plan, paid upfront as $178.20 and renewing at the same total, or $7.95 a month billed monthly with a one-off $2.95 setup fee. The monthly option does not include the free domain.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes with free websites" },
      {
        type: "ul",
        items: [
          "**Printing the free address.** Put a free subdomain on flyers and you will reprint them when you switch. Buy the domain first, even if the site stays free for a while.",
          "**Using photos you found on Google.** Free does not cover image rights. Use your own photos or properly licensed ones.",
          "**Assuming free means forever.** Free plans and their limits are set by the provider and can change. Keep a copy of your text and images somewhere you control.",
          "**Running a shop on a host that does not allow it.** GitHub's terms, for example, say Pages is not for running an online business. Check the rules before you build a store on a free host.",
          "**Skipping the contact details.** A free site with no phone number, email or clear way to reach you looks unfinished, whatever it cost.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can I make a website for free with my own domain?" },
      {
        type: "p",
        text: "Partly. Google Sites and free static hosts such as GitHub Pages and Cloudflare Pages can serve your site on a domain you own, without charging for the hosting, but the domain itself costs money every year. Builder free plans such as Wix's and WordPress.com's do not connect a custom domain at all; that needs a paid plan.",
      },
      { type: "h3", text: "Is a free website good enough for a business?" },
      {
        type: "p",
        text: "It is good enough to start and to test an idea. For a business that relies on its website, the builder's address and ads, the lack of email on your domain, and the lack of support usually make a basic paid plan worth it once customers are finding you.",
      },
      { type: "h3", text: "What is the easiest way to make a free website?" },
      {
        type: "p",
        text: "A website builder's free plan or Google Sites. Both work in the browser with no code: pick a template, add your text and photos, and click Publish. Google Sites is the simplest; builders give you more design options in exchange for their branding on the free plan.",
      },
      { type: "h3", text: "Will a free website show up on Google?" },
      {
        type: "p",
        text: "It can. Free sites on builder subdomains, Google Sites and static hosts can all be indexed by search engines. Your own domain makes it easier to build a recognizable name over time, and good content and a complete Google Business Profile matter more than which plan you are on.",
      },
      { type: "h3", text: "Can I move my free website to paid hosting later?" },
      {
        type: "p",
        text: "Yes, but how easily depends on the platform. Files from a static host move anywhere. Builder sites usually have to be rebuilt on the new platform, because the design lives inside the builder. Keeping your own copy of your text and images makes any move faster.",
      },
      { type: "h2", id: "next-step", text: "Ready for your own address?" },
      {
        type: "p",
        text: "Start free if that is what you need right now; it is a fine way to learn. When the site starts to matter, our [hosting plans](/hosting) give you your own domain free for the first year on 12-month and longer plans, free SSL, daily backups and a free WordPress install. If you would rather not build it yourself at all, our [website design team](/website-design) can build it for you.",
      },
    ],
  },
];
