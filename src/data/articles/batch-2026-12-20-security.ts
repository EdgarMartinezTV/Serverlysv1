/**
 * One article published 2026-12-20 (Security).
 *
 *   · php2shell-php-vulnerability
 *                         "php2shell", "php2shell vulnerability", "php
 *                         security flaw", "CVE-2026-109618", "CVE-2026-109619",
 *                         "php remote code execution 2026", "is my php
 *                         version vulnerable", "php 8.3.36", "how to check
 *                         php version patched" (estimated targets, volumes
 *                         not verified). Small-business angle: what the two
 *                         flaws are in plain English, who is affected, the
 *                         fixed version per branch, how to read your exact
 *                         patch number, what you control vs what your host
 *                         controls, safe update steps, and the PHP 8.2 end of
 *                         life on 2026-12-31. The question is the first H2 and
 *                         is answered in its first two sentences.
 *
 * Linked, not repeated:
 *   - php-8-2-end-of-life-update-php-version (switching versions in cPanel
 *     with MultiPHP Manager / Select PHP Version, Site Health, the
 *     version.php test file, what to test after a switch),
 *   - website-security-checklist, web-application-firewall,
 *     website-hacked-recovery, website-backup-strategy, wordpress-staging-site,
 *     update-wordpress-plugins-safely, malware-scanning-tools,
 *     wordpress-plugin-supply-chain-attacks-december-2026,
 *   - tutorials log-in-to-cpanel, restore-a-backup.
 *
 * External facts (checked 2026-12-20):
 *   - php.net news archive: 2026-10-20 advance notice of a critical release
 *     (two vulnerabilities, both CVSS v4.0 9.2); 2026-10-21 releases 8.5.12,
 *     8.4.27, 8.3.36, 8.2.35 "fixing two critical vulnerabilities
 *     (CVE-2026-109618, CVE-2026-109619) that can allow unauthenticated remote
 *     code execution"; 8.6.0 RC4 the same day contained the fixes; 8.6.0 GA
 *     2026-11-19; security releases 2026-11-19 (8.2.36, 8.3.37, 8.4.28,
 *     8.5.13) and 2026-12-17 (8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1); the
 *     8.2.35 announcement: "PHP 8.2 reaches end of life on 31 December 2026".
 *     www.php.net/archive/2026.php
 *   - php.net security advisory 2026-10-21: who is at risk = "all PHP
 *     installations serving web requests, including PHP-FPM, Apache with
 *     mod_php, php-cgi, FrankenPHP and LiteSpeed", risk highest for mod_php
 *     with a demonstrated exploit before any application code runs; Linux
 *     distributions and LTS vendors received patches in advance; 8.1 and
 *     older get no updates from the PHP project, minimal source backports
 *     for 7.4 / 8.0 / 8.1 published; partial mitigations (memory_limit=-1,
 *     low post_max_size, session.upload_progress.enabled=0,
 *     fatal_error_backtraces=0 on 8.5) "do not make an installation safe".
 *     www.php.net/news/2026-10-21-5/security-advisory-critical-remote-code-execution-vulnerabilities-update-now
 *   - GHSA-w8hw-w9fx-j79w (CVE-2026-109618, "RCE via OOM corruption"):
 *     affected < 8.2.35 / 8.3.36 / 8.4.27 / 8.5.12; triggered through
 *     multipart (upload-style) request parsing running PHP out of memory;
 *     RCE "as the web worker account"; full RCE demonstrated on mod_php,
 *     FPM susceptible by source analysis. CVSS:4.0 AV:N/AC:H/AT:P/PR:N/UI:N.
 *     github.com/php/php-src/security/advisories/GHSA-w8hw-w9fx-j79w
 *   - GHSA-6wmf-4rv5-p3rp (CVE-2026-109619, "RCE via stale global state"):
 *     same versions; leftover state from one request used by a later request
 *     on the same worker; session upload progress is on by default and was a
 *     validated trigger on mod_php and FPM.
 *     github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp
 *   - CVE records: CNA = php, published 2026-10-21, affected ranges as above.
 *     cveawg.mitre.org/api/cve/CVE-2026-109618 ; NVD CVE-2026-109619.
 *   - CISA KEV feed (catalog dated 2026-12-18): both CVEs added 2026-10-26,
 *     "PHP Memory Corruption Vulnerability" / "PHP Stale Internal
 *     Request-State Vulnerability". www.cisa.gov/known-exploited-vulnerabilities-catalog
 *   - CISA alert 2026-10-21 (rev. 2026-10-26) calls the pair "php2shell";
 *     actions: inventory PHP incl. bundled, patch internet-facing first,
 *     take offline if unpatchable or on 8.1 and older, WAF as a temporary
 *     measure, watch for PHP workers launching shells.
 *     www.cisa.gov/news-events/alerts/2026/10/21/critical-vulnerabilities-php-require-immediate-patching
 *   - Support dates per branch: www.php.net/supported-versions.php
 *   NOT used: the U.S. Chamber small-business guide (uschamber.com returned
 *   403 to every fetch, so nothing from it could be checked); press claims
 *   about who found the bugs or pre-disclosure attacks (sources disagree).
 *
 * Serverlys facts and where they come from:
 *   - Default PHP CLI on the Serverlys shared cPanel server reported
 *     "PHP 8.3.38 (cli) (built: Dec 16 2026)" on 2026-12-20 (checked over SSH
 *     by the Serverlys team); selectable CloudLinux builds /opt/alt/php82|83|84
 *     reported 8.2.37 / 8.3.38 / 8.4.29; alt-php80 8.0.30, alt-php81 8.1.34
 *     still selectable (checked same day). 8.3.38 >= 8.3.36, so the
 *     article says the server default includes the fix, and tells readers on
 *     another selected version to check their own number.
 *   - Customers choose their PHP version in cPanel (MultiPHP Manager and
 *     Select PHP Version both present): batch-2026-11-25b.ts.
 *   - WordPress hosting: firewall in front of PHP, scheduled malware scanning,
 *     automatic security patching: src/data/faqs.ts (scoped /wordpress-hosting).
 *   - FREE Daily Backups on every plan: src/data/pricing.ts (INCLUDES).
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor named, no invented stats.
 */
