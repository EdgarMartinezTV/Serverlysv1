/**
 * One article published 2026-12-08 (Performance).
 *
 *   · lazy-loading-images
 *                         "lazy loading images", "what is lazy loading",
 *                         "loading lazy", "lazy load images wordpress",
 *                         "should i lazy load hero image", "lazy load
 *                         youtube embed". What lazy loading is, how to use
 *                         native loading="lazy" safely, and the one mistake
 *                         that makes it backfire (lazy-loading the hero/LCP
 *                         image). Deep dives already exist and are linked, not
 *                         repeated: image-optimization-web (formats, sizes),
 *                         core-web-vitals-for-small-sites (LCP/CLS),
 *                         fonts-scripts-and-embeds-slowing-your-site
 *                         (facades in general), why-is-my-website-slow,
 *                         google-pagespeed-score, website-caching-guide,
 *                         speed-up-wordpress. The question is the first H2 and
 *                         is answered in its first two sentences (reel method).
 *
 * Core Web Vitals thresholds (LCP 2.5 s, CLS 0.1) match
 * core-web-vitals-for-small-sites. WordPress behaviour is stated only at the
 * level of the core release notes: 5.5 lazy-loads images by default, 5.7 adds
 * iframes, 5.9 stops lazy-loading the first content image, 6.3 adds
 * fetchpriority="high" to the image it judges to be the main one. LiteSpeed
 * Cache settings are named generically (menu labels vary by version).
 * Serverlys facts: "FREE LiteSpeed Caching", "LiteSpeed Website Cache",
 * "FREE cPanel", "FREE Daily Backups", "FREE Website Migration" = INCLUDES in
 * src/data/pricing.ts; WordPress hosting "LiteSpeed caching" =
 * src/data/products.ts (wordpress summary). No invented stats, no competitor,
 * no price, no plan limits.
 */
import type { Article } from "./types";

