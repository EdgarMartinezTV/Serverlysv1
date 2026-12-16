/**
 * One article published 2026-12-16, written to catch a live news spike.
 *
 *   · wordpress-plugin-supply-chain-attacks-december-2026
 *                         "Kubio plugin hacked", "Popup Maker malware",
 *                         "ExtendThemes supply chain", "WordPress fake plugin
 *                         backdoor", "hidden admin user WordPress" — three
 *                         incidents reported by Wordfence between Nov 24 and
 *                         Dec 14 2026. Supports /site-management and
 *                         /wordpress-hosting. Points to website-hacked-recovery
 *                         for full cleanup rather than repeating it.
 *
 * Sources (checked 2026-12-16; Wordfence text read via its RSS feed because
 * the site bot-challenges fetches):
 *   wordfence.com/blog/2026/12/extendthemes-supply-chain-compromise/  (Dec 6,
 *       updated Dec 9): poisoned remote notification feeds, plugin list +
 *       versions, IoCs, 80k / ~145k install counts, remediation quotes
 *   kubiobuilder.com/security-incident-dec-5th/   vendor: restore backup from
 *       before 5 Dec 20:00 UTC, change admin passwords
 *   patchstack.com (Kubio ≤2.9.5, patched 2.9.5.1)
 *   wordfence.com/blog/2026/12/popup-maker-supply-chain-compromise/  (Dec 14):
 *       600k installs, Core 1.17.1–1.24.0, fixed 1.25.0, xjox IoCs, update
 *       without opening wp-admin, delete pum_plugin_notices transient
 *   wordfence.com/blog/2026/11/machine-generated-fake-plugin-turns-wordpress-sites-into-javascript-delivery-points/
 *       (Nov 24): hidden fake plugin, login backdoor, folder names
 * Deliberately NOT stated: how the ExtendThemes server was breached, number
 * of infected sites (no source gives one; install counts are NOT infections),
 * a Popup Maker vendor statement, when the Popup Maker compromise began.
 * Same editorial rules as original.ts. No price quoted. No cover photo yet.
 */
import type { Article } from "./types";

