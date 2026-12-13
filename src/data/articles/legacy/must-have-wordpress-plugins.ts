import type { Article } from "../types";

/*
 * Rewritten 2026-12-13 (30-article program, batch 2). Slug kept: it ranks.
 * Retitled for "best free wordpress plugins" with honest 2027 framing: every
 * plugin below was checked against the WordPress.org plugin API on
 * 2026-12-13 (active installs, last updated, "tested up to"), and every free
 * tier claim against the plugin's own WordPress.org page. Dropped from the old
 * list: Duplicate Page (last tested with WordPress 6.9), WPS Hide Login (kept
 * out in favour of real two-factor), ShortPixel (free tier is credit-limited)
 * and every unsourced statistic ("96% of vulnerabilities", "99.9% of spam",
 * "40-60% faster"). The old "Serverlys Tip" claiming Redis and auto-scaling on
 * ecommerce plans was removed: neither is in src/data/pricing.ts.
 * Serverlys facts: LiteSpeed caching and FREE Daily Backups (pricing.ts
 * INCLUDES); on WordPress plans core updates are applied for you and plugin
 * updates stay under your control (src/data/faqs.ts, /wordpress-hosting).
 * The closing CTA describes the WordPress plans, so the wordpress-plans
 * screenshot is embedded there (Edgar's plan-screenshot rule). Server-level
 * firewall + malware scanning on WordPress plans: faqs.ts (/wordpress-hosting).
 */
