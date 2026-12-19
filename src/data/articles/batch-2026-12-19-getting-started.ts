/**
 * One article published 2026-12-19 (Getting started).
 *
 *   · how-to-clear-your-browser-cache
 *                         "how to clear browser cache", "clear cache chrome",
 *                         "clear cache safari iphone", "clear cache firefox",
 *                         "clear cache edge", "hard refresh", "clear cache for
 *                         one site", "cache vs cookies" (estimated targets,
 *                         volumes not verified). The question is the first H2
 *                         and is answered in its first two sentences. Covers
 *                         why you would clear it, hard refresh first, full
 *                         steps for Chrome, Safari (Mac + iPhone), Firefox,
 *                         Edge and Chrome on Android, cache vs cookies, one
 *                         site only, and when the cache is on the server, the
 *                         CDN or DNS instead of the browser.
 *
 * Linked, not repeated:
 *   - website-caching-guide (the four cache layers, server and CDN setup)
 *   - too-many-redirects-error (redirect loops and their causes)
 *   - this-site-cant-be-reached (Chrome connection errors, DNS flush steps)
 *   - dns-propagation-explained (TTL, why DNS changes take time, OS flush
 *     commands)
 *   - speed-up-wordpress (cache plugin setup)
 *
 * Third-party facts (all checked 2026-12-19 on the vendor's own pages):
 *   - Chrome desktop: More > Delete browsing data, choose a time range (e.g.
 *     Last hour, All time), "Cookies and other site data", "Cached images and
 *     files", Delete data; deleting cookies signs you out of sites; signed-in
 *     Chrome syncs the deletion — support.google.com/chrome/answer/2392709
 *     (Desktop). Android: More > Delete browsing data, preset is last 15
 *     minutes, More options to pick data types, Delete data; deleting cookies
 *     does not sign you out of your Google Account — same page, Android tab.
 *   - Chrome one site: Settings > Privacy and security > Third-party cookies >
 *     See all site data and permissions, search, Delete —
 *     support.google.com/chrome/answer/95647.
 *   - Chrome shortcuts: reload ignoring cache Shift+F5 or Ctrl+Shift+R, Mac
 *     Cmd+Shift+R; Ctrl+Shift+Delete / Cmd+Shift+Delete opens Delete Browsing
 *     Data — support.google.com/chrome/answer/157179.
 *   - Edge: Settings and more > Settings > Privacy, search, and services >
 *     Clear browsing data > Choose what to clear, Time range, "Cached images
 *     and files", "Cookies and other site data", Clear now; synced items clear
 *     on all synced devices — support.microsoft.com (view-and-delete-browser-
 *     history-in-microsoft-edge). One site: Cookies > See all cookies and site
 *     data, search, down arrow, Delete — support.microsoft.com (delete-cookies-
 *     in-microsoft-edge). Shortcuts Ctrl+Shift+R / Cmd+Shift+R (reload
 *     ignoring cached content), Ctrl+Shift+Delete / Cmd+Shift+Delete —
 *     support.microsoft.com (keyboard-shortcuts-in-microsoft-edge).
 *   - Safari Mac: Safari > Settings > Privacy > Manage Website Data, Remove or
 *     Remove All; may sign you out, may affect other apps —
 *     support.apple.com/guide/safari/manage-cookies-sfri11471/mac. Clear
 *     History removes history but the page does not say it removes cache —
 *     support.apple.com/guide/safari/sfri47acf5d6/mac. Develop menu: Safari >
 *     Settings > Advanced > "Show features for web developers"; Empty Caches
 *     "Delete all caches stored by the browser" —
 *     developer.apple.com/documentation/safari-developer-tools (enabling-
 *     developer-features, develop-menu).
 *   - Safari iPhone: Settings > Apps > Safari > Clear History and Website
 *     Data, timeframe, Clear History (AutoFill unaffected); keep history:
 *     Advanced > Website Data > Remove All Website Data > Remove Now; grey
 *     button = nothing to clear or Screen Time restrictions —
 *     support.apple.com/105082.
 *   - Firefox: Settings > Privacy & Security > Cookies and Site Data (newer
 *     versions: Browsing data) > Clear Data / Clear browsing data, When:
 *     Everything, "Temporary cached files and pages", "Cookies and site data";
 *     current site via shield icon > Clear cookies and site data; any site via
 *     Manage Data / Clear data for specific sites —
 *     support.mozilla.org/kb/clear-cookies-and-site-data-firefox (read via the
 *     2026-12-03 Wayback copy; SUMO serves a captcha to scripts). Reload
 *     (override cache) Ctrl+F5 / Ctrl+Shift+R, Mac Cmd+Shift+R —
 *     support.mozilla.org/kb/keyboard-shortcuts-perform-firefox-tasks-quickly.
 *   - LiteSpeed Cache: LiteSpeed Cache > Toolbox > Purge > Purge All, also in
 *     the admin-bar LiteSpeed menu — docs.litespeedtech.com/lscache/lscwp/toolbox.
 *   - Cloudflare: Caching Configuration page > Purge Cache > Purge Everything
 *     (confirm); Cloudflare recommends purging single files; purge everything
 *     sends all requests to the origin until the cache refills —
 *     developers.cloudflare.com/cache/how-to/purge-cache/purge-everything,
 *     purge-by-single-file.
 *   Dropped: a Safari "hard refresh" keyboard shortcut (not on any Apple page
 *   found), Chrome DevTools "Empty Cache and Hard Reload", and a per-site
 *   delete gesture on iPhone (Apple's page does not describe it).
 *
 * Serverlys facts and where they come from:
 *   - Hosting includes LiteSpeed caching ("FREE LiteSpeed Caching", "LiteSpeed
 *     WordPress Cache"): src/data/pricing.ts; WordPress plans ship with
 *     LiteSpeed cache: src/data/products.ts, src/data/faqs.ts.
 *   - cPanel on hosting plans: src/data/pricing.ts ("FREE cPanel").
 *   - Support by email and ConvoAI chat: /support (src/app/(en)/support).
 * No price quoted, no competitor disparaged, no invented statistics.
 */
