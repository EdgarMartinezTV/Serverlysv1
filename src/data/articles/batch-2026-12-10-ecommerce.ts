/**
 * One Ecommerce article published 2026-12-10.
 *
 *   · return-and-refund-policy-online-store
 *                         "how to write a return policy", "return policy
 *                         template online store", "refund policy for
 *                         ecommerce", "what to include in a return policy".
 *                         The question is the first H2 and is answered in its
 *                         first two sentences. Order is deliberate: why it
 *                         matters, the checklist table, a fill-in template,
 *                         where to put it (footer, product page, checkout,
 *                         order email) and how WooCommerce and Shopify handle
 *                         policy pages in general terms, the legal note, then
 *                         mistakes. Every example uses a fictional shop and
 *                         placeholder numbers in [brackets], not advice on
 *                         what window to choose.
 *                         Neighbours are linked, not repeated:
 *                         pages-every-small-business-website-needs (terms and
 *                         privacy pages), online-store-pre-launch-checklist,
 *                         online-store-setup-guide, woocommerce-vs-shopify,
 *                         write-product-descriptions-that-sell (returns line
 *                         on product pages), abandoned-cart-recovery.
 *
 * Serverlys facts and where they come from:
 *   · Ecommerce hosting = managed WooCommerce hosting on NVMe and LiteSpeed,
 *     free SSL, daily backups, free store migration:
 *     src/app/(en)/ecommerce-hosting/page.tsx (DESCRIPTION, line ~47).
 *   · Website design Signature plan includes "WooCommerce online store (up to
 *     100 products added)": src/data/design-plans.ts (signature.features).
 *     No price quoted.
 *   · /daily-backups and /website-design routes exist under src/app/(en).
 *
 * Platform and legal statements are kept general on purpose:
 *   · WooCommerce: new installs create a draft "Refund and Returns Policy"
 *     page, and a Terms and conditions page can be set for checkout. Stated
 *     as "usually" / "look for", not as exact menu paths.
 *   · Shopify: store policies live under Settings → Policies and are linked
 *     at checkout. No claim about its generator's wording.
 *   · Google Merchant Center: asks for return policy information. No claim
 *     about penalties or exact requirements.
 *   · EU/UK: 14-day right of withdrawal for most distance sales, with
 *     exceptions for personalised, perishable and unsealed hygiene goods
 *     (Consumer Rights Directive and the UK's equivalent). US: rules vary by
 *     state. Explicitly "not legal advice".
 * No invented statistics (no "X% of shoppers check returns"), no competitor,
 * no price.
 */
import type { Article } from "./types";

