/**
 * One article published 2026-12-26 (Hosting).
 *
 *   · 504-gateway-timeout-error
 *                         "504 gateway timeout", "504 error", "what does 504
 *                         gateway timeout mean", "how to fix 504 gateway
 *                         timeout", "504 gateway timeout wordpress",
 *                         "cloudflare 504 vs 524" (estimated targets, volumes
 *                         not verified). The question is the first H2. Owns
 *                         the "server is too slow to answer" problem: finding
 *                         the slow step, the chain of time limits, and what a
 *                         shared-hosting customer can and cannot change.
 *
 * Linked, not repeated:
 *   - 502-bad-gateway-error (invalid answer, wrong origin IP, firewall, SSL,
 *     the full Cloudflare 52x table), 503-service-unavailable-error,
 *     508-resource-limit-is-reached, err-connection-timed-out,
 *     500-internal-server-error, is-my-website-down, database-optimization,
 *     website-caching-guide;
 *     tutorials raise-php-upload-and-memory-limits, read-your-resource-usage,
 *     replace-wp-cron-with-a-real-cron-job.
 *
 * External facts (checked 2026-12-26):
 *   - 504 definition ("did not receive a timely response from an upstream
 *     server"): rfc-editor.org/rfc/rfc9110.html, section 15.6.5.
 *   - Cloudflare-branded 502/504 = the origin itself answered 502/504;
 *     unbranded blank page = from Cloudflare: developers.cloudflare.com/
 *     support/troubleshooting/http-status-codes/cloudflare-5xx-errors/
 *     error-502-504/
 *   - 524 = connected, no response within the default 125 s Proxy Read
 *     Timeout; Enterprise can raise it; DNS-only subdomain and status polling
 *     are Cloudflare's own suggestions: .../error-524/. 522 = connection
 *     never completed: developers.cloudflare.com/fundamentals/reference/
 *     connection-limits/. Details to give the host: .../cloudflare-5xx-errors/
 *   - nginx proxy_read_timeout default 60s, counted between two reads:
 *     nginx.org/en/docs/http/ngx_http_proxy_module.html
 *   - PHP max_execution_time default 30; outside Windows, time spent waiting
 *     (e.g. system calls) is generally not counted: php.net/manual/en/
 *     info.configuration.php
 *   - WordPress HTTP requests time out after 5 s by default, filterable:
 *     wp-includes/class-wp-http.php in the WordPress 7.2 release.
 *   - Google and 5xx (crawling slows, URLs kept then eventually dropped):
 *     developers.google.com/search/docs/crawling-indexing/http-network-errors
 *   - Query Monitor is current on WordPress.org (plugin API).
 *
 * Serverlys facts: cPanel on LiteSpeed, Resource Usage, error log and Cron
 * Jobs as already published in 508-resource-limit-is-reached. No claim about
 * our own proxy timeout values. No plan or price discussed, so no plan
 * screenshot. No invented stats; example domain and IP are reserved ones.
 */
import type { Article } from "./types";

