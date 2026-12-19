/**
 * One article published 2026-12-19 (WordPress).
 *
 *   · wordpress-memory-exhausted-error
 *                         "allowed memory size exhausted wordpress",
 *                         "fatal error allowed memory size of 134217728 bytes
 *                         exhausted", "wordpress increase memory limit",
 *                         "wp_memory_limit" (estimated targets, volumes not
 *                         verified). Explains the exact PHP message and how
 *                         to read it, what PHP memory_limit is,
 *                         WP_MEMORY_LIMIT and WP_MAX_MEMORY_LIMIT and how
 *                         they interact with the host's limit, checking the
 *                         current value in Site Health, raising it in cPanel
 *                         (MultiPHP INI Editor or Select PHP Version, names
 *                         vary by host), finding the plugin or theme that
 *                         eats memory (recovery mode email, renaming the
 *                         plugins folder) and when raising the limit is not
 *                         the fix. The question is the first H2 and is
 *                         answered in its first two sentences.
 *
 * Linked, not repeated: wordpress-white-screen-death (the blank-page symptom
 * and its other causes), update-wordpress-plugins-safely (test-first update
 * routine), 508-resource-limit-is-reached (account-level CPU/memory/process
 * limits; written in parallel the same day), speed-up-wordpress (making each
 * page cheaper), upload-max-filesize-exceeded (the neighbouring php.ini
 * upload limits), error-establishing-database-connection (a different
 * "site is down" error), 500-internal-server-error (where memory is one of
 * six causes), php-8-2-end-of-life-update-php-version (the two cPanel PHP
 * tools), wordpress-staging-site, website-backup-tutorial.
 *
 * External facts, checked 2026-12-19:
 *   - PHP message text "Allowed memory size of %zu bytes exhausted (tried to
 *     allocate %zu bytes)": php-src Zend/zend_alloc.c,
 *     https://github.com/php/php-src/blob/master/Zend/zend_alloc.c
 *   - memory_limit: default "128M", changeable INI_ALL, "-1" means no limit,
 *     shorthand K/M/G: https://www.php.net/manual/en/ini.core.php
 *   - WP_MEMORY_LIMIT default 40M single site / 64M multisite, WordPress only
 *     raises when PHP has less, WP_MAX_MEMORY_LIMIT for the admin area, must
 *     come before wp-settings.php:
 *     https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *   - WP_MAX_MEMORY_LIMIT default 256M (or the host's value if higher or not
 *     changeable), WP_MEMORY_LIMIT applied with ini_set only when higher than
 *     the current limit and only if memory_limit is changeable:
 *     https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/default-constants.php
 *   - Site Health → Info → Server field labels "PHP memory limit" and "PHP
 *     memory limit (only for admin screens)"; WordPress Constants section
 *     lists WP_MEMORY_LIMIT and WP_MAX_MEMORY_LIMIT:
 *     https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-admin/includes/class-wp-debug-data.php
 *     and https://wordpress.org/documentation/article/site-health-screen/
 *   - Fatal error handler covers E_ERROR; on-screen text "There has been a
 *     critical error on this website. Please check your site admin email
 *     inbox for instructions."; email subject "[%s] Your Site is Experiencing
 *     a Technical Issue"; sent to RECOVERY_MODE_EMAIL or the admin email;
 *     rate limit and link lifetime default to one day: wordpress-develop
 *     class-wp-fatal-error-handler.php, class-wp-recovery-mode-email-service.php,
 *     class-wp-recovery-mode.php (same repo, src/wp-includes/).
 *   - MultiPHP INI Editor: Basic Mode / Editor Mode, choose domain, edit
 *     memory_limit, Apply:
 *     https://docs.cpanel.net/cpanel/software/multiphp-ini-editor-for-cpanel/
 *     and https://support.cpanel.net/hc/en-us/articles/360062361214
 *   - Select PHP Version → Options tab with a memory_limit drop-down whose
 *     values the host sets: hosting knowledge bases only (no CloudLinux page
 *     reachable), so the text only says "on many hosts" and does not claim
 *     ranges or scope.
 *
 * Serverlys facts and where they come from:
 *   - Both "Select PHP Version" and "MultiPHP Manager" exist on the Serverlys
 *     cPanel server: header of src/data/articles/batch-2026-11-25b.ts.
 *   - "Clone the live site to staging in one click" and "Daily backups with
 *     self-service restore": src/app/(en)/wordpress-hosting/_components/sections.tsx.
 * No plans discussed, so no plan screenshot. No price quoted, no competitor
 * disparaged, no invented stats. Dropped: a "WordPress needs N MB" rule of
 * thumb (no official source) and any claim that memory errors always
 * trigger the recovery email (the handler may itself run short of memory).
 */
