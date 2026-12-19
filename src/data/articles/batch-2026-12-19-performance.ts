/**
 * One article published 2026-12-19 (Performance).
 *
 *   · reduce-unused-javascript
 *                         "reduce unused javascript", "reduce unused
 *                         javascript wordpress", "remove unused javascript",
 *                         "how to fix reduce unused javascript" (estimated
 *                         targets, volumes not verified). Explains what the
 *                         Lighthouse / PageSpeed Insights warning means, how
 *                         to read its table, how to find the culprits with the
 *                         DevTools Coverage panel, and practical fixes for
 *                         small-business and WordPress sites: remove plugins
 *                         and embeds, load scripts only where needed, defer,
 *                         delay third-party chat/analytics/pixels, replace
 *                         heavy sliders, page-builder settings. Honest that
 *                         the audit is lab data and does not score directly;
 *                         field Core Web Vitals are the real verdict.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences (reel method).
 *                         Linked, not repeated: render-blocking-resources
 *                         (defer/async + critical CSS in depth),
 *                         fonts-scripts-and-embeds-slowing-your-site (the
 *                         third-party script inventory), google-pagespeed-score
 *                         (the score and how to raise it), core-web-vitals-guide
 *                         (each metric), why-is-my-website-slow (diagnosis),
 *                         speed-up-wordpress (full WordPress speed plan),
 *                         good-website-load-time (targets).
 *
 * External facts (checked 2026-12-19):
 *   - Audit title "Reduce unused JavaScript", description "Reduce unused
 *     JavaScript and defer loading scripts until they are required to decrease
 *     bytes consumed by network activity", UNUSED_BYTES_IGNORE_THRESHOLD =
 *     20 * 1024, table columns URL / Transfer Size / Est Savings:
 *     github.com/GoogleChrome/lighthouse core/audits/byte-efficiency/unused-javascript.js
 *     and core/lib/i18n/i18n.js (main, latest release v13.9.1). Listed in the
 *     "diagnostics" group with weight 0: core/config/default-config.js.
 *   - "Lighthouse flags every JavaScript file with more than 20 kibibytes of
 *     unused code"; Coverage tab + bundler code splitting; WordPress: reduce
 *     plugins that load unused JavaScript:
 *     developer.chrome.com/docs/lighthouse/performance/unused-javascript
 *   - "only metrics contribute to your Lighthouse Performance score, not the
 *     results of Opportunities or Diagnostics"; score varies run to run:
 *     developer.chrome.com/docs/lighthouse/performance/performance-scoring
 *   - Coverage panel: Command Menu > "Show Coverage", or More options > More
 *     tools > Coverage; Reload button; columns URL, Type, Total Bytes, Unused
 *     Bytes, Usage Visualization; unused lines marked in Sources:
 *     developer.chrome.com/docs/devtools/coverage
 *   - defer runs after parsing, before DOMContentLoaded, in document order;
 *     async runs as soon as available, no order guarantee:
 *     developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script
 *   - WordPress 6.3 added the `strategy` => 'defer'|'async' argument to
 *     wp_register_script / wp_enqueue_script:
 *     make.wordpress.org/core/2023/07/14/registering-scripts-with-async-and-defer-attributes-in-wordpress-6-3/
 *   - Long task = over 50 ms; the browser blocks interactions while a task
 *     runs: web.dev/articles/optimize-long-tasks
 *   - LiteSpeed Cache "Load JS Deferred" OFF / Deferred / Delayed ("runs the JS
 *     only after detecting user activity"), JS Deferred/Delayed Excludes in
 *     Tuning: docs.litespeedtech.com/lscache/lscwp/pageopt/
 *   - LCP / INP / CLS thresholds at the 75th percentile: web.dev/articles/vitals
 *     (same as batch-2026-12-14-performance.ts).
 *
 * Serverlys facts and where they come from:
 *   - "FREE LiteSpeed Caching", "LiteSpeed Website Cache", "FREE Daily
 *     Backups", "FREE Website Migration": src/data/pricing.ts (INCLUDES).
 *     cPanel + LiteSpeed wording matches render-blocking-resources
 *     (batch-2026-12-10-performance.ts). Routes /hosting, /wordpress-hosting,
 *     /daily-backups, /migrations, /website-design, /support exist in src/app/(en).
 * No price quoted, so no plan screenshot. No competitor disparaged, no
 * invented stats. Example business and domain are fictional.
 */
