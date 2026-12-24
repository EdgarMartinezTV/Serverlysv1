import type { Article } from "../types";

/*
 * Rewritten 2026-12-13 (30-article program, batch 2). Slug kept: it ranks.
 * Retitled "How Much Does a Website Cost in 2027?". Every third-party number
 * is dated "as of December 2026" and sourced:
 *   - Squarespace $19-$99/mo billed annually, free domain first year
 *     (squarespace.com/pricing, read 2026-12-13).
 *   - WordPress.com Personal $4/mo to Commerce $45/mo billed yearly, free
 *     plan on a subdomain (wordpress.com/pricing, read 2026-12-13).
 *   - WebFX published ranges: freelancer $500-$10,000+, agency
 *     $3,000-$30,000+, ecommerce/large $10,000-$50,000+ (webfx.com, page
 *     modified 2026-12-04). Labelled as one agency's published ranges.
 *   - BLS median pay for web developers and digital designers, $47.85/hour
 *     (May 2025), used as context only, not as a freelance rate.
 * Serverlys facts: design plans $1,399 / $1,899 / $2,699 / $5,295.95 one-time,
 * plus tax, hosting separate except Signature (12 months Business Cloud),
 * full refund until the first draft (src/data/design-plans.ts + the
 * design-plans screenshot); hosting TERM_PRICES (Starter 36 months $178.20,
 * 12 months $83.40, monthly $7.95 + $2.95 setup) and free first-year domain on
 * 12/24/36-month terms (src/data/pricing.ts + hosting-plans screenshot); .com
 * renews at $20.95 (src/data/tld-catalog.ts). Both screenshots are embedded.
 * Example budgets are arithmetic on those published prices, labelled as
 * illustrations, not customer data. Removed: the old "what real businesses
 * spend" scenarios and ROI claims, which had no source.
 */
