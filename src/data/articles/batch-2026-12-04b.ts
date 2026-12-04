/**
 * One article published 2026-12-04 (second of the day).
 *
 *   · 503-service-unavailable-error
 *                         "503 service unavailable", "503 error", "error 503",
 *                         "503 service temporarily unavailable", "503 error
 *                         wordpress", "briefly unavailable for scheduled
 *                         maintenance", "508 resource limit is reached".
 *                         Next in the error series (404, 500, 403, too many
 *                         redirects). 500-internal-server-error lists 503 in
 *                         one table row only. Timely: December traffic peaks
 *                         are when shared-hosting sites hit their limits.
 *                         prepare-online-store-for-holiday-traffic,
 *                         stop-ddos-attacks and speed-up-wordpress are linked,
 *                         not repeated.
 *
 * Checked on the Serverlys cPanel server 2026-12-04 (read-only): LiteSpeed is
 * installed and cPanel (Jupiter) has CloudLinux's Resource Usage page, so the
 * 508 section and "Resource Usage" are real for our customers. No per-plan
 * CPU / memory / entry-process numbers are quoted (the site publishes none).
 * Error texts are the stock WordPress, LiteSpeed and CloudLinux wording.
 * No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261204b: readonly Article[] = [
  {
    slug: "503-service-unavailable-error",
    title: "503 Service Unavailable: what it means and how to fix it",
    seoTitle: "How to fix a 503 Service Unavailable error (WordPress)",
    description:
      "A 503 means your server is up but too busy, or in maintenance, to answer. How to tell which, and fix the usual causes: a stuck WordPress maintenance file, hosting resource limits (including 508), a hanging plugin and bot traffic.",
    category: "Getting started",
    published: "2026-12-04",
    body: [
      {
        type: "p",
        text: "You open your website and get \"503 Service Unavailable\", \"Service Temporarily Unavailable\", WordPress's \"Briefly unavailable for scheduled maintenance. Check back in a minute.\", or \"Resource Limit Is Reached\". Sometimes it comes and goes, sometimes it sticks. Often it shows up on your busiest day: a sale, a newsletter, a post that took off.",
      },
      {
        type: "p",
        text: "The good news is that a 503 is almost never a broken website. Your files and your database are fine. The server is telling visitors \"not right now\", and the job is to find out why it is saying that and make it stop.",
      },
      {
        type: "h2",
        id: "what-does-503-service-unavailable-mean",
        text: "What does 503 Service Unavailable mean?",
      },
      {
        type: "p",
        text: "A 503 Service Unavailable error means the server is running but cannot handle your request right now, because it is overloaded, out of resources, or deliberately in maintenance mode. It is meant to be temporary: fix the overload or end the maintenance, and the site comes back without any data lost.",
      },
      {
        type: "p",
        text: "That makes it different from a [500 Internal Server Error](/blog/500-internal-server-error), where the site's code crashed, and from a [403 Forbidden](/blog/403-forbidden-error), where the server refused on purpose. A 503 says \"I would, but I can't at the moment.\"",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Reload after a minute. If it is WordPress's \"Briefly unavailable for scheduled maintenance\" message, delete the **`.maintenance`** file in `public_html`. If it says **\"Resource Limit Is Reached\"** or keeps returning at busy times, open **Resource Usage** in cPanel to see which limit you hit, then turn on caching, block bad bots, and switch WordPress's built-in cron to a real one. If one plugin hangs, rename the `plugins` folder to test. If none of that helps, ask your host: the problem may be on the server itself.",
      },
      { type: "h2", id: "what-you-see", text: "What a 503 looks like" },
      {
        type: "p",
        text: "Different software words it differently. The wording tells you where to start:",
      },
      {
        type: "table",
        head: ["What you see", "What it usually means"],
        rows: [
          ["\"Briefly unavailable for scheduled maintenance. Check back in a minute.\"", "WordPress started an update and did not finish it (Cause 1)"],
          ["\"503 Service Unavailable. The server is temporarily busy, try again later!\"", "LiteSpeed web server: the site has no free capacity to answer (Cause 2 or 3)"],
          ["\"Resource Limit Is Reached\" (error 508)", "Your hosting account hit its CPU, memory or process limit (Cause 2)"],
          ["\"Service Temporarily Unavailable\"", "The server, or something in front of it, is overloaded or in maintenance"],
          ["A Cloudflare-branded error page", "Cloudflare passed on an error from your server, or your server did not answer it in time"],
          ["A branded \"Coming soon\" or \"Under maintenance\" page", "A maintenance-mode plugin is switched on (Cause 5)"],
        ],
      },
      {
        type: "p",
        text: "Not sure it is your site at all? Our guide on [how to tell if your website is down](/blog/is-my-website-down) helps you rule out your own connection first.",
      },
      { type: "h2", id: "first-checks", text: "Step 1: Two minutes of checks before you change anything" },
      {
        type: "ol",
        items: [
          "**Wait one minute and reload.** A short traffic burst or a server restart can cause a 503 that fixes itself. If it is back, the cause is still worth finding (Step 2), because it will return at the next busy moment.",
          "**Open the site on your phone with Wi-Fi off.** If it works there, the 503 may only reach some visitors, or it already cleared.",
          "**Ask what just happened.** An update, a newsletter, a sale, a social post that went viral, a new plugin? A 503 that started at a specific moment usually has its cause in that moment.",
          "**Check whether it hits the whole site or one page.** The homepage loads but checkout or search shows 503? That points to one slow feature, not the whole site (Cause 3).",
        ],
      },
      { type: "h2", id: "resource-usage", text: "Step 2: Look at Resource Usage in cPanel" },
      {
        type: "p",
        text: "On shared hosting, every account gets a fair share of the server: a slice of CPU, a slice of memory, and a maximum number of requests it can work on at the same moment (often called **entry processes**). When your site needs more than its slice, the extra visitors get a 503 or a 508 instead of a page. This keeps one busy site from slowing down everyone else on the server.",
      },
      {
        type: "p",
        text: "Log in to cPanel (our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where), and open **Resource Usage**. It tells you whether your account was limited in the last 24 hours, and which limit it hit:",
      },
      {
        type: "table",
        head: ["Limit hit", "What it means", "Usual cause"],
        rows: [
          ["Entry processes", "Too many visitors being served at the very same moment", "A traffic spike, bots, or pages that take seconds to load so requests pile up"],
          ["CPU", "The site's code is working too hard", "No caching, a heavy plugin, search or filter pages, many WordPress cron jobs"],
          ["Physical memory", "PHP is using more memory than the account has", "A plugin or import loading huge amounts of data, too many processes at once"],
          ["I/O or IOPS", "Too much reading and writing to disk", "Backups, big imports, or a plugin writing logs non-stop"],
        ],
      },
      {
        type: "p",
        text: "If Resource Usage shows faults at the time of your 503, the fix is to make each visit cheaper (Cause 2). If it shows nothing, look at Causes 1, 3 and 4. The error log in **Metrics → Errors** is also worth a look: lines with `timeout` or `memory size exhausted` point to Cause 3.",
      },
      { type: "h2", id: "causes", text: "Step 3: Fix the cause" },
      { type: "h3", text: "Cause 1: WordPress is stuck in maintenance mode" },
      {
        type: "p",
        text: "While WordPress updates a plugin, theme or itself, it creates a file called `.maintenance` and shows every visitor \"Briefly unavailable for scheduled maintenance\" with a 503. When the update finishes, it deletes the file. If the update was interrupted (you closed the tab, the server timed out, two updates ran at once), the file stays and so does the message.",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **File Manager**, click **Settings** (top right) and tick **Show Hidden Files (dotfiles)**.",
          "Go to the folder WordPress is installed in (usually `public_html`).",
          "Find the file `.maintenance`, select it and delete it.",
          "Reload the site. It should be back straight away.",
          "Log in to the dashboard, open **Dashboard → Updates**, and run the update that was interrupted again, one at a time, so the plugin is not left half-updated.",
        ],
      },
      { type: "h3", text: "Cause 2: Your site hit its hosting limits" },
      {
        type: "p",
        text: "This is the most common cause on shared hosting, and the one behind \"Resource Limit Is Reached\". You do not have to accept it: most sites hitting limits are doing far more work per visit than they need to. Work through this list, most effective first:",
      },
      {
        type: "ul",
        items: [
          "**Turn on page caching.** Without it, every visit runs PHP and asks the database for the same page again. With it, most visitors get a ready-made copy that costs almost nothing. On a LiteSpeed server, install the free **LiteSpeed Cache** plugin in WordPress and switch caching on. Our [website caching guide](/blog/website-caching-guide) explains the layers.",
          "**Block bots you do not need.** Aggressive crawlers, SEO tools and scrapers can make more requests than your real visitors. Check **Metrics → Visitors** in cPanel for one IP or user agent making hundreds of requests, then block it in **Security → IP Blocker** or with a firewall. Our guide to [stopping DDoS attacks](/blog/stop-ddos-attacks) covers floods that are bigger than that.",
          "**Replace WordPress's built-in cron.** By default WordPress checks for scheduled jobs on page visits, which adds work to every busy moment. Add `define( 'DISABLE_WP_CRON', true );` to `wp-config.php` above the line that says \"That's all, stop editing!\", then create a real job in cPanel under **Advanced → Cron Jobs** that runs every 15 minutes (command below).",
          "**Find the heavy plugin.** Search, filter, related-posts, statistics and some security plugins can be expensive on every page. Turn suspects off one by one and watch Resource Usage the next day.",
          "**Move heavy jobs to quiet hours.** Backups, imports and email campaigns that run while you have visitors compete with them. Schedule them for the middle of the night.",
          "**Shrink images and scripts** so each page finishes faster and frees its slot sooner. Our guide to [speeding up WordPress](/blog/speed-up-wordpress) has the full list.",
        ],
      },
      {
        type: "p",
        text: "The cron command for cPanel, with your own domain in place of `yourbrand.com`:",
      },
      {
        type: "code",
        lang: "bash",
        code: "wget -q -O - https://yourbrand.com/wp-cron.php?doing_wp_cron >/dev/null 2>&1",
      },
      {
        type: "p",
        text: "If you have done all of this and Resource Usage still shows faults on an ordinary day, not just during a spike, the site has outgrown its plan. That is a good problem to have. Our guide on [how much hosting you need](/blog/how-much-hosting-do-you-need) helps you size the next step.",
      },
      { type: "h3", text: "Cause 3: One plugin, theme or page hangs" },
      {
        type: "p",
        text: "Sometimes the server is not busy at all. One part of the site simply takes too long: a plugin waiting for an outside service that is down, a slow database query, a contact form trying to reach a mail server. While it waits, it holds a slot, and enough of those waiting requests fill every slot the account has.",
      },
      {
        type: "ol",
        items: [
          "In File Manager, open `wp-content` and rename the `plugins` folder to `plugins-off`. All plugins switch off at once.",
          "Reload the site. If it works, a plugin was the cause.",
          "Rename the folder back to `plugins`. In **Plugins**, they all show as inactive. Turn them on one at a time, reloading the slow page after each, until it breaks again. That is the one.",
          "If plugins were not the cause, switch to a default theme (such as Twenty Twenty-Five) under **Appearance → Themes** and test again.",
        ],
      },
      {
        type: "p",
        text: "This is the same method as in our [500 error guide](/blog/500-internal-server-error), because a hung plugin can produce either error depending on how long the server waits.",
      },
      { type: "h3", text: "Cause 4: A flood of traffic you did not invite" },
      {
        type: "p",
        text: "If Resource Usage shows entry-process faults and **Metrics → Visitors** is full of requests to `wp-login.php`, `xmlrpc.php` or random search URLs, the site is being hammered by bots, not visited by customers. Block the worst IPs, put the site behind a firewall such as Cloudflare, and protect the login page with our [harden WordPress login tutorial](/tutorials/harden-wordpress-login). Our [web application firewall guide](/blog/web-application-firewall) explains what a firewall stops before it reaches your site.",
      },
      { type: "h3", text: "Cause 5: Maintenance on purpose" },
      {
        type: "p",
        text: "A \"Coming soon\" or \"Under maintenance\" plugin that is switched on sends a 503 on purpose, and that is correct: it tells Google the page is away for a moment, not gone. If you are done with the work, switch the plugin's maintenance mode off. Your host may also run planned maintenance on the server; in that case, the 503 ends when they finish.",
      },
      { type: "h3", text: "Cause 6: The problem is on the server" },
      {
        type: "p",
        text: "If Resource Usage is clean, there is no `.maintenance` file, plugins are off and the 503 is still there, the cause is most likely on the server itself: a web server or PHP service that stopped, a server-wide overload, or a network problem. You cannot fix that from cPanel. Contact your host with the page address and the time the error started.",
      },
      { type: "h2", id: "similar-errors", text: "503 vs 500, 502, 504 and 508" },
      {
        type: "table",
        head: ["Error", "What it usually means", "Where to look"],
        rows: [
          ["500 Internal Server Error", "The site's code or settings crashed", "Our [500 error guide](/blog/500-internal-server-error)"],
          ["502 Bad Gateway", "A server in the middle (a CDN or proxy) got an invalid answer from your server", "Your CDN, then your host"],
          ["503 Service Unavailable", "The server is up but too busy, out of resources, or in maintenance", "This guide"],
          ["504 Gateway Timeout", "A server in the middle waited too long for your server to answer", "Slow pages, then your host"],
          ["508 Resource Limit Is Reached", "Your hosting account hit its CPU, memory or process limit", "cPanel **Resource Usage** (Cause 2)"],
        ],
      },
      { type: "h2", id: "seo", text: "Does a 503 error hurt SEO?" },
      {
        type: "p",
        text: "A short 503 does not. 503 is the status code Google recommends for planned downtime, because it means \"come back later\": Googlebot slows down, retries, and keeps your pages in the index. A 503 that lasts for days is different: Google starts to treat the pages as gone and drops them until they work again.",
      },
      {
        type: "p",
        text: "If you do planned maintenance, keep it short, and if you can, send a `Retry-After` header that says when to come back. Once a long outage is fixed, open Search Console, use **URL Inspection → Request indexing** for your main pages, and check the **Pages** report over the following days. Our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) covers the rest.",
      },
      { type: "h2", id: "prevent", text: "How to stop 503 errors coming back" },
      {
        type: "ul",
        items: [
          "**Keep page caching on.** It is the single biggest difference between a site that survives a busy day and one that does not.",
          "**Update one plugin at a time,** and stay on the page until it finishes, so WordPress never gets stuck in maintenance mode.",
          "**Check Resource Usage once a month,** not only when something breaks. Faults that start small grow with traffic.",
          "**Plan for your busy days.** Before a sale or a big email, read our guide to [preparing an online store for holiday traffic](/blog/prepare-online-store-for-holiday-traffic).",
          "**Use an uptime monitor** so you hear about a 503 before your customers tell you. Our guide to [hosting uptime](/blog/hosting-uptime-explained) explains what to watch.",
          "**Keep backups,** so an update that goes wrong is one click to undo. See [restore a backup](/tutorials/restore-a-backup).",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Serverlys hosting runs on LiteSpeed servers, so the free LiteSpeed Cache plugin for WordPress works out of the box, and cPanel includes the **Resource Usage** page, File Manager and the error log, so you can do every step in this guide yourself. Plans also include [daily backups](/daily-backups), so an update that leaves your site stuck can be rolled back. If you see 503 or 508 errors and are not sure why, open a ticket from your client area with the page address and the time it happened. Our support team will check the server-side usage for your account, tell you what is using the resources, and, if the site has genuinely outgrown its plan, which [plan](/pricing) fits.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Is a 503 error my fault or my host's?" },
      {
        type: "p",
        text: "Most of the time it starts on the site: an interrupted update, a heavy plugin, no caching, or more traffic than the plan was built for. If Resource Usage is clean, plugins are off and the error is still there, it is more likely the server, and your host should look at it.",
      },
      { type: "h3", text: "How long does a 503 error last?" },
      {
        type: "p",
        text: "A 503 caused by a traffic burst usually clears within a minute or two, once the extra requests finish. One caused by a stuck `.maintenance` file, a hanging plugin or constant bot traffic lasts until you fix the cause.",
      },
      { type: "h3", text: "Will more traffic always cause a 503?" },
      {
        type: "p",
        text: "No. A well-cached site can serve many times more visitors on the same plan, because most visits never touch PHP or the database. Sites that fall over at the first spike are usually uncached, not undersized.",
      },
      { type: "h3", text: "I fixed it but some visitors still see the 503. Why?" },
      {
        type: "p",
        text: "A cache may still be serving the error page. Purge your cache plugin, and your CDN's cache if you use one, then test in a private window. Our [website caching guide](/blog/website-caching-guide) explains where the copies live.",
      },
    ],
  },
];
