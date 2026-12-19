/**
 * One article published 2026-12-19 (Security).
 *
 *   · deceptive-site-ahead-warning
 *                         "deceptive site ahead", "deceptive site ahead
 *                         warning on my website", "how to remove deceptive
 *                         site ahead", "google safe browsing warning remove",
 *                         "site flagged as dangerous by google", "dangerous
 *                         site warning chrome my website" (estimated,
 *                         volumes not verified). Site-owner angle: what the
 *                         red Safe Browsing warnings mean, how to confirm the
 *                         status (Transparency Report site status + Search
 *                         Console Security Issues report), where the cause
 *                         usually hides (phishing kit in a subfolder,
 *                         injected redirects, new spam pages, compromised
 *                         plugin, deceptive embeds/ads), closing the hole,
 *                         requesting a review and what Google says about
 *                         timing, false positives and other blocklists. The
 *                         question is the first H2 and is answered in its
 *                         first two sentences.
 *
 * Linked, not repeated:
 *   - website-hacked-recovery (the full 10-step cleanup plan)
 *   - malware-scanning-tools (scanner comparison)
 *   - how-to-check-if-a-website-is-safe (the visitor side, Safe Browsing tool)
 *   - website-not-secure-warning (the different, SSL-related "Not secure" label)
 *   - wordpress-security-guide, website-security-checklist (hardening)
 *   - website-backup-strategy (keeping clean restore points)
 *   - update-wordpress-plugins-safely, two-factor-authentication
 *
 * External facts (checked 2026-12-19):
 *   - Google Search Central, social engineering: if Google detects social
 *     engineering content, Chrome may display a "Deceptive site ahead"
 *     warning; embedded deceptive content and deceptive ads count against
 *     the host page; fix steps (verify in Search Console, check for new
 *     suspicious owners, check Security Issues report, visit sample URLs from
 *     a computer outside your network, remove content, check third-party
 *     resources, request review); "A review can take several days to
 *     complete." developers.google.com/search/docs/monitor-debug/security/social-engineering
 *   - Chrome Help "Manage warnings about unsafe sites": current red warning
 *     is labelled "Dangerous site" and covers phishing, malware, unwanted
 *     software and social engineering; lookalike warnings "Did you mean...",
 *     "Fake site ahead"; site owners told to fix and request a review.
 *     support.google.com/chrome/answer/99020
 *   - Google Web Risk user-warning wording: unwanted software "The site
 *     ahead may contain harmful programs"; malware "Visiting this web site
 *     may harm your computer"; social engineering "Deceptive site ahead".
 *     docs.cloud.google.com/web-risk/docs/user-warnings
 *   - Google Search help: "This site may harm your computer" under results;
 *     removed after a review confirms the fix. support.google.com/websearch/answer/45449
 *   - Search Console Security Issues report: three categories (hacked
 *     content, malware and unwanted software, social engineering); issue
 *     names incl. Hacked: code/content/URL injection, Deceptive pages,
 *     Deceptive embedded resources, Harmful downloads; fix all issues on all
 *     pages before Request Review; do not resubmit before a decision; include
 *     the issue, steps taken, outcome; "A review can take from a few days to
 *     a few weeks to complete." support.google.com/webmasters/answer/9044101
 *   - Google "What is a hacked site": cloaking hides hacks from owners;
 *     injected redirects may only affect some users, not direct visits.
 *     developers.google.com/search/docs/monitor-debug/security/what-is-hacked
 *   - Microsoft Defender SmartScreen FAQ: site owners dispute a warning from
 *     Edge via More information > Report that this site does not contain
 *     threats; graders inspect the site. feedback.smartscreen.microsoft.com/smartscreenfaq.aspx
 *   - Mozilla: Firefox checks sites against lists of reported phishing and
 *     malware sites and shows a "Deceptive Site" warning for phishing.
 *     support.mozilla.org/kb/how-does-phishing-and-malware-protection-work
 *   - Transparency Report site status: transparencyreport.google.com/safe-browsing/search
 *
 * Serverlys facts and where they come from:
 *   - "FREE Daily Backups" and "FREE Auto SSL Certificate" on every plan:
 *     src/data/pricing.ts (INCLUDES).
 *   - Daily full-account backups, restore from cPanel or ask support, restores
 *     free: src/app/(en)/daily-backups/_content.ts.
 *   - WordPress hosting: firewall in front of PHP, scheduled malware
 *     scanning, automatic security patching: src/data/faqs.ts ("How do I keep
 *     a WordPress site secure?", scoped to /wordpress-hosting).
 * No price quoted, no competitor disparaged, no invented stats or timelines
 * beyond Google's own wording.
 */
