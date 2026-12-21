/**
 * One article published 2026-12-20 (WordPress), written to catch a live news
 * spike.
 *
 *   · check-wordpress-for-fake-plugin-backdoor
 *                         "check wordpress for backdoor", "hidden plugin
 *                         wordpress", "fake wordpress plugin", "wordpress
 *                         plugin not showing in plugins list", "unknown admin
 *                         user wordpress", "mu-plugins malware", "how to tell
 *                         if wordpress is hacked" (estimated targets, volumes
 *                         not verified). The question is the first H2 and is
 *                         answered in its first two sentences. Covers: the
 *                         Wordfence fake-plugin report in one section, the
 *                         weekly vulnerability count, then an eight-step
 *                         owner-level audit (file list vs Plugins screen,
 *                         admins in the database, mu-plugins, recently
 *                         modified / identical-timestamp files, wp-config and
 *                         .htaccess, scheduled tasks, REST namespaces,
 *                         checksums), cleanup in the right order, lock-down.
 *
 * Linked, not repeated:
 *   - wordpress-plugin-supply-chain-attacks-december-2026 (Kubio / ExtendThemes
 *     and Popup Maker affected versions, their IoCs, and the full folder-name
 *     list of the fake plugin; this post only names two examples and links),
 *   - website-hacked-recovery (full cleanup), who-has-access-to-your-website,
 *     two-factor-authentication, malware-scanning-tools,
 *     wordpress-security-guide, password-manager-for-small-business,
 *     update-wordpress-plugins-safely, website-backup-strategy,
 *   - tutorials: log-in-to-cpanel, restore-a-backup, harden-wordpress-login.
 *
 * External facts (checked 2026-12-20; Wordfence text read from its RSS feed
 * wordfence.com/feed/ because the site bot-challenges page fetches):
 *   - wordfence.com/blog/2026/11/machine-generated-fake-plugin-turns-wordpress-sites-into-javascript-delivery-points/
 *     (published Nov 24 2026): fake plugin with machine-generated names, found
 *     in incident response in January and September 2026; hides from the
 *     Plugins screen via the all_plugins filter; serves attacker JavaScript
 *     to logged-out visitors only; login backdoor via two URL parameters, so
 *     "changing passwords and requiring second factor authentication will not
 *     prevent attackers from logging in" while it is present; timestomping
 *     (all files get the oldest plugin's mtime, "down to the second"), which
 *     only fires when an administrator activates it, making "an admin account
 *     compromise the most likely intrusion vector"; REST namespace of the
 *     form <generated-name>-<6 chars>/v1 visible at /wp-json/; log pattern
 *     GET page + POST admin-ajax.php + POST wp-json route from the same IP;
 *     folder names incl. framework-triappment, platformist-quadendpointer,
 *     laravel-janet; free-version signatures Nov 15 2026.
 *   - wordfence.com/blog/2026/12/wordfence-intelligence-weekly-wordpress-vulnerability-report-november-30-2026-to-december-6-2026/
 *     (published Dec 10 2026): 595 vulnerabilities in 381 plugins and 15
 *     themes; 559 patched, 36 unpatched; severity 2 low / 386 medium / 191
 *     high / 16 critical.
 *   - Must-use plugins: auto-enabled, not in the normal Plugins list (separate
 *     Must-Use section), cannot be disabled from wp-admin, remove the file
 *     from wp-content/mu-plugins; "a compromised mu-plugin can be harder to
 *     notice": developer.wordpress.org/advanced-administration/plugins/mu-plugins/
 *   - Changing keys/salts invalidates all existing cookies: wp-config-sample.php
 *     comment (github.com/WordPress/WordPress); generator
 *     api.wordpress.org/secret-key/1.1/salt/; wp config shuffle-salts:
 *     developer.wordpress.org/cli/commands/config/shuffle-salts/
 *   - wp plugin verify-checksums --all; wp core verify-checksums; wp cron
 *     event list; wp user session destroy --all: developer.wordpress.org/cli/
 *     commands/... (checksum command reads plugins unfiltered and also scans
 *     plugin directories: wp-cli/checksum-command source).
 *   - DISALLOW_FILE_EDIT: developer.wordpress.org/advanced-administration/security/hardening/
 *   - Application Passwords arrived in WordPress 5.6:
 *     make.wordpress.org/core/2020/11/05/application-passwords-integration-guide/
 *   - WP Crontrol on WordPress.org: wordpress.org/plugins/wp-crontrol/
 * Deliberately NOT stated: number of infected sites (no source gives one),
 * how the attackers got the admin passwords (Wordfence does not say), whether
 * `wp plugin list` shows the hidden plugin (not verified, so the article uses
 * the file listing and verify-checksums instead).
 *
 * Serverlys facts and where they come from:
 *   - cPanel, daily backups, Auto SSL, WP install: src/data/pricing.ts (INCLUDES).
 *   - Malware scanning, a firewall and free SSL on every WordPress plan; daily
 *     backups with self-service restore of the whole site or one file:
 *     src/app/(en)/wordpress-hosting/_components/sections.tsx.
 *   - Site management: security scans, malware scans; Premium adds malware
 *     removal: src/app/(en)/site-management/_content.tsx.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor named, no invented stats.
 */
