/**
 * One WordPress article published 2026-12-08.
 *
 *   · reset-wordpress-password-locked-out
 *                         "locked out of WordPress", "reset WordPress admin
 *                         password", "WordPress password reset email not
 *                         received", "reset WordPress password phpMyAdmin",
 *                         "wp user update password". The question is the
 *                         first H2 and is answered in its first two
 *                         sentences. Methods are ordered easiest first.
 *                         Neighbours are linked, not repeated: the click-by-
 *                         click phpMyAdmin walkthrough lives in the tutorial
 *                         /tutorials/reset-wordpress-password-phpmyadmin, so
 *                         this post summarises it and links there; also
 *                         /tutorials/log-in-to-cpanel, /tutorials/change-
 *                         wordpress-site-url, /tutorials/harden-wordpress-login,
 *                         /tutorials/email-deliverability, and the posts
 *                         website-hacked-recovery, two-factor-authentication,
 *                         wordpress-security-guide, wordpress-white-screen-death
 *                         and cpanel-beginners-guide.
 *
 * WordPress facts used are core behaviour: the "Lost your password?" link on
 * wp-login.php, the $table_prefix setting in wp-config.php, user_pass in the
 * users table accepting an MD5 value once and being rehashed on the next
 * login, siteurl/home in the options table and the WP_HOME / WP_SITEURL
 * constants, and the WP-CLI commands `wp user update`, `wp user create` and
 * `wp user list`. One-click installers are described generically ("if your
 * host offers one"), with no claim that Serverlys ships a particular one.
 *
 * Serverlys claims come only from the repo:
 *   - phpMyAdmin and File Manager inside cPanel, SSH + WP-CLI optional:
 *     src/data/tutorials/recovery.ts (reset-wordpress-password-phpmyadmin).
 *   - WordPress hosting on cPanel with LiteSpeed, one-click staging:
 *     src/app/(en)/wordpress-hosting/_components/sections.tsx, src/data/faqs.ts.
 *   - Daily backups of files, databases and email, restorable from cPanel,
 *     every restore free: src/app/(en)/daily-backups/page.tsx.
 *   - Support by ticket, email or phone: src/app/(en)/support/page.tsx.
 * No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261208Wordpress: readonly Article[] = [
  {
    slug: "reset-wordpress-password-locked-out",
    title: "Locked out of WordPress? How to reset your admin password and get back in",
    seoTitle: "Locked out of WordPress? Reset your admin password",
    description:
      "Try the \"Lost your password?\" link first, then reset the password in phpMyAdmin or with WP-CLI. Here is every way back into WordPress, easiest first, plus what to do when a password is not the real problem.",
    category: "WordPress",
    published: "2026-12-08",
    body: [
      {
        type: "p",
        text: "Few things feel worse than typing your WordPress password, being told it is wrong, and realising you have no idea what it should be. Maybe the person who built your site set it up years ago, maybe a password manager lost it, or maybe the login page simply will not let you in any more.",
      },
      {
        type: "p",
        text: "Your site and your account are almost certainly fine. WordPress keeps every user in its database, and as long as you can reach your hosting account you can set a new password yourself. This guide goes from the easiest method to the most technical, so start at the top and stop as soon as one works.",
      },
      {
        type: "h2",
        id: "how-to-reset-wordpress-password",
        text: "How do you reset your WordPress admin password when you are locked out?",
      },
      {
        type: "p",
        text: "Start with the **Lost your password?** link on your login page, which emails you a reset link. If that email never arrives, reset the password directly in the database with phpMyAdmin in your hosting control panel, or with a single WP-CLI command if you use SSH.",
      },
      {
        type: "p",
        text: "If a new password still does not get you in, the password was not the problem. A security plugin, a wrong site address, browser cookies or a lost two-factor device can all block the login screen, and each has its own fix further down.",
      },
      {
        type: "table",
        head: ["Method", "What you need", "Difficulty"],
        rows: [
          ["\"Lost your password?\" email", "Access to the admin email inbox", "Easiest"],
          ["One-click installer or WordPress toolkit", "Hosting control panel, if your host offers one", "Easy"],
          ["phpMyAdmin", "cPanel login", "Moderate"],
          ["WP-CLI", "SSH access to the server", "Technical"],
        ],
      },
      { type: "h2", id: "lost-password-email", text: "Method 1: the \"Lost your password?\" email" },
      {
        type: "p",
        text: "Go to `yourdomain.com/wp-login.php` and click **Lost your password?** under the form. Enter your username or the email address on your account and WordPress emails you a link to choose a new password. The link only works for a limited time, so use it soon after it arrives.",
      },
      { type: "h3", text: "Why the reset email may not arrive" },
      {
        type: "ul",
        items: [
          "**It went to spam.** Check the spam or junk folder first, and search your inbox for \"Password Reset\".",
          "**It went to a different address.** The email goes to the address on your WordPress user, not necessarily the one you use today. If a developer set up the site, it may be their address.",
          "**Your site cannot send email reliably.** WordPress sends mail through the web server by default, and many inboxes reject or bin messages that are not properly authenticated. Our guide to [why emails go to spam](/blog/why-are-my-emails-going-to-spam) and the tutorial on [email that actually gets delivered](/tutorials/email-deliverability) explain the fix.",
          "**You typed the wrong username.** WordPress does not always tell you clearly. Try the email address instead.",
        ],
      },
      {
        type: "p",
        text: "If nothing has arrived after ten minutes, do not keep clicking the link. Move on to the next method, which does not need email at all.",
      },
      { type: "h2", id: "installer-toolkit", text: "Method 2: your host's WordPress installer or toolkit" },
      {
        type: "p",
        text: "If WordPress was installed through a one-click installer in your control panel, such as Softaculous or WP Toolkit, and your host offers one, it often has a screen that lists your WordPress installs. Open your site there and look for an option to edit the admin account or change its password, or a button that logs you straight into the dashboard.",
      },
      {
        type: "p",
        text: "This only works if the site was installed or registered through that tool. If you do not see your site listed, skip to phpMyAdmin, which works for every WordPress site no matter how it was installed.",
      },
      { type: "h2", id: "phpmyadmin", text: "Method 3: reset the password in phpMyAdmin" },
      {
        type: "p",
        text: "phpMyAdmin is a tool inside cPanel that lets you open your site's database and edit it directly. You will change one field in one row, and nothing else on the site is touched. The short version is below. Our tutorial on how to [reset a WordPress password in phpMyAdmin](/tutorials/reset-wordpress-password-phpmyadmin) walks through every click with checks after each step.",
      },
      {
        type: "ol",
        items: [
          "**Log in to cPanel.** If you are not sure how, see [log in to cPanel](/tutorials/log-in-to-cpanel). New to it? Our [cPanel beginner's guide](/blog/cpanel-beginners-guide) explains the main screens.",
          "**Find your database name and table prefix.** Open **File Manager**, go to your WordPress folder (usually `public_html`), and view `wp-config.php`. Note the value of `DB_NAME` and the value of `$table_prefix`. The prefix is `wp_` by default, but many sites use something else, such as `wpx7_`.",
          "**Open phpMyAdmin** from the Databases section and click your database name in the list on the left.",
          "**Open the users table.** It is your prefix followed by `users`, for example `wp_users`. Find your username in the `user_login` column and click **Edit** on that row.",
          "**Set the new password.** On the `user_pass` line, choose **MD5** in the Function dropdown, delete the existing value and type your new password in plain text. Click **Go**.",
          "**Log in** at `yourdomain.com/wp-login.php` with your username and the new password.",
        ],
      },
      {
        type: "p",
        text: "Prefer typing to clicking? With your database selected, open the **SQL** tab and run the query below. Change `wp_` to your own prefix, and replace the password and username with yours.",
      },
      {
        type: "code",
        lang: "sql",
        code: "UPDATE wp_users\nSET user_pass = MD5('a-new-strong-password')\nWHERE user_login = 'yourusername';",
      },
      {
        type: "callout",
        title: "Why MD5 is fine here",
        text: "MD5 on its own is not a secure way to store passwords. WordPress accepts the MD5 value only to let you log in once, and on that first login it replaces it with its own much stronger hash automatically. You do not need to do anything extra.",
      },
      {
        type: "p",
        text: "If phpMyAdmin says **0 rows affected**, the username or the prefix does not match. And if your hosting account has more than one WordPress site, each has its own database: always match the database to the `DB_NAME` in that site's own `wp-config.php`, or you will change the password on the wrong site.",
      },
      { type: "h2", id: "wp-cli", text: "Method 4: reset the password with WP-CLI" },
      {
        type: "p",
        text: "WP-CLI is WordPress's command-line tool. If you already connect to your server over SSH, it is the fastest method of all, because it sets the password exactly the way WordPress does, with no database editing. Go to the folder where WordPress is installed and run:",
      },
      {
        type: "code",
        lang: "bash",
        code: "cd ~/public_html\nwp user update yourusername --user_pass='a-new-strong-password'",
      },
      {
        type: "p",
        text: "Not sure of your username? `wp user list --role=administrator` shows every administrator. If your own account was deleted, or you want a fresh one while you investigate, you can create a new administrator instead:",
      },
      {
        type: "code",
        lang: "bash",
        code: "wp user create newadmin you@yourdomain.com --role=administrator --user_pass='a-new-strong-password'",
      },
      {
        type: "p",
        text: "Use a username that is not obvious, such as \"admin\", and an email address you actually check, so the \"Lost your password?\" link works for you next time.",
      },
      { type: "h2", id: "other-lockout-causes", text: "When the password is not the problem" },
      {
        type: "p",
        text: "If the new password is definitely right and you still cannot get in, one of these is usually the cause.",
      },
      { type: "h3", text: "A security plugin locked you out" },
      {
        type: "p",
        text: "Security plugins block an address after too many failed attempts, and that address can be yours. Waiting out the lockout period often works. If you cannot wait, open **File Manager**, go to `wp-content/plugins`, and rename the security plugin's folder, for example from `secure-guard` to `secure-guard-off`. WordPress switches the plugin off, you can log in, then rename the folder back and reactivate it. Our guide to the [WordPress white screen of death](/blog/wordpress-white-screen-death) uses the same trick for broken plugins.",
      },
      { type: "h3", text: "The login page keeps redirecting or sends you to the wrong address" },
      {
        type: "p",
        text: "WordPress stores its own address in two settings, `siteurl` and `home`, in the options table (for example `wp_options`). If they were changed by mistake, for instance after moving the site or switching to https, the login page can loop back to itself or send you to an old domain. You can correct both values in phpMyAdmin, or temporarily add `WP_HOME` and `WP_SITEURL` lines to `wp-config.php`. Our tutorial on how to [change your WordPress site URL safely](/tutorials/change-wordpress-site-url) shows both ways.",
      },
      { type: "h3", text: "Cookies are blocked or out of date" },
      {
        type: "p",
        text: "If you see a message about cookies, or the login form simply reloads without an error, clear your browser's cookies for your site, or try a private window or another browser. WordPress needs a cookie to keep you logged in, and an old or blocked cookie can stop that silently.",
      },
      { type: "h3", text: "You lost your two-factor device" },
      {
        type: "p",
        text: "If your login asks for a code from a phone you no longer have, use one of the backup codes you saved when you set up two-factor authentication. No backup codes? Rename the two-factor plugin's folder in `wp-content/plugins` to switch it off, log in, then turn it back on and set it up again with your new phone, saving fresh backup codes. Our guide to [two-factor authentication](/blog/two-factor-authentication) explains how to avoid getting stuck this way again.",
      },
      {
        type: "callout",
        title: "Renaming a folder is temporary",
        text: "Switching off a security or two-factor plugin leaves your login less protected. Rename the folder back and reactivate the plugin as soon as you are in.",
      },
      { type: "h2", id: "after-you-get-in", text: "What to do once you are back in" },
      {
        type: "p",
        text: "Getting in is half the job. A few minutes now makes sure it does not happen again, and catches the case where the lockout was not an accident.",
      },
      {
        type: "ol",
        items: [
          "**Set a strong, unique password** from your profile screen and store it in a password manager.",
          "**Check the email address on your account** under Users, Profile, and make sure it is one you read, so the reset link reaches you next time.",
          "**Look for administrators you do not recognise.** Go to Users and click **Administrator** above the list. An unknown admin account is a strong sign your site was broken into. In that case, follow our [hacked website recovery guide](/blog/website-hacked-recovery) before doing anything else.",
          "**Change other passwords too** if anything looks wrong: your hosting account, the database password and any other admin accounts.",
          "**Turn on two-factor authentication** and save the backup codes somewhere safe. Our tutorial on how to [harden your WordPress login](/tutorials/harden-wordpress-login) covers the rest of the login protections in order.",
        ],
      },
      {
        type: "p",
        text: "For the wider picture, including updates, backups and which plugins to trust, see our [WordPress security guide](/blog/wordpress-security-guide).",
      },
      { type: "h2", id: "serverlys", text: "Getting back into WordPress on Serverlys" },
      {
        type: "p",
        text: "Our [WordPress hosting](/wordpress-hosting) runs on cPanel, so phpMyAdmin and File Manager are both in your control panel whenever you need them, and our [phpMyAdmin reset tutorial](/tutorials/reset-wordpress-password-phpmyadmin) also covers the WP-CLI route if you connect over SSH. Every plan includes [daily backups](/daily-backups) of your files, databases and email, so if something goes wrong while you are editing, you can restore yourself from cPanel, and restores are always free.",
      },
      {
        type: "p",
        text: "Would rather not touch the database? [Contact support](/support) by ticket, email or phone and our team will help you get back into your site.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Will resetting my password in phpMyAdmin delete anything?" },
      {
        type: "p",
        text: "No. You change only the password field on your own user row. Posts, pages, settings and other users stay exactly as they were. Taking a backup first is still a good habit whenever you edit the database.",
      },
      { type: "h3", text: "Is it safe to use MD5 for a WordPress password?" },
      {
        type: "p",
        text: "For this one purpose, yes. WordPress accepts the MD5 value once, then replaces it with its own stronger hash the first time you log in. Just make sure you do log in afterwards so the change happens.",
      },
      { type: "h3", text: "I do not know my WordPress username. How do I find it?" },
      {
        type: "p",
        text: "Try logging in or resetting with your email address instead. If that fails, the `user_login` column in your users table in phpMyAdmin lists every username, and `wp user list` shows the same over SSH.",
      },
      { type: "h3", text: "Why does my table start with something other than wp_?" },
      {
        type: "p",
        text: "The prefix is set in `wp-config.php` when WordPress is installed, and many installers choose a random one. Use whatever `$table_prefix` says, both when picking the users table and in any SQL query you run.",
      },
      { type: "h3", text: "Should I worry that I was locked out?" },
      {
        type: "p",
        text: "Usually it is a forgotten password or a security plugin doing its job. But if your password stopped working without you changing it, or you find an administrator you did not create, treat it as a possible break-in and work through our [hacked website recovery guide](/blog/website-hacked-recovery).",
      },
    ],
  },
];
