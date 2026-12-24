/**
 * One article published 2026-12-24 (Performance).
 *
 *   · improve-largest-contentful-paint
 *                         "improve largest contentful paint", "how to fix
 *                         lcp", "largest contentful paint too slow", "reduce
 *                         lcp wordpress", "lcp element", "lcp breakdown",
 *                         "fetchpriority high lcp" (estimated targets,
 *                         volumes not verified). Explains what LCP is and its
 *                         thresholds, how to find the LCP element in
 *                         PageSpeed Insights and Chrome DevTools, the four
 *                         LCP subparts (TTFB, resource load delay, resource
 *                         load duration, element render delay) and the fixes
 *                         for each: fetchpriority=high, never lazy-load the
 *                         hero, preload for CSS backgrounds, image size and
 *                         format, server response, render-blocking CSS, web
 *                         fonts for text LCP, client-side rendering. Includes
 *                         a real HTML snippet. The question is the first H2
 *                         and is answered in its first two sentences.
 *
 * Linked, not repeated:
 *   - core-web-vitals-guide (each metric in depth), core-web-vitals-for-small-sites,
 *   - lazy-loading-images (how lazy loading works), image-optimization-web
 *     (formats, compression, srcset in depth),
 *   - reduce-ttfb (server response in depth), website-caching-guide, cdn-setup-guide,
 *   - render-blocking-resources (defer/async + critical CSS in depth),
 *   - fonts-scripts-and-embeds-slowing-your-site, reduce-unused-javascript,
 *   - vibe-coded-website-core-web-vitals (client-side rendering on AI-built sites),
 *   - google-pagespeed-score, good-website-load-time, speed-up-wordpress.
 *
 * External facts (checked 2026-12-24):
 *   - LCP "reports the render time of the largest image, text block, or video
 *     visible in the viewport"; good ≤ 2.5 s, poor > 4.0 s; 75th percentile,
 *     mobile and desktop separately; eligible elements (img, image inside
 *     svg, video poster/first frame, url() background images, block-level
 *     text); Chromium excludes opacity 0, full-viewport elements and
 *     low-entropy placeholders: web.dev/articles/lcp
 *   - Four subparts with definitions; guideline split ~40% TTFB, <10% load
 *     delay, ~40% load duration, <10% render delay; "Never lazy-load your LCP
 *     image"; fetchpriority=high on the likely LCP img, not on more than one
 *     or two images; preload LCP resources referenced only from CSS/JS;
 *     render-blocking stylesheets/sync scripts, element not yet in DOM,
 *     long tasks as render-delay causes; CSR "classic sign"; SSR/prerender;
 *     font-display other than auto/block for text LCP; load duration "tends
 *     not to be a significant bottleneck for most sites":
 *     web.dev/articles/optimize-lcp
 *   - fetchpriority support Chrome 102, Edge 102, Firefox 132, Safari 17.2;
 *     "Preload is still required for early discovery of LCP images included
 *     as CSS backgrounds": web.dev/articles/fetch-priority
 *   - TTFB good ≤ 0.8 s, poor > 1.8 s: web.dev/articles/ttfb
 *   - img fetchpriority/loading/width-height semantics:
 *     developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
 *   - link imagesrcset / imagesizes for rel=preload as=image:
 *     developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link
 *   - font-display swap vs optional (≤ 100 ms block, font dropped if late),
 *     preload/preconnect fonts: web.dev/articles/font-best-practices
 *   - Insight names "LCP breakdown" (subparts Time to first byte / Resource
 *     load delay / Resource load duration / Element render delay; shows the
 *     element node) and "LCP request discovery" (checks "fetchpriority=high
 *     should be applied", "Request is discoverable in initial document",
 *     "LCP resources shouldn't use loading=lazy"):
 *     github.com/ChromeDevTools/devtools-frontend front_end/models/trace/insights/
 *     LCPBreakdown.ts + LCPDiscovery.ts; Lighthouse v13.9.1
 *     core/audits/insights/lcp-breakdown-insight.js (makeNodeItemForNodeId).
 *     DevTools Live metrics view label "LCP element": LiveMetricsView.ts.
 *     Live metrics show local LCP on opening the Performance panel:
 *     developer.chrome.com/docs/devtools/performance/overview
 *   - WordPress 6.3 adds fetchpriority="high" to the image it judges most
 *     likely to be the LCP image, keeps early images eager, never both:
 *     make.wordpress.org/core/2023/07/13/image-performance-enhancements-in-wordpress-6-3/
 *   - LiteSpeed Cache: Lazy Load Images (Media Settings), Lazy Load Image
 *     Excludes (Media Excludes), VPI keeps above-the-fold images from lazy
 *     loading, requires Lazy Load Images ON: docs.litespeedtech.com/lscache/lscwp/pageopt/
 *
 * Serverlys facts and where they come from:
 *   - "Unlimited NVMe Storage", "FREE LiteSpeed Caching", "LiteSpeed Website
 *     Cache", "FREE Daily Backups", "FREE Website Migration":
 *     src/data/pricing.ts (INCLUDES). cPanel + LiteSpeed wording matches
 *     batch-2026-12-19-performance.ts. Routes /hosting, /wordpress-hosting,
 *     /daily-backups, /migrations, /website-design, /support exist in src/app/(en).
 * No price quoted, so no plan screenshot. No competitor disparaged, no
 * invented stats. Example business and file names are fictional.
 */
