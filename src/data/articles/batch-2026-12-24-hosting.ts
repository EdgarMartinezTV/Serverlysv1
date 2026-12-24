/**
 * One article published 2026-12-24 (Hosting), one-post-per-category batch.
 *
 *   · host-multiple-websites-on-one-hosting-account
 *                         "host multiple websites on one hosting account",
 *                         "multiple websites one hosting plan", "cpanel addon
 *                         domain", "how to add a second website to cpanel",
 *                         "addon domain vs subdomain", "can I host two websites
 *                         on one hosting plan", "one site slowing down other
 *                         sites same hosting" (estimated targets, volumes not
 *                         verified). The question is the first H2 and is
 *                         answered in its first two sentences. Covers: how one
 *                         account holds several sites (separate document
 *                         roots), the current cPanel Domains interface and
 *                         "Share document root" checkbox (unchecked = addon
 *                         domain), addon vs subdomain vs alias vs redirect,
 *                         step-by-step setup incl. DNS, email per domain,
 *                         databases (prefixing), SSL per domain (AutoSSL /
 *                         SSL/TLS Status), PHP version per domain (MultiPHP
 *                         Manager), shared account limits and how one site
 *                         slows the others (508, 500/503), and when to split
 *                         sites onto separate plans or a VPS.
 *
 * Linked, not repeated:
 *   - subdomain-vs-subdirectory, redirect-one-domain-to-another,
 *     connect-domain-to-website,
 *   - 508-resource-limit-is-reached,
 *     shared-hosting-vs-vps, inodes-explained, cpanel-beginners-guide,
 *     setup-business-email, free-ssl-setup, website-backup-strategy,
 *   - tutorials: log-in-to-cpanel, set-up-subdomain, point-your-domain,
 *     upload-website-files, create-a-database, create-an-email-account,
 *     read-your-resource-usage.
 *
 * External facts (checked 2026-12-24):
 *   - cPanel Domains interface: "create and manage multiple domains from a
 *     single cPanel account"; valid for version 140 onwards; Force HTTPS
 *     needs a valid certificate; subdomains created automatically appear under
 *     "Show Associated Domains" when an addon domain exists:
 *     docs.cpanel.net/cpanel/domains/domains/
 *   - Create a New Domain: Domain box; "Share document root" checkbox ("This
 *     setting is permanent"); deselect it for a separate document root, "This
 *     creates an addon domain"; Document Root box (only if the host enables
 *     it), cannot be outside public_html/; Subdomain box auto-filled; account
 *     has an addon domain limit; host enables Addon Domains / Aliases /
 *     Subdomains in Feature Manager:
 *     docs.cpanel.net/cpanel/domains/domains/create-a-new-domain/
 *   - Create an Email Account: "Use the Domain menu to select the domain";
 *     menu only appears with more than one domain:
 *     docs.cpanel.net/cpanel/email/create-an-email-account/
 *   - Database prefixing (account username + underscore) when the host
 *     enables it: docs.cpanel.net/cpanel/databases/manage-my-databases/
 *   - SSL/TLS Status monitors certificate status per domain, AutoSSL
 *     included/excluded filter, a domain that does not resolve is an AutoSSL
 *     problem example, CAA records can block issuance:
 *     docs.cpanel.net/cpanel/security/ssl-tls-status/
 *   - MultiPHP Manager: "manage the PHP version or pool option of any virtual
 *     host"; host can disable it:
 *     docs.cpanel.net/cpanel/software/multiphp-manager-for-cpanel/
 *   - CloudLinux: EP limit reached -> "error code 508"; PMEM reached -> kills
 *     processes in the LVE, "usually cause web server to serve 500 and 503
 *     errors": docs.cloudlinux.com/cloudlinuxos/limits/
 *     Limits are edited per user (Users tab) / per package:
 *     docs.cloudlinux.com/cloudlinuxos/lve_manager/
 *     The article does NOT claim Serverlys runs CloudLinux; it says "many
 *     cPanel hosts" and links the CloudLinux docs as the example.
 *
 * Serverlys facts and where they come from:
 *   - Websites per plan: Starter 1, Plus 7, Turbo and Business unlimited;
 *     memory 2/4/6/8 GB; ~10k/25k/50k/100k monthly visits; cPanel, free Auto
 *     SSL, free daily backups, free migration on every plan:
 *     src/data/pricing.ts (SITES, VISITS, MEMORY, INCLUDES).
 *   - Each site gets its own directory, database and SSL, drawing from the
 *     plan's resource pool (no per-site quota): src/data/faqs.ts ("Can I host
 *     multiple websites on one cloud plan?").
 *   - Upgrade any time, prorated: src/data/faqs.ts. Migration free, no limit
 *     on number of sites: src/data/faqs.ts.
 *   - VPS is coming soon, not orderable: src/app/(en)/vps-hosting/page.tsx +
 *     src/data/faqs.ts ("VPS and dedicated servers are not available yet").
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor disparaged, no invented stats.
 */
