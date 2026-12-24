/**
 * One Ecommerce article published 2026-12-08.
 *
 *   · write-product-descriptions-that-sell
 *                         "how to write product descriptions", "product
 *                         description examples", "product descriptions that
 *                         sell", "product description SEO". The question is
 *                         the first H2 and is answered in its first two
 *                         sentences. Order is deliberate: who it is for and
 *                         the problem, then specifics, then structure, then
 *                         the search side (unique text, title, meta, alt
 *                         text, schema), then honesty and AI. The before/after
 *                         example uses a fictional product (a linen apron
 *                         from a fictional shop), not a real brand.
 *                         Neighbours are linked, not repeated:
 *                         use-ai-to-write-website-content (AI drafts),
 *                         image-optimization-web (image files and alt text),
 *                         get-your-products-into-chatgpt-shopping (feeds and
 *                         structured data in AI shopping), abandoned-cart-recovery,
 *                         conversion-rate-optimization,
 *                         online-store-pre-launch-checklist.
 *
 * Serverlys facts and where they come from:
 *   · Ecommerce hosting = managed WooCommerce hosting on NVMe and LiteSpeed,
 *     free SSL, daily backups, free store migration:
 *     src/app/(en)/ecommerce-hosting/page.tsx (DESCRIPTION, line ~47).
 *   · Website design Signature plan includes "WooCommerce online store (up to
 *     100 products added)" and "On-page SEO for every page":
 *     src/data/design-plans.ts (signature.features). No price quoted.
 *
 * Deliberately NO conversion-lift numbers or "X% of shoppers read
 * descriptions" figures. Structured data advice is kept to the fields Google
 * documents for Product markup (name, image, description, offers with price,
 * currency, availability) and the rule that review markup must reflect real
 * reviews. No competitor, no price.
 */
import type { Article } from "./types";

