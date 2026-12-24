/**
 * One article published 2026-12-10 (Performance).
 *
 *   · render-blocking-resources
 *                         "eliminate render-blocking resources", "render
 *                         blocking css wordpress", "defer javascript",
 *                         "defer vs async", "remove render blocking resources
 *                         wordpress". What the PageSpeed Insights / Lighthouse
 *                         warning means (CSS and synchronous scripts in the
 *                         <head> must be downloaded and processed before the
 *                         first paint, delaying FCP and LCP) and how to fix it:
 *                         defer/async (table), moving non-critical scripts,
 *                         critical CSS + loading the rest later, removing
 *                         unused CSS/JS, font loading, media="print", the
 *                         WordPress route through a caching/optimization
 *                         plugin one option at a time, and how to verify. The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Deep dives already exist and
 *                         are linked, not repeated: google-pagespeed-score
 *                         (reading the report), core-web-vitals-for-small-
 *                         sites (LCP thresholds), fonts-scripts-and-embeds-
 *                         slowing-your-site (third-party embeds and fonts in
 *                         general), speed-up-wordpress, website-caching-guide,
 *                         why-is-my-website-slow.
 *
 * The newer Lighthouse insight name is deliberately NOT asserted: the article
 * says the wording can vary between versions. LiteSpeed Cache options are
 * named generically ("options such as..."), since menu labels vary by version.
 * The LCP 2.5 s threshold matches core-web-vitals-for-small-sites.
 * Serverlys facts: "FREE LiteSpeed Caching", "LiteSpeed Website Cache",
 * "FREE cPanel", "FREE Daily Backups", "FREE Website Migration" = INCLUDES in
 * src/data/pricing.ts; WordPress hosting "Tuned for WordPress, with LiteSpeed
 * caching and automatic core updates." = src/data/products.ts (wordpress
 * summary) and src/data/pricing.ts (blurb). Routes /hosting,
 * /wordpress-hosting, /daily-backups, /migrations, /website-design, /support
 * exist under src/app/(en). No invented stats, no competitor, no price, no
 * plan limits.
 */
import type { Article } from "./types";

