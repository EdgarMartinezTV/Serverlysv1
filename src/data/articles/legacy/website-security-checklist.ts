import type { Article } from "../types";

/**
 * Rewritten 2026-12-13 (slug kept: it already ranks). Retitled to the
 * question people search: how to protect a website from hackers.
 *
 * Sources (checked 2026-12-13):
 *   - OWASP Top 10:2025 (top10.owasp.org/2025): A01 Broken Access Control,
 *     A02 Security Misconfiguration, A03 Software Supply Chain Failures,
 *     A05 Injection, A07 Authentication Failures, A09 Security Logging and
 *     Alerting Failures.
 *   - Patchstack "State of WordPress Security in 2026": 11,334 new WordPress
 *     ecosystem vulnerabilities in 2025, 91% in plugins and 9% in themes, 6 in
 *     core; 46% had no fix at public disclosure; 5h median time to mass
 *     exploitation for heavily exploited vulnerabilities.
 *   - CISA on MFA; WordPress.org hardening guide.
 * The old version's "every 39 seconds" and "30,000 sites a day" figures were
 * unsourced and are gone. Serverlys claims are only what the hosting card
 * shows (pricing.ts INCLUDES): FREE Auto SSL Certificate, FREE Daily Backups,
 * Auto Website Updates, CloudFlare/Railgun. No WAF, malware scanner or
 * retention period is claimed for Serverlys.
 */
