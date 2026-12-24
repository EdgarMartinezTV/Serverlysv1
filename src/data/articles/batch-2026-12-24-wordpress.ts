/**
 * One article published 2026-12-24 (WordPress).
 *
 *   · there-has-been-a-critical-error-on-this-website
 *                         "there has been a critical error on this website",
 *                         "there has been a critical error on this website
 *                         wordpress", "wordpress critical error fix",
 *                         "wordpress recovery mode email", "your site is
 *                         experiencing a technical issue", "wordpress fatal
 *                         error" (estimated targets, volumes not verified).
 *                         The question is the first H2 and is answered in its
 *                         first two sentences. Covers: what the message means
 *                         (an uncaught fatal PHP error caught by WordPress's
 *                         fatal error handler, added in 5.2), the three
 *                         variants of the message and what each tells you,
 *                         the recovery mode email (who gets it, when it is
 *                         and is not sent, 1-day link), using the recovery
 *                         link, turning on WP_DEBUG / WP_DEBUG_LOG with real
 *                         wp-config code, reading the error log in cPanel,
 *                         matching the log line to the cause (plugin/theme,
 *                         PHP version change, memory, failed update) with the
 *                         fix for each, deactivating plugins and switching
 *                         theme by renaming folders in File Manager,
 *                         restoring a backup, and prevention.
 *
 * Linked, not repeated:
 *   - wordpress-white-screen-death (blank page, its full six-fix list),
 *     wordpress-memory-exhausted-error (raising memory_limit and
 *     WP_MEMORY_LIMIT in full), update-wordpress-plugins-safely,
 *     error-establishing-database-connection (a different "site is down"
 *     screen), php-8-2-end-of-life-update-php-version (the two cPanel PHP
 *     tools and testing a PHP change), wordpress-staging-site,
 *     500-internal-server-error (log reading in cPanel, other causes),
 *     change-wordpress-theme-safely, website-backup-strategy,
 *     check-wordpress-for-fake-plugin-backdoor.
 *   - tutorials: log-in-to-cpanel, fix-wordpress-white-screen,
 *     raise-php-upload-and-memory-limits, restore-a-backup,
 *     update-wordpress-safely.
 *
 * External facts (checked 2026-12-24):
 *   - The four message strings ("There has been a critical error on this
 *     website." plain / "...Please check your site admin email inbox for
 *     instructions..." on protected endpoints / "...putting it in recovery
 *     mode..." when in recovery mode / multisite variant), @since 5.2.0:
 *     https://github.com/WordPress/WordPress/blob/master/wp-includes/class-wp-fatal-error-handler.php
 *   - Recovery email only when the error is in a plugin or theme (not a
 *     network plugin) and only on a protected endpoint (wp-login.php, wp-admin
 *     non-AJAX, some AJAX actions); rate limit DAY_IN_SECONDS; link valid for
 *     at least the rate limit:
 *     https://github.com/WordPress/WordPress/blob/master/wp-includes/class-wp-recovery-mode.php
 *     and is_protected_endpoint() in wp-includes/load.php.
 *   - Email goes to RECOVERY_MODE_EMAIL if defined, else the admin_email
 *     option; subject "[Site] Your Site is Experiencing a Technical Issue";
 *     body text "this link will expire in ...":
 *     https://github.com/WordPress/WordPress/blob/master/wp-includes/class-wp-recovery-mode-email-service.php
 *   - Recovery mode in 5.2: cookie-based, pauses the extension only for the
 *     client in recovery mode, admin notice, exit button; WP_DISABLE_FATAL_ERROR_HANDLER:
 *     https://make.wordpress.org/core/2019/04/16/fatal-error-recovery-mode-in-5-2/
 *   - WP_DEBUG / WP_DEBUG_LOG / WP_DEBUG_DISPLAY code, "usually
 *     wp-content/debug.log", log can be a file path, must go before the
 *     "stop editing" line, not recommended on live sites:
 *     https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 *   - wp-config-sample.php "That's all, stop editing! Happy publishing.":
 *     github.com/WordPress/WordPress/blob/master/wp-config-sample.php
 *   - .maintenance considered over after 10 minutes: wp_is_maintenance_mode()
 *     in https://github.com/WordPress/WordPress/blob/master/wp-includes/load.php
 *   - PHP 8.2 security support ends 31 Dec 2026:
 *     https://www.php.net/supported-versions.php
 * Deliberately NOT stated: how often each cause occurs (no source), any
 * claim that the recovery email always arrives (it depends on the site's
 * mail working and on where the error happens).
 *
 * Serverlys facts and where they come from:
 *   - cPanel, daily backups, WP install, Auto Website Updates: src/data/pricing.ts (INCLUDES).
 *   - One-click staging; daily backups with self-service restore of the
 *     whole site or a single file; malware scanning + firewall:
 *     src/app/(en)/wordpress-hosting/_components/sections.tsx; core and
 *     security updates applied with a backup taken first: src/data/faqs.ts.
 *   - Error log under Metrics → Errors and a PHP version selector on every
 *     plan: as stated in 500-internal-server-error (batch-2026-12-01b.ts) and
 *     php-8-2-end-of-life-update-php-version (batch-2026-11-25b.ts).
 *   - Site management plans: src/app/(en)/site-management/_content.tsx.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor named or disparaged, no invented stats.
 */
