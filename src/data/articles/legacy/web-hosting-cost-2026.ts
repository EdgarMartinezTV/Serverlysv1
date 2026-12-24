import type { Article } from "../types";
import { formatPrice, groupById, quote } from "@/data/pricing";

/*
 * Revised 2026-11-13 for the queries Search Console shows this post ranking
 * 15–30 for: "hosting price(s)", "hosting pricing", "web hosting cost",
 * "web hosting cost per year", "web hosting renewal prices".
 *
 * Rewritten 2026-12-13 as "How much does web hosting cost in 2027?" (slug
 * kept). Third-party prices were read on each provider's own page on
 * 2026-12-13 and are printed with that date and a link; they are hardcoded
 * here rather than read from competitor-pricing.ts, whose figures are dated
 * 2026-10-26 and several of which have since changed. Anything about 2027 is
 * labelled as an expectation unless it was announced (the .net increase).
 * Serverlys rows read pricing.ts through quote(), which carries no sale price,
 * so nothing here mentions the seasonal sale.
 */
const CLOUD = groupById("cloud")?.plans ?? [];
const term36 = (i: number) => (CLOUD[i] ? quote(CLOUD[i], "triennially") : null);
const term12 = (i: number) => (CLOUD[i] ? quote(CLOUD[i], "annually") : null);
const serverlysRows: string[][] = CLOUD.map((plan, i) => {
  const t36 = term36(i);
  const t12 = term12(i);
  return [
    plan.name,
    t36 ? `${formatPrice(t36.perMonth)}/mo (${formatPrice(t36.total)} for 36 months)` : "—",
    t12 ? `${formatPrice(t12.total)} a year` : "—",
    `${formatPrice(plan.monthly)}/mo${plan.setupFee ? ` + ${formatPrice(plan.setupFee)} setup` : ""}`,
    "Same price as the term you chose",
  ];
});