import type { Article } from "./types";

export const batch20261224Hosting: readonly Article[] = [
  {
    slug: "host-multiple-websites-on-one-hosting-account",
    title: "How to host multiple websites on one hosting account (addon domains, email, SSL and limits)",
    seoTitle: "Host multiple websites on one hosting account",
    description:
      "How to run several websites on one hosting plan: addon domains in cPanel, separate folders, email, databases and SSL per site, and when to split them up.",
    category: "Hosting",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "Most small business owners end up with more than one website sooner or later. A second brand, a landing page for a new service, a site for a side project, a booking site for a family member. The question is whether each one needs its own hosting plan, its own bill and its own login, or whether they can all live together on the plan you already pay for.",
      },
      {
        type: "p",
        text: "This guide explains how several sites share one hosting account, how to add a second site in cPanel today, how email, databases and SSL work for each domain, and the honest part most guides skip: what happens when one busy site starts slowing the others down, and when it is time to split them apart.",
      },
      {
        type: "h2",
        id: "can-you-host-multiple-websites-on-one-plan",
        text: "Can you host multiple websites on one hosting plan?",
      },
      {
        type: "p",
        text: "Yes, as long as your plan allows more than one website: you add each extra domain to the same account, give it its own folder (in cPanel this is called an addon domain), and each site then works independently with its own files, database, email addresses and SSL certificate. The only thing the sites share is the account's resources, such as memory and processing power, which is why the number of sites a plan allows matters less than how busy those sites are.",
      },
      {
        type: "p",
        text: "Check your plan first. Some entry plans, including our own Starter plan, allow a single website, and cPanel will not let you add another domain once the account's domain limit is reached. If your plan allows several, the steps below are the same for every extra site.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "In cPanel, open Domains, click Create a New Domain, type the new domain and untick \"Share document root\" so the site gets its own folder. Point the domain at your hosting, upload or install the site in that folder, create a database and email addresses for it, and confirm the SSL certificate is issued. Keep an eye on your Resource Usage page as you add sites.",
      },
      { type: "h2", id: "how-it-works", text: "How several websites live in one account" },
      {
        type: "p",
        text: "A hosting account is, underneath, a home folder on a server. Your first domain, the main domain, serves its files from `public_html`. When you add a second domain, the server is told: requests for this other domain should be answered from a different folder. That folder is called the domain's document root, and it is the whole trick. Two domains, two folders, two completely separate websites, one account.",
      },
      {
        type: "code",
        lang: "text",
        code: "/home/youraccount/\n  public_html/                  ← main domain (bluefinplumbing.example)\n    index.php\n    wp-content/\n    oakandember.example/       ← addon domain, its own website\n      index.php\n      wp-content/\n    book.bluefinplumbing.example/   ← subdomain, its own website\n  mail/                        ← mailboxes for every domain\n  logs/",
      },
      {
        type: "p",
        text: "Depending on the host and cPanel version, the default folder for a new domain may sit inside `public_html` (as above) or next to it. cPanel's documentation for [creating a new domain](https://docs.cpanel.net/cpanel/domains/domains/create-a-new-domain/) says a document root cannot be outside `public_html/` and that certain folder names, such as `mail`, `ssl` and `tmp`, are blocked. Whatever the path, keep one rule: never put one site's files loose in another site's folder. Each site gets a folder of its own and nothing else goes in it.",
      },
      {
        type: "p",
        text: "If cPanel itself is new to you, the [cPanel beginner's guide](/blog/cpanel-beginners-guide) walks through the main screens, and the [log in to cPanel](/tutorials/log-in-to-cpanel) tutorial gets you to the dashboard.",
      },
      {
        type: "h2",
        id: "addon-vs-subdomain-vs-alias",
        text: "Addon domain, subdomain, alias or redirect: which one do you need?",
      },
      {
        type: "p",
        text: "These four get mixed up constantly, and choosing the wrong one is the most common reason a second site shows the first site's homepage. The question to ask is: should this address show a different website, or the same one?",
      },
      {
        type: "table",
        head: ["What you want", "Use", "Example", "Own folder?"],
        rows: [
          ["A separate website on a different domain you own", "Addon domain", "oakandember.example", "Yes"],
          ["A separate section or app under a domain you already use", "Subdomain", "book.bluefinplumbing.example", "Yes"],
          ["The same website reachable at a second domain", "Alias (shares the document root)", "bluefin-plumbing.example showing the same site", "No, shares it"],
          ["Send visitors from one domain to another", "Redirect", "old-name.example → bluefinplumbing.example", "Not needed"],
        ],
      },
      {
        type: "p",
        text: "For most people asking how to host more than one website, the answer is the addon domain. A subdomain is better when the new site clearly belongs to the same business, like a booking system or a help center; our [subdomain vs subdirectory](/blog/subdomain-vs-subdirectory) guide covers that choice, and the [set up a subdomain](/tutorials/set-up-subdomain) tutorial shows the clicks. If you bought a second domain only to protect your brand or catch typos, you do not want a second website at all: a redirect is cleaner, and [redirecting one domain to another](/blog/redirect-one-domain-to-another) explains how to do it without hurting SEO.",
      },
      {
        type: "callout",
        title: "Where did the Addon Domains icon go?",
        text: "Older cPanel versions had separate Addon Domains and Aliases icons. Current versions do it all from one Domains screen: cPanel describes it as the place to \"create and manage multiple domains from a single cPanel account\". When you create a domain there and untick \"Share document root\", cPanel's documentation says plainly: \"This creates an addon domain.\" Leave it ticked and the new domain shows the same site as the main one.",
      },
      { type: "h2", id: "add-a-second-website-in-cpanel", text: "Step by step: add a second website in cPanel" },
      {
        type: "p",
        text: "These steps follow cPanel's current [Domains](https://docs.cpanel.net/cpanel/domains/domains/) interface. Your host may hide some options, so if a field described here is missing, it is a setting on their side, not something you did wrong.",
      },
      {
        type: "ol",
        items: [
          "**Make sure you own the domain.** Register it, or confirm you have access to the registrar where it lives. You will need to change its DNS in step 5.",
          "**Open Domains in cPanel** and click **Create a New Domain**. The screen also shows your account's quota status, which tells you whether the plan allows another site.",
          "**Type the domain** without www, for example `oakandember.example`. cPanel fills in the other boxes for you.",
          "**Untick \"Share document root\".** This is the step that makes it a separate website. cPanel warns that this setting is permanent, so decide before you save. Check the Document Root box (if your host shows it) and accept the suggested folder or pick a clear name, then click **Submit**.",
          "**Point the domain at your hosting.** At the registrar, either change the nameservers to the ones your host gave you, or add an A record with your hosting account's IP address. The [point your domain](/tutorials/point-your-domain) tutorial covers both, and [connecting a domain to a website](/blog/connect-domain-to-website) explains which to pick.",
          "**Put the website in its folder.** Upload the files to the new document root with File Manager or FTP ([upload website files](/tutorials/upload-website-files)), or, if you use a one-click installer, pick the new domain and install at its root rather than in a subfolder.",
          "**Create a database, email addresses and check SSL** for the new domain, as described in the next section.",
          "**Test it** once DNS has updated: visit the domain with and without www, on mobile data as well as your office Wi-Fi, and check the padlock in the address bar.",
        ],
      },
      {
        type: "p",
        text: "One quirk worth knowing: cPanel automatically creates associated subdomains for addon domains (something like `oakandember.bluefinplumbing.example`), which you can see with **Show Associated Domains** on the Domains page. It is how the feature works internally and is nothing to worry about, but it can mean the addon site is also reachable at that address. If you notice it in search results, a redirect from that subdomain to the real domain fixes it.",
      },
      { type: "h2", id: "email-databases-ssl-per-site", text: "Email, databases and SSL for each website" },
      {
        type: "p",
        text: "Each site on the account gets its own set of these, but they all live in the same cPanel. Name things clearly from day one, because six months later you will not remember which `wp_3` belongs to which site.",
      },
      { type: "h3", text: "Email for each domain" },
      {
        type: "p",
        text: "Once a domain is on your account, you can create mailboxes for it. cPanel's [Create an Email Account](https://docs.cpanel.net/cpanel/email/create-an-email-account/) screen tells you to \"use the Domain menu to select the domain\" for the new address; that menu only appears once the account has more than one domain. So `hello@oakandember.example` and `office@bluefinplumbing.example` can sit side by side in the same account. The mail only arrives if the domain's MX record points to your hosting, which happens automatically when you use the host's nameservers. If the domain's email is on Google Workspace or Microsoft 365 instead, leave those MX records alone. The [create an email account](/tutorials/create-an-email-account) tutorial and our [business email guide](/blog/setup-business-email) go further.",
      },
      { type: "h3", text: "A database per site" },
      {
        type: "p",
        text: "Give every site its own database and its own database user, even when two sites use the same software. Never let two WordPress installs share one database user: if one site's password leaks, the other site's data goes with it. cPanel's [database documentation](https://docs.cpanel.net/cpanel/databases/manage-my-databases/) explains that when the host enables prefixing, every database and user name starts with your account username and an underscore, so `youraccount_oak` and `youraccount_bluefin` are easy to tell apart. See [create a database](/tutorials/create-a-database) for the steps.",
      },
      { type: "h3", text: "An SSL certificate for each domain" },
      {
        type: "p",
        text: "Every domain needs its own certificate, and on most cPanel hosts AutoSSL issues it for free once the domain points at the server. Check **SSL/TLS Status** in cPanel: cPanel's [SSL/TLS Status documentation](https://docs.cpanel.net/cpanel/security/ssl-tls-status/) describes it as the place to \"monitor the SSL certificate status of your domains\", and gives a domain that does not resolve to the server as a typical AutoSSL problem. So if the padlock is missing on a new addon domain, the usual cause is DNS that has not finished updating, or a CAA record at the registrar that does not allow the certificate authority. Once the certificate is issued, turn on the Force HTTPS redirect for that domain on the Domains page. More detail in our [free SSL setup guide](/blog/free-ssl-setup).",
      },
      { type: "h3", text: "A PHP version per site" },
      {
        type: "p",
        text: "Sites on one account do not have to run the same PHP version. cPanel's [MultiPHP Manager](https://docs.cpanel.net/cpanel/software/multiphp-manager-for-cpanel/) lets you \"manage the PHP version or pool option of any virtual host\", which in practice means you can move a modern site to a newer PHP version while an older site you have not updated yet stays where it is. Treat that as a short-term bridge, not a permanent home for the old site.",
      },
      { type: "h2", id: "one-site-slows-the-others", text: "Shared resources: when one site slows the others down" },
      {
        type: "p",
        text: "Here is the trade-off of putting everything on one plan. The websites are separate, but the resources are not. Memory, processing power, the number of requests the account can handle at the same moment and the number of files it can hold usually belong to the account as a whole. On many cPanel hosts these limits are enforced by CloudLinux, whose [LVE Manager documentation](https://docs.cloudlinux.com/cloudlinuxos/lve_manager/) shows limits being set per user account or per hosting package, not per website.",
      },
      {
        type: "p",
        text: "In practice that means a traffic spike, a bot hammering a login page or a badly written plugin on one site uses up headroom the other sites needed. According to CloudLinux's [limits documentation](https://docs.cloudlinux.com/cloudlinuxos/limits/), hitting the concurrent-request limit makes the web server return \"error code 508\", and hitting the memory limit kills processes, which \"will usually cause web server to serve 500 and 503 errors\". Those errors appear on whichever site a visitor happens to load, not only on the site causing the trouble.",
      },
      {
        type: "p",
        text: "Sound familiar? You get an email that your main business site was down for a few minutes, you look, and it is fine. The real cause turns out to be the old hobby blog on the same account, being crawled by a bot at the same time every night.",
      },
      { type: "h3", text: "How to spot it and what to do" },
      {
        type: "ul",
        items: [
          "**Read the Resource Usage page.** If your host has it in cPanel, it shows which limit was hit and when. Our [read your resource usage](/tutorials/read-your-resource-usage) tutorial explains every column, and the [508 resource limit guide](/blog/508-resource-limit-is-reached) covers the fixes in depth.",
          "**Match the times to a site.** Compare the fault times with each site's access log or analytics. A spike on one domain at the moment of the faults is your culprit.",
          "**Cache every site.** A cached page costs the server almost nothing to serve, so caching all sites, not only the main one, is the single biggest help.",
          "**Block the bots.** Repeated requests to login pages or the same URL are usually automated traffic you can block.",
          "**Retire what you do not need.** Old test installs and abandoned sites still use files, still get attacked and still need updates. Back them up and delete them. Thousands of small cache and session files also count towards the account's file limit, explained in [inodes explained](/blog/inodes-explained).",
        ],
      },
      { type: "h2", id: "when-to-split-sites", text: "When to split websites onto separate plans or a VPS" },
      {
        type: "p",
        text: "One account for several sites is the right call for most owners: one bill, one login, one place to look. But there are situations where keeping everything together costs more than it saves.",
      },
      {
        type: "table",
        head: ["Situation", "Keep together?", "Why"],
        rows: [
          ["Several small sites for one business (main site, landing pages, a booking subdomain)", "Yes", "Low traffic, same owner, easiest to manage"],
          ["One site regularly hits the account's limits", "Split or upgrade", "It takes headroom from every other site"],
          ["An online store next to hobby or test sites", "Split", "Checkout should not depend on a forgotten blog"],
          ["Sites you build or manage for clients", "Usually split", "Separate billing, separate access, easy hand-over"],
          ["A site with sensitive data or its own compliance needs", "Split", "Keep it isolated from everything else"],
          ["Needs root access, a custom server stack or software cPanel does not run", "Move to a VPS", "Shared hosting accounts do not give server-level control"],
        ],
      },
      {
        type: "p",
        text: "Security is the reason people underestimate. In a standard cPanel setup, every website in the account runs as the same account user, so if malware gets into one outdated site, it can usually read and change the files of every other site in that account. That is a strong argument for keeping every site updated, and for not parking a site you have stopped maintaining next to the one that pays your bills. A good [backup strategy](/blog/website-backup-strategy) matters more, not less, when one account holds several sites.",
      },
      {
        type: "p",
        text: "For client work, separate accounts also make the eventual goodbye simple: when a client moves on, you hand over their account instead of untangling their files, database and mailboxes from yours. If you are deciding between a bigger shared plan and a VPS, [shared hosting vs VPS](/blog/shared-hosting-vs-vps) lays out the trade-offs.",
      },
      { type: "h2", id: "multiple-websites-on-serverlys", text: "Hosting several websites on Serverlys" },
      {
        type: "p",
        text: "On Serverlys [cloud hosting](/hosting), the number of websites is printed on every plan: Starter covers 1 website, Plus covers 7, and Turbo and Business cover unlimited websites. Every plan includes cPanel, a free Auto SSL certificate and free daily backups, so the steps in this guide work in your own account. Each site gets its own directory, database and SSL certificate, and all of them draw from the plan's shared resource pool rather than a fixed share per site, which is why the plans also list memory (2 GB on Starter up to 8 GB on Business) and the monthly visits each tier is sized for.",
      },
      {
        type: "p",
        text: "If you outgrow your plan as you add sites, you can upgrade at any time and the change is prorated to your billing cycle. Moving several sites from another host? Our [free website migration](/migrations) has no limit on how many sites you bring. VPS hosting is not available yet, so if a project needs root access today, a website plan is not the right fit for it.",
      },
      {
        type: "image",
        src: "/blog/plans/hosting-plans.webp",
        alt: "Serverlys cloud hosting plan cards: Starter Cloud for 1 website with 2 GB RAM, Plus Cloud for 7 websites with 4 GB, Turbo Cloud and Business Cloud for unlimited websites with 6 GB and 8 GB.",
        w: 1408,
        h: 1749,
        caption: "Serverlys cloud hosting plans as of December 2026. Check [serverlys.com/hosting](/hosting) for current pricing.",
        href: "/hosting",
      },
      {
        type: "p",
        text: "Not sure whether your sites belong together on one plan? [Contact support](/support) by email or chat, tell us what you run, and we will tell you honestly whether one account or separate ones makes more sense.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What is an addon domain?" },
      {
        type: "p",
        text: "An addon domain is an extra domain on your hosting account that shows its own, separate website from its own folder. In current cPanel versions you create one on the Domains page by adding a domain and unticking \"Share document root\".",
      },
      { type: "h3", text: "Do I need a separate domain for each website?" },
      {
        type: "p",
        text: "Not necessarily. A second website can live on a subdomain of a domain you already own, such as `shop.yourbusiness.example`. You only need a new domain when the site should have its own name.",
      },
      { type: "h3", text: "Will a second website slow down my first one?" },
      {
        type: "p",
        text: "Only if it uses a lot of the account's resources. A small, cached site adds very little. A busy store, a site under bot attack or one with a heavy plugin can use the memory and request slots your main site needs, and then both sites slow down or show errors.",
      },
      { type: "h3", text: "Can each website have its own email addresses?" },
      {
        type: "p",
        text: "Yes. Once a domain is added to the account, you choose it from the Domain menu when you create an email account in cPanel, and its mail arrives as long as the domain's MX record points to your hosting.",
      },
      { type: "h3", text: "Can I move an addon domain to its own hosting account later?" },
      {
        type: "p",
        text: "Yes. Copy the site's folder and database to the new account, recreate its email addresses (and move the mail), then update the domain's DNS. It is a normal website migration, just between two accounts.",
      },
      { type: "h3", text: "Is it bad for SEO to host several sites on one account?" },
      {
        type: "p",
        text: "Search engines judge each site on its own content and links, and sharing a hosting account is normal. What can hurt is slowness or errors caused by an overloaded account, so watch your resource usage as you add sites.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Check how many websites your plan allows, then decide for each new address whether it is a separate website (addon domain), part of an existing one (subdomain) or just a second name (alias or redirect). Add it on the Domains page with \"Share document root\" unticked, point the DNS, and give the site its own database, mailboxes and SSL. After a week, open Resource Usage and see how the account is coping with everything together.",
      },
    ],
  },
];