import type { Article } from "./types";

export const batch20261224Wordpress: readonly Article[] = [
  {
    slug: "there-has-been-a-critical-error-on-this-website",
    title: "\"There has been a critical error on this website\": how to fix it in WordPress",
    seoTitle: "Fix \"There has been a critical error on this website\"",
    description:
      "What WordPress's critical error message means, how to use the recovery mode email, find the cause in the error log, and fix it even without wp-admin.",
    category: "WordPress",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "You open your site and, instead of your homepage, there is one line of text on a white page: **There has been a critical error on this website.** Maybe there is a link that says \"Learn more about troubleshooting WordPress\". Maybe your dashboard shows the same thing. It looks alarming, but it is one of the more helpful errors WordPress gives you, because WordPress has already caught the problem, usually knows which plugin or theme caused it, and has a built-in way to get you back in.",
      },
      {
        type: "p",
        text: "This guide explains what the message means, how to use the recovery email WordPress may have sent you, how to find the exact cause in a log, and how to fix each of the common causes, including when you cannot log in at all.",
      },
      {
        type: "h2",
        id: "what-it-means",
        text: "What does \"There has been a critical error on this website\" mean?",
      },
      {
        type: "p",
        text: "It means PHP hit a **fatal error** while building the page, so it stopped, and WordPress's fatal error handler showed this message instead of a broken or blank page. The cause is almost always a plugin, a theme, a PHP version change, PHP running out of memory, or an update that did not finish, and the error log tells you which one in a single line.",
      },
      {
        type: "p",
        text: "WordPress added this safety net in version 5.2, as part of a feature it calls [fatal error recovery mode](https://make.wordpress.org/core/2019/04/16/fatal-error-recovery-mode-in-5-2/). Before that, the same problem usually produced a blank page with no explanation, the famous [white screen of death](/blog/wordpress-white-screen-death). The error itself has not changed. WordPress just catches it now, tells you something is wrong, and in many cases emails you a way in.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Check the site admin email inbox (and spam) for a message titled \"Your Site is Experiencing a Technical Issue\" and click the recovery link in it. No email? Log in to your hosting control panel, read the `error_log` file or turn on `WP_DEBUG_LOG`, and find the plugin, theme or file named in the fatal error line. Then deactivate or roll back that plugin or theme, fix the PHP version or memory limit, or restore yesterday's backup. Every step works without wp-admin.",
      },
      { type: "h2", id: "message-variants", text: "The three versions of the message, and what each tells you" },
      {
        type: "p",
        text: "WordPress shows slightly different text depending on where the error happened and whether recovery mode is already running. You can read them straight from the [WordPress fatal error handler source](https://github.com/WordPress/WordPress/blob/master/wp-includes/class-wp-fatal-error-handler.php):",
      },
      {
        type: "table",
        head: ["What you see", "Where you usually see it", "What it tells you"],
        rows: [
          ["\"There has been a critical error on this website.\"", "The public site, as a visitor", "A fatal error happened. That is all a visitor is told."],
          ["\"...Please check your site admin email inbox for instructions.\"", "wp-admin or the login page", "The error came from a plugin or theme, and WordPress tried to email a recovery link."],
          ["\"...putting it in recovery mode. Please check the Themes and Plugins screens for more details.\"", "While you are in recovery mode", "WordPress paused the broken plugin or theme for you. Go to Plugins or Themes to deal with it."],
        ],
      },
      {
        type: "p",
        text: "The second version is the useful clue. If you only ever looked at the public site, try loading `yoursite.com/wp-admin/` too. That matters for the email, as the next section explains.",
      },
      { type: "h2", id: "recovery-email", text: "The recovery mode email: who gets it and when" },
      {
        type: "p",
        text: "When WordPress catches a fatal error that came from a plugin or theme, it can send an email with the subject **[Your Site Name] Your Site is Experiencing a Technical Issue**. It starts with \"WordPress has a built-in feature that detects when a plugin or theme causes a fatal error on your site\", names the plugin or theme it blames, and contains a special login link.",
      },
      {
        type: "p",
        text: "Reading the [recovery mode code](https://github.com/WordPress/WordPress/blob/master/wp-includes/class-wp-recovery-mode.php) explains why many owners never see that email:",
      },
      {
        type: "ul",
        items: [
          "**It goes to the site's admin email address**, the one under Settings → General, not necessarily your login email. A developer can point it elsewhere with a `RECOVERY_MODE_EMAIL` constant in wp-config.php ([email service source](https://github.com/WordPress/WordPress/blob/master/wp-includes/class-wp-recovery-mode-email-service.php)). If a former web designer set the site up, the email may be going to them.",
          "**It is only sent when the error happens in wp-admin or on the login page**, not when a visitor loads the public site. If the homepage is broken but nobody has visited `/wp-admin/` since, no email has gone out. Visit your login page once to trigger it.",
          "**It is only sent when the error comes from a plugin or theme.** An error in WordPress core files, for example after an interrupted core update, does not produce the email.",
          "**It is sent at most once a day** by default, and the link in it expires after the same period. If yours has expired, WordPress sends a new one the next time the error happens after that.",
          "**It is a normal WordPress email**, so if your site already had trouble sending email, this one may land in spam or not arrive at all.",
        ],
      },
      { type: "h2", id: "use-recovery-link", text: "How to use the recovery link" },
      {
        type: "ol",
        items: [
          "Click the link in the email. It opens your WordPress login page in recovery mode. Log in as an administrator.",
          "You will see a notice saying recovery mode is active, and the plugin or theme that caused the error is listed as **paused**. According to the [WordPress announcement of the feature](https://make.wordpress.org/core/2019/04/16/fatal-error-recovery-mode-in-5-2/), the pause applies only to your browser in recovery mode, so visitors still see the error until you act.",
          "Go to **Plugins** (or **Appearance → Themes**). The paused plugin shows the error message underneath it. Read it and copy it somewhere: it is the same line you would find in the error log.",
          "Fix it. In most cases that means clicking **Deactivate** on the plugin, or switching to a different theme. If you know an update caused it, you can roll back to the previous version instead (see [fixing each cause](#fix-each-cause) below).",
          "Click **Exit Recovery Mode** in the top admin bar. Then open your site in a private window to confirm visitors see a normal page.",
        ],
      },
      {
        type: "callout",
        title: "Deactivating is not the same as fixing",
        text: "Deactivating the broken plugin brings the site back, but whatever that plugin did (a contact form, a booking calendar, the shop checkout) is now off. Note what it was for, and do not delete it in a hurry: its settings may be lost. Our guide to [updating plugins safely](/blog/update-wordpress-plugins-safely) covers rolling back to a version that worked.",
      },
      { type: "h2", id: "find-the-error", text: "No email? Find the exact error in the logs" },
      {
        type: "p",
        text: "You do not need the email. The same information is in a log file, and you can reach it from your hosting control panel even when WordPress will not load at all.",
      },
      { type: "h3", text: "Option 1: the PHP error log in cPanel" },
      {
        type: "ol",
        items: [
          "Log in to cPanel (our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where).",
          "Open **File Manager**, go to your site's folder (usually `public_html`) and look for a file named `error_log`. If you do not see it, it may be in the folder of the page that failed, such as `public_html/wp-admin`. Right-click it and choose **View**.",
          "Scroll to the **bottom**. The newest lines are last. Look for a line that starts with `PHP Fatal error` and a time that matches when the site broke.",
          "cPanel's **Metrics → Errors** page also lists recent server errors. Our [500 Internal Server Error guide](/blog/500-internal-server-error) walks through both screens in more detail.",
        ],
      },
      { type: "h3", text: "Option 2: turn on WordPress debug logging" },
      {
        type: "p",
        text: "If there is no `error_log` file, or it is full of noise, tell WordPress to write its own log. Open `wp-config.php` in File Manager (it sits in your site's main folder), find the line `define( 'WP_DEBUG', false );` and replace it with the block below. The [WordPress debugging documentation](https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/) says this must go **before** the line that reads `/* That's all, stop editing! Happy publishing. */`.",
      },
      {
        type: "code",
        lang: "php",
        code: "// Turn on debugging, write errors to a log, and keep them off the screen.\ndefine( 'WP_DEBUG', true );\ndefine( 'WP_DEBUG_LOG', true );\ndefine( 'WP_DEBUG_DISPLAY', false );\n@ini_set( 'display_errors', 0 );",
      },
      {
        type: "p",
        text: "Save the file, reload the broken page once, then open `wp-content/debug.log` in File Manager. That is the default location; the documentation also lets you give `WP_DEBUG_LOG` a full file path instead of `true` if you want the log stored elsewhere.",
      },
      {
        type: "callout",
        title: "Switch it off afterwards",
        text: "WordPress's documentation says debugging tools are not recommended on live sites. Keep `WP_DEBUG_DISPLAY` set to false so errors never print on your pages, and once the site is fixed, set `WP_DEBUG` back to `false` and delete `debug.log`. A log left in a public folder can reveal file paths and plugin names to anyone who guesses the address.",
      },
      { type: "h3", text: "How to read the line" },
      {
        type: "p",
        text: "A fatal error line has three parts: what went wrong, the file, and the line number. The file path is what you care about most, because it names the culprit. Here is a typical example from a fictional site:",
      },
      {
        type: "code",
        lang: "text",
        code: "PHP Fatal error:  Uncaught Error: Call to undefined function create_function()\n  in /home/example/public_html/wp-content/plugins/old-slider/slider.php:212",
      },
      {
        type: "ul",
        items: [
          "A path containing `wp-content/plugins/old-slider/` means the plugin in the `old-slider` folder caused it.",
          "A path containing `wp-content/themes/your-theme/` means the theme, or a child theme, caused it.",
          "A path in `wp-includes/` or `wp-admin/` usually means WordPress core files are damaged or half-updated. Occasionally a plugin is still to blame, so read the lines just above for a plugin path.",
          "`Allowed memory size of ... bytes exhausted` means PHP ran out of memory. That has its own fix, below.",
        ],
      },
      { type: "h2", id: "fix-each-cause", text: "The common causes, and the fix for each" },
      {
        type: "table",
        head: ["What the log shows", "Likely cause", "Fix"],
        rows: [
          ["A path in `wp-content/plugins/<name>/`", "That plugin, often right after an update or a new install", "Deactivate it (in recovery mode or by renaming its folder), then update, roll back or replace it"],
          ["A path in `wp-content/themes/<name>/`", "The theme or child theme, often after an update or an edit to functions.php", "Switch to a default theme, then undo the edit or roll back the theme"],
          ["\"Call to undefined function\", deprecated or removed features, errors that started after a PHP change", "Code that does not support the PHP version the site now runs", "Update the plugin or theme; if no update exists, switch PHP back temporarily while you replace it"],
          ["\"Allowed memory size of ... bytes exhausted\"", "PHP hit its memory limit", "Raise memory_limit / WP_MEMORY_LIMIT, then find what is using so much"],
          ["A path in `wp-includes/` or a \"Failed to open stream\" / missing file error", "An update that did not finish, so files are missing or mixed versions", "Re-upload fresh WordPress core files or restore a backup"],
        ],
      },
      { type: "h3", text: "1. A plugin conflict or a bad plugin update" },
      {
        type: "p",
        text: "If the log names a plugin, deactivate just that one. If you are in recovery mode, use the Plugins screen. If you cannot log in, rename the plugin's folder: in File Manager, go to `wp-content/plugins`, right-click the folder named in the log (for example `old-slider`) and rename it to `old-slider-off`. WordPress cannot find it, so it deactivates it, and the site should load.",
      },
      {
        type: "p",
        text: "If the log does not point to one plugin, deactivate them all at once by renaming the whole `plugins` folder to `plugins-off`. If the site comes back, rename it back to `plugins` (every plugin will now show as deactivated), then reactivate them one at a time from the dashboard, reloading the site after each, until the error returns. The last one you turned on is the culprit. Our [white screen tutorial](/tutorials/fix-wordpress-white-screen) shows these File Manager steps with screenshots.",
      },
      { type: "h3", text: "2. A theme problem" },
      {
        type: "p",
        text: "If the log names your theme, switch to a default theme. Without wp-admin, go to `wp-content/themes` and rename your active theme's folder (say `my-theme` to `my-theme-off`). WordPress falls back to a default theme such as Twenty Twenty-Five, if one is installed. If no default theme is in that folder, upload one first. A frequent trigger is a code snippet pasted into `functions.php`: remove the last thing you added and the error usually goes with it. Our guide to [changing a WordPress theme safely](/blog/change-wordpress-theme-safely) covers what to check before switching back.",
      },
      { type: "h3", text: "3. A PHP version change" },
      {
        type: "p",
        text: "If the error started right after you or your host changed the site's PHP version, older plugin or theme code that relies on removed PHP features is the usual reason. This is especially timely: PHP's own [supported versions page](https://www.php.net/supported-versions.php) shows PHP 8.2 losing security support on December 31, 2026, so many sites are moving to a newer version right now.",
      },
      {
        type: "p",
        text: "The right fix is to update the plugin or theme to a version that supports the newer PHP, or replace it if it is abandoned; if no maintained plugin does the same job, a [custom plugin built for your site](/custom-development) is another option. If you need the site back immediately, switch PHP back to the previous version in cPanel, which takes a minute, then sort out the outdated code before you try again. Our [PHP 8.2 end-of-life guide](/blog/php-8-2-end-of-life-update-php-version) explains where the PHP setting lives in cPanel and how to test a new version safely.",
      },
      { type: "h3", text: "4. PHP ran out of memory" },
      {
        type: "p",
        text: "An `Allowed memory size ... exhausted` line means a page needed more memory than PHP allows. Raising the limit often brings the site back, but if one plugin is leaking memory, it will hit the new limit too. We cover both halves, raising `memory_limit` and `WP_MEMORY_LIMIT` and finding the plugin that eats the memory, in [how to fix the WordPress memory exhausted error](/blog/wordpress-memory-exhausted-error) and the [raise PHP memory limits tutorial](/tutorials/raise-php-upload-and-memory-limits).",
      },
      { type: "h3", text: "5. A failed or interrupted update" },
      {
        type: "p",
        text: "If an update was cut off (the browser was closed, the connection dropped, or the server timed out), you can be left with a mix of old and new files. WordPress also drops a temporary `.maintenance` file in your site's main folder during updates; it [treats that file as stale after 10 minutes](https://github.com/WordPress/WordPress/blob/master/wp-includes/load.php), but if one is left over you can safely delete it. For core files, you can download the same WordPress version from WordPress.org and re-upload the `wp-admin` and `wp-includes` folders, never `wp-content` or `wp-config.php`. If that sounds like more than you want to do, restoring a backup from before the update is simpler and safer.",
      },
      { type: "h2", id: "restore-backup", text: "When to restore a backup instead" },
      {
        type: "p",
        text: "Restoring is the right call when you cannot find the cause, when several things changed at once, or when the site is a shop taking orders and every minute counts. Restore to a point just before the error started, then make the changes again one at a time, ideally on a staging copy.",
      },
      {
        type: "ul",
        items: [
          "**Restore files only if you can.** If the cause is plainly a plugin or a theme, restoring just the files keeps any orders, form entries or comments that came into the database since the backup.",
          "**Restore the database as well** if the error started after a database update that came with a plugin, or if a full restore is the only option your backup offers.",
          "Our [restore a backup tutorial](/tutorials/restore-a-backup) shows the steps in cPanel, and our [website backup strategy guide](/blog/website-backup-strategy) explains how far back you should be able to go.",
        ],
      },
      {
        type: "callout",
        title: "Not this error?",
        text: "A plain white page with no text is the [white screen of death](/blog/wordpress-white-screen-death). \"Error establishing a database connection\" is a database problem with [its own fixes](/blog/error-establishing-database-connection). A browser page saying \"500 Internal Server Error\" is covered in our [500 error guide](/blog/500-internal-server-error). If the log shows files you do not recognize, treat it as a possible hack and follow our [hidden plugin and backdoor check](/blog/check-wordpress-for-fake-plugin-backdoor).",
      },
      { type: "h2", id: "prevent-it", text: "How to keep it from happening again" },
      {
        type: "ul",
        items: [
          "**Test updates on staging first.** A [staging site](/blog/wordpress-staging-site) is a private copy where a broken update breaks nothing. Push the change to the live site only once it works.",
          "**Update one thing at a time**, with a backup taken first, so if something breaks you know exactly what did it. See our [update WordPress safely tutorial](/tutorials/update-wordpress-safely).",
          "**Keep the admin email current.** Check Settings → General and make sure the address there is one you read. It is where the recovery link goes.",
          "**Remove plugins you do not use**, and replace any that have not been updated in a long time. Abandoned plugins are a common reason a PHP upgrade breaks a site.",
          "**Check compatibility before a PHP change.** Update all plugins and themes first, then switch PHP, then click through the site, including forms and checkout.",
        ],
      },
      { type: "h2", id: "serverlys", text: "How Serverlys can help" },
      {
        type: "p",
        text: "Every Serverlys [WordPress hosting](/wordpress-hosting) plan includes cPanel with File Manager, the error log and a PHP version selector, so you can do every step in this guide yourself. Plans also include one-click staging for testing updates, and [daily backups](/daily-backups) you can restore yourself, for the whole site or a single file. On WordPress plans, core and security updates are applied with a backup taken first. If you would rather someone else kept an eye on updates and errors, our [site management plans](/site-management) can take it off your plate. Stuck on a critical error right now? [Contact support](/support) by email or chat with your site address and roughly when it started, and we will read the log with you.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is \"There has been a critical error on this website\" a hack?" },
      {
        type: "p",
        text: "Usually not. It is a fatal PHP error, and the common causes are a plugin, a theme, a PHP version change, memory or a failed update. Check the error log: if it points to files or folders you do not recognize, then investigate a possible hack.",
      },
      { type: "h3", text: "I didn't get the recovery mode email. Why?" },
      {
        type: "p",
        text: "WordPress only sends it when the error comes from a plugin or theme and happens in wp-admin or on the login page, at most once a day, to the admin email address in Settings → General. Visit your login page to trigger it, check spam, and check which address is set. If it still does not arrive, use the error log instead.",
      },
      { type: "h3", text: "How long does the recovery link last?" },
      {
        type: "p",
        text: "By default it lasts as long as the email rate limit, which is one day, and the email states when it expires. After that, WordPress sends a fresh link the next time the error happens.",
      },
      { type: "h3", text: "Will deactivating plugins delete my content?" },
      {
        type: "p",
        text: "No. Deactivating a plugin, or renaming its folder, does not touch your posts, pages or media. Plugin settings are normally kept too. Deleting a plugin is different and can remove its settings, so deactivate first and delete only once you are sure.",
      },
      { type: "h3", text: "Can I just turn the critical error message off?" },
      {
        type: "p",
        text: "A developer can disable the fatal error handler with the `WP_DISABLE_FATAL_ERROR_HANDLER` constant, but that does not fix anything. The error still happens, and you lose the recovery email and the friendly message. Fix the cause instead.",
      },
    ],
  },
];
