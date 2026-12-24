/**
 * Two articles published 2026-12-13 (30-article program, batch 2).
 *
 *   · how-to-get-a-free-domain-name (Domains)
 *       "how to get a free domain name", "free domain name", "free domain with
 *       hosting", "free .com domain", "free subdomain", "freenom free domain".
 *       Honest guide: the four real routes (free first year with hosting, free
 *       first year with a builder's annual plan, free subdomains, the old
 *       Freenom ccTLDs), what "free" costs at renewal, and who owns the name.
 *
 *   · how-to-create-a-wordpress-website (WordPress)
 *       "how to create a wordpress website", "how to make a wordpress website",
 *       "wordpress website for beginners", "build a website with wordpress".
 *       Domain + hosting -> install -> theme -> pages -> plugins -> settings ->
 *       SEO basics -> launch checklist. install-wordpress-guide (the three
 *       install methods) and build-website-from-scratch are LINKED, not
 *       repeated.
 *
 * Serverlys facts and where they come from (checked 2026-12-13):
 *   - Free domain: src/data/tlds.ts FREE_WITH_HOSTING = .com/.net/.org/.info;
 *     src/data/pricing.ts FREE_DOMAIN_TERMS = annually/biennially/triennially;
 *     the hosting-plans screenshot footnote ("one .com, .net, .org or .info
 *     registration free for the first year with 12, 24 or 36-month plans, then
 *     the regular domain price").
 *   - Claiming it "during checkout, or afterwards from the billing panel":
 *     src/app/(en)/pricing/_content.ts FAQ.
 *   - Refund deducts the domain's regular price and the domain stays the
 *     customer's: src/app/(en)/refund-policy/page.tsx.
 *   - Domain prices (.com $17.95 / renews $20.95, .net $18.95 / $23.95, .org
 *     $19.95 / $24.95, .info $37.95 / $46.95): src/data/tld-catalog.ts and the
 *     domain-prices screenshot (prices are read live from WHMCS, so the copy
 *     says "as shown in December 2026").
 *   - Hosting prices and "FREE WP Install": pricing.ts TERM_PRICES + INCLUDES
 *     and the plan screenshots. WordPress plans ship with WordPress already
 *     installed, core updates applied for you, plugin updates left to you,
 *     one-click staging: src/data/faqs.ts (/wordpress-hosting scope) and the
 *     wordpress-fast-on-day-one tutorial.
 *
 * External facts (verified 2026-12-13): WordPress 7.2 released 2026-12-08
 * (wordpress.org/news); wordpress.org/download recommends PHP 8.3+, MySQL 8.4+
 * or MariaDB 10.11+; WordPress.com free plan uses a wordpress.com subdomain and
 * annual paid plans include a domain free for the first year
 * (wordpress.com/pricing); Squarespace annual plans include a free domain for
 * the first year, renewing at the standard rate (squarespace.com/pricing);
 * Freenom halted registrations in March 2023 (Krebs) and announced it was
 * leaving the domain business in February 2024 (Domain Incite).
 */
import type { Article } from "./types";

