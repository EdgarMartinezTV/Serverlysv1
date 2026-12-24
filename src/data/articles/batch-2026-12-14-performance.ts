/**
 * One article published 2026-12-14 (Performance).
 *
 *   · good-website-load-time
 *                         "what is a good website load time", "how fast
 *                         should a website load", "average page load time"
 *                         (estimated targets, volumes not verified). Answers
 *                         the question with Google's published thresholds,
 *                         explains why "load time" is not one number, lab vs
 *                         field data, how to measure your own site, realistic
 *                         targets by page type and what moves the number.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences (reel method).
 *                         Linked, not repeated: core-web-vitals-guide (each
 *                         metric in depth), core-web-vitals-for-small-sites,
 *                         google-pagespeed-score (the Lighthouse score and how
 *                         to raise it), why-is-my-website-slow (diagnosis +
 *                         fixes), reduce-ttfb (server response in depth),
 *                         website-speed-seo (rankings), mobile-speed-optimization,
 *                         image-optimization-web, website-caching-guide,
 *                         fonts-scripts-and-embeds-slowing-your-site.
 *                         No "average load time" figure is given on purpose:
 *                         no single primary-source number exists, and no
 *                         bounce-rate or conversion statistics are quoted.
 *
 * External facts (checked 2026-12-14):
 *   - LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, judged at the 75th percentile of
 *     page loads, segmented by mobile and desktop: web.dev/articles/vitals.
 *   - Poor boundaries LCP > 4 s, INP > 500 ms, CLS > 0.25 and why the 75th
 *     percentile: web.dev/articles/defining-core-web-vitals-thresholds.
 *   - TTFB ≤ 0.8 s good, > 1.8 s poor, "rough guide", not a Core Web Vital:
     web.dev/articles/ttfb. "Core Web Vitals are used by our ranking systems" + most relevant content even if page experience is sub-par:
 *     developers.google.com/search/docs/appearance/page-experience. FCP ≤ 1.8 s good, > 3 s poor; PSI field data is a
 *     trailing 28-day period; falls back to origin data, then none; Lighthouse
 *     score 90+ good, 50–89 needs improvement, < 50 poor:
 *     developers.google.com/speed/docs/insights/v5/about.
 *   - Lighthouse/PSI mobile default = simulated Slow 4G (150 ms RTT,
 *     ~1.6 Mbps) and 4x CPU slowdown: Lighthouse docs/throttling.md.
 *   - CrUX contributors: opted-in Chrome users on desktop and Android; Chrome
 *     on iOS does not contribute: developer.chrome.com/docs/crux/methodology.
 *
 * Serverlys facts and where they come from:
 *   - "Unlimited NVMe Storage", "FREE LiteSpeed Caching", "LiteSpeed Website
 *     Cache", "FREE Daily Backups", "FREE Website Migration": src/data/pricing.ts
 *     (INCLUDES). LiteSpeed servers + cPanel wording matches
 *     why-is-my-website-slow (batch-2026-12-07-performance.ts).
 * No plan prices, so no plan screenshot. No competitor, no invented stats.
 */
import type { Article } from "./types";

