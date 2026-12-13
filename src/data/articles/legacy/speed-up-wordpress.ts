import type { Article } from "../types";

/*
 * Rewritten 2026-12-13 (30-article program, batch 2). Slug kept: it ranks.
 * Retargeted to "how to fix a slow wordpress website" (plus "wordpress site
 * slow", "speed up wordpress"): diagnose first, then fixes in order of impact.
 * External facts (verified 2026-12-13): Core Web Vitals thresholds and the
 * 75th-percentile rule from web.dev/articles/vitals and /inp; TTFB guidance
 * (good <= 0.8 s, poor > 1.8 s) from web.dev/articles/ttfb; PHP branch dates
 * from php.net/supported-versions.php (8.2 security support ends 2026-12-31;
 * 8.3 until 2027-12-31; 8.4 / 8.5 / 8.6 active); WordPress.org recommends
 * PHP 8.3+ (wordpress.org/download). LiteSpeed Cache page cache needs a
 * LiteSpeed server (its WordPress.org page). Removed from the old version:
 * unsourced claims ("500-800ms TTFB difference", "Apache is slower by a
 * measurable margin", "expected results" numbers).
 * Serverlys facts: LiteSpeed, unlimited NVMe, FREE LiteSpeed Caching,
 * CloudFlare/Railgun line, RAM per tier (pricing.ts + faqs.ts); the
 * wordpress-plans screenshot is embedded in the hosting section.
 */