export const batch20261226Hosting: readonly Article[] = [
  {
    slug: "504-gateway-timeout-error",
    title: "504 Gateway Timeout: what it means and how to fix it",
    description:
      "A 504 Gateway Timeout means a server waited too long for another to answer. What visitors can try, and how site owners find and fix the slow part.",
    category: "Hosting",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "A 504 Gateway Timeout means one server was waiting for another server to finish the page, and gave up. Your connection reached the website's front door. Something behind that door was too slow to answer.",
      },
      {
        type: "p",
        text: "If you are visiting the site, wait a minute, reload once, and check whether it is down for everyone. If you own the site, the job is to find what is slow: usually a PHP script, a database query, a call to an outside service, or a big import running inside a normal page request.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "**Visitors:** reload once, try another network, and check for a confirmation before you repeat a payment. **Owners:** note which page fails and after how many seconds. One slow page points to a plugin, query or outside service. Every page points to an overloaded server or a fault at the host. Raising time limits only buys time; making the work faster, or moving it out of the page request, is the lasting fix.",
      },
      { type: "h2", id: "what-does-504-mean", text: "What does 504 Gateway Timeout mean?" },
      {
        type: "p",
        text: "Most websites are served by a chain of servers. A CDN or proxy takes the visitor's request and passes it to the web server, which hands it to PHP, which asks the database for content. The server that passes a request along is called a gateway. The [HTTP standard](https://www.rfc-editor.org/rfc/rfc9110.html#name-504-gateway-timeout) defines a 504 as a gateway that \"did not receive a timely response from an upstream server\" it needed to complete the request.",
      },
      {
        type: "p",
        text: "Picture a waiter who goes to the kitchen, waits, and comes back to say the food is not coming. That is why a 504 is a question about **time**, not about broken code or a wrong address.",
      },
      {
        type: "p",
        text: "The wording varies: \"504 Gateway Time-out\" with \"nginx\" underneath, \"HTTP Error 504\", \"Gateway Timeout\", or a Cloudflare page with the number 504. They describe the same event.",
      },
      { type: "h2", id: "504-vs-other-errors", text: "504 vs 502, 503, 508 and a connection timeout" },
      {
        type: "p",
        text: "These errors look alike and need different fixes, so check the number before you change anything.",
      },
      {
        type: "table",
        head: ["What you see", "What happened", "Where to go"],
        rows: [
          ["504 Gateway Timeout", "The server behind the gateway took too long to answer", "This guide"],
          ["502 Bad Gateway", "The gateway got an invalid answer, often from a crash or a wrong address", "[502 error guide](/blog/502-bad-gateway-error)"],
          ["503 Service Unavailable", "The server says it cannot take the request now: overload or maintenance", "[503 error guide](/blog/503-service-unavailable-error)"],
          ["508 Resource Limit Is Reached", "The hosting account has too many requests running at once", "[508 error guide](/blog/508-resource-limit-is-reached)"],
          ["ERR_CONNECTION_TIMED_OUT", "Your browser never connected to any server, so there is no error number", "[Connection timed out guide](/blog/err-connection-timed-out)"],
        ],
      },
      { type: "h2", id: "visitors", text: "If you are visiting someone else's website" },
      {
        type: "p",
        text: "You cannot fix the server, and most 504 errors have nothing to do with your device. These steps cover the exceptions:",
      },
      {
        type: "ol",
        items: [
          "**Wait a minute, then reload once.** A short traffic spike or a restart often clears by itself. Reloading over and over adds to the queue.",
          "**Try another network.** Turn off Wi-Fi on your phone and use mobile data. If the page loads there, a VPN, office proxy or filter on your first network may be the gateway that timed out.",
          "**Check whether it is down for everyone.** Our guide to [checking if a website is down](/blog/is-my-website-down) shows how.",
          "**Tell the owner.** Send the page address, the time and a screenshot.",
        ],
      },
      {
        type: "callout",
        title: "Did it fail while you were paying or sending a form?",
        text: "Do not submit again straight away. A 504 means nobody told you the result; it does not prove the order failed. The server may have finished the work after the gateway stopped waiting. Look for a confirmation email, check your order history and your bank, and ask the business if you are unsure.",
      },
      { type: "h2", id: "find-the-slow-part", text: "If it is your website: find the slow part first" },
      { type: "h3", text: "1. Is it one page or every page?" },
      {
        type: "p",
        text: "Open the homepage, a plain text page, and the page that failed. If only one feature fails, such as search, checkout, a report or an import, look at the code behind that feature. If everything fails, including simple pages, suspect the server, the database or a traffic spike.",
      },
      { type: "h3", text: "2. How many seconds until it fails?" },
      {
        type: "p",
        text: "Time limits are usually round numbers, so the wait is a clue. On a Mac, Linux or recent Windows computer you can measure it from a terminal (on Windows, type `curl.exe` and use `NUL` in place of `/dev/null`):",
      },
      {
        type: "code",
        lang: "shell",
        code: "curl -s -o /dev/null -w \"%{http_code} after %{time_total}s\\n\" https://www.example.com/slow-page/\n\n# Example output\n504 after 60.21s",
      },
      {
        type: "p",
        text: "A failure at almost exactly 60 seconds, every time, suggests a proxy limit: 60 seconds is the [default read timeout in nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_read_timeout), though hosts often change it. Failures at random times suggest a server that is struggling.",
      },
      { type: "h3", text: "3. What does the log say at that time?" },
      {
        type: "p",
        text: "In cPanel, open **Metrics → Errors** and the `error_log` file in your site's folder. Look for `Maximum execution time`, `cURL error 28` (an outside service did not answer in time) or a plugin's folder name at the moment of the 504. Then open **Resource Usage** and look for faults at the same time; our tutorial on [reading your Resource Usage](/tutorials/read-your-resource-usage) explains each graph. An empty log is also information: a script that is only waiting may never write an error.",
      },
      { type: "h2", id: "causes-and-fixes", text: "Common causes and how to fix each one" },
      { type: "h3", text: "Slow PHP: a plugin, theme or uncached page" },
      {
        type: "p",
        text: "If the 504 began after an update, undo that update first. Otherwise, on a staging copy or at a quiet hour, switch plugins off and turn them back on one at a time, timing the failing page after each. The free [Query Monitor](https://wordpress.org/plugins/query-monitor/) plugin lists slow queries, outside calls and the plugin responsible, on pages that still manage to finish. Remove it when you are done.",
      },
      {
        type: "p",
        text: "Then turn on page caching, so most visitors get a ready-made copy without running PHP. Our [caching guide](/blog/website-caching-guide) covers the setup. Caching will not rescue pages that must be built fresh, such as the cart, checkout and dashboard.",
      },
      { type: "h3", text: "Slow database queries" },
      {
        type: "p",
        text: "Typical signs are slow search, slow product filters, and a dashboard that gets worse as the site grows. Clear out old revisions, expired temporary data and leftover plugin tables, after taking a backup. The steps are in our [database optimization guide](/blog/database-optimization). If one plugin's query is the problem, cleaning helps only a little; update it, report it to the developer, or replace it.",
      },
      { type: "h3", text: "Waiting for an outside service" },
      {
        type: "p",
        text: "Shipping rates, payment gateways, license checks, social feeds and CRM connections all make your server call someone else's. If that service is slow, your page waits with it. WordPress gives its own outside requests five seconds by default, but a plugin can ask for longer or make several calls in a row.",
      },
      {
        type: "ul",
        items: [
          "Check the service's status page before you touch your site.",
          "Turn the connection off for a moment. If the page is suddenly quick, you have found it.",
          "Ask the plugin's developer whether the result can be cached, or fetched in the background instead of while the visitor waits.",
        ],
      },
      { type: "h3", text: "Long imports, exports, backups and reports" },
      {
        type: "p",
        text: "A job that needs ten minutes does not belong in a browser request, however generous the limits are. Split a large file into smaller ones, choose the tool's batch or background option if it has one, and run it at a quiet hour. Move regular jobs to a scheduled task: our tutorial shows how to [run WordPress tasks with a real cron job](/tutorials/replace-wp-cron-with-a-real-cron-job).",
      },
      {
        type: "p",
        text: "If an import ends in a 504, check what arrived before you start again. Part of the data may already be in place, and a second run can create duplicates.",
      },
      { type: "h3", text: "Too much traffic, or a fault at the host" },
      {
        type: "p",
        text: "If every page is slow, look at Resource Usage and your visitor statistics. A campaign, a sale or a wave of bots can fill the available PHP processes, leaving new requests in line until they time out. If usage is low and even a plain page fails, the fault is probably outside your account, and your host needs to look.",
      },
      { type: "h2", id: "cloudflare-504-524", text: "Cloudflare: 504 vs 524" },
      {
        type: "p",
        text: "With Cloudflare in front of your site, the number and the look of the page tell you where to search:",
      },
      {
        type: "table",
        head: ["What you see", "What Cloudflare's documentation says", "What to do"],
        rows: [
          ["504 on a Cloudflare-branded page", "Your own server answered with a 504, and Cloudflare passed it on", "Look behind Cloudflare: your site, then your host"],
          ["504 on a blank, unbranded page", "The error came from Cloudflare; broken compression at your server is one known cause", "Check Cloudflare's status page, then test with compression off at your server"],
          ["524 A timeout occurred", "Cloudflare connected, but got no response within 125 seconds by default", "Shorten the request or move it to the background"],
          ["522 Connection timed out", "The connection to your server was never properly established", "Check the server, its firewall and the DNS address"],
        ],
      },
      {
        type: "p",
        text: "The first two rows come from Cloudflare's page on [errors 502 and 504](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-502-504/), the third from its page on [error 524](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/). Only Enterprise customers can raise the 125-second limit. For long admin jobs, Cloudflare suggests a subdomain that is not proxied (\"DNS only\"). That exposes your server's real address and skips Cloudflare's protection, so use it only for tools that need it, behind a login.",
      },
      {
        type: "p",
        text: "To test your server without the CDN, tell `curl` which address to use. Replace the example IP with your server's own:",
      },
      {
        type: "code",
        lang: "shell",
        code: "curl -s -o /dev/null -w \"%{http_code} after %{time_total}s\\n\" \\\n  --resolve www.example.com:443:203.0.113.10 https://www.example.com/slow-page/",
      },
      {
        type: "p",
        text: "If the direct request is just as slow, the CDN is only the messenger.",
      },
      { type: "h2", id: "shared-hosting-limits", text: "What you can and cannot change on shared hosting" },
      {
        type: "p",
        text: "Many 504 guides tell you to edit nginx or Apache settings. On shared hosting you normally cannot, because those files serve every customer on the machine. The usual split looks like this:",
      },
      {
        type: "table",
        head: ["Setting or task", "Who can change it", "Does it help with a 504?"],
        rows: [
          ["Plugins, theme, page caching", "You", "Often the real fix"],
          ["Database cleanup", "You", "Yes, when queries are slow"],
          ["Scheduled jobs", "You, in Cron Jobs", "Yes, for long tasks"],
          ["PHP version, `memory_limit`, `max_execution_time`", "You, in cPanel, often up to a maximum set by the host", "Sometimes"],
          ["Web server and proxy timeouts", "Your host", "Only for a job that is slow for a good reason"],
          ["Database server settings, slow query log", "Your host", "Useful for diagnosis; ask"],
          ["Cloudflare's 125-second limit", "Cloudflare Enterprise customers", "Rarely the right fix"],
        ],
      },
      { type: "h3", text: "Why raising max_execution_time often does nothing" },
      {
        type: "p",
        text: "This PHP setting limits how long a script may run, and the default is 30 seconds. Two things surprise people. First, it does not control the gateway: if PHP may run for 300 seconds but the proxy waits 60, the visitor still sees a 504 at 60. Second, the [PHP manual](https://www.php.net/manual/en/info.configuration.php#ini.max-execution-time) notes that on most non-Windows servers, time spent waiting, for example in system calls, is not counted. So a script stuck waiting on another service can run well past the limit.",
      },
      {
        type: "p",
        text: "Raise it when the log actually says `Maximum execution time of … seconds exceeded`. The setting sits beside the ones in our tutorial on [raising PHP limits](/tutorials/raise-php-upload-and-memory-limits). Go up in modest steps, and set it back after a one-off import.",
      },
      { type: "h2", id: "what-to-send-your-host", text: "What to send your host" },
      {
        type: "p",
        text: "A ticket that says \"my site is slow\" starts a conversation. This starts an investigation:",
      },
      {
        type: "ul",
        items: [
          "The exact page address and what you clicked.",
          "The date, time and **time zone** of at least one failure.",
          "How many seconds passed before the error, and whether it happens every time.",
          "A screenshot, including the Ray ID if it is a Cloudflare page.",
          "What changed recently, and what you have already ruled out.",
        ],
      },
      { type: "h2", id: "prevent", text: "How to stop 504 errors coming back" },
      {
        type: "ul",
        items: [
          "**Time your important pages monthly.** A checkout that takes 20 seconds today is a likely 504 on your next busy day.",
          "**Schedule heavy jobs for quiet hours,** and avoid running backups, imports and scans together.",
          "**Remove connections you no longer use.** Each outside service is one more thing to wait for.",
          "**Move up when the numbers say so.** If caching is on, the slow code is gone and real visitors still fill your limits, the site needs more resources.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is a 504 error my fault or the website's?" },
      {
        type: "p",
        text: "It is nearly always on the website's side. The exception is a VPN, office proxy or filter on your own network that times out. If the page loads on mobile data but not on your usual connection, look there.",
      },
      { type: "h3", text: "How long does a 504 Gateway Timeout last?" },
      {
        type: "p",
        text: "There is no set length. One caused by a brief traffic spike can clear in a minute. One caused by a slow query, a stuck plugin or an outside service returns until that cause is fixed.",
      },
      { type: "h3", text: "Does a 504 error hurt SEO?" },
      {
        type: "p",
        text: "A short one is unlikely to matter. [Google says](https://developers.google.com/search/docs/crawling-indexing/http-network-errors) server errors make its crawlers slow down temporarily, and that pages already indexed are kept at first but eventually dropped if the errors continue. Treat a 504 that lasts for days as urgent.",
      },
      { type: "h3", text: "Will a CDN fix 504 errors?" },
      {
        type: "p",
        text: "It can help by serving cached pages and files, which leaves your server less to do. It cannot speed up a checkout, search or report that your server must build each time, and it adds a time limit of its own.",
      },
      { type: "h3", text: "Why do I get a 504 only in the WordPress dashboard?" },
      {
        type: "p",
        text: "Dashboard pages are not served from the page cache, and they do heavier work: update checks, reports, imports and bulk edits. Visitors may see fast cached pages while you see timeouts. Look for a plugin that loads on that dashboard screen.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Start with two facts: which page fails, and after how many seconds. They narrow the cause faster than any setting you could change.",
      },
      {
        type: "p",
        text: "Serverlys [hosting](/hosting) comes with cPanel, so the error log, Resource Usage, PHP settings and Cron Jobs used here are in your own account. If you host with us and cannot tell which side is slow, send [support](/support) the details listed above by email or chat, and we will check the server side with you.",
      },
    ],
  },
];
