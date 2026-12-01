/**
 * One article published 2026-12-01 (second of the day).
 *
 *   · 500-internal-server-error
 *                         "500 internal server error", "http error 500",
 *                         "500 internal server error wordpress", "this page
 *                         isn't working http error 500", "how to fix 500
 *                         error cpanel", "internal server error htaccess".
 *                         Evergreen support question. is-my-website-down
 *                         lists 500 in one table row; wordpress-white-screen-
 *                         death and the fix-error-establishing-database-
 *                         connection tutorial cover neighbours; those are
 *                         linked, not repeated.
 *
 * Browser error texts are the stock Chrome / Firefox wording. cPanel labels
 * (Metrics → Errors, File Manager → Show Hidden Files, Permissions, Select
 * PHP Version / MultiPHP Manager, MultiPHP INI Editor) are stock and match
 * the Serverlys cPanel server (both PHP tools exist there, see
 * php-8-2-end-of-life-update-php-version). WordPress constants (WP_DEBUG,
 * WP_DEBUG_LOG, WP_DEBUG_DISPLAY, WP_MEMORY_LIMIT) and wp-content/debug.log
 * are WordPress core. No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261201b: readonly Article[] = [
  {
    slug: "500-internal-server-error",
    title: "500 Internal Server Error: what it means and how to fix it",
    seoTitle: "How to fix a 500 Internal Server Error (WordPress + cPanel)",
    description:
      "A 500 error means your site's code or server settings failed, not that your files are gone. How to read the error log, and fix the six usual causes on WordPress and cPanel, even when the dashboard is down.",
    category: "Getting started",
    published: "2026-12-01",
    body: [
      {
        type: "p",
        text: "You open your website and get a plain page that says \"500 Internal Server Error\", or Chrome's \"This page isn't working. HTTP ERROR 500\". Sometimes the whole site is down; sometimes only the dashboard, the checkout or one page.",
      },
      {
        type: "p",
        text: "The good news: a 500 almost never means your content is lost. It means the server tried to build the page and something in the code or settings made it fail. The server knows exactly what went wrong, it just will not tell visitors. Your job is to read the message it wrote down, and fix that one thing.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Undo whatever changed most recently. Then read the **error log** (cPanel → **Metrics → Errors**, or the `error_log` file in your site's folder): it names the file and line that failed. The usual causes are a bad line in **`.htaccess`**, a **plugin or theme** update, the wrong **PHP version**, PHP running out of **memory**, or **file permissions** set too open. Each one has a fix below that works without the dashboard.",
      },
      { type: "h2", id: "what-it-means", text: "What a 500 error actually means" },
      {
        type: "p",
        text: "Every time someone opens a page, the server sends back a three-digit status code. Codes starting with **4** mean the request was wrong (a 404 is a page that does not exist). Codes starting with **5** mean the server itself failed. A **500** is the general \"something broke on our side\" code, used when the server has no more specific one to give.",
      },
      {
        type: "p",
        text: "You will see it worded a few ways, but they are the same error:",
      },
      {
        type: "table",
        head: ["Where", "What you see"],
        rows: [
          ["Chrome, Edge", "\"This page isn't working. yourbrand.com is currently unable to handle this request. HTTP ERROR 500\""],
          ["Firefox, Safari", "Often a blank white page, or the server's own \"Internal Server Error\" page"],
          ["Apache / cPanel servers", "\"Internal Server Error. The server encountered an internal error or misconfiguration and was unable to complete your request.\""],
          ["WordPress", "\"There has been a critical error on this website.\" (WordPress's friendlier wrapper around the same failure)"],
        ],
      },
      {
        type: "p",
        text: "Not sure it is your site and not your internet? Our guide on [how to tell if your website is down](/blog/is-my-website-down) explains the other error types. If it is a 500, keep reading.",
      },
      { type: "h2", id: "first-steps", text: "Step 1: Three quick checks before touching anything" },
      {
        type: "ol",
        items: [
          "**Reload once, a minute later.** A 500 that appears during an update or a traffic spike can clear by itself. If it does not, it will not; move on.",
          "**Ask what changed.** A plugin update, a new theme, a code edit, a PHP version change, a new redirect rule? A 500 that started at a specific moment is almost always caused by what happened at that moment. If you can undo it, undo it first.",
          "**Take a backup** before you edit any file. Every fix below is reversible, but a backup means you never have to rely on that. Our [website backup tutorial](/blog/website-backup-tutorial) shows how in cPanel.",
        ],
      },
      { type: "h2", id: "error-log", text: "Step 2: Read the error log (it tells you the answer)" },
      {
        type: "p",
        text: "This is the step most people skip, and it is the one that saves the most time. The browser only says \"500\". The server's log says which file, which line and why.",
      },
      {
        type: "ol",
        items: [
          "Log in to cPanel (our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where) and open **Metrics → Errors**. It lists the most recent server errors, newest first.",
          "Also open **File Manager**, go to your site's folder (usually `public_html`) and look for a file called `error_log`. Right-click it and choose **View**. PHP writes its errors here. Scroll to the **bottom** for the newest lines.",
          "Reload your broken page, then look again. The newest line at the moment you reloaded is your error.",
        ],
      },
      {
        type: "p",
        text: "You do not have to understand every word. Look for these patterns:",
      },
      {
        type: "table",
        head: ["The log line contains…", "It points to"],
        rows: [
          ["`.htaccess: Invalid command` or `RewriteRule: bad flag`", "Cause 1: a broken line in `.htaccess`"],
          ["`PHP Fatal error` with a path in `wp-content/plugins/…`", "Cause 2: that plugin (the folder name is the plugin)"],
          ["`PHP Fatal error` with a path in `wp-content/themes/…`", "Cause 2: your theme"],
          ["`Call to undefined function` or `syntax error, unexpected`", "Cause 3: PHP version mismatch, or a typo in code you just edited"],
          ["`Allowed memory size of … bytes exhausted`", "Cause 4: PHP ran out of memory"],
          ["`is writable by group` or `SoftException`", "Cause 5: file or folder permissions too open"],
        ],
      },
      {
        type: "p",
        text: "If the log is empty and the site runs WordPress, turn on WordPress's own log. In File Manager, open `wp-config.php` with **Edit** and, just above the line `/* That's all, stop editing! */`, add:",
      },
      {
        type: "code",
        lang: "php",
        code: "define( 'WP_DEBUG', true );\ndefine( 'WP_DEBUG_LOG', true );\ndefine( 'WP_DEBUG_DISPLAY', false );",
      },
      {
        type: "p",
        text: "Reload the broken page, then open `wp-content/debug.log`. The last lines are the error. `WP_DEBUG_DISPLAY` set to `false` keeps the error out of your visitors' sight. When you are done, change `WP_DEBUG` back to `false`, because the log can grow large and should not stay on.",
      },
      { type: "h2", id: "causes", text: "Step 3: Fix the cause" },
      { type: "h3", text: "Cause 1: A bad line in .htaccess" },
      {
        type: "p",
        text: "The `.htaccess` file holds server rules: redirects, HTTPS, caching. One typo, or a rule for a module the server does not have, and Apache refuses to serve anything from that folder, which shows up as a 500 on every page. It is the most common cause right after someone \"just added one redirect\".",
      },
      {
        type: "ol",
        items: [
          "In File Manager, click **Settings** (top right) and tick **Show Hidden Files (dotfiles)**, or you will not see the file.",
          "Download `.htaccess` to your computer so you can put it back.",
          "Rename it on the server to `.htaccess-old` and reload the site.",
          "If the site loads, the problem was in that file. On WordPress, go to **Settings → Permalinks** and click **Save Changes**: WordPress writes a fresh, clean `.htaccess`. Then add back only the rules you really need, one at a time, testing after each. Our [.htaccess redirects guide](/blog/htaccess-redirects) has correct examples.",
        ],
      },
      { type: "h3", text: "Cause 2: A plugin or theme" },
      {
        type: "p",
        text: "If the log names a folder under `wp-content/plugins/` or `wp-content/themes/`, that is your culprit. If the log is unclear but the error started after updates, switch everything off and test:",
      },
      {
        type: "ol",
        items: [
          "In File Manager, open `public_html/wp-content`.",
          "Rename the `plugins` folder to `plugins-off`. WordPress cannot find the plugins and turns them all off. Your settings are kept.",
          "Reload the site. If it loads, a plugin caused the 500.",
          "Rename the folder back to `plugins`, log in, and turn the plugins on one at a time, reloading after each, until the 500 returns. Leave that one off and look for an update or an alternative.",
          "If switching plugins off did not help, do the same with your theme: rename its folder inside `wp-content/themes`, and WordPress falls back to a default theme (keep one installed, such as a recent Twenty-something theme).",
        ],
      },
      {
        type: "p",
        text: "If you see a white page rather than a 500, the steps are nearly the same: see our [WordPress white screen of death guide](/blog/wordpress-white-screen-death).",
      },
      { type: "h3", text: "Cause 3: The wrong PHP version" },
      {
        type: "p",
        text: "Plugins and themes are written for certain PHP versions. Old code can crash on new PHP (`Call to undefined function`), and new code can crash on old PHP (`syntax error, unexpected`). This often appears right after someone changes the PHP version, or after the host retires an old one.",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Software → Select PHP Version** (or **MultiPHP Manager**, depending on the server).",
          "Note the version your domain uses now.",
          "If the 500 started after a version change, switch back to the previous version and reload. If it loads, update the plugin or theme that needs the older version, then try the newer PHP again.",
        ],
      },
      {
        type: "p",
        text: "Do not stay on an old version for long: versions past end of life stop getting security fixes. Our [PHP 8.2 end of life guide](/blog/php-8-2-end-of-life-update-php-version) explains how to move up safely.",
      },
      { type: "h3", text: "Cause 4: PHP ran out of memory" },
      {
        type: "p",
        text: "The log line `Allowed memory size of 134217728 bytes exhausted` means a page needed more memory than PHP is allowed to use (134217728 bytes is 128 MB). Large page builders, store plugins and imports are the usual reasons.",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Software → MultiPHP INI Editor** (or the **Options** tab inside **Select PHP Version**).",
          "Choose your domain and raise `memory_limit`, for example from `128M` to `256M`. Save.",
          "On WordPress, also add this line to `wp-config.php` above the \"stop editing\" line, so WordPress asks for the same amount:",
        ],
      },
      {
        type: "code",
        lang: "php",
        code: "define( 'WP_MEMORY_LIMIT', '256M' );",
      },
      {
        type: "p",
        text: "If a site keeps needing more and more memory, raising the limit only hides the problem. One plugin is usually doing far more work than it should; finding it will also make the site faster. Our [speed up WordPress guide](/blog/speed-up-wordpress) covers that.",
      },
      { type: "h3", text: "Cause 5: File permissions set too open" },
      {
        type: "p",
        text: "On many shared servers, PHP refuses to run a file that anyone could edit, as a security measure, and returns a 500 instead. It usually happens after someone set files to `777` while trying to fix an upload problem, or after uploading files with an FTP program that changed permissions.",
      },
      {
        type: "p",
        text: "The safe standard is **644 for files** and **755 for folders**, and `wp-config.php` can be stricter (`640` or `600`). In File Manager, select the file or folder, click **Permissions**, and set the numbers. Never use `777`; it lets anyone who gets a foothold on the server rewrite your site.",
      },
      { type: "h3", text: "Cause 6: A typo in code you just edited" },
      {
        type: "p",
        text: "Edited `functions.php`, `wp-config.php` or any `.php` file by hand and the site went down? A missing semicolon or quote is enough. The log line says `syntax error` and gives the exact file and line number. Open the file in File Manager, go to that line, and fix it, or put back the copy you downloaded before editing.",
      },
      { type: "h2", id: "only-one-page", text: "When only one part of the site shows a 500" },
      {
        type: "ul",
        items: [
          "**Only `/wp-admin`:** usually a plugin that only loads in the dashboard, or PHP memory (the admin uses more). Check the log for Causes 2 and 4.",
          "**Only the checkout or a form:** usually a payment or form plugin, or a call to an outside service that failed. The log names it.",
          "**Only when uploading or importing:** usually memory or a time limit. Raise `memory_limit` and `max_execution_time` in the MultiPHP INI Editor.",
          "**Only sometimes, under traffic:** the account may be hitting its resource limits. Caching helps a lot, see our [website caching guide](/blog/website-caching-guide), and if it keeps happening, the site may have outgrown its plan.",
        ],
      },
      { type: "h2", id: "not-500", text: "Errors that look similar but are not a 500" },
      {
        type: "table",
        head: ["Error", "What it usually means", "Where to look"],
        rows: [
          ["\"Error establishing a database connection\"", "WordPress cannot reach its database (wrong password in `wp-config.php`, or the database server is busy)", "Our [database connection tutorial](/tutorials/fix-error-establishing-database-connection)"],
          ["502 Bad Gateway / 504 Gateway Timeout", "A front server or CDN did not get an answer from your server in time", "Your host, or your CDN if you use one"],
          ["503 Service Unavailable", "The server is overloaded or in maintenance mode", "A stuck `.maintenance` file in WordPress, or resource limits"],
          ["ERR_TOO_MANY_REDIRECTS", "Two settings are bouncing visitors back and forth", "Our [too many redirects guide](/blog/too-many-redirects-error)"],
        ],
      },
      { type: "h2", id: "prevent", text: "How to avoid 500 errors in the future" },
      {
        type: "ul",
        items: [
          "**Update one thing at a time,** and look at the site after each update. If it breaks, you know exactly what did it.",
          "**Test big changes on a staging copy first.** Our [WordPress staging guide](/blog/wordpress-staging-site) shows how.",
          "**Keep automatic backups** so the worst case is a five-minute restore, not a rebuild. See [restore a backup](/tutorials/restore-a-backup).",
          "**Download a file before you edit it,** whether it is `.htaccess`, `wp-config.php` or `functions.php`.",
          "**Keep PHP current, but change it on purpose,** after checking your plugins support the new version.",
          "**Remove plugins you do not use.** Every inactive plugin is still code that can break during an update. Our [WordPress maintenance routine](/blog/wordpress-maintenance-routine) keeps this tidy.",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Every Serverlys hosting plan includes cPanel with the error log under **Metrics → Errors**, File Manager, and a PHP version selector, so you can do every step above yourself, without installing anything. Plans also include [daily backups](/daily-backups), so if a change takes the site down you can roll back to yesterday in a few clicks. If you would rather not dig through logs, open a ticket from your client area with the page address and the time the error started; our support team will read the log with you and tell you what to change.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Is a 500 error my fault or my host's?" },
      {
        type: "p",
        text: "Most of the time it comes from the site itself: a plugin, a theme, a rule or a setting. The error log tells you which. If the log points at nothing on your site, every site on your account shows a 500, and nothing changed, contact your host: then it may be on the server side.",
      },
      { type: "h3", text: "Does a 500 error hurt SEO?" },
      {
        type: "p",
        text: "Not if you fix it within hours. If Google keeps getting a 500 for days, it slows down crawling and may drop the affected pages until they work again. Once fixed, use **URL Inspection → Request indexing** in Search Console for your key pages. Our guide on [why a website is not showing on Google](/blog/website-not-showing-on-google) covers the rest.",
      },
      { type: "h3", text: "Is a 500 error a sign my site was hacked?" },
      {
        type: "p",
        text: "Usually not, but it can be. If the log shows errors in files you do not recognise, or you find strange new files in `public_html`, follow our [hacked website recovery guide](/blog/website-hacked-recovery).",
      },
      { type: "h3", text: "I fixed it but the error is still showing. Why?" },
      {
        type: "p",
        text: "A cache may still be serving the old error page. Open the site in a private window. If that works, purge your cache plugin and, if you use one, your CDN's cache.",
      },
    ],
  },
];