export const batch20261216Security: readonly Article[] = [
  {
    slug: "wordpress-plugin-supply-chain-attacks-december-2026",
    title: "Kubio, Popup Maker and a fake plugin: how to check your WordPress site after December's attacks",
    seoTitle: "Kubio & Popup Maker hacks: check your WordPress site",
    description:
      "Attackers abused dashboard notices in Kubio, Popup Maker and other WordPress plugins to add hidden admins. Affected versions and how to check your site.",
    category: "Security",
    published: "2026-12-16",
    body: [
      {
        type: "p",
        text: "In the space of three weeks, security company Wordfence reported three separate attacks on WordPress sites that did not rely on a weak password or an outdated plugin in the usual sense. In two of them, attackers got malicious code onto sites through a **trusted plugin's own dashboard notices**. In the third, a fake plugin hid itself from the plugin list and kept a secret way back in, even after passwords were changed.",
      },
      {
        type: "p",
        text: "This guide explains what happened in plain language, lists exactly which plugins and versions were involved, and gives you a checklist to find out whether your site was affected. You do not need to be a developer to do most of it.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "If your site uses **Kubio AI Page Builder**, **Colibri Page Builder**, **Popup Maker** or another plugin from the lists below, update it now. For Popup Maker, Wordfence advises updating **from your hosting panel, without opening wp-admin**. Then check for unknown administrator accounts **in the database**, not just on the Users screen, and look for the file and folder names listed here. Updating removes the hole but does not remove anything already installed.",
      },
      { type: "h2", id: "what-happened", text: "What happened, in plain English" },
      {
        type: "p",
        text: "Many plugins show notices in your WordPress dashboard: tips, offers, \"rate us\" messages. To do that, the plugin fetches the notice from the developer's server. In the ExtendThemes and Popup Maker incidents, attackers took control of what those notice feeds sent out. As Wordfence put it about the first one, the attackers \"did not modify plugin source code on WordPress.org. Instead, the threat actors poisoned the remote notification feeds.\"",
      },
      {
        type: "p",
        text: "That matters because the malicious notice ran **when an administrator opened the dashboard**. Being logged in as an admin gave the injected code an admin's powers, and it used them to create new administrator accounts, install a fake plugin and send the new logins back to the attackers.",
      },
      {
        type: "p",
        text: "This kind of attack is called a **supply-chain attack**: the attacker does not break into your site directly, but into something your site trusts. It is why \"I keep everything updated\" is necessary but not always enough on its own.",
      },
      { type: "h2", id: "kubio-extendthemes", text: "Incident 1: Kubio and other ExtendThemes plugins (December 5–7)" },
      {
        type: "p",
        text: "Wordfence's [report on the ExtendThemes compromise](https://www.wordfence.com/blog/2026/12/extendthemes-supply-chain-compromise/), published December 6 and updated December 9, says malicious code was observed being delivered through **Kubio AI Page Builder version 2.9.5 and earlier**. The vendor's own timeline puts the malicious notice live from **December 5 at 20:25 UTC** until cached copies expired on **December 7 at 14:18 UTC**.",
      },
      {
        type: "p",
        text: "Wordfence also lists other plugins from the same vendor that load the same kind of feed, and therefore treats them as vulnerable:",
      },
      {
        type: "table",
        head: ["Plugin", "Affected versions", "What to do"],
        rows: [
          ["Kubio AI Page Builder", "2.9.5 and earlier", "Update. Patchstack lists 2.9.5.1 as the patched version."],
          ["Colibri Page Builder", "1.0.392 and earlier", "Block the feed or deactivate until a verified fix is out"],
          ["Mesmerize Companion", "1.6.179 and earlier", "Block the feed or deactivate until a verified fix is out"],
          ["One Page Express Companion", "1.6.55 and earlier", "Update to 1.6.58 or later"],
          ["Materialis Companion", "1.3.61 and earlier", "Block the feed or deactivate until a verified fix is out"],
          ["SiteLeads", "1.3.0 and earlier", "Block the feed or deactivate until a verified fix is out"],
          ["iConvert Email Marketer", "1.2.1 and earlier", "Update to 1.2.2 or later"],
          ["iConvert Promoter", "1.3.0 and earlier", "Block the feed or deactivate until a verified fix is out"],
        ],
      },
      {
        type: "p",
        text: "Kubio alone has more than 80,000 active installations, and Wordfence counts roughly 145,000 more across four of the older plugins. Those are **installation counts, not infected sites**: no source has published how many sites were actually compromised. The vendor says [most users were never exposed](https://kubiobuilder.com/security-incident-dec-5th/), since the code only ran if an admin opened the dashboard while the bad notice was live.",
      },
      { type: "h3", text: "Signs your site was hit" },
      {
        type: "ul",
        items: [
          "A plugin folder called `wp-object-cache-ext` in `wp-content/plugins/`, shown as **\"WP Object Cache Extension\"** by \"CachePress Team\", usually inactive, containing `cache-rebuild.php`.",
          "A file in `wp-content/mu-plugins/` with a name like `class-wp-cache-` or `wp-session-handler-` followed by six letters and numbers. Must-use plugins run automatically and do not appear on the normal Plugins screen.",
          "A **hidden administrator** with a service-sounding username such as \"handler\", \"support\" or \"backup\", an email address at a domain like example.com, and a registration date **older than every other user**.",
          "Visible administrator accounts you do not recognise, with random 6–9 letter usernames and free email addresses.",
          "A database option whose name starts `_wp_`, then six letters and numbers, then `_hd`.",
        ],
      },
      { type: "h2", id: "popup-maker", text: "Incident 2: Popup Maker (reported December 14)" },
      {
        type: "p",
        text: "On December 14 Wordfence [reported the same technique](https://www.wordfence.com/blog/2026/12/popup-maker-supply-chain-compromise/) in **Popup Maker**, a plugin with more than 600,000 active installations. Affected versions are **1.17.1 to 1.24.0**, and **1.25.0 is fixed**. Wordfence says it has no evidence that the same people were behind both incidents, and that when the Popup Maker compromise started is not yet known.",
      },
      {
        type: "callout",
        title: "Update Popup Maker without opening your dashboard",
        text: "Because the malicious code runs when an admin opens wp-admin, Wordfence advises updating Popup Maker **without opening wp-admin**: from your hosting control panel, with WP-CLI, or by asking your host. Then delete the `pum_plugin_notices` transient so a cached copy of the bad notice cannot run.",
      },
      { type: "h3", text: "Signs your site was hit" },
      {
        type: "ul",
        items: [
          "A plugin folder called `wp-uploads-manager` in `wp-content/plugins/` (\"WP Uploads Manager\"). It creates hidden administrators.",
          "Files whose names start with `xjox-` and end in `.php`.",
          "A scheduled task (cron event) called `xjox_hb`, or database options whose names start with `xjox_`.",
          "PHP files in `wp-content/uploads/` with names like `fz` followed by six characters. Your uploads folder should hold images and documents, almost never PHP files.",
        ],
      },
      { type: "h2", id: "fake-plugin", text: "Incident 3: the fake plugin that hides itself (reported November 24)" },
      {
        type: "p",
        text: "The third report is a different kind of threat. Wordfence [described a fake plugin](https://www.wordfence.com/blog/2026/11/machine-generated-fake-plugin-turns-wordpress-sites-into-javascript-delivery-points/) with machine-generated names that it found during site cleanups in January and September 2026. It hides itself from the Plugins screen, runs attacker-supplied JavaScript in the browser of every visitor who is not logged in, and stays quiet for logged-in users, so the site owner sees nothing wrong.",
      },
      {
        type: "p",
        text: "The most worrying detail: it includes a login backdoor, so, in Wordfence's words, \"changing passwords and requiring second factor authentication will not prevent attackers from logging in.\" Wordfence thinks the most likely way in was a **compromised admin account**. Folder names it found include `framework-triappment`, `platformist-quadendpointer`, `laravel-janet` and `smartrestal-serverful`. Another sign: every file in a plugin's folder has exactly the same modification time.",
      },
      { type: "h2", id: "check-your-site", text: "How to check your site, step by step" },
      {
        type: "ol",
        items: [
          "**Take a backup before you change anything**, even if the site might be infected. It preserves evidence and gives you a way back if a cleanup step goes wrong.",
          "**List your plugins and versions.** Compare them with the tables above. If you use Popup Maker, update it from your hosting panel rather than the dashboard.",
          "**Open File Manager in cPanel** and look in `wp-content/plugins/`, `wp-content/mu-plugins/` and `wp-content/uploads/` for the names listed in this article. The File Manager shows folders that WordPress itself hides.",
          "**Check administrator accounts in the database.** In cPanel, open **phpMyAdmin**, select your WordPress database and open the `wp_users` table (the prefix may differ). Sort by `user_registered`. Any account you do not recognise, especially one older than your own, needs investigating. Wordfence specifically warns that the hidden accounts do not show on the Users screen.",
          "**Scan the site** with a malware scanner. See our comparison of [website malware scanning tools](/blog/malware-scanning-tools).",
        ],
      },
      { type: "h2", id: "if-infected", text: "If you find something" },
      {
        type: "p",
        text: "Wordfence's warning is the key point: updating the plugin \"does not remove an account or file already installed.\" If you found any of the signs above:",
      },
      {
        type: "ol",
        items: [
          "**Restore a clean backup if you have one.** For Kubio and the other ExtendThemes plugins, the vendor recommends a backup from **before December 5, 2026, 20:00 UTC**. Then update the plugin immediately.",
          "**Without a clean backup**, remove the rogue administrator accounts, the fake plugin folders and the mu-plugin files listed above.",
          "**Then, either way**, follow Wordfence's advice: \"rotate all administrator passwords, invalidate active sessions, and regenerate the security keys and salts.\" New security keys log everyone out, including the attackers.",
          "**Check for anything else.** Attackers who had admin access could have done more than this article lists. Our [hacked website recovery guide](/blog/website-hacked-recovery) covers a full cleanup.",
        ],
      },
      { type: "h2", id: "lessons", text: "What this means for every WordPress site" },
      {
        type: "ul",
        items: [
          "**Fewer plugins, fewer doors.** Every plugin is code from someone else that runs with your site's permissions. Remove any you do not actively use.",
          "**Fewer administrators.** Give people the lowest role that lets them do their job. An editor account cannot install plugins. See [who has access to your website](/blog/who-has-access-to-your-website).",
          "**Backups you can restore from a specific date.** The ExtendThemes advice only works if you have a backup from before December 5. Daily backups kept for several weeks are what make \"restore from before the attack\" possible.",
          "**Look at your users list occasionally**, and at the database itself once in a while. Hidden admins are designed to survive a quick glance at the dashboard.",
          "**Keep updating.** This was not a reason to stop updating plugins: both feed attacks were fixed by updates. Our guide to [updating WordPress plugins safely](/blog/update-wordpress-plugins-safely) covers how to do it without breaking things.",
        ],
      },
      { type: "h2", id: "serverlys", text: "How Serverlys can help" },
      {
        type: "p",
        text: "Every Serverlys [WordPress hosting](/wordpress-hosting) plan includes free daily backups and cPanel access to File Manager and phpMyAdmin, which is everything the checks above need. If you would rather have someone else watch for this, our [site management plans](/site-management) include security monitoring, malware scans and updates, and the higher tiers include malware removal. If you think your site has been hit, [contact support](/support) and we will help you work out what to do.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Was the Kubio plugin hacked on WordPress.org?" },
      {
        type: "p",
        text: "No. According to Wordfence, the plugin code on WordPress.org was not changed. Attackers poisoned the remote feed that the plugin uses to show dashboard notices, and the malicious notice ran when an administrator opened wp-admin between December 5 and December 7, 2026.",
      },
      { type: "h3", text: "Which Popup Maker version is safe?" },
      {
        type: "p",
        text: "Wordfence lists Popup Maker versions 1.17.1 to 1.24.0 as affected and 1.25.0 as fixed. It recommends updating from your hosting panel or WP-CLI without opening wp-admin, then deleting the pum_plugin_notices transient.",
      },
      { type: "h3", text: "Does updating the plugin remove the malware?" },
      {
        type: "p",
        text: "No. Updating stops new infections, but Wordfence warns it does not remove an administrator account or file already installed. You still need to check for and remove rogue admins and fake plugins, then change passwords and regenerate your security keys.",
      },
      { type: "h3", text: "Why can't I see the hidden admin account on the Users screen?" },
      {
        type: "p",
        text: "The malware hides it from WordPress's Users screen using a must-use plugin. Check the users table directly in phpMyAdmin from your hosting control panel, and look for accounts you do not recognise, especially any with a registration date older than your own.",
      },
      { type: "h3", text: "Will changing my password lock attackers out?" },
      {
        type: "p",
        text: "Not on its own. The fake plugin Wordfence described has a login backdoor that survives password changes and two-factor authentication. Remove the malicious files and accounts first, then change all admin passwords, end active sessions and regenerate the security keys and salts.",
      },
      { type: "h3", text: "How many sites were infected?" },
      {
        type: "p",
        text: "No source has published a count of infected sites. The large numbers in the news, such as 80,000 for Kubio or 600,000 for Popup Maker, are active installations of the plugins, not confirmed infections.",
      },
    ],
  },
];