import type { Article } from "./types";

export const batch20261224Performance: readonly Article[] = [
  {
    slug: "improve-largest-contentful-paint",
    title: "How to improve Largest Contentful Paint (LCP): find the element and fix each part",
    seoTitle: "How to improve Largest Contentful Paint (LCP)",
    description:
      "Find your LCP element, see which of the four LCP parts is slow, and fix it: hero image priority, lazy loading, server speed, CSS, fonts and rendering.",
    category: "Performance",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "PageSpeed Insights shows a red or orange number next to **Largest Contentful Paint**, and the advice underneath is a list of things that all sound important. Compress images. Reduce server response time. Eliminate render-blocking resources. Which one is actually holding your page back?",
      },
      {
        type: "p",
        text: "This guide answers that in order. First you find the one element LCP is measuring on your page. Then you split its time into four parts, so you can see which part is slow. Then you fix that part, and only that part, before you touch anything else.",
      },
      {
        type: "h2",
        id: "how-do-i-improve-largest-contentful-paint",
        text: "How do I improve Largest Contentful Paint?",
      },
      {
        type: "p",
        text: "You improve LCP by finding the element it measures (usually your hero image or main headline) and making that element appear sooner: start loading it earlier, make it smaller, answer from the server faster, and remove whatever blocks it from being drawn. The biggest wins on small sites are usually giving the hero image `fetchpriority=\"high\"`, making sure it is not lazy-loaded, serving a properly sized image, and caching pages so the server answers fast.",
      },
      {
        type: "p",
        text: "Google defines LCP as the [render time of the largest image, text block or video visible in the viewport](https://web.dev/articles/lcp), measured from when the visitor started loading the page. A good LCP is **2.5 seconds or less**, and anything over **4 seconds** is poor. Google judges it at the 75th percentile of real page loads, separately for mobile and desktop, so three out of four visits need to hit the target.",
      },
      {
        type: "table",
        head: ["LCP for real visitors", "Rating"],
        rows: [
          ["2.5 s or less", "Good"],
          ["Over 2.5 s up to 4 s", "Needs improvement"],
          ["Over 4 s", "Poor"],
        ],
      },
      {
        type: "callout",
        title: "The short version",
        text: "Find the LCP element in PageSpeed Insights. Look at the LCP breakdown: if Time to first byte is big, fix the server and caching; if Resource load delay is big, the image is discovered late or lazy-loaded; if Resource load duration is big, the file is too heavy; if Element render delay is big, CSS, fonts or JavaScript are holding the paint. Fix the biggest part first, then re-test.",
      },
      {
        type: "p",
        text: "LCP is one of the three Core Web Vitals, alongside INP and CLS. If you want all three explained, read our [Core Web Vitals guide](/blog/core-web-vitals-guide) or the shorter [Core Web Vitals for small sites](/blog/core-web-vitals-for-small-sites). This post stays on LCP.",
      },
      {
        type: "h2",
        id: "find-your-lcp-element",
        text: "Step 1: find your LCP element",
      },
      {
        type: "p",
        text: "Every fix depends on knowing which element is being measured. It is not always what you would guess. On one page it is the hero photo, on another it is the headline because the photo is a CSS background the browser treats as decoration, and on mobile it can be a different element than on desktop.",
      },
      {
        type: "h3",
        text: "In PageSpeed Insights",
      },
      {
        type: "ol",
        items: [
          "Go to [PageSpeed Insights](https://pagespeed.web.dev/), paste the page URL and run it. Start with the **Mobile** tab.",
          "At the top, the field data (\"Discover what your real users are experiencing\") shows your real-visitor LCP if Google has enough traffic data for the page or site. That is the number that counts.",
          "Scroll to the lab diagnostics and open the **LCP breakdown** insight. It shows the element (a small preview and its HTML) and a table of the four subparts with their times.",
          "Open **LCP request discovery** too, when the LCP element is an image. It checks three things: whether `fetchpriority=high` should be applied, whether the request is discoverable in the initial document, and whether the image uses `loading=lazy` when it should not.",
        ],
      },
      {
        type: "h3",
        text: "In Chrome DevTools",
      },
      {
        type: "ol",
        items: [
          "Open the page in Chrome, right-click and choose **Inspect**, then open the **Performance** panel.",
          "The live metrics view shows your local LCP straight away, with an **LCP element** line you can hover to highlight the element on the page or click to jump to it in the Elements panel.",
          "For the full picture, click the record-and-reload button. The trace's insights include the same **LCP breakdown** and **LCP request discovery** as PageSpeed Insights, tied to a timeline you can zoom into.",
        ],
      },
      {
        type: "p",
        text: "Lab tests run on one simulated phone, so treat them as a way to find the problem, not as the verdict. Our guide to the [Google PageSpeed score](/blog/google-pagespeed-score) explains the difference between the lab score and the field data.",
      },
      {
        type: "h3",
        text: "What can be an LCP element?",
      },
      {
        type: "p",
        text: "Only certain elements count: `<img>` elements, images inside an `<svg>`, a video's poster image or first frame, elements with a background image loaded through CSS `url()`, and block-level elements that contain text. Chrome also ignores elements that are invisible (opacity 0), elements that cover the whole viewport (it treats those as background), and low-detail placeholder images. That last rule is why a blurry placeholder does not \"win\" LCP for you: the real image still has to arrive.",
      },
      {
        type: "h2",
        id: "the-four-lcp-subparts",
        text: "Step 2: see which of the four LCP parts is slow",
      },
      {
        type: "p",
        text: "Google's [LCP optimization guide](https://web.dev/articles/optimize-lcp) splits every LCP time into four back-to-back parts. Add them up and you get your LCP. The table below shows what each one means and the rough share Google suggests as a healthy target.",
      },
      {
        type: "table",
        head: ["Subpart", "What it measures", "Healthy share of LCP (guideline)"],
        rows: [
          ["Time to first byte (TTFB)", "From the start of the page load until the browser receives the first byte of HTML", "About 40%"],
          ["Resource load delay", "From TTFB until the browser starts downloading the LCP image", "Under 10%"],
          ["Resource load duration", "How long the LCP image itself takes to download", "About 40%"],
          ["Element render delay", "From the image finishing until the element is actually drawn", "Under 10%"],
        ],
      },
      {
        type: "p",
        text: "The two \"delay\" parts are wasted time and should be as close to zero as possible. If your LCP element is text, there is no image to fetch, so the breakdown only shows TTFB and element render delay.",
      },
      {
        type: "p",
        text: "Here is how to read it in practice. Suppose your mobile lab LCP is 4.2 seconds and the breakdown shows TTFB 0.6 s, load delay 2.1 s, load duration 0.5 s and render delay 1.0 s. The image downloads quickly once it starts; the problem is that it starts two seconds late. Compressing that image further would barely help. Getting the browser to request it sooner would.",
      },
      {
        type: "h2",
        id: "fix-resource-load-delay",
        text: "Fix a long resource load delay: let the browser find the hero early",
      },
      {
        type: "p",
        text: "This is the most common problem on small-business sites, and the cheapest to fix. The browser can only start downloading an image once it knows the image exists. A plain `<img>` in the HTML is found almost immediately. An image that is lazy-loaded, set as a CSS background, or inserted by JavaScript is found much later.",
      },
      {
        type: "h3",
        text: "Never lazy-load the hero",
      },
      {
        type: "p",
        text: "Google's guidance is blunt: never lazy-load your LCP image, because it always adds load delay. `loading=\"lazy\"` tells the browser to wait until it knows the image's position on the page, which means waiting for layout. Lazy loading is excellent for images further down; our [lazy loading guide](/blog/lazy-loading-images) explains where it belongs. Just not on the first big image.",
      },
      {
        type: "ul",
        items: [
          "**WordPress core** has handled this since version 6.3: it [adds fetchpriority=\"high\" to the image it judges most likely to be the LCP image](https://make.wordpress.org/core/2023/07/13/image-performance-enhancements-in-wordpress-6-3/) and keeps the first images on the page eager. A theme, page builder or optimization plugin can override that, so check the live HTML.",
          "**LiteSpeed Cache** has a Lazy Load Images switch under Page Optimization. If you use it, either add the hero to **Lazy Load Image Excludes** or turn on **Viewport Images (VPI)**, which keeps above-the-fold images from being lazy-loaded. Details are in [LiteSpeed's page optimization docs](https://docs.litespeedtech.com/lscache/lscwp/pageopt/).",
          "**Sliders** often lazy-load every slide, including the first one. Another reason to replace the slider with one hero image.",
        ],
      },
      {
        type: "h3",
        text: "Add fetchpriority=\"high\" to the LCP image",
      },
      {
        type: "p",
        text: "Browsers download many files at once and have to guess which matter most. `fetchpriority=\"high\"` on the hero `<img>` tells them this image comes first. It is supported in [Chrome and Edge 102, Firefox 132 and Safari 17.2](https://web.dev/articles/fetch-priority), and older browsers simply ignore it. Use it on one image, or two at most: Google notes that marking more than one or two images as high priority makes the hint unhelpful.",
      },
      {
        type: "p",
        text: "Here is what a well-behaved hero looks like in HTML. It is in the page source, not added by JavaScript; it has `fetchpriority=\"high\"` and no `loading=\"lazy\"`; it offers several sizes so phones get a small file; and it has `width` and `height`, which [lets the browser reserve the space](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) and avoids layout shift:",
      },
      {
        type: "code",
        lang: "html",
        code: "<img\n  src=\"/images/hero-1200.webp\"\n  srcset=\"/images/hero-640.webp 640w,\n          /images/hero-960.webp 960w,\n          /images/hero-1200.webp 1200w\"\n  sizes=\"(max-width: 700px) 100vw, 1200px\"\n  width=\"1200\" height=\"675\"\n  alt=\"Technician servicing an outdoor AC unit\"\n  fetchpriority=\"high\"\n  decoding=\"async\">\n\n<!-- Images further down the page are the ones to lazy-load -->\n<img src=\"/images/team-640.webp\" width=\"640\" height=\"427\"\n     alt=\"Our three-person install crew\" loading=\"lazy\">",
      },
      {
        type: "h3",
        text: "Preload a hero that lives in CSS or JavaScript",
      },
      {
        type: "p",
        text: "If the hero is a CSS `background-image`, the browser only finds it after it has downloaded and read the stylesheet. Google's fetch priority guide says [preload is still required for early discovery of LCP images included as CSS backgrounds](https://web.dev/articles/fetch-priority). The better fix is to turn the background into a real `<img>` (with `object-fit: cover` it looks the same). If you cannot, add a preload in the `<head>`. The `imagesrcset` and `imagesizes` attributes [mirror the image's srcset and sizes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link), so the browser preloads the right size:",
      },
      {
        type: "code",
        lang: "html",
        code: "<link rel=\"preload\" as=\"image\"\n      href=\"/images/hero-1200.webp\"\n      imagesrcset=\"/images/hero-640.webp 640w,\n                   /images/hero-960.webp 960w,\n                   /images/hero-1200.webp 1200w\"\n      imagesizes=\"(max-width: 700px) 100vw, 1200px\"\n      fetchpriority=\"high\">",
      },
      {
        type: "p",
        text: "Make sure the preload matches the file the page really uses. A preload for the wrong size or the wrong format downloads an extra image and makes things worse.",
      },
      {
        type: "h2",
        id: "fix-resource-load-duration",
        text: "Fix a long resource load duration: make the image lighter",
      },
      {
        type: "p",
        text: "If the image starts on time but takes a long while to arrive, the file is too big for the connection. Google notes that load duration [tends not to be the main bottleneck for most sites](https://web.dev/articles/optimize-lcp), so check this only after the load delay is fixed. When it is the problem, the fixes are familiar:",
      },
      {
        type: "ul",
        items: [
          "**Resize.** A 4,000-pixel-wide photo straight from a camera or phone, shown in a 1,200-pixel slot, wastes most of its bytes. Export at the largest size it is actually displayed, plus a 2x version if you care about sharp retina screens.",
          "**Use a modern format.** WebP or AVIF are usually much smaller than JPEG or PNG at the same visual quality.",
          "**Offer sizes with srcset,** as in the example above, so a phone downloads the 640-pixel version, not the desktop one.",
          "**Serve it from a cache close to the visitor.** A [CDN](/blog/cdn-setup-guide) shortens the distance for visitors far from your server.",
        ],
      },
      {
        type: "p",
        text: "Our [image optimization guide](/blog/image-optimization-web) covers formats, compression settings and srcset step by step, so we will not repeat it here. Also check what else downloads at the same time: big scripts and fonts compete with the hero for bandwidth, which is one reason [reducing unused JavaScript](/blog/reduce-unused-javascript) can move LCP.",
      },
      {
        type: "h2",
        id: "fix-slow-ttfb",
        text: "Fix a slow TTFB: get the HTML to the browser faster",
      },
      {
        type: "p",
        text: "Nothing can start until the HTML arrives. Google's target for [Time to First Byte is 0.8 seconds or less](https://web.dev/articles/ttfb), with anything over 1.8 seconds rated poor. If TTFB is most of your LCP, no amount of image work will save you. The usual causes on a small site are pages built from scratch on every visit, a slow or overloaded server, and redirect chains.",
      },
      {
        type: "ul",
        items: [
          "**Turn on page caching,** so the server sends a ready-made page instead of running WordPress and the database for every visitor. Our [website caching guide](/blog/website-caching-guide) explains the layers.",
          "**Remove redirects** from the URLs you link to and advertise: http to https to www to a trailing slash can add a round trip each.",
          "**Look at the hosting.** If TTFB is high even on cached pages, the server itself is slow or overcrowded.",
        ],
      },
      {
        type: "p",
        text: "We cover TTFB diagnosis and fixes in depth in [how to reduce TTFB](/blog/reduce-ttfb).",
      },
      {
        type: "h2",
        id: "fix-element-render-delay",
        text: "Fix a long element render delay: stop blocking the paint",
      },
      {
        type: "p",
        text: "Render delay is the time between \"the image is ready\" (or, for text, \"the HTML is here\") and \"the visitor sees it\". Google lists the main causes: stylesheets or synchronous scripts in the `<head>` that block rendering, the LCP element not being in the page yet because JavaScript has to add it, other code hiding the element, and long tasks keeping the browser busy.",
      },
      {
        type: "h3",
        text: "Render-blocking CSS and scripts",
      },
      {
        type: "p",
        text: "Every stylesheet and non-deferred script in the `<head>` must be downloaded before the browser draws anything. Trim stylesheets you do not need, inline the small amount of CSS the top of the page needs, and add `defer` to scripts. Our guide to [render-blocking resources](/blog/render-blocking-resources) walks through each of those.",
      },
      {
        type: "h3",
        text: "Web fonts when the LCP element is text",
      },
      {
        type: "p",
        text: "If your LCP element is a headline in a custom font, the browser may hide the text until the font arrives. Use a `font-display` value other than `auto` or `block`, so the text shows straight away. Google's [font best practices](https://web.dev/articles/font-best-practices) explain the trade-off: `swap` shows a fallback font and swaps when the web font arrives, while `optional` waits at most about 100 ms and skips the web font if it is late, which avoids a layout shift.",
      },
      {
        type: "code",
        lang: "css",
        code: "@font-face {\n  font-family: \"Brand Sans\";\n  src: url(\"/fonts/brand-sans.woff2\") format(\"woff2\");\n  font-display: swap;\n}",
      },
      {
        type: "p",
        text: "Fewer font files help too. Each weight and style is a separate download. Our post on [fonts, scripts and embeds slowing your site](/blog/fonts-scripts-and-embeds-slowing-your-site) shows how to audit them.",
      },
      {
        type: "h3",
        text: "Hidden heroes and animations",
      },
      {
        type: "p",
        text: "A common cause on modern themes: the hero headline or image starts invisible and fades or slides in with a JavaScript animation. LCP is not recorded until the element is visible, so a one-second entrance animation adds about a second of render delay. Show the above-the-fold content immediately and keep animations for content further down.",
      },
      {
        type: "h3",
        text: "Client-side rendering",
      },
      {
        type: "p",
        text: "If the page source is mostly an empty container and a script, the browser has to download and run JavaScript before your content exists. Google calls a long gap between TTFB and first paint a classic sign of client-side rendering, and recommends server-side rendering or prerendering so the content is in the initial HTML. This is common on sites built with AI builders and single-page app frameworks; our article on [AI-built websites and Core Web Vitals](/blog/vibe-coded-website-core-web-vitals) looks at it in detail.",
      },
      {
        type: "h2",
        id: "common-mistakes",
        text: "Common LCP mistakes to avoid",
      },
      {
        type: "table",
        head: ["Mistake", "Why it hurts", "Do this instead"],
        rows: [
          ["loading=\"lazy\" on the hero", "The browser waits for layout before it even requests the image", "Remove it from the first big image"],
          ["fetchpriority=\"high\" on every image", "When everything is high priority, nothing is", "Use it on the one LCP image"],
          ["Hero as a CSS background with no preload", "Found only after the CSS loads", "Use an <img>, or preload it"],
          ["Preloading the wrong size or format", "Downloads an extra image", "Match the preload to the real srcset"],
          ["Fade-in animation on the headline", "LCP waits for the element to be visible", "Show it immediately"],
          ["Optimizing images while TTFB is 2 s", "The image could never start in time", "Fix server response and caching first"],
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
          "Clear your site cache (and CDN cache, if you use one) after each change.",
          "Open the page source (right-click, View Page Source) and confirm the hero `<img>` is there, with `fetchpriority=\"high\"` and without `loading=\"lazy\"`.",
          "Re-run PageSpeed Insights on mobile two or three times and compare the LCP breakdown, not just the score. The subpart you worked on should have shrunk.",
          "Check the page on a real phone on mobile data. The main image and headline should appear quickly and not jump.",
          "Watch the field data over the next few weeks. It covers a rolling 28-day window, so real-visitor improvements show up gradually.",
        ],
      },
      {
        type: "p",
        text: "For a sense of what \"fast enough\" means for your kind of site, see [what is a good website load time](/blog/good-website-load-time). For a broader WordPress plan, work through [how to speed up WordPress](/blog/speed-up-wordpress).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Why is my LCP different on mobile and desktop?" },
      {
        type: "p",
        text: "The mobile test simulates a slower phone and connection, and the layout is different, so the LCP element itself can change. A hero image that is the LCP element on desktop may be pushed down on mobile, making a headline the LCP element instead. Always check the element separately for each.",
      },
      { type: "h3", text: "Why does PageSpeed Insights say my LCP is fine but the lab test says it is slow?" },
      {
        type: "p",
        text: "The field data comes from real Chrome visitors over 28 days; the lab test is one simulated load on a throttled phone. If your field LCP passes, your visitors are mostly fine, and the lab result is a hint about where to improve, not an emergency.",
      },
      { type: "h3", text: "Should I preload my hero image if it is already an img tag?" },
      {
        type: "p",
        text: "Usually not. An `<img>` in the HTML is found early anyway, and `fetchpriority=\"high\"` on it gives the priority boost. Preload is for images the browser cannot see in the HTML, such as CSS backgrounds or images added by JavaScript.",
      },
      { type: "h3", text: "Does a caching plugin fix LCP?" },
      {
        type: "p",
        text: "Caching cuts TTFB, which is one of the four parts, so it often helps a lot. It does not fix a lazy-loaded hero, an oversized image or a fade-in animation. Use the breakdown to see which part is left after caching is on.",
      },
      { type: "h3", text: "Is a lower LCP always better?" },
      {
        type: "p",
        text: "Once you are comfortably under 2.5 seconds for real visitors, further gains matter less than other work, such as INP, content and conversions. Get into the green on mobile, keep it there, and move on.",
      },
      {
        type: "h2",
        id: "next-steps",
        text: "Next steps",
      },
      {
        type: "p",
        text: "Pick the page most visitors land on and run it through PageSpeed Insights on mobile. Write down the LCP element and the largest of the four subparts. Fix that one thing, re-test, and only then move to the next. Take a backup before theme or plugin changes, so a broken layout is a quick rollback.",
      },
      {
        type: "p",
        text: "If the breakdown points at the server, Serverlys [web hosting](/hosting) runs cPanel on LiteSpeed servers with NVMe storage, free LiteSpeed caching and the LiteSpeed Website Cache, and our [WordPress hosting](/wordpress-hosting) is set up for WordPress from the start. Every plan includes [daily backups](/daily-backups), and if your site is elsewhere we move it with a [free migration](/migrations). If the theme is the problem, our [website design](/website-design) team can rebuild the top of the page to load lean, and [support](/support) is there by email or chat.",
      },
    ],
  },
];
