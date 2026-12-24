/**
 * One WordPress article published 2026-12-07.
 *
 *   · update-wordpress-plugins-safely
 *                         "how to update WordPress plugins without breaking
 *                         the site". The question is the first H2 and is
 *                         answered in its first two sentences. Neighbours are
 *                         linked, not repeated: wordpress-staging-site (how to
 *                         build the staging copy), wordpress-white-screen-death
 *                         (full debugging), wordpress-maintenance-routine
 *                         (the wider weekly/monthly schedule),
 *                         website-backup-strategy and must-have-wordpress-plugins.
 *
 * WordPress facts used are core features: per-plugin "Enable auto-updates"
 * (since 5.5), recovery mode email (since 5.2), the plugin directory's
 * "Last updated" / "Tested up to" / "Requires PHP" details. Serverlys claims
 * are limited to what /wordpress-hosting and /daily-backups already state
 * (daily backups restorable from cPanel at no charge, one-click staging,
 * LiteSpeed). No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261207Wordpress: readonly Article[] = [
  {
    slug: "update-wordpress-plugins-safely",
    title: "How to update WordPress plugins without breaking your site",
    seoTitle: "How to update WordPress plugins safely",
    description:
      "Back up first, read the changelog, update one plugin at a time and test big updates on staging. Here is the safe routine, and exactly what to do if an update breaks your site.",
    category: "WordPress",
    published: "2026-12-07",
    body: [
      {
        type: "p",
        text: "Plugin updates are the most common reason a WordPress site breaks, and also the most important thing you can do to keep it safe. That is an awkward combination. Skip updates and you leave known security holes open. Click \"Update all\" without thinking and one day your contact form, your checkout or your whole site stops working.",
      },
      {
        type: "p",
        text: "The good news is that safe updating is a short routine, not a technical skill. This guide walks through it step by step, explains when automatic updates make sense, and shows how to get your site back quickly if an update does go wrong.",
      },
      {
        type: "h2",
        id: "how-to-update-plugins-safely",
        text: "How do you update WordPress plugins without breaking your site?",
      },
      {
        type: "p",
        text: "Take a fresh backup, read what changed in each update, then update plugins one at a time and check your key pages after each one. For large updates, or plugins that run something critical like your store or bookings, test the update on a staging copy of your site first.",
      },
      {
        type: "p",
        text: "That way, if something breaks you know exactly which update caused it, and you have a clean copy to go back to. The rest of this guide explains each step and what to do when things do not go to plan.",
      },
      { type: "h2", id: "why-updates-break-sites", text: "Why plugin updates sometimes break sites" },
      {
        type: "p",
        text: "A WordPress site is WordPress itself, a theme and a handful of plugins, all written by different people and all running together. An update changes one piece. Most of the time the pieces still fit. Occasionally they do not:",
      },
      {
        type: "ul",
        items: [
          "**Conflicts between plugins.** Two plugins that try to change the same thing, such as the checkout page or the login screen, can clash after one of them changes how it works.",
          "**Version requirements.** A new plugin version may need a newer version of WordPress or PHP than your site runs. See our guide to [updating your PHP version](/blog/php-8-2-end-of-life-update-php-version) if yours is behind.",
          "**Theme or custom code.** If someone added custom code that relies on how a plugin used to work, an update can quietly break it.",
          "**Big redesigns.** Major versions sometimes rebuild settings screens or change features, and settings do not always carry over cleanly.",
        ],
      },
      {
        type: "p",
        text: "None of this is a reason to stop updating. Updates fix security holes that attackers actively look for, and an out-of-date plugin is one of the most common ways small sites get hacked. Our [WordPress security guide](/blog/wordpress-security-guide) covers the bigger picture. The goal is to update in a way that makes problems small and easy to undo.",
      },
      { type: "h2", id: "safe-update-routine", text: "The safe update routine, step by step" },
      { type: "h3", text: "1. Take a fresh backup first" },
      {
        type: "p",
        text: "Before you update anything, make sure you have a backup from today, of both the files and the database. A backup from last week means losing a week of orders, form entries or posts if you have to restore it. If your host makes daily backups, check that today's has run. If you also use a backup plugin, run it manually now. Our [backup strategy guide](/blog/website-backup-strategy) explains what a good set of backups looks like.",
      },
      { type: "h3", text: "2. Check compatibility and read the changelog" },
      {
        type: "p",
        text: "On the Plugins screen, click **View version details** under each update. You will see what changed, and for plugins from the WordPress.org directory, details such as when it was last updated, which WordPress version it was tested up to, and the PHP version it requires. Look for three things:",
      },
      {
        type: "ul",
        items: [
          "**Is it a security fix?** If the changelog mentions a security or vulnerability fix, do not wait for your monthly session. Update it soon.",
          "**Is it a major version?** A jump such as 4.9 to 5.0 is more likely to change how things work than 4.9.1 to 4.9.2. Treat major versions as \"test on staging first\".",
          "**Does it need something you do not have?** If it requires a newer PHP or WordPress version than your site runs, update those first, on staging.",
        ],
      },
      { type: "h3", text: "3. Update one plugin at a time" },
      {
        type: "p",
        text: "\"Update all\" is tempting, but if five plugins update at once and the site breaks, you have five suspects. Update one, then open your site in a private browser window and check the pages that matter: the home page, a key service or product page, your contact form, and the checkout or booking page if you have one. If everything looks right, move on to the next plugin.",
      },
      {
        type: "p",
        text: "A sensible order is: small, simple plugins first, then the bigger ones such as page builders, ecommerce, forms and SEO plugins. Clear your cache after updates that change how pages look, so you are testing the new version and not a saved copy.",
      },
      { type: "h3", text: "4. Use a staging site for the big ones" },
      {
        type: "p",
        text: "A staging site is a private copy of your website where you can test changes without visitors seeing them. For major updates, and for plugins that run your store, memberships or bookings, update on staging first, click through the important pages, place a test order or submit a test form, and only then update the live site. Our guide to [creating a WordPress staging site](/blog/wordpress-staging-site) shows three ways to set one up.",
      },
      { type: "h3", text: "5. Write down what you did" },
      {
        type: "p",
        text: "A one-line note with the date, the plugin and the version is enough. If a problem appears two days later, the first question is always \"what changed?\", and your note answers it in seconds.",
      },
      {
        type: "callout",
        title: "The short checklist",
        text: "Fresh backup, read the changelog, one plugin at a time, check key pages in a private window, staging for major versions and anything that takes money, note what you changed.",
      },
      { type: "h2", id: "auto-updates", text: "What automatic updates are good for" },
      {
        type: "p",
        text: "WordPress lets you turn on automatic updates for each plugin separately. On the Plugins screen, each plugin has an **Enable auto-updates** link. Used well, this saves time and closes security holes faster. Used everywhere, it means updates happen without anyone checking the site afterwards.",
      },
      {
        type: "table",
        head: ["Good candidates for auto-updates", "Better updated by hand"],
        rows: [
          ["Small plugins that do one simple job", "Ecommerce, payments and checkout plugins"],
          ["Security plugins from well-known developers", "Page builders and plugins that control your layout"],
          ["Plugins you rarely customize", "Membership, booking and form plugins that handle customer data"],
          ["Sites you check at least weekly", "Plugins with heavy custom code built on top of them"],
        ],
      },
      {
        type: "p",
        text: "Whatever you choose, automatic updates only work safely alongside daily backups and a quick weekly look at the site. Our [WordPress maintenance routine](/blog/wordpress-maintenance-routine) shows how to fit that check into ten minutes a week.",
      },
      { type: "h2", id: "if-an-update-breaks-your-site", text: "What to do if an update breaks your site" },
      {
        type: "p",
        text: "Do not panic and do not start changing several things at once. Work through these in order.",
      },
      { type: "h3", text: "Check your email for a recovery mode link" },
      {
        type: "p",
        text: "When a plugin or theme causes a fatal error, WordPress usually sends an email to the site's admin email address explaining which plugin caused the problem, with a special link to log in using **recovery mode**. In recovery mode, the broken plugin is paused just for you, so you can reach the dashboard and deactivate it. Check your spam folder too.",
      },
      { type: "h3", text: "If you can log in, deactivate the plugin you just updated" },
      {
        type: "p",
        text: "Go to Plugins, deactivate the one you updated last and check the site again. If it comes back, you have found the cause. Leave it deactivated, check the plugin's support forum for others reporting the same problem, and wait for a fix or roll back to your backup.",
      },
      { type: "h3", text: "If you cannot log in, rename the plugin folder" },
      {
        type: "p",
        text: "You can switch off any plugin without the dashboard. Log in to your hosting control panel (our tutorial shows how to [log in to cPanel](/tutorials/log-in-to-cpanel)), open **File Manager**, and go to `wp-content/plugins` inside your WordPress folder. Find the folder of the plugin you just updated and rename it, for example from `contact-pro` to `contact-pro-off`.",
      },
      {
        type: "p",
        text: "WordPress cannot find the plugin any more, so it switches it off. Your settings are usually kept in the database, so when a fixed version arrives you can rename the folder back and reactivate it. If you are not sure which plugin caused it, our guide to the [WordPress white screen of death](/blog/wordpress-white-screen-death) shows how to switch them all off and find the culprit.",
      },
      { type: "h3", text: "If that is not enough, restore your backup" },
      {
        type: "p",
        text: "If the site is still broken, or the update changed your database in a way you cannot undo, restore the backup you took before updating. Restoring rewinds everything to that moment, so anything added since, such as new orders or form entries, may need to be re-entered. Our tutorial on how to [restore a backup without making it worse](/tutorials/restore-a-backup) walks through choosing the right copy.",
      },
      {
        type: "callout",
        title: "Do not delete the broken plugin in a hurry",
        text: "Deleting a plugin from the dashboard can also remove its settings and data, depending on how it was built. Deactivating it or renaming its folder is safer while you work out what went wrong.",
      },
      { type: "h2", id: "remove-abandoned-plugins", text: "Remove plugins that are no longer maintained" },
      {
        type: "p",
        text: "The safest update is the one you never need. Every plugin you install is code that has to be kept up to date, so fewer plugins means fewer things to update and fewer things that can break. Once or twice a year, go through your list and ask:",
      },
      {
        type: "ol",
        items: [
          "**Do I still use it?** If not, deactivate it, check the site, then delete it. A deactivated plugin still sits on your server and can still contain a security hole.",
          "**Is it still maintained?** On the WordPress.org page, look at when it was last updated and which WordPress version it was tested with. A plugin that has not been updated in a long time, or that the directory has closed, is a risk.",
          "**Is there a maintained alternative?** Swap abandoned plugins for actively developed ones. Test the replacement on staging, because moving settings from one plugin to another rarely happens automatically.",
          "**Do two plugins do the same job?** Overlapping plugins are a common source of conflicts. Keep the better one.",
        ],
      },
      {
        type: "p",
        text: "Our list of [must-have WordPress plugins](/blog/must-have-wordpress-plugins) is a good baseline for what a typical small business site actually needs.",
      },
      { type: "h2", id: "serverlys", text: "Updating WordPress with Serverlys" },
      {
        type: "p",
        text: "Our [WordPress hosting](/wordpress-hosting) runs on cPanel with LiteSpeed, and every plan includes [daily backups](/daily-backups) of your files, databases and email. If an update goes wrong, you can restore the whole site or a single file yourself from cPanel, and restores are always free. You can also clone your site to staging in one click, test the update there, and push it back when it works.",
      },
      {
        type: "p",
        text: "Prefer not to do it yourself? [Contact support](/support) and our team will help you find the plugin that broke things or restore a backup for you. And if you would rather have a team look after the whole site, our [website design](/website-design) service can build and set it up for you.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How often should I update WordPress plugins?" },
      {
        type: "p",
        text: "Check for updates every week and apply them in a regular session, at least monthly. Security fixes for plugins you rely on should be applied within a few days rather than waiting for the next session.",
      },
      { type: "h3", text: "Should I update WordPress or the plugins first?" },
      {
        type: "p",
        text: "For small updates the order rarely matters. For a major WordPress release, update plugins first, since developers usually release compatibility fixes ahead of it, then update WordPress, ideally on staging first. Always take a backup before either.",
      },
      { type: "h3", text: "Is it safe to turn on auto-updates for all plugins?" },
      {
        type: "p",
        text: "It is safer than never updating, but it is not ideal for plugins that run your checkout, bookings or page layout. A mix works best: auto-updates for small, simple plugins, and manual updates with a quick test for the critical ones.",
      },
      { type: "h3", text: "Can I roll back a plugin to the previous version?" },
      {
        type: "p",
        text: "Yes. The simplest way is to restore the plugin's folder, or the whole site, from the backup you took before updating. Restoring only the plugin folder keeps newer content in place, but if the update also changed the database, a full restore is the more reliable choice.",
      },
      { type: "h3", text: "What if the plugin I need has been abandoned?" },
      {
        type: "p",
        text: "Look for an actively maintained alternative that does the same job, test it on staging, and switch over. If the plugin does something unique to your business, a developer can often [rebuild that feature](/custom-development) in a smaller, simpler way that you control.",
      },
    ],
  },
];
