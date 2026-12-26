/**
 * One article published 2026-12-26 (Ecommerce).
 *
 *   · sales-tax-for-online-stores
 *                         "sales tax for online stores", "do I have to charge
 *                         sales tax online", "economic nexus", "ecommerce
 *                         sales tax by state" (estimated targets, volumes not
 *                         verified). US only. Answered in the first two
 *                         paragraphs.
 *
 * Linked, not repeated:
 *   - online-store-setup-guide (has one paragraph on sales tax; this is the
 *     full version), set-shipping-rates-online-store, woocommerce-vs-shopify,
 *     return-and-refund-policy-online-store, accept-payments-on-your-website,
 *     online-store-pre-launch-checklist, llc-vs-sole-proprietorship (same day).
 *
 * External facts (all checked 2026-12-26):
 *   - Wayfair overruled the physical presence rule:
 *     law.cornell.edu/supremecourt/text/17-494
 *   - "If you have a physical presence in a state, you are not a Remote Seller
 *     and are required to register in that state regardless of the amount of
 *     sales"; state thresholds; central registration; CSP services free to
 *     qualifying sellers: streamlinedsalestax.org (remote-seller-state-guidance,
 *     about-sstgb, certified-service-providers-about).
 *   - California more than $500,000, preceding or current calendar year:
 *     cdtfa.ca.gov/industry/wayfair/
 *   - Texas safe harbor under $500,000 total Texas revenue, preceding twelve
 *     calendar months: comptroller.texas.gov/taxes/sales/remote-sellers.php
 *   - New York more than $500,000 AND more than 100 sales, preceding four sales
 *     tax quarters: tax.ny.gov/pubs_and_bulls/publications/sales/nexus.htm
 *   - Florida more than $100,000 taxable remote sales, previous calendar year:
 *     floridarevenue.com/taxes/Pages/consumer.aspx
 *   - Illinois $100,000 or more, 12-month lookback, 200-transaction test removed
 *     2026-01-01; inventory in Illinois = not a remote retailer; in-state sales
 *     use the origin rate, out-of-state-sourced sales the destination rate:
 *     tax.illinois.gov/research/publications/bulletins/fy-2026-12.html
 *   - Washington more than $100,000 gross receipts, current or prior year,
 *     marketplace and exempt sales count, shipping is part of the selling
 *     price: dor.wa.gov .../remote-sellers
 *   - No statewide sales tax: Delaware (revenue.delaware.gov doing-business
 *     page), Montana (revenue.mt.gov/taxes/general-sales-tax), Oregon
 *     (oregon.gov/dor sales-tax page), New Hampshire (revenue.nh.gov FAQ; site
 *     blocks automated fetches, read through the search index only). Alaska:
 *     local taxes, $100,000 threshold for remote sellers: arsstc.org.
 *   - Marketplaces: CDTFA Marketplace Facilitator Act guide; Texas
 *     marketplace-providers-sellers page (Texas sellers still need a permit).
 *   - Shipping: NY TB-ST-838 shipping_and_delivery_charges.htm; CDTFA
 *     Publication 100.
 *   - Clothing: NY exempt from the 4% state tax under $110 per item; most
 *     clothing exempt in Pennsylvania (pa.gov sales-use page).
 *   - NY registration, penalties up to $10,000 and zero returns: tax.ny.gov
 *     how_to_register and filing_requirements bulletins.
 *   - WooCommerce menus and WooCommerce Tax limits: woocommerce.com docs.
 *   - Shopify menus and "doesn't remit": help.shopify.com/en/manual/taxes/us
 *     and /us-tax-setup.
 *
 * Fictional: Alder Lane Candles and all of its figures. No Serverlys prices.
 */
import type { Article } from "./types";

