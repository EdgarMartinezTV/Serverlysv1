/**
 * One article published 2026-12-07 (Performance).
 *
 *   · why-is-my-website-slow
 *                         "why is my website slow", "website loading slow",
 *                         "why is my site so slow", "slow website fix". A
 *                         diagnostic hub: how to tell WHAT is slow, then the
 *                         common causes in rough order of likelihood with the
 *                         fix for each. The deep dives already exist and are
 *                         linked, not repeated: image-optimization-web,
 *                         speed-up-wordpress, website-caching-guide,
 *                         reduce-ttfb, 503-service-unavailable-error,
 *                         how-much-hosting-do-you-need,
 *                         fonts-scripts-and-embeds-slowing-your-site,
 *                         php-8-2-end-of-life-update-php-version,
 *                         google-pagespeed-score, core-web-vitals-for-small-sites.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences (reel method).
 *
 * Core Web Vitals thresholds (LCP 2.5 s, INP 200 ms, CLS 0.1) match
 * core-web-vitals-for-small-sites. The 0.8 s TTFB figure is web.dev's
 * published rough guide. Resource Usage = CloudLinux page in our cPanel
 * (checked for the 503 post, 2026-12-04). External tools are real and free:
 * PageSpeed Insights (pagespeed.web.dev), Query Monitor (WordPress plugin).
 * No invented stats, no competitor, no price, no plan limits.
 */
import type { Article } from "./types";

