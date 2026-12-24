/**
 * One article published 2026-12-14 (Ecommerce).
 *
 *   · accept-payments-on-your-website
 *                         "how to accept payments on website", "accept credit
 *                         card payments online small business" (estimated
 *                         targets, volumes not verified). Explains processor
 *                         vs gateway vs merchant account, the four ways to
 *                         take money online (payment links and buttons, store
 *                         plugins such as WooCommerce, hosted store platforms,
 *                         invoices), Stripe and PayPal US fees as of December
 *                         2026, SSL and PCI DSS basics, refunds and
 *                         chargebacks, payout timing, and which setup suits
 *                         which business. The question is the first H2 and is
 *                         answered in its first two sentences.
 *
 * Linked, not repeated: online-store-setup-guide (the whole store build, and
 * its WooPayments and Shopify Payments rate table), woocommerce-vs-shopify
 * (platform choice and Shopify's third-party provider fee),
 * return-and-refund-policy-online-store (writing the policy),
 * online-store-pre-launch-checklist (launch testing), ssl-certificate-explained
 * (what SSL is), abandoned-cart-recovery (checkout drop-off).
 *
 * Third-party facts, read 2026-12-14:
 *   - Stripe US: 2.9% + 30¢ domestic online cards, 2.7% + 5¢ in person, 0.8%
 *     ACH Direct Debit capped at $5, 0.4% per paid invoice (Invoicing), no
 *     setup fees, processing costs not returned on refunds: stripe.com/pricing.
 *     +1.5% international cards: stripe.com/pricing/local-payment-methods.
 *     $15 dispute received fee (not returned) + $15 countered fee (returned
 *     if you win): support.stripe.com/questions/june-2025-pricing-updates-for-disputes.
 *     First payout typically 7–14 days after the first live payment:
 *     docs.stripe.com/payouts.
 *   - PayPal US: PayPal Checkout 3.49% + $0.49, standard card payments 2.99%
 *     + $0.49, +1.50% international, $20 chargeback fee, standard withdrawal
 *     to bank free without conversion, instant 1.5% (min $0.50):
 *     paypal.com/us/business/paypal-business-fees.
 *   - PCI: SAQ A r1 script criterion applies to embedded (iframe) payment
 *     forms, not full redirects; merchants should confirm the right SAQ with
 *     their acquirer; effective 1 April 2025: PCI SSC blog, 28 Feb 2025.
 *     The text says hosted fields/redirects "can reduce" scope and stops
 *     short of telling anyone which SAQ they qualify for.
 *
 * Serverlys facts and where they come from:
 *   - WooCommerce plan screenshot /blog/plans/woocommerce-plans.webp
 *     (1408×2099), captured 2026-12-13 with the sale off.
 *   - "Every Managed WooCommerce plan comes with a free domain name, unlimited
 *     free SSL certificates": src/app/(en)/ecommerce-hosting/_content.ts.
 *   - "Add the payment and shipping options WooCommerce supports" and "A free
 *     SSL certificate, issued and renewed automatically":
 *     src/app/(en)/ecommerce-hosting/_components/sections.tsx.
 * No processor recommended over another, no invented stats, no Serverlys
 * claim of processing payments itself.
 */
import type { Article } from "./types";