export const article: Article = {
  slug: "website-cost-guide",
  title: "How Much Does a Website Cost in 2027?",
  seoTitle: "How Much Does a Website Cost in 2027? Real Price Ranges",
  description:
    "What a small business website costs heading into 2027: DIY, builder, freelancer and agency price ranges, one-time vs yearly costs, and what drives the price.",
  category: "Getting started",
  published: "2026-07-02",
  updated: "2026-12-13",
  body: [
    { type: "p", text: "Ask how much a website costs and you will hear everything from \"free\" to \"fifty thousand dollars\". Both can be true. The price depends far less on the website itself than on who builds it, how much of it is custom, and what it has to do beyond showing information." },
    { type: "p", text: "This guide gives you realistic ranges for each way of getting a website, separates the one-time costs from the ones you pay every year, and shows what pushes a quote up or down. Prices are as of December 2026, with sources linked; nobody can tell you exact 2027 prices yet, so treat these as today's going rates, not a forecast." },
    {
      type: "callout",
      title: "The short version",
      text: "**Doing it yourself** on WordPress costs little more than hosting and a domain, often under $150 a year, plus your time. **A website builder** runs roughly $50 to $1,200 a year depending on the plan. **A freelancer** typically charges somewhere between a few hundred and several thousand dollars for a small business site, and **an agency** from about $3,000 to $30,000 or more. Whatever you pay up front, budget for the yearly costs too: hosting, domain renewal and maintenance.",
    },
    { type: "h2", id: "at-a-glance", text: "Website costs at a glance (as of December 2026)" },
    {
      type: "table",
      head: ["How you get the site", "Up-front cost", "Yearly running cost", "Best for"],
      rows: [
        ["Do it yourself (WordPress on hosting)", "$0 to a few hundred dollars for a premium theme or plugins", "Hosting plus domain: from about $80 to $300", "Owners with time who like to learn"],
        ["Website builder", "$0", "About $50 to $1,200 for the subscription", "Simple sites you want to edit yourself"],
        ["Freelancer", "About $500 to $10,000+", "Hosting, domain, plus any maintenance you agree", "Small sites with a clear brief"],
        ["Agency or design studio", "About $3,000 to $30,000+", "Hosting, domain, often a care plan", "Custom design, more pages, stores, integrations"],
        ["Large or ecommerce build", "About $10,000 to $50,000+", "Higher: hosting, apps, payment fees, maintenance", "Stores and complex sites"],
      ],
    },
    { type: "p", text: "Builder figures come from [Squarespace](https://www.squarespace.com/pricing) and [WordPress.com](https://wordpress.com/pricing/) published pricing; freelancer, agency and large-build ranges are the ones published by the agency [WebFX](https://www.webfx.com/web-design/pricing/website-costs/). Other surveys and agencies publish different ranges, and many are written by companies that sell the service, so use these as orientation rather than a quote." },
    { type: "h2", id: "diy", text: "Option 1: Build it yourself on WordPress" },
    { type: "p", text: "The WordPress software is free. What you pay for is a domain and hosting, plus anything optional such as a premium theme. If you are comfortable learning, this is by far the cheapest way to get a professional site that you fully own." },
    { type: "ul", items: [
      "**Domain:** a yearly fee that varies by registrar and extension (a .com renews at $20.95 a year at Serverlys as of December 2026), and many hosting plans include the first year free. Our guide on [how to get a free domain name](/blog/how-to-get-a-free-domain-name) explains the catch.",
      "**Hosting:** a few dollars to around $25 a month for a small business site. Our guide to [web hosting costs](/blog/web-hosting-cost-2026) breaks this down.",
      "**SSL certificate:** free on most hosts today.",
      "**Theme and plugins:** free options cover most small business needs; premium themes and plugin licences usually renew yearly if you buy them.",
      "**Your time:** the real cost. Expect an afternoon for setup and days to weeks for writing and polishing the content.",
    ] },
    { type: "p", text: "For example, Serverlys cloud hosting starts at $4.95/mo on a 36-month plan ($178.20 paid upfront, renewing at the same price) or $7.95/mo billed monthly, and plans of 12 months or longer include a .com, .net, .org or .info free for the first year." },
    {
      type: "image",
      src: "/blog/plans/hosting-plans.webp",
      alt: "Serverlys cloud hosting plan cards: Starter Cloud $4.95/mo, Plus Cloud $8.95/mo, Turbo Cloud $14.95/mo (most popular) and Business Cloud $20.95/mo on a 36-month plan paid upfront, each with a free domain for one year, free SSL, free daily backups, free website migration and a 30-day money-back guarantee.",
      w: 1408,
      h: 1749,
      caption: "Serverlys cloud hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD for a 36-month plan paid upfront; check the page for current pricing.",
      href: "/hosting",
    },
    { type: "p", text: "Our guide to [creating a WordPress website](/blog/how-to-create-a-wordpress-website) walks you through the whole build." },
    { type: "h2", id: "builder", text: "Option 2: Use a website builder" },
    { type: "p", text: "Builders bundle hosting, templates and an editor into one subscription. You pay nothing up front and a monthly or yearly fee for as long as the site exists. As of December 2026, Squarespace lists plans from $19 to $99 a month billed annually ($25 to $139 billed monthly), and WordPress.com lists paid plans from $4 to $45 a month billed yearly, plus a free plan on a WordPress.com subdomain. Both include a domain free for the first year on annual plans." },
    { type: "p", text: "Builders are quick and simple. The trade-offs are that the subscription is usually higher than hosting alone, store and booking features often need a more expensive tier, and moving away later can mean rebuilding the site. Our comparison of [WordPress vs Webflow and Squarespace](/blog/wordpress-vs-webflow-squarespace) goes through the differences." },
    { type: "h2", id: "freelancer", text: "Option 3: Hire a freelancer" },
    { type: "p", text: "A freelancer can build a small business site on WordPress or a builder for a fraction of an agency's price. WebFX's published range for freelance design is $500 to $10,000 or more, which shows how wide the market is. For context on hourly costs, the U.S. Bureau of Labor Statistics puts the [median pay for web developers and digital designers](https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm) at $47.85 an hour (May 2025); that is what employees earn, and freelancers set their own rates on top of covering their own costs." },
    { type: "p", text: "Freelancers vary more than anyone else on this list. A good one is excellent value; the risk is what happens if they become unavailable halfway through, or after launch when something breaks. Get a written scope, a portfolio of live sites, and make sure your domain and hosting are in your own name. Our guide to [freelancer vs agency](/blog/freelancer-vs-agency) covers what to ask." },
    { type: "h2", id: "agency", text: "Option 4: Hire an agency or design studio" },
    { type: "p", text: "Agencies and studios cost more because you get a team: design, development, content and project management, with someone to call after launch. WebFX publishes $3,000 to $30,000 or more for agency design, and $10,000 to $50,000 or more for ecommerce and large sites. The low end is a template-based site with a handful of pages; the high end is custom design, many pages, an online store and integrations." },
    { type: "p", text: "Serverlys [website design](/website-design) plans sit at the lower end of that range with fixed starting prices: **Starter from $1,399**, **Plus from $1,899** and **Pro from $2,699**, all one-time, plus tax, each with a custom homepage, WordPress build, SEO-friendly blog and analytics setup. **Signature, from $5,295.95**, adds a custom design on every page, an online store with payments and bookings, a logo and brand kit, ConvoAI AI chat trained on your business and 12 months of Business Cloud hosting. Every project is fixed in a written scope before work starts, with a full refund available until your first draft." },
    {
      type: "image",
      src: "/blog/plans/design-plans.webp",
      alt: "Serverlys website design plan cards: Starter from $1,399 one-time (5 subpages), Plus from $1,899 (10 subpages, most popular), Pro from $2,699 (15 subpages) and Signature from $5,295.95 (30 subpages, online store, payments and bookings, custom logo, ConvoAI chat and 12 months of Business Cloud hosting). Header notes: one-time price, no subscription; full refund until your first draft.",
      w: 1408,
      h: 1654,
      caption: "Serverlys website design plans as shown on [serverlys.com/website-design](/website-design), December 2026. Starting prices in USD, one-time, plus tax; hosting is separate except on Signature. Check the page for current pricing.",
      href: "/website-design",
    },
    { type: "h2", id: "one-time-vs-yearly", text: "One-time vs yearly costs" },
    { type: "p", text: "The most common budgeting mistake is counting the build and forgetting the running costs. Here is what falls where:" },
    {
      type: "table",
      head: ["Cost", "One-time or recurring", "Typical range (Dec 2026)", "Notes"],
      rows: [
        ["Design and build", "One-time", "$0 (DIY) to $30,000+", "Depends on who builds it and how custom it is"],
        ["Domain name", "Yearly", "Varies by registrar; $20.95 a year for a .com at Serverlys", "Often free in year one with hosting; check the renewal price"],
        ["Hosting", "Monthly or yearly", "About $60 to $300 a year for a small site", "Longer terms usually cost less per month"],
        ["SSL certificate", "Yearly", "Usually $0", "Free certificates are standard on most hosts"],
        ["Website builder subscription", "Monthly or yearly", "About $50 to $1,200 a year", "Replaces hosting if you use a builder"],
        ["Premium theme or plugins", "One-time or yearly", "$0 to a few hundred dollars", "Many licences must be renewed yearly for updates"],
        ["Logo and branding", "One-time", "$0 to several thousand dollars", "Included in some design packages"],
        ["Content: writing and photos", "One-time, then occasional", "$0 (your own) upward", "Real photos of your work beat stock images"],
        ["Business email", "Monthly", "A few dollars per mailbox", "Separate from hosting with many providers"],
        ["Maintenance and updates", "Monthly or your own time", "$0 (DIY) to hundreds a month", "Updates, backups, security, small edits"],
        ["Payment processing", "Per sale", "A percentage plus a fixed fee per transaction", "Only if you sell online"],
        ["Moving an existing site", "One-time", "$0 to a few hundred dollars", "Many hosts migrate for free"],
      ],
    },
    { type: "p", text: "Moving from another host? Our guide to [website migration costs](/blog/website-migration-cost) explains when it is free and when it is not; at Serverlys, migration is free on every hosting plan." },
    { type: "h2", id: "price-drivers", text: "What drives the price up or down" },
    { type: "p", text: "Two quotes for \"a website\" can differ tenfold because they describe different projects. These are the factors that move the price most:" },
    { type: "ol", items: [
      "**Custom design vs a template.** A designer creating your layout from scratch takes far longer than adapting an existing theme.",
      "**Number of pages.** Each page needs design, content and testing. Five pages and thirty pages are different projects.",
      "**Selling online.** A store adds product setup, payments, shipping, taxes and testing. It is usually the single biggest jump in price.",
      "**Bookings, quotes and integrations.** Connecting a booking system, CRM or custom form takes development time; at Serverlys that's [custom web development](/website-development), billed at a published hourly rate.",
      "**Who writes the content.** If you supply finished text and photos, the project is faster and cheaper. Copywriting and photography are often extra.",
      "**Branding.** A logo and brand kit can be part of the project or a separate cost.",
      "**SEO and speed work.** Basic on-page SEO is often included; ongoing SEO is a separate service.",
      "**Languages.** Each extra language multiplies content and testing.",
      "**Revisions and timeline.** Unlimited revisions or a rush deadline cost more.",
    ] },
    { type: "h2", id: "example-budgets", text: "Three example budgets" },
    { type: "p", text: "These are illustrations calculated from the Serverlys prices shown above in December 2026, not real customers' spending. Taxes are not included." },
    { type: "h3", text: "Do it yourself, smallest budget" },
    { type: "p", text: "Starter Cloud hosting on a 12-month plan is $83.40, and the free first-year .com brings year one to **$83.40**. In year two you pay $83.40 for hosting plus $20.95 to renew the .com: **$104.35**. On a 36-month plan instead, you pay $178.20 once for three years of hosting, plus two .com renewals ($41.90): **$220.10 over three years**." },
    { type: "h3", text: "A professionally designed site" },
    { type: "p", text: "The Starter design plan from $1,399 plus Starter Cloud hosting on a 36-month plan ($178.20) comes to **$1,577.20 up front**, covering the build and three years of hosting with the first year of the domain free. After that, the running cost is the .com renewal ($20.95 a year) until the hosting term renews." },
    { type: "h3", text: "Store, bookings and branding" },
    { type: "p", text: "The Signature plan from $5,295.95 includes the online store, payments, bookings, logo and brand kit and the first 12 months of Business Cloud hosting. From year two, budget for hosting at the plan's published price, the domain renewal and the payment processor's per-sale fees." },
    { type: "h2", id: "accurate-quote", text: "How to get an accurate quote" },
    { type: "ul", items: [
      "**Write a one-page brief:** what the business does, the pages you need, what the site must do (calls, bookings, sales), and two or three sites you like.",
      "**Ask for a written scope** listing pages, features, revisions, timeline and what is excluded.",
      "**Ask what happens after launch:** who fixes things, who updates WordPress, and what that costs.",
      "**Confirm ownership:** the domain, hosting account and site files should be in your name, and you should receive every login.",
      "**Compare like with like:** a $1,500 quote and a $6,000 quote are rarely for the same work. Line up the scopes, not just the totals.",
    ] },
    { type: "p", text: "Not sure what your site needs to do? Our guide on [why your business needs a website](/blog/why-your-business-needs-a-website) and our [small business website examples](/blog/small-business-website-examples) help you decide what to include." },
    { type: "h2", id: "common-mistakes", text: "Common mistakes" },
    { type: "ul", items: [
      "**Budgeting only for the build.** Hosting, domain renewal and maintenance continue every year.",
      "**Comparing first-year prices.** Check what hosting, domains and builder plans renew at.",
      "**Letting someone else own the domain.** If the designer registers it in their name, you do not control your own address.",
      "**Choosing the cheapest quote without a scope.** Cheap projects often grow through \"extras\" that were never written down.",
      "**Paying for features you will not use.** A five-page service business site does not need an agency-level build.",
      "**Skipping maintenance.** An un-updated WordPress site becomes slower and less secure over time; either do it yourself or pay someone to, for example with a [website maintenance plan](/site-management).",
    ] },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "How much does a small business website cost?" },
    { type: "p", text: "As of December 2026, a small business website costs from under $150 a year if you build it yourself on WordPress, about $50 to $1,200 a year on a website builder, roughly $500 to $10,000 from a freelancer and about $3,000 to $30,000 or more from an agency, plus yearly hosting, domain and maintenance costs." },
    { type: "h3", text: "How much does it cost to run a website every year?" },
    { type: "p", text: "For a typical small business site, the unavoidable yearly costs are hosting (roughly $60 to $300) and the domain renewal (a .com renews at $20.95 a year at Serverlys, and prices vary by registrar). Add premium plugin renewals, business email and maintenance if you use them; maintenance ranges from your own time to hundreds of dollars a month for a managed service." },
    { type: "h3", text: "Is it cheaper to build a website myself?" },
    { type: "p", text: "In money, yes: a DIY WordPress site can cost little more than hosting and a domain. In time, it costs an afternoon to set up and usually days to weeks to write and polish. It is the right choice if you enjoy learning and your site is fairly simple." },
    { type: "h3", text: "How much do Serverlys website design plans cost?" },
    { type: "p", text: "As of December 2026, Serverlys website design plans start at $1,399 for Starter, $1,899 for Plus and $2,699 for Pro, one-time plus tax, with hosting separate. Signature starts at $5,295.95 and includes an online store, payments, bookings and 12 months of Business Cloud hosting." },
    { type: "h3", text: "Why do website quotes vary so much?" },
    { type: "p", text: "Because they describe different projects. Custom design, the number of pages, an online store, integrations, copywriting, branding and the number of revisions all change the amount of work. Ask each provider for a written scope and compare those, not only the totals." },
    { type: "h3", text: "Will websites cost more in 2027?" },
    { type: "p", text: "Nobody can say with certainty. The ranges in this guide are prices published as of December 2026. Hosting, builder and domain prices are set by each provider and can change at any time, so check current pricing pages before you budget." },
    { type: "h2", id: "next-steps", text: "Get a website built at a fixed price" },
    { type: "p", text: "If you would rather not build it yourself, our [website design plans](/website-design) give you a custom-designed WordPress site from $1,399 one-time, with the scope fixed in writing before work starts. Want to see how a project runs first? Read [our process](/our-process). Prefer to do it yourself? Start with a [hosting plan](/hosting) and a free first-year domain." },
  ],
};
