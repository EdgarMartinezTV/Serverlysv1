/**
 * One WordPress article published 2026-12-10.
 *
 *   · error-establishing-database-connection
 *                         "error establishing a database connection",
 *                         "error establishing a database connection
 *                         wordpress fix", "wp-config database settings",
 *                         "one or more database tables are unavailable".
 *                         The question is the first H2 and is answered in
 *                         its first two sentences. Causes are ordered most
 *                         likely first. Neighbours are linked, not repeated:
 *                         the click-by-click cPanel walkthrough lives in the
 *                         tutorial /tutorials/fix-error-establishing-
 *                         database-connection, so this post explains the why
 *                         and links there; also /tutorials/create-a-database
 *                         (the cPanel labels "Manage My Databases", "Add User
 *                         To Database", "ALL PRIVILEGES", "Make Changes",
 *                         "Change Password", "Modify Databases → Repair
 *                         Database" are copied from that tutorial and from
 *                         src/data/tutorials/recovery.ts), /tutorials/log-in-
 *                         to-cpanel, /tutorials/restore-a-backup, and the
 *                         posts is-my-website-down, mysql-database-guide,
 *                         website-backup-tutorial, website-hacked-recovery,
 *                         wordpress-white-screen-death and 500-internal-
 *                         server-error.
 *
 * WordPress facts used are core behaviour: the four DB_* constants in
 * wp-config.php, the WP_ALLOW_REPAIR constant and /wp-admin/maint/repair.php
 * (which needs no login), the "One or more database tables are unavailable"
 * message, and `wp db check` in WP-CLI. The cpuser_ prefix and localhost
 * DB_HOST are standard cPanel behaviour, worded as "usually".
 *
 * Serverlys claims come only from the repo:
 *   - WordPress hosting on cPanel with LiteSpeed caching on every plan:
 *     src/app/(en)/wordpress-hosting/_components/sections.tsx.
 *   - Daily backups of files, databases and email, restorable from cPanel,
 *     every restore free: src/app/(en)/daily-backups/page.tsx.
 *   - Free migration that moves files, database and email onto a staging
 *     URL first: src/data/faqs.ts.
 *   - 24/7 uptime monitoring on every Site Management plan:
 *     src/app/(en)/site-management/_content.tsx.
 *   - Support by ticket, email or phone: src/app/(en)/support/page.tsx.
 * No invented stats, no competitor, no price, no claim about which database
 * server version Serverlys runs.
 */
import type { Article } from "./types";