export const batch20261208Performance: readonly Article[] = [
  {
    slug: "lazy-loading-images",
    title: "Lazy loading images: what it is and how to use it without slowing your site",
    seoTitle: "Lazy loading images: how to use it the right way",
    description:
      "Lazy loading makes images and embeds load only when visitors scroll to them. Here is how to turn it on, which image you must never lazy-load, and how to check it works.",
    category: "Performance",
    published: "2026-12-08",
    body: [
      {
        type: "p",
        text: "A typical small business home page has a big photo at the top, then a gallery, a few team pictures, a map and maybe a video further down. Most visitors never scroll to the bottom, yet without lazy loading their phone downloads every one of those files the moment the page opens, and the part they are actually looking at has to wait in line.",
      },
      {
        type: "p",
        text: "Lazy loading fixes that with one small HTML attribute, and most WordPress sites already have it switched on. But used in the wrong place it makes a page **slower**, not faster. This guide explains what lazy loading does, the one image you should never lazy-load, and how to check your own site in a few minutes.",
      },
      { type: "h2", id: "what-is-lazy-loading", text: "What is lazy loading?" },
      {
        type: "p",
        text: "Lazy loading tells the browser to wait before downloading an image or embed until the visitor scrolls close to it, instead of fetching everything as soon as the page opens. The content near the top loads first and faster, and files the visitor never scrolls to are never downloaded at all.",
      },
      {
        type: "p",
        text: "It does not make any single image smaller or quicker. It changes the **order** things load in, so the browser spends its first seconds on what the visitor can see. That is why it pairs with, rather than replaces, properly sized and compressed images, which our [image optimization guide](/blog/image-optimization-web) covers.",
      },
      { type: "h2", id: "how-to-add-it", text: "How to lazy-load images and iframes" },
      {
        type: "p",
        text: "Modern browsers support lazy loading natively, so you do not need a script or plugin to get it. Add `loading=\"lazy\"` to an image or an iframe (the box used for YouTube videos, maps and many widgets):",
      },
      {
        type: "code",
        lang: "html",
        code: "<img src=\"/images/team.webp\" alt=\"Our team at the shop\"\n     width=\"800\" height=\"533\" loading=\"lazy\">\n\n<iframe src=\"https://www.google.com/maps/embed?pb=...\"\n        width=\"600\" height=\"400\" loading=\"lazy\"\n        title=\"Map to our shop\"></iframe>",
      },
      {
        type: "p",
        text: "The browser decides exactly when to start each download. It usually starts a little before the image scrolls into view, so on a normal connection the visitor rarely sees an empty space. Browsers that do not understand the attribute simply ignore it and load the image normally, so adding it is safe.",
      },
      {
        type: "callout",
        title: "Older lazy-load scripts",
        text: "Many sites built a few years ago use a JavaScript library that swaps a `data-src` for the real `src` as you scroll. These still work, but they depend on a script running first and can hide images from tools that do not run JavaScript. If your theme or plugin offers native lazy loading, prefer it.",
      },
      { type: "h2", id: "never-lazy-load-the-hero", text: "The one image you should never lazy-load" },
      {
        type: "p",
        text: "Do **not** lazy-load the main image at the top of the page: the hero banner, the first product photo, the large picture visitors see before they scroll. A lazy image is deliberately held back until the browser has worked out the page layout, so the most important picture ends up starting late.",
      },
      {
        type: "p",
        text: "That image is very often the page's **Largest Contentful Paint** (LCP), the Core Web Vital that measures how long the main content takes to appear. Google's threshold for a good LCP is 2.5 seconds or less, and a lazy-loaded hero is one of the most common reasons a page misses it. Our [Core Web Vitals guide](/blog/core-web-vitals-for-small-sites) explains the three measurements.",
      },
      {
        type: "p",
        text: "For that top image, do the opposite: leave out `loading=\"lazy\"` and add `fetchpriority=\"high\"`, which tells the browser to fetch it ahead of less important files:",
      },
      {
        type: "code",
        lang: "html",
        code: "<img src=\"/images/hero-storefront.webp\" alt=\"Our storefront on Main Street\"\n     width=\"1600\" height=\"900\" fetchpriority=\"high\">",
      },
      {
        type: "p",
        text: "Use `fetchpriority=\"high\"` on one image per page, two at most. If everything is marked high priority, nothing is.",
      },
      {
        type: "table",
        head: ["Where the image is", "loading", "fetchpriority"],
        rows: [
          ["Main hero or first large image, visible without scrolling", "Leave it out (loads normally)", "high"],
          ["Logo and small icons in the header", "Leave it out", "Leave it out"],
          ["Anything below the first screen on a phone", "lazy", "Leave it out"],
          ["YouTube, maps and other iframes further down", "lazy (or a facade, see below)", "Leave it out"],
        ],
      },
      {
        type: "p",
        text: "\"Visible without scrolling\" means on a **phone**, not just on your desktop monitor. A photo that sits halfway down a wide screen may fill the first screen on a mobile, so check both.",
      },
      { type: "h2", id: "width-and-height", text: "Always set width and height to stop layout shift" },
      {
        type: "p",
        text: "When an image loads late, the browser has to make room for it. If it does not know the image's size in advance, the text below jumps down the moment the picture arrives, and visitors tap the wrong button or lose their place. That jumping is measured by **Cumulative Layout Shift** (CLS), where Google counts 0.1 or less as good.",
      },
      {
        type: "p",
        text: "Lazy loading makes this more likely, because more images arrive after the page is already on screen. The fix is simple: give every image `width` and `height` attributes that match its real proportions, as in the examples above. The browser then reserves the right amount of space before the file arrives. Your stylesheet can still make the image responsive with `max-width: 100%` and `height: auto`; the attributes only tell the browser the shape.",
      },
      { type: "h2", id: "lazy-load-youtube-and-maps", text: "Lazy loading YouTube videos and maps" },
      {
        type: "p",
        text: "Embedded videos and maps are often the heaviest things on a page, because they pull in the provider's own player or map code, not just a picture. Adding `loading=\"lazy\"` to the iframe helps when the embed is further down the page, since nothing loads until the visitor gets near it.",
      },
      {
        type: "p",
        text: "A **facade** goes further. Instead of the real player, the page shows a still image with a play button, and the actual YouTube player loads only when someone clicks it. Visitors who never press play never download the player at all. Many WordPress video and performance plugins offer this as an option, often called \"click to load\" or \"replace YouTube iframe with preview image\". For a map, a static picture of the location linked to the full map works the same way.",
      },
      {
        type: "p",
        text: "If the video is the first thing on the page, treat its preview image like a hero: do not lazy-load it. Our guide to [fonts, scripts and embeds](/blog/fonts-scripts-and-embeds-slowing-your-site) covers chat widgets, social feeds and other embeds that need the same treatment.",
      },
      { type: "h2", id: "wordpress", text: "Lazy loading in WordPress" },
      {
        type: "p",
        text: "If your site runs on a current version of WordPress, lazy loading is already on. WordPress has added it for you in stages:",
      },
      {
        type: "ul",
        items: [
          "**WordPress 5.5** began adding `loading=\"lazy\"` to images in posts and pages automatically.",
          "**WordPress 5.7** extended it to iframes, such as embedded videos.",
          "**WordPress 5.9** stopped lazy-loading the first image in the content, so the top picture is not held back.",
          "**WordPress 6.3** also adds `fetchpriority=\"high\"` to the image it judges most likely to be the main one.",
        ],
      },
      {
        type: "p",
        text: "WordPress decides which image is \"first\" from the page's structure, and some themes and page builders put the hero image somewhere it does not expect, for example as a CSS background or inside a slider. So even on WordPress, check your own pages with the steps below rather than assuming. Slider plugins are a frequent cause: the first slide is the hero, but the plugin lazy-loads every slide.",
      },
      {
        type: "callout",
        title: "One lazy loader, not three",
        text: "WordPress core, your theme, an image plugin and a caching plugin can each offer lazy loading. Leave it on in one place only. Stacking them adds scripts, can hide images entirely, and makes the hero problem much harder to track down.",
      },
      { type: "h3", text: "LiteSpeed Cache lazy-load settings" },
      {
        type: "p",
        text: "On a LiteSpeed server, the free LiteSpeed Cache plugin for WordPress has its own media settings under **Page Optimization**. The names can vary a little between plugin versions, but you will typically find:",
      },
      {
        type: "ul",
        items: [
          "**Lazy Load Images** and **Lazy Load Iframes**: the plugin's own lazy loader. If you turn these on, it handles what WordPress core would otherwise do.",
          "**An exclude list for lazy loading**: add your hero image's file name or CSS class here so it always loads straight away.",
          "**Add Missing Sizes**: fills in width and height on images that lack them, which helps with layout shift.",
        ],
      },
      {
        type: "p",
        text: "After changing any of these, purge the cache and check the page again, since the old copy may still be served. Our [website caching guide](/blog/website-caching-guide) and [WordPress speed guide](/blog/speed-up-wordpress) cover the rest of the plugin.",
      },
      { type: "h2", id: "how-to-check", text: "How to check lazy loading is working" },
      {
        type: "ol",
        items: [
          "**Run PageSpeed Insights.** Paste your page into [PageSpeed Insights](https://pagespeed.web.dev) and look in the diagnostics for anything about the Largest Contentful Paint image, such as a warning that it was lazily loaded or should have high fetch priority. Layout shift warnings point at images missing width and height. Our guide to the [PageSpeed score](/blog/google-pagespeed-score) explains the report.",
          "**Watch the Network tab.** In Chrome, press F12, open **Network**, choose the **Img** filter and reload the page without scrolling. Only the images near the top should appear. Now scroll slowly: the rest should appear in the list as you go.",
          "**Inspect the hero image.** Right-click the main image, choose **Inspect**, and read its tag. It should not say `loading=\"lazy\"`, and ideally it says `fetchpriority=\"high\"`. If it is a CSS background, it will not appear as an `img` tag at all, which is itself a clue that the browser finds it late.",
          "**Test on a phone.** Open the page on mobile data and scroll quickly. Brief blank spaces that fill in are normal; text jumping around is not.",
        ],
      },
      {
        type: "p",
        text: "If the page is still slow after this, lazy loading is probably not the problem. Our guide to [why a website is slow](/blog/why-is-my-website-slow) helps you find the real cause.",
      },
      { type: "h2", id: "serverlys", text: "Lazy loading on Serverlys hosting" },
      {
        type: "p",
        text: "Serverlys [hosting](/hosting) includes free LiteSpeed caching and the LiteSpeed Website Cache, so the LiteSpeed Cache plugin and its lazy-load and media settings are available for your WordPress site. Our [WordPress hosting](/wordpress-hosting) comes with LiteSpeed caching set up for WordPress. Every plan includes cPanel and [daily backups](/daily-backups), so you can try a lazy-load setting and roll back if a page breaks.",
      },
      {
        type: "p",
        text: "If you want your site moved to us first, [free migrations](/migrations) are included. If a page builder or slider is fighting you, our [website design](/website-design) team can rebuild the page around a fast hero, and [support](/support) can help if you are not sure which setting is doing what.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Does lazy loading hurt SEO?" },
      {
        type: "p",
        text: "Not when it uses the native `loading=\"lazy\"` attribute, because the image is still a normal `img` tag that search engines can find. The real SEO risk is lazy-loading the main image, which slows Largest Contentful Paint. Older script-based lazy loaders that hide the image address until scrolling can make images harder to discover, which is another reason to prefer the native attribute.",
      },
      { type: "h3", text: "Should I lazy-load every image on the page?" },
      {
        type: "p",
        text: "No. Lazy-load images below the first screen on a phone, and leave the hero, the logo and anything else visible straight away loading normally. Give the main image `fetchpriority=\"high\"`.",
      },
      { type: "h3", text: "Why does PageSpeed say my LCP image was lazily loaded?" },
      {
        type: "p",
        text: "Your theme, a slider or a plugin is adding `loading=\"lazy\"` to the main image at the top. Find which one by inspecting the image tag, then exclude that image in the plugin's lazy-load settings or turn off lazy loading for the slider's first slide.",
      },
      { type: "h3", text: "Does lazy loading work on background images?" },
      {
        type: "p",
        text: "Not with `loading=\"lazy\"`: the attribute only works on `img` and `iframe` tags. Some plugins lazy-load CSS background images with a script. For a hero, a real `img` tag is usually better than a background, because the browser can find it early and you can mark it high priority.",
      },
      { type: "h3", text: "Do I still need to compress images if I use lazy loading?" },
      {
        type: "p",
        text: "Yes. Lazy loading only delays the download; a 5 MB photo is still 5 MB when it finally loads, and the hero image is never lazy-loaded at all. Resize and compress first, then lazy-load what sits further down.",
      },
    ],
  },
];