import type { Article } from "./types";

export const batch20261220Wordpress: readonly Article[] = [
  {
    slug: "check-wordpress-for-fake-plugin-backdoor",
    title: "How to check your WordPress site for a hidden fake plugin or backdoor",
    seoTitle: "Check WordPress for a hidden fake plugin or backdoor",
    description:
      "Wordfence found a fake WordPress plugin that hides itself and keeps a login backdoor. An 8-step check any site owner can do, then cleanup and lock-down.",
    category: "WordPress",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "On November 24, 2026, the security company Wordfence [published an analysis of a fake WordPress plugin](https://www.wordfence.com/blog/2026/11/machine-generated-fake-plugin-turns-wordpress-sites-into-javascript-delivery-points/) that removes itself from the Plugins screen, shows nothing unusual to logged-in users, and carries a secret login that keeps working after you change your passwords. Wordfence's conclusion about how it got onto sites is the part every owner should notice: the evidence points to **a compromised administrator account**, not a clever exploit.",
      },
      {
        type: "p",
        text: "Two weeks later, Wordfence's weekly report for November 30 to December 6 counted [595 new vulnerabilities in 381 plugins and 15 themes](https://www.wordfence.com/blog/2026/12/wordfence-intelligence-weekly-wordpress-vulnerability-report-november-30-2026-to-december-6-2026/) in a single week. We already covered [December's plugin supply-chain attacks](/blog/wordpress-plugin-supply-chain-attacks-december-2026) and the exact versions involved. This guide is the general version: a step-by-step check you can run on any WordPress site, whatever got in, followed by the cleanup order and the settings that stop it happening again.",
      },
      {
        type: "h2",
        id: "how-to-tell",
        text: "How do you know if your WordPress site has a hidden fake plugin?",
      },
      {
        type: "p",
        text: "Compare what WordPress tells you with what is actually on the server. A fake plugin can hide from the Plugins screen and a rogue admin can hide from the Users screen, but neither can hide from a plain file listing in your hosting panel or from the database itself.",
      },
      {
        type: "p",
        text: "So the whole check comes down to one habit: do not trust the dashboard alone. Open **File Manager** and **phpMyAdmin** in your hosting control panel, and compare. You do not need to be a developer for any of the steps below. If your host gives you SSH access, there are optional one-line commands that speed things up.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Take a backup first. Then compare the folders in `wp-content/plugins` with the Plugins screen, list administrators straight from the database, open `wp-content/mu-plugins`, look for recently changed files and for plugin folders where every file has the exact same timestamp, check `wp-config.php` and `.htaccess`, review scheduled tasks, and look at `/wp-json/` for unfamiliar names. If you find something, **remove the malicious plugin before you change passwords**, because a backdoor survives a password change. Then reset passwords, regenerate the salts, turn on 2FA and cut the admin list down.",
      },
      { type: "h2", id: "what-wordfence-found", text: "What Wordfence found, in plain English" },
      {
        type: "p",
        text: "Wordfence recovered the plugin during two malware cleanups, in January and September 2026. Almost every name in it, from the folder to the functions inside, was produced by a name generator, which is why the folders look like nonsense words such as `framework-triappment` or `platformist-quadendpointer`. The full list of observed folder names is in [our earlier article](/blog/wordpress-plugin-supply-chain-attacks-december-2026#fake-plugin); the point here is the tricks it used, because the next fake plugin will have different names but probably the same tricks.",
      },
      {
        type: "ul",
        items: [
          "**It hides from the Plugins screen.** WordPress runs a filter just before it draws the plugin list, and the fake plugin uses it to remove itself from that list.",
          "**It ignores you.** The malicious JavaScript runs only for visitors who are **not logged in**. When you look at your own site while logged in, everything looks normal.",
          "**It keeps a back door.** A hidden function lets anyone who knows two secret URL parameters log in as any user. In Wordfence's words, while the plugin is present, \"changing passwords and requiring second factor authentication will not prevent attackers from logging in.\"",
          "**It fakes its age.** It copies the date of your oldest plugin onto its own files, so sorting by date does not reveal it. Wordfence calls the giveaway: every file ends up with the same modification time, \"down to the second\", which real plugins never have.",
          "**It shows up in the REST index** at `/wp-json/`. It registers a REST route with a generated name followed by six random characters, and WordPress lists every route publicly.",
        ],
      },
      {
        type: "p",
        text: "That timestamp trick only runs when an administrator activates the plugin from inside WordPress. That is why Wordfence says this \"makes an admin account compromise the most likely intrusion vector.\" In other words, someone logged in as an admin and installed it. Wordfence does not say how the passwords were obtained, but reused passwords, phishing and old accounts that nobody removed are the usual ways an admin login leaks.",
      },
      { type: "h2", id: "why-now", text: "Why it is worth checking now" },
      {
        type: "p",
        text: "The weekly numbers explain why. In Wordfence's report for November 30 to December 6, 2026, most of the 595 vulnerabilities already had a fix, but not all of them:",
      },
      {
        type: "table",
        head: ["Week of Nov 30 – Dec 6, 2026", "Count"],
        rows: [
          ["New vulnerabilities disclosed", "595"],
          ["Plugins / themes affected", "381 plugins, 15 themes"],
          ["Patched at the time of the report", "559"],
          ["Unpatched at the time of the report", "36"],
          ["Rated high severity", "191"],
          ["Rated critical severity", "16"],
        ],
      },
      {
        type: "p",
        text: "Source: [Wordfence Intelligence weekly report](https://www.wordfence.com/blog/2026/12/wordfence-intelligence-weekly-wordpress-vulnerability-report-november-30-2026-to-december-6-2026/), published December 10, 2026. Any one of those holes, a leaked admin password, or a poisoned plugin update can end the same way: an extra plugin and an extra admin you did not add. The check below finds the result, whatever the cause.",
      },
      { type: "h2", id: "before-you-start", text: "Before you start: back up and gather your tools" },
      {
        type: "ol",
        items: [
          "**Take a full backup now**, files and database, even if you suspect the site is infected. It preserves evidence and gives you a way back if a cleanup step breaks something. Keep older backups too: you may need one from before the infection. See our [website backup strategy](/blog/website-backup-strategy).",
          "**Log in to your hosting control panel** (our [cPanel login tutorial](/tutorials/log-in-to-cpanel) shows where). You will use **File Manager** to see files and **phpMyAdmin** to see the database.",
          "**Write down what you expect to find**: the plugins you installed on purpose, and the people who should have an administrator account. Everything else is a question to answer.",
        ],
      },
      { type: "h2", id: "step-1-plugins", text: "Step 1: Compare the plugin folders with the Plugins screen" },
      {
        type: "p",
        text: "Open **Plugins** in wp-admin and count the installed plugins. Then, in File Manager, open `wp-content/plugins/`. Every folder there should match a plugin on the screen. A folder that has no matching entry on the Plugins screen is the single strongest sign of a hidden plugin.",
      },
      {
        type: "ul",
        items: [
          "Folder names made of invented compound words, or random letters and numbers, deserve a closer look.",
          "A folder with `-1` on the end next to one with the same name means the same plugin was installed twice. Wordfence saw exactly that in one victim's error log.",
          "A plugin whose author, description or website you cannot find anywhere is suspicious, especially one with a generic, helpful-sounding name like a cache or session handler.",
        ],
      },
      {
        type: "p",
        text: "With SSH, `wp plugin verify-checksums --all` compares every plugin against the official copy on WordPress.org. According to the [WP-CLI source](https://github.com/wp-cli/checksum-command), it reads the plugin list without WordPress's display filter and also scans the plugin directories, so a plugin hidden from the screen is still checked. Anything that is not on WordPress.org, including paid plugins you bought legitimately, shows a warning that its checksums could not be retrieved; your job is to make sure each of those is one you recognise.",
      },
      { type: "h2", id: "step-2-admins", text: "Step 2: List every administrator from the database" },
      {
        type: "p",
        text: "First open **Users** in wp-admin and filter by **Administrator**. Then check the database too, because malware can hide users from that screen. In phpMyAdmin, select your WordPress database, open the **SQL** tab and run this (change `wp_` if your tables use a different prefix):",
      },
      {
        type: "code",
        lang: "sql",
        code: "SELECT u.ID, u.user_login, u.user_email, u.user_registered\nFROM wp_users u\nJOIN wp_usermeta m ON m.user_id = u.ID\nWHERE m.meta_key = 'wp_capabilities'\n  AND m.meta_value LIKE '%administrator%'\nORDER BY u.user_registered;",
      },
      {
        type: "p",
        text: "Compare the result with the Users screen and with your list. Warning signs: an admin you do not recognise, one that appears here but not on the Users screen, an email address at a domain you have never heard of, or a registration date older than your own account. With SSH, `wp user list --role=administrator` gives a quick second view.",
      },
      {
        type: "p",
        text: "While you are on each real admin's profile, scroll to **Application Passwords**. These have existed since [WordPress 5.6](https://make.wordpress.org/core/2020/11/05/application-passwords-integration-guide/) and let apps log in without your normal password. Revoke any you did not create.",
      },
      { type: "h2", id: "step-3-mu-plugins", text: "Step 3: Open the mu-plugins folder" },
      {
        type: "p",
        text: "Look for `wp-content/mu-plugins/`. Many sites do not have this folder at all. WordPress's own documentation explains that [must-use plugins](https://developer.wordpress.org/advanced-administration/plugins/mu-plugins/) run automatically, do not appear in the normal Plugins list and cannot be turned off from wp-admin, and that \"a compromised mu-plugin can be harder to notice than a normal plugin.\" That makes it a favourite hiding place.",
      },
      {
        type: "p",
        text: "Hosts and some security or caching plugins legitimately add files here, so a file is not proof of anything. For each one, ask: do I know what added this? Open it in File Manager. A short file with a clear comment from your host is normal. A file full of long scrambled strings, `base64_decode`, `eval` or `gzinflate`, or one named to look like a WordPress core file, is not.",
      },
      { type: "h2", id: "step-4-files", text: "Step 4: Look for recently changed and oddly dated files" },
      {
        type: "p",
        text: "In File Manager, sort `wp-content/plugins`, `wp-content/themes` and the site's main folder by **Last Modified**. Changes that line up with plugin updates you made are normal. Changes on a day when nobody touched the site are not. Because this fake plugin backdates itself, also open any plugin folder you are unsure of and look at the file times: if **every single file has the identical time to the second**, treat it as a red flag.",
      },
      {
        type: "p",
        text: "Then check `wp-content/uploads/`. It should hold images and documents. A `.php` file in uploads is almost never legitimate. With SSH, these two commands do the searching for you from the site's main folder:",
      },
      {
        type: "code",
        lang: "bash",
        code: "# PHP files changed in the last 14 days\nfind . -name \"*.php\" -mtime -14 -print\n\n# PHP files inside uploads (there should be none)\nfind wp-content/uploads -name \"*.php\" -print",
      },
      {
        type: "p",
        text: "`wp core verify-checksums` does the same job for WordPress's own files: it compares them with the official checksums from WordPress.org and lists anything that was changed or added.",
      },
      { type: "h2", id: "step-5-config", text: "Step 5: Check wp-config.php and .htaccess" },
      {
        type: "p",
        text: "Both files sit in the site's main folder and both are attractive to attackers, because code placed there runs on every page. Open each in File Manager (enable **Show Hidden Files** in File Manager's settings to see `.htaccess`) and read it top to bottom.",
      },
      {
        type: "ul",
        items: [
          "**wp-config.php** should contain database settings, the keys and salts, and a handful of `define` lines. Be suspicious of `include` or `require` lines pointing at odd files, long encoded strings, or code above the opening comment.",
          "**.htaccess** on a normal WordPress site holds the `# BEGIN WordPress` block plus rules from your caching or security plugin. Watch for redirects to unknown domains, especially ones that only apply to visitors coming from search engines or mobile phones, and for `auto_prepend_file` lines you did not add.",
          "Check for extra `.htaccess` files inside `wp-content/uploads/` or plugin folders that you did not expect.",
        ],
      },
      { type: "h2", id: "step-6-cron", text: "Step 6: Review scheduled tasks" },
      {
        type: "p",
        text: "Malware often schedules itself to come back after you delete it. WordPress keeps its own task list (WP-Cron), separate from your hosting panel's cron jobs, so check both.",
      },
      {
        type: "ul",
        items: [
          "**WordPress tasks:** with SSH, run `wp cron event list`. Without it, the free [WP Crontrol](https://wordpress.org/plugins/wp-crontrol/) plugin from WordPress.org shows the same list under **Tools**. Each task has a hook name; most belong to WordPress core (`wp_version_check`, `wp_update_plugins`) or to plugins you recognise. Search for any hook name you cannot place.",
          "**Hosting cron jobs:** in cPanel, open **Cron Jobs** and make sure every command there is one you or your developer set up. A command that downloads something with `curl` or `wget` and runs it is a classic reinfection method.",
        ],
      },
      { type: "h2", id: "step-7-rest", text: "Step 7: Look at your site's /wp-json/ page" },
      {
        type: "p",
        text: "This is a check you can do from any browser, logged in or not. Visit `https://yoursite.com/wp-json/` and look at the **namespaces** list near the top. You will see entries such as `wp/v2` and others belonging to your plugins. Wordfence notes that the fake plugin registers a namespace made of a generated name, a dash, six random characters and `/v1`, and that \"WordPress publishes every registered namespace at the REST index, so this is visible to anyone.\" A namespace you cannot connect to any plugin you installed is worth investigating.",
      },
      { type: "h2", id: "step-8-scan", text: "Step 8: Run a malware scan as a second opinion" },
      {
        type: "p",
        text: "A scanner will not catch everything, and this plugin was built to look like a normal one. But scanners do catch known samples: Wordfence says signatures for this plugin reached users of its free plugin on November 15, 2026. Run one as a second opinion, not as your only check. Our comparison of [malware scanning tools](/blog/malware-scanning-tools) covers the options.",
      },
      { type: "h2", id: "checklist-table", text: "The whole check on one page" },
      {
        type: "table",
        head: ["Check", "Where", "What is suspicious"],
        rows: [
          ["Plugin folders", "File Manager: wp-content/plugins", "A folder with no matching entry on the Plugins screen"],
          ["Administrators", "phpMyAdmin SQL query", "An admin you don't know, or one missing from the Users screen"],
          ["Application Passwords", "Users > Profile", "Any you did not create"],
          ["Must-use plugins", "File Manager: wp-content/mu-plugins", "Files nobody can explain, scrambled code"],
          ["File dates", "File Manager, sort by Last Modified", "Changes on quiet days; every file with the identical timestamp"],
          ["Uploads", "File Manager: wp-content/uploads", "Any .php file"],
          ["wp-config.php / .htaccess", "File Manager, site root", "Unknown includes, encoded strings, odd redirects"],
          ["Scheduled tasks", "WP Crontrol or wp cron event list; cPanel Cron Jobs", "Hooks or commands you cannot place"],
          ["REST namespaces", "yoursite.com/wp-json/", "A generated-looking name ending in six random characters"],
        ],
      },
      { type: "h2", id: "cleanup", text: "If you find something: clean up in the right order" },
      {
        type: "p",
        text: "Order matters here. Because the backdoor Wordfence described lets the attacker log in without a password, changing passwords first achieves nothing; they just log back in and watch you. Remove their way in, then lock the doors.",
      },
      {
        type: "ol",
        items: [
          "**Restore a clean backup if you have one** from before the infection, then update everything immediately. If you are not sure when it started, the oldest suspicious file date is a starting point. Our tutorial on [restoring a backup](/tutorials/restore-a-backup) walks through it.",
          "**Without a clean backup, delete the malicious plugin folder and any malicious mu-plugin files** in File Manager. Do not just deactivate them: a hidden plugin cannot be reliably deactivated from a screen it does not appear on.",
          "**Delete rogue administrator accounts.** In wp-admin, attribute their content to a real user when WordPress asks. If an account only exists in the database, ask your host or developer to remove it there.",
          "**Remove anything else you found:** PHP files in uploads, injected lines in wp-config.php or .htaccess, unknown scheduled tasks and cron jobs.",
          "**Regenerate the security keys and salts.** WordPress's own config file says you can change them \"at any point in time to invalidate all existing cookies\", which logs out everyone, attacker included. Paste fresh values from the [WordPress.org key generator](https://api.wordpress.org/secret-key/1.1/salt/) into wp-config.php, or run `wp config shuffle-salts`.",
          "**Now change every administrator password**, plus your hosting, FTP and database passwords, and revoke Application Passwords. With SSH, `wp user session destroy <user> --all` ends any session that survived.",
          "**Reinstall plugins and themes from clean copies** if any official files failed the checksum check, and update WordPress core.",
        ],
      },
      {
        type: "p",
        text: "If the site was sending visitors somewhere, or Google is showing a warning, there is more to do. Our [hacked website recovery guide](/blog/website-hacked-recovery) covers the full process, including search engine warnings.",
      },
      { type: "h2", id: "lock-down", text: "Lock it down so it doesn't happen again" },
      {
        type: "p",
        text: "If the most likely way in was an administrator login, the fixes are mostly about who can log in and how.",
      },
      {
        type: "ul",
        items: [
          "**Turn on two-factor authentication for every admin.** It does not defeat a backdoor that is already installed, but it is one of the best ways to stop a stolen password from becoming an admin login in the first place. See our [two-factor authentication guide](/blog/two-factor-authentication) and the [login hardening tutorial](/tutorials/harden-wordpress-login).",
          "**Cut the admin list down.** Old developers, agencies and former staff should not keep administrator access. Give people the lowest role that does the job: an Editor cannot install plugins. Our guide to [who has access to your website](/blog/who-has-access-to-your-website) has an audit checklist.",
          "**Use unique passwords from a password manager**, so a password leaked from another service cannot open your site. See [password managers for small business](/blog/password-manager-for-small-business).",
          "**Turn off the built-in file editor.** WordPress's [hardening guide](https://developer.wordpress.org/advanced-administration/security/hardening/) calls the dashboard's code editor \"often the first tool an attacker will use if able to login\". Adding `define( 'DISALLOW_FILE_EDIT', true );` to wp-config.php removes it.",
          "**Delete plugins and themes you don't use**, and keep the rest updated. Every plugin is code from someone else running with your site's permissions. Our guide to [updating plugins safely](/blog/update-wordpress-plugins-safely) covers doing it without breaking things.",
          "**Repeat this check every few months.** Once you know where to look it goes quickly, and it is the only reliable way to spot something that was designed to survive a quick look at the dashboard. Our [WordPress security guide](/blog/wordpress-security-guide) puts it alongside the rest of a routine.",
        ],
      },
      { type: "h2", id: "serverlys", text: "How Serverlys can help" },
      {
        type: "p",
        text: "Every Serverlys [WordPress hosting](/wordpress-hosting) plan includes cPanel, so File Manager and phpMyAdmin are there for every step above, plus malware scanning, a firewall and daily backups you can restore yourself, for the whole site or a single file. If you would rather not run these checks yourself, our [site management plans](/site-management) include regular security and malware scans, and the Premium tier adds malware removal. Found something you are not sure about? [Contact support](/support) by email or chat and we will help you work out what it is.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can a WordPress plugin hide from the Plugins page?" },
      {
        type: "p",
        text: "Yes. WordPress runs a filter just before it shows the plugin list, and malicious code can use it to remove itself. The fake plugin Wordfence analyzed in November 2026 does exactly this. A file listing of wp-content/plugins in your hosting panel still shows it.",
      },
      { type: "h3", text: "Will changing my WordPress password remove a backdoor?" },
      {
        type: "p",
        text: "No. Wordfence found that while the fake plugin is present, changing passwords and turning on two-factor authentication will not stop attackers from logging in. Delete the malicious files first, then regenerate the salts and change the passwords.",
      },
      { type: "h3", text: "How did the fake plugin get onto sites?" },
      {
        type: "p",
        text: "Wordfence says the evidence points to a compromised administrator account: the plugin's date-faking code only runs when an administrator activates it from inside WordPress, and it found no sign of any other way in. It did not say how the admin passwords were obtained.",
      },
      { type: "h3", text: "Will a security plugin catch this?" },
      {
        type: "p",
        text: "Sometimes. Wordfence released detection signatures for this plugin to its paying customers on October 16, 2026 and to free users on November 15, 2026. Scanners are a useful second opinion, but the manual checks in this guide catch hidden plugins and admins that no scanner has a signature for yet.",
      },
    ],
  },
];