import type { Article } from "./types";

export const batch20261219Security: readonly Article[] = [
  {
    slug: "deceptive-site-ahead-warning",
    title: "\"Deceptive site ahead\" on your website? How to remove the red warning",
    seoTitle: "\"Deceptive site ahead\" on your site? How to remove it",
    description:
      "Why Google shows a red \"Deceptive site ahead\" or \"Dangerous site\" warning on your website, how to find the cause, clean it up and get the warning removed.",
    category: "Security",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "A customer messages you: \"Your website shows a big red screen.\" You open it yourself and there it is, a full-page warning telling visitors your site is deceptive or dangerous. Sales stop, email links stop working, and you have no idea what you did wrong.",
      },
      {
        type: "p",
        text: "The good news is that this warning has a clear cause and a clear way out. This guide explains what the different red warnings mean, how to confirm what Google found, where the problem usually hides, and how to ask Google to remove the warning once your site is clean.",
      },
      { type: "h2", id: "what-it-means", text: "What does \"Deceptive site ahead\" mean on your website?" },
      {
        type: "p",
        text: "It means Google Safe Browsing has found pages on your site that it believes try to trick visitors, usually a fake login or payment page, and Chrome is now warning everyone before they load your site. In almost every case the site owner did not put that content there: the site was hacked, or something embedded on it (an ad, a script, a widget) is deceptive.",
      },
      {
        type: "p",
        text: "To remove it, you confirm the issue in Google Search Console, find and delete the deceptive content, close the hole the attacker used, and then request a review. Once Google confirms the site is clean, the warning comes off.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Open the **Security Issues** report in Search Console to see what Google found and sample URLs. Back up the site as it is, then remove the bad files or restore a clean backup, change every password and update everything. When nothing deceptive is left anywhere on the site, click **Request Review** and explain what you fixed. Google says a review can take from a few days to a few weeks. Do not send another request while one is pending.",
      },
      { type: "h2", id: "warning-types", text: "The different red warnings and what each one means" },
      {
        type: "p",
        text: "Google's Safe Browsing lists sort problems into three groups, and the warning visitors see depends on which group your site landed in. The exact wording changes between browsers and versions: Chrome's own help pages now call the red screen a **Dangerous site** warning, while Google's Search documentation still names the phishing version **Deceptive site ahead**. Whatever the label, the fix starts in the same place.",
      },
      {
        type: "table",
        head: ["Warning text you may see", "What Google thinks it found", "Common cause on a small business site"],
        rows: [
          ["Deceptive site ahead / Dangerous site", "Social engineering: pages that imitate a trusted brand or trick people into entering passwords or card details", "A phishing kit uploaded into a hidden folder, or a deceptive ad or embed"],
          ["Visiting this web site may harm your computer / This site may harm your computer (in search results)", "Malware: code that tries to install harmful software on visitors' devices", "Injected JavaScript or redirects added through a hacked plugin, theme or password"],
          ["The site ahead may contain harmful programs", "Unwanted software: downloads that change browser settings or add ads", "A download link or bundled installer on the site, or a hacked download page"],
        ],
      },
      {
        type: "p",
        text: "Two other warnings are easy to confuse with these. A **Not secure** label in the address bar is about HTTPS, not hacking, and our guide to the [website not secure warning](/blog/website-not-secure-warning) covers it. A **Did you mean...?** or **Fake site ahead** message means Chrome thinks your domain looks like another site's address, which Google handles through a separate lookalike-warning process.",
      },
      { type: "h2", id: "check-status", text: "How to check what Google found" },
      { type: "h3", text: "1. Look your site up in Google's site status tool" },
      {
        type: "p",
        text: "Paste your domain into the Google Transparency Report [Safe Browsing site status](https://transparencyreport.google.com/safe-browsing/search) tool. It shows whether Google currently considers the site, or some pages on it, unsafe. It is a quick public check, and the same tool visitors use when they wonder whether a site is safe, as explained in [how to check if a website is safe](/blog/how-to-check-if-a-website-is-safe). It will not tell you which files are to blame, though.",
      },
      { type: "h3", text: "2. Open the Security Issues report in Search Console" },
      {
        type: "p",
        text: "[Google Search Console](https://search.google.com/search-console) is where the detail lives. Verify that you own the site if you have not already, then open **Security & Manual Actions > Security issues**. The report names the issue type (for example *Deceptive pages*, *Deceptive embedded resources*, *Hacked: code injection* or *Harmful downloads*) and lists sample URLs where Google found it.",
      },
      {
        type: "p",
        text: "While you are in Search Console, open **Settings > Users and permissions**. Google specifically recommends checking that no new, suspicious owners have been added. Attackers sometimes verify themselves as an owner so they can submit their own spam pages for indexing. Remove anyone you do not recognize.",
      },
      { type: "h3", text: "3. Visit the sample URLs the way a visitor would" },
      {
        type: "p",
        text: "Google suggests opening the flagged URLs from a computer outside your site's network. Hackers often use **cloaking**: they show the bad content only to search engines, to mobile visitors or to people arriving from Google, and show you, the logged-in owner, a normal site. A redirect may fire when someone clicks your site in search results but not when you type the address directly. Try a phone on mobile data, a private browser window, and a click from a Google search result.",
      },
      {
        type: "callout",
        title: "Don't click through the warning on your work computer",
        text: "If the issue is malware, opening the page in a normal browser can expose your own device. Read the sample URLs from the report first, and inspect files on the server rather than browsing infected pages.",
      },
      { type: "h2", id: "find-the-cause", text: "Where the cause usually hides" },
      {
        type: "p",
        text: "The sample URLs are your best clue. Here are the usual suspects, roughly in the order they turn up on small business sites.",
      },
      { type: "h3", text: "A phishing kit in a subfolder" },
      {
        type: "p",
        text: "If the samples point to paths you have never seen, such as `/wp-content/uploads/2026/secure-verify/` or `/.well-known/bank-login/`, an attacker has uploaded a complete fake login page into a folder of your site. Your homepage can look perfectly normal while that folder serves phishing pages to thousands of people from links in spam emails. Delete the whole folder, and look for others like it.",
      },
      { type: "h3", text: "Injected redirects and scripts" },
      {
        type: "p",
        text: "Malware warnings are often caused by a few lines of code that send some visitors elsewhere. Check the places attackers like to hide them: the `.htaccess` file in your site's root and in subfolders, your theme's header and footer files, the \"custom code\" or \"header scripts\" boxes in your site settings, and, on WordPress, the `siteurl` and `home` values in the options table of the database.",
      },
      { type: "h3", text: "New pages you did not create" },
      {
        type: "p",
        text: "Hacked sites often get hundreds of new spam pages or files added. Sorting files by date is the fastest way to find them. In cPanel's **Terminal** (or over SSH), commands like these list recently changed PHP files and files containing code that is common in malware:",
      },
      {
        type: "code",
        lang: "bash",
        code: "# PHP files changed in the last 14 days\nfind ~/public_html -type f -name \"*.php\" -mtime -14 -ls\n\n# PHP files inside the uploads folder (they rarely belong there)\nfind ~/public_html/wp-content/uploads -type f -name \"*.php\"\n\n# Files that decode hidden code (review each hit, some are legitimate)\ngrep -rl --include=\"*.php\" -e \"base64_decode\" -e \"gzinflate\" ~/public_html",
      },
      {
        type: "p",
        text: "Treat these as leads, not verdicts. Plenty of legitimate plugins use the same functions. A good malware scanner does this matching far more reliably; our comparison of [website malware scanning tools](/blog/malware-scanning-tools) covers the options.",
      },
      { type: "h3", text: "A compromised plugin, theme or password" },
      {
        type: "p",
        text: "The deceptive content is the symptom. The cause is the way in: an outdated plugin or theme with a known hole, a \"nulled\" premium plugin downloaded from an unofficial site, a reused admin password, or an old FTP account nobody remembers. If you skip this step, the same content usually comes back within days.",
      },
      { type: "h3", text: "Deceptive ads, embeds and downloads" },
      {
        type: "p",
        text: "Sometimes your own files are clean. Google treats deceptive content embedded on your page as your page's problem, including ads that open pop-ups or redirect to deceptive pages, and ads that look like part of your site's interface, such as a fake \"Download\" button. If the report says *Deceptive embedded resources*, remove third-party ad code, widgets and iframes one at a time until you find the source.",
      },
      { type: "h2", id: "clean-up", text: "Clean up and close the hole" },
      {
        type: "p",
        text: "Our step-by-step [hacked website recovery plan](/blog/website-hacked-recovery) covers the full cleanup in detail. In short, for a Safe Browsing warning:",
      },
      {
        type: "ol",
        items: [
          "**Take a copy of the site as it is now,** infected files included. You may need it to work out how the attacker got in.",
          "**Restore a clean backup or remove the bad content.** Restoring a backup from before the problem started is usually fastest. Check the restored copy for the same folders and code before going live, because a backup taken after the break-in brings the problem back.",
          "**Change every password:** hosting account, cPanel, FTP and SFTP accounts, database user, CMS admins and the email accounts tied to them. Turn on [two-factor authentication](/blog/two-factor-authentication) wherever you can.",
          "**Update everything and delete what you do not use:** CMS core, every plugin and theme, and the PHP version. See [how to update WordPress plugins safely](/blog/update-wordpress-plugins-safely).",
          "**Remove unknown admin users and Search Console owners.**",
          "**Check the site again from outside your network** and re-run your malware scan until it comes back clean.",
        ],
      },
      {
        type: "p",
        text: "Every Serverlys plan includes free daily backups of the whole account, files, databases and email, and you can restore from cPanel yourself or ask our support team to do it at no cost (see [daily backups](/daily-backups)). Whatever host you use, a [backup strategy](/blog/website-backup-strategy) with copies going back several weeks is what makes this step quick, because a hack is often discovered long after it started.",
      },
      { type: "h2", id: "request-review", text: "Request a review in Search Console" },
      {
        type: "p",
        text: "Only ask for a review once every listed issue is fixed on every affected page. Google warns that sending requests early, or sending another while one is pending, can make the review take longer or even get the site marked as a repeat offender.",
      },
      {
        type: "ol",
        items: [
          "Open the **Security issues** report in Search Console.",
          "Confirm each issue listed is resolved, then click **Request Review**.",
          "In the box, explain what the problem was, the steps you took to fix it and the result. For example: \"A phishing kit was uploaded to /wp-content/uploads/secure-verify/ through an outdated form plugin. We deleted the folder, removed the plugin, restored clean core files, reset all passwords and enabled two-factor login. A full malware scan now shows no issues.\"",
          "Submit, then wait for Google's decision, which appears in the Security Issues report.",
        ],
      },
      {
        type: "p",
        text: "**How long does it take?** Google's Security Issues help says a review can take from a few days to a few weeks to complete, and its social engineering page says a review can take several days. Google does not promise a faster time than that, so be wary of anyone who does. If the request is rejected, the reply will say what is still wrong: fix it and submit again.",
      },
      { type: "h2", id: "false-positives", text: "What if you think it is a false positive?" },
      {
        type: "p",
        text: "Wrong flags do happen, but before you assume one, check these, because they are the usual reasons a clean-looking site is flagged:",
      },
      {
        type: "ul",
        items: [
          "**User uploads.** A file-sharing page, form upload or forum where someone else posted a fake login page or a harmful file.",
          "**A login page that looks like a big brand's.** If your client portal copies the look of a well-known service, it can trip the social engineering check.",
          "**Third-party ads or scripts** that change what they serve from day to day.",
          "**Cloaked content** you cannot see while logged in, as described above.",
          "**An old domain.** If you recently bought a used domain, the previous owner may have left problems behind. Google suggests mentioning that in your review request.",
        ],
      },
      {
        type: "p",
        text: "If you are confident nothing on the site is harmful, request a review through Search Console anyway and say so clearly. That is the route Google's Chrome help gives site owners whose site is marked dangerous.",
      },
      { type: "h2", id: "other-blocklists", text: "Other browsers and blocklists" },
      {
        type: "p",
        text: "Google is not the only one keeping a list. Microsoft Edge uses **Microsoft Defender SmartScreen**, which runs its own checks. Microsoft's SmartScreen FAQ says site owners can dispute a warning from the red page in Edge by choosing **More information**, then **Report that this site does not contain threats**, after which a team reviews the site. Firefox also checks sites against lists of reported phishing and malware sites and shows its own **Deceptive Site** warning.",
      },
      {
        type: "p",
        text: "Security vendors, email filters and antivirus products keep further lists of their own. Each one is run separately, so clearing Google's warning does not automatically clear the others. After the Google review succeeds, open your site in Edge and Firefox, and if customers report a warning from a specific antivirus or email product, use that vendor's own false-positive or review form.",
      },
      { type: "h2", id: "prevent-it", text: "How to keep it from happening again" },
      {
        type: "ul",
        items: [
          "**Keep software updated and lean.** Remove plugins and themes you do not use; never install pirated premium plugins.",
          "**Use unique passwords and two-factor login** for every admin, hosting and email account.",
          "**Run a malware scan on a schedule** and get alerts when files change.",
          "**Keep tested backups** that go back far enough to predate a slow-burning hack.",
          "**Keep Search Console verified** and check the Security Issues report regularly, so you hear about a problem from Google rather than from a customer.",
        ],
      },
      {
        type: "p",
        text: "Our [WordPress security guide](/blog/wordpress-security-guide) and [website security checklist](/blog/website-security-checklist) go through each layer in detail. On Serverlys [WordPress hosting](/wordpress-hosting), a firewall in front of PHP, scheduled malware scanning, automatic security patching and free SSL are already switched on, which leaves you with the parts only you can do: choosing plugins carefully and keeping passwords private.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Why does my site show \"Deceptive site ahead\" when it looks fine to me?" },
      {
        type: "p",
        text: "Usually because the deceptive content is not on the pages you look at. It may sit in a hidden folder that only spam emails link to, or be cloaked so it only shows to visitors from search results or on mobile. The sample URLs in the Search Console Security Issues report show exactly where Google found it.",
      },
      { type: "h3", text: "How long does it take to remove a Google Safe Browsing warning?" },
      {
        type: "p",
        text: "The cleanup is up to you. After you request a review, Google says it can take from a few days to a few weeks. The warning is removed once Google confirms the site is clean, so fixing everything before you submit is the fastest path.",
      },
      { type: "h3", text: "Will the warning hurt my Google rankings?" },
      {
        type: "p",
        text: "It hurts traffic immediately, because most visitors turn back at a red screen and search results can carry a warning label too. Hacked spam pages can also confuse search engines about what your site is about. Cleaning up quickly and removing the spam pages is the best way to limit the damage.",
      },
      { type: "h3", text: "Can I remove the warning without Search Console?" },
      {
        type: "p",
        text: "Search Console is the route Google gives site owners for asking for a review, and it is free. Verifying your site takes a few minutes with a DNS record or an HTML file, and it is worth doing even before you have a problem.",
      },
      { type: "h3", text: "Is \"Deceptive site ahead\" the same as \"Not secure\"?" },
      {
        type: "p",
        text: "No. \"Not secure\" in the address bar means the page is not loading over HTTPS, which an SSL certificate fixes. \"Deceptive site ahead\" is a full-page warning that Google has found phishing or other deceptive content on the site, and it needs a cleanup and a review.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Start with the Security Issues report today, because every day the warning stays up costs visitors. If you are cleaning up a hack, follow the [hacked website recovery plan](/blog/website-hacked-recovery) alongside this guide. And if you want daily backups and malware scanning handled for you, have a look at our [hosting plans](/hosting). Questions about how that works? Our support team answers by email and ConvoAI chat.",
      },
    ],
  },
];