export const batch20261213B2: readonly Article[] = [
  {
    slug: "how-to-get-a-free-domain-name",
    title: "How to Get a Free Domain Name (and What It Really Costs Later)",
    seoTitle: "How to Get a Free Domain Name: 4 Honest Options",
    description:
      "The real ways to get a free domain name: free for a year with hosting, free with a builder plan, or a free subdomain, plus renewal costs and who owns it.",
    category: "Domains",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "You want a web address for your business and you would rather not pay for it. Good news: there are real, legitimate ways to get a domain name for free. The catch is that almost every one of them is free for a limited time, or free because it is not quite your own domain.",
      },
      {
        type: "p",
        text: "This guide walks through the four routes that actually exist, what each one costs once the free part ends, and the one thing that matters more than the price: making sure the domain is registered in your name.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "The best free option for a business is a **domain that comes free for the first year with a hosting plan**: you get a real .com in your name, and you only start paying when it renews. Website builders offer the same deal on their annual plans. A **free subdomain** (like yourbusiness.wordpress.com) costs nothing forever but is not yours to take with you. The old **free .tk, .ml and .ga names from Freenom** are gone. Whatever route you pick, check the renewal price and make sure you are listed as the registrant.",
      },
      { type: "h2", id: "can-you-get-a-domain-for-free", text: "Can you really get a domain name for free?" },
      {
        type: "p",
        text: "Yes, but rarely for good. Every domain ending (.com, .net, .org and so on) is run by a registry that charges a yearly fee for each name. Registrars, hosts and website builders pay that fee to register your domain. When they give you a domain for free, they are paying the first year's fee themselves because they expect to earn it back from your hosting or subscription, and from the renewal in year two.",
      },
      {
        type: "p",
        text: "That is a perfectly fair deal, as long as you know it going in. The problems start when people assume \"free\" means free forever, or do not notice that the domain was registered under someone else's account. If you are new to how domains and hosting fit together, our guide to [domains vs hosting](/blog/domain-vs-hosting) explains the difference in a few minutes.",
      },
      { type: "h2", id: "four-ways", text: "The four ways to get a free domain name" },
      {
        type: "table",
        head: ["Route", "What you get", "Free for", "What it costs after", "Good for a business?"],
        rows: [
          ["Free with a hosting plan", "A real domain, such as yourbusiness.com", "The first year", "The normal yearly renewal price", "Yes, the best option"],
          ["Free with a website builder's annual plan", "A real domain, connected to the builder", "The first year", "The normal renewal price, plus the builder subscription", "Yes, if you are staying on that builder"],
          ["A free subdomain", "An address like yourbusiness.wordpress.com", "As long as the free plan lasts", "Nothing, until you want your own domain", "Only for testing or a hobby"],
          ["Free country-code domains (Freenom)", "Names ending in .tk, .ml, .ga, .cf or .gq", "No longer offered", "Not applicable", "No"],
        ],
      },
      { type: "h2", id: "free-with-hosting", text: "1. Get a free domain for the first year with a hosting plan" },
      {
        type: "p",
        text: "This is the route most small businesses should take. Many hosting companies include a domain registration free for the first year when you buy a hosting plan for a year or longer. You end up with a real domain, in your name, already connected to the hosting your website lives on. There is nothing to point or configure.",
      },
      {
        type: "p",
        text: "At Serverlys, every cloud, WordPress and [WooCommerce hosting](/ecommerce-hosting) plan bought for **12, 24 or 36 months** includes **one .com, .net, .org or .info registration free for the first year**. After that year it renews at the regular price for that extension. Monthly plans do not include the free domain, because one month of hosting does not cover a year of registry fees.",
      },
      {
        type: "image",
        src: "/blog/plans/hosting-plans.webp",
        alt: "Serverlys cloud hosting plan cards: Starter Cloud $4.95/mo, Plus Cloud $8.95/mo, Turbo Cloud $14.95/mo (most popular) and Business Cloud $20.95/mo on a 36-month plan, each marked \"+ Free domain for 1 year\". The footnote says the free domain is one .com, .net, .org or .info registration free for the first year with 12, 24 or 36-month plans, then the regular domain price.",
        w: 1408,
        h: 1749,
        caption: "Serverlys cloud hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD for a 36-month plan paid upfront; the footnote explains the free domain. Check the page for current pricing.",
        href: "/hosting",
      },
      {
        type: "p",
        text: "Here is what the four eligible extensions cost to register and renew on our [domain price list](/domain-name) as shown in December 2026. The first-year price is what you would pay without hosting; with an eligible hosting plan, the first year is free and you pay the renewal price from year two.",
      },
      {
        type: "table",
        head: ["Extension", "First year on its own", "First year with a 12, 24 or 36-month hosting plan", "Renews at"],
        rows: [
          [".com", "$17.95", "Free", "$20.95/yr"],
          [".net", "$18.95", "Free", "$23.95/yr"],
          [".org", "$19.95", "Free", "$24.95/yr"],
          [".info", "$37.95", "Free", "$46.95/yr"],
        ],
      },
      {
        type: "p",
        text: "Two things worth knowing before you choose. The free domain covers **one** registration, so if you also want the .net or a misspelling, those are paid as normal. And because the .info renewal is the highest of the four, picking .info only because it is free in year one is usually a false saving. For most businesses, .com is the right pick; our [domain extension comparison](/blog/tld-comparison-guide) explains when another ending makes more sense.",
      },
      { type: "h2", id: "free-with-a-builder", text: "2. Get a free domain with a website builder's annual plan" },
      {
        type: "p",
        text: "Website builders use the same model. As of December 2026, [WordPress.com](https://wordpress.com/pricing/) says all of its annual and multi-year paid plans include a free custom domain for the first year (monthly plans do not), and [Squarespace](https://www.squarespace.com/pricing) says its annual plans include one free domain registration for the first year, renewing at the standard rate after that.",
      },
      {
        type: "p",
        text: "This is a good deal if you have already decided to build on that platform. Just remember what you are really comparing: the domain is free, but the builder subscription is not, and it is usually the larger number. Compare the full yearly cost of the subscription plus the domain renewal against hosting plus a domain before you decide. Our guide to [how much a website costs](/blog/website-cost-guide) puts those numbers side by side.",
      },
      { type: "h2", id: "free-subdomain", text: "3. Use a free subdomain" },
      {
        type: "p",
        text: "A subdomain is an address that sits under someone else's domain: `yourbusiness.wordpress.com`, `yourname.github.io` or a builder's equivalent. Free website plans and free static hosts give you one automatically. WordPress.com, for example, says its free plan uses a WordPress.com subdomain and has no expiry date.",
      },
      {
        type: "p",
        text: "It is genuinely free, and it is fine for trying a platform, a personal project or a portfolio while you learn. For a business, it has real downsides:",
      },
      {
        type: "ul",
        items: [
          "**You do not own it.** The platform owns the main domain. If you move, your address and any links to it stay behind.",
          "**It looks temporary.** Customers notice the platform's name in your address, and it is harder to say out loud or print on a van.",
          "**No matching email.** You cannot have an address like you@yourbusiness.com on someone else's domain.",
          "**Moving later costs you.** Any search ranking you build on the subdomain has to be carried over with redirects, if the platform allows them at all.",
        ],
      },
      {
        type: "p",
        text: "If you are curious how subdomains work on a domain you do own, our guide on [subdomains vs subdirectories](/blog/subdomain-vs-subdirectory) covers it.",
      },
      { type: "h2", id: "freenom", text: "4. Free .tk, .ml and .ga domains: what happened to Freenom" },
      {
        type: "p",
        text: "For years, the best-known way to get a completely free domain was Freenom, which gave away names ending in .tk (Tokelau), .ml (Mali), .ga (Gabon), .cf (Central African Republic) and .gq (Equatorial Guinea). Those free names became heavily used for phishing and spam, and many email filters and security tools learned to treat them with suspicion.",
      },
      {
        type: "p",
        text: "In March 2023, after Meta sued it over abusive registrations, Freenom [stopped accepting new registrations](https://krebsonsecurity.com/2023/03/sued-by-meta-freenom-halts-domain-registrations/). In February 2024 it settled that lawsuit and [announced it was leaving the domain name business](https://domainincite.com/29520-freenom-settles-500-million-meta-lawsuit-and-will-exit-domain-business), and several of the countries involved took back control of their extensions. Whatever is on offer under those endings today, the era of free Freenom domains is over, and a business should not build on one: a name with that history can hurt your email delivery and your credibility.",
      },
      { type: "h2", id: "renewal-cost", text: "What \"free\" really costs: the renewal" },
      {
        type: "p",
        text: "A domain is a yearly registration, so the real price is what you pay over the years you keep it. Here is a .com over three years at the December 2026 prices above, with and without the free first year from a hosting plan:",
      },
      {
        type: "table",
        head: ["Year", "Registered on its own", "Free first year with hosting"],
        rows: [
          ["Year 1", "$17.95", "$0.00"],
          ["Year 2", "$20.95", "$20.95"],
          ["Year 3", "$20.95", "$20.95"],
          ["Total over 3 years", "$59.85", "$41.90"],
        ],
      },
      {
        type: "p",
        text: "The free year is a real saving, but notice that year two is the same either way. That is why the renewal price matters more than the first-year price when you compare offers. A domain advertised at a very low or free first year with a high renewal can cost more over time than one that is fairly priced from the start. Our guide to [reading hosting renewal prices](/blog/how-to-read-hosting-renewal-pricing) explains how to spot that pattern, and our [renewal prices page](/web-hosting-renewal-prices) shows ours.",
      },
      { type: "h2", id: "who-owns-it", text: "Who owns a free domain?" },
      {
        type: "p",
        text: "Whoever is listed as the **registrant** controls the domain, no matter who paid for it. ICANN, which oversees domain names, sets out what registrants are entitled to in its [registrant benefits and responsibilities](https://www.icann.org/resources/pages/benefits-2013-09-16-en), including the right to accurate information about renewal and to transfer the domain to another registrar.",
      },
      {
        type: "ul",
        items: [
          "**Check the registrant name and email** right after you claim the domain. It should be you or your company, with an email address you will always be able to open.",
          "**Watch out for designers or agencies** who register the domain in their own name \"to save you the trouble\". If they disappear, so can your address.",
          "**Know what happens if you cancel.** At Serverlys, if you ask for a refund within the 30-day money-back window, the domain's regular registration price is deducted from the refund, because the registry fee has already been paid, and the domain stays registered in your name for you to keep, renew or transfer.",
        ],
      },
      {
        type: "p",
        text: "Our guide to [keeping control of your domain](/blog/keep-control-of-your-domain) covers the details, and our free [WHOIS lookup](/whois-lookup) shows what is publicly listed for any domain.",
      },
      { type: "h2", id: "how-to-claim", text: "How to claim a free domain with Serverlys hosting" },
      {
        type: "ol",
        items: [
          "**Choose a hosting plan and a 12, 24 or 36-month term.** Cloud, WordPress and WooCommerce plans all qualify. Compare them on our [hosting page](/hosting).",
          "**Search for your name.** Try the .com first. If it is taken, our guide on [how to choose a domain name](/blog/how-to-choose-a-domain-name) has ideas for alternatives that still read well.",
          "**Pick a .com, .net, .org or .info.** Other extensions can be added to the same order but are paid as normal.",
          "**Claim it at checkout, or later from your billing panel.** You do not have to decide during checkout, but do not leave it for months: someone else can register the name in the meantime.",
          "**Check the registrant details.** Make sure your name or business name and a long-term email address are on the registration.",
          "**Turn on auto-renew** and keep your payment details current, so the domain renews at the end of the free year instead of expiring.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Choosing the extension by what is free, not by what fits.** A .info in year one is free, but your customers will still type .com.",
          "**Not reading the renewal price.** Year two is where the real cost starts.",
          "**Building a business on a free subdomain.** It is easy to start and awkward to leave.",
          "**Letting someone else be the registrant.** Free or paid, the registrant is the owner.",
          "**Forgetting the renewal date.** A domain that lapses can take your website and email down with it. Our guide to [what happens when a domain expires](/blog/what-happens-when-a-domain-expires) explains the timeline.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is a free domain really free?" },
      {
        type: "p",
        text: "For the first year, yes. A domain that comes free with a hosting plan or a builder's annual plan costs nothing to register for year one, then renews at the normal yearly price. The only domains that stay free are subdomains on someone else's domain, such as yourbusiness.wordpress.com.",
      },
      { type: "h3", text: "Can I get a free .com domain forever?" },
      {
        type: "p",
        text: "No. Every .com registration carries a yearly registry fee, so someone has to pay it each year. Offers that include a free .com cover the first year only, after which you pay the renewal price to keep it.",
      },
      { type: "h3", text: "Which Serverlys plans include a free domain?" },
      {
        type: "p",
        text: "Every Serverlys cloud, WordPress and WooCommerce hosting plan bought for 12, 24 or 36 months includes one .com, .net, .org or .info registration free for the first year, then the regular domain price. Monthly plans do not include it.",
      },
      { type: "h3", text: "Do I own the free domain that comes with hosting?" },
      {
        type: "p",
        text: "You should. Whoever is listed as the registrant controls the domain, so check that the registration is in your own or your company's name with an email address you control. At Serverlys, the domain stays registered in your name even if you cancel the hosting.",
      },
      { type: "h3", text: "Is Freenom still giving away free domains?" },
      {
        type: "p",
        text: "No. Freenom stopped accepting new registrations in March 2023 and announced in February 2024 that it was leaving the domain business. Free .tk, .ml, .ga, .cf and .gq names from Freenom are no longer available, and names with that history are best avoided for business use.",
      },
      { type: "h3", text: "What happens to my free domain if I cancel my hosting?" },
      {
        type: "p",
        text: "It depends on the provider, so check before you buy. At Serverlys, the domain stays registered in your name; if you take a refund within the 30-day money-back window, the domain's regular registration price is deducted from the refund because the registry fee was already paid.",
      },
      { type: "h2", id: "get-started", text: "Get your domain and hosting in one step" },
      {
        type: "p",
        text: "If you are starting a website anyway, a hosting plan with a free first-year domain is the simplest honest way to get a real .com without paying for it up front. Pick a 12, 24 or 36-month plan on our [hosting page](/hosting) and claim your domain at checkout, or [search for a domain](/domain-name) first to see what is available. Planning a WordPress site? Our guide to [creating a WordPress website](/blog/how-to-create-a-wordpress-website) picks up from here.",
      },
    ],
  },
  {
    slug: "how-to-create-a-wordpress-website",
    title: "How to Create a WordPress Website: Complete Beginner's Guide",
    seoTitle: "How to Create a WordPress Website (Beginner's Guide)",
    description:
      "Create a WordPress website step by step: domain and hosting, installing WordPress, theme, pages, plugins, key settings, SEO basics and a launch checklist.",
    category: "WordPress",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "WordPress is free, it runs a large share of the websites you visit, and you do not need to write code to use it. What trips beginners up is not any single step but the order: people pick a theme before they have hosting, publish pages before they fix their settings, or install twenty plugins on day one and wonder why the site is slow.",
      },
      {
        type: "p",
        text: "This guide takes you from nothing to a live, fast, secure WordPress website in the order that saves you rework. Set aside an afternoon for the setup, and longer for writing your pages. Each step links to a deeper guide or tutorial if you want more detail.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "**1.** Choose a domain. **2.** Get hosting that runs WordPress well (a WordPress plan installs it for you). **3.** Install WordPress and log in. **4.** Fix the foundation settings first: HTTPS, permalinks, site title, time zone. **5.** Choose a lightweight theme. **6.** Create your core pages: Home, About, Services, Contact, Privacy. **7.** Add only the plugins you need. **8.** Cover the SEO, speed and security basics. **9.** Run the launch checklist, then switch search engines on.",
      },
      { type: "h2", id: "before-you-start", text: "Before you start: what you need" },
      {
        type: "p",
        text: "First, a distinction that confuses almost everyone. **WordPress.org** is the free, open-source software you install on your own hosting. **WordPress.com** is a hosted service, run by a company, that uses the same software inside its own plans. This guide is about the first: self-hosted WordPress, where you own the site, choose any theme or plugin and can move hosts whenever you like.",
      },
      {
        type: "p",
        text: "To follow along you need three things:",
      },
      {
        type: "ul",
        items: [
          "**A domain name**, the address people type, such as yourbusiness.com.",
          "**Web hosting**, the always-on server where WordPress and your content live. As of December 2026, [WordPress.org recommends](https://wordpress.org/about/requirements/) PHP 8.3 or newer and MySQL 8.4 or MariaDB 10.11 or newer; any good host meets this without you having to ask.",
          "**Your content**, or at least a rough version of it: what you do, who you do it for, where you work, and how people can contact you. Photos of your real work, team or premises help more than any theme.",
        ],
      },
      {
        type: "p",
        text: "If you are still deciding whether WordPress is the right tool at all, our comparison of [WordPress vs Webflow and Squarespace](/blog/wordpress-vs-webflow-squarespace) covers the trade-offs. If you want to understand every layer of a website before choosing, [building a website from scratch](/blog/build-website-from-scratch) explains them.",
      },
      { type: "h2", id: "step-1-domain", text: "Step 1: Choose your domain name" },
      {
        type: "p",
        text: "Pick a name that is short, easy to say out loud and hard to misspell. A .com is still the safest default. Before you buy, check the renewal price as well as the first-year price, and register it in your own name. Our guide on [how to choose a domain name](/blog/how-to-choose-a-domain-name) has a ten-point checklist.",
      },
      {
        type: "p",
        text: "You often do not need to buy the domain separately. Many hosting plans include a domain free for the first year; our guide on [how to get a free domain name](/blog/how-to-get-a-free-domain-name) explains the options and what they cost when they renew.",
      },
      { type: "h2", id: "step-2-hosting", text: "Step 2: Get hosting that runs WordPress well" },
      {
        type: "p",
        text: "WordPress runs on almost any hosting, but how well it runs depends on the server. For a small business site, look for:",
      },
      {
        type: "ul",
        items: [
          "**Fast storage and server-level caching.** Caching keeps ready-made copies of your pages, so visitors are not waiting for WordPress to build each one. Our guide to [LiteSpeed vs Apache and Nginx](/blog/litespeed-vs-apache-nginx) explains why the web server matters.",
          "**Free SSL** issued and renewed automatically, so your site loads over HTTPS with a padlock.",
          "**Daily backups you can restore yourself**, kept away from your site's own files.",
          "**Automatic WordPress core updates**, so security releases reach your site without you having to remember.",
          "**A staging copy**, so you can test changes before they go live.",
          "**Clear renewal prices**, not just a low first term.",
        ],
      },
      {
        type: "p",
        text: "At Serverlys, our [WordPress hosting](/wordpress-hosting) plans ship with WordPress already installed, LiteSpeed caching tuned for it, core and security updates applied automatically with a backup taken first, and one-click staging. Every plan includes free SSL, free daily backups, free migration and a 30-day money-back guarantee, and 12, 24 or 36-month plans include a free domain for the first year. Our general cloud plans run WordPress too, with a free WordPress install, if you would rather configure caching and updates yourself.",
      },
      {
        type: "image",
        src: "/blog/plans/wordpress-plans.webp",
        alt: "Serverlys managed WordPress plan cards on a 36-month term: Starter WordPress $4.95/mo for 1 website, Plus WordPress $8.95/mo for 7 websites, Turbo WordPress $14.95/mo (most popular) and Business WordPress $20.95/mo for unlimited websites, each with a free domain for 1 year, free WP install, free SSL, LiteSpeed WordPress cache, auto WordPress updates and daily backups.",
        w: 1408,
        h: 2068,
        caption: "Serverlys managed WordPress plans as shown on [serverlys.com/wordpress-hosting](/wordpress-hosting), December 2026. Prices in USD for a 36-month plan paid upfront; every term renews at the same price. Check the page for current pricing.",
        href: "/wordpress-hosting",
      },
      {
        type: "p",
        text: "Not sure whether you need WordPress-specific hosting or a general plan? Our guide to [WordPress hosting vs web hosting](/blog/wordpress-hosting-vs-web-hosting) answers that.",
      },
      { type: "h2", id: "step-3-install", text: "Step 3: Install WordPress and log in" },
      {
        type: "p",
        text: "How you install WordPress depends on your hosting:",
      },
      {
        type: "ul",
        items: [
          "**On a WordPress plan,** it is usually installed for you. Check your welcome email for the address of your dashboard and your login.",
          "**On a cPanel hosting plan,** use the WordPress installer in cPanel. [Log in to cPanel](/tutorials/log-in-to-cpanel), search for \"WordPress\", choose your domain, set an administrator username and a strong password, and click install. It takes a few minutes.",
          "**Manually,** you can download WordPress from [WordPress.org](https://wordpress.org/download/), upload it and create a database yourself. Only worth it if you want to learn how the pieces fit together.",
        ],
      },
      {
        type: "p",
        text: "Our [WordPress installation guide](/blog/install-wordpress-guide) walks through all three methods with screenshots, so this guide will not repeat them. The current version at the time of writing is **WordPress 7.2**, released on December 8, 2026; a fresh install gives you the latest version automatically.",
      },
      {
        type: "p",
        text: "When the install finishes, go to `yourdomain.com/wp-admin` and log in. Choose an administrator username that is not \"admin\" and a long, unique password, and save both in a password manager.",
      },
      { type: "h2", id: "step-4-dashboard", text: "Step 4: Get your bearings in the dashboard" },
      {
        type: "p",
        text: "The dashboard is where you manage everything. The menu on the left is the whole map:",
      },
      {
        type: "table",
        head: ["Menu", "What it is for"],
        rows: [
          ["Posts", "Dated articles that appear in your blog or news feed, newest first"],
          ["Pages", "Timeless pages such as Home, About, Services and Contact"],
          ["Media", "Every image and file you have uploaded"],
          ["Appearance", "Your theme, and with block themes the Site Editor for headers, footers, menus and templates"],
          ["Plugins", "Add-ons that give WordPress extra features"],
          ["Users", "Who can log in, and what each person is allowed to do"],
          ["Settings", "Site-wide options: title, address, time zone, reading, permalinks, privacy"],
        ],
      },
      {
        type: "p",
        text: "The difference between posts and pages matters early. Your service and contact pages should be **pages**. Use **posts** for articles, tips and news. Most small business sites are mostly pages with an optional blog.",
      },
      { type: "h2", id: "step-5-settings", text: "Step 5: Fix the foundation settings first" },
      {
        type: "p",
        text: "A few settings are easy to get right on day one and painful to change once you have content. Do these before you publish anything. Our tutorial [Install WordPress and make it fast on day one](/tutorials/wordpress-fast-on-day-one) covers them click by click.",
      },
      {
        type: "ol",
        items: [
          "**Settings > General:** set your Site Title and Tagline (they appear in search results and browser tabs), your time zone, and make sure both WordPress Address and Site Address start with `https://`. Change both together: changing only one can cause a redirect loop.",
          "**Settings > Permalinks:** choose **Post name**, so addresses look like `yourdomain.com/services/` instead of `yourdomain.com/?p=123`. The [Permalinks screen documentation](https://wordpress.org/documentation/article/settings-permalinks-screen/) explains each option. Changing this later changes every address on your site.",
          "**Settings > Reading:** while you build, you can tick \"Discourage search engines from indexing this site\". Put a note in your launch checklist to untick it, because forgetting this box is one of the most common reasons a new site never shows up in Google.",
          "**Delete the sample content:** the \"Hello world!\" post, the sample page and the sample comment.",
          "**Delete unused themes and plugins** that came with the install. Inactive code still needs updates and gives attackers something to aim at.",
        ],
      },
      { type: "h2", id: "step-6-theme", text: "Step 6: Choose and set up a theme" },
      {
        type: "p",
        text: "Your theme controls how the site looks: layout, fonts, colors, header and footer. Modern **block themes** let you edit all of that visually in the Site Editor (Appearance > Editor), using the same blocks you use to write pages.",
      },
      {
        type: "p",
        text: "You can find free themes in the official [WordPress.org theme directory](https://wordpress.org/themes/), where every theme is reviewed before it is listed. When you compare themes, check that it:",
      },
      {
        type: "ul",
        items: [
          "Was updated recently and is tested with the current WordPress version.",
          "Looks right on a phone, since that is how many of your visitors will see it.",
          "Is lightweight: a theme that bundles sliders, animations and its own page builder slows every page.",
          "Does not require a stack of companion plugins to look like its demo.",
          "Has an \"Accessibility Ready\" tag, if you can find one you like.",
        ],
      },
      {
        type: "p",
        text: "Our list of the [best free WordPress themes](/blog/best-free-wordpress-themes) is a good shortlist. Once you have activated a theme, set your logo, site colors and fonts once in the Site Editor's Styles panel, so every page matches without extra work.",
      },
      { type: "h2", id: "step-7-pages", text: "Step 7: Create your core pages" },
      {
        type: "p",
        text: "Go to Pages > Add New and create these. You can start with rough drafts and improve them later; what matters is that each page answers the question a visitor came with.",
      },
      {
        type: "table",
        head: ["Page", "What it needs to do"],
        rows: [
          ["Home", "Say what you do, for whom and where, in one sentence at the top, with one clear button (call, book, get a quote)"],
          ["Services (or one page per service)", "Explain each service, who it is for, what it includes and what happens next"],
          ["About", "Show the real people or story behind the business, with real photos"],
          ["Contact", "Phone, email, a short form, service area or hours"],
          ["Privacy policy", "Explain what data the site collects, for example through forms or analytics"],
        ],
      },
      {
        type: "p",
        text: "Then tie them together:",
      },
      {
        type: "ul",
        items: [
          "**Set your homepage:** in Settings > Reading, choose \"A static page\" and select your Home page. Create a separate Blog page and set it as the posts page if you plan to publish articles.",
          "**Build your menu:** with a block theme, edit the Navigation block in your header in the Site Editor. Keep it to five or six items.",
          "**Privacy page:** WordPress includes a privacy policy page template under Settings > Privacy. It is a starting point to edit, not legal advice.",
          "**Add text to every image's alt text field** that describes what it shows. It helps visitors using screen readers and search engines alike.",
        ],
      },
      { type: "h2", id: "step-8-plugins", text: "Step 8: Add only the plugins you need" },
      {
        type: "p",
        text: "Plugins are where WordPress gets its flexibility, and where most sites get slow or insecure. The rule is one plugin per job, from a reputable developer, updated recently. A typical small business site needs only a handful:",
      },
      {
        type: "ul",
        items: [
          "**SEO:** one SEO plugin to manage titles, descriptions and your sitemap.",
          "**Forms:** one form plugin for your contact page.",
          "**Caching:** on a LiteSpeed server, the LiteSpeed Cache plugin, and no second caching plugin alongside it.",
          "**Security:** two-factor authentication for every administrator, plus login protection.",
          "**Backups:** an off-site copy, in addition to your host's daily backups.",
          "**Email delivery:** an SMTP plugin, if your form emails do not arrive reliably.",
        ],
      },
      {
        type: "p",
        text: "Our list of the [best free WordPress plugins](/blog/must-have-wordpress-plugins) names specific, verified picks for each job and a checklist for vetting anything else. Install plugins from Plugins > Add New Plugin, and read the [WordPress guide to managing plugins](https://wordpress.org/documentation/article/manage-plugins/) if you have not done it before.",
      },
      { type: "h2", id: "step-9-seo", text: "Step 9: Cover the SEO basics" },
      {
        type: "p",
        text: "You do not need to be an SEO expert to launch, but a few basics make a real difference. Google's own [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) is the best short introduction. For WordPress specifically:",
      },
      {
        type: "ul",
        items: [
          "**Write a unique title and description for each page** in your SEO plugin, describing what the page offers in plain words.",
          "**Use one main heading per page** and logical subheadings, as you would in a document.",
          "**Keep addresses short and readable,** which Post name permalinks already do.",
          "**Submit your sitemap** to Google Search Console after launch. WordPress creates one at `/wp-sitemap.xml`, and SEO plugins usually replace it with their own.",
          "**Link your pages to each other** where it helps a reader, for example from a service page to your contact page.",
        ],
      },
      {
        type: "p",
        text: "Our [WordPress SEO guide](/blog/wordpress-seo-guide) goes deeper, and [how to rank on Google](/blog/how-to-rank-on-google) covers what happens after launch.",
      },
      { type: "h2", id: "step-10-speed-security", text: "Step 10: Set up speed and security basics" },
      {
        type: "p",
        text: "A new WordPress site is usually fast. It gets slow through large images and extra plugins, so build good habits now:",
      },
      {
        type: "ul",
        items: [
          "**Resize photos before you upload them.** A photo straight from a phone is often several times wider than your page. This one habit prevents the most common cause of a slow homepage.",
          "**Turn on caching** with your host's caching plugin.",
          "**Turn on two-factor authentication** for every administrator, and give other people the lowest role they need (Editor or Author, not Administrator). Our tutorial on [hardening the WordPress login](/tutorials/harden-wordpress-login) shows how.",
          "**Find your backups** and know how to restore one, before you need to.",
          "**Keep everything updated:** core, theme and plugins.",
        ],
      },
      {
        type: "p",
        text: "If your site ever does slow down, our guide to [fixing a slow WordPress website](/blog/speed-up-wordpress) shows how to find the cause, and the [WordPress security guide](/blog/wordpress-security-guide) covers the rest of the security picture.",
      },
      { type: "h2", id: "launch-checklist", text: "Your WordPress launch checklist" },
      {
        type: "p",
        text: "Before you tell anyone about the site, go through this list:",
      },
      {
        type: "ul",
        items: [
          "Every page opens over `https://` with a padlock, including the version without www.",
          "Permalinks are set to Post name.",
          "The sample post, page and comment are deleted.",
          "The contact form sends a test message that actually arrives in your inbox (check spam).",
          "Your phone number and email are correct and clickable on a phone.",
          "Every page has a unique title and description.",
          "Images are resized and have alt text.",
          "The site looks right on a phone, a tablet and a desktop browser.",
          "Two-factor authentication is on for every administrator.",
          "You know where your backups are and have tested restoring one.",
          "\"Discourage search engines from indexing this site\" is **unticked** in Settings > Reading.",
          "Your sitemap is submitted in Google Search Console.",
          "Analytics is installed, if you want visitor numbers.",
        ],
      },
      { type: "h2", id: "after-launch", text: "After launch: a simple maintenance routine" },
      {
        type: "p",
        text: "A WordPress site is not finished on launch day; it needs a little care. Once a week, check for plugin and theme updates and apply them, ideally testing bigger updates on a staging copy first. Once a month, check that backups are running, remove any plugin you no longer use, and test your contact form. Our [WordPress maintenance routine](/blog/wordpress-maintenance-routine) and guide to [updating plugins safely](/blog/update-wordpress-plugins-safely) turn that into a checklist.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Publishing before setting permalinks.** Every address changes when you fix it later.",
          "**Leaving \"Discourage search engines\" ticked after launch.** The site works perfectly and never appears in Google.",
          "**Installing a plugin for every small feature.** Each one adds code to load and update.",
          "**Choosing a theme for its demo.** Demos use professional photos and dozens of plugins; your site will not look like that out of the box.",
          "**Uploading full-size phone photos.** The most common cause of a slow WordPress homepage.",
          "**Using \"admin\" as the username and a reused password.** Bots try exactly that.",
          "**Never testing a backup.** A backup you have never restored is a hope, not a plan.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is WordPress free to use?" },
      {
        type: "p",
        text: "The WordPress software from WordPress.org is free and open source. What you pay for is a domain name and the hosting that runs it, plus any premium themes or plugins you choose to buy. Many sites run entirely on free themes and plugins.",
      },
      { type: "h3", text: "How long does it take to create a WordPress website?" },
      {
        type: "p",
        text: "Installing WordPress and setting up the basics takes an afternoon. Writing the content, choosing photos and polishing the design usually takes longer, from a few days to a few weeks for a typical small business site, depending on how much of the content you already have.",
      },
      { type: "h3", text: "Do I need to know how to code to build a WordPress site?" },
      {
        type: "p",
        text: "No. With a block theme you can edit pages, headers, footers, colors and fonts visually in the Site Editor. Code becomes useful only for [custom features](/custom-development) or very specific design changes.",
      },
      { type: "h3", text: "What is the difference between WordPress.com and WordPress.org?" },
      {
        type: "p",
        text: "WordPress.org provides the free software that you install on your own hosting, giving you full control over themes, plugins and where the site lives. WordPress.com is a hosted service run by a company that uses the same software within its own plans and rules.",
      },
      { type: "h3", text: "How many plugins should a new WordPress site have?" },
      {
        type: "p",
        text: "As few as do the job. A typical small business site needs one each for SEO, forms, caching, security and off-site backups, plus anything specific such as a store. Quality matters more than the count: one badly written plugin can slow a site more than several good ones.",
      },
      { type: "h3", text: "Which version of WordPress should I install?" },
      {
        type: "p",
        text: "Always the latest. WordPress 7.2 was released on December 8, 2026, and any fresh install from your host or WordPress.org gives you the current version. Keep automatic updates on so security releases reach your site.",
      },
      { type: "h2", id: "get-started", text: "Start your WordPress site today" },
      {
        type: "p",
        text: "The fastest way through steps 2 and 3 is hosting that does them for you. Our [managed WordPress hosting](/wordpress-hosting) comes with WordPress installed, LiteSpeed caching tuned, automatic core updates, daily backups and a free domain for the first year on 12, 24 or 36-month plans. Already have a site somewhere else? We [migrate it for free](/migrations). And if you would rather have the whole site built for you, see our [website design plans](/website-design).",
      },
    ],
  },
];
