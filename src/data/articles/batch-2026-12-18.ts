/**
 * One article published 2026-12-18.
 *
 *   · 502-bad-gateway-error
 *                         "502 bad gateway", "502 error", "error 502",
 *                         "502 bad gateway nginx", "502 bad gateway
 *                         cloudflare", "502 bad gateway wordpress",
 *                         "502 proxy error", "what does 502 bad gateway mean".
 *                         Next in the error series (404, 500, 403, 503, too
 *                         many redirects). 503-service-unavailable-error and
 *                         500-internal-server-error mention 502 in one table
 *                         row each; this is the page those rows point to.
 *                         too-many-redirects-error, move-a-website-without-
 *                         downtime and dns-propagation-explained are linked,
 *                         not repeated.
 *
 * Error texts are the stock nginx, Apache (502 Proxy Error), Cloudflare and
 * browser wording. Cloudflare 520–526 meanings are from Cloudflare's own
 * 5xx troubleshooting docs. Google's treatment of 5xx (crawl slows, long
 * errors drop URLs) is from Google Search Central's HTTP status docs.
 * No claim about which web server sits in front of any Serverlys plan beyond
 * what is already published (LiteSpeed, cPanel, daily backups).
 * No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261218: readonly Article[] = [
  {
    slug: "502-bad-gateway-error",
    title: "502 Bad Gateway: what it means and how to fix it",
    seoTitle: "How to fix a 502 Bad Gateway error (Cloudflare, WordPress)",
    description:
      "A 502 means a server in the middle got a bad answer from your website's server. How to tell whether it is you, your CDN or your host, and fix the usual causes: a wrong origin IP after a move, crashing PHP, a firewall, and oversized cookies.",
    category: "Getting started",
    published: "2026-12-18",
    body: [
      {
        type: "p",
        text: "You open a website and instead of the page you get \"502 Bad Gateway\", sometimes with \"nginx\" underneath, sometimes on a Cloudflare page with a little diagram of your browser, Cloudflare and the host, sometimes just \"Error 502\" or \"502 Proxy Error\". Reloading may fix it for a second, or not at all.",
      },
      {
        type: "p",
        text: "A 502 sounds technical, but the idea is simple once you know there are usually two servers involved, not one. This guide explains which two, how to tell which one is unhappy, and what to do about it, whether you are visiting the site or you own it.",
      },
      {
        type: "h2",
        id: "what-does-502-bad-gateway-mean",
        text: "What does 502 Bad Gateway mean?",
      },
      {
        type: "p",
        text: "A 502 Bad Gateway error means a server that sits in front of the website, such as a CDN, a proxy or a load balancer, asked the website's own server for the page and got back an invalid answer, or no usable answer at all. The server in front is working fine; it is reporting that the server behind it let it down.",
      },
      {
        type: "p",
        text: "Think of a receptionist calling the back office for you. A 502 is the receptionist saying \"I called, but what I got back made no sense.\" That makes it different from a [503 Service Unavailable](/blog/503-service-unavailable-error), where the server says it is too busy, and from a [500 Internal Server Error](/blog/500-internal-server-error), where the website's own code crashed and said so.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "**Visiting someone else's site?** Wait a minute, reload, try another browser or your phone on mobile data, and turn off any VPN. If it still fails, it is their problem, not yours. **Your own site?** If you use Cloudflare or another CDN, first check that its DNS points at your **current** server's IP address, especially after a move. Then look at your error log for PHP crashes or timeouts, switch plugins off to find a hanging one, and make sure no firewall is blocking your CDN. If the site works with the CDN paused, the problem is between the two; if it fails without it too, ask your host.",
      },
      { type: "h2", id: "what-you-see", text: "What a 502 looks like" },
      {
        type: "p",
        text: "The exact wording depends on which server in the middle is reporting it, and that is a useful clue:",
      },
      {
        type: "table",
        head: ["What you see", "Who is reporting it", "Where to start"],
        rows: [
          ["\"502 Bad Gateway\" with \"nginx\" underneath", "An nginx proxy in front of the site, often run by the host", "PHP crashes or timeouts (Cause 3), then your host"],
          ["Cloudflare page with Browser, Cloudflare and Host icons, Host marked \"Error\"", "Cloudflare, about your server", "Your server and its DNS record (Causes 1 and 2)"],
          ["Cloudflare page with Cloudflare itself marked \"Error\"", "Cloudflare, about its own network", "Nothing on your side; check Cloudflare's status page"],
          ["\"502 Proxy Error\" (\"The proxy server received an invalid response from an upstream server\")", "An Apache server acting as a proxy", "The application behind it (Cause 3)"],
          ["\"HTTP Error 502 - Bad Gateway\" or a plain \"Error 502\"", "Any proxy, CDN or load balancer", "Steps 1 and 2 below"],
          ["Cloudflare error 520, 521, 522, 523, 524 or 526", "Cloudflare, with a more specific reason", "The table in \"Cloudflare's 52x errors\" below"],
        ],
      },
      { type: "h2", id: "visitor", text: "If it is someone else's website" },
      {
        type: "p",
        text: "As a visitor you cannot fix the server, but a few things on your side can cause or keep showing a 502:",
      },
      {
        type: "ol",
        items: [
          "**Wait a minute and reload.** Many 502s last seconds, for example while a server restarts after an update.",
          "**Try a private window or another browser.** If it works there, your browser was showing a saved copy of the error. Clear its cache for that site.",
          "**Try your phone on mobile data.** If the site loads there, the problem is on your network: a VPN, a company proxy, a security extension or your router.",
          "**Turn off your VPN or proxy** and reload. Some VPN exits are blocked by the site's firewall and answer with errors.",
          "**Check if it is down for everyone.** Our guide on [how to tell if a website is down](/blog/is-my-website-down) shows how. If it is, all you can do is wait or let the owner know.",
        ],
      },
      { type: "h2", id: "first-checks", text: "If it is your website: Step 1, two minutes of checks" },
      {
        type: "ol",
        items: [
          "**Does it affect every page or one?** If the homepage loads but checkout, search or a form gives 502, one slow or crashing feature is the likely cause (Cause 3).",
          "**What changed just before?** A move to a new host, a DNS change, turning Cloudflare on, a plugin or PHP update. A 502 that starts at a clear moment almost always has its cause in that moment.",
          "**Do you use a CDN or proxy?** Cloudflare, a security service, a load balancer. If you do not know, look up your nameservers: names ending in `cloudflare.com` mean you do. Our guide to [nameservers](/blog/nameservers-explained) explains how to check.",
          "**Read the error page carefully.** Take a screenshot. The wording (table above) and, on Cloudflare pages, the Ray ID at the bottom are what your host or Cloudflare will ask for.",
        ],
      },
      { type: "h2", id: "isolate", text: "Step 2: Find out which side is failing" },
      {
        type: "p",
        text: "The whole trick with a 502 is to test your server without the middleman. If the site works when you talk to your server directly, the problem is between the CDN and your server. If it fails there too, the problem is on your server.",
      },
      {
        type: "ul",
        items: [
          "**On Cloudflare:** turn on **Development Mode** (so you are not looking at cached pages), or use **Pause Cloudflare on Site** on the domain's Overview page for a few minutes. While paused, visitors reach your server directly. Turn it back on afterwards.",
          "**Without touching DNS:** use your host's preview or temporary URL if they offer one, or point the domain at your server's IP in your computer's `hosts` file. Our guide to [moving a website without downtime](/blog/move-a-website-without-downtime) shows how to edit the hosts file.",
          "**Check the error log.** In cPanel (our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where), open **Metrics → Errors**, and look at the `error_log` file in your site's folder in File Manager. Lines with `timeout`, `Allowed memory size exhausted` or `Maximum execution time` at the time of the 502 point straight at Cause 3.",
        ],
      },
      { type: "h2", id: "causes", text: "Step 3: Fix the cause" },
      { type: "h3", text: "Cause 1: Your CDN points at the wrong server" },
      {
        type: "p",
        text: "This is the most common 502 after a website move. When you use Cloudflare, your domain's DNS records live at Cloudflare, not at your new host. If you moved hosts but the `A` record at Cloudflare still has the **old** server's IP address, Cloudflare keeps asking a server that no longer has your site, or no longer exists, and shows a 502 or 52x error.",
      },
      {
        type: "ol",
        items: [
          "Find your current server's IP address. On cPanel it is on the right side of the home screen under **General Information** (Shared IP Address), or in your host's welcome email.",
          "In Cloudflare, open your domain and go to **DNS → Records**.",
          "Check the `A` record for your domain (shown as `@` or the bare domain) and for `www`. Both must show your current server's IP.",
          "Fix any that are wrong and save. Because the traffic already goes through Cloudflare, the change usually takes effect within minutes, not hours.",
        ],
      },
      {
        type: "p",
        text: "No CDN? The same mistake shows up as the old site, or as [This site can't be reached](/blog/this-site-cant-be-reached), rather than a 502. Our [point your domain tutorial](/tutorials/point-your-domain) walks through the records.",
      },
      { type: "h3", text: "Cause 2: A firewall blocks your CDN" },
      {
        type: "p",
        text: "A CDN sends all your visitors' requests from its own small set of IP addresses. To a server firewall or a security plugin, that can look like one visitor making thousands of requests, and it may block them. The CDN then gets refused or cut-off connections and reports a 502, 521 or 522.",
      },
      {
        type: "ul",
        items: [
          "Look in your security plugin's log, and in cPanel's **IP Blocker**, for blocked addresses that belong to your CDN. Cloudflare publishes its IP ranges at cloudflare.com/ips.",
          "Remove those blocks and add the CDN's ranges to the allow list, if your plugin has one.",
          "If you cannot see a block yourself, ask your host whether the server firewall has blocked your CDN's addresses. Only they can see server-wide blocks.",
        ],
      },
      { type: "h3", text: "Cause 3: PHP crashes or takes too long" },
      {
        type: "p",
        text: "Behind the web server, PHP builds each WordPress page. If PHP runs out of memory, crashes, or takes longer than the proxy is willing to wait, the proxy gets an empty or broken reply and shows a 502 (or a 504 Gateway Timeout if it simply gave up waiting). Usual reasons: a plugin calling an outside service that is down, a huge import, a slow database query, or a PHP version the plugin does not support yet.",
      },
      {
        type: "ol",
        items: [
          "In File Manager, open `wp-content` and rename the `plugins` folder to `plugins-off`. All plugins switch off at once.",
          "Reload the failing page. If it works, rename the folder back to `plugins`, then turn plugins on one at a time under **Plugins** until the 502 returns. That is the culprit.",
          "If plugins were not it, switch to a default theme under **Appearance → Themes** and test again.",
          "If the error log mentions memory, raise PHP's `memory_limit` in cPanel's PHP settings (**Select PHP Version → Options** or **MultiPHP INI Editor**) to `256M`, then find out why the site needs that much.",
          "If the 502 started right after a PHP upgrade, switch back to the previous PHP version for now, update the plugin or theme that breaks, then upgrade again. Our guide to [changing your PHP version](/blog/php-8-2-end-of-life-update-php-version) shows where.",
        ],
      },
      { type: "h3", text: "Cause 4: Cookies or headers that are too big" },
      {
        type: "p",
        text: "A 502 that only you see, or only logged-in users see, while everyone else is fine, is often oversized cookies. Some plugins store a lot in cookies, and when the server's reply headers get larger than the proxy allows, nginx in particular refuses them (`upstream sent too big header` in its log) and shows a 502.",
      },
      {
        type: "ul",
        items: [
          "Test in a private window. If the page works there but not in your normal browser, clear cookies for that site and reload.",
          "If it comes back after you log in, look at which plugin sets large cookies (your browser's developer tools show them under **Application → Cookies**) and update or replace it.",
          "If you cannot find it, send your host the page address and the time; they can see the exact proxy error.",
        ],
      },
      { type: "h3", text: "Cause 5: Your SSL setup between CDN and server" },
      {
        type: "p",
        text: "If your CDN connects to your server over https, your server needs a valid certificate too. A missing, expired or self-signed certificate on the server, with Cloudflare set to **Full (strict)**, gives error 526 or 525. Check **SSL/TLS Status** in cPanel shows a valid certificate for the domain and its www name; our [install an SSL certificate tutorial](/tutorials/install-ssl-certificate-wordpress) covers it. Avoid Cloudflare's **Flexible** mode as a workaround: it causes its own problems, like the [too many redirects error](/blog/too-many-redirects-error).",
      },
      { type: "h3", text: "Cause 6: The problem is at your host" },
      {
        type: "p",
        text: "If the site fails even when you reach your server directly, plugins are off and the error log shows nothing new, something on the server itself is likely down: the web server, PHP service or a proxy in front of them. You cannot fix that from cPanel. Contact your host with the page address, the time the 502 started and a screenshot of the error.",
      },
      { type: "h2", id: "cloudflare-52x", text: "Cloudflare's 52x errors, decoded" },
      {
        type: "p",
        text: "Cloudflare often shows a more specific number instead of a plain 502. They all mean Cloudflare is fine and your server is the issue:",
      },
      {
        type: "table",
        head: ["Error", "What Cloudflare means", "Most likely fix"],
        rows: [
          ["520 Unknown error", "Your server sent back something empty or unexpected", "PHP crash or oversized headers (Causes 3 and 4)"],
          ["521 Web server is down", "Your server refused the connection", "Server down, or a firewall blocking Cloudflare (Cause 2)"],
          ["522 Connection timed out", "Your server never answered", "Wrong IP in DNS (Cause 1), firewall, or an overloaded server"],
          ["523 Origin is unreachable", "Cloudflare could not find a route to your server", "Wrong IP in DNS (Cause 1)"],
          ["524 A timeout occurred", "Your server connected but took too long to finish the page", "A slow page, import or plugin (Cause 3)"],
          ["525 / 526 SSL errors", "The https connection to your server failed, or its certificate is not valid", "Fix the server's certificate (Cause 5)"],
        ],
      },
      { type: "h2", id: "similar-errors", text: "502 vs 500, 503 and 504" },
      {
        type: "table",
        head: ["Error", "What it usually means", "Where to look"],
        rows: [
          ["500 Internal Server Error", "The website's own code or settings crashed", "Our [500 error guide](/blog/500-internal-server-error)"],
          ["502 Bad Gateway", "A server in the middle got an invalid answer from the website's server", "This guide"],
          ["503 Service Unavailable", "The server is up but too busy, out of resources, or in maintenance", "Our [503 error guide](/blog/503-service-unavailable-error)"],
          ["504 Gateway Timeout", "A server in the middle waited too long for an answer", "Slow pages (Cause 3 here), then your host"],
        ],
      },
      { type: "h2", id: "seo", text: "Does a 502 error hurt SEO?" },
      {
        type: "p",
        text: "A 502 that lasts minutes or a few hours does not. Google treats 5xx errors as temporary: Googlebot slows down how often it crawls your site and tries again later, and your pages stay in its index. If the errors last for days, Google starts dropping the affected pages until they work again, so a long 502 is worth fixing fast.",
      },
      {
        type: "p",
        text: "Once a long outage is fixed, open Search Console, use **URL Inspection → Request indexing** for your most important pages, and watch the **Pages** report over the next days. Our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) covers the rest.",
      },
      { type: "h2", id: "prevent", text: "How to stop 502 errors coming back" },
      {
        type: "ul",
        items: [
          "**After any move, check your CDN's DNS.** Update the `A` records the same day you switch hosts, before you cancel the old server.",
          "**Update one plugin at a time** and test the pages that matter (checkout, forms, login) after each.",
          "**Test PHP upgrades first,** on a staging copy if you have one, so an incompatible plugin cannot take the site down.",
          "**Keep heavy jobs out of the page.** Imports, big reports and slow outside services belong in scheduled tasks, not in a visitor's request.",
          "**Use an uptime monitor** so you hear about a 502 before your customers do. Our guide to [hosting uptime](/blog/hosting-uptime-explained) explains what to watch.",
          "**Keep backups,** so an update that breaks the site is quick to undo. See [restore a backup](/tutorials/restore-a-backup).",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Serverlys hosting runs on LiteSpeed with cPanel, so the error log, File Manager, IP Blocker, PHP version settings and **SSL/TLS Status** are all there for you to work through this guide yourself, and free SSL certificates are issued and renewed automatically, which keeps Cloudflare's strict SSL mode happy. Plans include [daily backups](/daily-backups), so a plugin or PHP change that breaks the site can be rolled back. Moving to us with Cloudflare in front? Our [free migrations](/migrations) team can tell you the exact IP to put in your Cloudflare `A` records. If you see a 502 and cannot tell which side it comes from, open a ticket from your client area with the page address, the time and a screenshot, and our support team will check the server side for you.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Is a 502 error my fault or the website's?" },
      {
        type: "p",
        text: "If you are visiting someone else's site, it is almost always theirs. The exceptions are a VPN, a company proxy or a browser showing an old copy of the error, which a private window or your phone on mobile data will rule out.",
      },
      { type: "h3", text: "How long does a 502 error last?" },
      {
        type: "p",
        text: "One caused by a server restart or a short overload usually clears within a minute or two. One caused by a wrong DNS record, a firewall block or a crashing plugin lasts until someone fixes it.",
      },
      { type: "h3", text: "Why do I get a 502 but my friend doesn't?" },
      {
        type: "p",
        text: "Either your browser is holding on to a cached error or oversized cookies (try a private window), or your network routes you to a different part of the CDN or through a proxy. If a private window fixes it, clear that site's cookies and cache.",
      },
      { type: "h3", text: "I fixed the problem but still see the 502. Why?" },
      {
        type: "p",
        text: "A cache may still be serving the error. Purge your CDN's cache and your cache plugin, then test in a private window. Our [website caching guide](/blog/website-caching-guide) explains where copies are kept.",
      },
      { type: "h3", text: "Can a 502 error mean my site was hacked?" },
      {
        type: "p",
        text: "Rarely. A 502 is about two servers failing to talk, not about your content. That said, malware can make PHP crash or hang, so if the error log shows files you do not recognise, follow our [website security checklist](/blog/website-security-checklist).",
      },
    ],
  },
];