export const article: Article = {
  slug: "speed-up-wordpress",
  title: "How to Fix a Slow WordPress Website: Diagnose First, Then Fix in Order",
  seoTitle: "How to Fix a Slow WordPress Website (Step by Step)",
  description:
    "Fix a slow WordPress website step by step: measure with PageSpeed Insights and Core Web Vitals, then hosting, caching, images, plugins, PHP, database and CDN.",
  category: "WordPress",
  published: "2026-07-15",
  updated: "2026-12-13",
  body: [
    { type: "p", text: "Your WordPress site feels slow, and the internet has a hundred tips for you: install this plugin, minify that file, switch to this CDN. Most of those tips are fine, but applying them at random is how people end up with five optimisation plugins and a site that is no faster, or broken." },
    { type: "p", text: "The reliable way is boring and it works: measure first so you know what is actually slow, then fix the causes in order of impact, testing after each change. This guide walks you through exactly that." },
    {
      type: "callout",
      title: "The short version",
      text: "**Measure first** with PageSpeed Insights and note four numbers: server response time (TTFB), LCP, INP and CLS. **If TTFB is slow,** the problem is the server side: hosting, caching, PHP or the database. **If TTFB is fine but LCP is slow,** it is usually images, fonts or render-blocking code. **If INP is poor,** look at heavy JavaScript from plugins, page builders and third-party scripts. Fix in this order: page caching, hosting, images, plugin audit, PHP version, database, CDN. Re-test after every change.",
    },
    { type: "h2", id: "diagnose", text: "Step 1: Diagnose before you change anything" },
    { type: "p", text: "Open [PageSpeed Insights](https://pagespeed.web.dev/), paste in your homepage, and run it. Then run it again for your most important other page, such as a service page or a product page. Look at the **Mobile** results first; that is where slow sites hurt most." },
    { type: "p", text: "The report has two parts, and the difference matters:" },
    { type: "ul", items: [
      "**\"Discover what your real users are experiencing\"** is field data: how the page actually performed for Chrome users over the last 28 days. Google's [PageSpeed Insights documentation](https://developers.google.com/speed/docs/insights/v5/about) explains where it comes from. A small or new site may not have enough visitors to show it.",
      "**\"Diagnose performance issues\"** is a lab test: one simulated load on a mid-range phone. The score out of 100 comes from this part. It is useful for finding causes, but it is not what your visitors experience.",
    ] },
    { type: "p", text: "Write down these four numbers before you change anything, so you can tell whether each fix helped:" },
    {
      type: "table",
      head: ["Metric", "What it measures", "Good", "Needs improvement", "Poor"],
      rows: [
        ["TTFB (Time to First Byte)", "How long the server takes to start sending the page", "0.8 s or less", "0.8 to 1.8 s", "Over 1.8 s"],
        ["LCP (Largest Contentful Paint)", "When the main content, usually the hero image or headline, appears", "2.5 s or less", "2.5 to 4 s", "Over 4 s"],
        ["INP (Interaction to Next Paint)", "How quickly the page responds when someone taps or clicks", "200 ms or less", "200 to 500 ms", "Over 500 ms"],
        ["CLS (Cumulative Layout Shift)", "How much the layout jumps around while loading", "0.1 or less", "0.1 to 0.25", "Over 0.25"],
      ],
    },
    { type: "p", text: "These thresholds come from Google's [Core Web Vitals guidance on web.dev](https://web.dev/articles/vitals), which judges a page at the 75th percentile of visits, and its [TTFB guide](https://web.dev/articles/ttfb), which calls TTFB a rough guide rather than a Core Web Vital. Our guide to [Core Web Vitals for small sites](/blog/core-web-vitals-for-small-sites) explains each one in plain English, and [what your PageSpeed score means](/blog/google-pagespeed-score) explains why the score and your real speed can disagree." },
    { type: "h2", id: "read-the-symptoms", text: "Step 2: Read the symptoms" },
    { type: "p", text: "Your four numbers point at the cause. Use this table to decide where to start:" },
    {
      type: "table",
      head: ["What you see", "Most likely cause", "Start with"],
      rows: [
        ["Slow TTFB on every page, even simple ones", "No page cache, slow or overloaded hosting, old PHP", "Fixes 1 and 2"],
        ["Slow TTFB only on some pages, or only when logged in", "A heavy plugin or database query on those pages", "Fixes 4 and 6"],
        ["TTFB fine, LCP slow", "Large hero image, web fonts, render-blocking CSS or JavaScript", "Fix 3, then fix 4"],
        ["INP poor", "Too much JavaScript: page builders, sliders, chat and tracking scripts", "Fix 4"],
        ["CLS poor", "Images without dimensions, late-loading fonts, ads or banners pushing content down", "The CLS section below"],
        ["Fast for you, slow for visitors far away", "Distance from the server", "Fix 7"],
        ["Dashboard slow, front end fine", "Admin-only plugins, heartbeat, an overloaded database", "Fixes 4 and 6"],
      ],
    },
    { type: "p", text: "If you are not sure whether WordPress is even the problem, our general guide on [why a website is slow](/blog/why-is-my-website-slow) covers causes outside WordPress too." },
    { type: "h2", id: "fix-1-caching", text: "Fix 1: Turn on page caching (properly)" },
    { type: "p", text: "Without a page cache, WordPress runs PHP and queries the database to build every page for every visitor. With one, most visitors get a ready-made copy straight from the server. On most sites this is the biggest single improvement to TTFB, and it costs nothing." },
    { type: "ul", items: [
      "**On a LiteSpeed server,** use the free [LiteSpeed Cache](https://wordpress.org/plugins/litespeed-cache/) plugin. Its page cache works with the server's built-in cache, which is why it needs LiteSpeed hosting.",
      "**On Apache or Nginx,** use one page-caching plugin, such as WP Super Cache, or your host's own caching tool.",
      "**Use exactly one caching plugin.** Two caches that do not know about each other cause stale pages, broken carts and confusing bugs.",
      "**Leave cart, checkout and account pages uncached.** Good caching plugins exclude WooCommerce's dynamic pages automatically; check that yours does.",
    ] },
    { type: "p", text: "To check the cache is actually working, request a page twice and look at the response headers. On LiteSpeed, the second request should show a cache hit:" },
    { type: "code", lang: "bash", code: "curl -sI https://yourdomain.com/ | grep -i -E \"x-litespeed-cache|cache-control|age\"\n\n# On a LiteSpeed server with the cache working you should see:\n# x-litespeed-cache: hit" },
    { type: "p", text: "Test while logged out, or in a private window: logged-in administrators normally bypass the cache." },
    { type: "h2", id: "fix-2-hosting", text: "Fix 2: Fix server response time (hosting and TTFB)" },
    { type: "p", text: "If TTFB is still slow with caching on, or slow on pages that cannot be cached (logged-in pages, carts, search), the server itself is the bottleneck. Signs that your hosting is the limit:" },
    { type: "ul", items: [
      "TTFB stays above about 0.8 seconds on simple pages even after caching.",
      "The site is fine at quiet times and slow at busy ones.",
      "Your host's control panel shows you hitting CPU or memory limits.",
      "The dashboard is slow to save posts or load lists.",
    ] },
    { type: "p", text: "Things that make a real difference for WordPress are fast NVMe storage, enough memory for your traffic, a current PHP version, and a web server with built-in page caching. Our guide to [reducing TTFB](/blog/reduce-ttfb) goes through server-side causes in detail, and [LiteSpeed vs Apache and Nginx](/blog/litespeed-vs-apache-nginx) explains why the web server matters for caching." },
    { type: "p", text: "Serverlys [WordPress hosting](/wordpress-hosting) runs on LiteSpeed with unlimited NVMe storage, LiteSpeed caching tuned for WordPress before you arrive, and automatic core updates. The plan cards list RAM per tier, from 2 GB on Starter to 8 GB on Business, so you can size for your traffic, and migration from your current host is free." },
    {
      type: "image",
      src: "/blog/plans/wordpress-plans.webp",
      alt: "Serverlys managed WordPress plan cards on a 36-month term: Starter WordPress $4.95/mo with 2 GB RAM and about 10,000 monthly visits, Plus WordPress $8.95/mo with 4 GB RAM, Turbo WordPress $14.95/mo with 6 GB RAM (most popular) and Business WordPress $20.95/mo with 8 GB RAM, each with unlimited NVMe storage, free LiteSpeed caching and LiteSpeed WordPress cache.",
      w: 1408,
      h: 2068,
      caption: "Serverlys managed WordPress plans as shown on [serverlys.com/wordpress-hosting](/wordpress-hosting), December 2026. Prices in USD for a 36-month plan paid upfront; check the page for current pricing.",
      href: "/wordpress-hosting",
    },
    { type: "h2", id: "fix-3-images", text: "Fix 3: Shrink your images" },
    { type: "p", text: "When TTFB is fine but LCP is slow, the culprit is very often the biggest image on the page, usually the hero photo. Common problems and fixes:" },
    { type: "ol", items: [
      "**Upload images at roughly the size they are shown.** A photo straight from a phone is often several thousand pixels wide. If your content area is 1,200 pixels wide, resize to about that before uploading. No plugin fixes this as well as not uploading the giant file in the first place.",
      "**Compress and serve modern formats.** WebP or AVIF files are usually much smaller than JPEG or PNG at the same visible quality. LiteSpeed Cache's image optimisation or a plugin such as EWWW Image Optimizer can convert existing images.",
      "**Do not lazy-load the main image.** WordPress lazy-loads images automatically, which is good for images further down the page, but the hero image should load immediately. Recent WordPress versions try to detect it and mark it high priority; check that your theme or optimisation plugin is not overriding that.",
      "**Replace sliders and background videos** in the first screen with a single, well-compressed image. They are among the heaviest things you can put above the fold.",
    ] },
    { type: "p", text: "Our guides to [image optimisation](/blog/image-optimization-web) and [lazy loading](/blog/lazy-loading-images) go deeper." },
    { type: "h2", id: "fix-4-plugins-theme", text: "Fix 4: Audit your plugins, theme and third-party scripts" },
    { type: "p", text: "Plugins and themes are where most WordPress sites pick up their extra weight. The number matters less than what each one loads: a single page builder or slider that adds scripts to every page can cost more than ten small plugins." },
    { type: "ol", items: [
      "**List every active plugin** and write next to it the job it does. Delete anything you no longer need, and anything that duplicates another plugin.",
      "**Find the heavy ones.** The free [Query Monitor](https://wordpress.org/plugins/query-monitor/) plugin shows slow database queries and which plugin caused them. Remove it when you are done.",
      "**Test by switching plugins off on a staging copy,** one at a time, re-testing after each. Never do this on a live store. Our guide to [staging sites](/blog/wordpress-staging-site) explains how.",
      "**Look at your theme.** Multipurpose themes that bundle a page builder, animations and dozens of options are often the heaviest thing on the site. A lightweight block theme can make a large difference on its own.",
      "**Cut third-party scripts.** Chat widgets, video embeds, social feeds, tracking pixels and extra web fonts often outweigh WordPress itself, and they are the usual cause of poor INP. Our guide to [fonts, scripts and embeds slowing your site](/blog/fonts-scripts-and-embeds-slowing-your-site) shows how to find and tame them.",
    ] },
    { type: "p", text: "For a short list of plugins worth keeping, see our [best free WordPress plugins](/blog/must-have-wordpress-plugins)." },
    { type: "h2", id: "fix-5-php", text: "Fix 5: Run a current PHP version" },
    { type: "p", text: "WordPress is written in PHP, and newer PHP versions are both faster and still receiving security fixes. As of December 2026, [WordPress.org recommends](https://wordpress.org/download/) PHP 8.3 or newer. This is where each supported branch stands, according to [php.net](https://www.php.net/supported-versions.php):" },
    {
      type: "table",
      head: ["PHP version", "Status in December 2026", "Security fixes until"],
      rows: [
        ["8.1 and older", "End of life: no more security fixes", "Ended"],
        ["8.2", "Security fixes only", "December 31, 2026"],
        ["8.3", "Security fixes only", "December 31, 2027"],
        ["8.4", "Active support", "December 31, 2028"],
        ["8.5", "Active support", "December 31, 2029"],
        ["8.6", "Active support", "December 31, 2030"],
      ],
    },
    { type: "p", text: "Check your version in WordPress under Tools > Site Health > Info > Server. You can usually change it in your hosting control panel's PHP version tool. Take a backup first, switch, then click through your key pages and forms; old plugins are the usual source of trouble, and an error after switching is a sign that plugin needs replacing. If you are still on 8.2, read our guide to [PHP 8.2 end of life](/blog/php-8-2-end-of-life-update-php-version)." },
    { type: "h2", id: "fix-6-database", text: "Fix 6: Clean up the database" },
    { type: "p", text: "Over time the WordPress database collects post revisions, expired temporary data (transients), spam comments and leftovers from plugins you deleted long ago. On a small site this rarely matters much; on an older or busy site, particularly one with a store, it can slow uncached pages and the dashboard." },
    { type: "ul", items: [
      "**Back up first.** Database cleanup deletes things permanently.",
      "**Use your caching plugin's cleaner** (LiteSpeed Cache has one) or a dedicated tool, rather than editing tables by hand.",
      "**Limit post revisions** so they do not pile up again, by adding a line to `wp-config.php` above the line that says \"That's all, stop editing!\":",
    ] },
    { type: "code", lang: "php", code: "define( 'WP_POST_REVISIONS', 10 );" },
    { type: "p", text: "Plugins that leave large amounts of \"autoloaded\" options behind are a common hidden cause of a slow site, because that data loads on every page. Our [database optimisation guide](/blog/database-optimization) explains how to spot it." },
    { type: "h2", id: "fix-7-cdn", text: "Fix 7: Add a CDN if your visitors are far away" },
    { type: "p", text: "A content delivery network keeps copies of your images, stylesheets and scripts, and sometimes whole pages, on servers around the world, so they travel a shorter distance to each visitor. It helps most when your visitors are spread across countries or far from your server. If nearly all your customers are in one region near your hosting, a CDN will help less than fixes 1 to 6. Our [CDN setup guide](/blog/cdn-setup-guide) covers when and how." },
    { type: "h2", id: "fix-inp-cls", text: "If INP or CLS is the problem" },
    { type: "h3", text: "Poor INP: the page reacts slowly to taps" },
    { type: "p", text: "INP is almost always about JavaScript. Remove scripts you do not need, delay chat widgets and similar tools until someone interacts with the page, and be wary of page builders and sliders that run a lot of code on every page. Optimisation plugins can delay or defer JavaScript, but test carefully: delaying the wrong script can break menus and forms." },
    { type: "h3", text: "Poor CLS: the layout jumps while loading" },
    { type: "p", text: "Make sure images and video embeds have width and height set (WordPress adds these to images inserted through the editor), reserve space for ads, banners and cookie notices, and avoid fonts that swap in late with very different sizes. Our [mobile speed guide](/blog/mobile-speed-optimization) has more on this." },
    { type: "h2", id: "retest", text: "Re-test, and keep it fast" },
    { type: "p", text: "After each fix, run PageSpeed Insights again on the same pages and compare with your baseline. Lab results vary from run to run, so run each test two or three times. Field data takes up to 28 days to reflect your changes, so do not panic if it lags." },
    { type: "p", text: "Then keep it fast: resize images before uploading, think twice before every new plugin, keep PHP and plugins updated, and re-test after big changes. Our [WordPress maintenance routine](/blog/wordpress-maintenance-routine) builds this into a monthly habit, and the [official WordPress optimisation handbook](https://developer.wordpress.org/advanced-administration/performance/optimization/) goes deeper for developers." },
    { type: "h2", id: "common-mistakes", text: "Common mistakes" },
    { type: "ul", items: [
      "**Fixing without measuring.** You cannot tell whether a change helped, or made things worse.",
      "**Chasing a score of 100.** Aim for good Core Web Vitals for real visitors; the lab score is a diagnostic tool.",
      "**Stacking optimisation plugins.** Two caching or minification plugins fight each other.",
      "**Testing while logged in.** Administrators usually bypass the cache, so the site looks slower than it is for visitors.",
      "**Lazy-loading the hero image.** It delays exactly the element LCP measures.",
      "**Switching plugins off on a live store** to find the slow one. Use a staging copy.",
      "**Ignoring hosting.** No plugin can make an overloaded server respond quickly to uncached requests.",
    ] },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "Why is my WordPress site so slow?" },
    { type: "p", text: "The most common causes are no page caching, large unoptimised images, heavy plugins or themes, too many third-party scripts, an old PHP version and hosting that cannot keep up. Run PageSpeed Insights first: a slow server response time points to the server side, while a slow LCP with a fast server points to images and front-end code." },
    { type: "h3", text: "How do I check my WordPress site speed?" },
    { type: "p", text: "Use Google's PageSpeed Insights on your homepage and your most important pages, on mobile first. Note the server response time (TTFB), Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift, and re-test after each change you make." },
    { type: "h3", text: "What is a good load time for a WordPress site?" },
    { type: "p", text: "Google's Core Web Vitals call a page good when its Largest Contentful Paint is 2.5 seconds or less, Interaction to Next Paint is 200 milliseconds or less and Cumulative Layout Shift is 0.1 or less, measured at the 75th percentile of real visits. A server response time of 0.8 seconds or less is a good rough target." },
    { type: "h3", text: "Do plugins slow down WordPress?" },
    { type: "p", text: "Some do, a lot; most do very little. The ones that hurt are those that load scripts and styles on every page or run heavy database queries, such as page builders, sliders and some social or statistics plugins. Audit them one at a time on a staging copy to find out which ones matter." },
    { type: "h3", text: "Will better hosting make WordPress faster?" },
    { type: "p", text: "If your server response time is slow even with caching on, yes. Fast storage, enough memory, a current PHP version and server-level caching all reduce TTFB. If TTFB is already good and the page is still slow, the cause is on the page itself, such as images or scripts, and new hosting will not fix that." },
    { type: "h3", text: "Which PHP version should WordPress use?" },
    { type: "p", text: "As of December 2026, WordPress.org recommends PHP 8.3 or newer. PHP 8.2 stops receiving security fixes on December 31, 2026, and 8.1 and older are already end of life. Back up before switching and test your key pages afterwards." },
    { type: "h2", id: "next-steps", text: "Start with a fast foundation" },
    { type: "p", text: "Most of this guide is easier when the server does the heavy lifting. Serverlys [WordPress hosting](/wordpress-hosting) runs on LiteSpeed with NVMe storage and caching tuned for WordPress, and we [move your existing site for free](/migrations) to a staging address first, so you can compare speeds before your domain switches over. Prefer to let someone else handle updates and speed tuning every month? See [site management](/site-management)." },
  ],
};
