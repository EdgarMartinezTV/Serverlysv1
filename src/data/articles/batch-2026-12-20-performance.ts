/**
 * One article published 2026-12-20 (Performance).
 *
 *   · vibe-coded-website-core-web-vitals
 *                         "vibe coded website slow", "ai built website core
 *                         web vitals", "lovable site speed", "is my ai website
 *                         fast", "vibe coding performance", "client side
 *                         rendering seo", "core web vitals ai website"
 *                         (estimated targets, volumes not verified). Trending:
 *                         Annie Sullivan's (Chrome) talk at performance.now()
 *                         2026, reported by Search Engine Journal's SEO Pulse
 *                         on 2026-12-19. The question is the first H2 and is
 *                         answered in its first two sentences. Covers: what
 *                         the study found, why AI-built sites end up slow,
 *                         how to test your own (field vs lab), the fixes in
 *                         order, and the new experimental soft-navigation
 *                         metrics in CrUX.
 *
 * Linked, not repeated:
 *   - put-your-ai-built-website-online (exporting code + hosting it properly),
 *   - core-web-vitals-guide (each metric in depth), core-web-vitals-for-small-sites,
 *   - reduce-unused-javascript, render-blocking-resources,
 *   - image-optimization-web, lazy-loading-images,
 *   - website-caching-guide, cdn-setup-guide,
 *   - google-pagespeed-score, fonts-scripts-and-embeds-slowing-your-site,
 *     why-is-my-website-slow.
 *
 * External facts (checked 2026-12-20):
 *   - The talk "Does AI Build Fast Websites?" by Annie Sullivan; data = CrUX
 *     Sep 2026 Android origins + HTTP Archive Oct 2026 crawl; 51,863
 *     vibe-coding platform sites vs 50,500 popularity-matched sites; good on
 *     all CWV 18.8% vs 52.1%; mean LCP 3,697 ms vs 2,415 ms; mean INP 228 ms
 *     vs 149 ms; mean CLS 0.060 vs 0.052; "Over half of vibe-coded sites use
 *     CSR; 4% use SSG"; 89% "fit static or multi-page HTML"; 73% ship the same
 *     4-library "Vibe Stack"; 933 sites using all best practices (static,
 *     hero <img src> in the HTML without loading="lazy", JS under 300 KB);
 *     JS under 300 KB "shaves 152 ms more off LCP"; hero image in HTML and not
 *     lazy cuts image-LCP mean by 710 ms; AI authorship inferred from platform
 *     subdomains and library signatures:
 *     docs.google.com/presentation/d/1lU6jNl1M4rO2ZK-jSH0Obt7knzNvoZQTKqUNWJ66D-k/htmlpresent
 *     (the published slides; the six platforms are NOT named there, so the
 *     article names none).
 *   - Reporting: searchenginejournal.com/seo-pulse-two-core-updates-rank-check-wall-ga4-ai-report/602061/
 *     (2026-12-19; "Fewer than one in five ... on Android"; the 933 static
 *     sites beat the comparison sites on mean LCP) and
 *     searchenginejournal.com/vibe-coding-platforms-core-web-vitals/601593/.
 *   - Conference: performance.now() 2026, 19-20 November 2026, Amsterdam;
 *     the four libraries named as React, Tailwind CSS, shadcn/ui, Radix UI:
 *     uxify.com/blog/performance-now-2026-recap/ (attributed to that recap,
 *     the slides do not name them).
 *   - Soft navigations: web.dev/blog/crux-experimental-soft-navs (Annie
 *     Sullivan, 2026-10-13): Chrome 151 Soft Navigations API; experimental
 *     LCP/INP/CLS "with softnavs" in CrUX BigQuery, CrUX API and History API
 *     from the October 2026 release; stable metrics unchanged; Search Console
 *     switches after graduation; target May 2027 subject to feedback; ~70% of
 *     origins have fewer than 5% soft page views.
 *   - Thresholds LCP 2.5 s, INP 200 ms, CLS 0.1 at the 75th percentile,
 *     mobile and desktop separately: web.dev/articles/vitals
 *   - PSI field data = CrUX, previous 28 days, origin fallback, may show none;
 *     lab = Lighthouse simulated mid-tier device:
 *     developers.google.com/speed/docs/insights/v5/about
 *   - "Core Web Vitals are used by our ranking systems"; relevance still wins:
 *     developers.google.com/search/docs/appearance/page-experience
 *
 * Serverlys facts and where they come from:
 *   - FREE LiteSpeed Caching, LiteSpeed Website Cache, Unlimited NVMe Storage,
 *     FREE Auto SSL, FREE cPanel: src/data/pricing.ts (INCLUDES).
 *   - Website design service: src/app/(en)/website-design.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no platform or competitor named or disparaged, no invented
 * stats (every number is from the slides above).
 */
