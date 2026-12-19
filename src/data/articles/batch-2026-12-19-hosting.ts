/**
 * One article published 2026-12-19 (Hosting).
 *
 *   · 508-resource-limit-is-reached
 *                         "508 resource limit is reached", "resource limit is
 *                         reached", "error 508", "508 error wordpress",
 *                         "entry processes limit", "cpanel resource usage",
 *                         "cloudlinux lve limits", "how to fix 508 error"
 *                         (estimated targets, volumes not verified). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Covers: what the error means
 *                         (entry-process limit), the full set of account
 *                         limits in plain English, causes (spikes, bots,
 *                         heavy plugins, wp-cron, xmlrpc/login attacks, slow
 *                         pages piling up), reading the cPanel page, fixes in
 *                         order, and when the answer is a bigger plan.
 *
 * Linked, not repeated:
 *   - 503-service-unavailable-error (the 503 side, maintenance file; its
 *     Resource Usage table is extended here, not copied),
 *   - brute-force-attacks (xmlrpc.php and login protection in depth),
 *   - cron-jobs-cpanel + tutorial replace-wp-cron-with-a-real-cron-job (the
 *     cron screens step by step), log-in-to-cpanel tutorial,
 *   - should-you-block-ai-crawlers (robots.txt rules for crawlers),
 *   - website-caching-guide, speed-up-wordpress, database-optimization,
 *     php-8-2-end-of-life-update-php-version,
 *   - inodes-explained (file-count limit, a different symptom),
 *   - how-much-hosting-do-you-need, shared-hosting-vs-vps.
 *
 * External facts (checked 2026-12-19):
 *   - LVE limit names and behaviour: SPEED (CPU), PMEM (physical memory), IO,
 *     IOPS, EP (entry processes), NPROC; EP reached -> Apache "will return
 *     error code 508"; NPROC / PMEM reached -> usually 500 or 503; CPU and IO
 *     reached -> slower, processes throttled not killed; EP counts entries per
 *     new CGI/PHP HTTP request, and cron/SSH are counted too:
 *     docs.cloudlinux.com/cloudlinuxos/limits/
 *   - "Resource Usage client plugin" with Dashboard, Current Usage (average,
 *     limit, faults) and Snapshot (process list, database and HTTP queries)
 *     tabs, reached from "CPU and concurrent connection usage":
 *     docs.cloudlinux.com/cloudlinuxos/lve_manager/#resource-usage-client-plugin
 *   - cPanel "CPU and Concurrent Connection Usage" (Metrics) exists only on
 *     CloudLinux servers: docs.cpanel.net/cpanel/metrics/cpu-and-concurrent-connection-usage/
 *   - WP-Cron runs on page loads; `define( 'DISABLE_WP_CRON', true );` and a
 *     system cron calling wp-cron.php with wget --delete-after:
 *     developer.wordpress.org/plugins/cron/hooking-wp-cron-into-the-system-task-scheduler/
 *   - Google does not support crawl-delay in robots.txt:
 *     developers.google.com/search/docs/crawling-indexing/robots/robots_txt
 *   Default limit values from the CloudLinux page (EP 20 etc.) are NOT quoted:
 *   every host sets its own.
 *
 * Serverlys facts and where they come from:
 *   - cPanel, LiteSpeed caching, daily backups, free migration: src/data/pricing.ts
 *     (INCLUDES).
 *   - CloudLinux + the Resource Usage page on the Serverlys cPanel server:
 *     recorded as checked on the server in src/data/articles/batch-2026-12-04b.ts
 *     and stated in batch-2026-12-07-hosting.ts / batch-2026-12-07-performance.ts.
 *     No per-plan CPU / entry-process / I/O numbers are quoted (none published).
 *   - RAM per plan 2 GB Starter to 8 GB Business: src/data/faqs.ts.
 *   - Upgrade any time, prorated: src/data/faqs.ts ("Can I upgrade my plan later?").
 *   - VPS is "Coming soon" (src/app/(en)/vps-hosting/_content.ts), so the
 *     article does not offer a Serverlys VPS; it links the comparison post.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted in text (the plan screenshot shows the page as captured), no
 * competitor disparaged, no invented stats.
 */