export const batch20261207Performance: readonly Article[] = [
  {
    slug: "why-is-my-website-slow",
    title: "Why is my website slow? How to find the cause and fix it",
    seoTitle: "Why is my website slow? Find the cause and fix it",
    description:
      "A slow website usually comes down to huge images, too many plugins or scripts, no caching or a slow server. Here is how to find which one, and the fix for each.",
    category: "Performance",
    published: "2026-12-07",
    body: [
      {
        type: "p",
        text: "You open your own website and wait. The page stays white, the photos appear one strip at a time, or the menu takes a second to respond when you tap it. Customers notice the same thing, and many of them do not wait: they go back to the search results and pick the next business.",
      },
      {
        type: "p",
        text: "The good news is that a slow website is rarely a mystery. A handful of causes are behind almost every case, and free tools can tell you which one is yours in a few minutes. This guide shows you how to measure the problem first, then walks through the usual causes in the order they tend to turn up, with the fix for each.",
      },
      {
        type: "h2",
        id: "why-is-my-website-slow",
        text: "Why is my website so slow?",
      },
      {
        type: "p",
        text: "Most slow websites are slow for one of a few reasons: images that are far bigger than they need to be, too many plugins and outside scripts, no caching, or a server that takes too long to answer because it is overloaded or out of resources. Run your page through Google's free PageSpeed Insights and test it on a second device to see which of these it is before you change anything.",
      },
      {
        type: "p",
        text: "Measuring first matters because the fixes are very different. Compressing photos does nothing for a server that is hitting its limits, and a faster server does nothing for a page that downloads ten megabytes of images. Five minutes of testing saves hours of guessing.",
      },
      { type: "h2", id: "how-to-tell-what-is-slow", text: "Step 1: Find out what is actually slow" },
      { type: "h3", text: "Check it is not just your connection" },
      {
        type: "p",
        text: "Before blaming the website, rule out your own setup. Open the site on your phone with Wi-Fi turned off, so it uses mobile data, and ask someone in another location to try it too. If it is fast everywhere except your office, the problem is your internet connection or your computer, not the site. If it is slow everywhere, keep going. If it is fast in a private window but slow in your normal browser, an extension is the likely culprit. If it does not load at all, see [how to tell if your website is down](/blog/is-my-website-down).",
      },
      { type: "h3", text: "Run PageSpeed Insights" },
      {
        type: "p",
        text: "Go to [PageSpeed Insights](https://pagespeed.web.dev), paste in the address of a real page (your home page and your most visited service or product page are good starts) and press Analyze. It tests the page as a phone and as a computer. Look at three parts of the report:",
      },
      {
        type: "ul",
        items: [
          "**Real-user data at the top.** If your site gets enough visitors, Google shows how fast it was for real people over the last 28 days, including the three [Core Web Vitals](/blog/core-web-vitals-for-small-sites). This is the most honest number, but small sites often do not have enough visits to show it.",
          "**The lab test below it.** A one-off test run by Google, with a score out of 100 and timings such as Largest Contentful Paint (how long until the main content appears). Our guide to the [PageSpeed score](/blog/google-pagespeed-score) explains each number.",
          "**The Diagnostics list.** This is the useful part. It names the actual problems: images that are too large, unused JavaScript, a slow initial server response, and so on. Each one points at a cause in the list below.",
        ],
      },
      {
        type: "callout",
        title: "Do not chase the score",
        text: "The score is a guide, not a grade. A page can score 70 and feel quick, or score 90 and still have a slow server on some visits. Use the Diagnostics list to find causes, and judge success by how the page feels on a real phone. Save a copy of the report before you change anything so you can compare afterwards.",
      },
      { type: "h3", text: "Look at the waterfall (optional, but revealing)" },
      {
        type: "p",
        text: "If you want to see exactly what loads, open the page in Chrome, press F12 (or right-click and choose Inspect), go to the **Network** tab and reload. The list shows every file the page downloads, its size and how long it took, drawn as a waterfall. Sort by size to find the heaviest files. Look at the very first line too: if the page itself takes a long time before anything else starts, the server is the bottleneck.",
      },
      { type: "h3", text: "Match the symptom to the likely cause" },
      {
        type: "table",
        head: ["What you notice", "Most likely cause", "Where to look"],
        rows: [
          ["Blank screen for a while, then everything appears", "Slow server response or no caching", "\"Reduce initial server response time\" in PageSpeed"],
          ["Text appears quickly, photos load slowly", "Oversized images", "\"Properly size images\" in PageSpeed"],
          ["Page looks ready but taps and scrolls lag", "Too many scripts and plugins", "\"Reduce unused JavaScript\" in PageSpeed"],
          ["Fast at night, slow or erroring at busy times", "Hosting resource limits", "Resource Usage in cPanel"],
          ["Only pages with a video, map or widget are slow", "Third-party embeds", "Network tab, sorted by domain"],
          ["The admin area is slow too, not just the public site", "Server, PHP version or a heavy plugin", "Site Health and cPanel"],
        ],
      },
      { type: "h2", id: "common-causes", text: "Step 2: The common causes, and how to fix each one" },
      {
        type: "p",
        text: "These are roughly in the order they tend to be the culprit on small business websites. Work down the list, fix one thing at a time, and test again after each change.",
      },
      { type: "h3", text: "1. Huge images" },
      {
        type: "p",
        text: "This is the most common cause by far. A photo straight from a phone or a stock site is often thousands of pixels wide and several megabytes, and it gets uploaded as it is, then shown in a box a few hundred pixels wide. Every visitor downloads the full file anyway.",
      },
      {
        type: "p",
        text: "**The fix:** resize photos to roughly the largest size they are actually shown at, save them as WebP (or a well-compressed JPEG), and let images further down the page load only when the visitor scrolls to them (lazy loading). On WordPress, an image optimization plugin can compress your existing library in one go. Leave the main image at the top of the page out of lazy loading so it appears straight away. Our [image optimization guide](/blog/image-optimization-web) covers formats and tools step by step.",
      },
      { type: "h3", text: "2. Too many plugins and scripts" },
      {
        type: "p",
        text: "Every plugin, slider, pop-up, tracking tag and page-builder add-on can add its own code to every page. One at a time they seem harmless. Together they make the phone's browser do a lot of work before the page responds, which is why a page can look loaded but still lag when you tap.",
      },
      {
        type: "p",
        text: "**The fix:** list your plugins and scripts, and remove anything nobody can explain or that you stopped using. Replace several single-purpose plugins with one that does the job well. If you are not sure which plugin is slow, the free **Query Monitor** plugin shows what each page is doing, or deactivate plugins one by one on a [staging copy](/blog/wordpress-staging-site) and test after each. Our guide to [speeding up WordPress](/blog/speed-up-wordpress) goes further.",
      },
      { type: "h3", text: "3. No caching" },
      {
        type: "p",
        text: "Without caching, a site built on WordPress or similar software builds every page from scratch for every visitor: it runs code, asks the database dozens of questions and assembles the page. With caching, it builds the page once, saves the finished copy, and hands that copy to the next visitors almost instantly.",
      },
      {
        type: "p",
        text: "**The fix:** turn on page caching. On a LiteSpeed server, the free LiteSpeed Cache plugin for WordPress does this at the server level; on other setups, use a well-known caching plugin. Use only one caching plugin, since two can fight each other. Keep the shopping cart, checkout and account pages out of the cache (good plugins do this automatically for WooCommerce). See our [website caching guide](/blog/website-caching-guide) for the different layers.",
      },
      { type: "h3", text: "4. Slow server response (TTFB)" },
      {
        type: "p",
        text: "Time to First Byte, or TTFB, is how long the server takes to start sending the page after the browser asks for it. Nothing else can happen until it does. PageSpeed flags it as \"Reduce initial server response time\", and as a rough guide Google's web.dev suggests aiming for 0.8 seconds or less.",
      },
      {
        type: "p",
        text: "**The fix:** caching (cause 3) fixes most slow TTFB, because cached pages skip the slow work entirely. If pages are still slow when cached, the usual reasons are a slow database query from a plugin, a bloated database, or a server that is simply overloaded. Our guide to [reducing TTFB](/blog/reduce-ttfb) shows how to tell them apart.",
      },
      { type: "h3", text: "5. Hitting your hosting resource limits" },
      {
        type: "p",
        text: "On shared hosting, each account gets a fair share of the server: some CPU, some memory and a limited number of visits it can work on at the same moment. When your site needs more, the extra visitors wait in line, so pages crawl at busy times or show errors such as \"508 Resource Limit Is Reached\" or [503 Service Unavailable](/blog/503-service-unavailable-error).",
      },
      {
        type: "p",
        text: "**The fix:** log in to cPanel ([here is how](/tutorials/log-in-to-cpanel)) and open **Resource Usage**. If it shows your account was limited at the times the site felt slow, first make each visit cheaper: caching, fewer heavy plugins, and blocking bad bots that hammer the login page. If the limits are still being hit on an ordinary day, the site has outgrown its plan. Our guide on [how much hosting you need](/blog/how-much-hosting-do-you-need) helps you size the next step.",
      },
      { type: "h3", text: "6. Third-party embeds" },
      {
        type: "p",
        text: "Video players, maps, social feeds, review widgets, chat bubbles, booking tools and ad or analytics tags all load from other companies' servers. Your hosting cannot make them faster, and some are heavier than the rest of your page put together.",
      },
      {
        type: "p",
        text: "**The fix:** keep each embed only on the pages that need it (a map belongs on the contact page, not in the footer of every page), replace video embeds with a click-to-play image that loads the player only when someone presses play, and remove tags from old campaigns or trials. Our guide to [fonts, scripts and embeds](/blog/fonts-scripts-and-embeds-slowing-your-site) covers each type.",
      },
      { type: "h3", text: "7. Outdated PHP" },
      {
        type: "p",
        text: "PHP is the language WordPress and many other sites run on. Newer versions are usually somewhat faster, and older ones stop getting security fixes. PHP 8.2 reaches end of life on December 31, 2026, so if your site still runs 8.2 or older, it is time to move anyway.",
      },
      {
        type: "p",
        text: "**The fix:** check your version in WordPress under **Tools → Site Health → Info → Server** or in cPanel, take a backup, update your plugins and theme, then switch to a newer version and test. Do not expect miracles from PHP alone; caching and images usually matter more. Our [PHP version guide](/blog/php-8-2-end-of-life-update-php-version) walks through it safely.",
      },
      { type: "h2", id: "what-not-to-do", text: "Mistakes that make a slow site slower" },
      {
        type: "ul",
        items: [
          "**Installing a \"speed\" plugin on top of the problem.** Optimization plugins help, but they cannot shrink a 6 MB photo you keep uploading, and stacking two of them often breaks things.",
          "**Testing only on your office computer.** Most visitors arrive on a phone, often on mobile data. Test the way they do.",
          "**Upgrading hosting before fixing images and caching.** A bigger plan helps when you are truly hitting limits, but it does not fix a page that is simply too heavy.",
        ],
      },
      { type: "h2", id: "keep-it-fast", text: "How to keep your site fast once it is fixed" },
      {
        type: "p",
        text: "Speed slips back a little at a time: one more plugin, one more uncompressed photo, one more tracking tag. Resize every image before you upload it, ask \"do we still need this?\" before adding any new plugin or script, and rerun PageSpeed Insights on your main pages once a month or after any big change. Adding these checks to a regular [WordPress maintenance routine](/blog/wordpress-maintenance-routine) keeps them from being forgotten. If you are starting a new WordPress site, our [fast on day one tutorial](/tutorials/wordpress-fast-on-day-one) sets these habits up from the start.",
      },
      { type: "h2", id: "serverlys", text: "How Serverlys helps with a slow website" },
      {
        type: "p",
        text: "Serverlys [hosting](/hosting) runs cPanel on LiteSpeed servers with CloudLinux, so the free LiteSpeed Cache plugin works out of the box for WordPress and your cPanel includes the **Resource Usage** page to see whether your account is hitting its limits. Every plan includes [free SSL](/free-ssl) and [daily backups](/daily-backups), so you can switch PHP versions or remove plugins knowing you can roll back.",
      },
      {
        type: "p",
        text: "If your current host is the bottleneck, we move your site for you with [free migrations](/migrations). If the site itself needs a rebuild around fast, lightweight pages, our [website design](/website-design) team can do it. And if you are not sure which cause is yours, [contact support](/support) with the page address and the time it felt slow, and we will look at the server side with you.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Why is my website slow on mobile but fine on my computer?" },
      {
        type: "p",
        text: "Phones have slower processors than most computers and are often on mobile data, so heavy images and scripts hurt much more there. PageSpeed Insights tests the mobile version by default; fix the issues it lists for mobile and the desktop version usually improves too. Our [mobile speed guide](/blog/mobile-speed-optimization) has more.",
      },
      { type: "h3", text: "Why is my website suddenly slow when nothing changed?" },
      {
        type: "p",
        text: "Something usually did change: an automatic plugin or theme update, a new embed, a traffic spike, or bots hitting the site. Check Resource Usage in cPanel for limits around that time, look at what updated recently, and test again in a private window to rule out your own browser.",
      },
      { type: "h3", text: "Does a slow website hurt my Google rankings?" },
      {
        type: "p",
        text: "It can. Page experience, including the Core Web Vitals, is one of the things Google considers, though relevant, helpful content matters much more. The bigger cost is usually people: visitors who leave before the page loads never become customers.",
      },
      { type: "h3", text: "Will upgrading my hosting plan make my site faster?" },
      {
        type: "p",
        text: "Only if hosting is the bottleneck. If Resource Usage shows your account hitting its limits, or pages are slow even when cached, a bigger plan or a better host helps. If the problem is huge images or too many scripts, the same page will be just as heavy on a bigger plan, and the fix is in the site itself, which our [web development team](/website-development) can take on.",
      },
      { type: "h3", text: "What is a good PageSpeed Insights score?" },
      {
        type: "p",
        text: "Google colors 90 to 100 green, 50 to 89 orange and below 50 red. For a small business site, aim to pass the Core Web Vitals and get the mobile score into the green or high orange; past that point, each extra point usually matters less than how the page feels to a real customer.",
      },
    ],
  },
];