export const batch20261208Ecommerce: readonly Article[] = [
  {
    slug: "write-product-descriptions-that-sell",
    title: "How to write product descriptions that sell (and rank)",
    seoTitle: "How to write product descriptions that sell",
    description:
      "A good product description tells the right shopper what problem it solves, proves it with specifics and answers every question before checkout. Here is how to write one, with a before and after example.",
    category: "Ecommerce",
    published: "2026-12-08",
    body: [
      {
        type: "p",
        text: "On a product page, the description is your salesperson. In a shop, a customer can pick the item up, feel the fabric, check the size and ask you a question. Online, they only have your photos and your words. If the words are vague, copied from the supplier or missing the one detail they needed, they leave to look somewhere else.",
      },
      {
        type: "p",
        text: "This guide covers what to say, how to lay it out, the search basics (titles, meta descriptions, alt text and structured data), honest claims, and how to use AI without publishing a page that sounds like everyone else's.",
      },
      {
        type: "h2",
        id: "what-makes-a-product-description-sell",
        text: "What makes a product description sell?",
      },
      {
        type: "p",
        text: "A product description sells when it tells the right shopper, quickly, what the product does for them and then backs that up with the specific details they need to decide. Good descriptions are written for one kind of buyer, lead with the benefit, prove it with facts, and answer the questions that would otherwise stop someone from adding to cart.",
      },
      {
        type: "p",
        text: "That last part is the one most stores miss. Shoppers rarely leave because a description is not poetic enough. They leave because they could not find the size, the material, what is included or how returns work, and they did not want to guess.",
      },
      { type: "h2", id: "start-with-the-buyer", text: "Start with who it is for and the problem it solves" },
      {
        type: "p",
        text: "Before you write a word, answer two questions: who is most likely to buy this, and what are they trying to fix or achieve? A description that tries to speak to everyone ends up saying nothing in particular. Compare these two openings for the same water bottle:",
      },
      {
        type: "ul",
        items: [
          "**Generic:** \"A high-quality bottle perfect for any lifestyle.\"",
          "**Specific:** \"Keeps water cold through a full shift on a hot job site, and fits the cup holder in most work trucks.\"",
        ],
      },
      {
        type: "p",
        text: "The second one will not appeal to everyone, and that is the point. The person it describes recognises themselves and keeps reading. Use the words your customers use in emails, reviews and your store's search box.",
      },
      { type: "h2", id: "benefits-backed-by-specifics", text: "Benefits, backed by specifics" },
      {
        type: "p",
        text: "A feature is what the product is. A benefit is what it does for the buyer. Shoppers buy benefits, but they believe them because of features. So pair them: say what it does for them, then give the fact that proves it.",
      },
      {
        type: "ul",
        items: [
          "\"Stays put on a busy counter\" because of \"a weighted base and rubber feet.\"",
          "\"Gets softer every wash\" because it is \"100% stonewashed linen.\"",
          "\"Fits a 15-inch laptop and a charger\" because the main pocket is \"38 x 27 cm.\"",
        ],
      },
      {
        type: "p",
        text: "Replace empty adjectives such as \"premium\" and \"high quality\" with facts. \"Double-stitched seams\", \"solid brass buckle\" or \"tested to hold 20 kg\" (if you really tested it) tell the shopper something.",
      },
      { type: "h2", id: "details-shoppers-need", text: "The details shoppers need to decide" },
      {
        type: "p",
        text: "Make a short list of the facts a buyer needs for your type of product, and include every one on every page. For most physical products, that means:",
      },
      {
        type: "ul",
        items: [
          "**Size and fit:** measurements, a size chart, and how it fits compared with a normal size.",
          "**Materials:** what it is made of, and anything people may be sensitive to.",
          "**Dimensions and weight:** in the units your customers use, ideally both metric and imperial if you sell abroad.",
          "**Care:** how to wash, clean or maintain it.",
          "**What is in the box:** every item included, and anything that is not (batteries, cables, refills).",
          "**Compatibility:** what it works with, for anything that plugs in, attaches or refills.",
          "**Shipping and returns:** delivery time, costs or the free-shipping threshold, and a link to your returns policy.",
        ],
      },
      {
        type: "callout",
        title: "Turn customer questions into page content",
        text: "Every time someone emails or messages you a question about a product, the answer belongs on the product page. If one person asked, many more wondered and did not bother asking.",
      },
      { type: "h2", id: "scannable-structure", text: "Make it easy to scan" },
      {
        type: "p",
        text: "Most shoppers scan before they read, especially on a phone. A structure that works for almost any product:",
      },
      {
        type: "ol",
        items: [
          "**A short intro of two or three sentences:** who it is for, the main benefit and what makes it different.",
          "**A bullet list of key benefits and specs:** one idea per bullet, the most important first.",
          "**Detail sections:** size chart, materials and care, what is in the box. Tabs or expandable sections work well if they are easy to open on mobile.",
          "**Shipping and returns:** short and specific, with a link to the full policy.",
          "**A short FAQ:** the questions customers really ask (more on that below).",
        ],
      },
      {
        type: "p",
        text: "Then check the page on your own phone: if you have to scroll past a wall of text to find the size, so does every customer.",
      },
      { type: "h2", id: "before-and-after", text: "A before and after example" },
      {
        type: "p",
        text: "Here is a fictional product, a linen apron sold by a small homeware shop, first with the supplier's text and then rewritten using the steps above.",
      },
      {
        type: "table",
        head: ["Part of the page", "Before (supplier text)", "After (rewritten)"],
        rows: [
          ["Product title", "Apron AP-220 Natural", "Stonewashed linen kitchen apron with pockets, natural"],
          ["Intro", "A premium high-quality apron perfect for every kitchen.", "For home cooks and bakers who want an apron that covers properly and gets softer every wash. Long enough to protect your clothes, light enough for a hot kitchen."],
          ["Benefits and specs", "Durable. Stylish. Comfortable.", "100% stonewashed linen · Covers chest to knee: 85 x 70 cm · Two front pockets fit a phone · Adjustable neck strap"],
          ["Care", "(missing)", "Machine wash at 40°C, tumble dry low. Some shrinkage on the first wash is normal for linen."],
          ["What is in the box", "(missing)", "One apron. Recycled paper packaging, no plastic."],
          ["Shipping and returns", "(missing)", "Ships in 1–2 business days. Unworn items can be returned within 30 days, see our returns policy."],
        ],
      },
      {
        type: "p",
        text: "The rewrite is not longer for the sake of it. Every added line answers a question that would otherwise send the shopper away or into your inbox. (The delivery time and return window are part of the example; use your own real policies.)",
      },
      { type: "h2", id: "unique-text", text: "Write your own text, not the manufacturer's" },
      {
        type: "p",
        text: "If you resell products, the supplier usually provides a description. It is tempting to paste it in, but every other store selling the same item has done the same. When many pages carry identical text, search engines generally pick one version to show and filter out the rest. Your page has no reason to be the one chosen, and the copy was written to describe the product, not to persuade your customers.",
      },
      {
        type: "p",
        text: "Start with your best sellers and work down the list. Keep the supplier's accurate technical specs (dimensions, materials) and rewrite the intro and benefits in your own words, for your own buyers.",
      },
      { type: "h2", id: "titles-meta-alt-text", text: "Product titles, meta descriptions and image alt text" },
      { type: "h3", text: "Product title" },
      {
        type: "p",
        text: "Use the words a shopper would type, in a natural order: what it is, the key attribute, then the variant. \"Stonewashed linen kitchen apron with pockets, natural\" beats a model number. Keep the most important words at the start, because long titles get cut off in search results and on small screens.",
      },
      { type: "h3", text: "Meta description" },
      {
        type: "p",
        text: "The meta description is the short summary that can appear under your page in search results. Write one sentence for each important product that says what it is and why it is worth a click, for example the main benefit and free shipping if you offer it. Search engines may show different text if they think it matches the search better, so put the key point first.",
      },
      { type: "h3", text: "Image alt text" },
      {
        type: "p",
        text: "Alt text describes an image for people using screen readers and for search engines. Describe what the photo shows, plainly: \"Natural linen apron with two front pockets, worn over a white shirt\". Do not stuff it with keywords. Our guide to [image optimization](/blog/image-optimization-web) covers file sizes and formats, which matter just as much for product pages full of photos.",
      },
      { type: "h2", id: "answer-objections", text: "Answer objections and questions on the page" },
      {
        type: "p",
        text: "Every product has a reason someone hesitates. For clothing it is fit. For electronics it is compatibility. For gifts it is delivery time. Name the worry and answer it on the page, in the description or in a short FAQ under it:",
      },
      {
        type: "ul",
        items: [
          "\"Will it fit?\" Give measurements and say how it compares with a standard size.",
          "\"Will it work with what I have?\" List what it is compatible with, and what it is not.",
          "\"What if I do not like it?\" State the return window and who pays return shipping.",
        ],
      },
      {
        type: "p",
        text: "These answers also help in the checkout, where unanswered doubts become abandoned carts. Our guide to [abandoned cart recovery](/blog/abandoned-cart-recovery) covers that side, and the [conversion rate guide](/blog/conversion-rate-optimization) covers the rest of the page.",
      },
      { type: "h2", id: "honest-claims", text: "Keep every claim honest" },
      {
        type: "p",
        text: "Trust is hard to win and easy to lose. A few rules keep your product pages on the right side of customers and of advertising rules:",
      },
      {
        type: "ul",
        items: [
          "**No fake or paid-for reviews presented as genuine.** Show real reviews from real buyers, including the less glowing ones. Consumer protection authorities in many countries treat fake reviews as deceptive.",
          "**No unverifiable superlatives.** \"The best apron in the world\" cannot be proven. \"Our best-selling apron\" can, if it is true.",
          "**No health, safety or environmental claims you cannot back up.** \"Eco-friendly\" or \"non-toxic\" need specifics and evidence.",
        ],
      },
      { type: "h2", id: "ai-as-a-draft", text: "Using AI as a first draft" },
      {
        type: "p",
        text: "AI writing tools can save a lot of time on a large catalogue. Give them the real facts (measurements, materials, care, who it is for) and ask for a short intro and benefit bullets. Then treat the result as a draft: check every fact, delete details it invented (warranties, certifications, comparisons), and rewrite anything that could describe any product in any store. Our guide to [using AI to write website content](/blog/use-ai-to-write-website-content) walks through a safe review process.",
      },
      { type: "h2", id: "structured-data", text: "Structured data: help search engines read the page" },
      {
        type: "p",
        text: "Structured data is code on the page that tells search engines exactly what the product is, in a format they can read. For products, the common format is schema.org **Product** markup, which includes the name, image, description and an offer with the price, currency and availability (in stock or out of stock). It can make your listing eligible for richer search results that show price and availability.",
      },
      {
        type: "p",
        text: "On WooCommerce and Shopify, the platform or your SEO plugin usually adds basic Product markup for you. Your job is to keep it accurate: the price and stock in the markup must match what the page shows. Only include review or rating markup if it comes from real customer reviews on your site. You can check a page with Google's Rich Results Test. Clean product data also matters for AI shopping tools, which our guide to [getting your products into ChatGPT Shopping](/blog/get-your-products-into-chatgpt-shopping) explains.",
      },
      { type: "h2", id: "serverlys", text: "Product pages on Serverlys" },
      {
        type: "p",
        text: "Great descriptions need a store that loads quickly, especially on product pages with several large photos. Our [ecommerce hosting](/ecommerce-hosting) is managed WooCommerce hosting on NVMe storage and LiteSpeed, with free SSL, [daily backups](/daily-backups) and free store migration, so you can edit product pages knowing you can roll back a mistake.",
      },
      {
        type: "p",
        text: "If you would rather have the store built for you, our [website design](/website-design) team can do it: the Signature plan includes a WooCommerce store with up to 100 products added and on-page SEO for every page. Launching soon? Run through our [online store pre-launch checklist](/blog/online-store-pre-launch-checklist) first.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long should a product description be?" },
      {
        type: "p",
        text: "Long enough to answer every question a buyer has, and no longer. Technical or expensive products need more detail than simple ones. Put the most important information at the top so people who only scan still get it.",
      },
      { type: "h3", text: "Can I use the manufacturer's product description?" },
      {
        type: "p",
        text: "You can keep the accurate technical specs, but write the intro and benefits yourself. Copied descriptions appear on many other stores, so search engines have little reason to show your page, and the text was not written for your customers.",
      },
      { type: "h3", text: "Do product descriptions help SEO?" },
      {
        type: "p",
        text: "Yes. Unique, useful text gives search engines something to understand and rank, and a clear title, meta description and image alt text help your page appear for the right searches. Accurate Product structured data can make the listing eligible for richer results. For help beyond product pages, our [search engine optimization plans](/seo) fix titles, meta descriptions, headings and images across the site.",
      },
      { type: "h3", text: "Is it OK to write product descriptions with AI?" },
      {
        type: "p",
        text: "As a first draft, yes, if you give it real product facts and then check every claim before publishing. Remove anything it added that you cannot prove, and edit the text so it sounds like your store.",
      },
    ],
  },
];