export const article: Article = {
  slug: "website-security-checklist",
  title: "How to Protect Your Website From Hackers",
  seoTitle: "How to Protect Your Website From Hackers: Checklist",
  description:
    "How websites really get hacked, and a layered checklist to stop it: updates, 2FA, least privilege, 3-2-1 backups, WAF, SSL, malware scans and an incident plan.",
  category: "Security",
  published: "2026-07-08",
  updated: "2026-12-13",
  body: [
    {
      type: "p",
      text: "Most small business owners picture a hacker choosing their website. That almost never happens. Attacks on small sites are automated: bots scan huge numbers of websites around the clock for a known weakness, such as an outdated plugin, a reused password or an exposed admin page, and break into whatever they find. Being small does not make you invisible; it just means nobody is watching when the bot arrives.",
    },
    {
      type: "p",
      text: "The good news is that the same automation works in your favour. Because attackers go after easy, known weaknesses, a handful of basic habits block the large majority of attempts. This guide explains how sites actually get hacked, then gives you a layered checklist, from five-minute fixes to an incident plan for the day something goes wrong.",
    },
    {
      type: "callout",
      title: "The short version",
      text: "Keep your CMS, plugins and themes updated and delete what you do not use. Use a password manager and two-factor authentication on every admin, hosting and domain account. Give each person only the access they need. Keep automatic backups following the 3-2-1 rule and test a restore. Add HTTPS, a web application firewall, malware scanning and uptime monitoring. Then write down what you will do if the site is hacked, before you need it.",
    },
    { type: "h2", id: "how-websites-get-hacked", text: "How websites actually get hacked" },
    {
      type: "p",
      text: "The [OWASP Top 10](https://top10.owasp.org/2025), the security industry's standard list of the most critical web application risks, was updated in 2025. For a small business site, the entries that matter most translate into a few practical failures.",
    },
    {
      type: "table",
      head: ["OWASP 2025 risk", "What it looks like on a small business site"],
      rows: [
        ["A01 Broken Access Control", "A plugin that lets any logged-in user (or no user at all) reach admin functions or other people's data"],
        ["A02 Security Misconfiguration", "Directory listings switched on, debug mode left on, default settings never changed, a forgotten test site online"],
        ["A03 Software Supply Chain Failures", "An outdated or abandoned plugin, theme or library with a known vulnerability; a \"nulled\" premium plugin carrying malware"],
        ["A05 Injection", "A form or plugin that passes visitor input straight to the database or page, allowing SQL injection or cross-site scripting"],
        ["A07 Authentication Failures", "Weak or reused passwords, no two-factor authentication, unlimited login attempts"],
        ["A09 Security Logging and Alerting Failures", "Nobody notices the break-in for weeks because nothing alerts anyone"],
      ],
    },
    {
      type: "p",
      text: "For WordPress, the most-used CMS, the weak point is almost always the add-ons rather than WordPress itself. Patchstack's [State of WordPress Security in 2026](https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/) report counted 11,334 new vulnerabilities in the WordPress ecosystem in 2025: 91% were in plugins, 9% in themes, and only six in WordPress core. It also found that 46% had no fix available from the developer when they were made public, and that heavily exploited vulnerabilities reached mass exploitation in a median of five hours. The lesson: install fewer plugins, choose maintained ones, and update fast.",
    },
    {
      type: "p",
      text: "The other big doors are human: phishing emails that steal a password (our guide on [how to spot phishing emails](/blog/how-to-spot-phishing-emails) helps your team recognise them), passwords reused from another site that was breached, and automated password guessing, explained in our [brute force attacks](/blog/brute-force-attacks) guide.",
    },
    { type: "h2", id: "layer-1-updates", text: "Layer 1: Keep software updated and lean" },
    {
      type: "p",
      text: "Outdated software is the most common way in. When a security fix is published, it also tells attackers exactly what to look for on sites that have not updated yet.",
    },
    {
      type: "ul",
      items: [
        "**Turn on automatic updates** for your CMS's minor and security releases, and for plugins you trust. Check weekly that they actually ran.",
        "**Delete unused plugins and themes.** Deactivated is not enough: the files are still on the server and can still be attacked.",
        "**Choose plugins carefully.** Prefer ones that are actively maintained, updated recently and widely used. Never install \"nulled\" (pirated) premium plugins; they are a common way malware is planted.",
        "**Keep the server side current too:** PHP version, database and any other software. On managed hosting this is handled for you; on a VPS it is your job.",
        "**Test big updates on a staging copy** before applying them to a busy store or a heavily customised site.",
      ],
    },
    { type: "h2", id: "layer-2-authentication", text: "Layer 2: Strong passwords and two-factor authentication" },
    {
      type: "p",
      text: "Stolen and guessed passwords are the second big door. Fixing them is cheap and fast.",
    },
    {
      type: "ul",
      items: [
        "**Use a password manager** so every account has a long, unique password. Our guide to a [password manager for small business](/blog/password-manager-for-small-business) compares the options.",
        "**Turn on two-factor authentication (2FA)** for your website admin, hosting account, domain registrar and email. [CISA recommends multifactor authentication](https://www.cisa.gov/MFA) as one of the most effective protections against account takeover; an authenticator app is stronger than text-message codes. Our [two-factor authentication guide](/blog/two-factor-authentication) shows how.",
        "**Limit login attempts** and add a CAPTCHA or similar challenge to the login form, so bots cannot guess passwords endlessly.",
        "**Do not use \"admin\" as a username,** and remove default accounts.",
        "**Protect the accounts behind the website.** Whoever controls your domain registrar and hosting account controls your site, so these deserve the strongest passwords and 2FA of all.",
      ],
    },
    {
      type: "p",
      text: "If you run WordPress, our tutorial to [harden the WordPress login](/tutorials/harden-wordpress-login) walks through 2FA and login limits step by step.",
    },
    { type: "h2", id: "layer-3-least-privilege", text: "Layer 3: Give everyone the least access they need" },
    {
      type: "p",
      text: "Every administrator account is a key to the whole site. The fewer keys, the fewer ways in.",
    },
    {
      type: "ul",
      items: [
        "**Use roles.** A writer needs an Editor or Author role, not Administrator. A shop assistant needs a shop manager role, not full access.",
        "**Give contractors their own account,** never your login, and remove it the day the work ends.",
        "**Review users every few months** and delete anyone who no longer needs access, including old staff and agencies.",
        "**Keep FTP, SSH and database passwords separate** from website logins, and turn off FTP if you only use the hosting file manager or SFTP.",
        "**Restrict file permissions:** files should not be writable by everyone. The WordPress.org [hardening guide](https://developer.wordpress.org/advanced-administration/security/hardening/) explains sensible defaults.",
      ],
    },
    { type: "h2", id: "layer-4-backups", text: "Layer 4: Backups you have actually tested (the 3-2-1 rule)" },
    {
      type: "p",
      text: "Backups do not stop an attack, but they decide whether a hack costs you an hour or a month. The widely used 3-2-1 rule is a good standard:",
    },
    {
      type: "ul",
      items: [
        "**3 copies** of your site: the live site plus two backups.",
        "**2 different kinds of storage,** for example your host's backup system and a separate cloud storage account.",
        "**1 copy off-site,** somewhere a problem on the server (or in your hosting account) cannot reach.",
      ],
    },
    {
      type: "p",
      text: "Keep several days or weeks of backups, not just last night's: malware often sits unnoticed for a while, and you need a clean copy from before the infection. And test a restore at least once, on a staging copy, so you know it works and how long it takes. Our [website backup strategy](/blog/website-backup-strategy) guide covers schedules and storage in depth, and the [restore a backup](/tutorials/restore-a-backup) tutorial shows the steps in cPanel.",
    },
    { type: "h2", id: "layer-5-firewall-and-ssl", text: "Layer 5: HTTPS, a firewall and DDoS protection" },
    {
      type: "ul",
      items: [
        "**HTTPS everywhere.** An SSL certificate encrypts logins and form data between visitors and your site, and browsers warn people away from sites without it. Force every page to HTTPS. Our [SSL certificate guide](/blog/ssl-certificate-explained) explains how it works.",
        "**A web application firewall (WAF)** filters malicious requests, such as SQL injection attempts and known exploit patterns, before they reach your site. It can be a cloud service in front of your site or a security plugin; a cloud WAF also absorbs a lot of junk traffic.",
        "**Bot and rate limiting.** Block or slow down obviously abusive traffic to login pages, search and forms.",
        "**DDoS protection** keeps the site online during a flood of traffic. Our guide to [stopping DDoS attacks](/blog/stop-ddos-attacks) explains the options.",
        "**Security headers** such as HSTS, X-Content-Type-Options and a content security policy reduce what an attacker can do if they find a weakness. Add them carefully and test, because a strict policy can break parts of the site.",
      ],
    },
    { type: "h2", id: "layer-6-scanning-and-monitoring", text: "Layer 6: Malware scanning and monitoring" },
    {
      type: "p",
      text: "Many hacks are quiet. The attacker adds spam pages, redirects mobile visitors or plants a script that steals card details, and the owner finds out weeks later from a customer or a Google warning. Monitoring closes that gap.",
    },
    {
      type: "ul",
      items: [
        "**Scan for malware regularly** with a server-side or plugin scanner. Our roundup of [malware scanning tools](/blog/malware-scanning-tools) compares them.",
        "**Set up uptime monitoring** so you know within minutes if the site goes down or starts returning errors.",
        "**Add your site to Google Search Console.** Google emails you if it detects hacked content or malware on your site.",
        "**Watch for unexpected changes:** new admin users, new files in your upload folders, changed core files, unexplained spikes in traffic or outgoing email.",
        "**Keep logs,** and keep an eye on login activity for admin accounts.",
      ],
    },
    { type: "h2", id: "what-your-host-should-handle", text: "What your hosting should handle for you" },
    {
      type: "p",
      text: "Some layers are much easier when your host provides them. When comparing plans, check that free SSL with automatic renewal, automatic daily backups, software updates and a content delivery network are included, and ask what server-level protection is in place. On Serverlys cloud hosting, every plan includes a free auto SSL certificate, free daily backups, auto website updates and Cloudflare/Railgun, as shown on the plan cards below. You can read more on our [daily backups](/daily-backups) and [free SSL](/free-ssl) pages.",
    },
    {
      type: "image",
      src: "/blog/plans/hosting-plans.webp",
      alt: "Serverlys cloud hosting plans Starter, Plus, Turbo and Business Cloud, with feature lists including FREE Auto SSL Certificate, FREE Daily Backups, Auto Website Updates and CloudFlare/Railgun",
      w: 1408,
      h: 1749,
      caption: "Serverlys cloud hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD; check the page for current pricing.",
      href: "/hosting",
    },
    {
      type: "p",
      text: "Hosting covers the server, but not the choices you make on your own site: the plugins you install, the passwords you pick and who you give admin access to. Those layers stay with you on any host.",
    },
    { type: "h2", id: "incident-plan", text: "Your incident plan: what to do if you are hacked" },
    {
      type: "p",
      text: "Write this down now and keep it somewhere you can reach if the site, or your email on the same domain, is down. Under stress, a list beats memory.",
    },
    {
      type: "ol",
      items: [
        "**Contain it.** Put the site in maintenance mode or take it offline if it is harming visitors (redirects, malware downloads, card skimming).",
        "**Change every password:** website admins, hosting, database, FTP/SFTP, email and any connected service. Do it from a clean device. Turn on 2FA wherever it was missing.",
        "**Tell your host.** They can check server logs, isolate the account and help you find the entry point.",
        "**Find out how they got in** before you clean up, otherwise the attacker walks back in through the same door. Look for outdated plugins, unknown admin users and recently changed files.",
        "**Restore a clean backup** from before the infection, or clean the site file by file. Then update everything immediately.",
        "**Check for damage:** search engines (Search Console security issues), email blacklists if spam was sent, and whether customer data could have been exposed. If it could, you may have legal duties to notify customers or authorities depending on where you and they are; get advice.",
        "**Write down what happened** and which layer failed, and fix that layer.",
      ],
    },
    {
      type: "p",
      text: "Our step-by-step [hacked website recovery guide](/blog/website-hacked-recovery) covers each stage in detail.",
    },
    { type: "h2", id: "checklist", text: "The website security checklist" },
    {
      type: "table",
      head: ["Layer", "Do this", "How often"],
      rows: [
        ["Updates", "CMS, plugins, themes and PHP updated; unused plugins and themes deleted", "Weekly check, auto-updates on"],
        ["Passwords", "Unique passwords in a password manager for every account", "Once, then for every new account"],
        ["2FA", "On for website admins, hosting, registrar and email", "Once, then for every new user"],
        ["Access", "Least-privilege roles; old users and contractors removed", "Every 3 months"],
        ["Backups", "3-2-1 backups with several days of history; a test restore", "Daily backups, restore test every 3 to 6 months"],
        ["HTTPS", "SSL active, every page forced to HTTPS, auto-renewal on", "Check after any domain change"],
        ["Firewall", "WAF and login rate limiting in place", "Review blocked traffic monthly"],
        ["Scanning", "Malware scans scheduled; Search Console set up", "Weekly scan"],
        ["Monitoring", "Uptime alerts; alerts for new admin users", "Always on"],
        ["Plan", "Written incident plan with contacts and logins stored safely offline", "Review yearly"],
      ],
    },
    { type: "h2", id: "common-mistakes", text: "Common mistakes" },
    {
      type: "ul",
      items: [
        "**\"We're too small to be hacked.\"** Bots do not check your size. They check your plugin versions.",
        "**Installing a plugin for everything.** Each one is more code that can have a vulnerability. Fewer, better-maintained plugins are safer.",
        "**Backups stored only on the same server.** If the server or account is compromised, so are the backups.",
        "**Sharing one admin login.** You cannot tell who did what, and you cannot remove one person's access without locking everyone out.",
        "**Ignoring the registrar and email accounts.** An attacker who takes your domain or your inbox can take everything else.",
        "**Cleaning up without finding the entry point.** The site gets reinfected within days.",
      ],
    },
    {
      type: "p",
      text: "If you run WordPress, our [WordPress security guide](/blog/wordpress-security-guide) goes deeper into WordPress-specific settings and plugins.",
    },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "How do hackers get into small business websites?" },
    {
      type: "p",
      text: "Mostly through automated attacks on known weaknesses: outdated plugins, themes or software with published vulnerabilities, weak or reused passwords, missing two-factor authentication and misconfigured settings. For WordPress sites, Patchstack's 2026 report found that 91% of the new vulnerabilities in 2025 were in plugins. Phishing emails that trick someone into giving up a password are the other common route.",
    },
    { type: "h3", text: "What is the most important thing I can do to protect my website?" },
    {
      type: "p",
      text: "Keep everything updated and turn on two-factor authentication for every admin, hosting, domain and email account. Together these close the two biggest doors, known software vulnerabilities and stolen passwords. Close behind is having tested backups stored off the server, which turns a hack from a disaster into an inconvenience.",
    },
    { type: "h3", text: "Do I need a security plugin or a web application firewall?" },
    {
      type: "p",
      text: "A web application firewall is worth having for most sites, especially ones with logins, forms or a shop, because it blocks common attack patterns before they reach your site. It can be a cloud service in front of the site or a security plugin. It does not replace updates, strong passwords and backups; it is one extra layer on top of them.",
    },
    { type: "h3", text: "How often should I back up my website?" },
    {
      type: "p",
      text: "Daily is a sensible minimum for most business sites, and more often for busy online stores where orders change every hour. Keep several days or weeks of history so you can go back to a copy from before an infection, store at least one copy off the server following the 3-2-1 rule, and test a restore every few months so you know it works.",
    },
    { type: "h3", text: "How do I know if my website has been hacked?" },
    {
      type: "p",
      text: "Common signs are a browser or Google warning, visitors being redirected to other sites, unfamiliar pages appearing in search results, new admin users you did not create, a sudden drop in traffic, your host suspending the account, or your domain sending spam. Google Search Console, uptime monitoring and regular malware scans help you spot problems before customers do.",
    },
    { type: "h2", id: "next-steps", text: "Next steps" },
    {
      type: "p",
      text: "Pick three items from the checklist and do them this week: updates, 2FA on every important account and an off-site backup. Then work through the rest one layer at a time. If you would rather start on hosting where SSL, daily backups and updates are already part of the plan, [compare Serverlys hosting plans](/hosting).",
    },
  ],
};