export const batch20261210Ecommerce: readonly Article[] = [
  {
    slug: "return-and-refund-policy-online-store",
    title: "How to write a return and refund policy for your online store (with a template)",
    seoTitle: "How to write a return and refund policy (template)",
    description:
      "A good return policy tells shoppers how long they have, what can come back, who pays shipping and when they get their money. What to include, a fill-in template and where to put it.",
    category: "Ecommerce",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "Before someone buys from a store they have never heard of, they want to know one thing: what happens if it does not work out? If the answer is hard to find or vague, many of them simply do not buy. If it is clear, it quietly removes the risk of trying you.",
      },
      {
        type: "p",
        text: "This guide covers what to include, a plain-language template to fill in, where to put the policy, and the mistakes that cause disputes later.",
      },
      {
        type: "h2",
        id: "how-to-write-a-return-policy",
        text: "How do you write a return and refund policy?",
      },
      {
        type: "p",
        text: "You write a return and refund policy by deciding your rules first, then stating them in short, specific sentences: how many days customers have and when that starts, what condition items must be in, what cannot be returned, how to start a return, who pays shipping, and how and when the money comes back. Then you check those rules against the consumer law where you and your customers are, and publish the page where shoppers will see it before they pay.",
      },
      {
        type: "p",
        text: "The writing is the easy part. The hard part is choosing rules you can actually keep every time, because the policy is a promise and customers will hold you to it.",
      },
      { type: "h2", id: "why-it-matters", text: "Why your store needs a clear return policy" },
      {
        type: "ul",
        items: [
          "**Shoppers check it before buying.** Returns are one of the common questions people look for on a product page or in the footer, especially with a new store or an expensive item.",
          "**It prevents arguments.** When the rules were visible before the sale, there is far less to argue about after it. Both sides agreed to the same thing.",
          "**It helps with chargebacks.** A customer who cannot get a refund from you can dispute the charge with their bank. A clear, published policy and a record that you followed it give you something to show when you respond to a dispute.",
          "**Platforms expect one.** Payment processors, marketplaces and ad platforms generally want a store to show its refund and return terms. Google Merchant Center, for example, asks merchants for return policy information for the products they list.",
        ],
      },
      { type: "h2", id: "what-to-include", text: "What to include: the checklist" },
      {
        type: "p",
        text: "A complete policy answers every one of these questions. The examples are placeholders: choose the rules that suit your products and your margins.",
      },
      {
        type: "table",
        head: ["Section", "What it answers", "Example wording"],
        rows: [
          ["Return window", "How long, and when the clock starts", "\"You have [30] days from the day your order is delivered.\""],
          ["Condition of items", "What state items must be in", "\"Unused, with original tags and packaging.\""],
          ["Items that can't be returned", "Exceptions, named clearly", "\"Final sale items, personalised orders, perishable goods and opened hygiene products.\""],
          ["How to start a return", "The exact steps", "\"Email [address] with your order number, or use the form on our Returns page.\""],
          ["Return shipping", "Who pays, and how", "\"We email you a prepaid label\" or \"Return postage is paid by the customer.\""],
          ["Refund method and timing", "Where the money goes and when", "\"Refunded to your original payment method within [5] business days of receiving the item.\""],
          ["Exchanges and store credit", "Alternatives to a refund", "\"We exchange sizes free of charge. Store credit is available on request.\""],
          ["Damaged or wrong items", "What to do if it is your mistake", "\"Send a photo within [7] days of delivery and we will replace or refund it, including shipping.\""],
          ["International orders", "Different rules abroad", "\"International customers pay return postage. Duties and taxes are not refundable.\""],
          ["Contact", "Who to ask", "\"Questions? Email [address] or call [number], Monday to Friday.\""],
        ],
      },
      {
        type: "callout",
        title: "Say when the window starts",
        text: "\"30 days\" means nothing until you say 30 days from what. From the order date, the shipping date or the delivery date can differ by a week or more. The delivery date is the clearest for customers, because it is the day they actually have the item.",
      },
      { type: "h3", text: "Items that usually cannot be returned" },
      {
        type: "p",
        text: "Most stores exclude a few categories, for good reasons. Name them on the policy and on the product page, not only in small print:",
      },
      {
        type: "ul",
        items: [
          "**Final sale or clearance items**, if you sell them that way. Mark them \"final sale\" on the product page and in the cart.",
          "**Personalised or made-to-order items**, such as engraved, printed or custom-sized products.",
          "**Perishable goods**, such as food and fresh flowers.",
          "**Hygiene products once opened or unsealed**, such as cosmetics, earrings or underwear.",
          "**Digital products once downloaded or accessed**, such as e-books, courses and software.",
        ],
      },
      { type: "h2", id: "template", text: "A fill-in return policy template" },
      {
        type: "p",
        text: "Copy this outline, replace everything in [brackets] with your own rules, and delete anything that does not apply. Keep the headings: they make the page easy to scan on a phone.",
      },
      {
        type: "ol",
        items: [
          "**Our promise in one line.** \"If you are not happy with your order, you can return it within [30] days of delivery for a refund or exchange.\"",
          "**Return window.** \"You have [30] days from the date your order is delivered to start a return.\"",
          "**Condition.** \"Items must be unused and in their original packaging, with any tags attached.\"",
          "**What we can't accept.** \"[Final sale items], [personalised items], [perishable goods] and [opened hygiene products] can't be returned unless they arrive damaged or faulty.\"",
          "**How to return an item.** \"Email [address] or use [our returns form] with your order number and the items you want to return. We will reply within [2 business days] with the return address [and a prepaid label].\"",
          "**Return shipping.** \"[We pay return shipping] / [Return shipping is paid by you, unless the item is faulty or we sent the wrong one]. We recommend a tracked service.\"",
          "**Refunds.** \"Once we receive and check your return, we refund your original payment method within [5 business days]. Your bank may take a few more days to show it. [Original shipping costs are / are not refunded.]\"",
          "**Exchanges and store credit.** \"Want a different size or colour? Tell us in your return request and we will [send the replacement as soon as the return is on its way].\"",
          "**Damaged, faulty or wrong items.** \"If something arrives damaged or isn't what you ordered, email us a photo within [7] days of delivery. We will replace it or refund you in full, including shipping.\"",
          "**International orders.** \"[Return rules for orders outside your country, including who pays postage and whether duties are refunded.]\"",
          "**Contact us.** \"[Business name], [email], [phone], [business address if you have one]. Last updated: [date].\"",
        ],
      },
      {
        type: "p",
        text: "Read the finished page as a customer who has never heard of you. If any sentence leaves you asking \"but what if…\", add the answer.",
      },
      { type: "h2", id: "where-to-put-it", text: "Where to put your return policy" },
      {
        type: "p",
        text: "A policy only helps if people see it before they buy. Put it, or a short summary that links to it, in four places:",
      },
      {
        type: "ul",
        items: [
          "**The footer of every page**, as a link named \"Returns and refunds\" or \"Refund policy\", next to shipping, terms and privacy.",
          "**Product pages, near the Add to cart button.** One line is enough: \"Free returns within 30 days. See our returns policy.\" Our guide to [writing product descriptions that sell](/blog/write-product-descriptions-that-sell) shows where that line fits.",
          "**Checkout**, as a link near the place-order button, so the customer has seen the terms they are agreeing to. Unclear returns are one of the doubts that turn into abandoned carts; our [abandoned cart recovery guide](/blog/abandoned-cart-recovery) covers the rest.",
          "**The order confirmation email**, with a short summary and the link, so customers can find it later without searching your site.",
        ],
      },
      { type: "h3", text: "WooCommerce and Shopify" },
      {
        type: "ul",
        items: [
          "**WooCommerce:** new installs usually add a draft page called \"Refund and Returns Policy\" under Pages. Rewrite it with your own rules and publish it, then link it from your footer menu. In the WooCommerce settings you can also choose a Terms and conditions page so that shoppers see it at checkout.",
          "**Shopify:** store policies, including the refund policy, live under Settings → Policies. Once they are filled in, Shopify links them at checkout. Add them to your footer menu too.",
        ],
      },
      {
        type: "p",
        text: "Either way, the starting text is a generic draft: edit every line to match how you really handle returns. Not sure which platform suits your store? Read [WooCommerce vs Shopify](/blog/woocommerce-vs-shopify), and the [online store setup guide](/blog/online-store-setup-guide) for the full build.",
      },
      { type: "h2", id: "legal-note", text: "The legal side: check your local rules" },
      {
        type: "p",
        text: "Consumer law sets a floor that your policy cannot go below, and it differs by country and, in the US, by state. A few examples of how much it varies:",
      },
      {
        type: "ul",
        items: [
          "**European Union and United Kingdom:** for most online and other distance sales, consumers have a legal right to cancel within 14 days, usually counted from delivery, without giving a reason. There are exceptions, such as personalised goods, perishable goods and sealed hygiene items once unsealed. If you sell to customers there, your policy has to respect these rights even if your business is elsewhere.",
          "**United States:** there is no single national rule that requires a store to accept returns, but some states have rules about how a store must show its refund policy, particularly when it does not give refunds. Card network and payment processor rules also apply.",
          "**Everywhere:** a faulty item, or one that is not as described, is treated differently from a change of mind. A \"no returns\" policy does not usually remove a customer's rights when the product is defective.",
        ],
      },
      {
        type: "callout",
        title: "This is not legal advice",
        text: "This guide explains what a policy usually covers, not what the law requires for your business. Check the consumer rules for every country or state you sell to, and if you sell internationally or in high volumes, ask a lawyer to review your policy. Your privacy policy has its own rules; our [GDPR website compliance guide](/blog/gdpr-website-compliance) covers that side.",
      },
      { type: "h2", id: "mistakes", text: "Common mistakes to avoid" },
      {
        type: "ul",
        items: [
          "**Copying another store's policy.** It describes their products, shipping and law, and may promise things you do not do.",
          "**\"Contact us for returns\" and nothing else.** That is not a policy. Customers want the rules before they buy, not after an email exchange.",
          "**Promises you can't keep.** \"Refunds within 24 hours\" sounds great until you are away for a weekend. Pick timings you can meet on your busiest week.",
          "**Hiding it.** A policy buried three clicks deep, or only shown after payment, does not build trust and is harder to rely on in a dispute.",
          "**Leaving it out of date.** If you change your window, shipping partner or exceptions, update the page and the \"Last updated\" date the same day, and apply the old rules to orders placed before the change.",
          "**Contradictions.** The product page says 60 days, the FAQ says 30 and the confirmation email says 14. Keep one source of truth and link to it.",
        ],
      },
      { type: "h2", id: "serverlys", text: "Running your store on Serverlys" },
      {
        type: "p",
        text: "A return policy is one of the pages on our [online store pre-launch checklist](/blog/online-store-pre-launch-checklist), next to shipping, terms and privacy; the [pages every small business website needs](/blog/pages-every-small-business-website-needs) guide covers those other pages. Our [ecommerce hosting](/ecommerce-hosting) is managed WooCommerce hosting on NVMe storage and LiteSpeed, with free SSL, [daily backups](/daily-backups) and free store migration.",
      },
      {
        type: "p",
        text: "If you would rather have the store built for you, our [website design](/website-design) Signature plan includes a WooCommerce online store with up to 100 products added. You still decide the return rules; we build the pages that show them.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is an online store legally required to accept returns?" },
      {
        type: "p",
        text: "It depends on where you and your customers are. In the EU and UK, most online purchases come with a 14-day right to cancel. In the US, there is no general national requirement, but state rules and the rules for faulty items still apply. Check the consumer law for every place you sell to.",
      },
      { type: "h3", text: "What is the difference between a return policy and a refund policy?" },
      {
        type: "p",
        text: "A return policy explains how items come back to you: the window, condition and shipping. A refund policy explains how the money goes back: the method, timing and what is not refunded. Most small stores combine both on one page called \"Returns and refunds\".",
      },
      { type: "h3", text: "How many days should my return window be?" },
      {
        type: "p",
        text: "Long enough for customers to receive and try the item, and never shorter than the legal minimum where you sell. Choose a window you can afford on your margins and stick to it. Whatever you pick, say when it starts.",
      },
      { type: "h3", text: "Can I have a no-returns policy?" },
      {
        type: "p",
        text: "For some items, such as personalised or perishable goods, it is common. As a blanket rule it may not be allowed where you sell, and it does not normally remove a customer's rights when an item is faulty or not as described. If you do refuse returns on certain items, say so clearly before the purchase.",
      },
    ],
  },
];
