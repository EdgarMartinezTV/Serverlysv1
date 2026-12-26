/**
 * One article published 2026-12-26 (Performance).
 *
 *   · fix-cumulative-layout-shift
 *                         "cumulative layout shift", "how to fix cls", "what
 *                         causes layout shift", "cls wordpress", "layout shift
 *                         culprits" (estimated targets, volumes not verified).
 *                         Sibling of improve-largest-contentful-paint: what
 *                         CLS is, how to find the shifting element, then one
 *                         fix per cause (images, ads and embeds, banners,
 *                         fonts, animations), WordPress steps, lab vs field.
 *
 * Linked, not repeated:
 *   - core-web-vitals-guide (all three metrics), improve-largest-contentful-
 *     paint, google-pagespeed-score, image-optimization-web,
 *     lazy-loading-images, fonts-scripts-and-embeds-slowing-your-site,
 *     wordpress-staging-site, speed-up-wordpress.
 *
 * External facts (checked 2026-12-26):
 *   - Definition, good ≤ 0.1, poor > 0.25, 75th percentile, session windows
 *     (gaps under 1 s, 5 s maximum), impact × distance fraction, 500 ms
 *     input exclusion which does NOT cover scrolling: web.dev/articles/cls
 *   - Image dimensions, aspect-ratio, height:auto, min-height for late
 *     content, removing space also shifts, top/left vs transform,
 *     font-display:optional, size-adjust and override descriptors, bfcache:
 *     web.dev/articles/optimize-cls
 *   - The element before the shifted one is the likeliest cause; tiny 1-2 px
 *     shifts hint at fonts or CSS; Layout Shift Regions:
 *     web.dev/articles/debug-layout-shifts
 *   - "Layout shift culprits" insight and its labels Injected iframe, Web
 *     font, Animation, Unsized image element, Worst cluster:
 *     github.com/ChromeDevTools/devtools-frontend, CLSCulprits.ts
 *   - Live local CLS in the Performance panel:
 *     developer.chrome.com/docs/devtools/performance/overview
 *   - Lab CLS covers only above-the-fold shifts during load:
 *     web.dev/articles/lab-and-field-data-differences
 *   - Ad slots: min-height, media queries, largest size safest, collapsing
 *     shifts: developers.google.com/publisher-tag/guides/minimize-layout-shift
 *   - Cookie notices: web.dev/articles/cookie-notice-best-practices
 *   - size-adjust support (Chrome/Edge/Firefox 92, Safari 17):
 *     web.dev/articles/css-size-adjust
 *   - WordPress 5.5+ back-fills width/height only for media library images
 *     whose tag has the wp-image-ID class:
 *     make.wordpress.org/core/2020/07/14/lazy-loading-images-in-5-5/
 *   - LiteSpeed Cache Add Missing Sizes, Responsive Placeholder, Load CSS
 *     Asynchronously: docs.litespeedtech.com/lscache/lscwp/pageopt/
 *   - PageSpeed Insights 28-day period, origin fallback:
 *     developers.google.com/speed/docs/insights/v5/about
 *
 * Serverlys facts: LiteSpeed servers, free LiteSpeed caching, daily backups
 * (src/data/pricing.ts INCLUDES). No price quoted, so no plan screenshot.
 * All example figures, files and names are fictional.
 */
import type { Article } from "./types";