export const article: Article = {
  slug: "must-have-wordpress-plugins",
  title: "Best Free WordPress Plugins in 2027: One for Every Job",
  seoTitle: "Best Free WordPress Plugins in 2027 (Verified Picks)",
  description:
    "The best free WordPress plugins for 2027, by job: SEO, security, backups, caching, forms, email and spam. Each one checked on WordPress.org in December 2026.",
  category: "WordPress",
  published: "2026-06-06",
  updated: "2026-12-13",
  body: [
    { type: "p", text: "Search for \"must-have WordPress plugins\" and you will find lists of thirty, forty, fifty plugins. Installing even half of them is a reliable way to make a site slower, harder to update and easier to break. A small business site needs one good plugin for each job it actually has, and nothing more." },
    { type: "p", text: "This list is organised by job. For each one we picked a free plugin (and, where it helps, one alternative) that is actively maintained, genuinely useful in its free version and listed in the official WordPress.org directory. We checked every plugin on WordPress.org on **December 13, 2026**: it had been updated within the last few months and was tested with WordPress 7.1 or 7.2. Nobody can promise how a plugin will be maintained during 2027, so the vetting checklist at the end matters as much as the list itself." },
    {
      type: "callout",
      title: "The short version",
      text: "A typical business site needs about six plugins: **an SEO plugin** (Yoast SEO or Rank Math), **a caching plugin** (LiteSpeed Cache on a LiteSpeed server), **a security plugin** (Wordfence, or Two Factor for logins only), **an off-site backup plugin** (UpdraftPlus), **a form plugin** (Contact Form 7 or WPForms Lite) and **an SMTP plugin** (WP Mail SMTP) so form emails arrive. Add spam protection, analytics, redirects or a store only if you need them. Never run two plugins that do the same job.",
    },
    { type: "h2", id: "at-a-glance", text: "The best free WordPress plugins at a glance" },
    { type: "p", text: "Active installations and update dates are as shown on WordPress.org on December 13, 2026. Pick one plugin per row, not one of each." },
    {
      type: "table",
      head: ["Job", "Our pick", "Alternative", "Active installs (Dec 2026)", "Free tier"],
      rows: [
        ["SEO", "Yoast SEO", "Rank Math SEO", "10M+ / 4M+", "Titles, descriptions, sitemaps, schema basics"],
        ["Caching and speed", "LiteSpeed Cache", "WP Super Cache (non-LiteSpeed hosts)", "7M+ / 1M+", "Full plugin is free"],
        ["Security", "Wordfence Security", "Two Factor (logins only)", "5M+ / 200K+", "Firewall, malware scan, 2FA"],
        ["Backups", "UpdraftPlus", "Your host's backups plus manual exports", "4M+", "Scheduled backups to cloud storage, restore"],
        ["Forms", "Contact Form 7", "WPForms Lite", "10M+ / 5M+", "Contact forms with email notifications"],
        ["Email delivery", "WP Mail SMTP", "Your email provider's SMTP plugin", "4M+", "Send site email through a real mail server"],
        ["Spam", "Antispam Bee", "Akismet (personal sites free)", "700K+ / 5M+", "Comment and form spam filtering"],
        ["Images", "LiteSpeed Cache image optimisation", "EWWW Image Optimizer", "7M+ / 1M+", "Compression and WebP"],
        ["Analytics", "Site Kit by Google", "Paste the analytics tag by hand", "5M+", "Analytics and Search Console in your dashboard"],
        ["Redirects", "Redirection", "Your SEO plugin's redirect tool", "2M+", "301 redirects and 404 log"],
        ["Duplicating pages", "Yoast Duplicate Post", "None needed", "3M+", "Clone a page or post"],
        ["Cookie consent", "Complianz", "CookieYes", "1M+ / 1M+", "Consent banner (only if you need one)"],
        ["Online store", "WooCommerce", "None", "7M+", "Full store is free; some extensions are paid"],
      ],
    },
    { type: "h2", id: "seo", text: "SEO: Yoast SEO or Rank Math" },
    { type: "p", text: "An SEO plugin lets you write the title and description that appear in Google for each page, generates an XML sitemap, adds basic structured data and warns you about obvious problems. You need exactly one." },
    { type: "h3", text: "Yoast SEO" },
    { type: "p", text: "[Yoast SEO](https://wordpress.org/plugins/wordpress-seo/) is the most widely installed SEO plugin, with over 10 million active installations on WordPress.org as of December 2026. Its free version covers what a small business site needs: page titles and meta descriptions, XML sitemaps, schema basics and readable-content checks. It is a safe default if you just want something that works and stays out of the way." },
    { type: "h3", text: "Rank Math SEO" },
    { type: "p", text: "[Rank Math SEO](https://wordpress.org/plugins/seo-by-rank-math/) (4M+ active installs) packs more into its free version, including a redirect manager, so you may not need a separate redirect plugin. It has more settings to look at, which some people like and others find distracting. Either is a good choice; switching later is possible but fiddly, so pick one and stay with it. Our [WordPress SEO guide](/blog/wordpress-seo-guide) covers how to set it up." },
    { type: "h2", id: "caching", text: "Caching and speed: LiteSpeed Cache" },
    { type: "p", text: "A caching plugin stores ready-made copies of your pages so the server does not rebuild every page for every visitor. It is usually the single biggest speed improvement on a WordPress site." },
    { type: "h3", text: "LiteSpeed Cache" },
    { type: "p", text: "[LiteSpeed Cache](https://wordpress.org/plugins/litespeed-cache/) (7M+ active installs) is free and does far more than caching: CSS and JavaScript minification, lazy-loading, image optimisation, database cleanup and CDN support. One thing to know before you install it: according to its WordPress.org page, **its page cache needs a LiteSpeed web server** (or the QUIC.cloud CDN). The other optimisation features work on any server. Image optimisation and critical CSS run through QUIC.cloud, which has a free allowance and paid tiers above it." },
    { type: "p", text: "Serverlys hosting runs on LiteSpeed, so on our plans LiteSpeed Cache talks directly to the server's own cache. Our tutorial [Install WordPress and make it fast on day one](/tutorials/wordpress-fast-on-day-one) shows the setup." },
    { type: "h3", text: "WP Super Cache (if your host is not LiteSpeed)" },
    { type: "p", text: "On an Apache or Nginx server, [WP Super Cache](https://wordpress.org/plugins/wp-super-cache/) (1M+ active installs, from Automattic) is a simple, free page cache. Use it instead of LiteSpeed Cache's page cache, never alongside another caching plugin: two caches that do not know about each other cause stale pages and strange bugs." },
    { type: "h2", id: "security", text: "Security: Wordfence, or Two Factor for logins" },
    { type: "p", text: "Most attacks on small WordPress sites are automated: bots trying passwords, and bots probing for plugins with known holes. Strong logins and prompt updates stop most of them." },
    { type: "h3", text: "Wordfence Security" },
    { type: "p", text: "[Wordfence Security](https://wordpress.org/plugins/wordfence/) (5M+ active installs) gives you a web application firewall, a malware scanner that compares your files against the WordPress.org originals, brute-force protection and two-factor authentication, all in the free version. The main difference in Premium, according to its plugin page, is timing: free installs receive new firewall rules and malware signatures **30 days** after Premium users do." },
    { type: "h3", text: "Two Factor" },
    { type: "p", text: "If your host already runs a firewall and malware scanning (Serverlys WordPress plans do, at the server level), you may only need login protection. [Two Factor](https://wordpress.org/plugins/two-factor/), developed by WordPress contributors, adds authenticator-app codes, email codes and backup codes to the login screen. It does one job, lightly. Our tutorial on [hardening the WordPress login](/tutorials/harden-wordpress-login) walks through it." },
    { type: "p", text: "Do not stack security plugins. Two firewalls inside WordPress slow every request and can lock you out. The [WordPress security guide](/blog/wordpress-security-guide) covers the rest of the picture." },
    { type: "h2", id: "backups", text: "Backups: UpdraftPlus" },
    { type: "p", text: "Your host's backups are your first line of defence; every Serverlys plan includes free daily backups you can restore yourself. A second, independent copy stored somewhere else protects you if you ever lose access to the hosting account itself." },
    { type: "p", text: "[UpdraftPlus](https://wordpress.org/plugins/updraftplus/) (4M+ active installs) does this for free: scheduled backups of your files and database to Google Drive, Dropbox, Amazon S3-compatible storage, FTP and other destinations, and restores from the dashboard. Set a schedule, connect a storage account you control, and test a restore once. Our [website backup strategy](/blog/website-backup-strategy) explains how many copies to keep and where." },
    { type: "h2", id: "forms", text: "Forms: Contact Form 7 or WPForms Lite" },
    { type: "h3", text: "Contact Form 7" },
    { type: "p", text: "[Contact Form 7](https://wordpress.org/plugins/contact-form-7/) (10M+ active installs) is free, lightweight and has been around for many years. You build forms with simple tags rather than drag and drop, which looks old-fashioned but keeps it fast." },
    { type: "h3", text: "WPForms Lite" },
    { type: "p", text: "[WPForms Lite](https://wordpress.org/plugins/wpforms-lite/) (5M+ active installs) has a drag-and-drop builder that most beginners find easier. The free version handles contact forms and email notifications; payments, conditional logic and many integrations are in the paid plans. [Fluent Forms](https://wordpress.org/plugins/fluentform/) (800K+) is another well-maintained free option with more features in its free tier. Our [contact form guide](/blog/contact-form-guide) covers what a good form asks." },
    { type: "h2", id: "email-delivery", text: "Email delivery: WP Mail SMTP" },
    { type: "p", text: "By default WordPress sends email straight from the web server, and many inboxes treat that mail as suspicious. The symptom is a contact form that works but whose messages never arrive. [WP Mail SMTP](https://wordpress.org/plugins/wp-mail-smtp/) (4M+ active installs) sends your site's email through a real mail service instead, such as your business email provider's SMTP server. If you install one plugin from this list after the basics, make it this one." },
    { type: "h2", id: "spam", text: "Spam protection: Antispam Bee or Akismet" },
    { type: "p", text: "If you allow comments, or your forms attract junk, you need a spam filter." },
    { type: "ul", items: [
      "[Antispam Bee](https://wordpress.org/plugins/antispam-bee/) (700K+ active installs) is free for personal and commercial sites and works without an account. Its description says it works without sending personal information to third parties; one optional country check uses an outside lookup service, so leave that off if you want everything kept local.",
      "[Akismet](https://wordpress.org/plugins/akismet/) (5M+ active installs) is made by Automattic and checks comments against its cloud service. Its key is free for personal blogs, but **business and commercial sites need a paid subscription**, which many lists forget to mention.",
    ] },
    { type: "p", text: "If you do not use comments at all, turn them off in Settings > Discussion and you may not need either." },
    { type: "h2", id: "images", text: "Images: LiteSpeed Cache or EWWW Image Optimizer" },
    { type: "p", text: "Oversized images are the most common reason a WordPress page is heavy. The best fix is resizing photos before you upload them; a plugin then compresses them and serves modern formats such as WebP." },
    { type: "ul", items: [
      "**LiteSpeed Cache** already includes image optimisation through QUIC.cloud, so on a LiteSpeed host you may not need anything else.",
      "[EWWW Image Optimizer](https://wordpress.org/plugins/ewww-image-optimizer/) (1M+ active installs) compresses images on your own server in its free mode, with free WebP conversion and no stated image limit. Use it if you are not using LiteSpeed Cache's image features, not in addition to them.",
    ] },
    { type: "p", text: "Our [image optimisation guide](/blog/image-optimization-web) explains sizes and formats." },
    { type: "h2", id: "analytics", text: "Analytics: Site Kit by Google" },
    { type: "p", text: "[Site Kit by Google](https://wordpress.org/plugins/google-site-kit/) (5M+ active installs) is Google's official plugin. It connects Google Analytics, Search Console, AdSense and PageSpeed Insights and shows the key numbers in your WordPress dashboard, without pasting tracking codes by hand. If you prefer fewer plugins, adding the analytics tag directly works just as well." },
    { type: "h2", id: "utilities", text: "Useful extras: redirects, duplicating pages, cookie consent" },
    { type: "ul", items: [
      "[Redirection](https://wordpress.org/plugins/redirection/) (2M+ active installs) manages 301 redirects and logs 404 errors, so links keep working when you rename or delete a page. Skip it if your SEO plugin already handles redirects.",
      "[Yoast Duplicate Post](https://wordpress.org/plugins/duplicate-post/) (3M+ active installs) clones a page or post with one click, handy when your service pages share a layout.",
      "[Complianz](https://wordpress.org/plugins/complianz-gdpr/) or [CookieYes](https://wordpress.org/plugins/cookie-law-info/) (1M+ active installs each) show a cookie consent banner. Whether you need one depends on where your visitors are and which tracking you use; a banner plugin is a tool, not legal advice.",
      "[WooCommerce](https://wordpress.org/plugins/woocommerce/) (7M+ active installs) turns WordPress into a store. Install it only if you sell online; it adds a lot of code. Our [WooCommerce vs Shopify](/blog/woocommerce-vs-shopify) guide helps you decide.",
    ] },
    { type: "h2", id: "how-many-plugins", text: "How many plugins is too many?" },
    { type: "p", text: "There is no magic number. What slows a site down and opens security holes is badly written or abandoned code, not the count itself. One heavy plugin that loads scripts on every page can do more harm than ten small ones that only run in the dashboard." },
    { type: "p", text: "That said, every plugin is code you have to keep updated, and every update is a small chance of a conflict. A useful test: for each plugin, can you say in one sentence which job it does and why you still need it? If two plugins do the same job, or you cannot remember why one is there, remove it. Most small business sites end up somewhere around six to twelve plugins." },
    { type: "p", text: "If your site already feels slow, our guide to [fixing a slow WordPress website](/blog/speed-up-wordpress) shows how to find out whether a plugin is to blame." },
    { type: "h2", id: "vetting-checklist", text: "How to vet any plugin before you install it" },
    { type: "p", text: "Lists go out of date; this checklist does not. Check these on the plugin's WordPress.org page before you click Install:" },
    { type: "ol", items: [
      "**Last updated:** within the last few months. A plugin untouched for a year or more is a risk.",
      "**Tested up to:** the current WordPress version or the one before it.",
      "**Active installations:** not a guarantee, but a widely used plugin gets problems reported and fixed faster.",
      "**Support forum:** are recent questions answered? Unanswered threads are a warning sign.",
      "**Reviews:** read the recent one-star reviews to see what goes wrong.",
      "**Developer:** a known company or a contributor with other well-maintained plugins.",
      "**Free tier:** what is actually free, and what is a paid upgrade? Watch for credit limits and \"free for personal use only\".",
      "**Overlap:** does it duplicate something you already have?",
      "**Source:** install from the official directory or the developer's own site. Never install \"nulled\" (pirated) premium plugins; they are a common way malware gets in.",
    ] },
    { type: "h2", id: "common-mistakes", text: "Common mistakes" },
    { type: "ul", items: [
      "**Two plugins for one job:** two caching plugins, two SEO plugins, two firewalls. They fight each other.",
      "**Keeping deactivated plugins.** Inactive code on your server still needs updates. Delete what you do not use.",
      "**Updating everything at once on a live store.** Update one at a time, or on a staging copy first; our guide to [updating plugins safely](/blog/update-wordpress-plugins-safely) shows how.",
      "**Assuming a free plugin is free for business use.** Read the licence terms, as with Akismet.",
      "**Relying on a backup plugin alone.** Keep your host's daily backups too, and test a restore.",
    ] },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "What are the best free WordPress plugins?" },
    { type: "p", text: "For most business sites: Yoast SEO or Rank Math for SEO, LiteSpeed Cache for caching on a LiteSpeed server, Wordfence or Two Factor for security, UpdraftPlus for off-site backups, Contact Form 7 or WPForms Lite for forms and WP Mail SMTP for email delivery. Each was actively maintained on WordPress.org as of December 2026." },
    { type: "h3", text: "Are free WordPress plugins safe?" },
    { type: "p", text: "Free plugins from the official WordPress.org directory that are actively maintained are generally safe, and many are among the most widely used software on the web. The risk comes from abandoned plugins, plugins you never update and pirated premium plugins. Check the last-updated date and keep everything updated." },
    { type: "h3", text: "How many plugins should a WordPress site have?" },
    { type: "p", text: "As few as do the jobs you need. Quality matters more than count, but most small business sites need around six to twelve. If two plugins overlap or you cannot say why one is installed, remove it." },
    { type: "h3", text: "Do I need a caching plugin on LiteSpeed hosting?" },
    { type: "p", text: "Yes, but only one: LiteSpeed Cache. It connects WordPress to the server's built-in cache so pages are served ready-made, and it clears the right pages when you edit them. Do not add a second caching plugin alongside it." },
    { type: "h3", text: "Do I need a backup plugin if my host makes backups?" },
    { type: "p", text: "Your host's daily backups are the main safety net, but a second copy stored in your own cloud account protects you if you ever lose access to the hosting account. A free plugin such as UpdraftPlus makes that easy." },
    { type: "h3", text: "Will these plugins still be the best in 2027?" },
    { type: "p", text: "Nobody can promise that. Every pick here was actively maintained and tested with current WordPress as of December 2026. Plugins change owners, features and pricing, so run the vetting checklist in this article before installing anything, including the plugins on this list." },
    { type: "h2", id: "next-steps", text: "Fewer plugins, faster site" },
    {
      type: "image",
      src: "/blog/plans/wordpress-plans.webp",
      alt: "Serverlys managed WordPress plan cards on a 36-month term: Starter WordPress $4.95/mo, Plus WordPress $8.95/mo, Turbo WordPress $14.95/mo (most popular) and Business WordPress $20.95/mo, each listing free LiteSpeed caching, LiteSpeed WordPress cache, free daily backups, free SSL and auto WordPress updates.",
      w: 1408,
      h: 2068,
      caption: "Serverlys managed WordPress plans as shown on [serverlys.com/wordpress-hosting](/wordpress-hosting), December 2026. Prices in USD for a 36-month plan paid upfront; check the page for current pricing.",
      href: "/wordpress-hosting",
    },
    { type: "p", text: "The less your hosting leaves to plugins, the fewer you need. Our [managed WordPress hosting](/wordpress-hosting) runs on LiteSpeed with caching tuned for WordPress, free SSL, free daily backups, server-level security and automatic core updates, while plugin updates stay in your hands. Building a new site? Start with our guide to [creating a WordPress website](/blog/how-to-create-a-wordpress-website)." },
  ],
};