export const article: Article = {
  slug: "web-hosting-cost-2026",
  title: "How much does web hosting cost in 2027?",
  seoTitle: "Web Hosting Cost in 2027: Prices, Renewals & Hidden Fees",
  description:
    "What web hosting really costs going into 2027: intro vs renewal prices by hosting type, sourced December 2026 list prices, and the hidden fees to budget for.",
  category: "Hosting",
  published: "2026-06-20",
  updated: "2026-12-13",
  body: [
    {
      type: "p",
      text: "Most small business websites pay between roughly **$5 and $25 a month** for hosting once introductory discounts run out, which is about $60 to $300 a year. The advertised price is often much lower, because it depends on paying for several years upfront, and the bill can be higher once you add a domain, email and anything the plan leaves out.",
    },
    {
      type: "p",
      text: "This guide gives you current price ranges for each type of hosting, real list prices from well-known hosts read on **13 December 2026**, the hidden costs that inflate the bill, and what we expect for 2027, clearly separated from what is already known.",
    },
    {
      type: "callout",
      title: "The short version",
      text: "Shared hosting is advertised from about $2 to $4.25 a month on long prepaid terms but renews at about $11 to $18 a month at the hosts we checked. Small unmanaged VPS servers start around $4 to $6.50 a month, managed WordPress specialists from about $28 to $30 a month on annual billing, and managed dedicated servers from about $160 a month. Budget for the renewal price, a domain at $15 to $25 a year, and email if your plan does not include it. Nothing about 2027 prices is certain yet; the one announced change is a .net wholesale increase on March 1, 2027.",
    },
    { type: "h2", id: "the-quick-answer", text: "How much does web hosting cost?" },
    {
      type: "p",
      text: "The honest answer depends on two things: the type of hosting and whether you are looking at the first term or the renewal. These ranges come from the providers' own pricing pages on 13 December 2026 (sources in the next section) and assume one website:",
    },
    {
      type: "table",
      head: ["Hosting type", "Advertised from", "Regular or renewal price", "Typical cost per year at renewal", "Best for"],
      rows: [
        ["Shared hosting", "$1.99–$4.24/mo (12–48 month prepay)", "$10.99–$17.99/mo", "$130–$220", "Brochure sites, blogs"],
        ["Cloud hosting (managed, cPanel)", "$4.95–$7.99/mo", "$7.95–$25.99/mo", "$59–$312", "Most small businesses"],
        ["Managed WordPress (specialist)", "$28–$30/mo billed annually", "$35/mo billed monthly", "$336–$420", "Busy WordPress sites you do not want to maintain"],
        ["Unmanaged VPS", "$4–$6.49/mo", "$6–$48/mo for common sizes", "$70–$580", "Developers, custom apps"],
        ["Managed dedicated server", "From $163.25/mo", "Same", "From about $1,960", "Very high traffic, compliance"],
      ],
    },
    {
      type: "p",
      text: "If you are not sure which type you need, start with [what web hosting is and how it works](/blog/what-is-web-hosting), then [shared hosting vs VPS](/blog/shared-hosting-vs-vps). Most small business websites belong in the first two rows.",
    },
    { type: "h2", id: "what-popular-hosts-actually-charge", text: "What popular hosts charge: intro vs renewal" },
    {
      type: "p",
      text: "Ranges are useful, but the number that matters is what a named host charges after the first term. These are entry plans exactly as printed on each provider's own page on **13 December 2026**. Prices change often, and several of these hosts run time-limited promotions, so check the linked page before you buy.",
    },
    {
      type: "table",
      head: ["Host and plan", "Advertised price", "What you must commit to", "Renews at", "Renewal cost per year"],
      rows: [
        ["[Hostinger](https://www.hostinger.com/web-hosting) Premium (shared)", "$1.99/mo", "48 months paid upfront ($95.52)", "$10.99/mo", "$131.88"],
        ["[SiteGround](https://www.siteground.com/web-hosting.htm) StartUp (shared)", "$2.99/mo", "12 months prepaid", "$17.99/mo", "$215.88"],
        ["[Bluehost](https://www.bluehost.com/hosting/shared) Starter (shared)", "$4.24/mo", "12-month term", "$13.79/mo", "$165.48"],
        ["Hostinger Pro (cloud)", "$7.99/mo", "48 months paid upfront ($383.52)", "$25.99/mo", "$311.88"],
        ["[WP Engine](https://wpengine.com/plans/) Essential (managed WordPress)", "$28/mo", "Billed annually", "Not stated as a separate renewal price", "$336"],
        ["[Kinsta](https://kinsta.com/pricing/) entry plans (managed WordPress)", "$30/mo", "Billed annually ($35/mo billed monthly)", "Not stated as a separate renewal price", "$350"],
        ["[DigitalOcean](https://www.digitalocean.com/pricing/droplets) Basic Droplet, 1 vCPU / 1 GiB (unmanaged VPS)", "$6/mo", "Monthly", "Same price", "$72"],
        ["[Hostinger](https://www.hostinger.com/vps-hosting) KVM 1 (self-managed VPS)", "$6.49/mo", "24 months", "$11.99/mo", "$143.88"],
        ["[Liquid Web](https://www.liquidweb.com/dedicated-server-hosting/) Xeon E-2134 (managed dedicated)", "$163.25/mo", "Monthly", "Same price", "$1,959"],
      ],
    },
    {
      type: "p",
      text: "The pattern is clear in the shared rows: an advertised price of $2 to $4 a month means prepaying, and the renewal is three to six times higher. VPS and managed WordPress pricing is flatter, with little or no gap between first term and renewal. For a longer, sourced list of renewal prices, see [web hosting renewal prices compared](/web-hosting-renewal-prices); note that page's figures carry their own reading date.",
    },
    { type: "h2", id: "serverlys-pricing", text: "What Serverlys hosting costs" },
    {
      type: "p",
      text: "Serverlys sells [cloud hosting](/hosting) in four sizes. The 36-month price is the lowest per month and is paid upfront; every term renews at the same price you paid for it, so there is no renewal jump to plan for.",
    },
    {
      type: "image",
      src: "/blog/plans/hosting-plans.webp",
      alt: "Serverlys cloud hosting plans: Starter Cloud $4.95/mo, Plus Cloud $8.95/mo, Turbo Cloud $14.95/mo and Business Cloud $20.95/mo on a 36-month plan, each card stating today's payment and that the plan renews at the same 36-month total.",
      w: 1408,
      h: 1749,
      caption: "Serverlys cloud hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD; check the page for current pricing.",
      href: "/hosting",
    },
    {
      type: "table",
      head: ["Plan", "36-month plan", "12-month plan", "Billed monthly", "Renews at"],
      rows: serverlysRows,
    },
    {
      type: "p",
      text: "Every plan includes NVMe storage, cPanel, [free SSL](/free-ssl), [daily backups](/daily-backups), LiteSpeed caching and free migration, and 12, 24 and 36-month terms come with a free .com, .net, .org or .info domain for the first year. All plans and terms are on the [pricing page](/pricing).",
    },
    { type: "h2", id: "pricing-by-hosting-type", text: "Pricing by hosting type, explained" },
    { type: "h3", text: "Shared hosting" },
    {
      type: "p",
      text: "Your site shares a server with other accounts. It is the cheapest entry point and enough for most brochure sites and blogs. Almost all of the industry's aggressive introductory pricing happens here, so always compare the renewal row, and calculate the cost over two or three years. **Usually included:** a control panel, free SSL, one or more sites. **Check:** whether backups and restores are included, and how many sites and mailboxes the entry plan allows.",
    },
    { type: "h3", text: "Cloud hosting" },
    {
      type: "p",
      text: "Resources come from a cluster rather than one machine. Managed cloud plans with cPanel cost roughly the same as shared hosting at renewal and give more consistent performance. Our comparison of [cloud vs shared hosting](/blog/cloud-vs-shared-hosting) covers the differences.",
    },
    { type: "h3", text: "Managed WordPress hosting" },
    {
      type: "p",
      text: "WordPress-specialist hosts charge a premium for platform-level caching, staging, expert support and handling updates for you. Entry plans at the specialists we checked start around $28 to $30 a month on annual billing, for one site with a set monthly visit allowance. Many general hosts also sell WordPress-tuned plans at shared or cloud prices; see [WordPress hosting vs web hosting](/blog/wordpress-hosting-vs-web-hosting).",
    },
    { type: "h3", text: "VPS hosting" },
    {
      type: "p",
      text: "You get a guaranteed virtual machine with root access. Unmanaged servers are cheap, from $4 a month for the smallest DigitalOcean Droplet with 512 MiB of memory to $24 for 2 vCPUs and 4 GiB, but you maintain the software. A control panel is extra: [cPanel's own price list](https://cpanel.net/pricing/) showed $29.99 a month for its Solo licence on 13 December 2026, which can cost more than the server itself. Managed VPS plans fold in that licence and the admin work, and are priced accordingly.",
    },
    { type: "h3", text: "Dedicated servers" },
    {
      type: "p",
      text: "A whole physical machine. Managed dedicated servers at the provider we checked start at $163.25 a month. Few small business sites need one; [shared, cloud, VPS or dedicated](/blog/shared-cloud-vps-or-dedicated) explains when it makes sense.",
    },
    { type: "h2", id: "hidden-costs-that-inflate-your-hosting-bill", text: "Hidden costs that inflate your hosting bill" },
    { type: "p", text: "The plan price is rarely the whole bill. These are the extras to price before you compare hosts." },
    { type: "h3", text: "1. Domain registration and renewal" },
    {
      type: "p",
      text: "A \"free domain\" usually means free for the first year only. After that you pay the registrar's renewal price every year, typically $15 to $25 for a .com. Prices move with the registry's wholesale fee: Verisign raised the .com wholesale price from $10.26 to $10.97 a year on November 1, 2026 ([Domain Name Wire](https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/)). At Serverlys a .com is $17.95 for the first year and renews at $20.95, with free WHOIS privacy; some registrars charge for privacy separately.",
    },
    { type: "h3", text: "2. Email" },
    {
      type: "p",
      text: "Not every hosting plan includes mailboxes, and many businesses prefer a separate service anyway. On 13 December 2026, [Google Workspace](https://workspace.google.com/pricing) Business Starter listed at $7 per user per month, and Microsoft raised Microsoft 365 Business Basic from $6 to $7 per user per month on July 1, 2026 ([Office Watch](https://office-watch.com/2026/microsoft-365-business-price-increase-2026/)). Serverlys [business email](/business-email) starts at $5.95 a month for two mailboxes, plus a one-time $2.95 setup fee. For a five-person team, that difference adds up; see [setting up business email](/blog/setup-business-email).",
    },
    { type: "h3", text: "3. SSL certificates" },
    {
      type: "p",
      text: "A basic certificate should cost nothing: [Let's Encrypt](https://letsencrypt.org/how-it-works/) issues them free and most hosts install and renew them automatically. Paid organization-validated or extended-validation certificates exist, but they encrypt no better and most small business sites do not need them. See [SSL certificates explained](/blog/ssl-certificate-explained).",
    },
    { type: "h3", text: "4. Backups and restores" },
    {
      type: "p",
      text: "Some hosts include daily backups; others sell them as an add-on, keep them only a few days, or charge to restore one. Ask three questions: how often, how long are they kept, and can I restore one myself for free? Our [website backup strategy](/blog/website-backup-strategy) explains what good looks like.",
    },
    { type: "h3", text: "5. Migration" },
    {
      type: "p",
      text: "Moving an existing site can be free, limited to one site, or charged per site. If you are switching hosts, confirm what is included before you buy; [website migration cost](/blog/website-migration-cost) covers typical arrangements. Serverlys [migrates your site](/migrations) free.",
    },
    { type: "h3", text: "6. Setup fees, licences and taxes" },
    {
      type: "p",
      text: "Watch for one-off setup fees on monthly billing, control-panel licences on VPS plans, paid CDN or security add-ons pre-ticked at checkout, and sales tax or VAT added on top of the advertised price depending on where you are.",
    },
    {
      type: "callout",
      title: "A quick worked example",
      text: "A shared plan advertised at $2.99 a month that renews at $17.99 costs $35.88 in the first year and $215.88 in the second. Add a .com renewal at about $20 and email for two people at $7 each per month ($168 a year), and year two is around $400, not $36. Run the same sum for every host you are considering.",
    },
    { type: "h2", id: "how-to-calculate-your-true-hosting-cost", text: "How to calculate your true hosting cost" },
    {
      type: "ol",
      items: [
        "**Start with the renewal price,** not the introductory price. You will pay it for most of the time you stay.",
        "**Note the term you must prepay** to get the advertised price, and what leaving early would cost under the refund policy.",
        "**Add the extras you need:** backups, email, domain renewal, privacy, control panel, CDN.",
        "**Add one-off costs:** setup fees and migration.",
        "**Total it over three years** and compare that number across hosts, not the monthly headline.",
      ],
    },
    {
      type: "p",
      text: "Our guide to [reading hosting renewal pricing](/blog/how-to-read-hosting-renewal-pricing) walks through the small print line by line, including how \"per month\" prices are calculated on multi-year terms.",
    },
    { type: "h2", id: "web-hosting-cost-per-year", text: "Web hosting cost per year" },
    {
      type: "p",
      text: "Monthly prices hide the real bill, so it helps to think in years. Using the renewal prices above plus a domain, a realistic yearly budget looks like this:",
    },
    {
      type: "table",
      head: ["Type of site", "Hosting per year", "Domain per year", "Realistic total per year"],
      rows: [
        ["Personal site or blog", "$60–$220", "$15–$25", "$75–$245"],
        ["Small business website", "$59–$312", "$15–$25", "$74–$337"],
        ["Online store (WooCommerce)", "$59–$420", "$15–$25", "$74–$445"],
        ["Custom app on a VPS", "$70–$580 plus admin time", "$15–$25", "$85–$605+"],
      ],
    },
    {
      type: "p",
      text: "Email is extra in every row if your plan does not include it. If you would rather someone else handled updates, security and backups, see what [managed hosting](/managed-hosting) includes.",
    },
    { type: "h2", id: "what-to-expect-in-2027", text: "What to expect in 2027" },
    {
      type: "p",
      text: "Nobody can tell you 2027 hosting prices yet, and any article that does is guessing. Here is what is known, and what we expect, kept separate:",
    },
    {
      type: "ul",
      items: [
        "**Known:** Verisign announced a .net wholesale increase from $10.91 to $12.00 a year, effective March 1, 2027 ([Domain Name Wire](https://domainnamewire.com/2026/08/27/verisign-announces-net-price-increase/)). Expect .net renewal prices at registrars to rise around then.",
        "**Known:** the .com wholesale price rose to $10.97 on November 1, 2026, and Verisign's registry agreement permits further increases in later years. Whether it uses them is not known.",
        "**Expectation:** introductory pricing on shared hosting will continue. It has been the industry's standard model for years, so plan around renewal prices rather than hoping for flat pricing.",
        "**Expectation:** email suites keep creeping up as vendors bundle AI features, as Microsoft did in July 2026. Check per-user prices at renewal.",
      ],
    },
    { type: "h2", id: "how-to-save-money-on-hosting", text: "How to save money on hosting" },
    {
      type: "ul",
      items: [
        "**Pay for a longer term only with a host you trust,** and only if the renewal is also reasonable. Test with a money-back window first.",
        "**Choose a plan that includes backups, SSL and migration** rather than adding them one by one.",
        "**Skip pre-ticked upsells** at checkout unless you know you need them.",
        "**Buy the plan you need now.** Most hosts let you upgrade without moving the site.",
        "**Keep your domain renewing automatically** so you never pay a redemption fee to get it back.",
      ],
    },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "How much should a small business pay for web hosting?" },
    {
      type: "p",
      text: "Most small business websites are well served by shared or cloud hosting costing roughly $5 to $25 a month at regular prices, or about $60 to $300 a year, plus a domain. Online stores and busy sites may need more memory and cost more.",
    },
    { type: "h3", text: "Why is the renewal price higher than the advertised price?" },
    {
      type: "p",
      text: "Many hosts discount the first term, often in exchange for paying one to four years upfront, and charge their regular price at renewal. Always compare renewal prices and total cost over several years, not the headline.",
    },
    { type: "h3", text: "Is web hosting a monthly or yearly cost?" },
    {
      type: "p",
      text: "Either. Most hosts offer monthly billing and longer terms of 12 to 48 months; longer terms are usually cheaper per month but paid upfront. Check what each term renews at before choosing.",
    },
    { type: "h3", text: "Will web hosting prices go up in 2027?" },
    {
      type: "p",
      text: "No 2027 hosting price list exists yet, so nobody can say for certain. What is known is that .net wholesale domain prices rise on March 1, 2027, which will push some domain renewals up; hosting prices themselves depend on each provider.",
    },
    { type: "h3", text: "Is free web hosting worth it?" },
    {
      type: "p",
      text: "For an experiment, maybe. Free hosting usually comes with ads, no custom domain, tight limits and little support, which makes it a poor fit for a business website that customers need to trust.",
    },
    { type: "h2", id: "next-steps", text: "Next steps" },
    {
      type: "p",
      text: "Write down the renewal price, required term and extras for each host you are considering, and total them over three years. To include Serverlys in that comparison, see the [cloud hosting plans](/hosting), which renew at the price you pay, or compare sourced figures from other hosts on [web hosting renewal prices](/web-hosting-renewal-prices).",
    },
  ],
};
