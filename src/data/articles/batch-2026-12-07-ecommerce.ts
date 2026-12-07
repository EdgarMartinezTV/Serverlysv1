/**
 * One Ecommerce article published 2026-12-07.
 *
 *   · abandoned-cart-recovery
 *                         "abandoned cart recovery", "why do shoppers abandon
 *                         carts", "how to reduce cart abandonment". The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Order of advice is deliberate:
 *                         fix the checkout first, then recovery emails, then
 *                         exit offers. Neighbours are linked, not repeated:
 *                         conversion-rate-optimization, online-store-setup-guide,
 *                         online-store-pre-launch-checklist,
 *                         prepare-online-store-for-holiday-traffic,
 *                         woocommerce-vs-shopify, gdpr-website-compliance.
 *
 * Deliberately NO abandonment-rate or recovery-rate numbers (older posts
 * quote some without sources). Platforms named: WooCommerce, Shopify. Consent
 * advice is kept general (rules differ by country), not legal advice.
 * No competitor, no price.
 */
import type { Article } from "./types";

export const batch20261207Ecommerce: readonly Article[] = [
  {
    slug: "abandoned-cart-recovery",
    title: "Abandoned cart recovery: why shoppers leave and how to win them back",
    seoTitle: "Abandoned cart recovery for small online stores",
    description:
      "Most abandoned carts come from surprise costs, forced accounts and slow checkouts. Fix those first, then add recovery emails and measure your abandonment rate. Here is how.",
    category: "Ecommerce",
    published: "2026-12-07",
    body: [
      {
        type: "p",
        text: "Every online store owner knows the feeling. Someone browses, picks a product, adds it to the cart, maybe even types in their email address, and then disappears. No order, no message, no explanation. Multiply that by a month of visitors and it adds up to a lot of sales that almost happened.",
      },
      {
        type: "p",
        text: "Some of those shoppers were never going to buy. Many were, and left because something in the checkout got in their way. This guide explains the most common reasons people abandon carts, the checkout fixes that stop it happening, how to send recovery emails that bring people back without annoying them, and how to measure whether it is working.",
      },
      {
        type: "h2",
        id: "what-is-abandoned-cart-recovery",
        text: "What is abandoned cart recovery, and how do small stores do it?",
      },
      {
        type: "p",
        text: "Abandoned cart recovery is everything you do to turn a shopper who added items to their cart but did not pay into a customer. For a small store, it works best in two parts: first remove the reasons people leave at checkout, then send a short series of reminder emails to shoppers who agreed to hear from you.",
      },
      {
        type: "p",
        text: "The order matters. Recovery emails can bring some shoppers back, but if the same surprise or obstacle is waiting for them at checkout, they will leave again. Fixing the checkout helps every shopper, including the ones you never get an email address for.",
      },
      { type: "h2", id: "why-shoppers-abandon", text: "Why shoppers abandon their carts" },
      {
        type: "p",
        text: "Some abandonment is normal. People add things to a cart to compare prices, save items for later or check the total. That is fine. The carts worth worrying about are the ones lost to problems you can fix:",
      },
      {
        type: "ul",
        items: [
          "**Surprise costs.** Shipping, taxes or fees that only appear at the last step feel like a bait and switch, even when they are fair.",
          "**Forced account creation.** Asking someone to invent a password before they can pay is an extra job many will not do.",
          "**A slow or complicated checkout.** Long forms, too many steps, pages that load slowly on a phone, or errors that wipe what they typed.",
          "**Trust worries.** A store they do not know, no clear returns policy, no contact details, or a browser warning that the page is not secure.",
          "**Missing payment options.** If their preferred way to pay is not there, some shoppers simply stop.",
          "**Delivery questions.** No delivery date, or a delivery time that is too slow for what they need.",
        ],
      },
      {
        type: "p",
        text: "You do not need to guess which of these affects your store. Place a test order yourself on your phone, then watch for the moment you would have given up. Better still, ask a friend who has never used your store to buy something while you watch silently.",
      },
      { type: "h2", id: "fix-the-checkout-first", text: "Fix the checkout first" },
      { type: "h3", text: "Show the full cost early" },
      {
        type: "p",
        text: "Shoppers should never meet a new cost on the last page. Show shipping costs on product pages or in the cart, add a shipping estimate based on their zip code, and explain taxes clearly. If you offer free shipping above a certain order value, say so on every page and show how close the cart is to it. Our [online store setup guide](/blog/online-store-setup-guide) covers the main shipping strategies.",
      },
      { type: "h3", text: "Let people check out as a guest" },
      {
        type: "p",
        text: "Make guest checkout the default and offer to create an account after the order is placed, when you already have their name and email. Both WooCommerce and Shopify let you allow guest checkout in their settings. Accounts are useful for repeat customers, but they should be an option, not a gate.",
      },
      { type: "h3", text: "Make it short and fast" },
      {
        type: "p",
        text: "Remove every field you do not truly need. Fill in the city and state from the zip code where your platform supports it, keep the order summary visible, and show clear error messages next to the field that needs fixing. Then check the checkout on a real phone, on mobile data. A checkout that feels fine on office Wi-Fi can be painful on a weak signal, and slow servers make it worse.",
      },
      { type: "h3", text: "Build trust at the point of payment" },
      {
        type: "p",
        text: "Shoppers are most nervous at the moment they type in a card number. Make sure the whole store runs on HTTPS with a valid certificate (see our guide to the [not secure warning](/blog/website-not-secure-warning) if you see one), link to your returns and shipping policies from the checkout, and show a real way to contact you. Plain, honest information does more than a row of badges.",
      },
      { type: "h3", text: "Offer the payment methods your customers use" },
      {
        type: "p",
        text: "Cards are the minimum. Many shoppers also expect digital wallets such as Apple Pay, Google Pay or PayPal, especially on phones, because they skip typing in card and address details. Check which methods your payment provider supports and switch on the ones your customers ask about.",
      },
      {
        type: "callout",
        title: "Test your own checkout every month",
        text: "Place a real order on your phone with each payment method, then refund it. Plugin updates, payment provider changes and expired settings break checkouts silently, and nobody emails you to say they could not pay. Our [pre-launch checklist](/blog/online-store-pre-launch-checklist) has the full list of things to test.",
      },
      { type: "h2", id: "recovery-emails", text: "Recovery emails: timing, content and consent" },
      {
        type: "p",
        text: "Once the checkout is in good shape, recovery emails bring back shoppers who were simply interrupted: a phone call, a meeting, a baby waking up. Shopify includes abandoned checkout emails, and on WooCommerce you add them with an extension or plugin. Either way, the principles are the same.",
      },
      { type: "h3", text: "A simple sequence" },
      {
        type: "ol",
        items: [
          "**First reminder, a few hours later.** A friendly note with a picture of what they left and a button straight back to their cart. No discount, no pressure. Many people just forgot.",
          "**Second reminder, about a day later.** Answer the likely worries: shipping time, returns, how to contact you. A short customer review of the product can help here.",
          "**Optional third reminder, a couple of days later.** If you use an incentive at all, this is the place for it, such as free shipping. Keep it modest so customers do not learn to abandon carts on purpose to wait for a code.",
        ],
      },
      {
        type: "p",
        text: "Stop the sequence the moment they buy, and keep it short. Three emails is plenty. More than that starts to feel like being chased, and recipients who mark your messages as spam hurt your delivery to every customer. Our guide to [why emails go to spam](/blog/why-are-my-emails-going-to-spam) explains how your sending reputation works.",
      },
      { type: "h3", text: "What a good recovery email looks like" },
      {
        type: "ul",
        items: [
          "A clear subject line, such as \"You left something in your cart\".",
          "The product name, picture and price, so they remember instantly.",
          "One button that takes them straight back to their filled cart.",
          "Your store name and a real reply address, so it does not look like a scam.",
          "An easy way to unsubscribe.",
        ],
      },
      { type: "h3", text: "Be careful with consent" },
      {
        type: "p",
        text: "Recovery emails can only go to shoppers who gave you their email address, usually in the first step of checkout. The rules on whether you may email them, and whether you need a tick box first, depend on where your customers live. In the EU and the UK in particular, marketing emails generally need clear consent. Explain in your privacy policy that you may send a reminder about an unfinished order, add a consent box where the law requires it, and never email people who did not give you their address. Our [GDPR guide](/blog/gdpr-website-compliance) covers the basics; for anything unclear, ask a lawyer who knows your market.",
      },
      { type: "h2", id: "exit-offers", text: "Exit offers: use them carefully" },
      {
        type: "p",
        text: "An exit offer is a pop-up that appears when a shopper looks about to leave, offering a discount, free shipping or a reminder to save their cart. They can work, but they have real downsides. Pop-ups annoy people, can be hard to close on phones, and can push your search rankings down if they cover the page on mobile. Constant discounts also train customers to wait for one.",
      },
      {
        type: "p",
        text: "If you try one, show it only on the cart or checkout page, only once per visitor, make it easy to close, and prefer something helpful, such as \"Email me my cart\", over an automatic discount. Our [conversion rate guide](/blog/conversion-rate-optimization) covers more ways to turn visitors into buyers without pressure.",
      },
      { type: "h2", id: "measure-abandonment", text: "How to measure your abandonment rate" },
      {
        type: "p",
        text: "You cannot improve what you do not measure. Your cart abandonment rate is the share of shopping carts that never become orders:",
      },
      {
        type: "code",
        lang: "text",
        code: "Abandonment rate = (carts created - orders completed) / carts created x 100",
      },
      {
        type: "p",
        text: "Shopify shows abandoned checkouts in your admin and tracks how many sessions add to cart, reach checkout and convert in its reports. On WooCommerce, recovery plugins usually include a report, and Google Analytics 4 can show the same steps as a funnel if your store sends its ecommerce events (add to cart, begin checkout, purchase). Our [GA4 guide](/blog/google-analytics-4-guide) explains the setup.",
      },
      {
        type: "table",
        head: ["Where shoppers drop off", "What it usually means", "What to check first"],
        rows: [
          ["Cart page", "Surprise at the total, or just browsing", "Shipping shown earlier, free-shipping threshold"],
          ["Account or details step", "Too much effort", "Guest checkout, fewer fields"],
          ["Shipping step", "Cost or delivery time", "Shipping options and delivery dates"],
          ["Payment step", "Trust or payment method", "Wallets, policies, errors in the payment form"],
        ],
      },
      {
        type: "p",
        text: "Write down your rate before you change anything, change one thing at a time, and compare over the same number of weeks. Watch busy seasons separately, since shopping behavior changes around sales and holidays. Our guide to [preparing your store for holiday traffic](/blog/prepare-online-store-for-holiday-traffic) covers that period.",
      },
      { type: "h2", id: "serverlys", text: "A faster checkout with Serverlys" },
      {
        type: "p",
        text: "A slow checkout loses sales no email can bring back. Our [ecommerce hosting](/ecommerce-hosting) is built for WooCommerce stores, with LiteSpeed caching, a free SSL certificate on every site and [daily backups](/daily-backups) you can restore yourself, so a plugin update that breaks the checkout can be rolled back quickly.",
      },
      {
        type: "p",
        text: "Still deciding on a platform? Our comparison of [WooCommerce vs Shopify](/blog/woocommerce-vs-shopify) explains the trade-offs. If you would rather have the store built for you, our [website design](/website-design) team can set up the checkout, shipping and payment options properly from day one. Questions about your current store? [Contact support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What is a good cart abandonment rate?" },
      {
        type: "p",
        text: "There is no single good number, because it varies by product, price and the type of visitor you get. The most useful comparison is your own store over time: measure your rate today, make one improvement, and check whether it went down.",
      },
      { type: "h3", text: "When should I send an abandoned cart email?" },
      {
        type: "p",
        text: "Send the first reminder within a few hours, while the shopper still remembers the product, then a second about a day later. A third is optional. Stop the sequence as soon as they place the order.",
      },
      { type: "h3", text: "Should I offer a discount in abandoned cart emails?" },
      {
        type: "p",
        text: "Not in the first email. Many shoppers come back with a simple reminder. If you use an incentive, keep it for the last email and keep it small, so customers do not learn to abandon carts to get a code.",
      },
      { type: "h3", text: "Does WooCommerce have abandoned cart emails built in?" },
      {
        type: "p",
        text: "Not in the core plugin. You add them with an extension or a recovery plugin, which captures the email entered at checkout and sends the reminders. Shopify includes abandoned checkout emails in its admin.",
      },
      { type: "h3", text: "Can I email shoppers who did not finish checkout?" },
      {
        type: "p",
        text: "Usually, if they gave you their email address and your privacy policy explains it, but the rules depend on where your customers live. In the EU and the UK, consent rules for marketing emails are stricter, so check what applies to your store before you switch reminders on.",
      },
    ],
  },
];