import type { Article } from "./types";

export const batch20261220Security: readonly Article[] = [
  {
    slug: "php2shell-php-vulnerability",
    title: "PHP2Shell: what the critical PHP flaws mean for your website, and how to check you are patched",
    seoTitle: "PHP2Shell PHP flaws: is your website affected?",
    description:
      "PHP2Shell (CVE-2026-109618 and CVE-2026-109619) lets a crafted request run code on unpatched PHP. Which versions are fixed and how to check yours.",
    category: "Security",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "If you run a website, you have probably seen the name **PHP2Shell** in a security newsletter, a hosting email or a small-business guide this month. It is the nickname for two serious bugs in PHP, the programming language that runs WordPress, WooCommerce, most online stores and a huge share of small-business websites. On a server that has not been updated, a specially crafted web request can make PHP run an attacker's code. No password needed.",
      },
      {
        type: "p",
        text: "The bugs were fixed on **October 21, 2026**, and the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added both to its list of vulnerabilities attacked in the real world five days later. December brought two reasons to look again: the PHP team shipped another round of security releases on **December 17**, and **PHP 8.2 stops getting security fixes on December 31**. This guide explains the problem in plain English, how to check whether your site is safe, and who has to do what.",
      },
      { type: "h2", id: "what-is-php2shell", text: "What is PHP2Shell, and is my website affected?" },
      {
        type: "p",
        text: "PHP2Shell is a pair of critical flaws, CVE-2026-109618 and CVE-2026-109619, that let an attacker with no login run code on a server whose PHP is older than 8.2.35, 8.3.36, 8.4.27 or 8.5.12. If your site runs PHP and your PHP version number is at or above the fixed release for its branch, you are protected from these two bugs. If it is below, or on PHP 8.1 or older, you need to act.",
      },
      {
        type: "p",
        text: "The PHP project's own [security advisory](https://www.php.net/news/2026-10-21-5/security-advisory-critical-remote-code-execution-vulnerabilities-update-now) says the risk covers \"all PHP installations serving web requests\", whichever way the web server talks to PHP: PHP-FPM, Apache with mod_php, php-cgi, FrankenPHP and LiteSpeed. It rates the risk highest on Apache with mod_php, where a working attack was demonstrated that fires \"before any application code runs\". In other words, it does not matter how carefully your WordPress plugins are written. The weakness is in PHP itself, underneath your site.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Check your exact PHP version (for example 8.3.38, not just 8.3). It must be at least **8.2.35, 8.3.36, 8.4.27 or 8.5.12**, and ideally the latest December 17 release. Any PHP 8.6 release is fine. If you are on 8.2, plan a move to 8.3 or newer before December 31. If you are on 8.1 or older, move now. On shared hosting, your host installs the patched builds and you choose the version: if your number is too old, ask your host today.",
      },
      { type: "h2", id: "plain-english", text: "What the two bugs do, in plain English" },
      {
        type: "p",
        text: "Every time someone visits a page, PHP sets aside a bit of memory to handle that visit, then cleans it up afterwards. Both bugs are about that cleanup going wrong.",
      },
      {
        type: "ul",
        items: [
          "**CVE-2026-109618, \"RCE via OOM corruption\".** An attacker sends a request that looks like a file upload but is built to make PHP run out of memory at exactly the wrong moment, while it is still setting things up. PHP then tidies up memory that was never properly filled in, and a carefully shaped request can turn that mistake into running the attacker's code. Details are in the [GitHub advisory GHSA-w8hw-w9fx-j79w](https://github.com/php/php-src/security/advisories/GHSA-w8hw-w9fx-j79w).",
          "**CVE-2026-109619, \"RCE via stale global state\".** A PHP worker handles many visits one after another. In some cases, leftovers from one visit survive after their memory has been freed, and the next visit handled by the same worker uses them. An attacker sends one request to plant the leftover and another to trigger it. One confirmed route uses PHP's upload-progress feature, which is switched on by default. Details are in [GHSA-6wmf-4rv5-p3rp](https://github.com/php/php-src/security/advisories/GHSA-6wmf-4rv5-p3rp).",
        ],
      },
      {
        type: "p",
        text: "In both cases the attacker's code runs with the permissions of the web server account that runs your PHP. On a typical hosting account, that is enough to read your configuration file (including the database password), change files, add a hidden admin user, plant a backdoor or turn your site into a spam or phishing page. Both flaws are rated 9.2 out of 10 (CVSS v4.0) by the PHP team. The rating notes that a successful attack is technically demanding, but \"hard\" has not stopped it from being used: CISA's [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) has listed both since October 26, 2026, and that catalog only includes flaws with evidence of real attacks.",
      },
      { type: "h2", id: "fixed-versions", text: "Which PHP versions are fixed" },
      {
        type: "p",
        text: "PHP keeps several versions, called branches, alive at once (8.2, 8.3, 8.4 and so on), and each branch gets its own small updates (8.3.36, 8.3.37, 8.3.38...). What matters is the **full number**. Here are the releases that fixed PHP2Shell, the newest release as of December 17, and how long each branch gets security fixes, from the [php.net news archive](https://www.php.net/archive/2026.php) and the official [supported versions](https://www.php.net/supported-versions.php) table:",
      },
      {
        type: "table",
        head: ["Branch", "First release with the fix (Oct 21, 2026)", "Latest release (Dec 17, 2026)", "Security fixes until"],
        rows: [
          ["PHP 8.1 and older", "None from the PHP project", "None", "Already ended"],
          ["PHP 8.2", "8.2.35", "8.2.37", "December 31, 2026"],
          ["PHP 8.3", "8.3.36", "8.3.38", "December 31, 2027"],
          ["PHP 8.4", "8.4.27", "8.4.29", "December 31, 2028"],
          ["PHP 8.5", "8.5.12", "8.5.14", "December 31, 2029"],
          ["PHP 8.6", "Fixed before 8.6.0 shipped", "8.6.1", "December 31, 2030"],
        ],
      },
      {
        type: "p",
        text: "Two things to take from this table. First, being on a fixed release is the minimum: the November 19 and December 17 releases were also security releases, so the newest number on your branch is the one to aim for. Second, **PHP 8.1 and older did not get an official fix.** The PHP team published minimal patches for 7.4, 8.0 and 8.1 for people who compile PHP themselves, and some Linux vendors backport fixes, but on an ordinary hosting account the safe answer is to move to a supported branch.",
      },
      { type: "h2", id: "check-your-version", text: "How to check your exact PHP version" },
      {
        type: "p",
        text: "You need the whole number, three parts. Some screens only show the branch (\"PHP 8.3\"), which is not enough to tell whether you have the fix. Use one of these:",
      },
      {
        type: "ul",
        items: [
          "**WordPress:** go to **Tools → Site Health → Info → Server** and read the line **PHP version**. It shows the full number.",
          "**cPanel:** **MultiPHP Manager** or **Select PHP Version** tells you which branch each domain uses. That is where you change it, but if it only says \"8.3\", use one of the other two methods for the exact number. Our [PHP 8.2 end-of-life guide](/blog/php-8-2-end-of-life-update-php-version) walks through both tools step by step.",
          "**Any site, with phpinfo:** in cPanel's File Manager, create a file with a random name such as `check-7f3a.php` in your site's folder containing the line below, open it in your browser, read the version at the top, then **delete the file straight away**. phpinfo shows a lot of server detail that you do not want public.",
        ],
      },
      { type: "code", lang: "php", code: "<?php phpinfo();" },
      {
        type: "p",
        text: "If you have several sites, or one site with a separate shop or blog in a subfolder, check each one. Different domains on the same account can run different PHP versions.",
      },
      { type: "h2", id: "you-vs-your-host", text: "What you control and what your host controls" },
      {
        type: "p",
        text: "This is the part that confuses most site owners. On shared and WordPress hosting there are two separate numbers, and two separate jobs:",
      },
      {
        type: "table",
        head: ["Job", "Who does it on shared hosting", "What it means for PHP2Shell"],
        rows: [
          ["Installing the patched build (8.3.35 → 8.3.38)", "Your host", "You cannot do this yourself. If your exact number is below the fixed release, ask your host when it will be updated."],
          ["Choosing the branch (8.2, 8.3, 8.4...)", "You, in cPanel", "Pick a supported branch. Before December 31, that means moving off 8.2."],
          ["Server-wide safety settings and firewall rules", "Your host", "The PHP team lists partial measures, such as turning off upload progress tracking. They reduce risk but are not a fix."],
          ["Keeping WordPress, plugins and themes current", "You (or your host on managed plans)", "Not part of PHP2Shell, but it decides which PHP versions your site can run on."],
        ],
      },
      {
        type: "p",
        text: "On a VPS or [dedicated server](/dedicated-servers) that you manage yourself, all four jobs are yours; on [managed hosting](/managed-hosting), patching the operating system and server software is the host's job. Update PHP through your operating system's package manager or your control panel, then restart the web server and PHP-FPM so the old workers stop running. The PHP advisory notes that Linux distributions received the patches in advance, so updated packages should already be waiting.",
      },
      { type: "h2", id: "update-safely", text: "How to update PHP safely" },
      {
        type: "p",
        text: "Moving within a branch (8.3.36 to 8.3.38) is a bug-fix update and very rarely breaks anything, which is why hosts apply it for you. Moving to a new branch (8.2 to 8.3 or 8.4) is the one that can break an old plugin or theme. Do it in this order:",
      },
      {
        type: "ol",
        items: [
          "**Take a fresh backup**, files and database, and make sure you know how to restore it. Our [backup strategy guide](/blog/website-backup-strategy) and the [restore a backup tutorial](/tutorials/restore-a-backup) cover both.",
          "**Update WordPress, plugins and themes first**, one at a time, as described in [how to update WordPress plugins safely](/blog/update-wordpress-plugins-safely). New releases are what add support for newer PHP.",
          "**Test on a staging copy if you have one.** Switch the staging site's PHP version, click through it and run a test order or form. Our [WordPress staging guide](/blog/wordpress-staging-site) explains how.",
          "**Switch the live site in cPanel** to the new branch, then check the home page, a few inner pages, the contact form, the checkout and the admin area.",
          "**If something breaks, switch back** to the previous branch in the same screen. It takes seconds. Then find the plugin that caused it, update or replace it, and try again. Do not stay on 8.1 or older to keep one plugin happy.",
        ],
      },
      {
        type: "p",
        text: "The step-by-step clicks, what to test, and what to do about a white screen after a switch are all in our [PHP 8.2 end-of-life guide](/blog/php-8-2-end-of-life-update-php-version), so we will not repeat them here.",
      },
      { type: "h2", id: "what-your-host-should-do", text: "What a good host should be doing" },
      {
        type: "p",
        text: "CISA's [alert on the PHP flaws](https://www.cisa.gov/news-events/alerts/2026/10/21/critical-vulnerabilities-php-require-immediate-patching) is written for organisations running servers, and it reads like a checklist for any hosting company:",
      },
      {
        type: "ul",
        items: [
          "**Find every copy of PHP**, including the extra versions offered in cPanel and PHP bundled inside other software.",
          "**Patch internet-facing servers first**, as fast as possible.",
          "**Take systems offline** that cannot be updated, or that run PHP 8.1 or earlier.",
          "**Use a web application firewall** as a temporary layer while patching. It is not a replacement for the update. Our [web application firewall guide](/blog/web-application-firewall) explains what one can and cannot block.",
          "**Watch for warning signs,** such as PHP processes starting a command shell or downloading tools.",
        ],
      },
      {
        type: "p",
        text: "As a customer, you do not need to see the server to judge this. Ask your host three questions: which PHP builds are installed now, when they were updated, and what happens to sites still on 8.2 after December 31. A clear answer with version numbers is a good sign. A vague one is your cue to check the numbers yourself with phpinfo.",
      },
      { type: "h2", id: "serverlys", text: "Where Serverlys stands" },
      {
        type: "p",
        text: "On December 20, 2026, our team checked the shared cPanel server over SSH. Its default PHP reported **PHP 8.3.38, built December 16, 2026**, and the selectable PHP 8.2, 8.3 and 8.4 builds reported **8.2.37, 8.3.38 and 8.4.29**: the December 17 releases, all above the first versions with the PHP2Shell fix. Older PHP 8.0 and 8.1 builds are still selectable for legacy sites, but php.net no longer releases fixes for them, so if your site uses one, move it to 8.3 or newer now. Not sure which version your site is on? Check with the steps above, or [ask our team](/support).",
      },
      {
        type: "p",
        text: "On our [WordPress hosting](/wordpress-hosting) plans, a firewall sits in front of PHP, malware scanning runs on a schedule and security patching is automatic. Every plan includes free daily backups (see [pricing](/pricing)), so you have a restore point before you change PHP versions. If you are not sure which version to pick, or a plugin complains after the switch, [contact support](/support) by email or chat and we will help.",
      },
      { type: "h2", id: "if-hacked", text: "If you think your site was already attacked" },
      {
        type: "p",
        text: "Updating PHP closes the door, but it does not remove anyone who came in before. If your PHP was unpatched for weeks after October 21, take a few minutes to look for signs:",
      },
      {
        type: "ul",
        items: [
          "Admin users in WordPress that you do not recognise.",
          "New PHP files in places that should only hold images, such as `wp-content/uploads`.",
          "Recently changed files you did not touch, or a modified `.htaccess`.",
          "Spam pages in Google results for your domain, redirects on mobile, or a browser warning.",
          "Scheduled tasks (cron jobs) in cPanel that you did not create.",
        ],
      },
      {
        type: "p",
        text: "A [malware scanner](/blog/malware-scanning-tools) helps, but if you find anything, follow our full [hacked website recovery plan](/blog/website-hacked-recovery): restore a clean backup from before the break-in, change every password (hosting, database, WordPress, email), and then update. And once you are clean, work through the [website security checklist](/blog/website-security-checklist) so the next big PHP or plugin flaw, like this month's [plugin supply chain attacks](/blog/wordpress-plugin-supply-chain-attacks-december-2026), finds less to grab.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Is PHP2Shell the official name?" },
      {
        type: "p",
        text: "No. The PHP project calls the bugs by their CVE numbers and titles. \"PHP2Shell\" is the nickname used in security coverage and in CISA's alert, because a successful attack gives the attacker a shell (a command line) on the server.",
      },
      { type: "h3", text: "I use WordPress with only a few plugins. Am I still at risk?" },
      {
        type: "p",
        text: "Yes, if your PHP is unpatched. The attack happens inside PHP itself, often before WordPress even starts, so a clean, simple WordPress site on an old PHP build is just as exposed as a complicated one.",
      },
      { type: "h3", text: "Can I fix it with a plugin or a setting?" },
      {
        type: "p",
        text: "Not completely. The PHP advisory lists some settings, such as turning off session upload progress and limiting request sizes, that block specific attack paths, and says they \"do not make an installation safe\". Most of those settings are server-level, so on shared hosting they are your host's job. Updating PHP is the only real fix.",
      },
      { type: "h3", text: "Will my site break on January 1 if I stay on PHP 8.2?" },
      {
        type: "p",
        text: "No, it will keep working. It just stops getting security fixes from the PHP project, so the next serious PHP bug would stay open on 8.2. After PHP2Shell, that is not a gamble worth taking.",
      },
      { type: "h3", text: "Which version should I move to?" },
      {
        type: "p",
        text: "Pick the newest branch your site's plugins and theme support. PHP 8.3 is supported until the end of 2027 and works with almost every maintained WordPress plugin. PHP 8.4 or 8.5 give you more years before the next forced move. Test first, keep a backup, and keep the latest patch release on whichever branch you choose.",
      },
    ],
  },
];