export const batch20261214Performance: readonly Article[] = [
  {
    slug: "good-website-load-time",
    title: "What is a good website load time? The real targets, and how to check yours",
    seoTitle: "What is a good website load time? Targets that matter",
    description:
      "A good website load time means the main content shows within 2.5 seconds for real visitors. Google's targets, how to measure your own site, and what moves it.",
    category: "Performance",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "Ask five people how fast a website should load and you will get five numbers: one second, two, three, \"under a second on fiber\". Most of them are guesses, and most of them measure different things. That makes it hard to know whether your own site is fine or quietly losing visitors.",
      },
      {
        type: "p",
        text: "There is a better answer, because Google publishes one. This guide gives you the targets, explains why \"load time\" is really several numbers, shows you how to measure your own site in a few minutes, and tells you what actually moves the result.",
      },
      {
        type: "h2",
        id: "what-is-a-good-website-load-time",
        text: "What is a good website load time?",
      },
      {
        type: "p",
        text: "A good website load time is one where the main content of the page appears within **2.5 seconds** for at least three out of four real visits, and the page reacts to taps and clicks within **200 milliseconds** without jumping around. Those are Google's published \"good\" thresholds for Largest Contentful Paint (LCP) and Interaction to Next Paint (INP), measured on real visitors at the 75th percentile, separately for mobile and desktop.",
      },
      {
        type: "p",
        text: "Behind that, the server should start answering quickly: Google's [rough guide for Time to First Byte](https://web.dev/articles/ttfb) is **0.8 seconds or less**. If your pages clear those bars on mobile, your site is fast by the standard that matters, whatever a stopwatch says about the very last image finishing.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Aim for LCP of 2.5 seconds or less, INP of 200 ms or less and CLS of 0.1 or less, measured on real visitors (field data), on mobile first. Use a TTFB of 0.8 seconds or less as a server-side target. A PageSpeed Insights score is a lab test that helps you find problems; the field data at the top of the same report is the real verdict. Hosting, images, caching and third-party scripts move the number most.",
      },
      {
        type: "h2",
        id: "load-time-is-not-one-number",
        text: "Why \"load time\" is not one number",
      },
      {
        type: "p",
        text: "Older speed tools report a single \"fully loaded\" time: the moment the browser finished downloading everything, including a chat widget or a tracking script at the bottom of the page. Visitors do not experience that moment. They experience a series of moments: the server answering, something appearing, the main content appearing, and the page responding when they tap.",
      },
      {
        type: "p",
        text: "That is why Google moved to a small set of user-centred metrics. Here are the ones worth knowing, with the thresholds Google publishes in the [PageSpeed Insights documentation](https://developers.google.com/speed/docs/insights/v5/about):",
      },
      {
        type: "table",
        head: ["Metric", "What the visitor feels", "Good", "Needs improvement", "Poor"],
        rows: [
          ["TTFB (Time to First Byte)", "Nothing yet; the server is working", "≤ 0.8 s", "0.8–1.8 s", "> 1.8 s"],
          ["FCP (First Contentful Paint)", "Something appears on screen", "≤ 1.8 s", "1.8–3 s", "> 3 s"],
          ["LCP (Largest Contentful Paint)", "The main content is there", "≤ 2.5 s", "2.5–4 s", "> 4 s"],
          ["INP (Interaction to Next Paint)", "Taps and clicks respond", "≤ 200 ms", "200–500 ms", "> 500 ms"],
          ["CLS (Cumulative Layout Shift)", "Nothing jumps while you read", "≤ 0.1", "0.1–0.25", "> 0.25"],
        ],
      },
      {
        type: "p",
        text: "LCP, INP and CLS are the three **Core Web Vitals**, the ones Google uses in its page experience signals. TTFB and FCP are supporting metrics: they are not Core Web Vitals, but a slow TTFB eats into your LCP budget before the browser can draw anything. If you want each metric explained in depth, with what causes it to fail, our [complete Core Web Vitals guide](/blog/core-web-vitals-guide) covers that, and [Core Web Vitals for small sites](/blog/core-web-vitals-for-small-sites) is the shorter, practical version.",
      },
      {
        type: "h3",
        text: "So what is the \"average\" page load time?",
      },
      {
        type: "p",
        text: "You will see confident averages quoted around the web, often without a source. There is no single meaningful average, because it depends on which metric, which devices, which countries and which kind of site. The useful comparison is not your site against the average; it is your site against the thresholds above. Public datasets such as the Chrome UX Report and the HTTP Archive's yearly Web Almanac do track how many sites pass, if you want the big picture.",
      },
      {
        type: "h2",
        id: "lab-vs-field-data",
        text: "Lab data vs field data: which number counts",
      },
      {
        type: "p",
        text: "Every speed report you look at is one of two kinds, and mixing them up causes most of the confusion about load times.",
      },
      {
        type: "ul",
        items: [
          "**Field data** comes from real visits. Google's Chrome UX Report (CrUX) collects it from Chrome users who have opted in to usage statistics, on desktop and Android; Chrome on iPhone does not contribute. PageSpeed Insights shows it as a trailing **28-day** summary at the 75th percentile. This is what Google judges your pages on.",
          "**Lab data** comes from a single test run in controlled conditions. PageSpeed Insights' lab section is a Lighthouse run that, on mobile, simulates a slow 4G connection (150 ms round trip, about 1.6 Mbps) and a CPU slowed down four times, as described in the [Lighthouse throttling docs](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md). It is deliberately harsh, repeatable, and good for finding causes.",
        ],
      },
      {
        type: "p",
        text: "The two often disagree, and that is normal. Your real visitors may have faster phones than the simulated one, or slower networks. When they disagree, trust the field data for \"how fast is my site\" and use the lab data for \"why is this page slow\". The 0–100 **performance score** is lab-only: 90 and above is rated good, 50–89 needs improvement, under 50 is poor. Our [PageSpeed score guide](/blog/google-pagespeed-score) explains how that score is built and how to raise it, so we will not repeat it here.",
      },
      {
        type: "p",
        text: "One catch for small sites: if a page does not get enough Chrome traffic, PageSpeed Insights falls back to data for your whole domain, and if the domain does not have enough either, it shows no field data at all. Many small business sites are in that position. In that case lab data plus your own testing on a real phone is what you have, and that is fine.",
      },
      {
        type: "h2",
        id: "how-to-measure",
        text: "How to measure your own website's load time",
      },
      {
        type: "p",
        text: "You do not need paid tools. These four free checks cover almost everything a small business needs:",
      },
      {
        type: "ol",
        items: [
          "**PageSpeed Insights** ([pagespeed.web.dev](https://pagespeed.web.dev/)). Paste your homepage and your most important page (a service, product or booking page). Read the **\"Discover what your real users are experiencing\"** section first: if it says the page passes the Core Web Vitals assessment, you are in good shape. Then use the diagnostics underneath to see what is slowing the lab run.",
          "**Google Search Console**, Core Web Vitals report. If you have verified your site, this groups your URLs into good, needs improvement and poor, using the same field data, so you can see whether a problem affects one page or a whole template.",
          "**Browser DevTools.** In Chrome, open DevTools (F12), go to the **Network** tab, reload, and click the HTML document to see its timing, including how long the server took to respond. The **Performance** panel shows LCP, CLS and INP as you use the page.",
          "**A real phone on mobile data.** Turn off Wi-Fi, open your site in a private tab, and time how long until you could actually read and tap the main content. It is not precise, but it is what your customers feel.",
        ],
      },
      {
        type: "p",
        text: "To check the server on its own, this command prints the time to first byte for a page (it works in macOS and Linux terminals, and in Windows if `curl` is installed). Run it a few times; the first request after a quiet period is often slower because caches are cold.",
      },
      {
        type: "code",
        lang: "bash",
        code: "curl -o /dev/null -s -w \"TTFB: %{time_starttransfer}s  Total: %{time_total}s\\n\" https://www.example.com/",
      },
      {
        type: "h2",
        id: "targets-by-page-type",
        text: "Realistic targets by page type",
      },
      {
        type: "p",
        text: "Google's thresholds are the same for every page, but some page types make them harder to hit. These targets are our practical guidance, built on those thresholds, not separate Google rules:",
      },
      {
        type: "table",
        head: ["Page type", "Target", "What usually gets in the way"],
        rows: [
          ["Homepage / landing page", "Pass all three Core Web Vitals on mobile; TTFB ≤ 0.8 s", "Huge hero images or videos, sliders, animation libraries, a pile of tracking tags"],
          ["Service or blog page", "Pass all three; these are usually the easiest", "Embedded videos and maps, ad scripts, unoptimized images in the text"],
          ["Product page", "Pass all three; keep LCP on the main product photo ≤ 2.5 s", "Large galleries, review widgets, upsell and recommendation scripts"],
          ["Cart and checkout", "INP ≤ 200 ms matters most here; TTFB ≤ 0.8 s even though these pages cannot be fully cached", "Uncached server work, payment and shipping scripts, heavy form validation"],
          ["Booking or contact form", "INP ≤ 200 ms; no layout shift when the form or calendar loads", "Third-party booking iframes, CAPTCHA scripts, fields that appear and push content"],
        ],
      },
      {
        type: "p",
        text: "If you can only work on a few pages, start with the ones that earn money or leads, and with mobile. A homepage that passes is nice; a checkout that responds instantly pays the bills.",
      },
      {
        type: "h2",
        id: "what-moves-the-number",
        text: "What actually moves your load time",
      },
      {
        type: "p",
        text: "Speed problems come from a short list of causes. In rough order of how often we see them on small business sites:",
      },
      {
        type: "ol",
        items: [
          "**The server and hosting.** A slow or overloaded server shows up as high TTFB, and nothing on the page can start until it answers. Server-side page caching, a modern web server and fast storage make the biggest difference here. Our [TTFB guide](/blog/reduce-ttfb) covers it step by step.",
          "**Images.** One oversized hero photo can be most of a page's weight and is often the LCP element itself. Resize, compress and serve modern formats; [image optimization](/blog/image-optimization-web) shows how, and [lazy loading](/blog/lazy-loading-images) helps images further down, but never lazy-load the hero.",
          "**Caching.** Page caching on the server and browser caching for files mean repeat work is not redone for every visitor. See the [website caching guide](/blog/website-caching-guide).",
          "**Third-party scripts.** Chat widgets, tag managers, pixels, embedded videos and web fonts each cost time, and they hurt INP as much as LCP. Our guide to [fonts, scripts and embeds](/blog/fonts-scripts-and-embeds-slowing-your-site) shows how to keep the ones you need without the cost.",
          "**Page builders and plugins.** Heavy themes and plugin stacks add JavaScript and CSS to every page. Remove what you do not use before you add an optimization plugin on top.",
          "**Distance.** Visitors far from your server wait longer for every round trip. A CDN serves files from closer to them.",
        ],
      },
      {
        type: "p",
        text: "If you already know your site is slow and want to find which of these is your cause, [why is my website slow?](/blog/why-is-my-website-slow) walks through the diagnosis. For phone-specific problems, see [mobile speed optimization](/blog/mobile-speed-optimization).",
      },
      {
        type: "h2",
        id: "speed-and-seo",
        text: "Does load time affect Google rankings?",
      },
      {
        type: "p",
        text: "Yes, but less than many speed tools imply. Google's [page experience documentation](https://developers.google.com/search/docs/appearance/page-experience) says plainly that Core Web Vitals are used by its ranking systems. The same page says Google always tries to show the most relevant content, even when the page experience is sub-par, so a faster page will not outrank a much better answer. Think of passing Core Web Vitals as removing a handicap rather than winning a prize. Our article on [website speed and SEO](/blog/website-speed-seo) goes into the detail, and Core Web Vitals and speed work are included from the Growth tier of our [SEO services](/seo).",
      },
      {
        type: "h2",
        id: "common-mistakes",
        text: "Common mistakes when judging load time",
      },
      {
        type: "ul",
        items: [
          "**Chasing a 100 score.** A lab score of 100 is not the goal; passing the field Core Web Vitals is. A page can pass its Core Web Vitals in the field with a lab score well below 100.",
          "**Testing only on your desktop.** Your office computer and fiber connection hide what a customer on a mid-range phone experiences.",
          "**Testing once.** Results vary between runs. Test three times and look at the middle result.",
          "**Measuring \"fully loaded\".** Waiting for every script to finish punishes you for things the visitor never notices, and hides the delays they do notice.",
          "**Fixing the homepage only.** Search visitors often land on service, product or blog pages first. Check the templates they arrive on.",
          "**Adding optimization plugins on top of a slow server.** If TTFB is above 0.8 seconds on every page, start with the server and caching, not minification.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How fast should a website load in seconds?" },
      {
        type: "p",
        text: "The main content should appear within 2.5 seconds (Largest Contentful Paint) for at least 75% of real visits, measured separately on mobile and desktop. The server should start responding within about 0.8 seconds. Those are Google's published thresholds, and they are a sensible target for any business website.",
      },
      { type: "h3", text: "Is a 3-second load time good?" },
      {
        type: "p",
        text: "If 3 seconds is your Largest Contentful Paint, it falls in Google's \"needs improvement\" band (2.5 to 4 seconds), so it is not terrible but it is not good either. If 3 seconds is a \"fully loaded\" time from an older tool, it may be fine; check LCP in PageSpeed Insights instead, because that is the number that reflects what visitors see.",
      },
      { type: "h3", text: "Why is my PageSpeed Insights score low when my site feels fast?" },
      {
        type: "p",
        text: "The score comes from a lab test that simulates a slow mobile connection and a slowed-down phone processor, so it is deliberately harsher than most real visits. Look at the field data at the top of the report: if your real visitors pass the Core Web Vitals, your site is fast for them, and the lab score is just a list of things you could still improve.",
      },
      { type: "h3", text: "Why does PageSpeed Insights show no real-user data for my site?" },
      {
        type: "p",
        text: "Field data comes from the Chrome UX Report, which only publishes a page or a site once enough opted-in Chrome users have visited it over the previous 28 days. Newer and smaller sites often do not reach that level. Use the lab results and tests on a real phone instead, and check again as traffic grows.",
      },
      { type: "h3", text: "Does web hosting affect website load time?" },
      {
        type: "p",
        text: "Yes. Hosting decides how quickly the server answers (TTFB), and every other metric waits for that first response. Server-side caching, a fast web server and fast storage keep TTFB low; an overloaded server makes every page slow, however well the page itself is built.",
      },
      { type: "h3", text: "Is load time different on mobile and desktop?" },
      {
        type: "p",
        text: "Yes, and Google assesses them separately. Phones usually have slower processors and less reliable connections, so the same page often has a worse LCP and INP on mobile. For many small businesses most visitors arrive on a phone (your analytics will tell you), so make mobile the version you test and fix first.",
      },
      {
        type: "h2",
        id: "next-steps",
        text: "Next steps: a fast foundation",
      },
      {
        type: "p",
        text: "Run your two most important pages through PageSpeed Insights today and note the field results for LCP, INP and CLS on mobile, plus your TTFB. If TTFB is the problem, the fix starts at the server. Serverlys [web hosting](/hosting) runs cPanel on LiteSpeed servers with NVMe storage and LiteSpeed caching included, and every plan comes with free daily backups, so you can test speed changes knowing you can roll back. If your site lives somewhere else, we move it for you with a [free migration](/migrations).",
      },
      {
        type: "p",
        text: "If the page itself is the problem, with heavy builders, oversized images and a dozen scripts, our [website design](/website-design) team can rebuild it around fast, lightweight pages. And if you are not sure which it is, [contact support](/support) with the page address and we will look at the server side with you.",
      },
    ],
  },
];