export const batch20261210Performance: readonly Article[] = [
  {
    slug: "render-blocking-resources",
    title: "Eliminate render-blocking resources: what the PageSpeed warning means and how to fix it",
    seoTitle: "Eliminate render-blocking resources: how to fix it",
    description:
      "PageSpeed says to eliminate render-blocking resources? Here is what that means, how defer, async and critical CSS fix it, and how to do it safely on WordPress.",
    category: "Performance",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "You run your site through PageSpeed Insights and near the top of the list sits a line that sounds like it was written for engineers: **Eliminate render-blocking resources**. Underneath is a list of files with names like `style.min.css`, `jquery.min.js` and a font address you never added on purpose.",
      },
      {
        type: "p",
        text: "The warning is about the order your page loads in, not about your files being broken. This guide explains in plain English why those files make visitors stare at a blank screen, which fixes are safe to try first, how to handle it on WordPress without breaking your menus or forms, and how to check the change actually helped.",
      },
      { type: "h2", id: "what-are-render-blocking-resources", text: "What are render-blocking resources?" },
      {
        type: "p",
        text: "Render-blocking resources are stylesheets and scripts that the browser has to download and process before it can show anything on screen. Until they are done, the visitor sees a blank white page, even if the text and images are ready to go.",
      },
      {
        type: "p",
        text: "It works like this. The browser reads your page's HTML from the top. In the `<head>` it finds links to CSS files and, often, script tags. For CSS, it waits: it will not draw the page until it knows how everything should look, otherwise visitors would see a flash of unstyled text that then jumps into place. For an ordinary `<script>` tag, it stops reading the HTML altogether, downloads the script, runs it, and only then carries on. Every one of those files is a round trip to a server, and on a phone over mobile data each round trip adds up.",
      },
      {
        type: "p",
        text: "The result shows up in two measurements. **First Contentful Paint** (FCP) is when anything at all first appears. **Largest Contentful Paint** (LCP) is when the main content, usually the big headline or hero image, appears; Google counts 2.5 seconds or less as good. Render-blocking files push both later. Our [Core Web Vitals guide](/blog/core-web-vitals-for-small-sites) explains the measurements, and our guide to the [PageSpeed score](/blog/google-pagespeed-score) explains how the report is put together.",
      },
      {
        type: "callout",
        title: "Where to find it in the report",
        text: "In PageSpeed Insights the warning has traditionally appeared under **Opportunities**, with an estimate of how much time you could save. Lighthouse has been reorganising its audits, so the wording and the section can vary between versions, but the advice and the file list are the same idea.",
      },
      { type: "h2", id: "find-the-files", text: "Step 1: see which files are blocking" },
      {
        type: "p",
        text: "Open the warning in PageSpeed Insights and read the list. Each line is a URL with its size and the time it cost. Sort them into three rough groups, because each gets a different fix:",
      },
      {
        type: "ul",
        items: [
          "**Your theme's main stylesheet.** The page genuinely needs this to look right. The fix is to load the essential part faster, not to remove it.",
          "**Scripts** (anything ending in `.js`). Most of these do not need to run before the page appears, so they can usually be deferred.",
          "**Things you did not know you had**: a slider plugin's CSS on pages without a slider, a form plugin's scripts on every page, fonts from an external font service, an old analytics tag. These are often the easiest wins, because the best fix is to stop loading them where they are not used.",
        ],
      },
      { type: "h2", id: "defer-and-async", text: "Step 2: use defer or async on scripts" },
      {
        type: "p",
        text: "The single most effective fix is telling the browser that a script does not need to stop everything. Two attributes do that, and they behave differently:",
      },
      {
        type: "code",
        lang: "html",
        code: "<!-- Blocks: the browser stops reading the page to fetch and run it -->\n<script src=\"/js/menu.js\"></script>\n\n<!-- Downloads in the background, runs after the page is read, in order -->\n<script src=\"/js/menu.js\" defer></script>\n\n<!-- Downloads in the background, runs as soon as it arrives, any order -->\n<script src=\"https://analytics.example.com/tag.js\" async></script>",
      },
      {
        type: "table",
        head: ["", "Normal script", "defer", "async"],
        rows: [
          ["Stops the HTML from being read", "Yes", "No", "No (only briefly, while it runs)"],
          ["When it runs", "Immediately, where it sits", "After the HTML is fully read", "As soon as it finishes downloading"],
          ["Runs in the order written", "Yes", "Yes", "No"],
          ["Good for", "Rarely needed in the head", "Your own site scripts: menus, sliders, forms", "Independent scripts: analytics, some ad or tracking tags"],
        ],
      },
      {
        type: "p",
        text: "If you are unsure, **defer** is the safer choice, because scripts still run in the order you wrote them. That matters when one script depends on another, the classic case being a plugin script that needs jQuery to be loaded first. With `async`, the plugin script might run before jQuery has arrived and fail.",
      },
      { type: "h2", id: "critical-css", text: "Step 3: inline critical CSS and load the rest later" },
      {
        type: "p",
        text: "CSS cannot simply be deferred like a script, because the page needs styles to look right. The usual technique is to split it in two:",
      },
      {
        type: "ol",
        items: [
          "**Critical CSS**: the small set of styles needed for what appears on the first screen (header, menu, headline, hero). This is placed directly inside a `<style>` tag in the `<head>`, so no extra download is needed before the first paint.",
          "**Everything else**: the full stylesheet is loaded without blocking, and applied once it arrives, while the visitor is already looking at the top of the page.",
        ],
      },
      {
        type: "p",
        text: "Critical CSS is fiddly to write by hand and must be redone when the design changes, so most people let a tool or plugin generate it. If it is wrong, the symptom is easy to spot: the page appears briefly unstyled or with the wrong layout, then snaps into shape.",
      },
      {
        type: "p",
        text: "One small fix needs no tool at all. A stylesheet that only applies when the page is printed should say so with the `media` attribute, and the browser will then not wait for it before showing the page:",
      },
      {
        type: "code",
        lang: "html",
        code: "<link rel=\"stylesheet\" href=\"/css/print.css\" media=\"print\">",
      },
      { type: "h2", id: "remove-unused-css-and-js", text: "Step 4: remove CSS and JavaScript you do not use" },
      {
        type: "p",
        text: "The fastest file is the one that is never loaded. On many small business sites, especially on WordPress, a large share of the blocking files comes from plugins that load their styles and scripts on **every** page, even though they are only used on one. A contact form plugin on every blog post, a booking widget on the privacy policy, a gallery script on a page with no gallery.",
      },
      {
        type: "ul",
        items: [
          "**Deactivate plugins you no longer use.** Each one removed is code that no longer loads.",
          "**Check what a plugin loads.** Some plugins have a setting to load their files only on pages that use them.",
          "**Use an asset manager if needed.** Some optimization plugins let you switch off specific CSS or JS files page by page. Use them carefully and test each page you change.",
          "**Remove old tags.** Tracking codes and chat widgets from services you stopped using are surprisingly common. Our guide to [fonts, scripts and embeds](/blog/fonts-scripts-and-embeds-slowing-your-site) covers third-party extras in more depth.",
        ],
      },
      { type: "h2", id: "fonts", text: "Step 5: load web fonts without blocking" },
      {
        type: "p",
        text: "Custom fonts often show up in the warning, because the stylesheet that defines them is fetched from another domain before the page is drawn. Three changes help:",
      },
      {
        type: "ul",
        items: [
          "**Use `font-display: swap`.** It tells the browser to show the text straight away in a fallback font, then swap in your custom font when it arrives, instead of hiding the text. Most font services let you add `display=swap` to the font address.",
          "**Preconnect to the font host.** If your fonts come from an external service, a `preconnect` hint lets the browser open the connection early.",
          "**Self-host the fonts.** Serving the font files from your own domain removes the trip to another server, and lets you load only the weights you actually use. Many themes and plugins offer a \"load fonts locally\" option.",
        ],
      },
      {
        type: "code",
        lang: "html",
        code: "<link rel=\"preconnect\" href=\"https://fonts.example.com\" crossorigin>\n\n<style>\n  @font-face {\n    font-family: \"Brand Sans\";\n    src: url(\"/fonts/brand-sans.woff2\") format(\"woff2\");\n    font-display: swap;\n  }\n</style>",
      },
      { type: "h2", id: "wordpress", text: "How to fix render-blocking resources in WordPress" },
      {
        type: "p",
        text: "On WordPress you rarely edit the `<head>` by hand. Instead, a caching or optimization plugin rewrites the page for you. If your host runs LiteSpeed, the free LiteSpeed Cache plugin has these settings in its page optimization section. Menu names vary between plugin versions, but you will typically find options such as:",
      },
      {
        type: "ul",
        items: [
          "**CSS and JS minify**: removes spaces and comments so files are smaller.",
          "**CSS and JS combine**: merges several files into fewer. Useful on some sites, harmful on others; test it.",
          "**Load JS deferred or delayed**: adds `defer`, or waits until the visitor interacts before running scripts.",
          "**Generate critical CSS and load CSS asynchronously**: the critical CSS technique described above, done automatically.",
          "**Font display optimization** and **load Google Fonts asynchronously or remove them**: the font fixes, done for you.",
          "**Exclude lists**: a place to name scripts or styles that must not be deferred or combined.",
        ],
      },
      {
        type: "callout",
        title: "Change one setting at a time",
        text: "These options rewrite how your site loads, and they can break things. Deferring jQuery is the most common culprit: menus stop opening, sliders stop sliding, forms stop submitting. Combining files can change the order styles apply in. Turn on **one** option, purge the cache, then check your home page, a product or service page, the contact form and the mobile menu. If something breaks, turn that option off or add the offending file to its exclude list before moving on.",
      },
      {
        type: "p",
        text: "Avoid running two optimization plugins that both minify, combine or defer files. They work against each other and make problems very hard to trace. Our [WordPress speed guide](/blog/speed-up-wordpress) and [website caching guide](/blog/website-caching-guide) cover the rest of the setup.",
      },
      { type: "h2", id: "how-to-check", text: "How to check the fix worked" },
      {
        type: "ol",
        items: [
          "**Purge every cache first**: your caching plugin, any server cache and, if you use one, a CDN. Otherwise you are testing the old page.",
          "**Rerun PageSpeed Insights** on the same page, on mobile. Check whether the render-blocking warning has gone or its estimated saving has shrunk, and compare First Contentful Paint and Largest Contentful Paint with before. Lab scores move a little between runs, so run it two or three times before drawing conclusions.",
          "**Read the Diagnostics list.** Related items such as unused CSS, unused JavaScript and font display often change at the same time and point to what is left.",
          "**Use the Coverage panel in Chrome DevTools.** Press F12, open the command menu (Ctrl+Shift+P, or Cmd+Shift+P on a Mac), type \"Coverage\" and reload the page. It lists every CSS and JS file with how much of it was actually used on that page. Large files that are mostly unused are your next candidates.",
          "**Click through the site like a customer.** Open the menu on a phone, submit the contact form, add something to the cart. A faster page that cannot take an order is not a win.",
        ],
      },
      {
        type: "p",
        text: "If the warning is gone and the page still feels slow, the bottleneck is elsewhere, often slow server response or heavy images. Our guide to [why a website is slow](/blog/why-is-my-website-slow) helps you find it.",
      },
      { type: "h2", id: "serverlys", text: "Render-blocking fixes on Serverlys hosting" },
      {
        type: "p",
        text: "Serverlys [hosting](/hosting) includes free LiteSpeed caching and the LiteSpeed Website Cache, so the LiteSpeed Cache plugin and its CSS, JavaScript and font options are available for your WordPress site. Our [WordPress hosting](/wordpress-hosting) is tuned for WordPress, with LiteSpeed caching and automatic core updates. Every plan includes cPanel and [daily backups](/daily-backups), which matters here: if an optimization setting breaks a page, you can roll back.",
      },
      {
        type: "p",
        text: "If your site is somewhere else today, [free migrations](/migrations) are included. If a heavy theme or page builder is the real problem, our [website design](/website-design) team can rebuild the page to load lean from the start, and [support](/support) can help if you are not sure which setting caused a problem.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can I remove every render-blocking resource?" },
      {
        type: "p",
        text: "Usually not, and you do not need to. Your main styles have to load before the page looks right. The goal is to make what blocks as small as possible (critical CSS) and to stop scripts and unused files from blocking at all. A short warning with a small estimated saving is nothing to worry about.",
      },
      { type: "h3", text: "What is the difference between defer and async?" },
      {
        type: "p",
        text: "Both let a script download without stopping the page. `defer` runs scripts after the HTML has been read, in the order they appear, so it is safe for scripts that depend on each other. `async` runs each script as soon as it arrives, in any order, so it suits independent scripts such as analytics.",
      },
      { type: "h3", text: "Should I defer jQuery in WordPress?" },
      {
        type: "p",
        text: "Only if you test carefully. Many themes and plugins run small inline scripts that expect jQuery to be ready immediately, and deferring it breaks them. If menus, sliders or forms stop working after you turn on deferred JavaScript, add jQuery to the plugin's exclude list. If you would rather not test it yourself, our [developers](/website-development) make changes like this on a staged copy of your site first.",
      },
      { type: "h3", text: "Will fixing this improve my Google rankings?" },
      {
        type: "p",
        text: "It can help indirectly. Page experience, including Core Web Vitals such as Largest Contentful Paint, is one of many signals Google uses, and good content matters far more. The more direct benefit is that visitors see your page sooner and are less likely to leave before it appears.",
      },
    ],
  },
];
