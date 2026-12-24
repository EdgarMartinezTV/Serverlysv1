import type { Article } from "../types";
import { groupById, monthlyLine } from "@/data/pricing";

/*
 * Revised 2026-11-13: Search Console shows this guide, not /managed-hosting,
 * is what Google ranks for "managed hosting", "managed hosting services" and
 * "managed hosting pricing" (positions 19–48). The guide keeps the
 * explainer intent and hands the buying intent to /managed-hosting with
 * matching anchor text. Serverlys prices come from pricing.ts.
 *
 * 2026-12-24 SEO pass: still outranking /managed-hosting ("managed hosting"
 * guide #37 vs page #69; "managed hosting pricing" #16 vs #32). Title and
 * description made plainly informational ("What is…", no "cost/pricing"
 * lead), and the /managed-hosting links cut to three buying-intent anchors:
 * near the top ("managed hosting plans"), the cost section ("managed hosting
 * pricing") and the close. The two promo callouts no longer link it.
 */
const STARTER = groupById("cloud")?.plans[0];
const OUR_PRICE = STARTER ? monthlyLine(STARTER) : "";

export const article: Article = {
  slug: "managed-hosting-guide",
  title: "What Is Managed Hosting? A Plain Guide to What It Includes and Costs",
  seoTitle: "What Is Managed Hosting? A Plain-English Guide",
  description: "What managed hosting means, what the provider does for you, how it differs from unmanaged hosting, typical costs, and how to tell if your site needs it.",
  category: "Hosting",
  published: "2026-07-18",
  updated: "2026-12-04",
  body: [
    { type: "p", text: "Managed hosting is one of those terms the hosting industry throws around without always explaining what it means. Some providers call a shared hosting plan \"managed\" because they handle server maintenance. Others use the term for a fully hands-off service that includes security, updates, performance tuning, and priority support. The range of what \"managed\" covers is enormous, and it directly affects whether the premium is worth paying." },
    { type: "p", text: "This guide breaks down exactly what managed hosting includes, what it costs across different hosting types, and provides a clear framework for deciding whether you need it — or whether you are paying extra for services you could handle yourself." },
    { type: "h2", id: "managed-hosting-at-a-glance", text: "Managed Hosting at a Glance" },
    {
      type: "table",
      head: ["Question", "Short answer"],
      rows: [
        ["What is it?", "Hosting where the provider runs the server for you: updates, security patches, backups, monitoring and fixes."],
        ["What does it cost?", "$5–$30/month for managed cloud hosting; $30–$100/month for a managed VPS; $150+/month for a managed dedicated server."],
        ["How is it different from unmanaged?", "With unmanaged hosting you get a server and do all the maintenance yourself. With managed hosting, the provider does it."],
        ["Who needs it?", "Any business without its own technical staff, and any site where downtime or a hack costs money."],
      ],
    },
    { type: "p", text: "This page explains the idea. If you already know you want it and would rather compare real plans than ranges, see our [managed hosting plans](/managed-hosting) — every plan shows what it renews at next to today's price." },
    { type: "h2", id: "managed-hosting-defined", text: "Managed Hosting Defined" },
    { type: "p", text: "Managed hosting is a service model where the hosting provider takes responsibility for the technical operations of your server. Instead of just renting you space on a machine, they actively maintain, monitor, and optimize the environment your website runs on." },
    { type: "p", text: "At minimum, managed hosting includes:" },
    {
      type: "ul",
      items: [
        "**Server setup and configuration** — The provider configures the operating system, web server, database, and PHP environment so everything works optimally out of the box.",
        "**Security management** — Firewalls, malware scanning, intrusion detection, and security patches are handled by the provider's team.",
        "**Software updates** — The server's operating system, web server software, PHP version, and database engine are kept up to date.",
        "**Automated backups** — Daily (or more frequent) backups with easy one-click restore options.",
        "**Performance monitoring** — The provider monitors server health, resource usage, and response times, proactively addressing issues before they affect your site.",
        "**Priority support** — Access to experienced system administrators who can troubleshoot server-level problems, not just reset your password.",
      ],
    },
    { type: "h3", text: "Managed vs. Unmanaged: The Core Difference" },
    { type: "p", text: "The easiest way to understand the difference is to look at who is responsible for each task:" },
    {
      type: "table",
      head: ["Task", "Unmanaged", "Managed"],
      rows: [
        ["Server setup", "You", "Provider"],
        ["OS updates", "You", "Provider"],
        ["Security patches", "You", "Provider"],
        ["Firewall config", "You", "Provider"],
        ["Backups", "You", "Provider"],
        ["Performance tuning", "You", "Provider"],
        ["Malware removal", "You", "Provider"],
        ["Website content", "You", "You"],
        ["App-level updates (e.g., WordPress)", "You", "Provider (often)"],
      ],
    },
    { type: "p", text: "With unmanaged hosting, you get a server and the responsibility to maintain it. With managed hosting, you get a server that someone else maintains while you focus on your website's content and business." },
    { type: "h2", id: "types-of-managed-hosting", text: "Types of Managed Hosting" },
    { type: "p", text: "Managed hosting is not a single product — it exists across different hosting infrastructure types. The management layer is the service on top of the infrastructure." },
    { type: "h3", text: "Managed Shared Hosting" },
    { type: "p", text: "This is the most basic form. The provider manages the server that your shared hosting account lives on. They handle OS updates, security patches, and backups. However, since you are on a shared server, the level of customization and optimization they can do specifically for your account is limited." },
    { type: "p", text: "**Typical price:** $3–$10/month **Best for:** Beginners who want a hands-off experience at the lowest possible price." },
    { type: "h3", text: "Managed Cloud Hosting" },
    { type: "p", text: "This is the fastest-growing segment in 2026. You get cloud infrastructure (redundancy, auto-scaling, isolated resources) with a full management layer on top. The provider handles everything from server configuration to performance optimization, and the cloud architecture means they can tune resources specifically for your account." },
    { type: "p", text: "**Typical price:** $5–$30/month **Best for:** Businesses that want enterprise-grade infrastructure without hiring a system administrator." },
    {
      type: "callout",
      title: "Serverlys Tip",
      text: `Our managed cloud hosting includes daily backups, security patching, monitoring, free restores and [free website migration](/migrations) — from ${OUR_PRICE}. You get the benefits of cloud infrastructure with zero server management required.`,
    },
    { type: "h3", text: "Managed VPS Hosting" },
    { type: "p", text: "A Virtual Private Server with dedicated resources, managed by the hosting provider. You get root-level performance without needing root-level knowledge. The provider handles OS configuration, security, updates, and monitoring while you get dedicated CPU, RAM, and storage." },
    { type: "p", text: "**Typical price:** $30–$100/month **Best for:** High-traffic websites, custom applications, and businesses that need dedicated resources with full management." },
    { type: "h3", text: "Managed WordPress Hosting" },
    { type: "p", text: "A specialized subcategory where the management layer is specifically optimized for WordPress. In addition to standard managed hosting services, these plans typically include WordPress core updates, plugin compatibility testing, WordPress-specific caching (like object caching with Redis), and staging environments designed for WordPress workflows." },
    { type: "p", text: "**Typical price:** $10–$50/month **Best for:** WordPress-powered businesses that want peak performance and hands-off maintenance." },
    { type: "h2", id: "the-real-benefits-of-managed-hosting", text: "The Real Benefits of Managed Hosting" },
    { type: "h3", text: "1. Time Savings" },
    { type: "p", text: "Server management takes time. Updating software, configuring firewalls, monitoring uptime, running backups, and responding to security alerts can consume 5–15 hours per month for a non-expert. A managed hosting provider handles all of this, giving you those hours back to spend on growing your business." },
    { type: "p", text: "For a business owner billing at $50–$150/hour, the math is straightforward: spending $20–$50/month on managed hosting to reclaim 5–15 hours of your time is an obvious return on investment." },
    { type: "h3", text: "2. Security Expertise" },
    { type: "p", text: "Server security is not a one-time setup. New vulnerabilities are disclosed daily, and patching them requires both awareness and technical skill. Managed hosting providers employ security teams that monitor vulnerability databases, apply patches within hours of release, and maintain enterprise-grade firewalls and intrusion detection systems." },
    { type: "p", text: "In 2026, the most common attack vectors against websites include:" },
    {
      type: "ul",
      items: [
        "Brute force attacks on login pages (blocked by rate limiting and IP restrictions)",
        "SQL injection through outdated plugins (prevented by WAF rules)",
        "DDoS attacks (mitigated by cloud-level traffic filtering)",
        "Zero-day PHP vulnerabilities (patched rapidly by the management team)",
      ],
    },
    { type: "p", text: "A managed hosting provider defends against all of these proactively. On unmanaged hosting, each of these is your responsibility." },
    { type: "h3", text: "3. Performance Optimization" },
    { type: "p", text: "Managed hosting providers do not just keep the server running — they actively optimize it. This includes:" },
    {
      type: "ul",
      items: [
        "Configuring server-level caching (OPcache, Redis, Varnish)",
        "Tuning PHP worker processes based on your site's traffic patterns",
        "Optimizing database queries and cleaning up overhead",
        "Configuring CDN integration for global content delivery",
        "Implementing HTTP/3 and QUIC protocols for faster connections",
      ],
    },
    { type: "p", text: "These optimizations typically improve page load times by 30–60% compared to the same site on an unmanaged server with default configurations." },
    { type: "h3", text: "4. Disaster Recovery" },
    { type: "p", text: "When something goes wrong — a hacked site, a failed update, or data corruption — the difference between managed and unmanaged hosting becomes most visible. Managed hosting providers offer:" },
    {
      type: "ul",
      items: [
        "**Automatic daily backups** stored offsite for redundancy",
        "**One-click restore** to roll back to any backup point",
        "**Malware removal** as part of the service (not an additional charge)",
        "**Expert support** to diagnose and resolve issues quickly",
      ],
    },
    { type: "quote", text: "The value of managed hosting is not in the daily operations. It is in the crisis moments — the 2 AM hack, the failed update that breaks your checkout page, the traffic spike that crashes an unmanaged server. Those are the moments where having a team behind you pays for years of the premium." },
    { type: "h2", id: "managed-hosting-pricing-what-to-expect-in-2026", text: "How much does managed hosting cost?" },
    { type: "p", text: "Managed hosting costs about $5–$30 a month for managed cloud hosting, $10–$50 a month for managed WordPress and $30–$100 a month for a managed VPS, which is roughly $2–$60 a month more than the same server unmanaged. The extra pays for someone else handling updates, security, backups and performance, and the premium has fallen as competition has grown. Here is what to expect in 2026 by hosting type:" },
    {
      type: "table",
      head: ["Hosting Type", "Unmanaged Price", "Managed Price", "Management Premium"],
      rows: [
        ["Shared", "$2–$5/mo", "$3–$10/mo", "$1–$5/mo"],
        ["Cloud", "$3–$15/mo", "$5–$30/mo", "$2–$15/mo"],
        ["VPS", "$10–$40/mo", "$30–$100/mo", "$20–$60/mo"],
        ["Dedicated", "$80–$200/mo", "$150–$500/mo", "$70–$300/mo"],
        ["WordPress (cloud)", "$3–$10/mo", "$10–$50/mo", "$7–$40/mo"],
      ],
    },
    { type: "p", text: "The management premium for cloud hosting is the sweet spot for most businesses: $2–$15/month buys you significant time savings and peace of mind. The premium for VPS and dedicated hosting is higher because the management tasks are more complex and require more specialized expertise." },
    { type: "p", text: "For a full breakdown of what hosting of every type costs per month and per year — including the renewal prices of Hostinger, Bluehost and SiteGround — see [how much web hosting costs in 2026](/blog/web-hosting-cost-2026)." },
    { type: "p", text: "For what managed plans renew at, compare real numbers on our [web hosting renewal prices](/web-hosting-renewal-prices) page, or see Serverlys [managed hosting pricing](/managed-hosting), where every plan shows its renewal price." },
    { type: "h2", id: "managed-hosting-for-small-business", text: "Managed Hosting for Small Business" },
    { type: "p", text: "Small businesses are the group managed hosting suits best. A business website has to stay up, stay secure and load quickly, but most small businesses have no one on staff whose job is to patch a server at 2 AM. Managed hosting turns that job into a fixed monthly fee." },
    { type: "p", text: "When you compare managed hosting services for a small business, check that the plan includes, at no extra cost:" },
    {
      type: "ul",
      items: [
        "**Daily backups with free restores** — not a paid add-on, and not only weekly. Here is what good [daily website backups](/daily-backups) look like.",
        "**Security patching and malware cleanup** done by the host, not left to you.",
        "**Free migration** of your existing site, done by the host's team.",
        "**Free SSL and a CDN** so the site is secure and fast everywhere.",
        "**A renewal price you can see before you buy** — the cheapest-looking managed plans often renew at two to four times the advertised price.",
      ],
    },
    { type: "h2", id: "who-actually-needs-managed-hosting", text: "Who Actually Needs Managed Hosting?" },
    { type: "h3", text: "You Need Managed Hosting If:" },
    {
      type: "ol",
      items: [
        "**You do not have technical staff.** If no one on your team knows how to SSH into a server, configure a firewall, or update PHP, managed hosting is essential.",
        "**Your website generates revenue.** If downtime or slow performance directly costs you money, the managed hosting premium is insurance against lost revenue.",
        "**You handle sensitive data.** Ecommerce stores, healthcare sites, and any website that processes personal information needs professional security management.",
        "**Your time is more valuable than the premium.** If you earn more per hour than the monthly cost of managed hosting, it makes no sense to manage servers yourself.",
        "**You want to scale.** Managed cloud hosting handles growth automatically. You focus on marketing and sales while the infrastructure scales underneath.",
      ],
    },
    { type: "h3", text: "You Might Not Need Managed Hosting If:" },
    {
      type: "ul",
      items: [
        "You are a developer or system administrator who enjoys managing servers",
        "You are running a personal project or hobby site with no revenue implications",
        "You want maximum control over every aspect of your server configuration",
        "You are learning server management as a skill",
      ],
    },
    {
      type: "callout",
      title: "Serverlys Tip",
      text: `Not sure if managed hosting is right for you? Start with our small business managed hosting plans from ${OUR_PRICE}.`,
    },
    { type: "h2", id: "what-to-look-for-in-a-managed-hosting-provider", text: "What to Look for in a Managed Hosting Provider" },
    { type: "p", text: "Not all managed hosting is created equal. When evaluating providers, check for these specific services:" },
    {
      type: "ul",
      items: [
        "**24/7 monitoring** with automated alerts and response. The provider should detect and respond to issues before you notice them.",
        "**Guaranteed response times** for support tickets. Look for SLAs that guarantee initial response within 15–30 minutes for critical issues.",
        "**Included security features** such as WAF (Web Application Firewall), DDoS protection, malware scanning, and free SSL. These should not be add-ons.",
        "**Backup frequency and retention.** Daily backups are the minimum. Look for providers that offer 14–30 day retention and one-click restore.",
        "**Staging environments.** The ability to test changes on a copy of your live site before deploying them is essential for managed WordPress hosting.",
        "**Transparent pricing.** The renewal price should be clearly stated, and there should be no hidden fees for backups, SSL, or basic support.",
      ],
    },
    { type: "h2", id: "managed-hosting-vs-diy-a-cost-comparison", text: "Managed Hosting vs. DIY: A Cost Comparison" },
    { type: "p", text: "To put the managed hosting premium in perspective, consider the cost of doing it yourself:" },
    {
      type: "table",
      head: ["DIY Task", "Monthly Time", "Cost at $75/hr"],
      rows: [
        ["Security updates and patches", "2–3 hours", "$150–$225"],
        ["Backup management", "1–2 hours", "$75–$150"],
        ["Performance monitoring", "1–2 hours", "$75–$150"],
        ["Troubleshooting incidents", "1–3 hours", "$75–$225"],
        ["Software updates", "1 hour", "$75"],
        ["**Total monthly cost**", "**6–11 hours**", "**$450–$825**"],
      ],
    },
    { type: "p", text: "A managed cloud hosting plan at $10–$30/month replaces $450–$825/month worth of labor. Even if you value your time at $25/hour, the math still overwhelmingly favors managed hosting for anyone who is not a full-time system administrator." },
    { type: "h2", id: "frequently-asked-questions", text: "Frequently Asked Questions" },
    { type: "h3", text: "Does managed hosting mean I cannot access my server?" },
    { type: "p", text: "No. Most managed hosting plans still give you access to a control panel (like cPanel or a custom dashboard) where you can manage files, databases, domains, and email. Some managed VPS and dedicated plans even include SSH access. The \"managed\" part means the provider handles the backend infrastructure — you still control your website." },
    { type: "h3", text: "Is managed WordPress hosting different from regular managed hosting?" },
    { type: "p", text: "Yes. Managed WordPress hosting adds a WordPress-specific layer on top of standard server management. This includes automatic WordPress core and plugin updates, WordPress-optimized caching, staging environments for testing changes, and support staff who specialize in WordPress troubleshooting. It is a more specialized (and often more expensive) service." },
    { type: "h3", text: "Can I switch from unmanaged to managed hosting?" },
    { type: "p", text: "Yes. Most providers offer migration assistance to move your site from an unmanaged to a managed plan. If you are switching providers entirely, look for one that offers free migration. The process typically involves moving your files, databases, and DNS settings, which can be completed in 24–48 hours with zero downtime." },
    { type: "h3", text: "What is the difference between managed hosting and a maintenance plan?" },
    { type: "p", text: "Managed hosting covers the server infrastructure: hardware, operating system, security, and backups. A maintenance plan typically covers the application layer: WordPress updates, plugin updates, content changes, and design tweaks. Some providers bundle both, but they are fundamentally different services targeting different parts of your web stack." },
    { type: "h3", text: "Is managed hosting worth it for a small blog?" },
    { type: "p", text: "For a personal blog with no revenue, managed shared hosting at $5–$10/month is usually sufficient and worth the small premium for security and backups. For a blog that generates income through ads or affiliate marketing, managed cloud hosting provides better performance and reliability, which directly affects your earnings through better SEO rankings and user experience." },
    { type: "p", text: "Decided managed hosting fits your site? Compare [managed hosting pricing](/managed-hosting) on our plans, with the renewal price printed next to every first-term price." },
  ],
};
