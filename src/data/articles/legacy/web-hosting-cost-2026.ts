import type { Article } from "../types";
import {
  BLUEHOST,
  BLUEHOST_TERM,
  COMPETITOR_SOURCE_LABEL,
  GD_HOSTING,
  GD_HOSTING_TERM,
  HOSTINGER,
  NC_HOSTING,
  SG_HOSTING,
  SG_TERM_MONTHS,
} from "@/data/competitor-pricing";
import { formatPrice, groupById, monthlyLine, quote } from "@/data/pricing";

/*
 * Revised 2026-11-13 for the queries Search Console shows this post ranking
 * 15–30 for: "hosting price(s)", "hosting pricing", "web hosting cost",
 * "web hosting cost per year", "web hosting renewal prices". The named-host
 * table reads competitor-pricing.ts (dated, sourced, nothing estimated) and
 * the Serverlys row reads pricing.ts, so neither can drift from the site.
 */
const STARTER = groupById("cloud")?.plans[0];
const OURS_ANNUAL = STARTER ? quote(STARTER, "annually").total : 0;
const perYear = (monthly: number) => formatPrice(Math.round(monthly * 12 * 100) / 100);
const [hPremium] = HOSTINGER;
const [bStarter] = BLUEHOST;
const [sgStartUp] = SG_HOSTING;
const [ncStellar] = NC_HOSTING;
const [gdEconomy] = GD_HOSTING;

