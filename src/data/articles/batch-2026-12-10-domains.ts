/**
 * One article published 2026-12-10 (Domains).
 *
 *   · redirect-one-domain-to-another
 *                         "redirect domain to another domain", "domain
 *                         forwarding", "301 redirect domain cpanel",
 *                         "forward domain with https", "redirect old domain
 *                         to new domain", "point second domain to main
 *                         website". Why owners send extra domains (.net,
 *                         typos, an old brand) to one main address; 301 vs
 *                         302; the three working methods (cPanel Redirects
 *                         after adding the domain under Domains → Create A New
 *                         Domain, an .htaccess rule that keeps the path and
 *                         handles www/https in one hop, registrar domain
 *                         forwarding and its limits: often no HTTPS, masking
 *                         is bad for SEO); why DNS alone (a CNAME) is not a
 *                         redirect; SSL on the old domain; page-to-page
 *                         redirects for a rebrand; checking with curl -I;
 *                         mistakes (chains, loops, forgetting MX). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. cPanel labels are presented
 *                         with a "may vary by version" caveat.
 *                         Linked, not repeated: htaccess-redirects (general
 *                         .htaccess redirect syntax), too-many-redirects-error
 *                         (fixing loops), dns-records-explained (A, CNAME,
 *                         MX), connect-domain-to-website (pointing a domain
 *                         at hosting), free-ssl-setup (certificates),
 *                         domain-name-seo (choosing the main name); tutorials
 *                         change-wordpress-site-url (WordPress side of a
 *                         rebrand), set-up-email-forwarding, log-in-to-cpanel.
 *
 * Serverlys facts come from:
 *   - src/data/pricing.ts, INCLUDES: "FREE cPanel", "FREE Auto SSL
 *     Certificate".
 *   - src/app/(en)/free-ssl/_content.ts: hosting certificates come from cPanel
 *     AutoSSL (Let's Encrypt, DV, renewed automatically); "Every plan issues
 *     and renews SSL for all of your domains"; issuance needs the domain's DNS
 *     to point at the hosting server first.
 *   - src/data/tutorials/domains.ts (set-up-subdomain): cPanel → Domains →
 *     Domains with a Create A New Domain button and an option to share the
 *     document root with the main domain; with the Serverlys nameservers
 *     (ns1/ns2.serverlys.com) cPanel adds the DNS record itself; SSL/TLS
 *     Status and Run AutoSSL.
 *   - src/data/tutorials/security.ts (force-https): Domains page has a Force
 *     HTTPS Redirect switch per domain, which works once a valid certificate
 *     is in place.
 *   - src/data/articles/batch-2026-11-29.ts (fix-404-errors-broken-links):
 *     cPanel Domains → Redirects with Type Permanent (301) and "Redirects to".
 *   - src/app/(en)/domain-name/_content.ts: a registered domain name cannot be
 *     changed; register a new one and redirect the old one to it.
 * No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261210Domains: readonly Article[] = [
  {
    slug: "redirect-one-domain-to-another",
    title: "How to redirect one domain to another (301, with HTTPS)",
    seoTitle: "How to redirect a domain to another domain (301 + HTTPS)",
    description:
      "Send yourbrand.net, a typo or an old brand name to your main website with a permanent 301 redirect that keeps HTTPS working and your search rankings intact.",
    category: "Domains",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "Most businesses end up owning more than one domain: the .net you bought so nobody else could, a common misspelling, or the old name from before a rebrand that is still on vans, cards and years of links. None of them should show a parking page, an error or a second copy of your site. They should all land on the one website you maintain.",
      },
      {
        type: "p",
        text: "This guide covers which redirect to use, the three ways to set one up, keeping HTTPS working on the extra domains, checking the result, and the mistakes that quietly cost visitors and rankings.",
      },
      {
        type: "h2",
        id: "how-to-redirect-a-domain",
        text: "How do you redirect one domain to another?",
      },
      {
        type: "p",
        text: "You point the extra domain at a web server and tell that server to answer every request with a **301 (permanent) redirect** to the same page on your main domain. On cPanel hosting you add the extra domain to your account, then create the redirect under **Domains → Redirects** or with a few lines in the `.htaccess` file; your domain registrar's \"domain forwarding\" is a simpler alternative with some limits.",
      },
      {
        type: "p",
        text: "Whichever method you pick, a good domain redirect does three things: it is permanent (301), it keeps the rest of the address so `oldname.com/contact` lands on `yourbrand.com/contact` rather than the home page, and it works over `https://` without a browser warning.",
      },
      { type: "h2", id: "why-redirect", text: "Why redirect extra domains at all?" },
      {
        type: "ul",
        items: [
          "**Typos and look-alikes.** People mistype names, and a misspelled domain that goes nowhere is a lost visitor. If you own the common misspellings, send them home.",
          "**Protecting your brand.** Owning the .net, .co or your country's extension stops someone else using them. A redirect makes those names useful instead of just parked.",
          "**A rebrand or a new domain.** You cannot change a domain name once it is registered, so a new name means a new domain. The old one needs to keep working, and keep passing visitors and search value to the new one, for years.",
        ],
      },
      {
        type: "p",
        text: "What you should not do is show the same website on several domains without a redirect. Search engines see duplicate copies and your links get split between them. Pick one main domain and redirect the others to it. If you are still deciding which name should be the main one, our guide to [domain names and SEO](/blog/domain-name-seo) helps.",
      },
      { type: "h2", id: "301-vs-302", text: "301 vs 302: which redirect to use" },
      {
        type: "table",
        head: ["", "301 Moved Permanently", "302 Found (temporary)"],
        rows: [
          ["What it tells browsers and Google", "This address has moved for good", "This address is elsewhere for now; come back later"],
          ["Search rankings", "Google treats the new address as the one to show and consolidates signals onto it", "Google may keep the old address in results"],
          ["Use it for", "Extra domains, typo domains, a rebrand", "A short campaign or a temporary maintenance page"],
        ],
      },
      {
        type: "p",
        text: "For redirecting a domain, use a **301**. Browsers remember 301s, so if you fix a wrong one, test the fix in a private window.",
      },
      { type: "h2", id: "dns-is-not-a-redirect", text: "A DNS record alone does not redirect" },
      {
        type: "p",
        text: "A common first attempt is to add a **CNAME** record so `oldname.com` \"points to\" `yourbrand.com`. That does not redirect anything. DNS only tells a browser which server to connect to; it never changes the address in the address bar. The server still receives a request for `oldname.com` and shows the wrong site, an error or a certificate warning.",
      },
      {
        type: "p",
        text: "DNS only gets the visitor to a server; your hosting or your registrar's forwarding service then has to send the redirect. Our guide to [DNS records](/blog/dns-records-explained) explains what A and CNAME records do, and [connecting a domain to your website](/blog/connect-domain-to-website) covers pointing a domain at your hosting.",
      },
      { type: "h2", id: "cpanel", text: "Method 1: redirect a domain in cPanel" },
      {
        type: "p",
        text: "If your website is on cPanel hosting, this is the cleanest route: the redirect runs on your own server and the extra domain can get a certificate like your main one. The exact labels depend on your cPanel version and theme, so look for the nearest match if yours differ.",
      },
      { type: "h3", text: "Step 1: add the extra domain to your hosting" },
      {
        type: "ol",
        items: [
          "Point the extra domain at your hosting. The simplest way is to give it the same nameservers as your main domain, at the registrar where you bought it.",
          "Log in to cPanel and open **Domains → Domains**, then click **Create A New Domain**. (Older cPanel versions have separate **Aliases** (once called Parked Domains) and **Addon Domains** pages instead.)",
          "Type the extra domain, for example `yourbrand.net`.",
          "Decide whether it should **share the document root** with your main domain. Sharing makes it an alias that shows the same folder, which is fine for a typo or a .net. For an old brand where you will redirect individual pages, untick it so the domain gets its own empty folder; that keeps its redirect rules separate from your main site.",
          "Click **Submit**.",
        ],
      },
      { type: "h3", text: "Step 2: create the redirect" },
      {
        type: "ol",
        items: [
          "Open **Domains → Redirects**.",
          "Set **Type** to **Permanent (301)**.",
          "Choose the extra domain from the list and leave the path box after it empty, so the whole domain redirects.",
          "In **Redirects to**, type your main address in full, for example `https://yourbrand.com/`.",
          "Under the www option, choose **Redirect with or without www.** so both `yourbrand.net` and `www.yourbrand.net` are covered.",
          "Tick **Wild Card Redirect** if it is offered. That keeps the rest of the address, so `yourbrand.net/menu` goes to `yourbrand.com/menu` instead of the home page.",
          "Click **Add**. cPanel writes the rule into the domain's `.htaccess` file for you.",
        ],
      },
      { type: "h2", id: "htaccess", text: "Method 2: redirect a domain with .htaccess" },
      {
        type: "p",
        text: "Writing the rule yourself gives you full control, and it lets you handle the domain, `www` and `https` in a single hop. Open **File Manager** in cPanel, turn on showing hidden files, and edit the `.htaccess` file in the folder the extra domain uses. Put these lines at the very top, above anything WordPress or a plugin added, and replace the example names with yours:",
      },
      {
        type: "code",
        lang: "apache",
        code: "RewriteEngine On\n\n# 1. Every extra domain, with or without www, goes to the same page on the main domain\nRewriteCond %{HTTP_HOST} ^(www\\.)?(yourbrand\\.net|yourbrnad\\.com|oldname\\.com)$ [NC]\nRewriteRule ^(.*)$ https://yourbrand.com/$1 [R=301,L]\n\n# 2. The main domain itself: force https and drop www, in one redirect\nRewriteCond %{HTTPS} off [OR]\nRewriteCond %{HTTP_HOST} ^www\\. [NC]\nRewriteRule ^(.*)$ https://yourbrand.com/$1 [R=301,L]",
      },
      {
        type: "p",
        text: "The `$1` carries the path across, and the query string (the part after `?`) is kept automatically. If your main site uses `www.yourbrand.com`, write that in both rules and change the second condition to `^yourbrand\\.com$`. Every visitor should reach the final address in **one** redirect.",
      },
      {
        type: "callout",
        title: "Behind a CDN? Check before forcing https",
        text: "If a CDN or proxy sits in front of your site and handles the secure connection, your server may see every visit as plain http. The `%{HTTPS} off` rule then redirects forever. If that happens, remove rule 2 and turn on https forcing in the CDN instead. Our [too many redirects](/blog/too-many-redirects-error) guide walks through finding and fixing a loop.",
      },
      {
        type: "p",
        text: "For more `.htaccess` patterns, such as single pages, folders and temporary redirects, see [how to create redirects in .htaccess](/blog/htaccess-redirects).",
      },
      { type: "h2", id: "registrar-forwarding", text: "Method 3: domain forwarding at your registrar" },
      {
        type: "p",
        text: "Many registrars offer **domain forwarding** (sometimes called URL forwarding or URL redirect) in the domain's settings. The registrar points the domain at its own forwarding server, which is handy when the domain is not on any hosting. Check three things first:",
      },
      {
        type: "ul",
        items: [
          "**Does it work over HTTPS?** Some forwarding services only answer on `http://`, so anyone who opens `https://oldname.com` gets a warning or an error instead of the redirect.",
          "**Is it a real 301?** Pick the permanent option and confirm it with a redirect checker; some services default to temporary.",
          "**Does it keep the path?** Some forwarders send every address to your home page, which wastes an old brand's links to specific pages.",
        ],
      },
      {
        type: "callout",
        title: "Avoid masked or frame forwarding",
        text: "\"Masked\" or \"stealth\" forwarding keeps the old domain in the address bar and shows your site inside a frame. Search engines see an empty page on the old domain, links and bookmarks point at the wrong address, and many sites refuse to load inside a frame. Use a normal 301 forward instead.",
      },
      { type: "h2", id: "https-on-the-old-domain", text: "Make sure HTTPS works on the old domain" },
      {
        type: "p",
        text: "This is the step most redirects get wrong. When someone visits `https://oldname.com`, the browser first sets up a secure connection for **oldname.com** and only then receives the redirect. Without a valid certificate for that name, the visitor sees a privacy warning and the redirect never runs. Old links and search results usually use https, so this matters.",
      },
      {
        type: "ul",
        items: [
          "On cPanel hosting, once the extra domain points at your server, AutoSSL can issue it a free certificate, including its `www` version. Check it under **SSL/TLS Status**, and click **Run AutoSSL** if you do not want to wait for the next automatic run.",
          "With registrar forwarding, check whether the forwarding service covers https at all. If it does not, moving the domain onto your hosting (method 1 or 2) is the reliable fix.",
        ],
      },
      {
        type: "p",
        text: "Our guide to [setting up free SSL](/blog/free-ssl-setup) explains how certificates are issued and what to check when one fails.",
      },
      { type: "h2", id: "rebrand", text: "Moving to a new brand name: redirect page to page" },
      {
        type: "p",
        text: "For a typo or a .net, sending everything to the matching path is enough. For a rebrand, your pages may also have new addresses. Sending every old link to the new home page wastes them, and Google tends to treat a redirect to an unrelated page like a missing page. Instead:",
      },
      {
        type: "ol",
        items: [
          "**List the old pages that matter**: the ones with visits, links or search traffic (your analytics and Google Search Console show them).",
          "**Map each one to its closest new page**, and put those page-by-page rules above the catch-all, as below.",
          "**Keep the old domain registered and the redirects in place for years.** If the old name lapses, someone else can register it.",
          "**Tell Google.** In Search Console, the Change of Address tool on the old domain's property tells Google about the move.",
        ],
      },
      {
        type: "code",
        lang: "apache",
        code: "# In the old domain's own .htaccess (its own folder, not shared with the new site)\nRewriteEngine On\nRewriteRule ^services/boiler-repair/?$ https://newname.com/heating/boiler-repair [R=301,L]\nRewriteRule ^about-us/?$ https://newname.com/about [R=301,L]\n\n# Everything else: same path on the new domain\nRewriteRule ^(.*)$ https://newname.com/$1 [R=301,L]",
      },
      {
        type: "p",
        text: "This version needs no domain conditions because it lives in the old domain's own folder. If you shared the document root instead, each rule would need its own `RewriteCond %{HTTP_HOST}` line above it, since a condition only applies to the single rule that follows it. If the site runs WordPress, the tutorial on [changing your WordPress site URL](/tutorials/change-wordpress-site-url) covers updating the site itself in a safe order.",
      },
      { type: "h2", id: "check-the-redirect", text: "How to check your domain redirect works" },
      {
        type: "p",
        text: "Test from outside your usual browser, which may remember earlier redirects. An online redirect checker shows every hop and its status code. On a Mac or Linux computer (and in recent Windows versions), `curl` in a terminal does the same:",
      },
      {
        type: "code",
        lang: "bash",
        code: "curl -I https://oldname.com/contact\n# Look for:\n# HTTP/2 301\n# location: https://yourbrand.com/contact\n\n# Follow every hop to the end:\ncurl -sIL http://www.oldname.com/contact | grep -iE '^(HTTP|location)'",
      },
      {
        type: "p",
        text: "Run the check for all four versions of each extra domain: `http://` and `https://`, with and without `www`. Each should show one 301 straight to the final https address, then a 200. Test a deep link too, not just the home page.",
      },
      { type: "h2", id: "mistakes", text: "Common domain redirect mistakes" },
      {
        type: "table",
        head: ["Mistake", "What goes wrong", "Fix"],
        rows: [
          ["Redirect chains", "http://oldname.com → https://oldname.com → yourbrand.com → https://www.yourbrand.com: each hop is slower and some links lose value", "Send every version straight to the final address in one 301"],
          ["Redirect loops", "Two rules send visitors back and forth until the browser stops with \"too many redirects\"", "Check for a CDN forcing https, duplicate rules, or the main domain redirecting to itself"],
          ["Everything to the home page", "Old deep links land on the home page and are treated like missing pages", "Keep the path, and map renamed pages one by one"],
          ["No certificate on the old domain", "https visitors see a privacy warning instead of being redirected", "Get the extra domain a valid certificate before you test"],
          ["Forgetting email", "Moving the old domain's DNS drops its MX records and mail to old addresses bounces", "Recreate the MX records, or set up forwarders, before switching"],
        ],
      },
      {
        type: "p",
        text: "A website redirect does nothing for email: `info@oldname.com` still depends on the old domain's MX records. Before you change the old domain's nameservers or switch on registrar forwarding, make sure its mail still arrives somewhere, for example with a forwarder to your new address. The tutorial on [setting up email forwarding](/tutorials/set-up-email-forwarding) shows how.",
      },
      { type: "h2", id: "serverlys", text: "Redirecting domains on Serverlys" },
      {
        type: "p",
        text: "Every Serverlys hosting plan includes cPanel and a free AutoSSL certificate, so methods 1 and 2 above work as described. If your extra domain uses the Serverlys nameservers (`ns1.serverlys.com` and `ns2.serverlys.com`), cPanel creates its DNS records when you add it under **Domains → Domains → Create A New Domain**; if its DNS is managed elsewhere, point it at your server first. Once it points at your hosting, AutoSSL issues and renews its certificate automatically; the [free SSL](/free-ssl) page explains how that works.",
      },
      {
        type: "p",
        text: "The Domains page also has a **Force HTTPS Redirect** switch per domain, which works once a valid certificate is in place; add the domain-to-domain redirect under **Domains → Redirects**. New to cPanel? [This tutorial](/tutorials/log-in-to-cpanel) shows how to log in.",
      },
      {
        type: "p",
        text: "If you are rebranding, you can [register the new domain](/domain-name) alongside the old one and keep both in the same account. And if a redirect is not behaving, [contact support](/support) with the domain and the address you are testing, and we will help you find which rule is answering.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Will redirecting a domain hurt my SEO?" },
      {
        type: "p",
        text: "Not if you use a 301 that keeps the path and goes straight to the final address. That is the standard way to tell search engines a site has moved. What does hurt is masked forwarding, redirecting everything to the home page, long chains, or showing the same site on several domains without any redirect.",
      },
      { type: "h3", text: "Can I forward a domain with HTTPS?" },
      {
        type: "p",
        text: "Yes, but only if the server answering for the old domain has a valid certificate for it. On cPanel hosting, add the domain to your account and let AutoSSL cover it. With registrar forwarding, check that the service supports https; if it only works on http, visitors using https links get a warning instead of the redirect.",
      },
      { type: "h3", text: "How long should I keep the redirect from an old domain?" },
      {
        type: "p",
        text: "As long as people might still use the old address: in practice, years. Old links, printed materials and bookmarks keep sending visitors, and letting the old domain expire means someone else could register it. Keep it renewed and the redirect in place.",
      },
    ],
  },
];