import type { Article } from "./types";

export const batch20261219Performance: readonly Article[] = [
  {
    slug: "reduce-unused-javascript",
    title: "Reduce unused JavaScript: how to fix the PageSpeed warning",
    seoTitle: "Reduce unused JavaScript: fix the PageSpeed warning",
    description:
      "What the \"Reduce unused JavaScript\" PageSpeed warning means, how to find the scripts behind it, and simple fixes for small business and WordPress sites.",
    category: "Performance",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "You run your site through PageSpeed Insights, and somewhere under the score sits a line that reads **Reduce unused JavaScript**, with an estimated saving in KiB and a list of files you have never heard of. Half of them are not even on your domain. It is one of the most common warnings on small-business sites, and one of the most confusing.",
      },
      {
        type: "p",
        text: "This guide explains what the warning actually measures, how to find out which plugin, embed or tracking code is behind each file, and which fixes are worth your time. It also tells you when to stop, because this warning is a hint, not a grade.",
      },
      {
        type: "h2",
        id: "what-does-reduce-unused-javascript-mean",
        text: "What does \"Reduce unused JavaScript\" mean?",
      },
      {
        type: "p",
        text: "It means your page downloads JavaScript files that are mostly not run while the page loads. Lighthouse, the test behind PageSpeed Insights, flags every script with **more than 20 KiB of code that went unused** during its test, and suggests removing that code or loading it only when it is needed.",
      },
      {
        type: "p",
        text: "Google's own description of the audit is short: reduce unused JavaScript and defer loading scripts until they are required, to cut the bytes the page downloads. Unused code still has to travel over the visitor's connection, and on a phone with a weak signal those bytes compete with the things that matter, like your main image and your text. The full explanation is in Google's [unused JavaScript documentation](https://developer.chrome.com/docs/lighthouse/performance/unused-javascript).",
      },
      {
        type: "callout",
        title: "The short version",
        text: "The warning lists scripts with over 20 KiB of code your page did not use during the test. Most of them on a small site come from plugins, page builders, sliders, chat widgets, video embeds and tracking pixels. Remove what you do not need, load the rest only on the pages that use it, and delay third-party extras until the visitor interacts. Then judge the result by your real-visitor Core Web Vitals, not by whether the warning disappears.",
      },
      {
        type: "h2",
        id: "how-to-read-the-audit",
        text: "How to read the audit table",
      },
      {
        type: "p",
        text: "Expand the warning in PageSpeed Insights (or in the Lighthouse panel in Chrome DevTools) and you get a table with three columns:",
      },
      {
        type: "table",
        head: ["Column", "What it tells you"],
        rows: [
          ["URL", "The script file. Files on other domains are third-party code: analytics, ads, chat, video, maps, fonts. Files under /wp-content/plugins/ name the WordPress plugin that added them."],
          ["Transfer Size", "How many bytes that file cost to download, after compression."],
          ["Est Savings", "Lighthouse's estimate of how much of that file went unused during the test."],
        ],
      },
      {
        type: "p",
        text: "Two things trip people up. First, \"unused\" means **unused during this one page load**. The code behind your contact form, your menu's open animation or your checkout may simply not have run yet, because the test does not click anything. Second, the savings are an estimate of bytes, not seconds. A file with a big saving that loads late and out of the way may cost your visitors almost nothing.",
      },
      {
        type: "h3",
        text: "Does this warning lower my PageSpeed score?",
      },
      {
        type: "p",
        text: "Not directly. Google states that, in general, [only metrics contribute to the Lighthouse Performance score](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring), not the results of opportunities or diagnostics. Unused JavaScript affects the score only through the metrics it slows down, such as Largest Contentful Paint and Total Blocking Time. That is why removing a script sometimes moves the score a lot and sometimes not at all. Our guide to the [Google PageSpeed score](/blog/google-pagespeed-score) explains how the score itself is built.",
      },
      {
        type: "h2",
        id: "find-the-culprits",
        text: "How to find the scripts behind the warning",
      },
      {
        type: "p",
        text: "The audit gives you file names. The next step is to turn each file name into a decision: keep, move, delay or remove. Chrome's Coverage panel shows exactly how much of each file a page uses, and it takes about two minutes.",
      },
      {
        type: "ol",
        items: [
          "Open the page in Chrome, right-click anywhere and choose **Inspect** to open DevTools.",
          "Open the Command Menu (`Cmd+Shift+P` on a Mac, `Ctrl+Shift+P` on Windows), type **coverage** and choose **Show Coverage**. You can also find it under More options > More tools > Coverage.",
          "Click the **Reload** button in the Coverage panel. Chrome reloads the page and records which code runs.",
          "Click around like a visitor would: open the menu, scroll, open a form. Coverage keeps recording, so code that runs on interaction moves from unused to used.",
          "Sort by **Unused Bytes**. The bar on the right shows used code in green and unused code in gray. Click a file to open it in the Sources panel with the unused lines marked.",
        ],
      },
      {
        type: "p",
        text: "Google's [Coverage panel documentation](https://developer.chrome.com/docs/devtools/coverage) shows each step with screenshots. Now sort what you found into four groups:",
      },
      {
        type: "table",
        head: ["What the file is", "How to recognise it", "Usual fix"],
        rows: [
          ["A plugin you no longer need", "/wp-content/plugins/<name>/ and you cannot say what it does", "Deactivate and delete it"],
          ["A plugin you need, but not on this page", "A form, slider, booking or gallery script on a page without one", "Load it only where it is used"],
          ["A third-party extra", "Chat, analytics, ad pixels, video players, maps on another domain", "Delay it, or swap it for a lighter version"],
          ["Your theme or page builder", "/wp-content/themes/ or the builder's own folder", "Turn on the builder's performance settings or simplify the page"],
        ],
      },
      {
        type: "p",
        text: "For a full inventory of the third-party code that tends to pile up on a business site, including who added it and why, see [fonts, scripts and embeds slowing your site](/blog/fonts-scripts-and-embeds-slowing-your-site).",
      },
      {
        type: "h2",
        id: "remove-what-you-do-not-need",
        text: "Fix 1: remove plugins and embeds you do not need",
      },
      {
        type: "p",
        text: "The cheapest byte is the one you never send. Google's own WordPress advice for this audit is to reduce the number of plugins that load unused JavaScript. On most small sites a short list of leftovers does the damage:",
      },
      {
        type: "ul",
        items: [
          "**Old features.** A popup from last year's sale, a countdown timer, a social feed nobody updates, a second contact form plugin that replaced the first.",
          "**Duplicate tracking.** The same analytics tag added once by a plugin and again by hand, or pixels for ad accounts you no longer use.",
          "**Embeds that could be links.** A full map embed on every page footer, or a social post embed, where a simple link or a static image would do the job.",
          "**Share buttons and icon packs** that load a script library to draw a handful of icons.",
        ],
      },
      {
        type: "p",
        text: "Take a backup first, then deactivate one plugin at a time and check the pages that might use it. If nothing breaks after a few days, delete it. Deactivated plugins load no code, but deleting them also removes a security risk.",
      },
      {
        type: "h2",
        id: "load-scripts-only-where-needed",
        text: "Fix 2: load scripts only on the pages that need them",
      },
      {
        type: "p",
        text: "Many WordPress plugins load their JavaScript on every page, even if their feature appears on one. A booking widget used on the Book page, a form used on the Contact page, a gallery used on Projects: each of them often ships its code to the homepage, every blog post and every service page too.",
      },
      {
        type: "ul",
        items: [
          "**Check the plugin's own settings first.** Some form, slider and booking plugins have an option to load their assets only on pages where the feature is used.",
          "**Use an asset manager plugin.** These let you switch off a specific plugin's CSS and JavaScript page by page. Test carefully: turning off a script a page actually needs breaks that feature.",
          "**If you or a developer write the theme code,** enqueue scripts conditionally (for example, only when `is_page( 'contact' )` is true) instead of on every request.",
        ],
      },
      {
        type: "p",
        text: "This fix often helps more than anything else on a small site, because one change removes a script from dozens of pages at once.",
      },
      {
        type: "h2",
        id: "defer-scripts",
        text: "Fix 3: defer the scripts you keep",
      },
      {
        type: "p",
        text: "Deferring does not remove unused code, but it stops a script from getting in the way while the page first draws. A script with the `defer` attribute downloads in the background and runs after the HTML has been parsed, in the order the scripts appear. `async` runs a script as soon as it arrives, with no order guarantee, which suits independent scripts like analytics. The details are in [MDN's script element reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script).",
      },
      {
        type: "p",
        text: "Since WordPress 6.3, themes and plugins can ask for this when they register a script:",
      },
      {
        type: "code",
        lang: "php",
        code: "wp_enqueue_script(\n  'booking-widget',\n  get_stylesheet_directory_uri() . '/js/booking.js',\n  array(),\n  '1.0.0',\n  array( 'strategy' => 'defer', 'in_footer' => true )\n);",
      },
      {
        type: "p",
        text: "We cover defer, async and the related CSS fixes step by step in [how to eliminate render-blocking resources](/blog/render-blocking-resources), so we will not repeat them here.",
      },
      {
        type: "h2",
        id: "delay-third-party-scripts",
        text: "Fix 4: delay chat widgets, analytics and pixels",
      },
      {
        type: "p",
        text: "Third-party scripts are often the biggest files in the list, and you cannot trim them, because the code lives on someone else's server. What you can control is **when** they load. A chat bubble, a heatmap tool or an ad pixel rarely needs to run in the first second.",
      },
      {
        type: "ul",
        items: [
          "**Delay until interaction.** Load the script only after the visitor scrolls, moves the mouse, taps or presses a key. In the LiteSpeed Cache plugin this is **Load JS Deferred** set to **Delayed**, under Page Optimization > JS Settings; LiteSpeed's own documentation recommends testing it before you rely on it.",
          "**Load the chat widget on click.** Show a lightweight button that looks like the chat bubble, and load the real widget only when someone clicks it.",
          "**Use a click-to-load video.** Show a thumbnail image with a play button, and load the video player only when the visitor presses play.",
          "**Keep one tag manager, not five tags.** If several pixels load through a tag manager, set them to fire after the page has loaded rather than immediately.",
        ],
      },
      {
        type: "callout",
        title: "Test anything you delay",
        text: "Delaying a script changes when it runs, and some scripts break if they run late or out of order. After each change, check that menus open, forms submit, the chat opens, and your analytics and ad conversions still record. If something breaks, add that script to the plugin's exclude list (in LiteSpeed Cache, JS Deferred/Delayed Excludes under the Tuning tab) instead of switching the whole feature off.",
      },
      {
        type: "p",
        text: "Delaying a script can make the lab warning shrink or disappear. That is fine, as long as you remember the code still runs once the visitor interacts. If a tracker is heavy, it still costs the visitor something; delaying just moves the cost out of the critical first seconds.",
      },
      {
        type: "h2",
        id: "replace-heavy-sliders",
        text: "Fix 5: replace heavy sliders and effects",
      },
      {
        type: "p",
        text: "Homepage sliders are a classic source of unused JavaScript: a slider library, an animation library and sometimes a lightbox, all to rotate three photos that most visitors never wait for. Animated counters, parallax backgrounds and scroll effects add more.",
      },
      {
        type: "ul",
        items: [
          "Replace the slider with **one strong hero image** and a clear headline. It is usually faster and easier to read.",
          "If you need several images, use a simple grid, or a gallery that loads its script only on the gallery page.",
          "Drop scroll animations on mobile, or replace them with plain CSS transitions that need no library.",
        ],
      },
      {
        type: "h2",
        id: "page-builder-settings",
        text: "Fix 6: check your page builder and theme settings",
      },
      {
        type: "p",
        text: "Page builders and multipurpose themes ship a lot of features, and older versions loaded the code for all of them on every page. Most now have a performance or features screen. Look for options that:",
      },
      {
        type: "ul",
        items: [
          "load a widget's assets only when that widget is on the page,",
          "turn off widgets, modules or icon libraries you never use,",
          "stop loading extras such as animation libraries, Google Fonts or Font Awesome when your design does not need them.",
        ],
      },
      {
        type: "p",
        text: "Update the builder and theme first, since newer versions usually load less by default, and take a backup before changing these switches. If the theme still drags in megabytes of code for a five-page site, that is the moment to consider a lighter theme or a rebuild, not another optimization plugin.",
      },
      {
        type: "h2",
        id: "lab-vs-field",
        text: "Be honest about what the warning is worth",
      },
      {
        type: "p",
        text: "Lighthouse is a lab test: one simulated load on a throttled phone, with no clicks. Google's own scoring documentation notes that results vary between runs. What decides whether your site is fast for people is the **field data** at the top of the PageSpeed Insights report: Largest Contentful Paint (2.5 s or less), Interaction to Next Paint (200 ms or less) and Cumulative Layout Shift (0.1 or less) for real visitors, measured at the 75th percentile. Our [Core Web Vitals guide](/blog/core-web-vitals-guide) explains each one.",
      },
      {
        type: "p",
        text: "Unused JavaScript matters most when it hurts those numbers. Large scripts compete with your main image for bandwidth, which can push LCP back. Scripts that do a lot of work on the browser's main thread create long tasks (any task over 50 ms), and the browser cannot respond to taps while a task is running, which shows up as poor INP. If your field data already passes, a remaining \"Reduce unused JavaScript\" line is a nice-to-have, not an emergency.",
      },
      {
        type: "ul",
        items: [
          "**Do not chase the warning to zero.** Analytics, a payment form or a booking tool you rely on will always contain code a single page load does not use.",
          "**Do not stack optimization plugins.** Two plugins both deferring and combining scripts are a common cause of broken menus and forms.",
          "**Fix the server first if every page is slow.** If Time to First Byte is high across the site, script tuning will not save you; start with [why your website is slow](/blog/why-is-my-website-slow).",
        ],
      },
      {
        type: "h2",
        id: "check-the-fix",
        text: "How to check the fix worked",
      },
      {
        type: "ol",
        items: [
          "Clear your site cache (and CDN cache, if you use one) after every change.",
          "Re-run PageSpeed Insights three times on mobile and compare the middle result, since single runs vary.",
          "Check that the files you targeted have gone from the list, or shrunk.",
          "Click through the page yourself on a phone: menu, forms, chat, video, checkout.",
          "Watch the field data over the following weeks. It covers a trailing 28-day window, so real-visitor improvements take time to show.",
        ],
      },
      {
        type: "p",
        text: "If you want a full WordPress speed plan rather than this one warning, work through [how to speed up WordPress](/blog/speed-up-wordpress), and use [what is a good website load time](/blog/good-website-load-time) to set realistic targets.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can I remove all unused JavaScript?" },
      {
        type: "p",
        text: "Rarely, and you do not need to. Almost every useful script contains code for situations a single page load never hits, such as error handling or features that run on click. Aim to remove what you do not use at all, load the rest where it is needed, and accept a small remainder.",
      },
      { type: "h3", text: "Why does Google's own code show up in the list?" },
      {
        type: "p",
        text: "Analytics, tag managers, maps, video players and ad tags are large scripts written for every possible site, so any one page uses only part of them. That is normal. Load them after the page, delay them until interaction, or use a click-to-load version for maps and video.",
      },
      { type: "h3", text: "Will a caching plugin fix \"Reduce unused JavaScript\"?" },
      {
        type: "p",
        text: "Caching makes your server answer faster, which helps every metric, but it does not remove code from the page. Some caching plugins, including LiteSpeed Cache, also have JavaScript options such as defer and delay, which can shrink the warning. Removing scripts and loading them only where needed still does the most.",
      },
      { type: "h3", text: "Should I minify or combine JavaScript files?" },
      {
        type: "p",
        text: "Minifying shrinks files a little and is usually safe. Combining files makes less difference than it used to on modern connections and can break things, so treat it as optional. Neither one removes unused code: a minified file full of unused code is still flagged.",
      },
      { type: "h3", text: "Is this warning different on mobile and desktop?" },
      {
        type: "p",
        text: "The list of files is usually similar, but the mobile test simulates a slower phone and connection, so the same scripts hurt the mobile metrics more. Fix with mobile in mind first.",
      },
      {
        type: "h2",
        id: "next-steps",
        text: "Next steps",
      },
      {
        type: "p",
        text: "Start with one page: your homepage or the page most visitors land on. Run the Coverage panel, write down the three biggest files, and decide for each one whether to remove, move or delay it. Take a backup before each change, so a broken page is a two-minute rollback.",
      },
      {
        type: "p",
        text: "Serverlys [web hosting](/hosting) runs cPanel on LiteSpeed servers with free LiteSpeed caching and the LiteSpeed Website Cache, so the LiteSpeed Cache plugin's JavaScript options are available for your WordPress site, and our [WordPress hosting](/wordpress-hosting) is set up for WordPress from the start. Every plan includes [daily backups](/daily-backups), and if your site is elsewhere we move it with a [free migration](/migrations). If the theme or builder itself is the problem, our [website design](/website-design) team can rebuild the page to load lean, and [support](/support) is there by email or chat if a setting breaks something.",
      },
    ],
  },
];