import type { Article } from "./types";

export const batch20261219GettingStarted: readonly Article[] = [
  {
    slug: "how-to-clear-your-browser-cache",
    title: "How to clear your browser cache (Chrome, Safari, Firefox, Edge, phone)",
    seoTitle: "How to clear your browser cache (every browser + phone)",
    description:
      "Seeing an old version of a site, a login loop or a broken layout? Try a hard refresh, then clear the cache in Chrome, Safari, Firefox, Edge or your phone.",
    category: "Getting started",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "You updated your website, but your browser still shows the old version. Or a page that worked yesterday now loads with no styling, or the login page keeps sending you back to itself. Before you blame the website, check your browser. It keeps copies of the pages you visit, and sometimes it keeps them too long.",
      },
      {
        type: "p",
        text: "This guide shows the quick fix first (a hard refresh), then the full steps for every major browser on a computer and a phone. It also explains what you lose when you clear cookies, how to clear one site only, and how to tell when the old copy is on the server or a CDN instead of in your browser.",
      },
      { type: "h2", id: "how-to-clear-browser-cache", text: "How do you clear your browser cache?" },
      {
        type: "p",
        text: "Open your browser's privacy or history settings, choose **Delete browsing data** (Chrome), **Clear browsing data** (Edge and Firefox) or **Manage Website Data** (Safari), tick **cached images and files**, and confirm. In Chrome and Edge, `Ctrl + Shift + Delete` (Mac: `Cmd + Shift + Delete`) opens that screen directly.",
      },
      {
        type: "p",
        text: "Before you clear anything, try a hard refresh on the problem page. It reloads that one page without using the cached copy, takes a second and signs you out of nothing.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "1. Hard refresh the page: `Ctrl + Shift + R` on Windows, `Cmd + Shift + R` on a Mac. 2. Still wrong? Open the page in a private window. If it looks right there, clear your cache (leave cookies unticked so you stay signed in). 3. Still wrong in a private window and on your phone? The old copy is not in your browser: purge your site's cache plugin or CDN.",
      },
      { type: "h2", id: "why-clear-cache", text: "Why you would clear your cache" },
      {
        type: "p",
        text: "Your browser saves images, stylesheets, scripts and sometimes whole pages so sites load faster the next time. That is good almost all the time. It goes wrong when the website changes and your browser keeps using its saved copy. The usual signs:",
      },
      {
        type: "ul",
        items: [
          "**You see an old version of your site after an update.** New text, a new logo or a new price shows for everyone else but not for you.",
          "**The layout is broken.** The page loads as plain text, or with missing styles, because your browser mixed a new page with an old stylesheet.",
          "**A login loop.** You sign in and land back on the login page. That is usually an old cookie rather than the cache, and clearing that site's cookies fixes it. If the loop shows a \"too many redirects\" error, read our guide to the [too many redirects error](/blog/too-many-redirects-error).",
          "**A form or button that does nothing.** An outdated script in the cache can stop it working until you reload it.",
          "**An error that has already been fixed.** A page that showed an error an hour ago may keep showing it from the cache.",
        ],
      },
      {
        type: "p",
        text: "If the browser cannot reach the site at all and shows a connection error, the cache is rarely the cause. Start with our guide to [\"This site can't be reached\"](/blog/this-site-cant-be-reached) instead.",
      },
      { type: "h2", id: "hard-refresh", text: "Try a hard refresh first" },
      {
        type: "p",
        text: "A normal reload may still use saved files. A hard refresh tells the browser to ignore its cache and download the page again. It only affects the page you are on, so it is the safest first step.",
      },
      {
        type: "table",
        head: ["Browser", "Windows / Linux", "Mac"],
        rows: [
          ["Chrome", "`Ctrl + Shift + R` or `Shift + F5`", "`Cmd + Shift + R`"],
          ["Edge", "`Ctrl + Shift + R`", "`Cmd + Shift + R`"],
          ["Firefox", "`Ctrl + Shift + R` or `Ctrl + F5`", "`Cmd + Shift + R`"],
          ["Safari", "Not available on Windows", "No hard-refresh shortcut is documented: use **Develop → Empty Caches**, then `Cmd + R`"],
        ],
      },
      {
        type: "p",
        text: "The shortcuts come from each vendor's own list: [Chrome](https://support.google.com/chrome/answer/157179), [Edge](https://support.microsoft.com/en-us/microsoft-edge/keyboard-shortcuts-in-microsoft-edge-50d3edab-30d9-c7e4-21ce-37fe2713cfad) and [Firefox](https://support.mozilla.org/en-US/kb/keyboard-shortcuts-perform-firefox-tasks-quickly). Phones have no hard refresh; use a private tab to test, then clear the cache as shown below.",
      },
      {
        type: "callout",
        title: "Test in a private window",
        text: "A private window (Incognito in Chrome, InPrivate in Edge, Private Browsing in Safari and Firefox) starts without your saved cookies and cache. If the page looks right there, the problem is in your normal browser's cache or cookies, and the steps below will fix it.",
      },
      { type: "h2", id: "chrome", text: "How to clear the cache in Chrome (computer)" },
      {
        type: "p",
        text: "These steps follow Google's help page on [clearing cache and cookies](https://support.google.com/chrome/answer/2392709):",
      },
      {
        type: "ol",
        items: [
          "Click the **More** menu (three dots) at the top right of Chrome.",
          "Click **Delete browsing data**. The shortcut `Ctrl + Shift + Delete` (Mac: `Cmd + Shift + Delete`) opens the same screen.",
          "Choose a time range. **Last hour** is enough if the problem just started; **All time** clears everything.",
          "Tick **Cached images and files**.",
          "Tick **Cookies and other site data** only if you also want to sign out of sites (for a login loop, for example).",
          "Click **Delete data**.",
        ],
      },
      {
        type: "p",
        text: "If you are signed in to Chrome with sync on, Google notes that deleted data is also removed from your other synced devices.",
      },
      { type: "h2", id: "safari", text: "How to clear the cache in Safari (Mac and iPhone)" },
      { type: "h3", text: "Safari on a Mac" },
      {
        type: "p",
        text: "Safari keeps cookies and cached website data together. Apple's page on [managing cookies and website data](https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac) gives these steps:",
      },
      {
        type: "ol",
        items: [
          "In Safari, choose **Safari → Settings**, then click **Privacy**.",
          "Click **Manage Website Data**.",
          "Select one or more sites and click **Remove**, or click **Remove All** to clear everything.",
        ],
      },
      {
        type: "p",
        text: "Apple warns that removing this data may sign you out of websites and can affect other apps that share it. **History → Clear History** removes your browsing history, but Apple's page on [clearing history](https://support.apple.com/guide/safari/clear-your-browsing-history-sfri47acf5d6/mac) does not list the cache, so use Manage Website Data when you are troubleshooting.",
      },
      {
        type: "p",
        text: "To empty only the cache and keep your logins, turn on Safari's developer menu: **Safari → Settings → Advanced**, tick **Show features for web developers**, then choose **Develop → Empty Caches**. Apple describes it as deleting all caches stored by the browser ([Apple: enabling developer features](https://developer.apple.com/documentation/safari-developer-tools/enabling-developer-features)).",
      },
      { type: "h3", text: "Safari on iPhone" },
      {
        type: "p",
        text: "On iPhone you clear Safari from the Settings app, not from Safari itself. From Apple's guide to [deleting Safari history, cache and cookies](https://support.apple.com/105082):",
      },
      {
        type: "ul",
        items: [
          "**Clear everything (history, cache and cookies):** open **Settings → Apps → Safari**, tap **Clear History and Website Data**, choose a timeframe, then tap **Clear History**. Your AutoFill information is not affected.",
          "**Clear cache and cookies but keep history:** open **Settings → Apps → Safari → Advanced → Website Data**, tap **Remove All Website Data**, then **Remove Now**.",
        ],
      },
      {
        type: "p",
        text: "If the button is grey, there is either nothing to clear or Screen Time content restrictions are switched on. The Website Data screen also lists each site separately, which helps when only one site is misbehaving.",
      },
      { type: "h2", id: "firefox", text: "How to clear the cache in Firefox" },
      {
        type: "p",
        text: "Mozilla renamed some of these labels in recent versions, so you may see either name. From Mozilla's page on [clearing cookies and site data](https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox):",
      },
      {
        type: "ol",
        items: [
          "Open the menu (three lines) and click **Settings**. On a Mac you can also use **Firefox → Settings** in the menu bar.",
          "Select **Privacy & Security** and go to the **Cookies and Site Data** section (called **Browsing data** in newer versions).",
          "Click **Clear Data…** (newer versions: **Clear browsing data**).",
          "Set **When:** to **Everything**, or a shorter period such as the last hour, if your version shows it.",
          "Tick **Temporary cached files and pages**. Untick **Cookies and site data** if you want to stay signed in.",
          "Click **Clear**.",
        ],
      },
      { type: "h2", id: "edge", text: "How to clear the cache in Microsoft Edge" },
      {
        type: "p",
        text: "From Microsoft's page on [viewing and deleting browser history in Edge](https://support.microsoft.com/en-us/microsoft-edge/view-and-delete-browser-history-in-microsoft-edge-00cf7943-a9e1-975a-a33d-ac10ce454ca4):",
      },
      {
        type: "ol",
        items: [
          "Click **Settings and more** (three dots) at the top right, then **Settings**.",
          "Open **Privacy, search, and services**.",
          "Select **Clear browsing data**, then **Choose what to clear** next to **Clear browsing data now**. `Ctrl + Shift + Delete` (Mac: `Cmd + Shift + Delete`) jumps straight here.",
          "Under **Time range**, pick a period.",
          "Tick **Cached images and files** (and **Cookies and other site data** only if you want to sign out).",
          "Click **Clear now**.",
        ],
      },
      {
        type: "p",
        text: "If sync is on, Microsoft notes that synced items are cleared on all your synced devices.",
      },
      { type: "h2", id: "android", text: "How to clear the cache in Chrome on Android" },
      {
        type: "p",
        text: "From the Android tab of Google's [clear cache and cookies](https://support.google.com/chrome/answer/2392709?co=GENIE.Platform%3DAndroid) page:",
      },
      {
        type: "ol",
        items: [
          "Open the Chrome app.",
          "Tap **More** (three dots) to the right of the address bar, then **Delete browsing data**.",
          "For a quick clear, pick a time period and tap **Delete data**. The preset is the last 15 minutes, which may be too short if the problem started earlier.",
          "To choose exactly what to delete, tap **More options**, tick **Cached images and files** (and **Cookies and site data** if needed), then tap **Delete data**.",
        ],
      },
      {
        type: "p",
        text: "Google notes that deleting cookies in Chrome while signed in does not sign you out of your Google Account. Most other sites will ask you to sign in again.",
      },
      { type: "h2", id: "cache-vs-cookies", text: "Cache vs cookies: what you lose" },
      {
        type: "p",
        text: "Browsers put the cache and cookies next to each other on the same screen, but they do different jobs. Clearing the wrong one is harmless; clearing both just costs you a few logins.",
      },
      {
        type: "table",
        head: ["", "Cached images and files", "Cookies and site data"],
        rows: [
          ["What it is", "Copies of images, styles, scripts and pages", "Small files sites use to remember you: logins, carts, preferences"],
          ["Clear it when", "You see an old version or a broken layout", "You are stuck in a login loop or a site \"remembers\" something wrong"],
          ["What you lose", "Nothing personal; sites load a little slower the first time", "You are signed out of sites, carts may empty, site settings reset"],
          ["Passwords", "Not affected", "Saved passwords are a separate item and stay unless you tick them"],
        ],
      },
      {
        type: "p",
        text: "Browsing history, saved passwords and autofill are separate checkboxes. If you only want to fix a website, leave them unticked.",
      },
      { type: "h2", id: "one-site-only", text: "How to clear the cache for one site only" },
      {
        type: "p",
        text: "Clearing everything signs you out of every site. When only one site is acting up, remove that site's data instead:",
      },
      {
        type: "ul",
        items: [
          "**Chrome:** **Settings → Privacy and security → Third-party cookies → See all site data and permissions**, search for the site and click **Delete** ([Google: delete specific cookies](https://support.google.com/chrome/answer/95647)).",
          "**Edge:** **Settings → Privacy, search, and services → Cookies → See all cookies and site data**, search for the site, click the down arrow next to it and choose **Delete** ([Microsoft: delete cookies in Edge](https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09)).",
          "**Firefox:** while on the site, click the shield icon left of the address bar and choose **Clear cookies and site data**. That also removes the site's cached files and pages.",
          "**Safari on Mac:** **Safari → Settings → Privacy → Manage Website Data**, select the site and click **Remove**.",
          "**Safari on iPhone:** **Settings → Apps → Safari → Advanced → Website Data** lists every site; find the one you want and delete its entry.",
        ],
      },
      { type: "h2", id: "server-cdn-dns-cache", text: "When it isn't your browser: server, CDN and DNS caching" },
      {
        type: "p",
        text: "If the old version still shows in a private window, on another browser and on your phone using mobile data, your browser is not the problem. The old copy is being served from further up the chain. Our [website caching guide](/blog/website-caching-guide) explains each layer; here is how to clear the common ones.",
      },
      { type: "h3", text: "WordPress cache plugins and LiteSpeed" },
      {
        type: "p",
        text: "Cache plugins save finished pages on the server so they do not have to be built for every visitor. After you edit a page, the plugin should refresh its copy, but some changes (a theme setting, a menu, a widget) can slip through. Every cache plugin has a purge button; use it instead of deleting folders by hand.",
      },
      {
        type: "p",
        text: "With the LiteSpeed Cache plugin, go to **LiteSpeed Cache → Toolbox → Purge** and click **Purge All**, or use the LiteSpeed menu in the WordPress admin bar ([LiteSpeed: Toolbox](https://docs.litespeedtech.com/lscache/lscwp/toolbox/)). Serverlys hosting includes LiteSpeed caching, and our WordPress plans ship with the plugin set up; our guide to [speeding up WordPress](/blog/speed-up-wordpress) covers the settings.",
      },
      { type: "h3", text: "Cloudflare and other CDNs" },
      {
        type: "p",
        text: "A CDN keeps copies of your files on servers around the world. In Cloudflare, open the caching **Configuration** page for your domain, select **Purge Everything** under **Purge Cache**, and confirm ([Cloudflare: purge everything](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-everything/)). Cloudflare recommends purging single files where you can ([purge by URL](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-single-file/)), because after a full purge every request goes to your server until the cache refills, which can slow a busy site for a while.",
      },
      {
        type: "p",
        text: "Purge in order, from the server outward: the cache plugin first, then the CDN, then your browser. Purging the CDN first can let it grab the old page again from a cache plugin that still has it.",
      },
      { type: "h3", text: "DNS cache" },
      {
        type: "p",
        text: "If you just moved your site to a new host or changed its DNS records, you may be looking at the **old server**, not an old copy of the page. Clearing the browser cache will not help with that. Your computer and network cache the domain's address until the record's TTL runs out. Our guide to [DNS propagation](/blog/dns-propagation-explained) explains the timing and shows how to flush the DNS cache on Windows and Mac.",
      },
      {
        type: "table",
        head: ["What you see", "Most likely cache", "What to do"],
        rows: [
          ["Old page only in your normal browser", "Browser cache", "Hard refresh, then clear cached images and files"],
          ["Login loop on one site", "Browser cookies", "Clear that site's cookies"],
          ["Old page everywhere, including your phone on mobile data", "Cache plugin or CDN", "Purge the plugin, then the CDN"],
          ["Old site after moving hosts or changing DNS", "DNS cache", "Wait for the TTL, flush your DNS cache"],
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Will clearing my cache delete my passwords?" },
      {
        type: "p",
        text: "No. Cached images and files and saved passwords are separate checkboxes in every browser. Clearing cookies signs you out of sites, but saved passwords stay unless you tick them too, so signing back in is quick.",
      },
      { type: "h3", text: "Is it safe to clear the cache?" },
      {
        type: "p",
        text: "Yes. The cache only holds copies of files that the browser can download again. The only cost is that sites load a little slower the first time you visit them afterwards.",
      },
      { type: "h3", text: "How often should I clear my browser cache?" },
      {
        type: "p",
        text: "There is no need to do it on a schedule. Browsers manage the cache on their own. Clear it when something looks wrong, or after you update your own site and cannot see the change.",
      },
      { type: "h3", text: "Why do my visitors still see the old version of my site?" },
      {
        type: "p",
        text: "If you cleared your own cache and see the new version, but visitors do not, a server or CDN cache is still serving the old copy. Purge your cache plugin and your CDN. Visitors' own browsers fetch the new files once their cached copies expire, or straight away if they hard refresh.",
      },
      { type: "h3", text: "Does clearing the cache fix a \"This site can't be reached\" error?" },
      {
        type: "p",
        text: "Rarely. That error means the browser could not connect at all, which is usually a DNS, network or server problem. Our guide to [\"This site can't be reached\"](/blog/this-site-cant-be-reached) walks through each error code.",
      },
      { type: "h2", id: "next-steps", text: "Still seeing the old version?" },
      {
        type: "p",
        text: "If you have done a hard refresh, cleared the cache, tested in a private window and purged your plugin and CDN, and the page is still wrong, the problem is in the site itself. If your site is hosted with us, send our team the page address and what you expected to see from the [support page](/support), by email or ConvoAI chat, and we will check the server cache with you.",
      },
    ],
  },
];
