/**
 * One article published 2026-12-19 (Ecommerce).
 *
 *   · set-shipping-rates-online-store
 *                         "how to set shipping rates for online store", "how
 *                         much to charge for shipping", "woocommerce shipping
 *                         zones setup" (estimated targets, volumes not
 *                         verified). Explains the five ways to price shipping
 *                         (free built into price or over a threshold, flat
 *                         rate, weight or table rates, real-time carrier
 *                         rates, local pickup and delivery), how to estimate
 *                         a real cost per order (weigh and measure packed
 *                         items, dimensional weight, zones), how to set it up
 *                         in WooCommerce (shipping zones, Flat rate, Free
 *                         shipping, Local pickup, shipping classes), showing
 *                         costs early, packaging and return shipping. The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. All store figures are a
 *                         fictional candle store, labelled as examples.
 *
 * Linked, not repeated: online-store-setup-guide (the whole store build and
 * its short shipping-strategy table, plus the FTC mail-order rule),
 * abandoned-cart-recovery (checkout drop-off and reminders),
 * return-and-refund-policy-online-store (writing the policy, who pays return
 * shipping), woocommerce-vs-shopify (platform choice),
 * online-store-pre-launch-checklist (testing each zone before launch),
 * accept-payments-on-your-website (payment fees).
 *
 * Third-party facts, read 2026-12-19:
 *   - WooCommerce shipping zones: WooCommerce > Settings > Shipping >
 *     Shipping zones; zones matched top to bottom, customer gets the first
 *     zone that matches, order smallest to largest; "Rest of the world"
 *     applies to customers matching no zone and cannot be deleted; a zone
 *     with no methods excludes a region; built-in methods are Flat rate,
 *     Free shipping and Local pickup, others via extensions; postcodes one
 *     per line, ranges and wildcards such as 902*:
 *     woocommerce.com/document/setting-up-shipping-zones/
 *   - Flat rate cost field accepts formulas with [qty], [fee percent=""
 *     min_fee=""], shipping class costs, calculation type Per class / Per
 *     order (most expensive class only); products without a weight count as
 *     zero in [weight]: woocommerce.com/document/flat-rate-shipping/
 *   - Free shipping "requires" options: no requirement, valid free shipping
 *     coupon, minimum order amount, amount OR coupon, amount AND coupon;
 *     checkbox "Apply minimum order rule before coupon discount":
 *     woocommerce.com/document/free-shipping/
 *   - Local pickup for block checkout: WooCommerce > Settings > Shipping >
 *     Local pickup tab, optional price, at least one pickup location
 *     required: woocommerce.com/document/woocommerce-blocks-local-pickup/
 *   - USPS Priority Mail dimensional weight (DMM 123.1.3): parcels over 1
 *     cubic foot (1,728 cubic inches) to zones 1-9; L x W x H rounded up to
 *     whole inches, divided by 139, rounded up; billed on the greater of
 *     actual or dimensional weight: pe.usps.com/text/dmm300/123.htm. Used
 *     as one labelled example only; the text tells readers each carrier and
 *     service sets its own divisor and threshold. UPS's own page refused
 *     automated access, so no UPS or FedEx divisor is quoted.
 *
 * Serverlys facts and where they come from:
 *   - WooCommerce plan screenshot /blog/plans/woocommerce-plans.webp
 *     (1408×2099), captured 2026-12-13 with the sale off.
 *   - "Add the payment and shipping options WooCommerce supports":
 *     src/app/(en)/ecommerce-hosting/_components/sections.tsx.
 *   - Free domain, unlimited free SSL: src/app/(en)/ecommerce-hosting/_content.ts;
 *     daily backups and LiteSpeed caching: same file.
 * No price quoted in text, no carrier or competitor disparaged, no invented
 * stats (no "X% of shoppers abandon" figure).
 */
import type { Article } from "./types";

