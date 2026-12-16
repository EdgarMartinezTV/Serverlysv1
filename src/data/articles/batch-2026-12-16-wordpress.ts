/**
 * One article published 2026-12-16, written to catch a live news spike.
 *
 *   · wordpress-7-2-is-out
 *                         "WordPress 7.2", "WordPress 7.2 release", "WordPress
 *                         7.2 Vince", "should I update to WordPress 7.2",
 *                         "WordPress 7.2 PHP requirements" — 7.2 shipped
 *                         2026-12-08. Supports /wordpress-hosting and
 *                         /site-management. Follows on from
 *                         wordpress-7-1-5-security-update (which previewed
 *                         7.2) and links back to it.
 *
 * Every fact is from wordpress.org (checked 2026-12-16):
 *   wordpress.org/documentation/wordpress-version/version-7.2/   Dec 8 2026,
 *       "Vince", db_version 64486
 *   wordpress.org/download/releases/7-2/                          feature
 *       showcase headings (Ipsum theme, form styling, text gradients/shadow,
 *       grid galleries, mobile swiping, duotone palettes, clearer errors,
 *       faster admin, client-side media processing, a11y)
 *   make.wordpress.org/core/wordpress-7-2-field-guide/            440+ Trac
 *       tickets, 260+ bug fixes
 *   make.wordpress.org/core/handbook/references/php-compatibility-and-wordpress-versions/
 *       "In WordPress 7.2: Added support for PHP 8.6."
 *   wordpress.org/about/requirements/                             PHP 8.3+,
 *       MySQL 8.4+ / MariaDB 10.11+ recommended; works with PHP 7.4+
 *   wordpress.org/documentation/article/supported-versions/       backports
 *       are a courtesy, no guarantee
 * Deliberately NOT stated, because they could not be confirmed: who "Vince"
 * honours, any AI or real-time collaboration feature, a 7.2.1 date, any known
 * issues list, and any 2026 change to major-version auto-updates. Same
 * editorial rules as original.ts. No price quoted. No cover photo yet.
 */
import type { Article } from "./types";