export const batch20261210Wordpress: readonly Article[] = [
  {
    slug: "error-establishing-database-connection",
    title: "\"Error establishing a database connection\" in WordPress: what it means and how to fix it",
    seoTitle: "Error establishing a database connection: WordPress fix",
    description:
      "WordPress cannot reach or log in to its database. Check the four lines in wp-config.php first, then the database user, the server, damaged tables and backups, in that order.",
    category: "WordPress",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "You open your website and instead of your home page you get a plain white screen with one line of text: **Error establishing a database connection**. No menu, no logo, no way into the dashboard. Every page on the site shows the same thing.",
      },
      {
        type: "p",
        text: "It looks alarming, but in most cases nothing has been lost. Your posts, pages, products and settings are still sitting in the database. WordPress simply cannot get to them right now. This guide explains why, and walks through the fixes in the order most likely to solve it.",
      },
      {
        type: "h2",
        id: "what-does-error-establishing-a-database-connection-mean",
        text: "What does \"Error establishing a database connection\" mean?",
      },
      {
        type: "p",
        text: "It means WordPress tried to reach its MySQL or MariaDB database and either could not connect to the database server or was refused when it tried to log in. Because every page is built from what is stored in that database, no page can load until the connection works again.",
      },
      {
        type: "p",
        text: "Think of the database as a locked storeroom and `wp-config.php` as the key WordPress carries. The error appears when the key no longer fits (wrong name, user or password), when the storeroom door is jammed (the database server is down or overloaded), or when the shelves inside are damaged (corrupted tables). New to databases? Our [MySQL database guide](/blog/mysql-database-guide) explains how the pieces fit together.",
      },
      {
        type: "table",
        head: ["Likely cause", "Typical sign", "Where to fix it"],
        rows: [
          ["Wrong details in `wp-config.php`", "Started right after a move, a password change or an edit", "File Manager and Manage My Databases in cPanel"],
          ["User not added to the database", "Details look right, but the error stays", "Manage My Databases → Add User To Database"],
          ["Database server down or overloaded", "Error comes and goes, often at busy times", "Your host, plus caching"],
          ["Damaged tables", "/wp-admin says tables are unavailable", "The WordPress repair page or cPanel"],
          ["Database deleted or disk full", "Nothing changed on your side", "Restore from a backup, free up space"],
          ["Hacked site", "`wp-config.php` changed and nobody on your team did it", "Hacked site recovery"],
        ],
      },
      { type: "h2", id: "quick-checks", text: "Quick checks before you change anything" },
      {
        type: "p",
        text: "Two minutes here can save an hour of editing the wrong thing.",
      },
      {
        type: "ol",
        items: [
          "**Is it just you?** Open the site on your phone with Wi-Fi off. If it loads there, the problem is on your network, not the site. Our guide [is my website down?](/blog/is-my-website-down) covers this check and what each error message means.",
          "**Is it the whole site or only /wp-admin?** Open `yourdomain.com/wp-admin`. If it says **One or more database tables are unavailable**, WordPress did reach the database and the problem is damaged tables. Skip to the repair section below.",
          "**Did anything change recently?** A move to a new host, a new database password, a restored backup, a developer editing files or a plugin that touches `wp-config.php` are the usual triggers. Whatever changed last is where to look first.",
          "**Is your host having a problem?** Check your host's status page or any email from them. If other sites on your account are down too, the database server itself may be the cause, and there is nothing to fix inside WordPress.",
        ],
      },
      { type: "h2", id: "check-wp-config-database-settings", text: "Cause 1: wrong database details in wp-config.php" },
      {
        type: "p",
        text: "This is the most common cause, especially right after moving a site or changing a password. WordPress reads four settings from `wp-config.php`, the file in the main folder of your site (usually `public_html`). Open it in cPanel's **File Manager**, and download a copy to your computer before you change a single character. Look for these four lines:",
      },
      {
        type: "code",
        lang: "php",
        code: "define( 'DB_NAME', 'cpuser_wp' );\ndefine( 'DB_USER', 'cpuser_wpuser' );\ndefine( 'DB_PASSWORD', 'the-database-user-password' );\ndefine( 'DB_HOST', 'localhost' );",
      },
      {
        type: "ul",
        items: [
          "**DB_NAME** is the name of the database. On cPanel hosting it usually starts with your cPanel username and an underscore, like `cpuser_wp`. Leaving out that prefix is one of the most common mistakes after a move.",
          "**DB_USER** is the database user WordPress logs in as. It carries the same prefix, like `cpuser_wpuser`. This is not your WordPress admin login or your cPanel login.",
          "**DB_PASSWORD** is that database user's password.",
          "**DB_HOST** is where the database server lives. On most cPanel servers it is `localhost`, meaning \"this same server\". A site moved from another host can still carry the old host's value here.",
        ],
      },
      {
        type: "p",
        text: "Keep the quotes and the semicolons exactly as they are. A missing quote breaks the whole file and turns this error into a different one, often a blank page or a [500 Internal Server Error](/blog/500-internal-server-error).",
      },
      { type: "h3", text: "Check the names against cPanel" },
      {
        type: "p",
        text: "In cPanel, open **Manage My Databases** under Databases. (On some cPanel versions and hosts this page is called **MySQL Databases**. It is the same tool.) Compare what you see with `wp-config.php`:",
      },
      {
        type: "ol",
        items: [
          "The database named in `DB_NAME` must appear under **Current Databases**, spelled exactly the same, prefix included.",
          "The user named in `DB_USER` must appear under **Current Users**.",
          "That user must be listed next to the database under **Privileged Users**. A user that exists but was never added to the database will be refused every time.",
        ],
      },
      {
        type: "p",
        text: "If the user is missing from the database, scroll down to **Add User To Database**, choose the user and the database, click **Add**, tick **ALL PRIVILEGES** and click **Make Changes**. Our tutorial on how to [create a database and user in cPanel](/tutorials/create-a-database) shows each of these screens.",
      },
      { type: "h3", text: "Reset the database password if you are not sure of it" },
      {
        type: "p",
        text: "cPanel cannot show you a database user's existing password, only replace it. Under **Current Users**, click **Change Password** next to the user from `DB_USER`, set a strong new password and copy it. Then paste the same password between the quotes on the `DB_PASSWORD` line in `wp-config.php` and click **Save Changes**. Reload your site in a private window.",
      },
      {
        type: "callout",
        title: "Step-by-step version",
        text: "Our tutorial [Fix \"Error establishing a database connection\"](/tutorials/fix-error-establishing-database-connection) walks through every click in cPanel, with a check after each step, including how to test the login details over SSH with `wp db check`.",
      },
      { type: "h2", id: "database-server-down-or-overloaded", text: "Cause 2: the database server is down or overloaded" },
      {
        type: "p",
        text: "If your details are correct and the error comes and goes, the database server may be too busy to answer. On shared hosting, each account has limits on things like memory, processes and database connections. A sudden traffic spike, a bot hammering your site, or a slow plugin running heavy queries can push you over those limits, and WordPress gets refused until things calm down.",
      },
      {
        type: "ul",
        items: [
          "**Check your error log.** In cPanel, the Errors page under Metrics shows when problems happen. If the times match your busy periods, it is a capacity problem, not a settings problem.",
          "**Turn on page caching.** A cached page is served without asking the database at all, so each visitor puts far less load on it.",
          "**Look for a heavy plugin.** Search, statistics and related-posts plugins can run slow queries on every page view.",
          "**Ask your host.** If every site on your account shows the error at once, the database service itself may be down. Send them the exact time it started and the message you see.",
        ],
      },
      {
        type: "p",
        text: "If your site keeps outgrowing its limits on busy days, that is a sign it needs a plan with more resources, not more fixes.",
      },
      { type: "h2", id: "repair-corrupted-database-tables", text: "Cause 3: damaged database tables" },
      {
        type: "p",
        text: "Tables can be damaged by a server crash, a full disk or an interrupted update. The tell-tale sign is the message **One or more database tables are unavailable. The database may need to be repaired** when you visit `/wp-admin`. WordPress has a built-in repair tool, switched off by default. To use it, add this line to `wp-config.php`, above the line that says \"That's all, stop editing!\":",
      },
      {
        type: "code",
        lang: "php",
        code: "define( 'WP_ALLOW_REPAIR', true );",
      },
      {
        type: "ol",
        items: [
          "Save the file, then open `yourdomain.com/wp-admin/maint/repair.php`.",
          "Click **Repair Database**. WordPress checks each table and reports it as OK or repaired.",
          "**Remove the line from `wp-config.php` straight away** and save again.",
        ],
      },
      {
        type: "callout",
        title: "Do not leave the repair page switched on",
        text: "The repair page works without any login. While `WP_ALLOW_REPAIR` is in your file, anyone who knows the address can run it. Delete the line the moment you are done.",
      },
      {
        type: "p",
        text: "You can also repair from cPanel without touching WordPress. In **Manage My Databases**, under **Modify Databases**, choose your database under **Repair Database**. Or open phpMyAdmin, select the database, tick the damaged tables and choose **Repair table** from the menu below the list.",
      },
      { type: "h2", id: "database-deleted-or-disk-full", text: "Cause 4: the database was deleted, or the disk is full" },
      {
        type: "p",
        text: "If **Manage My Databases** does not list your database at all, it was deleted, perhaps while tidying up old databases, or when a hosting account was closed or recreated. No setting can bring it back. You need a backup.",
      },
      {
        type: "p",
        text: "A full disk causes a similar failure: the database server cannot write anything, so it stops working properly. Check your disk usage on the cPanel home page. Old backup files, logs and email are the usual culprits. Free up space, then reload the site.",
      },
      { type: "h2", id: "hacked-wp-config", text: "Cause 5: a hacked site changed wp-config.php" },
      {
        type: "p",
        text: "Sometimes the error appears and nobody on your team touched anything. If `wp-config.php` has a recent modification date you cannot explain, contains code you do not recognise at the top, or points at a database name that is not yours, treat it as a possible break-in. Do not just fix the four lines and move on: the attacker may still have a way in. Follow our [hacked website recovery guide](/blog/website-hacked-recovery) first.",
      },
      { type: "h2", id: "restore-from-backup", text: "Last resort: restore from a backup" },
      {
        type: "p",
        text: "If the database is gone, badly damaged, or you cannot tell what changed, restoring a recent backup is the fastest way back. Restore the database and `wp-config.php` from the same date so the details match. Anything added since that backup, such as new orders or posts, will need to be re-entered, so restore the most recent good copy you have. Our [website backup tutorial](/blog/website-backup-tutorial) explains what a complete backup includes, and [restore a backup](/tutorials/restore-a-backup) shows how to bring one back from cPanel.",
      },
      { type: "h2", id: "prevent-it", text: "How to stop it happening again" },
      {
        type: "ul",
        items: [
          "**Keep automatic backups** of both your files and your database, stored somewhere other than your website folder.",
          "**Copy `wp-config.php` before every edit.** A downloaded copy turns any mistake into a 30-second undo.",
          "**Update the password in both places.** Whenever you change a database user's password in cPanel, update `DB_PASSWORD` straight after.",
          "**Use uptime monitoring** so you hear about the error from an alert, not from a customer.",
          "**Check the details after a move.** The prefix and `DB_HOST` are the two values that most often differ between hosts.",
        ],
      },
      {
        type: "p",
        text: "If your problem turns out to be a blank page rather than this message, our guide to the [WordPress white screen of death](/blog/wordpress-white-screen-death) covers that one.",
      },
      { type: "h2", id: "serverlys", text: "Fixing database errors on Serverlys" },
      {
        type: "p",
        text: "Our [WordPress hosting](/wordpress-hosting) runs on cPanel, so File Manager, Manage My Databases and phpMyAdmin are all in your control panel whenever you need them, and LiteSpeed caching is on for every plan, so cached pages do not need the database at all. Every plan includes [daily backups](/daily-backups) of your files, databases and email that you can restore yourself from cPanel, and every restore is free.",
      },
      {
        type: "p",
        text: "Moving a site to us? Our free [migration](/migrations) moves your files, database and email onto a staging address first, so you can check everything works before your domain points at the new server. Want someone watching your site for you? [Site Management](/site-management) plans include 24/7 uptime monitoring. And if you would rather not open `wp-config.php` yourself, [contact support](/support) by ticket, email or phone.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Have I lost my website content?" },
      {
        type: "p",
        text: "Almost always no. The error means WordPress cannot reach the database, not that the database is empty. Only if the database itself was deleted do you need a backup to get the content back.",
      },
      { type: "h3", text: "Why did the error start right after I moved my site?" },
      {
        type: "p",
        text: "Because the database name, user, password or host on the new server differ from the old one, and `wp-config.php` still has the old values. Check the cPanel prefix on the name and user, and that `DB_HOST` is right for the new host, usually `localhost`.",
      },
      { type: "h3", text: "Is DB_HOST always localhost?" },
      {
        type: "p",
        text: "On most cPanel hosting, yes, because the database runs on the same server as the website. Some hosts use a separate database server with its own address. If `localhost` does not work, ask your host for the correct value.",
      },
      { type: "h3", text: "Is it safe to use the WordPress repair page?" },
      {
        type: "p",
        text: "Yes, as long as you remove the `WP_ALLOW_REPAIR` line as soon as you finish. The page does not ask for a login, so leaving it switched on lets anyone run it.",
      },
      { type: "h3", text: "The error comes and goes. What does that mean?" },
      {
        type: "p",
        text: "Your login details are fine, otherwise it would never work. An error that appears and disappears usually means the database server is overloaded or your account is hitting its resource limits at busy times. Turn on caching, look for heavy plugins, and ask your host to check the times in the logs.",
      },
    ],
  },
];