import type { Article } from "./types";

export const batch20261219Hosting: readonly Article[] = [
  {
    slug: "508-resource-limit-is-reached",
    title: "508 Resource Limit Is Reached: what it means and how to fix it",
    seoTitle: "508 Resource Limit Is Reached: what it means, how to fix",
    description:
      "What the 508 Resource Limit Is Reached error means on shared hosting, how to see which limit your site hit in cPanel, and the fixes that stop it coming back.",
    category: "Hosting",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "Your website was fine this morning. Now some visitors, or you, get a plain white page that says **\"508 Resource Limit Is Reached\"** and something like \"The website is temporarily unable to service your request as it exceeded resource limit. Please try again later.\" A minute later the site loads again. Then it happens again at the next busy moment.",
      },
      {
        type: "p",
        text: "Nothing is broken and nobody has hacked the server. The error is your hosting account telling you it reached one of its limits. This guide explains what those limits are in plain English, what usually pushes a site over them, how to see exactly which one you hit in cPanel, and the fixes, in the order that solves the problem fastest.",
      },
      {
        type: "h2",
        id: "what-does-508-mean",
        text: "What does \"508 Resource Limit Is Reached\" mean?",
      },
      {
        type: "p",
        text: "\"508 Resource Limit Is Reached\" means your hosting account is already handling as many requests at the same moment as it is allowed to, so the server turns new visitors away until some of those requests finish. It is a limit on your account, not a fault on the server, and it clears by itself once the busy moment passes.",
      },
      {
        type: "p",
        text: "You see it on shared hosting that runs **CloudLinux**, the operating system many cPanel hosts use to give every account its own fenced-off share of the server. CloudLinux's documentation says that when an account reaches its **entry processes** limit, the web server [returns error code 508](https://docs.cloudlinux.com/cloudlinuxos/limits/). The limit exists so one busy site cannot slow down every other site on the same machine. Your job is to find out why your site needs so many requests at once, and make each one cheaper.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "A 508 means too many requests were running at the same moment on your account. Open **Resource Usage** in cPanel to see which limit was hit and when. The usual fixes, in order: turn on page caching, block bad bots and attacks on `wp-login.php` and `xmlrpc.php`, replace WP-Cron with a real cron job, find the slow plugin or page, and move heavy jobs such as backups to quiet hours. If the faults continue on ordinary days after all that, the site needs a bigger plan.",
      },
      { type: "h2", id: "how-limits-work", text: "How shared hosting resource limits work" },
      {
        type: "p",
        text: "On a CloudLinux server, each hosting account lives inside a **Lightweight Virtual Environment (LVE)**: a container with its own ceiling for CPU, memory, disk activity and processes. Your site can use anything up to that ceiling. When it tries to go over, CloudLinux either slows it down or refuses the extra work, depending on which limit it is.",
      },
      {
        type: "p",
        text: "Here are the limits CloudLinux describes, what each one means in everyday terms, and what visitors notice when you hit it:",
      },
      {
        type: "table",
        head: ["Limit (CloudLinux name)", "What it means", "What happens when you hit it"],
        rows: [
          ["Entry processes (EP)", "How many requests your account works on at the very same moment: each page that runs PHP, plus cron jobs and SSH sessions", "New requests are refused with **508 Resource Limit Is Reached**"],
          ["CPU (SPEED)", "How much processor time your account can use", "Pages slow down. No error, just waiting"],
          ["Physical memory (PMEM)", "How much RAM your account's processes can use at once", "Processes are stopped, which usually shows as a **500** or **503** error"],
          ["Number of processes (NPROC)", "The total number of processes running in your account", "No new process can start, which often shows as **500** or **503**"],
          ["I/O", "How fast your account can read from and write to disk", "Disk work is slowed down, not stopped, so pages and backups crawl"],
          ["IOPS", "How many disk read and write operations per second", "Same as I/O: things get slower"],
        ],
      },
      {
        type: "p",
        text: "Two things follow from this table. First, the 508 is specifically about **requests piling up**, not about the size of your site or how much disk space you have. Second, the limits feed each other: when CPU or disk is slow, every request takes longer, more of them overlap, and that is exactly how a site runs into its entry-process limit. That is why a slow site and a 508 error so often appear together.",
      },
      {
        type: "p",
        text: "Every host sets its own numbers for these limits, so the values you see in your account may be different from a friend's account at another company. What matters is how close you run to your own ceiling, and that is what the cPanel page shows.",
      },
      { type: "h2", id: "508-vs-503", text: "508 vs 503 and 500: why the error code changes" },
      {
        type: "p",
        text: "The same overloaded account can show different errors depending on which limit gives way first. Too many requests at once gives a 508. Running out of memory or processes usually gives a 503 or a 500. If you have seen all three on the same site in the same week, you are almost certainly looking at one problem, not three.",
      },
      {
        type: "p",
        text: "If your error says **503 Service Unavailable**, or WordPress says it is \"briefly unavailable for scheduled maintenance\", start with our guide to the [503 Service Unavailable error](/blog/503-service-unavailable-error), which also covers the stuck maintenance file and server-side causes. A **500 Internal Server Error** has many causes besides limits, from a broken `.htaccess` to a plugin crash: see the [500 error guide](/blog/500-internal-server-error).",
      },
      { type: "h2", id: "common-causes", text: "What usually causes a 508 error" },
      {
        type: "p",
        text: "In almost every case, one of these is behind it. Several often happen together:",
      },
      {
        type: "ul",
        items: [
          "**A real traffic spike.** A newsletter goes out, a post is shared, or a sale starts, and many visitors arrive in the same minute. Without caching, each visit runs PHP and the database, and they queue up.",
          "**Bots and crawlers.** Search engines, SEO tools, AI crawlers and scrapers can request hundreds of pages in a short time, often pages nobody visits, such as filtered product lists or old archives. They count against your limits exactly like people do.",
          "**Attacks on the login.** Automated tools trying passwords against `wp-login.php`, or sending many attempts at once through `xmlrpc.php`. Each attempt runs WordPress in full. Our guide to [brute-force attacks](/blog/brute-force-attacks) explains how they work.",
          "**Heavy plugins and slow pages.** Search, filter, related-posts, statistics and page-builder plugins can make a single page take seconds to build. A page that takes five seconds holds its slot five times longer than a page that takes one, so fewer visitors fit at once.",
          "**WP-Cron.** WordPress runs its scheduled tasks, such as publishing posts, sending emails and plugin jobs, by checking on every page load. On a busy site, or one with many scheduled tasks, those extra requests pile on top of visitor traffic. Cron jobs count as entry processes too.",
          "**Backups, imports and big updates.** A backup plugin zipping the whole site, a product import or a large media upload keeps processes and disk busy for minutes. If it runs at your busiest hour, visitors get the 508.",
          "**A slow external service.** A page that waits on a slow payment, shipping or social media API keeps its request open while it waits, which uses up a slot even though your server is doing almost nothing.",
        ],
      },
      { type: "h2", id: "check-usage-cpanel", text: "How to check which limit you hit in cPanel" },
      {
        type: "p",
        text: "Do this before you change anything. It turns guessing into knowing, and it tells you whether your fixes work afterwards. The page comes from CloudLinux: CloudLinux calls it the [Resource Usage plugin](https://docs.cloudlinux.com/cloudlinuxos/lve_manager/#resource-usage-client-plugin), and cPanel lists it under **Metrics**, where it may be labelled **Resource Usage** or [CPU and Concurrent Connection Usage](https://docs.cpanel.net/cpanel/metrics/cpu-and-concurrent-connection-usage/) depending on the server.",
      },
      {
        type: "ol",
        items: [
          "**Log in to cPanel.** Our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where to find the address and password.",
          "**Open Metrics, then Resource Usage** (or CPU and Concurrent Connection Usage). If you cannot find either, use the search box at the top of cPanel.",
          "**Read the Dashboard.** It says whether your account was limited recently and, if so, which resource caused it. If it says your site has not hit any limits, the 508 came from somewhere else: tell your host.",
          "**Open Current Usage.** Here each resource has an average, its limit and a **faults** count. A fault is one time your account hit that limit. Change the time frame to the last day or week, and look for the hours when faults appear.",
          "**Open Snapshot for a busy moment.** Pick the date and time of a fault. CloudLinux shows the processes that were running, and on cPanel the database queries and HTTP requests, so you can see which URLs were being hit. A long list of `wp-login.php`, `xmlrpc.php` or the same search URL tells you a lot.",
          "**Compare with your visitor log.** In cPanel, **Metrics → Visitors** shows recent requests per domain, and **Metrics → Errors** shows the error log. Match their times to the faults.",
        ],
      },
      {
        type: "table",
        head: ["What the page shows", "What it usually means", "Where to start"],
        rows: [
          ["Entry-process faults at busy times", "Too many uncached requests at once", "Caching (Fix 1), then bots (Fix 2)"],
          ["Entry-process faults at night or at random times", "Bots, attacks or scheduled jobs, not customers", "Fix 2 and Fix 3"],
          ["CPU close to its limit for hours", "Pages are expensive to build", "Caching, then the slow plugin or page (Fix 4)"],
          ["Memory or process faults", "One heavy job or too many processes at once", "Fix 4 and Fix 5"],
          ["I/O or IOPS at the limit", "Lots of disk work: backups, imports, logs", "Fix 5"],
          ["Faults every day even after all fixes", "The site has outgrown the plan", "Upgrade (see below)"],
        ],
      },
      { type: "h2", id: "how-to-fix", text: "How to fix the 508 error, step by step" },
      {
        type: "p",
        text: "Work through these in order and check Resource Usage again a day after each change. The first two fix most cases on their own.",
      },
      { type: "h3", text: "Fix 1: turn on page caching" },
      {
        type: "p",
        text: "Page caching saves a ready-made copy of each page and hands it to the next visitor without running PHP or touching the database. A cached visit is served directly by the web server, so it barely touches the limits that cause a 508. On a LiteSpeed server, the free **LiteSpeed Cache** plugin does this for WordPress. Our [website caching guide](/blog/website-caching-guide) explains the layers, and [how to speed up WordPress](/blog/speed-up-wordpress) covers the rest of the basics, from images to plugins.",
      },
      {
        type: "p",
        text: "Remember that some pages cannot be cached: the cart, checkout, account pages and logged-in admin pages. On a store, those pages are where most of the work happens, so keep them as light as you can.",
      },
      { type: "h3", text: "Fix 2: block bad bots and login attacks" },
      {
        type: "p",
        text: "If the Snapshot or Visitors list is full of requests from the same few IP addresses, or of requests to `wp-login.php` and `xmlrpc.php`, the traffic is not customers. Block it before it reaches WordPress:",
      },
      {
        type: "ul",
        items: [
          "**Block the worst IP addresses** with **IP Blocker** in cPanel's Security section. Treat this as first aid: attackers change addresses.",
          "**Turn off XML-RPC** if nothing on your site uses it (the WordPress mobile app and some older plugins do). Our [brute-force guide](/blog/brute-force-attacks) has the `.htaccess` rule and explains how to check first.",
          "**Protect the login page** with limited login attempts and two-factor authentication, also covered in the brute-force guide.",
          "**Slow down crawlers that respect robots.txt.** Disallow endless URL variations such as `?filter=` or internal search results, and decide which AI crawlers you want: see [should you block AI crawlers](/blog/should-you-block-ai-crawlers). Some crawlers honour a `Crawl-delay` line, but Google [does not support crawl-delay](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt), so do not count on it for Googlebot.",
          "**Put a CDN or firewall in front** if attacks keep coming back. Our [DDoS guide](/blog/stop-ddos-attacks) and [CDN setup guide](/blog/cdn-setup-guide) explain the options.",
        ],
      },
      { type: "h3", text: "Fix 3: replace WP-Cron with a real cron job" },
      {
        type: "p",
        text: "WordPress's own documentation explains that WP-Cron [checks for due tasks on each page load](https://developer.wordpress.org/plugins/cron/hooking-wp-cron-into-the-system-task-scheduler/). Turning that off and running the tasks on a fixed schedule takes the extra work out of your visitors' requests. First add this line to `wp-config.php`, above the line that says \"That's all, stop editing\":",
      },
      {
        type: "code",
        lang: "php",
        code: "define( 'DISABLE_WP_CRON', true );",
      },
      {
        type: "p",
        text: "Then, in cPanel under **Advanced → Cron Jobs**, add a job that calls `wp-cron.php` on a schedule. Every 15 minutes is a sensible start for most sites. Replace `example.com` with your domain:",
      },
      {
        type: "code",
        lang: "bash",
        code: "*/15 * * * * wget -q --delete-after https://example.com/wp-cron.php >/dev/null 2>&1",
      },
      {
        type: "p",
        text: "Our [tutorial on replacing WP-Cron with a real cron job](/tutorials/replace-wp-cron-with-a-real-cron-job) walks through the screens, and [cron jobs in cPanel](/blog/cron-jobs-cpanel) explains the schedule fields and what `>/dev/null 2>&1` does. Do not schedule it every minute: each run is a request that counts against the same limits.",
      },
      { type: "h3", text: "Fix 4: find the slow plugin or page" },
      {
        type: "p",
        text: "If the Snapshot shows the same URLs again and again, start there. A search page, a product filter or a page with a heavy slider is often the culprit. For plugins, test like this:",
      },
      {
        type: "ol",
        items: [
          "Take a backup, or check that last night's backup exists.",
          "Deactivate one suspect plugin, starting with search, filter, statistics, related-posts, security scanners and backup plugins.",
          "Wait a day, or until your next busy period, and look at Resource Usage again.",
          "If the faults drop, replace the plugin with a lighter one or change its settings, for example turn off its live statistics or schedule its scans for the night. If not, turn it back on and try the next one.",
        ],
      },
      {
        type: "p",
        text: "Two quick wins while you are there: run a supported PHP version, since newer versions are usually faster (see [updating your PHP version](/blog/php-8-2-end-of-life-update-php-version)), and clean up a database that has grown with old revisions and expired data, as described in [database optimization](/blog/database-optimization).",
      },
      { type: "h3", text: "Fix 5: move heavy jobs to quiet hours" },
      {
        type: "p",
        text: "Backups, product imports, image optimisation in bulk and broken-link scans are all fine, just not at 10 a.m. on a weekday. Schedule them for the hours your Resource Usage graph shows as quiet. If your host already makes daily backups, you may not need a backup plugin creating a second full copy every night.",
      },
      { type: "h2", id: "not-the-same-problem", text: "What a 508 is not" },
      {
        type: "p",
        text: "A 508 is not about disk space or the number of files. If uploads fail, email bounces or cPanel warns that you are out of space or **inodes**, that is a different limit with different fixes: see [inodes explained](/blog/inodes-explained). And a 508 is not a sign your site is down for everyone all the time. If the site does not load at all, from anywhere, for a long time, check whether the domain or server is reachable first.",
      },
      { type: "h2", id: "when-to-upgrade", text: "When a bigger plan is the real fix" },
      {
        type: "p",
        text: "Optimising first is not about avoiding an upgrade. A heavy, uncached site will hit the limits of a bigger plan too, just later. But once caching is on, bots are blocked and cron is under control, it is time to move up if:",
      },
      {
        type: "ul",
        items: [
          "Resource Usage still shows faults on **ordinary days**, not just during a one-off spike.",
          "The traffic in your logs is **real visitors**, and there are more of them every month.",
          "You run a store, membership site or booking system where most pages are personal and cannot be cached.",
          "You need to run long jobs or background workers that do not fit a website plan at all.",
        ],
      },
      {
        type: "p",
        text: "Our guide on [how much hosting you need](/blog/how-much-hosting-do-you-need) helps you size the next plan, and [shared hosting vs VPS](/blog/shared-hosting-vs-vps) explains when a server of your own makes more sense than a bigger shared one.",
      },
      { type: "h2", id: "serverlys", text: "Resource limits on Serverlys" },
      {
        type: "p",
        text: "Serverlys [cloud hosting](/hosting) runs cPanel on LiteSpeed servers with CloudLinux, so every step in this guide works in your own account: the **Resource Usage** page shows your usage and any faults, the free LiteSpeed Cache plugin handles page caching for WordPress, and Cron Jobs, IP Blocker and the error log are all in cPanel. Plans include daily backups, so you do not need a backup plugin adding load at night.",
      },
      {
        type: "p",
        text: "Each plan states its memory, from 2 GB on Starter Cloud to 8 GB on Business Cloud, and you can upgrade at any time, with the change prorated to your billing cycle. Moving from another host because of constant 508 errors? We include a [free website migration](/migrations).",
      },
      {
        type: "image",
        src: "/blog/plans/hosting-plans.webp",
        alt: "Serverlys cloud hosting plan cards: Starter Cloud with 2 GB RAM, Plus Cloud with 4 GB, Turbo Cloud with 6 GB and Business Cloud with 8 GB, each with cPanel and LiteSpeed caching.",
        w: 1408,
        h: 1749,
        caption: "Serverlys cloud hosting plans as of December 2026. Check [serverlys.com/hosting](/hosting) for current pricing.",
        href: "/hosting",
      },
      {
        type: "p",
        text: "Not sure what your Resource Usage page is telling you? [Contact support](/support) by email or chat and we will read it with you and tell you whether the fix is caching, bots or a bigger plan.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What does 508 Resource Limit Is Reached mean?" },
      {
        type: "p",
        text: "It means your hosting account reached its limit on requests it can handle at the same moment, called entry processes, so the server refused new requests for a short time. It is a limit on your account on a CloudLinux server, not a server crash, and it clears when the busy moment passes.",
      },
      { type: "h3", text: "How long does a 508 error last?" },
      {
        type: "p",
        text: "Usually seconds to minutes. As soon as enough running requests finish, new visitors get through again. If it keeps returning, something keeps pushing the account to its limit, and the Resource Usage page in cPanel shows when and why.",
      },
      { type: "h3", text: "Can a 508 error hurt my SEO?" },
      {
        type: "p",
        text: "A few short episodes are unlikely to matter. Repeated errors at the moment search engines crawl your site can mean pages are fetched less often, and every error is a visitor who did not see your page. Fixing the cause is worth it for both reasons.",
      },
      { type: "h3", text: "What are entry processes in cPanel?" },
      {
        type: "p",
        text: "Entry processes are the number of requests your account is working on at the same moment. Each visit that runs PHP counts as one while it is being built, and so do cron jobs and SSH sessions. They are not the number of visitors per day: a site with many visitors and fast, cached pages can use very few.",
      },
      { type: "h3", text: "Can I ask my host to raise the limit?" },
      {
        type: "p",
        text: "You can ask, and some hosts will adjust limits within a plan, but the usual answer is a bigger plan, because the limits are what keep the server fair for everyone on it. It is worth fixing caching, bots and cron first, so you know the extra room is for real visitors.",
      },
      { type: "h3", text: "Why do I get a 508 when my site has hardly any visitors?" },
      {
        type: "p",
        text: "Because bots, login attacks, WP-Cron or a backup job are using the slots instead. Look at the Snapshot and Visitors pages in cPanel: requests to `wp-login.php`, `xmlrpc.php` or the same URL hundreds of times point to traffic you can block.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Open Resource Usage now, while the problem is fresh, and note which limit shows faults and at what times. Then work through the fixes in order: caching, bots, cron, the slow plugin, heavy jobs. If you also see 503 errors, read the [503 guide](/blog/503-service-unavailable-error), and if your WordPress login is under attack, the [brute-force guide](/blog/brute-force-attacks) is the next stop.",
      },
    ],
  },
];
