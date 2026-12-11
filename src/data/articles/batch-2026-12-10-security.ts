/**
 * One article published 2026-12-10 (Security).
 *
 *   · brute-force-attacks
 *                         "brute force attack website", "wordpress brute
 *                         force protection", "too many failed login attempts
 *                         wordpress", "xmlrpc attack". Explains plain brute
 *                         force, dictionary attacks, credential stuffing and
 *                         password spraying in one table, why small sites get
 *                         hit (automation, not targeting), the signs in logs
 *                         and resource use, the protections in order of
 *                         impact, and what to do after a suspected break-in.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences (reel method).
 *                         password-manager-for-small-business (passwords and
 *                         sharing in depth), two-factor-authentication (2FA
 *                         setup), web-application-firewall (what a WAF is),
 *                         reset-wordpress-password-locked-out (getting back
 *                         in), website-hacked-recovery (clean-up) and
 *                         wordpress-security-guide are linked, not repeated.
 *                         The step-by-step admin-username swap and 2FA setup
 *                         live in the /tutorials/harden-wordpress-login
 *                         tutorial and are linked, not repeated.
 *
 * XML-RPC: system.multicall lets one request carry many login attempts, and
 * Jetpack and some apps still use it; the .htaccess snippets are standard
 * Apache 2.4 syntax (`Require`), which LiteSpeed honours. cPHulk is described
 * as a cPanel feature hosts can turn on, with no claim about whether it is on
 * at Serverlys. ModSecurity and Imunify360 are deliberately not named: the
 * site's own pages only say "firewall" and "malware scanning", and the older
 * archive claims are not used as a source.
 *
 * Serverlys facts and where they come from:
 *   - "we will never ask you for your password", "we strongly recommend
 *     enabling two-factor authentication" on your account, passwords stored as
 *     salted hashes: src/app/(en)/information-security-policy/page.tsx.
 *   - Hosting on cPanel ("FREE cPanel") and "FREE Daily Backups":
 *     src/data/pricing.ts (INCLUDES).
 *   - cPanel supports 2FA through authenticator apps:
 *     src/data/articles/legacy/two-factor-authentication.ts.
 *   - WordPress hosting: "a firewall in front of PHP, malware scanning on a
 *     schedule, free SSL issued and renewed, and automatic security
 *     patching", the admin password "you do not reuse" is left to you:
 *     src/data/faqs.ts (WordPress security FAQ, scoped to /wordpress-hosting);
 *     "Traffic is filtered before it reaches WordPress" and scheduled malware
 *     scanning: src/app/(en)/wordpress-hosting/_components/sections.tsx.
 * No product named or ranked, no invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261210Security: readonly Article[] = [
  {
    slug: "brute-force-attacks",
    title: "Brute-force attacks: what they are and how to protect your website logins",
    seoTitle: "Brute-force attacks: how to protect your website logins",
    description:
      "What a brute-force attack is, how credential stuffing and password spraying differ, the signs your logins are being hammered, and the fixes that matter most, in order.",
    category: "Security",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "If you have ever installed a security plugin on a WordPress site, you may have been startled by what it showed you: hundreds of failed logins, from addresses all over the world, for usernames like `admin` that you never created. Or perhaps your site slowed to a crawl and your host pointed at thousands of requests to `wp-login.php`.",
      },
      {
        type: "p",
        text: "That is a brute-force attack, and almost every website on the internet sees them. This guide explains what they are, the different kinds, how to tell when your site is being hit, and the protections that matter most, in the order worth doing them.",
      },
      {
        type: "h2",
        id: "what-is-a-brute-force-attack",
        text: "What is a brute-force attack on a website?",
      },
      {
        type: "p",
        text: "A brute-force attack is an automated attempt to get into an account by **trying password after password until one works**. On a website it usually targets the login page, such as WordPress's `wp-login.php`, but the same thing happens to cPanel, email and FTP logins.",
      },
      {
        type: "p",
        text: "Nobody sits there typing. Programs send the attempts, often from many different computers at once, and they can keep going around the clock. That is why the defense is not \"hope they give up\" but making each guess useless: a password they will never guess, a second factor they do not have, and limits that cut them off after a few tries.",
      },
      { type: "h2", id: "types-of-attack", text: "The four kinds of password attack" },
      {
        type: "p",
        text: "\"Brute force\" is often used for all of these, but they work differently, and each is stopped by something slightly different:",
      },
      {
        type: "table",
        head: ["Attack", "How it works", "What stops it"],
        rows: [
          ["Plain brute force", "Tries every possible combination of characters, one after another", "Long passwords: each extra character multiplies the number of guesses needed"],
          ["Dictionary attack", "Tries lists of common passwords, words and predictable variations like `Password1!`", "Passwords that are random or a passphrase, not a word with a number on the end"],
          ["Credential stuffing", "Replays real email and password pairs leaked from other sites' breaches", "A different password on every site, plus two-factor"],
          ["Password spraying", "Tries one or two very common passwords against many accounts, slowly, to dodge lockouts", "No common passwords anywhere, two-factor, and watching for logins across many users"],
        ],
      },
      {
        type: "p",
        text: "In practice, credential stuffing is the one to worry about most. It does not need to guess anything: if your password leaked from some other site and you reused it, the attacker already has it. Our guide to [password managers for small business](/blog/password-manager-for-small-business) explains why reuse is the real danger and how to stop doing it.",
      },
      { type: "h2", id: "why-small-sites", text: "Why would anyone attack my small site?" },
      {
        type: "p",
        text: "It is almost never personal. Bots scan the internet for anything that looks like a WordPress, cPanel or email login and try the same lists against all of them. A florist's website and a large company's website look the same to a script: an address with a login form.",
      },
      {
        type: "p",
        text: "What they want once they are in is usually the server, not your business: a place to host spam pages, send junk email, redirect your visitors to scams or hide malware. Small sites are attractive precisely because they are less likely to be watched closely.",
      },
      { type: "h2", id: "signs", text: "Signs your logins are under attack" },
      {
        type: "ul",
        items: [
          "**A flood of failed logins** in a WordPress security plugin's log, often for usernames like `admin`, `administrator` or your domain name.",
          "**Lockout emails** from a security plugin telling you an address was blocked after too many failed attempts.",
          "**A slow site or high CPU use** with no extra real visitors. Every request to `wp-login.php` or `xmlrpc.php` runs PHP and touches the database, so thousands of them can use up your plan's resources.",
          "**Repeated `POST` requests to the same login file** in your access logs, which you can see in cPanel under Metrics.",
          "**Login alerts** from cPanel, your email provider or your WordPress plugin about sign-ins you do not recognize. A successful login you did not make is more serious than any number of failed ones.",
        ],
      },
      {
        type: "p",
        text: "In a raw access log, an attack on WordPress looks like the same address posting to a login file again and again, seconds apart:",
      },
      {
        type: "code",
        lang: "log",
        code: "203.0.113.47 - - [10/Dec/2026:03:12:01] \"POST /wp-login.php HTTP/1.1\" 200\n203.0.113.47 - - [10/Dec/2026:03:12:02] \"POST /wp-login.php HTTP/1.1\" 200\n198.51.100.12 - - [10/Dec/2026:03:12:02] \"POST /xmlrpc.php HTTP/1.1\" 200\n203.0.113.47 - - [10/Dec/2026:03:12:04] \"POST /wp-login.php HTTP/1.1\" 200",
      },
      {
        type: "callout",
        title: "Failed attempts are noise; a successful one is a signal",
        text: "Seeing blocked attempts means your protection is working. What needs action is a login that succeeded and was not you, a new admin user you did not create, or a password reset email you did not request. Jump to [what to do if an account was broken into](#if-you-were-broken-into).",
      },
      { type: "h2", id: "how-to-protect", text: "How to protect your logins, in order of impact" },
      {
        type: "p",
        text: "Do these in order. The first two stop nearly every password attack on their own; the rest reduce the noise, the load on your server and the chance of a lucky guess.",
      },
      { type: "h3", text: "1. Long, unique passwords in a password manager" },
      {
        type: "p",
        text: "A long random password that is used nowhere else defeats brute force, dictionary attacks, spraying and credential stuffing at once. Let a password manager create and remember them. Start with the logins that matter most: email, domain registrar, hosting and cPanel, and every WordPress administrator. The [password manager guide](/blog/password-manager-for-small-business) covers choosing one and sharing logins with staff.",
      },
      { type: "h3", text: "2. Two-factor authentication everywhere it is offered" },
      {
        type: "p",
        text: "With two-factor turned on, a correct password is not enough: the attacker also needs a code from your phone or a security key. Turn it on for cPanel, WordPress administrators, email and your registrar. Our [two-factor authentication guide](/blog/two-factor-authentication) walks through each one.",
      },
      { type: "h3", text: "3. Limit login attempts" },
      {
        type: "p",
        text: "WordPress on its own lets anyone try as many passwords as they like. A login-limiting or security plugin adds a lockout: after a few failed attempts from one address, it blocks that address for a while. That is where the \"too many failed login attempts\" message comes from. If you see it yourself, wait for the lockout to expire, or follow our guide to [getting back into a locked WordPress site](/blog/reset-wordpress-password-locked-out). Use one security plugin, not several, as they can conflict.",
      },
      { type: "h3", text: "4. Stop using \"admin\" as a username" },
      {
        type: "p",
        text: "`admin` is the first username every bot tries, so having it gives them half the answer. WordPress cannot rename a user, so create a new administrator with a different username, log in as it, and delete the old account, giving its posts to the new user. Our [harden your WordPress login](/tutorials/harden-wordpress-login) tutorial shows each click. Also set your public display name to something other than your login name, so it is not printed on every post.",
      },
      { type: "h3", text: "5. Disable or restrict XML-RPC if you do not use it" },
      {
        type: "p",
        text: "`xmlrpc.php` is an older way for apps to talk to WordPress. It allows many login attempts inside a single request, which is why attackers like it and why login limiters can miss it. Some tools still rely on it, including Jetpack and some publishing apps, so check before you turn it off. If nothing needs it, a security plugin can disable it, or you can block it in the `.htaccess` file in your site's folder:",
      },
      {
        type: "code",
        lang: "apache",
        code: "# Block XML-RPC (only if nothing on your site uses it)\n<Files xmlrpc.php>\n  Require all denied\n</Files>",
      },
      { type: "h3", text: "6. A firewall and server-level protection" },
      {
        type: "p",
        text: "A web application firewall filters requests before they reach WordPress, so known attack patterns and abusive addresses are dropped without running your site's code. That protects your resources as well as your passwords. Our [web application firewall guide](/blog/web-application-firewall) explains how they work. On cPanel servers, hosts can also turn on cPanel's own brute-force protection, called cPHulk, which blocks addresses after repeated failed logins to cPanel, email and FTP.",
      },
      { type: "h3", text: "7. A CAPTCHA on the login form" },
      {
        type: "p",
        text: "A challenge on the login page, such as a checkbox or an invisible check that the visitor is a real browser, stops simple scripts. It is a useful extra layer, but not a replacement for the steps above: it does nothing if your password already leaked and an attacker logs in by hand.",
      },
      { type: "h3", text: "8. Restrict the login page by IP address (fixed offices only)" },
      {
        type: "p",
        text: "If everyone who edits the site works from an office with a fixed IP address, you can allow logins only from there. Restrict `wp-login.php` rather than the whole `wp-admin` folder, because some front-end features call `admin-ajax.php` inside it. Replace the example address with your own:",
      },
      {
        type: "code",
        lang: "apache",
        code: "# Only allow WordPress logins from the office\n<Files wp-login.php>\n  Require ip 203.0.113.25\n</Files>",
      },
      {
        type: "callout",
        title: "Do not lock yourself out",
        text: "Most home and mobile connections change IP address without warning, so this only suits a fixed office address. Before you save, make sure you can still open cPanel File Manager, so you can remove the rule if your address changes. Anyone working remotely will need another way in, such as a VPN to the office.",
      },
      { type: "h2", id: "other-logins", text: "Protect cPanel, email and FTP too" },
      {
        type: "p",
        text: "Bots do not only try WordPress. The other logins on your hosting account are just as valuable, and in some ways more so:",
      },
      {
        type: "ul",
        items: [
          "**cPanel:** a unique password and two-factor. Whoever gets into cPanel controls your files, databases, email and backups. Log in through the address your host gives you, as our [log in to cPanel](/tutorials/log-in-to-cpanel) tutorial shows, never through a link in an unexpected email.",
          "**Email accounts:** every mailbox has its own password, and mail logins are attacked constantly. Give each one a unique password, delete mailboxes nobody uses, and turn on two-factor wherever your email service offers it. A hijacked mailbox is used to send spam that damages your domain's reputation.",
          "**FTP:** plain FTP sends your password across the internet unencrypted. Use SFTP or FTP over TLS (FTPS) where you can, and delete FTP accounts that were made for a past project or contractor.",
        ],
      },
      { type: "h2", id: "if-you-were-broken-into", text: "What to do if you think an account was broken into" },
      {
        type: "ol",
        items: [
          "**Change the password** from a device you trust, and make it new and unique. If the same password was used anywhere else, change it there too.",
          "**Turn on two-factor** if it was not on, and sign out all other sessions where the service allows it.",
          "**Check for anything added:** new WordPress administrators, unknown plugins, new FTP or email accounts in cPanel, and email forwarding rules you did not set up.",
          "**Change the related passwords:** if WordPress was entered, also change cPanel, the database password and any FTP accounts, since an attacker inside one may have seen the others.",
          "**Look for changes to the site itself** such as spam pages, redirects or unfamiliar files, and restore from a clean backup if you find them.",
        ],
      },
      {
        type: "p",
        text: "If you find signs of malware or the site has been changed, our [hacked website recovery plan](/blog/website-hacked-recovery) walks through the full clean-up. For the wider set of WordPress protections, see the [WordPress security guide](/blog/wordpress-security-guide).",
      },
      { type: "h2", id: "serverlys", text: "Login protection on Serverlys" },
      {
        type: "p",
        text: "Our [WordPress hosting](/wordpress-hosting) plans put a firewall in front of PHP, so traffic is filtered before it reaches WordPress, and add malware scanning on a schedule, free SSL and automatic security patching. Every [hosting plan](/hosting) runs on cPanel, which supports two-factor authentication with an authenticator app, and includes free daily backups, so a clean copy exists if something does get in.",
      },
      {
        type: "p",
        text: "The part only you can do is the password. Serverlys will never ask you for it, as our [information security policy](/information-security-policy) states, and we strongly recommend two-factor on your Serverlys account. If you are seeing a flood of login attempts or a slow site and are not sure why, [contact support](/support) and we will help you look.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can a brute-force attack actually guess a strong password?" },
      {
        type: "p",
        text: "Not in practice, against a live website. A long random password has far too many possibilities to try over the internet, especially with lockouts in place. Attacks succeed against short, common or reused passwords, which is why length and uniqueness matter more than anything else.",
      },
      { type: "h3", text: "Why does WordPress say \"too many failed login attempts\"?" },
      {
        type: "p",
        text: "That message comes from a security or login-limiting plugin, not from WordPress itself. Your address made several failed attempts, so it was blocked for a set time. Wait for it to expire, or ask another administrator to unblock you. If you have forgotten the password, reset it rather than guessing.",
      },
      { type: "h3", text: "What is an XML-RPC attack?" },
      {
        type: "p",
        text: "It is a brute-force attack sent to `xmlrpc.php` instead of the normal login page. Because one XML-RPC request can carry many password guesses, it is faster for attackers and can slip past simple login limits. If no app or plugin on your site uses XML-RPC, disabling or blocking it removes the problem.",
      },
      { type: "h3", text: "Should I hide or rename my WordPress login page?" },
      {
        type: "p",
        text: "Moving the login address cuts down the noise from basic bots, but it is not real protection: it does not help if a password has leaked, and it can break with updates or confuse other people who manage the site. Do it, if at all, after strong passwords, two-factor and lockouts.",
      },
      { type: "h3", text: "Is two-factor really necessary if my password is strong?" },
      {
        type: "p",
        text: "Yes. A strong password can still leak through phishing, a breach at another service or malware on a computer. Two-factor means a leaked password alone is not enough to get in, which is why it is the second step on the list, right after the password itself.",
      },
    ],
  },
];