export const batch20261214Ecommerce: readonly Article[] = [
  {
    slug: "accept-payments-on-your-website",
    title: "How to accept payments on your website",
    description:
      "How to take card payments on your website: processors vs gateways, payment links, store checkouts and invoices, real fees as of December 2026, PCI and payouts.",
    category: "Ecommerce",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "A customer is ready to pay you. They are on your website, card in hand, and the only thing missing is a way to take the money. Setting that up sounds technical and a bit risky, with talk of gateways, merchant accounts and compliance rules.",
      },
      {
        type: "p",
        text: "It is simpler than it sounds. For most small businesses, accepting payments online means opening an account with one payment provider and connecting it to your site in one of four ways. This guide explains the jargon, the options, what each one really costs, and how to stay safe.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Sign up with a payment provider such as Stripe or PayPal, then add payments to your site with a payment link or button, a store plugin like WooCommerce, a hosted store platform, or invoices. Expect to pay about 3% plus a small fixed fee per card payment, plus extra for international cards and disputes. Use the provider's hosted checkout or payment fields so card numbers never touch your server, keep SSL on every page, and plan for payout delays and refunds before your first sale.",
      },
      {
        type: "h2",
        id: "how-to-accept-payments-on-a-website",
        text: "How do I accept payments on my website?",
      },
      {
        type: "p",
        text: "To accept payments on your website, open an account with a payment provider (Stripe, PayPal, Square or your store platform's own payments), then connect it to your site with a payment link, a checkout plugin or an invoice. The provider handles the card, takes a small fee from each payment and sends the rest to your bank account.",
      },
      {
        type: "p",
        text: "The choice that matters is which of the four connection methods fits your business. A plumber taking deposits needs something very different from a shop with 200 products. Before comparing them, it helps to know who does what behind the scenes.",
      },
      {
        type: "h2",
        id: "processor-gateway-merchant-account",
        text: "Payment processor vs gateway vs merchant account",
      },
      {
        type: "p",
        text: "These three terms come up in every guide, and they are often mixed up:",
      },
      {
        type: "table",
        head: ["Term", "What it does", "Do you need to arrange it separately?"],
        rows: [
          ["Payment gateway", "The secure connection between your checkout and the card networks. It encrypts the card details and passes them on for approval.", "Usually not; it comes with your provider"],
          ["Payment processor", "Moves the money: asks the customer's bank to approve the charge, then settles the funds.", "Usually not; it comes with your provider"],
          ["Merchant account", "A bank account that holds card payments before they reach your business account.", "Only with traditional bank or processor setups"],
          ["Payment service provider (PSP)", "Bundles all three into one sign-up. Stripe, PayPal and Square work this way.", "This is the account most small businesses open"],
        ],
      },
      {
        type: "p",
        text: "For a small business, the practical answer is: **open one account with a payment service provider** and you have the gateway, the processing and a place for funds to land. A separate merchant account and gateway mostly make sense at higher volumes, where negotiated rates can pay for the extra setup.",
      },
      { type: "h2", id: "ways-to-accept-payments", text: "Four ways to take payments on your website" },
      { type: "h3", text: "1. Payment links and buttons" },
      {
        type: "p",
        text: "Your provider creates a link or a \"Buy now\" button for a product, a deposit or a fixed fee. You paste it on your site, in an email or in a message, and the customer pays on the provider's own checkout page. No store, no plugin, and it works on any website builder. The limit is that each link is one item or amount, with no cart.",
      },
      { type: "h3", text: "2. A store plugin such as WooCommerce" },
      {
        type: "p",
        text: "If your site runs on WordPress, WooCommerce adds products, a cart and a checkout. You then install a payment extension for your provider (Stripe, PayPal, WooPayments and many others) and payments appear right on your checkout. You own the store and choose the provider, and WooCommerce itself adds no fee on top of the provider's.",
      },
      { type: "h3", text: "3. A hosted store platform" },
      {
        type: "p",
        text: "All-in-one platforms such as Shopify bundle the store, hosting and their own payment service. Setup is quick, but the platform has a monthly fee and may charge extra if you use a different payment provider. Our [WooCommerce vs Shopify comparison](/blog/woocommerce-vs-shopify) works through those costs in detail.",
      },
      { type: "h3", text: "4. Invoices" },
      {
        type: "p",
        text: "For service businesses, quotes and custom jobs, the simplest route is often an online invoice with a pay button. The customer clicks, pays by card or bank transfer, and the invoice marks itself paid. Your website then only needs a clear way to request a quote, not a checkout.",
      },
      {
        type: "table",
        head: ["Method", "Best for", "Setup effort", "Cart and catalog?"],
        rows: [
          ["Payment link or button", "A few products, deposits, bookings, donations", "Minutes", "No"],
          ["Store plugin (WooCommerce)", "Product stores on WordPress that want control", "A day or more", "Yes"],
          ["Hosted store platform", "Stores that want everything in one subscription", "A day or more", "Yes"],
          ["Invoices", "Services, quotes, custom or recurring work", "Minutes per invoice", "No"],
        ],
      },
      { type: "h2", id: "fees", text: "What accepting card payments costs" },
      {
        type: "p",
        text: "Most providers charge a percentage of each payment plus a fixed amount, with no setup or monthly fee for the standard plan. Here are the published US rates for two of the most common providers, **as of December 2026**:",
      },
      {
        type: "table",
        head: ["Provider (US)", "Online card payment", "Other published fees"],
        rows: [
          ["Stripe", "2.9% + 30¢ per successful domestic card payment", "+1.5% for international cards; 0.8% for ACH Direct Debit (capped at $5); 0.4% per paid invoice for Stripe Invoicing; no setup fees. Source: [Stripe pricing](https://stripe.com/pricing)"],
          ["PayPal", "2.99% + $0.49 for standard card payments; 3.49% + $0.49 for PayPal Checkout and Venmo", "+1.50% for international transactions; no monthly fee for Advanced Credit and Debit Card Payments. Source: [PayPal merchant fees](https://www.paypal.com/us/business/paypal-business-fees)"],
        ],
      },
      {
        type: "p",
        text: "On a $50 sale, that works out to about **$1.75 with Stripe** (2.9% of $50 is $1.45, plus 30¢) and about **$1.99 for a card payment through PayPal** (2.99% is about $1.50, plus 49¢). The fixed part hurts most on small orders: on a $5 sale, the 30¢ or 49¢ alone is 6% to 10% of the price.",
      },
      {
        type: "p",
        text: "WooPayments and Shopify Payments have their own rates, listed in the payments step of our [online store setup guide](/blog/online-store-setup-guide). Whatever you pick, check the provider's pricing page on the day you sign up, because rates and surcharges change, and build the fee into your prices rather than discovering it in your first payout.",
      },
      { type: "h2", id: "security-ssl-pci", text: "Security: SSL and PCI DSS basics" },
      { type: "h3", text: "SSL on every page" },
      {
        type: "p",
        text: "Your site must load over HTTPS, with a valid SSL certificate, before you take a single payment. It encrypts what customers type, browsers warn visitors away from pages without it, and payment providers expect it. If you are not sure how it works, our [SSL certificate guide](/blog/ssl-certificate-explained) covers it in plain English.",
      },
      { type: "h3", text: "PCI DSS: the card industry's security rules" },
      {
        type: "p",
        text: "Any business that accepts cards must follow the Payment Card Industry Data Security Standard (PCI DSS), set by the PCI Security Standards Council. Most small businesses confirm compliance each year with a **Self-Assessment Questionnaire (SAQ)**, and which questionnaire applies depends on how much card data your website handles.",
      },
      {
        type: "ul",
        items: [
          "**Hosted checkout (redirect):** the customer leaves your site to pay on the provider's page. Card data never touches your website, which keeps your part of compliance smallest.",
          "**Embedded payment fields (iframe):** the card boxes look like part of your page but are served by the provider. This also keeps card data off your server, but the PCI Security Standards Council now expects merchants using embedded forms to confirm their payment page is protected against malicious scripts ([PCI SSC, February 2025](https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants)).",
          "**Your own form that collects card numbers:** avoid it. It puts your whole site in scope and makes you responsible for far more.",
        ],
      },
      {
        type: "p",
        text: "Your provider's documentation will tell you which questionnaire usually fits its checkout, and your acquirer (the provider, for most small businesses) has the final word. Either way, the rule of thumb is the same: **never ask for card numbers by email, phone message or a contact form**, and never store them yourself.",
      },
      { type: "h2", id: "refunds-and-chargebacks", text: "Refunds and chargebacks" },
      {
        type: "p",
        text: "A **refund** is you sending money back. A **chargeback** (or dispute) is the customer asking their bank to take it back, and it costs you even if you win. As of December 2026:",
      },
      {
        type: "ul",
        items: [
          "**Stripe** does not return its processing fees when you refund a payment, and charges a $15 fee when you receive a dispute in the US, plus another $15 if you counter it; the counter fee comes back if you win ([Stripe support](https://support.stripe.com/questions/june-2025-pricing-updates-for-disputes)).",
          "**PayPal** lists a $20 chargeback fee for US dollar payments on its [fee page](https://www.paypal.com/us/business/paypal-business-fees).",
        ],
      },
      {
        type: "p",
        text: "Most chargebacks start with confusion: an unrecognized name on a card statement, a parcel that never arrived, or a refund request that went unanswered. A clear descriptor (the business name customers see on their statement), tracked shipping, quick replies and a written policy prevent most of them. Our guide to [writing a return and refund policy](/blog/return-and-refund-policy-online-store) shows what to include.",
      },
      { type: "h2", id: "payouts", text: "When the money reaches your bank" },
      {
        type: "p",
        text: "Payments do not land in your bank account the moment a customer pays. Providers hold funds briefly, then pay them out on a schedule:",
      },
      {
        type: "ul",
        items: [
          "**Stripe** says your first payout is typically scheduled 7–14 days after your first live payment, depending on your industry, country and risk level; after that, payouts run on a regular schedule ([Stripe payouts docs](https://docs.stripe.com/payouts)).",
          "**PayPal** keeps your balance in your PayPal account. A standard transfer to your bank is free if no currency conversion is involved, while an instant transfer costs 1.5% of the amount (minimum $0.50).",
          "**New accounts** can be asked for extra verification, or have part of their funds held, especially in higher-risk industries or after a sudden jump in sales.",
        ],
      },
      {
        type: "p",
        text: "Plan your cash flow around the first payout, and verify your business details as soon as you sign up rather than on launch day.",
      },
      { type: "h2", id: "choose-by-business-type", text: "Which setup fits your business" },
      {
        type: "table",
        head: ["Your business", "A sensible starting point"],
        rows: [
          ["Service business (cleaning, trades, consulting)", "Invoices or payment links for deposits; a quote form on the website"],
          ["Coach, tutor or class provider", "Payment links or a booking tool that takes payment when someone books"],
          ["Small shop with a handful of products", "Payment buttons, or a simple store once you need a cart"],
          ["Growing product store", "WooCommerce or a hosted platform with a full checkout"],
          ["Subscriptions or memberships", "A provider or plugin with recurring billing built in"],
          ["Selling online and in person", "One provider that offers both, so sales and payouts stay in one place"],
        ],
      },
      { type: "h2", id: "set-up-step-by-step", text: "Setting up payments, step by step" },
      {
        type: "ol",
        items: [
          "**Get your business details ready**: legal name, tax ID if you have one, a business bank account and a description of what you sell.",
          "**Choose a provider** that supports your country, your currency and what you sell. Read its list of restricted businesses before you build anything.",
          "**Pick your method**: a payment link, a store plugin, a hosted platform or invoices.",
          "**Connect it in test mode** and run a few test payments, including a declined card and a refund.",
          "**Check the customer's view**: confirmation page, receipt email, and the name that will appear on their card statement.",
          "**Publish your policies**: refunds, shipping or delivery, and contact details.",
          "**Switch to live mode**, make one small real payment yourself, then refund it.",
        ],
      },
      {
        type: "p",
        text: "If you are building a full store, our [pre-launch checklist](/blog/online-store-pre-launch-checklist) covers payments along with everything else to test before opening, and [abandoned cart recovery](/blog/abandoned-cart-recovery) helps once traffic arrives.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Collecting card numbers yourself** through a form or by email.",
          "**Pricing without the fees**, especially on low-priced items where the fixed fee is a big share.",
          "**Launching without testing a refund**, then fumbling the first unhappy customer.",
          "**A confusing statement descriptor** that customers do not recognize and dispute.",
          "**Too many steps at checkout**, or forcing account creation before payment.",
          "**Expecting money on day one** and running short while the first payout is pending.",
        ],
      },
      { type: "h2", id: "hosting-for-your-store", text: "Hosting a WooCommerce store" },
      {
        type: "p",
        text: "If you go the WooCommerce route, your hosting carries the checkout. Every Serverlys managed WooCommerce plan includes free SSL certificates issued and renewed automatically, daily backups and LiteSpeed caching, and you add whichever payment and shipping options WooCommerce supports.",
      },
      {
        type: "image",
        src: "/blog/plans/woocommerce-plans.webp",
        alt: "Serverlys managed WooCommerce plans: Starter, Growth, Pro and Enterprise, from $4.95 to $20.95 a month on a 36-month plan, each with a free domain for one year, free auto SSL, LiteSpeed caching, daily backups and a store migrator.",
        w: 1408,
        h: 2099,
        caption: "Serverlys WooCommerce plans as shown on [serverlys.com/ecommerce-hosting](/ecommerce-hosting), December 2026. Prices in USD; check the page for current pricing.",
        href: "/ecommerce-hosting",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Do I need a merchant account to accept credit cards online?" },
      {
        type: "p",
        text: "Usually not. Payment service providers such as Stripe, PayPal and Square give you payment processing and a gateway under one account, and pay out to your normal business bank account. A separate merchant account mainly makes sense for high-volume businesses negotiating their own rates.",
      },
      { type: "h3", text: "What is the cheapest way to accept payments on a website?" },
      {
        type: "p",
        text: "For card payments, the main providers charge similar rates, around 2.9% to 3% plus a fixed fee per transaction in the US as of December 2026, with no monthly fee on their standard plans. Bank payments such as ACH are often cheaper for large invoices. Compare the full cost, including international cards, disputes and any platform fee.",
      },
      { type: "h3", text: "Can I accept payments without an online store?" },
      {
        type: "p",
        text: "Yes. Payment links, buy buttons and online invoices let you take card payments from any website, email or message without a cart or a store plugin. They suit service businesses, deposits, bookings and sellers with only a few products.",
      },
      { type: "h3", text: "Is it safe to accept credit cards on my website?" },
      {
        type: "p",
        text: "It is when the card details go straight to your payment provider. Use the provider's hosted checkout or embedded payment fields, keep SSL on every page, keep your site and plugins updated, and never collect or store card numbers yourself.",
      },
      { type: "h3", text: "How long does it take to receive payments?" },
      {
        type: "p",
        text: "It depends on the provider. Stripe says a first payout is typically scheduled 7 to 14 days after your first live payment, then follows a regular schedule. PayPal keeps funds in your PayPal balance until you transfer them, which is free by standard transfer or costs a fee for an instant one.",
      },
      { type: "h2", id: "start-selling", text: "Start taking payments with confidence" },
      {
        type: "p",
        text: "Pick the simplest method that fits how you sell, test it end to end, and keep card data with your provider. If you are building a full store, [Serverlys WooCommerce hosting](/ecommerce-hosting) gives you a secure, SSL-ready home for the checkout, and our [online store setup guide](/blog/online-store-setup-guide) walks through the rest of the launch. If you need a booking or payment flow that no plugin offers, our [web development](/website-development) team can build it.",
      },
    ],
  },
];