import type { Article } from "./types";

export const batch20261220Performance: readonly Article[] = [
  {
    slug: "vibe-coded-website-core-web-vitals",
    title: "Are AI-built websites slow? What a Chrome engineer found, and how to fix yours",
    seoTitle: "Are AI-built websites slow? Core Web Vitals study + fixes",
    description:
      "A Chrome engineer found fewer than 1 in 5 sites on vibe-coding platforms pass Core Web Vitals on Android. Why it happens, how to test yours, and the fixes.",
    category: "Performance",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "If you built your website by describing it to an AI tool, this one is for you. At the **performance.now() 2026** conference in Amsterdam last month, Chrome engineer Annie Sullivan presented a talk called **\"Does AI Build Fast Websites?\"**, and on December 19, 2026 Search Engine Journal put its headline finding in front of a much bigger audience: [fewer than one in five sites built on six vibe-coding platforms](https://www.searchenginejournal.com/seo-pulse-two-core-updates-rank-check-wall-ga4-ai-report/602061/) passed all three Core Web Vitals on Android phones. About half of comparable sites did.",
      },
      {
        type: "p",
        text: "That sounds like bad news for anyone who launched a site with an AI builder this year. It is less bad than it looks. The same research found that the AI-built sites which followed a few basic rules were faster than the rest of the web. This article explains what the study measured, why AI-built sites so often end up slow, how to check your own in ten minutes, and the fixes that make the biggest difference.",
      },
      {
        type: "h2",
        id: "are-ai-built-websites-slow",
        text: "Are AI-built websites slow?",
      },
      {
        type: "p",
        text: "Often, yes: in the Chrome analysis only 18.8% of sites on vibe-coding platforms were rated good on all three Core Web Vitals on Android, against 52.1% of similar sites built other ways. But the cause is not \"AI\" itself. It is the default way these tools build pages, mostly in the visitor's browser with a lot of JavaScript, and that is something you can change.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Most AI-built sites draw every page in the visitor's browser with JavaScript, so phones wait longer to see anything. Check your site in **PageSpeed Insights** and look at the real-user section first. The fixes that matter most: publish pre-built (static) pages instead of a browser-only app, put your main image straight in the HTML and do not lazy-load it, cut the JavaScript down, size and compress images, and host it somewhere with caching and a fast server. The good news from the same study: AI-built sites that did those things beat the average website.",
      },
      { type: "h2", id: "what-the-study-found", text: "What the Chrome study actually found" },
      {
        type: "p",
        text: "The numbers come from the [published slides](https://docs.google.com/presentation/d/1lU6jNl1M4rO2ZK-jSH0Obt7knzNvoZQTKqUNWJ66D-k/htmlpresent). Sullivan compared **51,863 sites hosted on six vibe-coding platforms** with **50,500 sites of similar popularity** across the web. Speed results came from the Chrome User Experience Report (CrUX), the real-visitor data Chrome collects, for Android in September 2026. Page structure came from an October 2026 HTTP Archive crawl, which records how each homepage is built.",
      },
      {
        type: "table",
        head: ["", "Vibe-coding platform sites", "Comparable sites"],
        rows: [
          ["Good on all three Core Web Vitals", "18.8%", "52.1%"],
          ["Average Largest Contentful Paint (LCP)", "3.7 seconds", "2.4 seconds"],
          ["Average Interaction to Next Paint (INP)", "228 ms", "149 ms"],
          ["Average Cumulative Layout Shift (CLS)", "0.060", "0.052"],
        ],
      },
      {
        type: "p",
        text: "Layout shift was roughly the same in both groups. The big gaps are **loading** (how long until the main content appears) and **responsiveness** (how quickly the page reacts to a tap). Both point at the same thing: too much work happening in the phone's browser.",
      },
      {
        type: "p",
        text: "The slides list three more findings that explain why:",
      },
      {
        type: "ul",
        items: [
          "**Over half of the vibe-coded sites render on the client**, meaning the server sends a nearly empty page and JavaScript builds it in the browser. Only 4% were pre-built static pages.",
          "**89% of them would work fine as static or multi-page HTML.** They are brochure sites, landing pages and portfolios, not apps that need to run code for every visitor.",
          "**73% ship the same four-library set of tools.** The [uxify recap of the conference](https://uxify.com/blog/performance-now-2026-recap/) names them as React, Tailwind CSS, shadcn/ui and Radix UI. Those are good tools, but sending all of them to every visitor of a five-page site is heavy.",
        ],
      },
      {
        type: "p",
        text: "And then the hopeful part. **933 of the sites used all the best practices** the study looked for: pre-built static pages, the main (hero) image written directly into the HTML without lazy loading, and under 300 KB of JavaScript. According to [Search Engine Journal's coverage](https://www.searchenginejournal.com/vibe-coding-platforms-core-web-vitals/601593/), that group had a better average LCP than the comparison sites. The tools can build fast sites. They just do not by default.",
      },
      {
        type: "p",
        text: "One honest caveat: the study identifies \"AI-built\" sites by where they are hosted and by code fingerprints, not by asking who wrote them. Treat the numbers as a strong signal about how these sites are built, not a verdict on every AI tool.",
      },
      { type: "h2", id: "why-it-matters", text: "Why a few seconds matter for a small business" },
      {
        type: "p",
        text: "Core Web Vitals are Google's three measures of how a page feels to a real visitor. Google's own documentation says plainly that [Core Web Vitals are used by its ranking systems](https://developers.google.com/search/docs/appearance/page-experience), while also saying that relevant content still comes first and that good scores alone do not guarantee a top spot. In practice, speed is a tiebreaker in search and a big deal for the people who actually arrive: a visitor on a phone who stares at a blank screen for four seconds often just goes back.",
      },
      {
        type: "p",
        text: "These are the \"good\" thresholds [web.dev lists](https://web.dev/articles/vitals), measured at the 75th percentile of visits, with phones and computers counted separately:",
      },
      {
        type: "table",
        head: ["Metric", "What it measures", "Good"],
        rows: [
          ["LCP (Largest Contentful Paint)", "How long until the biggest thing on screen, usually your hero image or headline, appears", "2.5 seconds or less"],
          ["INP (Interaction to Next Paint)", "How quickly the page responds when someone taps or clicks", "200 ms or less"],
          ["CLS (Cumulative Layout Shift)", "How much the page jumps around while loading", "0.1 or less"],
        ],
      },
      {
        type: "p",
        text: "For what each metric means in depth and the usual culprits, see our [Core Web Vitals guide](/blog/core-web-vitals-guide). The rest of this article sticks to what is different about AI-built sites.",
      },
      { type: "h2", id: "why-ai-sites-are-slow", text: "Why AI-built sites end up slow" },
      {
        type: "p",
        text: "AI builders are optimized to give you something that looks right in the preview window as quickly as possible. A fast laptop on office Wi-Fi hides problems that a mid-range Android phone on mobile data does not. These are the patterns behind the gap:",
      },
      {
        type: "ol",
        items: [
          "**Everything is drawn in the browser.** A client-rendered site sends a blank page plus a large JavaScript bundle. The phone has to download it, run it, and only then can it show your headline.",
          "**Big JavaScript bundles.** A component library, animation library, icon set and form tools add up fast, and every visitor pays for all of it on every page. See [reduce unused JavaScript](/blog/reduce-unused-javascript) for how to find what is not needed.",
          "**The hero image is discovered late.** When the main image is inserted by JavaScript, or marked `loading=\"lazy\"`, the browser finds it last. The slides put the cost of this at about 710 ms on the average image-LCP.",
          "**Unoptimized images.** Generated or stock images are often uploaded at full camera size, in an old format, with no width and height set. Our [image optimization guide](/blog/image-optimization-web) covers sizes and formats.",
          "**Web fonts and third-party scripts.** Several font weights, a chat widget, analytics and a booking embed each add requests that compete with your content. See [fonts, scripts and embeds](/blog/fonts-scripts-and-embeds-slowing-your-site).",
          "**No caching.** Without proper cache headers or a server-side cache, every visit downloads and builds everything from scratch. Our [website caching guide](/blog/website-caching-guide) explains the layers.",
        ],
      },
      { type: "h2", id: "test-your-site", text: "How to test your own AI-built site" },
      {
        type: "p",
        text: "You do not need developer tools for a first check. Use Google's free PageSpeed Insights:",
      },
      {
        type: "ol",
        items: [
          "Go to [pagespeed.web.dev](https://pagespeed.web.dev/), paste your homepage address and run the test. It defaults to **Mobile**, which is the view that matters here.",
          "Read the top section first: **\"Discover what your real users are experiencing\"**. This is field data from CrUX, covering the [previous 28 days](https://developers.google.com/speed/docs/insights/v5/about) of real Chrome visitors. If it says \"Passed\" for Core Web Vitals, you are in good shape whatever the score below says.",
          "If there is no field data, your site does not get enough Chrome traffic yet to be measured. That is common for new small sites. PSI may fall back to whole-site data, or show nothing.",
          "Then read the **lab** section underneath: the Lighthouse performance score and its suggestions. This is a single simulated load on a mid-range phone, so it moves from run to run. Use it to find problems, not as your final grade. Our guide to the [PageSpeed score](/blog/google-pagespeed-score) explains how to read it.",
          "Test two or three pages, not just the homepage: a service page and your contact page usually tell a different story.",
        ],
      },
      {
        type: "p",
        text: "A quick extra check anyone can do: open your site, right-click and choose **View Page Source**. If you see your headline and paragraphs in the code, your pages are pre-rendered. If you see an almost empty page with a single `<div id=\"root\"></div>` and some script tags, your site is client-rendered, and fix number one below is the one that matters most.",
      },
      { type: "h2", id: "how-to-fix-it", text: "How to fix a slow AI-built website" },
      {
        type: "p",
        text: "Here are the fixes in the order that usually gives the biggest improvement for the least effort. Many AI builders will make these changes for you if you ask in plain words, so each item includes the kind of request to type.",
      },
      { type: "h3", text: "1. Publish pre-built pages, not a browser-only app" },
      {
        type: "p",
        text: "This is the single biggest lever, and the study says 89% of these sites could use it. Ask your tool to switch to **static site generation** or **pre-rendering**, so every page is built once into real HTML and served instantly. Try: \"Pre-render every page to static HTML at build time so the content is in the HTML before JavaScript runs.\" If your project is React with Vite, that usually means adding a pre-rendering step or moving to a framework with a static export. Then export the code and host the built files yourself, as our guide to [putting an AI-built website online](/blog/put-your-ai-built-website-online) walks through.",
      },
      { type: "h3", text: "2. Put the hero image in the HTML and do not lazy-load it" },
      {
        type: "p",
        text: "Your main image should be a normal `<img>` tag in the page with `width` and `height` set, and **without** `loading=\"lazy\"`. Lazy loading is great for images further down the page, as our [lazy loading guide](/blog/lazy-loading-images) explains, but on the first image it delays exactly the thing LCP measures. Try: \"Make the hero image a plain img tag in the HTML, remove lazy loading from it, and add fetchpriority high.\"",
      },
      { type: "h3", text: "3. Cut the JavaScript" },
      {
        type: "p",
        text: "The study's best-performing sites shipped under 300 KB of JavaScript, and the slides credit that step with a further 152 ms or so off LCP. Remove animation libraries you do not need, swap a full icon pack for the handful of icons you use, and make sure scripts that are not needed for the first view load later. Our guides to [reduce unused JavaScript](/blog/reduce-unused-javascript) and [render-blocking resources](/blog/render-blocking-resources) show how to find the heavy files and what to defer.",
      },
      { type: "h3", text: "4. Resize and compress images" },
      {
        type: "p",
        text: "Export images at the size they are actually displayed, in a modern format such as WebP or AVIF, and give the browser a couple of sizes to choose from for phones and desktops. A 4,000-pixel-wide photo in a 600-pixel box is the most common avoidable slowdown on small sites.",
      },
      { type: "h3", text: "5. Fewer fonts and fewer third-party scripts" },
      {
        type: "p",
        text: "Two font weights are usually enough. Load chat, analytics and booking tools after the page is visible. Every embed you remove is time you give back to the visitor.",
      },
      { type: "h3", text: "6. Caching, a CDN and good hosting" },
      {
        type: "p",
        text: "Once your pages are static files, they can be cached aggressively: the server keeps them ready, browsers keep the images and scripts between visits, and a [CDN](/blog/cdn-setup-guide) can serve them from closer to the visitor. The server still matters for the first byte. Every Serverlys plan includes [LiteSpeed caching, NVMe storage and free SSL](/pricing), and a static export from an AI builder uploads straight into cPanel's File Manager. If you would rather have someone rebuild the site properly from the start, that is what our [website design](/website-design) team does.",
      },
      {
        type: "p",
        text: "After each change, run PageSpeed Insights again. The lab score updates immediately. The real-user section takes up to 28 days to reflect improvements, because it is a rolling average of real visits.",
      },
      { type: "h2", id: "soft-navigations", text: "The other Chrome change: soft navigations in CrUX" },
      {
        type: "p",
        text: "There is a second piece of news that affects many AI-built sites. Most of them are single-page apps: when you click a menu link, JavaScript swaps the content and changes the address bar without loading a new page. Chrome calls these **soft navigations**, and until recently Core Web Vitals mostly ignored them, measuring only the first page load.",
      },
      {
        type: "p",
        text: "On October 13, 2026, Chrome [added experimental soft-navigation versions of LCP, INP and CLS to CrUX](https://web.dev/blog/crux-experimental-soft-navs), alongside the Soft Navigations API that launched in Chrome 151. The new numbers are available in the CrUX BigQuery dataset, the CrUX API and the CrUX History API. The normal Core Web Vitals you see today are unchanged while the new ones are tested, and Chrome says Search Console will switch to them once they graduate from experimental status, which it is aiming for in May 2027, depending on feedback.",
      },
      {
        type: "p",
        text: "For most small sites this changes little: the same post says around 70% of sites get fewer than 5% of their page views as soft navigations. If your site is a single-page app, though, your clicks between pages will start to count. That can help (in-app page changes are often fast) or hurt (if each view fetches lots of data). It is one more reason to make the first load fast and keep the JavaScript lean.",
      },
      { type: "h2", id: "faq", text: "Questions people ask" },
      { type: "h3", text: "Should I stop using AI website builders?" },
      {
        type: "p",
        text: "No. The same study shows AI-built sites that follow the basics outperform the average website. Use the builder for the design and content, then make sure the output is pre-rendered, light on JavaScript and hosted with caching.",
      },
      { type: "h3", text: "My PageSpeed score is 60 but Core Web Vitals say Passed. Which is right?" },
      {
        type: "p",
        text: "The Passed result. It comes from real visitors, while the score is one simulated load. Use the score's suggestions to keep improving, but the field data is what matters for visitors and is the source Search Console uses.",
      },
      { type: "h3", text: "Does a slow site mean Google will not rank me?" },
      {
        type: "p",
        text: "Not on its own. Google says relevant content comes first even when page experience is weak. But speed helps at the margin, and it matters a lot to the visitors who do arrive. Our post on [website speed and SEO](/blog/website-speed-seo) goes into the details.",
      },
      { type: "h3", text: "My site has no field data. What do I do?" },
      {
        type: "p",
        text: "Use the lab test as your guide and aim for the thresholds above on the mobile run. Field data appears once enough Chrome users visit. If the code itself needs rework, you can [book development hours](/website-development) with our team. If you want a second opinion on a slow AI-built site, [contact our support team](/support) by email or chat and we will take a look.",
      },
    ],
  },
];