export const batch20261226Performance: readonly Article[] = [
  {
    slug: "fix-cumulative-layout-shift",
    title: "Cumulative Layout Shift (CLS): how to find what moves and fix it",
    seoTitle: "How to fix Cumulative Layout Shift (CLS)",
    description:
      "What Cumulative Layout Shift measures, how to find the element that moves, and how to fix images, ads, fonts, banners and animations that cause it.",
    category: "Performance",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "Cumulative Layout Shift (CLS) measures how much visible content jumps around unexpectedly while someone uses your page. A good score is **0.1 or less**. You fix it by finding the element that moves, working out what pushed it, and reserving space for that thing before it arrives.",
      },
      {
        type: "p",
        text: "On most small-business sites the culprit is one of five things: images without dimensions, ads or embeds, web fonts, a banner inserted at the top, or an animation that moves the layout. This guide shows you how to tell which one you have, then gives the fix for each.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Run the page through PageSpeed Insights and open Layout shift culprits. Give every image a width and height. Set a minimum height on ad, map and video containers. Overlay cookie notices instead of pushing the page down. Match your fallback font to your web font. Animate with transform. If the lab score is fine but real visitors have a poor score, scroll and tap through the page yourself, because the shift happens after loading.",
      },
      { type: "h2", id: "what-is-a-good-cls-score", text: "What is a good CLS score?" },
      {
        type: "p",
        text: "Google's [CLS definition](https://web.dev/articles/cls) sets the thresholds below. They apply at the 75th percentile of page loads, with mobile and desktop judged separately, so at least three in four visits need to be good.",
      },
      {
        type: "table",
        head: ["CLS for real visitors", "Rating"],
        rows: [
          ["0.1 or less", "Good"],
          ["Over 0.1 up to 0.25", "Needs improvement"],
          ["Over 0.25", "Poor"],
        ],
      },
      { type: "h3", text: "How the number is calculated" },
      {
        type: "p",
        text: "CLS is a score, not a time. Each shift is the **impact fraction** (how much of the screen was affected) multiplied by the **distance fraction** (how far things moved, relative to the screen's larger dimension). Imagine a phone screen 800 pixels tall, full of content. An 80-pixel banner drops in at the top and pushes everything down. The whole screen is affected (1.0) and it moved a tenth of the height (0.1), so the shift scores 1.0 × 0.1 = **0.1**. One small banner has used your entire budget.",
      },
      {
        type: "p",
        text: "Shifts that happen close together are grouped into bursts: less than a second between each shift, and at most five seconds in total. Your CLS is the worst burst, not the sum of every shift on the page.",
      },
      {
        type: "p",
        text: "Shifts within 500 milliseconds of a tap, click or key press are excluded, so an accordion that opens when tapped is fine. **Scrolling does not count as that kind of input.** Content that jumps while somebody scrolls still hurts your score.",
      },
      { type: "h2", id: "find-the-shifting-element", text: "Step 1: find the element that shifts" },
      { type: "h3", text: "Start with PageSpeed Insights" },
      {
        type: "ol",
        items: [
          "Run the page in [PageSpeed Insights](https://pagespeed.web.dev/) and stay on the **Mobile** tab.",
          "Read the real-visitor CLS at the top, if there is one. Then compare the lab CLS further down.",
          "Open the **Layout shift culprits** insight. It lists the shifts it caught and, where it can, a likely cause such as an unsized image, an injected iframe, a web font or an animation.",
        ],
      },
      { type: "h3", text: "Then watch it happen in Chrome" },
      {
        type: "ol",
        items: [
          "Open the page in Chrome, right-click, choose **Inspect** and open the **Performance** panel. It [shows your local CLS live](https://developer.chrome.com/docs/devtools/performance/overview).",
          "Set the device toolbar to a phone size, and slow the network so late items arrive visibly late.",
          "Reload, then scroll slowly to the bottom, open the menu and dismiss any notice. Watch for the moment the number rises.",
          "Record a trace with the record-and-reload button. Click an entry in the **Layout shifts** track to see its score and the elements that moved.",
          "For a quick visual check, open the **Rendering** tools and turn on **Layout Shift Regions**. Areas that move flash as they shift. Avoid this if flashing affects you.",
        ],
      },
      { type: "h3", text: "The element that moved is usually the victim" },
      {
        type: "p",
        text: "The tools name what moved, not always what pushed it. If your \"Book now\" button shifted, the button is probably innocent. Google's [layout shift debugging guide](https://web.dev/articles/debug-layout-shifts) suggests looking first at the element immediately before it on the page. Size is a clue too: a large downward jump usually means something was inserted above, while a one or two pixel nudge often points to a font or conflicting CSS.",
      },
      {
        type: "table",
        head: ["What you see", "Likely cause", "Go to"],
        rows: [
          ["Text drops when a photo appears", "Image without dimensions", "Images"],
          ["A gap opens mid-article", "Ad, map, video or review widget", "Ads and embeds"],
          ["The entire page slides down", "Cookie notice or promo bar", "Banners"],
          ["Text reflows slightly, lines wrap differently", "Web font swapping in", "Web fonts"],
          ["The shift happens on scroll", "Lazy-loaded item or sticky header", "Images, or Animations"],
        ],
      },
      { type: "h2", id: "fix-images", text: "Fix images without dimensions" },
      {
        type: "p",
        text: "If the browser does not know an image's shape, it reserves no height and shoves the text down when the file arrives. Put the image's `width` and `height` in the HTML. The browser uses them to work out the aspect ratio, and your CSS can still make the image responsive:",
      },
      {
        type: "code",
        lang: "html",
        code: "<img src=\"/images/kitchen-960.webp\"\n     width=\"960\" height=\"640\"\n     alt=\"Finished kitchen with oak cabinets\">\n\n<style>\n  img { max-width: 100%; height: auto; }\n</style>",
      },
      {
        type: "ul",
        items: [
          "The numbers must match the image's real proportions. They do not have to match the size on screen.",
          "Keep `height: auto` in the CSS, or the image can look stretched on small screens.",
          "With `srcset`, use the same proportions for every size. A square phone crop and a wide desktop crop need separate handling.",
          "For image slots filled by a script, set `aspect-ratio: 3 / 2` (or your own shape) on the container.",
          "Sliders and galleries need a fixed ratio on the outer box, so it does not collapse and expand as slides load.",
        ],
      },
      {
        type: "p",
        text: "Lazy loading is not a cause by itself, but a lazy image without dimensions shifts the page in the middle of a scroll. Our [lazy loading guide](/blog/lazy-loading-images) explains where to use it, and [image optimization for the web](/blog/image-optimization-web) covers sizes and formats.",
      },
      { type: "h2", id: "fix-ads-and-embeds", text: "Fix ads, maps, videos and other embeds" },
      {
        type: "p",
        text: "Third-party content arrives late and often decides its own height. Reserve the space on the container. For a video or map, use a ratio. For an ad, Google's [publisher guidance](https://developers.google.com/publisher-tag/guides/minimize-layout-shift) recommends `min-height`, with different values for different screens:",
      },
      {
        type: "code",
        lang: "css",
        code: ".video-embed iframe {\n  width: 100%;\n  height: auto;\n  aspect-ratio: 16 / 9;\n}\n\n.ad-slot { min-height: 250px; }\n\n@media (min-width: 900px) {\n  .ad-slot { min-height: 90px; }\n}",
      },
      {
        type: "ul",
        items: [
          "If a slot accepts several ad sizes, reserving the largest is the surest way to stop shifts. The price is some blank space when a smaller ad fills it.",
          "Do not collapse an empty slot. Removing reserved space moves the page just as adding content does. Show a placeholder.",
          "Move variable-height items, such as review feeds and social posts, further down the page. An item near the top displaces more content.",
          "For booking forms and chat widgets, measure the finished height on a phone and use that as the container's minimum.",
        ],
      },
      {
        type: "p",
        text: "Before you tune an embed, ask whether it earns its place. Our post on [fonts, scripts and embeds slowing your site](/blog/fonts-scripts-and-embeds-slowing-your-site) shows how to audit them.",
      },
      { type: "h2", id: "fix-banners", text: "Fix banners injected at the top" },
      {
        type: "p",
        text: "Google calls top-of-screen cookie notices [a very common source of layout shift](https://web.dev/articles/cookie-notice-best-practices). Sale bars, app prompts and \"holiday hours\" strips behave the same way when a script adds them after the page has been drawn. You have three good options:",
      },
      {
        type: "ol",
        items: [
          "**Overlay it.** Fix the notice to the bottom of the screen, or use a modal. It sits above the content and pushes nothing.",
          "**Put it in the page from the start.** If every visitor sees the sale bar, include it in the HTML the server sends rather than adding it with JavaScript.",
          "**Reserve its height.** If it must load late at the top, keep a container of the right height there from the start.",
        ],
      },
      {
        type: "code",
        lang: "css",
        code: ".cookie-notice {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 1000;\n}",
      },
      {
        type: "p",
        text: "Check that the overlay does not cover your main button on a phone. Test in a private window, where the notice has not been dismissed.",
      },
      { type: "h2", id: "fix-web-fonts", text: "Fix shifts caused by web fonts" },
      {
        type: "p",
        text: "While your brand font downloads, the browser may show a fallback such as Arial. If the two have different widths or line heights, text rewraps when the real font appears. There are three ways to reduce that, and they work together:",
      },
      {
        type: "ul",
        items: [
          "**Make the web font optional where you can.** With `font-display: optional`, it is used only if it is ready in time for the first layout, so there is no late swap. Some first-time visitors will see the fallback.",
          "**Load the main font earlier.** Preload the one or two font files used at the top of the page. Preloading every weight defeats the purpose.",
          "**Match the fallback.** The `size-adjust` setting [scales a fallback font](https://web.dev/articles/css-size-adjust) so it takes up about the same room. It works in Chrome, Edge and Firefox from version 92 and Safari from 17.",
        ],
      },
      {
        type: "code",
        lang: "css",
        code: "@font-face {\n  font-family: \"Brand Sans\";\n  src: url(\"/fonts/brand-sans.woff2\") format(\"woff2\");\n  font-display: swap;\n}\n\n@font-face {\n  font-family: \"Brand Sans Fallback\";\n  src: local(\"Arial\");\n  size-adjust: 104%; /* example: tune this for your font */\n}\n\nbody { font-family: \"Brand Sans\", \"Brand Sans Fallback\", sans-serif; }",
      },
      {
        type: "p",
        text: "The simplest fix is a system font: it needs no download, so it never swaps.",
      },
      { type: "h2", id: "fix-animations", text: "Fix animations and sticky headers" },
      {
        type: "p",
        text: "Animating `top`, `left`, `width`, `height` or margins makes the browser lay the page out again, and what moves can count as a shift. Google's [CLS optimization guide](https://web.dev/articles/optimize-cls) recommends `transform` instead, because a translated element does not push its neighbors:",
      },
      {
        type: "code",
        lang: "css",
        code: "/* Shifts the layout */\n.card:hover { margin-top: -8px; }\n\n/* Moves without shifting anything */\n.card { transition: transform 0.2s; }\n.card:hover { transform: translateY(-8px); }",
      },
      {
        type: "p",
        text: "Sticky headers are a quieter version of the same problem. Some themes switch the header to `position: fixed` after you scroll, which removes it from the page flow and makes everything below jump up. `position: sticky` keeps its space. If the header shrinks on scroll, scale its contents with `transform` rather than changing its height.",
      },
      { type: "h2", id: "fix-cls-in-wordpress", text: "How to fix CLS in WordPress" },
      {
        type: "p",
        text: "Take a backup, or work on a [staging site](/blog/wordpress-staging-site), then go through these in order. Clear the page cache after each change and test in a private window.",
      },
      {
        type: "ol",
        items: [
          "**Check which images lack dimensions.** Since version 5.5, WordPress [adds missing width and height](https://make.wordpress.org/core/2020/07/14/lazy-loading-images-in-5-5/) to content images, but only when the image is in your media library and its tag carries the usual `wp-image` class. Hand-pasted HTML, external images, theme logos and some page builder widgets can miss out.",
          "**Re-insert or resize the offenders.** Replace pasted image code with a normal Image block, and set a size for the logo in the theme settings.",
          "**Use your cache plugin's image setting.** In LiteSpeed Cache, **Add Missing Sizes** fills in dimensions for local images, and **Responsive Placeholder** holds the space while lazy images load. Both are described in [LiteSpeed's page optimization docs](https://docs.litespeedtech.com/lscache/lscwp/pageopt/).",
          "**Be careful with asynchronous CSS.** Loading CSS asynchronously can briefly show an unstyled page, which then snaps into place. If CLS rose after you turned it on, make sure critical CSS is being generated, or turn it off.",
          "**Review plugins that add bars and popups.** Switch cookie, promo and announcement plugins to a bottom or overlay layout.",
          "**Give builder sections a minimum height.** Do this for sliders, maps, form embeds and ad blocks, with a separate phone value.",
          "**Turn off entrance animations at the top of the page.** Check your theme and builder for settings that slide or expand sections on load.",
        ],
      },
      {
        type: "p",
        text: "If you cannot find the source, disable plugins one at a time on staging and re-test. For the wider clean-up, follow [how to speed up WordPress](/blog/speed-up-wordpress).",
      },
      { type: "h2", id: "lab-vs-field", text: "Why lab and field CLS disagree" },
      {
        type: "p",
        text: "CLS is the metric where a perfect lab score most easily hides a real problem. A lab test loads the page and leaves. Google explains that [lab CLS covers only shifts above the fold during loading](https://web.dev/articles/lab-and-field-data-differences), while field CLS covers the whole visit.",
      },
      {
        type: "table",
        head: ["Pattern", "What it usually means", "What to do"],
        rows: [
          ["Lab good, field poor", "Shifts happen on scroll, after a delay, or only for some visitors", "Scroll and interact with the live CLS reading open"],
          ["Lab poor, field good", "The test hits something most visitors avoid, such as a first-visit notice or an uncached font", "Fix it, but it is less urgent"],
          ["Both poor", "A shift during loading that most people see", "Start with the top culprit in the report"],
          ["No field data", "Too few visits in Google's dataset", "Use the lab result and test on a real phone"],
        ],
      },
      {
        type: "p",
        text: "Check whether the field figure is for this page or for the whole site. PageSpeed Insights [falls back to site-wide data](https://developers.google.com/speed/docs/insights/v5/about) when one page has too few visits, so the problem may be on another page. The figure covers the previous 28 days, which means a fix made today takes weeks to show fully. See our [Google PageSpeed score guide](/blog/google-pagespeed-score).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is a CLS of 0 possible?" },
      {
        type: "p",
        text: "Yes, if nothing on the page moves unexpectedly. You do not need to chase it, though: 0.1 or less for at least 75% of visits is rated good.",
      },
      { type: "h3", text: "Why is my CLS worse on mobile than on desktop?" },
      {
        type: "p",
        text: "A phone screen is smaller, so the same 80-pixel banner moves a larger share of what the visitor can see. Slower connections also make images, fonts and ads arrive later.",
      },
      { type: "h3", text: "Does lazy loading cause layout shift?" },
      {
        type: "p",
        text: "Not when the space is reserved. A lazy-loaded image or iframe with a width and height, or a container with a set ratio, loads into a gap that is already there. Without those, it pushes content down as the visitor scrolls.",
      },
      { type: "h3", text: "Will better hosting fix CLS?" },
      {
        type: "p",
        text: "Rarely by itself. CLS comes from how the page is built, so an unsized image shifts the layout on any server. Faster hosting helps with loading metrics such as Largest Contentful Paint.",
      },
      { type: "h3", text: "How long until Google shows my improved CLS?" },
      {
        type: "p",
        text: "Lab results change as soon as the fix is live and caches are cleared. Field data covers a rolling 28-day period, so expect the real-visitor score to improve gradually over about four weeks.",
      },
      { type: "h2", id: "what-to-do-next", text: "What to do next" },
      {
        type: "p",
        text: "Pick your busiest page, open it on a phone in a private window and scroll slowly from top to bottom. Note the first thing that jumps, find what sits above it, and fix that one item before you test again. Then look at your other templates, such as product, post and contact pages, since one template fix usually covers every page that uses it.",
      },
      {
        type: "p",
        text: "Once the page holds still, move on to loading speed with [how to improve Largest Contentful Paint](/blog/improve-largest-contentful-paint), or see how the metrics fit together in the [Core Web Vitals guide](/blog/core-web-vitals-guide). If you run WordPress, Serverlys [WordPress hosting](/wordpress-hosting) includes LiteSpeed caching, and [daily backups](/daily-backups) give you a way back if a theme change goes wrong. If the theme itself is the problem, our [website design](/website-design) team can rebuild it.",
      },
    ],
  },
];
