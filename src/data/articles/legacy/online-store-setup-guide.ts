import type { Article } from "../types";

/**
 * Rewritten 2026-12-13 (batch 3): the old version was "crawled - not indexed"
 * in Google and carried unsourced figures (market-share and ecommerce totals).
 * Every number now has a source: Census 3Q 2026 e-commerce report, Shopify
 * pricing page, Stripe pricing, WooPayments fee doc (all read 2026-12-13), and
 * Serverlys WooCommerce plans from data/pricing.ts + the plan screenshot.
 * Slug and published date kept.
 */
export const article: Article = {
  slug: "online-store-setup-guide",
  title: "How to Start an Online Store: Complete Beginner's Guide",
  seoTitle: "How to Start an Online Store: A Beginner's Guide",
  description:
    "How to start an online store step by step: choose products, handle sales tax and licenses, pick a platform, set up payments, shipping and policies, then launch.",
  category: "Ecommerce",
  published: "2026-07-10",
  updated: "2026-12-13",
  body: [
    {
      type: "p",
      text: "Starting an online store is easier than ever in one sense: you can have a working shop with a checkout in an afternoon. What takes longer is everything around it: picking products people will actually buy, sorting out sales tax, choosing between platforms, setting shipping prices that do not eat your profit, and getting your first visitors.",
    },
    {
      type: "p",
      text: "This guide walks you through the whole process in the order you will meet it, written for first-time sellers with no technical background. Each step tells you what to decide, what it costs and where people usually go wrong, with links to deeper guides when you need more detail.",
    },
    {
      type: "callout",
      title: "The short version",
      text: "Validate a product before buying stock. Register your business, get an EIN if you need one, and learn your sales tax obligations. Choose a hosted platform like Shopify for simplicity or a self-hosted one like WooCommerce for control and lower fixed costs. Get a domain, set up card payments, decide on shipping rates, publish your refund, shipping and privacy policies, test every part of checkout, then launch and market through search, email and social media.",
    },
    {
      type: "p",
      text: "Is it worth it? According to the US Census Bureau's [quarterly e-commerce report](https://www.census.gov/retail/ecommerce.html), online retail sales in the third quarter of 2026 were an estimated $347.3 billion, or 17.9% of all US retail sales, and up 10.4% on the same quarter a year earlier. Demand is there. The work is in standing out.",
    },
    { type: "h2", id: "choose-products", text: "Step 1: Choose your niche and products" },
    {
      type: "p",
      text: "Your product decides almost everything else: your margins, shipping costs, legal obligations and how you market. Rather than picking from a list of \"trending\" items, choose a niche where you have an edge, such as knowledge of a hobby, a trade or a community, and then test specific products.",
    },
    {
      type: "p",
      text: "A good product for a new store usually ticks most of these boxes:",
    },
    {
      type: "ul",
      items: [
        "**Steady demand** you can see in Google Trends and marketplace listings, not a one-week spike.",
        "**A healthy margin** after product cost, shipping, payment fees, returns and marketing.",
        "**Small, light and sturdy**, so shipping is cheap and breakage is rare.",
        "**Not heavily regulated.** Children's products, cosmetics, food and supplements all have extra rules.",
        "**Bought again**, so each customer is worth more than one order.",
      ],
    },
    {
      type: "p",
      text: "Our guide to the [best products to sell online](/blog/best-products-to-sell-online) explains how to run these tests, with a worked margin example and categories worth considering. Before ordering inventory in bulk, order samples and, if you can, pre-sell or sell a small batch to prove people will pay.",
    },
    { type: "h2", id: "business-basics", text: "Step 2: Set up the business basics" },
    {
      type: "p",
      text: "Selling online is running a business, and a little paperwork at the start prevents painful surprises later. Requirements vary by country, state and city; the steps below are the usual ones for a US seller. This is general information, not legal or tax advice.",
    },
    { type: "h3", text: "Choose a business structure" },
    {
      type: "p",
      text: "Many small sellers start as a sole proprietor, which needs little paperwork but does not separate your personal and business liabilities. An LLC adds that separation for a modest state filing fee. The SBA's guide to [choosing a business structure](https://www.sba.gov/business-guide/launch-your-business/choose-business-structure) and the IRS page on [business structures](https://www.irs.gov/businesses/small-businesses-self-employed/business-structures) explain the options and their tax treatment.",
    },
    { type: "h3", text: "Get an EIN, licenses and a business bank account" },
    {
      type: "p",
      text: "An Employer Identification Number (EIN) is free from the IRS and needed for LLCs with more than one member, corporations and anyone hiring employees; many sole proprietors get one anyway to avoid giving out their Social Security number. [Apply for an EIN on the IRS website](https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number). Then check which [licenses and permits](https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits) your state and city require, and open a separate business bank account so your bookkeeping stays clean.",
    },
    { type: "h3", text: "Understand sales tax" },
    {
      type: "p",
      text: "Sales tax is the part online sellers most often get wrong. In most US states that have a sales tax, you must register and collect it on sales to customers in your own state. Since the Supreme Court's 2018 South Dakota v. Wayfair decision, states can also require out-of-state sellers to collect tax once their sales into that state pass an \"economic nexus\" threshold, and the thresholds differ by state. Register with your state's revenue department before your first sale (the SBA's [pay taxes page](https://www.sba.gov/business-guide/manage-your-business/pay-taxes) links to every state), and turn on your platform's tax settings or a tax app so the right rate is charged at checkout.",
    },
    { type: "h2", id: "choose-a-platform", text: "Step 3: Choose your ecommerce platform" },
    {
      type: "p",
      text: "There are four main ways to sell online. Many stores combine two, for example their own website plus a marketplace.",
    },
    {
      type: "table",
      head: ["Option", "How it works", "Good for", "Trade-offs"],
      rows: [
        ["Hosted platform (e.g. Shopify)", "Monthly subscription; the platform runs hosting, security and updates", "Beginners who want an all-in-one tool", "Monthly fees rise with plan level; extra fee if you use an outside payment provider; apps add monthly costs"],
        ["Self-hosted (e.g. WooCommerce on WordPress)", "Free open-source software you install on your own hosting", "Owners who want control, content-rich stores, lower fixed costs", "You or your host handle updates, backups and security"],
        ["Marketplaces (e.g. Etsy, Amazon, eBay)", "List products in someone else's store", "Testing demand, reaching existing shoppers", "Per-sale fees, strict rules, you do not own the customer relationship"],
        ["Website builders with a store add-on", "A site builder with basic selling features", "A handful of products alongside a service business", "Fewer ecommerce features as you grow"],
      ],
    },
    {
      type: "p",
      text: "For a first store, the real choice is usually between Shopify and WooCommerce. As of December 2026, Shopify's [pricing page](https://www.shopify.com/pricing) lists its Basic plan at $39 a month billed monthly ($29 a month billed yearly), with Grow at $105 and Advanced at $399 billed monthly. WooCommerce itself is free, and you pay for hosting, a domain and any paid extensions. Our detailed comparison, [Shopify vs. WooCommerce](/blog/woocommerce-vs-shopify), covers costs, fees and who each suits.",
    },
    { type: "h2", id: "domain-and-hosting", text: "Step 4: Get a domain name and hosting" },
    {
      type: "p",
      text: "Your domain is your store's address, and it is worth getting right because changing it later costs you search rankings and printed materials. Keep it short, easy to spell and say aloud, and avoid hyphens and numbers. Our guide on [how to choose a domain name](/blog/how-to-choose-a-domain-name) goes deeper, and you can check availability with a [domain search](/domain-name). Make sure the domain is registered in the business's name and account, not a freelancer's.",
    },
    {
      type: "p",
      text: "On a hosted platform, hosting is included. With WooCommerce, you choose a host. For a store, look for:",
    },
    {
      type: "ul",
      items: [
        "**Free SSL (HTTPS).** Required for taking payments and for browser trust. Our [SSL guide](/blog/ssl-certificate-explained) explains why.",
        "**Daily backups** you can restore yourself, because orders and customer data change every day. Check that [daily backups and free restores](/daily-backups) are part of the plan, not an add-on.",
        "**Fast storage and caching** so product pages and checkout load quickly on phones.",
        "**WordPress and WooCommerce pre-installed or one-click install**, with automatic updates.",
        "**Clear renewal pricing**, so the second year does not surprise you.",
      ],
    },
    {
      type: "p",
      text: "Serverlys [WooCommerce hosting](/ecommerce-hosting) is built for this: every plan includes free SSL, daily backups, LiteSpeed caching, NVMe storage, a free store migrator and a free domain for the first year on 12-month or longer plans. WooCommerce Starter is $4.95 a month on a 36-month plan paid upfront, or $7.95 billed monthly (plus a $2.95 setup fee on the monthly term), and every term renews at the same price.",
    },
    {
      type: "image",
      src: "/blog/plans/woocommerce-plans.webp",
      alt: "Serverlys managed WooCommerce plans: WooCommerce Starter $4.95/mo, Growth $8.95/mo, Pro $14.95/mo and Enterprise $20.95/mo on a 36-month plan, with websites, monthly visits, RAM, free domain, unlimited NVMe storage, free SSL, daily backups and ConvoAI website chat listed for each.",
      w: 1408,
      h: 2099,
      caption:
        "Serverlys WooCommerce plans as shown on [serverlys.com/ecommerce-hosting](/ecommerce-hosting), December 2026. Prices in USD; check the page for current pricing.",
      href: "/ecommerce-hosting",
    },
    { type: "h2", id: "build-your-store", text: "Step 5: Build your store and product pages" },
    {
      type: "p",
      text: "Start with a clean, mobile-friendly theme rather than a flashy one; you can refine the design once orders come in. Then build the parts shoppers actually use:",
    },
    {
      type: "ol",
      items: [
        "**Categories** that match how customers think (by use, size or occasion), not how your supplier labels stock.",
        "**Product pages** with a clear title, several real photos (including scale and detail), price, variants, stock status, shipping time and a description that answers the questions a customer would ask in person. Our guide to [writing product descriptions that sell](/blog/write-product-descriptions-that-sell) shows how, and [website photos with your phone](/blog/website-photos-with-your-phone) covers the pictures.",
        "**A homepage** that says in one sentence what you sell and who it is for, with your best sellers and one clear call to action.",
        "**An About page** with your story and real photos. Small stores win on trust.",
        "**A Contact page** with an email address and, ideally, a phone number or chat. Every Serverlys hosting plan includes ConvoAI Essentials, an [AI chat agent](/ai-agents) that can answer shoppers' questions on your site.",
        "**Search and filters** once you have more than a couple of dozen products.",
      ],
    },
    { type: "h2", id: "payments", text: "Step 6: Set up payments" },
    {
      type: "p",
      text: "Customers expect to pay by card and with digital wallets such as Apple Pay and Google Pay, and many like PayPal as an option. You connect a payment processor to your store, and it charges a fee on each sale. As of December 2026, published standard rates for US online card payments include:",
    },
    {
      type: "table",
      head: ["Processor", "Standard US online card rate", "Notes"],
      rows: [
        ["Stripe", "2.9% + $0.30", "No setup or monthly fee, per [Stripe pricing](https://stripe.com/pricing); works with WooCommerce and most platforms"],
        ["WooPayments", "2.90% + $0.30", "+1.50% for international cards and +1.00% for currency conversion, per the [WooPayments fee page](https://woocommerce.com/document/woocommerce-payments/fees-and-debits/fees/); no monthly fee"],
        ["Shopify Payments", "2.9% + 30¢ on Basic, 2.7% + 30¢ on Grow, 2.5% + 30¢ on Advanced", "Shopify adds a 2%, 1% or 0.6% fee if you use a different provider, per [Shopify pricing](https://www.shopify.com/pricing)"],
      ],
    },
    {
      type: "p",
      text: "Use the processor's own hosted or embedded payment fields rather than collecting card numbers yourself. That keeps card data off your website, which greatly reduces your security and PCI compliance burden. Turn on fraud screening, and test a real purchase with a small amount before launch, including a refund.",
    },
    { type: "h2", id: "shipping", text: "Step 7: Plan shipping and fulfilment" },
    {
      type: "p",
      text: "Shipping is where many new stores quietly lose money. Weigh and measure each product in its packaging, then get real quotes from carriers. Many parcels are priced by size as well as weight (dimensional weight), so oversized boxes are expensive. Then choose a pricing approach:",
    },
    {
      type: "table",
      head: ["Shipping strategy", "How it works", "Watch out for"],
      rows: [
        ["Flat rate", "One price for every order (e.g. $6)", "Losing money on heavy or long-distance orders"],
        ["Free shipping over a threshold", "Free above an order value, paid below it", "Set the threshold above your average order so it lifts basket size"],
        ["Free shipping always", "Cost built into product prices", "Prices can look high next to competitors"],
        ["Calculated at checkout", "Live carrier rates by weight and destination", "Surprise costs at checkout can cause abandoned carts"],
        ["Local pickup or delivery", "Customers collect, or you deliver nearby", "Clear pickup hours and instructions"],
      ],
    },
    {
      type: "p",
      text: "State realistic delivery times on product pages and at checkout, and keep to them. In the US, the FTC's [Mail, Internet, or Telephone Order Merchandise Rule](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule) requires you to ship within the time you advertise, or within 30 days if you state no time, and to offer customers the option to cancel for a full refund if you cannot.",
    },
    { type: "h2", id: "policies", text: "Step 8: Write your store policies" },
    {
      type: "p",
      text: "Clear policies build trust and save you from arguments later. At minimum, publish these and link them in your footer and at checkout:",
    },
    {
      type: "ul",
      items: [
        "**Refund and return policy:** time limit, condition of items, who pays return shipping and how refunds are issued. Our guide to [writing a return and refund policy](/blog/return-and-refund-policy-online-store) includes what to cover.",
        "**Shipping policy:** where you ship, costs, processing times and what happens with lost or damaged parcels.",
        "**Privacy policy:** what customer data you collect and why. If you sell to people in the EU or UK, read our [GDPR website compliance](/blog/gdpr-website-compliance) guide.",
        "**Terms of service:** the rules of buying from your store.",
      ],
    },
    { type: "h2", id: "test-and-launch", text: "Step 9: Test everything, then launch" },
    {
      type: "p",
      text: "Before you tell anyone about the store, place test orders as a customer would: on a phone and a computer, with a discount code, with different shipping addresses, and through to the confirmation email. Check that tax is calculated correctly, that order notifications reach you, and that a refund works. Our [online store pre-launch checklist](/blog/online-store-pre-launch-checklist) lists every check in order.",
    },
    {
      type: "p",
      text: "Also connect analytics before launch so you have data from day one: [Google Analytics 4](/blog/google-analytics-4-guide) with ecommerce events shows which products people view, add to cart and buy.",
    },
    { type: "h2", id: "marketing", text: "Step 10: Market your store" },
    {
      type: "p",
      text: "A new store gets almost no visitors by default. Combine a few channels rather than relying on one:",
    },
    {
      type: "ul",
      items: [
        "**Search engines.** Write unique product and category descriptions, use descriptive page titles, and add helpful content such as buying guides. Submit your products to Google Merchant Center so they can appear in Google's free shopping listings. Our [WordPress SEO guide](/blog/wordpress-seo-guide) covers the basics for WooCommerce stores.",
        "**AI shopping assistants.** People increasingly ask AI assistants what to buy. Our guide to [getting your products into ChatGPT shopping](/blog/get-your-products-into-chatgpt-shopping) explains what helps.",
        "**Email.** Offer something worthwhile for signing up, send a welcome series, and set up [abandoned cart recovery](/blog/abandoned-cart-recovery) emails.",
        "**Social media.** Show products in use, behind the scenes and customer photos (with permission). Choose one or two platforms where your buyers actually spend time.",
        "**Your existing network.** Friends, local groups, communities around your niche and any customers you already serve.",
      ],
    },
    { type: "h2", id: "startup-costs", text: "How much does it cost to start an online store?" },
    {
      type: "p",
      text: "Costs vary most with inventory, but the store itself can be inexpensive. A typical first-year breakdown looks like this:",
    },
    {
      type: "table",
      head: ["Cost", "Shopify route", "WooCommerce route"],
      rows: [
        ["Platform", "From $29/month billed yearly or $39 billed monthly (Basic, as of December 2026)", "WooCommerce plugin is free"],
        ["Hosting", "Included", "Serverlys WooCommerce Starter from $4.95/month (36-month term) or $7.95 billed monthly"],
        ["Domain", "Bought separately or through the platform", "Free for the first year on 12-month or longer Serverlys plans"],
        ["Theme", "Free themes available; paid themes cost extra", "Free themes available; paid themes cost extra"],
        ["Apps or extensions", "Many are monthly subscriptions", "Many free; premium extensions are often annual licenses"],
        ["Payment processing", "Per sale, rates above", "Per sale, rates above"],
        ["Business setup", "State filing fees, licenses (varies by state)", "State filing fees, licenses (varies by state)"],
        ["Inventory and packaging", "Depends entirely on your products", "Depends entirely on your products"],
      ],
    },
    { type: "h2", id: "common-mistakes", text: "Common mistakes new store owners make" },
    {
      type: "ul",
      items: [
        "**Buying lots of stock before proving demand.** Start small, reorder what sells.",
        "**Pricing without counting every cost.** Shipping, fees, returns and marketing all come out of the price.",
        "**Ignoring sales tax** until a state sends a letter. Register before you start selling.",
        "**Using supplier photos and copied descriptions** that look identical to every other store and do nothing for search.",
        "**A slow, cluttered mobile checkout.** Most shoppers arrive on a phone; test checkout on yours.",
        "**Hidden shipping costs.** Show costs or a free-shipping threshold early, not as a surprise at the last step.",
        "**Launching and waiting.** Plan your first month of marketing before you go live.",
      ],
    },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "How much money do I need to start an online store?" },
    {
      type: "p",
      text: "The store itself can cost under a few hundred dollars for the first year, covering a platform or hosting, a domain and a free or low-cost theme. The larger cost is usually inventory, packaging and marketing, which depend on what you sell. Digital products, print-on-demand and made-to-order goods let you start with very little stock.",
    },
    { type: "h3", text: "Do I need a business license to sell online?" },
    {
      type: "p",
      text: "Many states and cities require a general business license, and most states with a sales tax require a seller's permit before you collect tax, even for online-only businesses. Requirements vary by location and by what you sell, so check with your state and city, using the SBA's licenses and permits guide as a starting point.",
    },
    { type: "h3", text: "Do I have to charge sales tax on online sales?" },
    {
      type: "p",
      text: "In most US states with a sales tax, you must collect it on taxable sales to customers in your own state, and you may also have to collect it in other states once your sales there pass that state's economic nexus threshold. Register with your state revenue department and use your platform's tax settings or a tax tool to charge the right rates.",
    },
    { type: "h3", text: "Is Shopify or WooCommerce better for beginners?" },
    {
      type: "p",
      text: "Shopify is usually quicker to set up because the platform handles hosting, security and updates for a monthly fee. WooCommerce has a short learning curve on top of WordPress but costs less in fixed fees, gives you full control and suits stores that want strong content and SEO. With managed WooCommerce hosting, the host takes care of most of the technical upkeep.",
    },
    { type: "h3", text: "How long does it take to set up an online store?" },
    {
      type: "p",
      text: "A basic store with a few products can be set up in a day or two. Allow a few weeks for the full process, including business registration, product photos and descriptions, policies, payment and shipping setup, and testing, especially if you are ordering samples or inventory.",
    },
    { type: "h3", text: "Can I sell both physical and digital products?" },
    {
      type: "p",
      text: "Yes. Both WooCommerce and Shopify support physical products and digital downloads, and both can handle services and subscriptions through built-in features, apps or extensions. Digital products are a useful add-on because they have no shipping cost.",
    },
    { type: "h2", id: "start-your-store", text: "Start your store on solid ground" },
    {
      type: "p",
      text: "You do not need to get everything perfect before launch, but you do need the foundations right: a validated product, the paperwork done, secure payments, honest shipping times and clear policies. Everything else you can improve as orders come in. When you are ready to build on WooCommerce, Serverlys [WooCommerce hosting](/ecommerce-hosting) comes with the store essentials included and a 30-day money-back guarantee. Already selling elsewhere? Our team can help [migrate your site](/migrations). And if you would rather have the store designed and built for you, see our [website design plans](/website-design).",
    },
  ],
};