export const batch20261226Ecommerce: readonly Article[] = [
  {
    slug: "sales-tax-for-online-stores",
    title: "Sales tax for online stores: a plain-English US guide",
    description:
      "When a US online store must collect sales tax: nexus, state thresholds, marketplaces, shipping, exempt products, and setup in WooCommerce and Shopify.",
    category: "Ecommerce",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "A US online store has to collect sales tax in every state where two things are true: the store has **nexus** (a tax connection to that state), and what it sells is **taxable** there. For most new stores that means one state, the one you work from. Other states join the list when you keep stock or staff there, or when your sales into them pass a set amount.",
      },
      {
        type: "p",
        text: "So you don't need to register in 45 states on day one. You do need to register at home before your first taxable sale, keep a running total of sales by state, and act when one crosses its line. This guide covers how to do that, with thresholds checked on state websites as of December 2026.",
      },
      {
        type: "callout",
        title: "General information, not tax advice",
        text: "Sales tax is set by each state, and rules change. This article explains how the system works so you can ask the right questions. It is not legal or tax advice. Confirm your own situation with the state's revenue department or a tax professional.",
      },
      { type: "h2", id: "physical-vs-economic-nexus", text: "Nexus: physical vs economic" },
      {
        type: "p",
        text: "Nexus is the connection that lets a state require you to collect its tax. There are two main kinds.",
      },
      { type: "h3", text: "Physical nexus" },
      {
        type: "p",
        text: "You have a real presence in the state: a home office, a shop, employees, or stock. There is usually no minimum. The Streamlined Sales Tax Governing Board, a body many states belong to, [puts it plainly](https://www.streamlinedsalestax.org/for-businesses/remote-seller-faqs/remote-seller-state-guidance): with a physical presence you \"are required to register in that state regardless of the amount of sales.\"",
      },
      {
        type: "p",
        text: "Inventory is the part people miss. If a fulfillment company stores your products in another state, that can create physical nexus there. Illinois, for example, says a retailer that fills any orders from inventory in Illinois is not a remote retailer. Ask your fulfillment provider which states your stock sits in.",
      },
      { type: "h3", text: "Economic nexus" },
      {
        type: "p",
        text: "You have no presence in the state, but you sell enough into it. This dates from 2018, when the Supreme Court decided [South Dakota v. Wayfair](https://www.law.cornell.edu/supremecourt/text/17-494) and threw out the old rule that a seller needed a physical presence before a state could make it collect. States responded by setting sales thresholds for out-of-state sellers.",
      },
      { type: "h2", id: "state-thresholds", text: "How thresholds vary: six state examples" },
      {
        type: "p",
        text: "There is no national threshold. States differ on the amount, the period they measure, and which sales count. These six show the range, as of December 2026:",
      },
      {
        type: "table",
        head: ["State", "Threshold for out-of-state sellers", "Period measured"],
        rows: [
          ["[California](https://cdtfa.ca.gov/industry/wayfair/)", "More than $500,000 in sales of physical goods", "Current or preceding calendar year"],
          ["[Texas](https://comptroller.texas.gov/taxes/sales/remote-sellers.php)", "$500,000 in total Texas revenue, taxable or not", "Preceding 12 calendar months"],
          ["[New York](https://www.tax.ny.gov/pubs_and_bulls/publications/sales/nexus.htm)", "More than $500,000 and more than 100 sales (both)", "Preceding four sales tax quarters"],
          ["[Florida](https://floridarevenue.com/taxes/Pages/consumer.aspx)", "More than $100,000 in taxable remote sales", "Previous calendar year"],
          ["[Illinois](https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html)", "$100,000 or more in gross receipts", "12-month lookback"],
          ["[Washington](https://dor.wa.gov/taxes-rates/retail-sales-tax/marketplace-fairness-leveling-playing-field/remote-sellers)", "More than $100,000 in gross receipts", "Current or prior year"],
        ],
      },
      {
        type: "p",
        text: "Two details matter as much as the dollar figure. First, **what counts**. Washington includes exempt sales and sales made through marketplaces; Florida measures taxable remote sales. Second, **transaction counts**. Some states also use a test of 200 separate sales, which a store with cheap products can hit quickly. States have been dropping it: Illinois removed its version on January 1, 2026. Older lists online may still show it, so always check the state's own page.",
      },
      { type: "h2", id: "states-with-no-sales-tax", text: "States with no statewide sales tax" },
      {
        type: "p",
        text: "Five states have no general statewide sales tax: Alaska, Delaware, Montana, New Hampshire and Oregon. For most online orders shipped to the last four, there is no sales tax to collect.",
      },
      {
        type: "ul",
        items: [
          "**Alaska is the exception.** Its cities and boroughs can charge their own tax. The [Alaska Remote Seller Sales Tax Commission](https://arsstc.org/business-sellers/) runs one system for member communities, with a threshold of $100,000 in gross sales into Alaska.",
          "**Delaware taxes sellers instead.** It has no sales tax, but businesses operating there need a license and pay a [gross receipts tax](https://revenue.delaware.gov/business-tax-forms/doing-business-in-delaware/).",
          "**Being based in one of these states does not exempt you elsewhere.** [Oregon's revenue department](https://www.oregon.gov/dor/programs/businesses/pages/sales-tax.aspx) tells its online sellers that they must collect for other states whose requirements they meet.",
        ],
      },
      { type: "h2", id: "marketplace-sales", text: "Selling on Amazon, Etsy or eBay: marketplace rules" },
      {
        type: "p",
        text: "When you sell through a marketplace, the marketplace is usually the one that collects and pays the tax. These are called **marketplace facilitator** laws. [California](https://cdtfa.ca.gov/industry/MPFAct.htm), for instance, makes the facilitator generally responsible for tax on sales made through its marketplace and delivered to California customers.",
      },
      {
        type: "p",
        text: "That does not take you out of the picture:",
      },
      {
        type: "ul",
        items: [
          "**Your own website is separate.** Orders on your WooCommerce or Shopify store are your sales, and the tax on them is your job.",
          "**You may still need a permit.** [Texas](https://comptroller.texas.gov/taxes/sales/marketplace-providers-sellers.php) requires Texas-based sellers to hold one and file returns even if they only sell through a marketplace.",
          "**Marketplace sales can count toward a threshold,** as they do in Washington.",
          "**Keep the records.** Texas asks sellers to keep marketplace sales records for at least four years.",
        ],
      },
      { type: "h2", id: "worked-example", text: "A worked example" },
      {
        type: "p",
        text: "Alder Lane Candles is a made-up shop run from a home studio in Florida. All stock is kept there. Here is its position at the end of one year:",
      },
      {
        type: "table",
        head: ["State", "Own-website sales", "What it means"],
        rows: [
          ["Florida", "$38,000", "Physical nexus. Registered from the first sale."],
          ["Texas", "$41,000", "Under $500,000. Nothing to collect yet."],
          ["Illinois", "$104,000", "Over $100,000. Register and collect."],
          ["Washington", "$83,000", "Under $100,000, but close. Check every month."],
          ["Oregon", "$12,000", "No statewide sales tax."],
        ],
      },
      {
        type: "p",
        text: "The shop's total is $278,000, yet it collects in two states, not fifty. A simple spreadsheet with one row per state, updated monthly, is enough to spot the next one.",
      },
      { type: "h2", id: "register-before-collecting", text: "Register before you collect" },
      {
        type: "p",
        text: "Get the permit first, then switch on tax at checkout. The permit has different names (seller's permit, certificate of authority, sales tax license), but it is what gives you the right to collect. [New York](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/how_to_register_for_nys_sales_tax.htm) can charge up to $10,000 for operating without the certificate you were required to have.",
      },
      {
        type: "ol",
        items: [
          "**Settle your business details.** You will be asked for your legal name, structure and tax ID. If you haven't chosen a structure, read [LLC vs sole proprietorship](/blog/llc-vs-sole-proprietorship) first.",
          "**Apply on the state's official revenue website.** Search for the state name plus \"register for sales tax\" and check that you are on the state's own site.",
          "**Note your filing schedule and start date.** Out-of-state rules differ on how soon you must begin. Washington, for example, starts collection on the first day of the month that is at least 30 days after you meet the threshold.",
          "**Turn on collection for that state,** and place a test order.",
        ],
      },
      {
        type: "p",
        text: "Registering in several states? The Streamlined Sales Tax system offers [one central registration](https://www.streamlinedsalestax.org/about-us/about-sstgb) for its member states, and its [certified service providers](https://www.streamlinedsalestax.org/certified-service-providers/certified-service-providers-about) handle calculation and filing free of charge for sellers who qualify in those states.",
      },
      { type: "h2", id: "origin-vs-destination", text: "Which rate to charge: origin vs destination" },
      {
        type: "p",
        text: "The rate a customer pays is often a state rate plus county, city or district rates. Which location sets it depends on **sourcing**:",
      },
      {
        type: "ul",
        items: [
          "**Destination-based:** you charge the rate where the order is delivered. This is the usual treatment for sales shipped in from another state.",
          "**Origin-based:** you charge the rate where the seller is. Some states use this for sales by in-state sellers.",
        ],
      },
      {
        type: "p",
        text: "Illinois shows both at work. An order filled from inventory in Illinois uses the rate at that inventory location. An order shipped in from outside Illinois uses the rate at the customer's address. Because one ZIP code can include more than one tax area, use the full delivery address, not the ZIP alone, when you look up a rate.",
      },
      { type: "h2", id: "shipping-and-exempt-products", text: "Is shipping taxable? Are your products?" },
      { type: "h3", text: "Shipping charges" },
      {
        type: "p",
        text: "States disagree, so check each one where you are registered:",
      },
      {
        type: "ul",
        items: [
          "**New York:** shipping you bill is [taxable when the product is taxable](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/shipping_and_delivery_charges.htm), and not taxable when the product isn't.",
          "**Washington:** the taxable selling price includes shipping and delivery charges.",
          "**California:** shipping can be [non-taxable](https://cdtfa.ca.gov/formspubs/pub100/applying-sales-tax.htm) if you ship directly by common carrier or US Mail, list it separately on the invoice, charge no more than your actual cost, and keep records. Handling fees are taxable.",
        ],
      },
      {
        type: "p",
        text: "The California rule is a good reason to keep \"shipping\" and \"handling\" as separate lines. Our guide to [setting shipping rates](/blog/set-shipping-rates-online-store) covers how to price them.",
      },
      { type: "h3", text: "Exempt products" },
      {
        type: "p",
        text: "Clothing, groceries, medicine and digital goods get special treatment in many states. Clothing shows how uneven it is. [Pennsylvania](https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/sales-use-and-hotel-occupancy-tax) exempts most clothing. [New York](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/clothing_and_footwear.htm) exempts items under $110 each from its 4% state tax, but local tax can still apply. Look up your exact product category in each state, and ask the state in writing if it isn't clear.",
      },
      { type: "h2", id: "woocommerce-setup", text: "How to set up sales tax in WooCommerce" },
      {
        type: "p",
        text: "These steps follow [WooCommerce's tax documentation](https://woocommerce.com/document/setting-up-taxes-in-woocommerce/):",
      },
      {
        type: "ol",
        items: [
          "Go to **WooCommerce > Settings > General**, enter your full store address, and select **Enable tax rates and calculations**. Save.",
          "Open the new **Tax** tab. US stores normally enter prices exclusive of tax and calculate tax from the customer's shipping address.",
          "Check the **Shipping tax class** setting against your state's shipping rule.",
          "Open **Standard rates** and add rates for the states where you are registered, or use an automated tax extension.",
          "Give products with a different tax treatment their own tax class, or mark them as not taxable.",
        ],
      },
      {
        type: "callout",
        title: "A limit worth knowing about WooCommerce Tax",
        text: "The free WooCommerce Tax extension automates rates for your store's home state only. Its documentation says it does not file returns, send payments, or work out where you owe tax. If you register in a second state, you need to add that state's rates yourself or use a fuller tax service.",
      },
      { type: "h2", id: "shopify-setup", text: "How to set up sales tax in Shopify" },
      {
        type: "p",
        text: "Based on [Shopify's US tax setup guide](https://help.shopify.com/en/manual/taxes/us/us-tax-setup) (labels in your admin may differ slightly):",
      },
      {
        type: "ol",
        items: [
          "Go to **Settings > Taxes and duties** and choose **United States**.",
          "Add a state where you are already registered.",
          "Enter your sales tax ID for that state.",
          "Under the advanced options, choose how to treat shipping if you need to change the default.",
          "Click **Collect taxes**, then repeat for each registered state.",
        ],
      },
      {
        type: "p",
        text: "Shopify calculates and collects, but it [doesn't remit sales tax for you](https://help.shopify.com/en/manual/taxes/us) unless your US sales tax is managed by Shopify or you use its automated filing. Still deciding on a platform? See [WooCommerce vs Shopify](/blog/woocommerce-vs-shopify).",
      },
      { type: "h2", id: "filing-returns", text: "Filing and paying what you collected" },
      {
        type: "p",
        text: "The tax you collect is not income. You hold it for the state until you file. Each state gives you a schedule, often monthly, quarterly or yearly, based on how much you sell. A routine that works:",
      },
      {
        type: "ol",
        items: [
          "Move collected tax into a separate savings account every week.",
          "At the end of each period, export a sales-by-state report from your store.",
          "File on the state's website and pay from that account.",
          "Save the confirmation with the report.",
        ],
      },
      {
        type: "p",
        text: "**File even when you owe nothing.** [New York](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/filing_requirements_for_sales_and_use_tax_returns.htm), for example, requires a return for periods with no taxable sales, and late returns can bring a penalty. Refunds change what you owe too, so record the tax portion whenever you follow your [return and refund policy](/blog/return-and-refund-policy-online-store).",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Collecting before registering.** Money labeled \"tax\" has to go to a state, and you have no account to pay it through.",
          "**Assuming the platform handles it.** Software charges the rate you switch on. It does not decide where you owe, and it usually doesn't file.",
          "**Forgetting stock in a warehouse** in another state.",
          "**Charging your home rate to everyone,** including customers in states where you aren't registered.",
          "**Relying on an old threshold list.** Check the date, then check the state's own site.",
          "**Ignoring a missed threshold.** Many states have voluntary disclosure programs for sellers who come forward. Speak to a tax professional before you register late.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Do I have to charge sales tax if I only sell online?" },
      {
        type: "p",
        text: "Usually yes, in at least one state. If your home state has a sales tax and your products are taxable there, you generally need a permit and must collect on orders delivered in that state, even without a physical shop. Other states apply once you have a presence there or pass their sales threshold.",
      },
      { type: "h3", text: "Do small online stores have to collect tax in every state?" },
      {
        type: "p",
        text: "No. Economic nexus thresholds exist to leave out sellers with little business in a state. As of December 2026, examples range from $100,000 a year in Florida, Illinois and Washington to $500,000 in California, Texas and New York. A physical presence, including stored inventory, has no such cushion in most states.",
      },
      { type: "h3", text: "Does Etsy or Amazon collect sales tax for me?" },
      {
        type: "p",
        text: "In most states with a sales tax, the marketplace collects and pays the tax on orders placed through it. You are still responsible for sales on your own website, and some states, such as Texas, still require in-state sellers to hold a permit and file returns.",
      },
      { type: "h3", text: "What happens if I should have collected sales tax and didn't?" },
      {
        type: "p",
        text: "The state can ask you for the tax you should have collected, plus penalties and interest. Work out when you crossed the line and by how much, then talk to a tax professional about whether a voluntary disclosure program fits before you contact the state.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "ol",
        items: [
          "Register in your home state, if it has a sales tax, before your first taxable sale.",
          "List every state where you keep stock or have people working.",
          "Start a monthly sales-by-state sheet and mark any state at 80% of its threshold.",
          "Place a test order to one address in each state where you collect, and compare the tax with the state's rate lookup.",
        ],
      },
      {
        type: "p",
        text: "For everything else around opening a shop, work through our [online store setup guide](/blog/online-store-setup-guide), then [set up card payments](/blog/accept-payments-on-your-website) and run the [pre-launch checklist](/blog/online-store-pre-launch-checklist). If WooCommerce is your choice, Serverlys offers [WooCommerce hosting](/ecommerce-hosting), and our [support team](/support) can help with the hosting side by email or chat. For tax questions, your state's revenue department is the right place to ask.",
      },
    ],
  },
];