export const batch20261216Wordpress: readonly Article[] = [
  {
    slug: "wordpress-7-2-is-out",
    title: "WordPress 7.2 is out: what's new, and how to update without breaking your site",
    seoTitle: "WordPress 7.2 is out: what's new and how to update",
    description:
      "WordPress 7.2 \"Vince\" was released on December 8, 2026. What changed for site owners, the PHP versions it supports, and a safe step-by-step way to update.",
    category: "WordPress",
    published: "2026-12-16",
    body: [
      {
        type: "p",
        text: "WordPress 7.2, codenamed **\"Vince\"**, was released on **December 8, 2026**. It is the last major WordPress release of 2026 and, according to the [7.2 Field Guide](https://make.wordpress.org/core/wordpress-7-2-field-guide/), it closes more than 440 tickets, more than 260 of them bug fixes.",
      },
      {
        type: "p",
        text: "If your dashboard is showing an update notice, this guide explains what 7.2 changes for an ordinary business site, whether your hosting is ready for it, and how to update in a way that lets you undo it if a plugin misbehaves.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "WordPress 7.2 is a normal major release: a new default theme, more design options in the editor, a faster admin and support for PHP 8.6. It runs a database upgrade, so **take a full backup first**. Update your plugins and theme, then update WordPress, then click through your key pages and forms. If you run a shop or a site that takes bookings, test on a staging copy before touching the live site.",
      },
      { type: "h2", id: "whats-new", text: "What's new in WordPress 7.2" },
      {
        type: "p",
        text: "Most of the changes are in the editor and the admin area. Nothing in 7.2 changes how your site works for visitors unless you choose to use the new features. The highlights from the official [7.2 release page](https://wordpress.org/download/releases/7-2/):",
      },
      {
        type: "table",
        head: ["Change", "What it means for you"],
        rows: [
          ["Ipsum, the new default theme", "A new free theme whose styles change with the time of day. Your current theme is not replaced. You only get Ipsum if you activate it."],
          ["Consistent form styling", "Form fields from the core blocks now look consistent with your theme, so fewer one-off CSS fixes."],
          ["Text gradients and text shadow", "Two new design options for headings and text, set in the block settings, with no plugin or custom code."],
          ["Grid galleries", "Gallery blocks can be laid out as a proper grid."],
          ["Animated image swiping on mobile", "Visitors can swipe through images on a phone."],
          ["Editable duotone palettes", "You can adjust the two-colour image filters to match your brand colours."],
          ["Clearer, copyable errors", "Error messages are easier to read and can be copied, which makes asking for help faster."],
          ["Faster admin, browser-side image processing", "The dashboard loads faster, and more image processing now happens in your browser when you upload to the Media Library, which takes load off the server."],
          ["Accessibility", "Clearer focus indicators in high contrast mode and better keyboard navigation in the admin toolbar."],
          ["Emoji reactions in Notes", "If your team leaves notes on blocks while editing, you can now react to them."],
        ],
      },
      {
        type: "p",
        text: "If you read our [WordPress 7.1.5 article](/blog/wordpress-7-1-5-security-update), two things we flagged then did not ship in 7.2: the Secrets API, and jQuery 4. jQuery 4 is tentatively planned for 7.3.",
      },
      { type: "h2", id: "hosting-requirements", text: "Is your hosting ready? PHP and database versions" },
      {
        type: "p",
        text: "WordPress 7.2 did **not** raise the minimum requirements. It still runs on PHP 7.4 and above, the minimum since WordPress 7.0. What changed is at the top end: according to the WordPress [PHP compatibility table](https://make.wordpress.org/core/handbook/references/php-compatibility-and-wordpress-versions/), 7.2 adds support for **PHP 8.6**. WordPress 7.1 only goes up to PHP 8.5.",
      },
      {
        type: "table",
        head: ["", "Minimum that still works", "What WordPress recommends"],
        rows: [
          ["PHP", "7.4", "8.3 or newer"],
          ["MySQL", "5.5.5", "8.4 or newer"],
          ["MariaDB", "5.5.5", "10.11 or newer"],
        ],
      },
      {
        type: "p",
        text: "Recommended values are from wordpress.org's [requirements page](https://wordpress.org/about/requirements/). \"Works\" and \"recommended\" are very different things here. Old PHP versions no longer get security fixes from the PHP project, and **PHP 8.2 reaches its end of life on December 31, 2026**. If your site is on 8.2 or older, plan the PHP upgrade alongside this one. Our guide on [checking and updating your PHP version](/blog/php-8-2-end-of-life-update-php-version) shows where to find the setting in cPanel.",
      },
      {
        type: "callout",
        title: "Do one upgrade at a time",
        text: "Changing the PHP version and the WordPress version on the same afternoon makes it impossible to tell which one broke a plugin. Update WordPress first, check the site, and change PHP another day, or the other way round.",
      },
      { type: "h2", id: "before-you-update", text: "Before you update: a five-minute checklist" },
      {
        type: "p",
        text: "WordPress 7.2 includes a **database upgrade** (the database version becomes 64486). That is routine for a major release, but it means going back to 7.1 is not as simple as reinstalling the old files. A backup is what makes this update reversible.",
      },
      {
        type: "ol",
        items: [
          "**Take a full backup of files and database**, and make sure you know how to restore it. A backup you have never restored is a hope, not a plan. Our [website backup tutorial](/blog/website-backup-tutorial) walks through it.",
          "**Update your plugins and theme first.** Plugin authors release compatibility fixes before and just after a major WordPress version. See [how to update plugins safely](/blog/update-wordpress-plugins-safely).",
          "**Check for plugins that have not been updated in a long time.** In **Plugins → Installed Plugins**, open the details for anything you rely on. A plugin with no update for over a year is the most likely thing to break, and a security risk as well.",
          "**Pick a quiet time.** Not just before a sale, a newsletter send or a busy weekend.",
          "**If you sell online or take bookings, use a staging copy.** Test the update there, place a test order, then update the live site. See [how to set up a WordPress staging site](/blog/wordpress-staging-site).",
        ],
      },
      { type: "h2", id: "how-to-update", text: "How to update to WordPress 7.2" },
      {
        type: "ol",
        items: [
          "Log in to your WordPress dashboard and go to **Dashboard → Updates**.",
          "Under the WordPress version notice, click **Update to version 7.2**. Do not close the tab while it runs.",
          "If WordPress shows a **\"Database update required\"** screen, click **Update WordPress Database**. This is the database upgrade mentioned above.",
          "When it finishes, the \"Welcome to WordPress 7.2\" screen appears. Go back to **Dashboard → Updates** and confirm it says you have the latest version.",
        ],
      },
      {
        type: "p",
        text: "Some sites update themselves to new major versions automatically, depending on how the site and the hosting are set up. If yours already shows 7.2, skip to the checks below.",
      },
      { type: "h2", id: "after-you-update", text: "After you update: what to check" },
      {
        type: "ul",
        items: [
          "**Open your homepage, a service or product page and a blog post** in a private browser window, so you see what visitors see rather than a cached admin view.",
          "**Submit your contact form** and confirm the message arrives. Broken forms are the most common silent failure after any update.",
          "**If you run WooCommerce**, add a product to the cart and go as far as the payment step.",
          "**Edit and save one page** to make sure the editor and your page builder still load.",
          "**Clear your caches**, both any caching plugin and your host's cache, if pages look odd or old.",
        ],
      },
      { type: "h2", id: "if-something-breaks", text: "If something breaks" },
      {
        type: "p",
        text: "Do not start deleting things. Work through these in order:",
      },
      {
        type: "ol",
        items: [
          "**Copy the error message.** 7.2 makes errors easier to copy, and the exact wording is what a plugin author or your host needs.",
          "**Find the plugin responsible.** Deactivate plugins one at a time, starting with the most recently updated or the least maintained, and reload the broken page after each one.",
          "**Check for an update to that plugin**, or contact its author with the error.",
          "**If the whole site is down** with a white screen or a \"critical error\", follow our [WordPress white screen guide](/blog/wordpress-white-screen-death).",
          "**If you cannot fix it quickly**, restore the backup you took before updating. Because 7.2 upgraded the database, restore the database together with the files.",
        ],
      },
      { type: "h2", id: "should-you-wait", text: "Should you wait for WordPress 7.2.1?" },
      {
        type: "p",
        text: "Work on 7.2.1 has already started in WordPress's code, but no release date has been announced. Waiting a week or two for the first maintenance release of a major version is a reasonable choice for a business site, especially a shop. What is **not** reasonable is skipping security releases while you wait.",
      },
      {
        type: "p",
        text: "WordPress's [supported versions page](https://wordpress.org/documentation/article/supported-versions/) says security fixes are backported to older branches \"as a courtesy\", with no guarantee and no timeframe. In practice recent security releases have reached the 7.1 branch too, so if you stay on 7.1 for now, make sure you are on **7.1.5** and keep taking its updates. In the longer run, the only version WordPress guarantees fixes for is the newest one.",
      },
      { type: "h2", id: "serverlys", text: "How Serverlys can help" },
      {
        type: "p",
        text: "Every Serverlys [WordPress hosting](/wordpress-hosting) plan includes free daily backups and lets you choose your PHP version in cPanel, which covers the two things this update depends on. If you would rather not do major updates yourself, our [site management plans](/site-management) handle WordPress, plugin and theme updates for you, with backups taken before each one. Stuck mid-update? [Contact support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "When was WordPress 7.2 released?" },
      {
        type: "p",
        text: "WordPress 7.2, codenamed \"Vince\", was released on December 8, 2026. It is the last major WordPress release of 2026, and its first maintenance release, 7.2.1, is in development without an announced date.",
      },
      { type: "h3", text: "Is WordPress 7.2 safe to update to?" },
      {
        type: "p",
        text: "Yes, for most sites. It is a regular major release with no change to the minimum PHP version. Take a full backup first because it upgrades the database, update your plugins and theme beforehand, and test on a staging copy first if your site takes orders or bookings.",
      },
      { type: "h3", text: "What PHP version does WordPress 7.2 need?" },
      {
        type: "p",
        text: "WordPress 7.2 still works on PHP 7.4 and newer, and it adds support for PHP 8.6. WordPress recommends PHP 8.3 or newer. PHP 8.2 stops receiving security fixes on December 31, 2026, so sites on 8.2 or older should move to a newer version.",
      },
      { type: "h3", text: "Will WordPress 7.2 change how my site looks?" },
      {
        type: "p",
        text: "No. Updating does not switch your theme or restyle your pages. The new default theme, Ipsum, only appears if you activate it, and the new design options such as text gradients only apply where you choose to use them.",
      },
      { type: "h3", text: "Can I go back to WordPress 7.1 after updating?" },
      {
        type: "p",
        text: "Only cleanly by restoring a backup taken before the update, including the database, because 7.2 upgrades the database structure. That is why the backup step matters more for a major version than for a minor one.",
      },
      { type: "h3", text: "Do I still need WordPress 7.1.5 if I'm not updating yet?" },
      {
        type: "p",
        text: "Yes. WordPress 7.1.5 fixed 20 security issues, including one that could lead to remote code execution. If you are staying on 7.1 for a short while, make sure you are on 7.1.5 and keep applying security releases.",
      },
    ],
  },
];