import type { Article } from "./types";

export const batch20261219Wordpress: readonly Article[] = [
  {
    slug: "wordpress-memory-exhausted-error",
    title: "WordPress \"Allowed memory size exhausted\" error: how to fix it",
    seoTitle: "Fix WordPress \"Allowed memory size exhausted\" error",
    description:
      "What the PHP memory exhausted error means, how to raise memory_limit and WP_MEMORY_LIMIT in cPanel and wp-config.php, and how to find the plugin eating it.",
    category: "WordPress",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "You click Update on a page, run an import or open the dashboard, and instead of your site you get a blank screen, \"There has been a critical error on this website\", or a line of text that starts with `Fatal error: Allowed memory size of 134217728 bytes exhausted`. Sometimes it happens on every page, sometimes only in the admin or during one task.",
      },
      {
        type: "p",
        text: "The error looks technical, but it says something simple: one page asked for more memory than PHP is allowed to give it. This guide shows how to read the message, how to raise the limit the right way on WordPress and cPanel, and how to tell when the real fix is a plugin, not more memory.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Check the current limit in **Tools → Site Health → Info → Server**. Raise PHP's `memory_limit` to `256M` in cPanel (**MultiPHP INI Editor** or **Select PHP Version → Options**), and add `define( 'WP_MEMORY_LIMIT', '256M' );` to `wp-config.php`. If the error comes back, or names the same plugin every time, raising the limit is only hiding a plugin or theme that uses far too much memory: find it and update or replace it.",
      },
      {
        type: "h2",
        id: "what-does-allowed-memory-size-exhausted-mean",
        text: "What does \"Allowed memory size exhausted\" mean in WordPress?",
      },
      {
        type: "p",
        text: "It means PHP, the language WordPress runs on, stopped building the page because it reached its memory ceiling, a setting called `memory_limit`. Your files and database are fine; the page simply needed more working memory than it was allowed, so PHP gave up with a fatal error.",
      },
      {
        type: "p",
        text: "The full message, as it appears in your error log, looks like this:",
      },
      {
        type: "code",
        lang: "text",
        code: "PHP Fatal error:  Allowed memory size of 134217728 bytes exhausted (tried to allocate 20480 bytes) in /home/example/public_html/wp-content/plugins/big-importer/src/feed.php on line 412",
      },
      {
        type: "p",
        text: "Each part tells you something:",
      },
      {
        type: "table",
        head: ["Part of the message", "What it means"],
        rows: [
          ["`Allowed memory size of 134217728 bytes`", "The current limit. Divide by 1,048,576 to get megabytes: 134217728 bytes is `128M`, 268435456 is `256M`, 536870912 is `512M`."],
          ["`exhausted (tried to allocate 20480 bytes)`", "The small extra amount PHP asked for when it hit the ceiling. It is not how much the page needs in total, so ignore its size."],
          ["`in …/wp-content/plugins/big-importer/…`", "The file that was running at that moment. A path under `plugins/` or `themes/` names a suspect; a path under `wp-includes/` usually just means core code was the last thing running."],
          ["`on line 412`", "The exact line. Useful if you report the problem to the plugin's developer."],
        ],
      },
      {
        type: "p",
        text: "The file named is where memory ran out, not always what used it up. If the same plugin appears in every error line, though, it is your prime suspect.",
      },
      { type: "h2", id: "what-is-php-memory-limit", text: "What PHP memory_limit is" },
      {
        type: "p",
        text: "Every time someone loads a page, the server starts a PHP process to build it. `memory_limit` is the most memory one of those processes may use. The [PHP manual](https://www.php.net/manual/en/ini.core.php) describes it as the maximum amount of memory a script is allowed to allocate, there to stop poorly written scripts from eating up all the memory on a server. PHP's own default is `128M`, which is why `134217728 bytes` is the number most people see.",
      },
      {
        type: "p",
        text: "Two things worth knowing before you change it:",
      },
      {
        type: "ul",
        items: [
          "**It is per request, not for the whole site.** A `256M` limit does not mean your site uses 256 MB. A normal page uses a fraction of that; the limit only matters for the one request that tries to go past it.",
          "**It is separate from your hosting plan's memory.** On shared and cloud hosting your account also has a total memory allowance for everything running at once. Raising `memory_limit` lets one page use more, but it cannot raise that account total. When the account total is the problem you see a different error, covered in our guide to [508 Resource Limit Is Reached](/blog/508-resource-limit-is-reached).",
        ],
      },
      { type: "h2", id: "wp-memory-limit", text: "WP_MEMORY_LIMIT and WP_MAX_MEMORY_LIMIT" },
      {
        type: "p",
        text: "WordPress has its own two settings on top of PHP's. They live in `wp-config.php`, and according to the [WordPress wp-config documentation](https://developer.wordpress.org/advanced-administration/wordpress/wp-config/) they work like this:",
      },
      {
        type: "table",
        head: ["Setting", "Used for", "Default if you set nothing"],
        rows: [
          ["`WP_MEMORY_LIMIT`", "Every page: the front end your visitors see", "`40M` on a single site, `64M` on multisite"],
          ["`WP_MAX_MEMORY_LIMIT`", "Admin screens and heavier tasks run from the dashboard, such as image processing", "`256M`, or the host's limit if that is higher"],
        ],
      },
      {
        type: "p",
        text: "The 40 MB default sounds tiny, but it is a floor, not a cap. WordPress only uses `WP_MEMORY_LIMIT` to **raise** memory when PHP has less; if your host already gives PHP `128M`, WordPress uses all `128M` and never lowers it. The documentation's own example: if PHP has 64 MB, there is no need to set the constant to `64M`.",
      },
      {
        type: "p",
        text: "So when does setting it help? When you want more than PHP currently has. WordPress then asks PHP to raise its limit at runtime, which works only if your host allows PHP to change `memory_limit` that way. If the host has locked it, WordPress falls back to the host's value and the constant has no effect. That is why the reliable fix is to raise both: PHP's limit in your hosting panel, and WordPress's to match.",
      },
      {
        type: "callout",
        title: "Admin works, front end fails (or the other way round)?",
        text: "Because the admin can use the higher `WP_MAX_MEMORY_LIMIT`, a site can fail only for visitors while the dashboard works, or only in the dashboard if `memory_limit` itself is too low. Site Health shows both values when they differ.",
      },
      { type: "h2", id: "check-current-limit", text: "Check your current memory limit" },
      {
        type: "p",
        text: "If you can still reach the dashboard, WordPress tells you the real values, after the host's and WordPress's settings have both been applied:",
      },
      {
        type: "ol",
        items: [
          "Go to **Tools → Site Health** and open the **Info** tab.",
          "Expand **Server**. Look for **PHP memory limit**. If the admin limit is different, you also see **PHP memory limit (only for admin screens)**.",
          "Expand **WordPress Constants** to see `WP_MEMORY_LIMIT` and `WP_MAX_MEMORY_LIMIT`.",
        ],
      },
      {
        type: "p",
        text: "Write these numbers down. They are your \"before\", and you will check them again after the change to confirm it took effect. WordPress.org's [Site Health screen guide](https://wordpress.org/documentation/article/site-health-screen/) explains the other sections if you are curious.",
      },
      {
        type: "p",
        text: "If the dashboard is down, skip this for now: the error log already tells you the current limit (the bytes number), and you can check Site Health once the site is back.",
      },
      { type: "h2", id: "raise-memory-limit-cpanel", text: "Raise memory_limit in cPanel" },
      {
        type: "p",
        text: "Most cPanel hosts offer one or both of two tools for PHP settings. The names and the section they sit in vary by host, so if you do not see them, type \"PHP\" in cPanel's search box.",
      },
      { type: "h3", text: "Option A: MultiPHP INI Editor" },
      {
        type: "ol",
        items: [
          "In cPanel, open **Software → MultiPHP INI Editor**.",
          "On the **Basic Mode** tab, choose your domain from the drop-down.",
          "Find `memory_limit` and change it, for example from `128M` to `256M`. Keep the `M`; a bare number is read as bytes.",
          "Click **Apply**.",
        ],
      },
      {
        type: "p",
        text: "If `memory_limit` is not listed in Basic Mode, use the **Editor Mode** tab, pick the same domain and add the line `memory_limit = 256M`. cPanel's [MultiPHP INI Editor documentation](https://docs.cpanel.net/cpanel/software/multiphp-ini-editor-for-cpanel/) covers both modes.",
      },
      { type: "h3", text: "Option B: Select PHP Version" },
      {
        type: "ol",
        items: [
          "In cPanel, open **Select PHP Version** (some hosts call it **PHP Selector**).",
          "Open the **Options** tab.",
          "Choose a higher value from the `memory_limit` drop-down. On many hosts the change saves as soon as you pick it.",
        ],
      },
      {
        type: "p",
        text: "The values in that drop-down are set by your host, so the highest one you see is the most you can choose yourself. If the Options tab says it cannot change settings for the native PHP version, switch to a numbered PHP version first. Our [PHP version guide](/blog/php-8-2-end-of-life-update-php-version) explains how the two cPanel tools differ. On Serverlys cPanel servers both tools are available.",
      },
      {
        type: "callout",
        title: "How high should you go?",
        text: "`256M` solves most memory errors on ordinary sites and stores. Go to `512M` only for a known heavy job such as a large import, then consider lowering it again. Avoid `-1` (no limit): it turns a leaking plugin from an error message into a slow, server-hogging page that can push your whole account into its resource limits.",
      },
      { type: "h2", id: "wp-config", text: "Set WP_MEMORY_LIMIT in wp-config.php" },
      {
        type: "p",
        text: "Once PHP's limit is raised, tell WordPress to use it. Open `wp-config.php` in the root folder of your site with cPanel's **File Manager** (right-click → **Edit**) or over SFTP. Take a copy of the file first.",
      },
      {
        type: "p",
        text: "Add these lines above the line that begins `/* That's all, stop editing!`. They must come before `wp-settings.php` is loaded, which happens at the very end of the file:",
      },
      {
        type: "code",
        lang: "php",
        code: "define( 'WP_MEMORY_LIMIT', '256M' );\ndefine( 'WP_MAX_MEMORY_LIMIT', '512M' );",
      },
      {
        type: "ul",
        items: [
          "**Search the file first.** If `WP_MEMORY_LIMIT` is already defined, edit that line instead of adding a second one; PHP warns about constants defined twice.",
          "**`WP_MAX_MEMORY_LIMIT` is optional.** Add it only if the error happens in the dashboard or while editing images and `256M` was not enough there.",
          "**Use straight quotes.** Copying from a word processor can turn `'` into curly quotes, which breaks the whole site.",
        ],
      },
      {
        type: "p",
        text: "Save, reload the page that failed, then check **Tools → Site Health → Info** again. The numbers should match what you set. If they still show the old value, your host has locked PHP's limit and you need Option A or B above, or a word with support.",
      },
      { type: "h2", id: "find-the-plugin", text: "Find the plugin or theme that is eating memory" },
      {
        type: "p",
        text: "If the error comes back after a raise, or keeps naming the same file, something is using far more memory than it should. These are the quickest ways to find it.",
      },
      { type: "h3", text: "1. Read the error log" },
      {
        type: "p",
        text: "In cPanel, open **Metrics → Errors**, or open the `error_log` file in your site's folder with File Manager. Look at the path in each memory error. If several lines point into the same `wp-content/plugins/<name>/` folder, start there. If your host's log is empty, WordPress can write its own: set `WP_DEBUG` and `WP_DEBUG_LOG` to `true` in `wp-config.php` and errors go to `wp-content/debug.log`. Turn them off again when you are done.",
      },
      { type: "h3", text: "2. Use the recovery mode email" },
      {
        type: "p",
        text: "When a plugin or theme causes a fatal error, WordPress usually shows \"There has been a critical error on this website. Please check your site admin email inbox for instructions.\" and emails the site's admin address with the subject **Your Site is Experiencing a Technical Issue**. The email names the plugin or theme it blames and includes a special login link.",
      },
      {
        type: "ul",
        items: [
          "The link opens the dashboard in **recovery mode**, where the broken extension is paused for you only, so you can deactivate it from **Plugins** or **Appearance → Themes**.",
          "By default the link is valid for one day, and WordPress sends at most one of these emails a day. Check your spam folder if it does not arrive.",
          "A memory error can stop WordPress before it manages to send anything, so do not wait on the email if the log already names a suspect.",
        ],
      },
      { type: "h3", text: "3. Deactivate all plugins by renaming the folder" },
      {
        type: "p",
        text: "If you cannot get into the dashboard at all, switch every plugin off at once without deleting anything:",
      },
      {
        type: "ol",
        items: [
          "In File Manager or SFTP, open `wp-content/`.",
          "Rename the `plugins` folder to `plugins-off`. WordPress can no longer find any plugin, so they all stop loading.",
          "Reload the site. If the error is gone, a plugin was the cause.",
          "Rename the folder back to `plugins`. Your plugins now show as deactivated in **Plugins**.",
          "Activate them one at a time, reloading the page that failed after each one. The plugin that brings the error back is the culprit.",
        ],
      },
      {
        type: "p",
        text: "If the error survives with all plugins off, test the theme the same way: rename your active theme's folder in `wp-content/themes/` so WordPress falls back to a default theme, if one is installed. Our [white screen of death guide](/blog/wordpress-white-screen-death) walks through the theme test and the other causes of a blank page.",
      },
      { type: "h3", text: "4. Fix or replace the culprit" },
      {
        type: "ul",
        items: [
          "**Update it.** Memory problems are often fixed in a later release. Our routine for [updating plugins safely](/blog/update-wordpress-plugins-safely) keeps the update itself from breaking anything.",
          "**Check its settings.** Imports, backups, image optimizers, related-posts and statistics plugins can often process smaller batches or run less often.",
          "**Report it.** Send the developer the full error line, including file and line number.",
          "**Replace it** if it is abandoned or keeps needing more memory with every release.",
        ],
      },
      { type: "h2", id: "when-raising-isnt-the-fix", text: "When raising the limit is not the fix" },
      {
        type: "p",
        text: "Raising `memory_limit` is the right fix when a site has genuinely outgrown a low setting: a growing store, a big page builder, a one-off import. It is the wrong fix in these cases:",
      },
      {
        type: "table",
        head: ["What you see", "What it usually means", "What to do instead"],
        rows: [
          ["The error returns at `256M`, then at `512M`", "A plugin or theme keeps using more until it hits any ceiling", "Find it with the steps above and update or replace it"],
          ["Only one action fails: an import, export, backup or report", "That task loads everything into memory at once", "Use smaller batches, or run it with WP-CLI if your host offers it"],
          ["The site is slow everywhere as well as erroring", "Each page does too much work", "Cache pages and trim heavy plugins: see [how to speed up WordPress](/blog/speed-up-wordpress)"],
          ["Errors at busy times, \"508 Resource Limit Is Reached\"", "The account's total memory or process limit, not one page", "Read [508 Resource Limit Is Reached](/blog/508-resource-limit-is-reached) and check Resource Usage in cPanel"],
          ["Uploads fail with a size message", "A different PHP limit, `upload_max_filesize`", "See [how to fix upload_max_filesize errors](/blog/upload-max-filesize-exceeded)"],
          ["\"Error establishing a database connection\"", "WordPress cannot reach MySQL; memory is not involved", "Follow the [database connection guide](/blog/error-establishing-database-connection)"],
        ],
      },
      {
        type: "p",
        text: "If you are not sure which of these errors you have, our [500 Internal Server Error guide](/blog/500-internal-server-error) shows how to read the error log and match a log line to its cause.",
      },
      { type: "h2", id: "prevent-it", text: "How to keep it from coming back" },
      {
        type: "ul",
        items: [
          "**Set the limit once, sensibly.** `256M` in PHP and in `WP_MEMORY_LIMIT` covers most sites; there is no prize for the highest number.",
          "**Add plugins one at a time** and remove the ones you no longer use. Inactive plugins do not use memory, but they still need updates.",
          "**Test big changes on staging.** A new page builder, store extension or import is best tried on a [staging copy](/blog/wordpress-staging-site) first.",
          "**Keep a recent backup.** If a fix goes wrong, a [backup you know how to restore](/blog/website-backup-tutorial) gets you back in minutes.",
          "**Glance at the error log monthly.** Memory warnings often appear in the log weeks before visitors see them.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What does \"Allowed memory size of 134217728 bytes exhausted\" mean?" },
      {
        type: "p",
        text: "It means a PHP script, usually WordPress plus a plugin or theme, tried to use more than 128 MB of memory, the current `memory_limit`, so PHP stopped it with a fatal error. Raise the limit to 256 MB, and if the error continues, look for the plugin named in the message.",
      },
      { type: "h3", text: "What is the default WordPress memory limit?" },
      {
        type: "p",
        text: "`WP_MEMORY_LIMIT` defaults to 40 MB on a single site and 64 MB on multisite, and `WP_MAX_MEMORY_LIMIT` for the admin defaults to 256 MB. These are minimums: if your host gives PHP more, WordPress uses the host's higher value.",
      },
      { type: "h3", text: "Is it safe to increase the PHP memory limit?" },
      {
        type: "p",
        text: "Yes, within reason. A higher limit only lets a single page use more memory when it needs to; it does not make normal pages use more. Avoid unlimited (`-1`) and very high values, because they hide leaking plugins and can push your hosting account into its overall resource limits.",
      },
      { type: "h3", text: "I added WP_MEMORY_LIMIT but nothing changed. Why?" },
      {
        type: "p",
        text: "Usually because PHP's own `memory_limit` is locked by the host and WordPress cannot raise it, or because the line sits below the \"stop editing\" comment or is defined twice. Raise `memory_limit` in cPanel's MultiPHP INI Editor or Select PHP Version, then confirm the new value in Tools → Site Health → Info → Server.",
      },
      { type: "h3", text: "Can I fix the memory error without access to the dashboard?" },
      {
        type: "p",
        text: "Yes. Raise `memory_limit` in cPanel, edit `wp-config.php` with File Manager or SFTP, and if that is not enough, rename `wp-content/plugins` to switch all plugins off, then turn them back on one at a time to find the one causing it.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Raise the limit, confirm it in Site Health, and if the error comes back, treat it as a plugin problem rather than a memory problem. On Serverlys [managed WordPress hosting](/wordpress-hosting) you can change PHP settings yourself in cPanel, clone the site to staging in one click to test a suspect plugin, and restore a daily backup on your own if a change goes wrong. If you get stuck, our team can help by email or through the chat on our [support page](/support).",
      },
    ],
  },
];
