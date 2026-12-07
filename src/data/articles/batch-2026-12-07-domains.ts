/**
 * One article published 2026-12-07 (Domains).
 *
 *   · connect-domain-to-website
 *                         "how to connect a domain to a website", "point
 *                         domain to hosting", "domain bought at one company,
 *                         hosting at another". The overview a beginner needs
 *                         before the hands-on tutorial: the two methods
 *                         (nameservers vs A record + www CNAME), how to pick,
 *                         the email/MX trap, propagation and SSL afterwards.
 *                         The question is the first H2 and is answered in its
 *                         first two sentences. The click-by-click steps live
 *                         in /tutorials/point-your-domain (and
 *                         change-nameservers, add-a-or-cname-record,
 *                         lower-ttl-before-migration), so they are linked,
 *                         not repeated; nameservers-explained,
 *                         dns-records-explained and dns-propagation-explained
 *                         are linked for the theory.
 *
 * Serverlys facts come from src/data/tutorials/domains.ts (nameservers
 * ns1/ns2.serverlys.com, IP in the welcome email and cPanel General
 * Information, AutoSSL needs DNS pointed first, Domains → Domain portfolio).
 * Example IP is from the documentation range 203.0.113.0/24. External tools:
 * none beyond our own /dns-propagation-checker and /whois-lookup. No invented
 * stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261207Domains: readonly Article[] = [
  {
    slug: "connect-domain-to-website",
    title: "How to connect a domain to your website (even if they are with different companies)",
    seoTitle: "How to connect a domain to your website",
    description:
      "Connect a domain to your website by changing its nameservers or its A record. Here is how to choose, how long it takes, and how to keep your email working.",
    category: "Domains",
    published: "2026-12-07",
    body: [
      {
        type: "p",
        text: "You bought a domain name. You have a website, or hosting ready for one. But when you type the domain into a browser, you see a parking page, an error, or nothing at all. That is normal: a domain and a website are two separate things, and until you connect them, the internet has no idea they belong together.",
      },
      {
        type: "p",
        text: "Connecting them is a one-time job that takes a few minutes of work and some waiting. This guide explains the two ways to do it, how to choose between them, what to do when your domain and your hosting are with different companies, and the one mistake that quietly breaks business email.",
      },
      {
        type: "h2",
        id: "how-to-connect-a-domain",
        text: "How do I connect my domain name to my website?",
      },
      {
        type: "p",
        text: "You connect a domain to a website by changing its DNS settings at the company where you bought the domain, so that it points to the server where your website is hosted. There are two ways to do that: change the domain's **nameservers** to your hosting company's, or keep the nameservers and change the domain's **A record** to your server's IP address.",
      },
      {
        type: "p",
        text: "Either way, the change then spreads across the internet over the next few hours, and once it has, you switch on SSL so the site opens with a padlock. If you are new to the difference between the two products, [domain vs hosting](/blog/domain-vs-hosting) explains it in one page.",
      },
      { type: "h2", id: "before-you-start", text: "Before you start: three things to find" },
      {
        type: "ol",
        items: [
          "**Where your domain is registered.** This is your registrar, the company you pay each year for the name. If you are not sure, our [WHOIS lookup](/whois-lookup) shows it, and [where is my domain registered](/blog/where-is-my-domain-registered) explains how to read the result.",
          "**Where your website is hosted.** Your hosting company gives you either two nameservers (they look like ns1.examplehost.com) or an IP address (four numbers, such as 203.0.113.25). Both are usually in your welcome email.",
          "**Whether you use email on the domain.** If you or your staff have addresses like name@yourbusiness.com, write down where that email is hosted. You will need this later.",
        ],
      },
      { type: "h2", id: "two-methods", text: "The two ways to connect a domain" },
      { type: "h3", text: "Option 1: change the nameservers" },
      {
        type: "p",
        text: "Nameservers decide which company holds your domain's address book, called the DNS zone. When you change them to your hosting company's nameservers, you hand the whole address book over to your host. From then on, your website, email and every other record for the domain are managed in your hosting account, not at the registrar.",
      },
      {
        type: "p",
        text: "This is the simplest choice for most people, because the host sets up the website records for you. The catch is that any record you had at the old place, especially email records, does not come with you automatically. Our guide to [nameservers](/blog/nameservers-explained) explains what they are in more detail.",
      },
      { type: "h3", text: "Option 2: change the A record (and the www record)" },
      {
        type: "p",
        text: "Here you leave the nameservers where they are and edit just one or two entries in the existing address book. The **A record** for your bare domain (shown as @) points to your server's IP address. Then a **CNAME record** for www points to your domain, so both yourbusiness.com and www.yourbusiness.com open the same site.",
      },
      {
        type: "p",
        text: "This touches only the website. Your email, and anything else already set up, stays exactly where it is. It is the safer choice when email is hosted somewhere else, such as Google Workspace or Microsoft 365. For what each record type does, see [DNS records explained](/blog/dns-records-explained).",
      },
      {
        type: "table",
        head: ["", "Change nameservers", "Change A record + www CNAME"],
        rows: [
          ["What moves", "The whole DNS zone, to your host", "Only the website"],
          ["Where you edit later", "Your hosting account", "Wherever DNS is managed today"],
          ["Email", "Must be recreated at the new host", "Stays as it is"],
          ["Best for", "Everything (site and email) at one host", "Email hosted elsewhere, or other services you want to keep"],
          ["Difficulty", "Easiest: paste two names", "Easy: edit two records"],
        ],
      },
      {
        type: "callout",
        title: "Pick one, not both",
        text: "If you change the nameservers, the A record at your old registrar stops mattering, because the internet no longer reads that address book. Edit records in the place your nameservers point to, or your changes will seem to do nothing.",
      },
      {
        type: "h2",
        id: "different-companies",
        text: "Domain at one company, hosting at another",
      },
      {
        type: "p",
        text: "This is the most common setup, and it works perfectly well. You do not need to move the domain to your hosting company to use it there. The registrar keeps the registration and the renewals; you only change where the domain points.",
      },
      {
        type: "ol",
        items: [
          "**Add the domain to your hosting account.** The server has to expect the domain, or it will not know which site to show. Usually this happens when you sign up with that domain; for an extra site, add it in cPanel under Domains.",
          "**Log in at your registrar.** Open the domain's settings and look for a section called Nameservers, DNS or DNS management.",
          "**Make the change.** Either replace the nameservers with the two your host gave you, or edit the A record for @ to your host's IP address and add or edit the www CNAME.",
          "**Save, then wait.** The change starts spreading right away, but it is not instant. See the next section.",
        ],
      },
      {
        type: "p",
        text: "Some people prefer to have everything in one place and move the domain itself. That is a [domain transfer](/blog/domain-transfer-guide), a separate process that changes who you pay for renewals. It is optional and you can do it later; connecting the domain does not require it.",
      },
      { type: "h2", id: "email-mx-records", text: "Do not break your email" },
      {
        type: "p",
        text: "This is the mistake that catches the most businesses. Email for your domain is controlled by **MX records** (plus some TXT records that prove your email is genuine). They live in the same DNS zone as the website records.",
      },
      {
        type: "p",
        text: "If you change nameservers, you are switching to a brand-new zone at your host. If your email is hosted somewhere else and the MX and TXT records are not copied into the new zone, the website comes up fine, but email silently stops arriving. Often nobody notices for a day or two.",
      },
      {
        type: "ul",
        items: [
          "**Before changing anything**, take a screenshot of every DNS record you have now, especially MX, TXT and CNAME.",
          "**If you change nameservers**, recreate those email records in your new host's zone editor before or right after you switch.",
          "**If your email is with Google Workspace or Microsoft 365** and you do not want to touch it, use the A record method instead.",
          "**After the change**, send a test email to your domain from an outside address and check that it arrives.",
        ],
      },
      {
        type: "p",
        text: "Our tutorial on [connecting Google Workspace or Microsoft 365](/tutorials/connect-google-workspace-or-microsoft-365) lists the records those services need, and [email security with SPF, DKIM and DMARC](/blog/email-security-spf-dkim-dmarc) explains the TXT records.",
      },
      { type: "h2", id: "propagation", text: "How long it takes to work" },
      {
        type: "p",
        text: "DNS answers are saved (cached) by internet providers and devices around the world for a set time, called the TTL. Until those saved copies expire, some people still see the old place. An A record change often shows up within an hour or so; a nameserver change can take up to a day or two to reach everyone. This waiting period is called propagation, and [DNS propagation explained](/blog/dns-propagation-explained) covers why it happens.",
      },
      {
        type: "ul",
        items: [
          "**Check progress** with our [DNS propagation checker](/dns-propagation-checker). It shows what different locations see for your domain.",
          "**Test on a different device**, such as a phone on mobile data with Wi-Fi off. Your own computer may hold on to the old answer for hours.",
          "**Moving a live site?** Lower the TTL a day ahead so the switch happens faster. Our tutorial on [lowering the TTL before a migration](/tutorials/lower-ttl-before-migration) shows how.",
        ],
      },
      { type: "h2", id: "ssl-after", text: "Turn on SSL once the domain points to the site" },
      {
        type: "p",
        text: "SSL is what gives your site the padlock and the https:// address. On most hosting with free certificates, the certificate can only be issued after the domain points to that server, because the certificate service checks the domain before issuing. So if the site shows a \"Not secure\" warning in the first few hours, that is usually expected, not a problem.",
      },
      {
        type: "p",
        text: "Once the domain resolves to your hosting, the certificate is normally issued on the next automatic check, or you can run it yourself. In cPanel that is under Security, then SSL/TLS Status. Our guide to [free SSL setup](/blog/free-ssl-setup) has the details, and [why a website says \"Not secure\"](/blog/website-not-secure-warning) helps if the warning does not go away.",
      },
      { type: "h2", id: "troubleshooting", text: "If it still is not working" },
      {
        type: "table",
        head: ["What you see", "Likely cause", "What to check"],
        rows: [
          ["The registrar's parking page", "DNS still points to the registrar", "That you saved the change, and in the right place"],
          ["Your old website", "Cached DNS, or propagation still running", "A different device, the propagation checker"],
          ["A default hosting page", "Domain not added to your hosting account", "Add the domain in cPanel"],
          ["www works but the bare domain does not (or the reverse)", "One of the two records is missing", "Both the @ A record and the www CNAME"],
          ["Website works, email stopped", "MX records not copied to the new zone", "Your screenshots of the old records"],
        ],
      },
      {
        type: "p",
        text: "A common slip is having two A records for @ with different IP addresses, one old and one new. Edit the existing record rather than adding a second one, or visitors will land on either server at random.",
      },
      { type: "h2", id: "serverlys", text: "Connecting your domain to Serverlys" },
      {
        type: "p",
        text: "If your hosting is with Serverlys, our step-by-step tutorial on [pointing your domain at Serverlys](/tutorials/point-your-domain) walks through both methods with screenshots. For the nameserver method you use ns1.serverlys.com and ns2.serverlys.com; for the A record method, your server's IP address is in your welcome email and in the General Information box in cPanel. If you only need one part, there are short tutorials on [changing nameservers](/tutorials/change-nameservers) and [adding an A or CNAME record](/tutorials/add-a-or-cname-record).",
      },
      {
        type: "p",
        text: "Every [hosting plan](/hosting) runs on cPanel with LiteSpeed and CloudLinux, and includes [free SSL](/free-ssl) issued automatically once your domain points here, [daily backups](/daily-backups) and [business email](/business-email) on your own domain. Need a domain? Search one with our [domain search](/domain-name), or [transfer one in](/transfer-domain) if you want the domain and the hosting under one account. Moving an existing site? We do [free migrations](/migrations). And if the DNS settings at your registrar look confusing, [contact support](/support) and we will tell you exactly what to change.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Do I have to transfer my domain to my hosting company?" },
      {
        type: "p",
        text: "No. You can keep the domain registered where it is and simply point it at your hosting by changing the nameservers or the A record. Transferring is only about where you pay for renewals and manage the domain.",
      },
      { type: "h3", text: "Should I use nameservers or an A record?" },
      {
        type: "p",
        text: "Use nameservers if you want your website and email managed in one place at your host. Use the A record if your email or other services are set up somewhere else and you want to leave them untouched.",
      },
      { type: "h3", text: "How long does it take for a domain to connect?" },
      {
        type: "p",
        text: "An A record change often works within an hour or so. A nameserver change can take up to a day or two to reach everyone, because DNS answers are cached around the world. Test on a phone using mobile data to see the new result sooner.",
      },
      { type: "h3", text: "Will changing my DNS take my website or email offline?" },
      {
        type: "p",
        text: "Not if you prepare. Copy every existing record, especially MX and TXT records for email, into the new zone before or right after switching nameservers. If the old site stays online until propagation finishes, visitors see one or the other, never nothing.",
      },
      { type: "h3", text: "Why does my site say \"Not secure\" after connecting the domain?" },
      {
        type: "p",
        text: "The free SSL certificate can only be issued after the domain points to your hosting. Wait for propagation, then run AutoSSL in cPanel or wait for its next automatic check, and the padlock will appear.",
      },
    ],
  },
];