export const batch20261219Ecommerce: readonly Article[] = [
  {
    slug: "set-shipping-rates-online-store",
    title: "How to set shipping rates for your online store",
    description:
      "How to set shipping rates for an online store: free, flat, weight-based, live carrier rates and local pickup, estimating real costs, zones and WooCommerce setup.",
    category: "Ecommerce",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "Shipping is the price every customer sees and nobody wants to pay. Charge too much and shoppers leave at checkout. Charge too little and every order quietly eats into your profit, sometimes all of it.",
      },
      {
        type: "p",
        text: "The good news is that there are only five ways to price shipping, and you can work out which one fits your store with a kitchen scale, a tape measure and an hour with a carrier's price calculator. This guide walks through each option, how to estimate what an order really costs to send, and how to set it all up in WooCommerce.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Weigh and measure each product packed and ready to ship, get quotes from carriers for your nearest and farthest customers, then pick a method: free shipping (built into prices or above an order value), a flat rate, rates by weight, live carrier rates, or local pickup and delivery. Group destinations into shipping zones, show the cost on product pages and in the cart, and review your numbers against real shipping bills every month or two.",
      },
      {
        type: "h2",
        id: "how-to-set-shipping-rates",
        text: "How do I set shipping rates for my online store?",
      },
      {
        type: "p",
        text: "To set shipping rates, first work out what a typical order really costs you to ship (packed weight, box size and destination), then choose a pricing method that covers that cost: free shipping, a flat rate, weight-based rates, live carrier rates or local pickup. Finally, enter those rules in your store as shipping zones and methods, and show the result to shoppers before checkout.",
      },
      {
        type: "p",
        text: "The rest of this guide takes each of those steps in turn. If you are still building the store itself, start with our [online store setup guide](/blog/online-store-setup-guide), which puts shipping in context with products, payments and policies.",
      },
      { type: "h2", id: "five-ways-to-charge-for-shipping", text: "The five ways to charge for shipping" },
      { type: "h3", text: "1. Free shipping" },
      {
        type: "p",
        text: "Free shipping is never free for you; the question is who pays and how. There are two common versions:",
      },
      {
        type: "ul",
        items: [
          "**Built into the price.** You add your average shipping cost to each product's price and ship everything free. It is simple to explain, and the checkout total never surprises anyone. The downside is that your product prices look higher next to stores that charge shipping separately.",
          "**Free above a threshold.** Orders over a set amount ship free, smaller orders pay. A threshold set a little above your typical order encourages shoppers to add one more item, and that bigger order helps absorb the shipping cost.",
        ],
      },
      { type: "h3", text: "2. Flat rate" },
      {
        type: "p",
        text: "One price per order, or per item, regardless of what is in the box. Flat rates are easy for customers to understand and easy for you to manage. They work best when your products are similar in size and weight. The risk is the heavy order going far away, which can cost you more than the flat rate collects.",
      },
      { type: "h3", text: "3. Weight-based or table rates" },
      {
        type: "p",
        text: "The price goes up in steps by weight, order value, number of items or destination, for example one price up to 2 lb and another up to 5 lb. This tracks your real costs more closely than a flat rate, and suits stores that sell both small and bulky items. It takes more setup and, in WooCommerce, usually an extension for full table rates.",
      },
      { type: "h3", text: "4. Real-time carrier rates" },
      {
        type: "p",
        text: "Your store asks a carrier for a live quote at checkout, based on the customer's address and the cart's weight and size, and shows that price. It is the most accurate option and protects your margin on unusual orders. It needs accurate weights and dimensions on every product, a carrier account, and usually a shipping extension or app. Customers also only see the price late, once they enter an address.",
      },
      { type: "h3", text: "5. Local pickup and local delivery" },
      {
        type: "p",
        text: "If you have a shop, studio or warehouse, letting nearby customers collect orders costs you nothing in postage. You can also offer your own delivery within a set area for a small fee. Both are popular with local customers who want their order today, and both need clear instructions: pickup hours, address, and what the customer should bring.",
      },
      {
        type: "table",
        head: ["Method", "Best for", "Watch out for"],
        rows: [
          ["Free, built into prices", "Light products with similar shipping costs", "Prices look higher than competitors who charge shipping"],
          ["Free over a threshold", "Stores that want bigger orders", "A threshold so low that most orders ship at a loss"],
          ["Flat rate", "Products of similar size and weight", "Heavy or far-away orders costing more than you collect"],
          ["Weight or table rates", "Mixed catalogs, small and bulky items", "Missing product weights, more setup"],
          ["Live carrier rates", "Heavy, bulky or high-value items", "Needs exact dimensions; cost appears late in checkout"],
          ["Local pickup or delivery", "Stores with a local customer base", "Unclear pickup hours or delivery area"],
        ],
      },
      {
        type: "p",
        text: "Many stores combine two: for example, a flat rate with free shipping over a threshold, plus local pickup for customers nearby.",
      },
      { type: "h2", id: "estimate-shipping-costs", text: "How to estimate what shipping really costs you" },
      {
        type: "p",
        text: "Before you can choose a price, you need a realistic cost per order. Guessing is how stores end up losing money on their most popular product.",
      },
      {
        type: "ol",
        items: [
          "**Pack your best-sellers exactly as you would ship them**, in the real box or mailer with padding and the packing slip.",
          "**Weigh each packed order** on a postal or kitchen scale, and round up.",
          "**Measure the box**: length, width and height, in inches.",
          "**Get quotes from two or three carriers** using their online calculators, for a nearby address and for one at the far end of where you ship.",
          "**Add the extras**: boxes, tape, padding, labels, insurance or signature options if you use them.",
          "**Work out your typical order**: which items people usually buy together and what that bundle weighs.",
        ],
      },
      { type: "h3", text: "Dimensional weight: why big, light boxes cost more" },
      {
        type: "p",
        text: "Carriers do not only charge by weight. A large box of pillows takes up as much room on the truck as a box of books, so many services charge by **dimensional weight** (also called DIM weight or volumetric weight) when it is higher than the actual weight. You multiply the box's length, width and height, divide by a number the carrier sets (the divisor), and get a weight in pounds. You pay for whichever weight is greater: actual or dimensional.",
      },
      {
        type: "p",
        text: "One published example: for **USPS Priority Mail**, as of December 2026, dimensional weight applies to parcels larger than one cubic foot (1,728 cubic inches) going to zones 1 to 9. You round each side up to the next whole inch, multiply them, divide by 139 and round up ([USPS Domestic Mail Manual 123.1.3](https://pe.usps.com/text/dmm300/123.htm)). Here is how that plays out for a fictional candle gift box:",
      },
      {
        type: "table",
        head: ["Example box (fictional)", "Calculation", "Result"],
        rows: [
          ["Size", "16 × 12 × 10 in", "1,920 cubic inches (over 1,728)"],
          ["Dimensional weight", "1,920 ÷ 139 = 13.8, rounded up", "14 lb"],
          ["Actual weight", "3.4 lb, rounded up", "4 lb"],
          ["Billed as", "The greater of the two", "14 lb"],
        ],
      },
      {
        type: "p",
        text: "Squeeze the same products into a 12 × 10 × 8 inch box (960 cubic inches, under the threshold) and you pay on the actual weight instead. Every carrier and service sets its own divisor and size threshold, and they change, so check the official pages of the carriers you use. The lesson is the same everywhere: **use the smallest box that protects the product**.",
      },
      { type: "h3", text: "Shipping zones" },
      {
        type: "p",
        text: "Carriers price by distance, usually by grouping destinations into zones. A parcel to the next town costs less than the same parcel across the country, and international shipping is a different price list again. Your store does the same thing with its own **shipping zones**: groups of places that share the same shipping options and prices. A small store might start with three: local, the rest of the country, and (only if you are ready for customs forms) international.",
      },
      { type: "h2", id: "worked-example", text: "A worked example: choosing a rate" },
      {
        type: "p",
        text: "Here is how a fictional store, Juniper Candle Co., might set its rates. **All numbers are made up for the example**; use your own quotes.",
      },
      {
        type: "ul",
        items: [
          "Most orders are one or two candles, weighing 2 to 3 lb packed.",
          "Carrier quotes for that parcel range from about $6 nearby to about $11 across the country, plus about $1 for the box and padding.",
          "The typical order is about $48.",
        ],
      },
      {
        type: "p",
        text: "Juniper picks a **flat rate of $7.95** within the country, which covers most orders and loses a little on the farthest ones. It adds **free shipping over $60**, so a customer at $48 is one candle away from free shipping, and that extra item's margin helps pay for the postage. Local customers get **free pickup** from the studio. After a month, Juniper compares what it collected for shipping with its actual shipping bills and adjusts.",
      },
      { type: "h2", id: "woocommerce-shipping-setup", text: "Setting up shipping in WooCommerce" },
      {
        type: "p",
        text: "WooCommerce comes with three shipping methods built in: **Flat rate, Free shipping and Local pickup**. Live carrier rates and full table rates come from extensions. Here is the basic setup, based on [WooCommerce's shipping zones documentation](https://woocommerce.com/document/setting-up-shipping-zones/):",
      },
      {
        type: "ol",
        items: [
          "**Check where you sell and ship.** In WooCommerce › Settings › General, confirm the selling and shipping locations.",
          "**Add product weights and dimensions** on each product's Shipping tab. Rules that use weight treat a product with no weight as weighing nothing, which can mean free shipping by accident.",
          "**Open WooCommerce › Settings › Shipping › Shipping zones** and click Add zone.",
          "**Name the zone and choose its regions**: countries, states, or specific ZIP codes. Postcodes go one per line and accept ranges and wildcards, so `331*` covers every ZIP code that starts with 331.",
          "**Add shipping methods to the zone**, such as Flat rate and Free shipping, and set each one's cost and conditions.",
          "**Order your zones from smallest to largest.** WooCommerce checks zones from the top down and uses the first one a customer matches, so a local ZIP code zone must sit above the country-wide zone.",
          "**Decide what happens everywhere else.** The built-in \"Rest of the world\" zone covers customers who match no other zone. To stop shipping to a region, give it a zone with no methods; customers there are told no shipping option is available.",
        ],
      },
      { type: "h3", text: "Flat rate options" },
      {
        type: "p",
        text: "The Flat rate cost box accepts simple formulas. `5 + ( 2 * [qty] )` charges $5 plus $2 per item, and `[fee percent=\"10\" min_fee=\"4\"]` charges 10% of the order with a $4 minimum ([WooCommerce flat rate docs](https://woocommerce.com/document/flat-rate-shipping/)). For mixed catalogs, **shipping classes** let you add a separate cost for groups such as \"Bulky\", charged per class or only for the most expensive class in the cart.",
      },
      { type: "h3", text: "Free shipping options" },
      {
        type: "p",
        text: "The Free shipping method can require nothing, a free shipping coupon, a minimum order amount, either one, or both. There is also a setting to apply the minimum before or after coupon discounts, which matters if you run sales ([WooCommerce free shipping docs](https://woocommerce.com/document/free-shipping/)). Add Free shipping alongside a Flat rate in the same zone, and customers see the free option once they qualify.",
      },
      { type: "h3", text: "Local pickup" },
      {
        type: "p",
        text: "On stores using the newer block-based checkout, local pickup has its own tab under WooCommerce › Settings › Shipping › Local pickup. You enable it, optionally set a price, and add at least one pickup location with its address and instructions ([WooCommerce local pickup docs](https://woocommerce.com/document/woocommerce-blocks-local-pickup/)). Older checkouts add Local pickup as a method inside a shipping zone.",
      },
      {
        type: "callout",
        title: "Test every zone before launch",
        text: "Place a test order to each zone with a light and a heavy cart, and with a cart just under and just over your free-shipping threshold. Our [pre-launch checklist](/blog/online-store-pre-launch-checklist) covers this along with payments, tax and emails.",
      },
      { type: "h2", id: "show-shipping-costs-early", text: "Show shipping costs early" },
      {
        type: "p",
        text: "A shipping charge that first appears on the last page feels like a surprise, and surprised shoppers often leave. Whatever method you choose, make the price easy to find before the customer starts typing a card number:",
      },
      {
        type: "ul",
        items: [
          "**Put your shipping rule in one line** near the price on product pages, such as \"Flat $7.95 shipping, free over $60\" (your numbers, not ours).",
          "**Show a shipping estimate in the cart**, with a ZIP code field if you use live rates.",
          "**Show how far a cart is from free shipping**, for example \"Add $12 more for free shipping\".",
          "**Publish a shipping page** with zones, costs, processing time and delivery estimates, and link it in the footer and at checkout.",
        ],
      },
      {
        type: "p",
        text: "For the shoppers who still leave, our guide to [abandoned cart recovery](/blog/abandoned-cart-recovery) covers reminder emails and checkout fixes.",
      },
      { type: "h2", id: "packaging", text: "Packaging that keeps costs down" },
      {
        type: "ul",
        items: [
          "**Use the smallest box that protects the product**, so you are not paying to ship air.",
          "**Try padded mailers or poly mailers** for soft, unbreakable items; they weigh less than boxes.",
          "**Stock two or three box sizes** that fit most orders, rather than one large box for everything.",
          "**Re-weigh after changing packaging**, and update the product weights in your store.",
        ],
      },
      { type: "h2", id: "returns", text: "Plan for return shipping" },
      {
        type: "p",
        text: "Shipping does not stop at delivery. Decide before launch who pays to send items back: the customer, you, or you only when the item is faulty or wrong. Prepaid return labels are convenient for customers but cost you every time, so build that into your prices if you offer them. Our guide to [writing a return and refund policy](/blog/return-and-refund-policy-online-store) shows how to put those rules into words.",
      },
      { type: "h2", id: "common-mistakes", text: "Common shipping mistakes" },
      {
        type: "ul",
        items: [
          "**Products with no weight**, so weight-based rules charge nothing.",
          "**Zones in the wrong order**, so local customers get the national rate.",
          "**Shipping everywhere for free by accident** through the Rest of the world zone.",
          "**Oversized boxes** that push parcels into dimensional weight pricing.",
          "**Forgetting packaging costs** and payment fees on the shipping charge itself.",
          "**Never checking the numbers again** after carriers change their prices.",
        ],
      },
      { type: "h2", id: "hosting-for-your-store", text: "Hosting a WooCommerce store" },
      {
        type: "p",
        text: "If you run your store on WooCommerce, you can add whichever payment and shipping options WooCommerce supports, including the extensions for live carrier rates. Every Serverlys managed WooCommerce plan includes a free domain, free SSL certificates, daily backups and LiteSpeed caching. Still choosing a platform? Our [WooCommerce vs Shopify comparison](/blog/woocommerce-vs-shopify) explains the trade-offs.",
      },
      {
        type: "image",
        src: "/blog/plans/woocommerce-plans.webp",
        alt: "Serverlys managed WooCommerce plans: Starter, Growth, Pro and Enterprise, each with a free domain for one year, free auto SSL, LiteSpeed caching, daily backups and a store migrator.",
        w: 1408,
        h: 2099,
        caption: "Serverlys WooCommerce plans as of December 2026. Prices in USD; check [serverlys.com/ecommerce-hosting](/ecommerce-hosting) for current pricing.",
        href: "/ecommerce-hosting",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How much should I charge for shipping?" },
      {
        type: "p",
        text: "Charge enough to cover what a typical order costs you to ship, including packaging, based on real carrier quotes for your packed products. You can charge that directly, round it into a flat rate, or build it into your prices and offer free shipping.",
      },
      { type: "h3", text: "Is free shipping worth it for a small store?" },
      {
        type: "p",
        text: "It can be, if the cost is covered somewhere: in your product prices, or by a minimum order amount high enough that the extra items pay for the postage. Free shipping on every order with no price change usually just moves the cost out of your profit.",
      },
      { type: "h3", text: "Flat rate or live carrier rates?" },
      {
        type: "p",
        text: "Flat rates are simpler and suit products of similar size and weight. Live carrier rates are more accurate for heavy, bulky or varied products, but need exact weights and dimensions and show the price later in checkout.",
      },
      { type: "h3", text: "What is a shipping zone?" },
      {
        type: "p",
        text: "A shipping zone is a group of places, such as a set of ZIP codes, a country or a region, that share the same shipping methods and prices in your store. In WooCommerce, each customer matches the first zone in the list that includes their address.",
      },
      { type: "h3", text: "Do I need to ship internationally?" },
      {
        type: "p",
        text: "No. Many small stores start with their own country only and add international zones later, once they understand customs forms, duties and the carriers' international prices.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Weigh and measure your best-sellers this week, get a few carrier quotes, and pick the simplest method that covers your costs. Then set up your zones, test each one, and look at your shipping bills again after the first month. For the rest of the launch, see the [online store setup guide](/blog/online-store-setup-guide), and for the checkout side, [how to accept payments on your website](/blog/accept-payments-on-your-website).",
      },
    ],
  },
];