export const article: Article = {
  slug: "web-hosting-cost-2026",
  title: "How Much Does Web Hosting Cost? 2026 Prices and Renewal Rates",
  seoTitle: "Web Hosting Cost & Prices 2026 (With Renewal Rates)",
  description: "Most websites pay $5–$25/month ($60–$300/year) for hosting in 2026. Real intro vs renewal prices from Hostinger, Bluehost, SiteGround and GoDaddy, plus the hidden fees.",
  category: "Hosting",
  published: "2026-06-20",
  updated: "2026-12-04",
  body: [
    { type: "p", text: "Web hosting pricing is deliberately confusing. Providers advertise introductory rates that look affordable, then raise the price at renewal. They sell \"unlimited\" plans that have limits buried in their terms of service. They offer low base prices but charge extra for features that should be standard — like SSL certificates, backups, and email." },
    { type: "p", text: `This guide gives you the price ranges for every type of hosting, then the real advertised and renewal prices of five of the biggest hosts, read off their own pricing pages on ${COMPETITOR_SOURCE_LABEL}. Use it to work out what hosting will actually cost you per year — not just in the first month.` },
    { type: "h2", id: "the-quick-answer", text: "How much does web hosting cost?" },
    { type: "p", text: "Most websites should budget **$5–$25/month ($60–$300/year)** for quality hosting in 2026. That gets you cloud hosting with NVMe storage, free SSL, daily backups, and decent support. Anything below $3/month is almost always an introductory price that renews much higher. Anything above $50/month is unnecessary unless you have high-traffic or enterprise requirements." },
    {
      type: "table",
      head: ["Hosting type", "Typical price per month", "Typical cost per year", "Best for"],
      rows: [
        ["Shared hosting", "$2–$15", "$24–$180 (more after renewal)", "Brochure sites, blogs"],
        ["Cloud hosting", "$3–$30", "$36–$360", "Most small businesses"],
        ["Managed WordPress", "$5–$60", "$60–$720", "WordPress sites you don't want to maintain"],
        ["VPS hosting", "$10–$100", "$120–$1,200", "Custom apps, developers"],
        ["Dedicated server", "$80–$500+", "$960–$6,000+", "Very high traffic, compliance"],
      ],
    },
    { type: "h2", id: "what-popular-hosts-actually-charge", text: "What Popular Hosts Actually Charge (Intro vs Renewal)" },
    { type: "p", text: `Ranges are useful, but the number that matters is what a named host charges you after the first term. These are the entry plans of five well-known hosts, exactly as printed on their own pricing pages on ${COMPETITOR_SOURCE_LABEL}. Where a host did not print a renewal price, we say so instead of guessing.` },
    {
      type: "table",
      head: ["Host and plan", "Advertised price", "What you must commit to", "Renews at", "Renewal cost per year"],
      rows: [
        [`Hostinger ${hPremium.name}`, `${formatPrice(hPremium.intro)}/mo`, `${hPremium.months} months paid upfront (${formatPrice(hPremium.upfront)})`, `${formatPrice(hPremium.renews)}/mo`, perYear(hPremium.renews)],
        [`Bluehost ${bStarter.name}`, `${formatPrice(bStarter.intro)}/mo`, BLUEHOST_TERM, `${formatPrice(bStarter.renews)}/mo`, perYear(bStarter.renews)],
        [`SiteGround ${sgStartUp.name}`, `${formatPrice(sgStartUp.intro)}/mo`, `${SG_TERM_MONTHS} months prepaid`, `${formatPrice(sgStartUp.renews)}/mo`, perYear(sgStartUp.renews)],
        [`Namecheap ${ncStellar.name}`, `${formatPrice(ncStellar.yearly)}/mo`, `Annual plan (${formatPrice(ncStellar.monthly)}/mo if you pay monthly)`, "Not printed; the discount does not apply to renewals", "—"],
        [`GoDaddy ${gdEconomy.name}`, `${formatPrice(gdEconomy.price)}/mo`, GD_HOSTING_TERM, "Not printed (the card shows a struck-through " + formatPrice(gdEconomy.struck) + ")", "—"],
        ...(STARTER
          ? [[`Serverlys ${STARTER.name}`, `${formatPrice(STARTER.monthly)}/mo`, "Nothing — that is the month-to-month price", `${formatPrice(STARTER.monthly)}/mo (same price)`, `${formatPrice(OURS_ANNUAL)} on a 12-month term`]]
          : []),
      ],
    },
    { type: "p", text: `The pattern is clear: an advertised price of $2–$4 a month usually means a long prepaid term and a renewal of $10–$18 a month. SiteGround's ${sgStartUp.name} plan, for example, goes from ${formatPrice(sgStartUp.intro)} to ${formatPrice(sgStartUp.renews)} a month — ${Math.round(sgStartUp.renews / sgStartUp.intro)} times the advertised price. For the sources, links and more plans, see [web hosting renewal prices compared](/web-hosting-renewal-prices).` },
    ...(STARTER
      ? [{ type: "callout" as const, title: "Serverlys pricing", text: `Our ${STARTER.name} plan is ${monthlyLine(STARTER)}. Backups, Cloudflare, SSL and free migration are included. Every plan and term is on the [hosting pricing page](/pricing).` }]
      : []),
    { type: "h2", id: "pricing-by-hosting-type", text: "Pricing by Hosting Type" },
    { type: "h3", text: "Shared Hosting: $2–$15/month" },
    {
      type: "table",
      head: ["Plan Tier", "Intro Price", "Renewal Price", "Annual Cost (Year 1)", "Annual Cost (Year 2+)"],
      rows: [
        ["Basic", "$1.99–$3.99/mo", "$8.99–$12.99/mo", "$24–$48", "$108–$156"],
        ["Plus/Standard", "$3.99–$5.99/mo", "$11.99–$16.99/mo", "$48–$72", "$144–$204"],
        ["Premium", "$5.99–$9.99/mo", "$14.99–$24.99/mo", "$72–$120", "$180–$300"],
      ],
    },
    { type: "p", text: "The most important number in this table is Year 2+ cost. A shared hosting plan that advertises $2.99/month often costs $12.99/month at renewal — a 334% increase. Always check the renewal price before committing, and calculate your cost over 2–3 years rather than just the first billing period. For dated, sourced figures from six hosts, see [web hosting renewal prices, compared](/web-hosting-renewal-prices)." },
    { type: "p", text: "**What is included:** 1–3 websites, 10–50GB storage, unmetered bandwidth, free SSL, email accounts. **What usually costs extra:** Automated backups ($1–$3/month), CDN ($5–$10/month), domain privacy ($10–$15/year), priority support ($5–$20/month)." },
    { type: "h3", text: "Cloud Hosting: $3–$30/month" },
    {
      type: "table",
      head: ["Plan Tier", "Intro Price", "Renewal Price", "Annual Cost (Year 1)", "Annual Cost (Year 2+)"],
      rows: [
        ["Starter", "$2.91–$5.99/mo", "$5.99–$9.99/mo", "$35–$72", "$72–$120"],
        ["Business", "$5.99–$14.99/mo", "$9.99–$19.99/mo", "$72–$180", "$120–$240"],
        ["Pro", "$14.99–$29.99/mo", "$19.99–$39.99/mo", "$180–$360", "$240–$480"],
      ],
    },
    { type: "p", text: "Cloud hosting renewal increases are typically 50–100%, much less aggressive than shared hosting. Many cloud providers offer flat pricing or small annual increases rather than the dramatic jumps seen in shared hosting. This makes cloud hosting more cost-predictable over multiple years." },
    { type: "p", text: "**What is included:** NVMe storage, auto-scaling, free SSL, daily backups, CDN, staging environment, 1–unlimited websites. **What usually costs extra:** Dedicated IP ($2–$5/month), premium support ($10–$20/month for some providers)." },
    {
      type: "callout",
      title: "Serverlys Tip",
      text: "Our [cloud hosting pricing](/pricing) is transparent — the renewal price is shown right on the pricing page, not hidden in terms of service. Every plan includes NVMe storage, daily backups, Cloudflare, free SSL and free migration.",
    },
    { type: "h3", text: "VPS Hosting: $10–$100/month" },
    {
      type: "table",
      head: ["Plan Tier", "Unmanaged", "Managed", "Resources"],
      rows: [
        ["Entry (1–2 vCPU, 2GB RAM)", "$10–$20/mo", "$25–$50/mo", "30–50GB NVMe"],
        ["Mid (2–4 vCPU, 4–8GB RAM)", "$20–$40/mo", "$50–$80/mo", "80–160GB NVMe"],
        ["High (4–8 vCPU, 16–32GB RAM)", "$40–$80/mo", "$80–$150/mo", "200–400GB NVMe"],
      ],
    },
    { type: "p", text: "VPS pricing is generally more stable than shared or cloud hosting. There is less discounting on introductory rates, so the renewal price is usually similar to what you paid initially. The main cost variable is managed vs. unmanaged: managed VPS hosting costs $15–$70/month more but saves you 5–15 hours of system administration time per month." },
    { type: "h3", text: "Dedicated Hosting: $80–$500+/month" },
    {
      type: "table",
      head: ["Configuration", "Unmanaged", "Managed"],
      rows: [
        ["Entry (4-core, 16GB RAM, 500GB)", "$80–$120/mo", "$150–$250/mo"],
        ["Mid (8-core, 32GB RAM, 1TB)", "$150–$250/mo", "$250–$400/mo"],
        ["High (16-core, 64GB+ RAM, 2TB+)", "$250–$500/mo", "$400–$800/mo"],
      ],
    },
    { type: "p", text: "Dedicated hosting is rarely needed for standard websites. It makes sense for high-traffic ecommerce stores processing millions of dollars monthly, SaaS platforms with thousands of concurrent users, or businesses with strict compliance requirements that mandate physical server isolation." },
    { type: "h3", text: "Managed WordPress Hosting: $5–$60/month" },
    {
      type: "table",
      head: ["Plan Tier", "Price Range", "Sites Included", "Monthly Visitors"],
      rows: [
        ["Personal", "$5–$15/mo", "1 site", "25,000–50,000"],
        ["Business", "$15–$30/mo", "3–5 sites", "100,000–200,000"],
        ["Agency", "$30–$60/mo", "10–25 sites", "400,000+"],
      ],
    },
    { type: "p", text: "Managed WordPress hosting bundles server management with WordPress-specific optimizations. The premium over standard cloud hosting is $5–$20/month, which covers automatic WordPress updates, plugin management, WordPress-specific caching, and expert WordPress support." },
    { type: "h2", id: "hidden-costs-that-inflate-your-hosting-bill", text: "Hidden Costs That Inflate Your Hosting Bill" },
    { type: "p", text: "The advertised price is never the full price. Here are the most common hidden costs and how much they add to your monthly bill:" },
    { type: "h3", text: "1. Domain Registration and Renewal" },
    { type: "p", text: "Many hosts offer a \"free\" domain for the first year, then charge $15–$20/year at renewal. Some charge domain privacy protection as an additional $10–$15/year fee. Budget $15–$35/year for a .com domain with privacy protection." },
    { type: "h3", text: "2. SSL Certificates" },
    { type: "p", text: "Basic SSL (Let's Encrypt) should always be free. If your host charges for it, switch providers. However, some hosts upsell \"premium\" SSL certificates ($50–$200/year) that are unnecessary for most websites. A free Let's Encrypt certificate provides the same encryption level." },
    { type: "h3", text: "3. Backup Services" },
    { type: "p", text: "Automated daily backups should be included. Some providers charge $1–$3/month for this essential feature. Over a year, that is an extra $12–$36 that could have been avoided by choosing a provider that includes backups." },
    { type: "h3", text: "4. Email Hosting" },
    { type: "p", text: "Not all hosting plans include email. If yours does not, you will need Google Workspace ($7/user/month), Microsoft 365 ($6/user/month), or Zoho Mail (free for up to 5 users). For a team of 5, that is $0–$35/month in additional email costs." },
    { type: "h3", text: "5. CDN Services" },
    { type: "p", text: "A Content Delivery Network is critical for performance, especially with international audiences. Some hosts include CDN free; others charge $5–$15/month. Alternatively, Cloudflare's free plan provides basic CDN functionality at no cost." },
    { type: "h3", text: "6. Migration Fees" },
    { type: "p", text: "Switching hosts should be free. Some providers charge $50–$200 for migration. Others offer \"free migration\" but only for a limited number of sites or within a specific timeframe. Check the migration policy before choosing a host." },
    { type: "quote", text: "The cheapest hosting plan is almost never the cheapest total cost. A $2/month plan with $3/month backups, $10/month CDN, and a $15/year domain renewal costs more than a $10/month plan that includes everything." },
    { type: "h2", id: "how-to-calculate-your-true-hosting-cost", text: "How to Calculate Your True Hosting Cost" },
    { type: "p", text: "Use this formula to compare providers accurately:" },
    {
      type: "ol",
      items: [
        "Start with the **renewal price**, not the introductory price. You will pay the renewal rate for most of your hosting lifetime.",
        "Add the cost of any **add-ons you need**: backups, CDN, email, domain privacy, premium support.",
        "Multiply by 12 to get the **true annual cost**.",
        "Add **domain registration** and any one-time fees (migration, setup).",
        "Compare this number across providers, not the advertised monthly rate.",
      ],
    },
    { type: "p", text: "Here is an example comparison:" },
    {
      type: "table",
      head: ["Cost Item", "Provider A (Shared)", "Provider B (Cloud)"],
      rows: [
        ["Advertised price", "$2.99/mo", "$5.99/mo"],
        ["Renewal price", "$12.99/mo", "$8.99/mo"],
        ["Backups", "$2/mo extra", "Included"],
        ["CDN", "$5/mo extra", "Included"],
        ["Domain", "$17/yr", "Free"],
        ["**Year 2 annual cost**", "**$257/yr**", "**$108/yr**"],
      ],
    },
    { type: "p", text: "Provider A looks cheaper at first glance ($2.99 vs. $5.99), but Provider B costs $149 less per year after the introductory period ends. This is why renewal pricing matters more than introductory pricing." },
    {
      type: "callout",
      title: "Serverlys Tip",
      text: "We believe in transparent pricing. Our [pricing page](/pricing) shows what every plan renews at next to today's price, with daily backups, Cloudflare, SSL and free migration included — no surprise add-ons.",
    },
    { type: "h2", id: "web-hosting-cost-per-year", text: "Web Hosting Cost per Year" },
    { type: "p", text: "Monthly prices hide the real bill, so it helps to think in years. A realistic yearly hosting budget, including the renewal price and a domain:" },
    {
      type: "table",
      head: ["Type of site", "Hosting per year", "Domain per year", "Realistic total per year"],
      rows: [
        ["Personal site or blog", "$36–$150", "$10–$20", "$46–$170"],
        ["Small business website", "$90–$300", "$10–$20", "$100–$320"],
        ["Online store (WooCommerce)", "$180–$600", "$10–$20", "$190–$620"],
        ["High-traffic site or app", "$600–$2,400+", "$10–$20", "$610–$2,420+"],
      ],
    },
    { type: "p", text: "Two things move the yearly number more than anything else: the **renewal price** (year two onwards is where cheap plans get expensive) and **add-ons** you have to buy separately, such as backups, a CDN or email. If you want someone else to handle updates, security and backups for you, see what [managed hosting pricing](/managed-hosting) looks like — it usually costs only a few dollars more per month than unmanaged cloud hosting." },
    { type: "h2", id: "how-to-save-money-on-hosting", text: "How to Save Money on Hosting" },
    { type: "h3", text: "1. Pay Annually Instead of Monthly" },
    { type: "p", text: "Most providers offer 20–40% discounts for annual billing compared to month-to-month. If you are committed to a host, annual billing saves $20–$100/year depending on the plan." },
    { type: "h3", text: "2. Use Providers That Include Add-Ons" },
    { type: "p", text: "Choose hosts that include backups, CDN, SSL, and email in the base price. Paying for these separately adds $10–$30/month to your bill — money that is better spent on a higher-tier plan with everything included." },
    { type: "h3", text: "3. Avoid Long-Term Lock-Ins on First Purchase" },
    { type: "p", text: "Some providers require a 36-month commitment to get the lowest introductory price. If you are unhappy with the service after 6 months, you are stuck. Start with a 12-month plan or month-to-month to test the provider, then commit to a longer term if satisfied." },
    { type: "h3", text: "4. Skip Unnecessary Upsells" },
    { type: "p", text: "During checkout, hosting providers often push security add-ons ($5–$15/month), SEO tools ($5/month), and site builders ($3–$5/month). Most of these are available for free through WordPress plugins or third-party services. Only add what you genuinely need." },
    { type: "h3", text: "5. Consider the Total Cost of Ownership" },
    { type: "p", text: "Cheap hosting that causes slow page loads, frequent downtime, or poor support costs your business money indirectly. A site that loads 2 seconds slower can lose 7% of conversions. For an ecommerce store doing $10,000/month, that is $700/month in lost revenue — far more than the $10–$20 difference between cheap and quality hosting." },
    { type: "h2", id: "frequently-asked-questions", text: "Frequently Asked Questions" },
    { type: "h3", text: "What is the cheapest web hosting available in 2026?" },
    { type: "p", text: "The absolute cheapest hosting available is around $1–$2/month from budget providers. However, at this price point, you get limited storage, outdated hardware, slow support, and aggressive renewal pricing. The sweet spot for budget hosting that does not compromise on essentials is $3–$5/month for cloud hosting." },
    { type: "h3", text: "Why does hosting renewal cost so much more than the introductory price?" },
    { type: "p", text: "Hosting providers use introductory pricing as a customer acquisition tool. They sell hosting below cost to attract new customers, then make their profit on renewals. This is an industry-wide practice, though the size of the increase varies. Some providers increase prices by 50%; others increase by 300–400%. Always check renewal pricing before signing up." },
    { type: "h3", text: "Is free web hosting worth it?" },
    { type: "p", text: "Free hosting exists, but it comes with severe limitations: ads on your site, no custom domain, minimal storage, no support, and no security guarantees. For a personal experiment or test site, free hosting is fine. For any business, professional project, or site you want people to actually visit, free hosting is not worth the trade-offs." },
    { type: "h3", text: "How much should a small business spend on hosting?" },
    { type: "p", text: "Most small businesses should budget $5–$25/month ($60–$300/year) for quality cloud hosting. This covers NVMe storage, daily backups, SSL, CDN, and reliable support. Ecommerce businesses processing significant revenue should budget $15–$50/month for managed cloud hosting with better performance and support." },
    { type: "h3", text: "Is it cheaper to host a website myself?" },
    { type: "p", text: "Self-hosting on a home server or personal VPS is technically possible but almost never cost-effective for business websites. When you factor in electricity, hardware depreciation, internet bandwidth, security management time, and the risk of downtime, professional hosting is cheaper and more reliable. Self-hosting is only practical for developers running personal projects or learning server administration." },
  ],
};
