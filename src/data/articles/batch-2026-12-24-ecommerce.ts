/**
 * One Ecommerce article published 2026-12-24, timed for the weeks after the
 * holidays when card statements arrive and disputes on holiday orders start.
 *
 *   · prevent-chargebacks-online-store
 *                         "how to prevent chargebacks", "chargeback vs
 *                         refund", "what is a chargeback", "how to win a
 *                         chargeback", "chargeback small business", "friendly
 *                         fraud", "stripe dispute evidence" (estimated
 *                         targets, volumes not verified). The question is the
 *                         first H2 and is answered in its first two
 *                         sentences. Covers: chargeback vs refund, the common
 *                         reason types (fraud, not received, not as described,
 *                         friendly fraud, unrecognized descriptor), how a card
 *                         dispute runs and its deadlines (Stripe) plus how a
 *                         PayPal dispute runs, prevention (descriptor,
 *                         receipts, tracking + signature, AVS/CVC, 3D Secure,
 *                         Radar mentioned neutrally, visible policies, fast
 *                         service, refunding instead of fighting), and how to
 *                         respond with an evidence list per reason.
 *
 * Linked, not repeated:
 *   - return-and-refund-policy-online-store (how to WRITE the policy),
 *   - handle-holiday-returns-online-store (the returns operation),
 *   - accept-payments-on-your-website (choosing a processor / checkout),
 *   - set-shipping-rates-online-store (shipping options and carriers),
 *   - online-store-setup-guide, online-store-pre-launch-checklist,
 *   - add-a-chatbot-to-your-website, ssl-certificate-explained.
 *
 * External facts (checked 2026-12-24):
 *   - Stripe, How disputes work: a chargeback is the card network reversing
 *     the disputed amount and "is different from a refund you issue
 *     yourself"; Stripe debits the amount and any dispute fee when the
 *     dispute opens; you cannot refund while it is open; customers usually
 *     file within 120 days; you usually respond 7-21 days after it opens
 *     (use the deadline shown); issuer review usually 60-75 days after
 *     evidence, 2-3 months overall; accepting closes it with no evidence
 *     review; the dispute received fee is generally nonrefundable outside
 *     Mexico; a separate dispute countered fee may apply to manual responses
 *     and is returned if you win; inquiries and early fraud warnings; an
 *     unanswered inquiry can become a likely unwinnable chargeback:
 *     docs.stripe.com/disputes/how-disputes-work
 *   - Stripe pricing page does NOT list a dispute fee amount (checked), and
 *     PayPal's US fee page returned 403, so NO fee amounts are stated.
 *   - Stripe, Dispute categories: fraud is the most common dispute reason
 *     and hard to win; categories fraudulent / product not received /
 *     product unacceptable / unrecognized (treat like fraud) and the
 *     evidence for each (tracking, carrier, ship date, address matching an
 *     AVS-verified billing address, signature, customer communication, prior
 *     undisputed payments, 3D Secure authentication):
 *     docs.stripe.com/disputes/categories
 *   - Stripe, Fraud best practices: clear refund/cancellation policies shown
 *     in full before purchase (a link-only checkbox may be rejected),
 *     tracked shipping, card issuers don't follow links so send screenshots,
 *     recognizable descriptor (5-22 characters), consider delaying shipping
 *     24-48 hours, ship to AVS-verified address, red flags list, collect CVC
 *     and full billing address, 3D Secure liability shift, Radar rules and
 *     review, fully refunded payments can't be disputed but partially
 *     refunded ones can for the full amount, refund as fraud, small
 *     businesses (under ~100 payments/month) feel each dispute more:
 *     docs.stripe.com/risk/fraud/best-practices
 *   - Stripe, Statement descriptors: clear descriptors reduce disputes;
 *     5-22 characters, must reflect DBA name; prefix + dynamic suffix:
 *     docs.stripe.com/get-started/account/statement-descriptors
 *   - Stripe, Fraud types: friendly fraud definition (legitimate cardholder
 *     later disputes, accidental or deliberate); verified address +
 *     signature + policies agreed at checkout help:
 *     docs.stripe.com/risk/fraud/fraud-types
 *   - PayPal developer docs, Disputes: internal disputes (Resolution Center,
 *     can escalate to a claim) vs external (chargebacks via the card
 *     issuer); buyer has 180 days from payment to dispute; buyer and
 *     merchant have up to 20 days to resolve before escalation; PayPal
 *     holds the disputed payment until resolution:
 *     developer.paypal.com/docs/disputes/
 *
 * Serverlys facts and where they come from:
 *   - Ecommerce hosting = managed WooCommerce hosting with free SSL and daily
 *     backups: src/app/(en)/ecommerce-hosting/page.tsx (DESCRIPTION).
 *   - Every hosting plan includes ConvoAI Essentials, an AI assistant in the
 *     chat window on your website: src/data/faqs.ts ("Is ConvoAI included
 *     with hosting?"). No order lookup or dispute tooling is claimed.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no fee amount stated, no competitor disparaged, no
 * invented stats, not legal or financial advice.
 */
import type { Article } from "./types";

export const batch20261224Ecommerce: readonly Article[] = [
  {
    slug: "prevent-chargebacks-online-store",
    title: "How to prevent chargebacks on your online store (and win the ones you get)",
    seoTitle: "How to prevent chargebacks on a small online store",
    description:
      "What a chargeback is, why customers file them, how the dispute process and deadlines work, and how a small online store can prevent them and win the rest.",
    category: "Ecommerce",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "The holiday orders have shipped. Over the next few weeks your customers will open their card statements, look at a line they do not quite recognize, or wait for a parcel that is stuck somewhere, and a few of them will call their bank instead of emailing you. That call becomes a chargeback, and for a small store it costs more than the sale itself.",
      },
      {
        type: "p",
        text: "The good news is that most chargebacks are preventable, and the ones that are not can often be won with evidence you already have. This guide explains what is actually happening when a customer disputes a payment, what the deadlines are, and what to set up this week.",
      },
      {
        type: "h2",
        id: "how-to-prevent-chargebacks",
        text: "How do you prevent chargebacks on an online store?",
      },
      {
        type: "p",
        text: "You prevent chargebacks by making every charge easy to recognize, every order easy to track, and every problem easier to solve with you than with the customer's bank. In practice that means a clear billing descriptor, receipts and shipping updates, tracked delivery (with a signature on expensive orders), basic fraud checks at checkout, a refund policy shown before purchase, and fast, friendly replies when someone has a problem.",
      },
      {
        type: "p",
        text: "When a dispute does arrive, you respond before the deadline with evidence that answers the specific reason the customer gave, or you accept it if the claim is fair. The rest of this article walks through each part.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "A chargeback is your customer's bank taking the money back, not you giving it back. Most come from fraud, \"never arrived\", \"not as described\" or a charge the customer does not recognize. Fix your statement descriptor, send receipts, ship with tracking, check AVS and CVC, consider 3D Secure, show your refund policy in full at checkout, answer customers quickly, and refund when a refund is the right answer. If you get a dispute, read the reason, find the deadline, and send evidence that matches that reason.",
      },
      { type: "h2", id: "chargeback-vs-refund", text: "Chargeback vs refund: what is the difference?" },
      {
        type: "p",
        text: "A refund is something you do. The customer asks, you agree, and you send the money back through your payment provider. A chargeback is something the customer's card issuer does. The customer contacts their bank, the bank opens a dispute, and the card network reverses the payment. Stripe's documentation puts it plainly: the reversal is called a chargeback and [is different from a refund you issue yourself](https://docs.stripe.com/disputes/how-disputes-work).",
      },
      {
        type: "table",
        head: ["", "Refund", "Chargeback"],
        rows: [
          ["Who starts it", "You, usually after the customer asks", "The customer's bank or card issuer"],
          ["Who decides", "You, under your refund policy", "The card issuer, after looking at evidence"],
          ["Money", "You send it back", "Taken from your balance when the dispute opens"],
          ["Extra cost", "Usually just the original processing fee you do not get back", "A dispute fee is common, plus the time to respond"],
          ["Effect on your account", "None beyond the sale", "Counts toward your dispute rate with the card networks"],
        ],
      },
      {
        type: "p",
        text: "That last row matters. Card networks watch how many disputes each business gets, and a high dispute rate can put your payment account at risk. Stripe notes that for a new or small business with fewer than about 100 payments a month, [one or two fraud disputes can have an outsized impact](https://docs.stripe.com/risk/fraud/best-practices) on that rate. For a small store, a refund you could have given is almost always cheaper than a chargeback you have to fight.",
      },
      {
        type: "p",
        text: "One more detail: according to Stripe, customers cannot dispute a payment you have fully refunded, but they can dispute a partially refunded one, and the dispute can be for the full amount. And once a dispute is open, you can no longer issue a separate refund for that payment. If you are going to refund, do it before the bank gets involved.",
      },
      { type: "h2", id: "why-customers-file-chargebacks", text: "Why customers file chargebacks" },
      {
        type: "p",
        text: "Every dispute comes with a reason code from the card network. Stripe groups them into [categories](https://docs.stripe.com/disputes/categories), and for a typical online store a handful cover almost everything:",
      },
      {
        type: "ul",
        items: [
          "**Fraud.** The cardholder says they did not authorize the payment, usually because someone used a stolen card on your store. Stripe calls fraud the most common dispute reason and says these disputes are difficult to win, because the claim is often true.",
          "**Product not received.** The customer says the order never arrived. Holiday shipping delays and parcels left on a porch drive a lot of these.",
          "**Not as described or defective.** The item arrived, but the customer says it was damaged, faulty or different from the listing.",
          "**Unrecognized.** The customer does not recognize the charge on their statement. Stripe says to treat these the same way as fraud disputes, and they are often caused by a billing name that does not match the store name.",
          "**Duplicate, credit not processed, or canceled.** The customer says they were charged twice, or that you promised a refund that never came.",
        ],
      },
      {
        type: "p",
        text: "Then there is friendly fraud. Stripe defines it as a legitimate cardholder who makes a purchase and [later disputes it](https://docs.stripe.com/risk/fraud/fraud-types), either by accident (they did not recognize the charge, or a family member made the purchase) or on purpose (buyer's remorse, or trying to keep the item and get the money back). It usually shows up under the fraud or not-received reasons, which is why your evidence matters so much.",
      },
      {
        type: "p",
        text: "Sound familiar? A customer buys a sweater as a gift on December 2. In January they see \"KMB TRADING LLC\" on their statement, have no idea what it is, and tap \"dispute\" in their banking app. Nobody meant any harm, and you just lost the sale, the sweater and a fee. That example is hypothetical, but the fix is real, and it is the first item in the prevention list below.",
      },
      { type: "h2", id: "how-disputes-work", text: "How a dispute works, and how long you have to respond" },
      {
        type: "p",
        text: "For card payments, Stripe describes the steps like this: you may first get an early fraud warning or an inquiry (some disputes start without either), then the dispute opens, the disputed amount and any fee are taken from your balance, you decide whether to accept or respond with evidence, and the card issuer makes the decision.",
      },
      {
        type: "table",
        head: ["Stage", "Typical timing for card disputes (Stripe)"],
        rows: [
          ["Customer files a dispute", "Usually within 120 days of payment; network rules can allow more"],
          ["You respond", "Usually 7 to 21 days after it opens, depending on the network; use the deadline shown on the dispute"],
          ["Card issuer reviews", "Usually 60 to 75 days after you send evidence; 2 to 3 months from opening to decision"],
        ],
      },
      {
        type: "p",
        text: "Those figures come from Stripe's [How disputes work](https://docs.stripe.com/disputes/how-disputes-work) page. Two things on that page catch store owners out. First, if you accept a dispute, it closes without any evidence review and you cannot send evidence afterward. Second, ignoring an inquiry is risky: Stripe warns that failing to respond can be read as accepting the claim and lead to a likely unwinnable chargeback. Treat every inquiry or warning as urgent.",
      },
      {
        type: "h3",
        text: "Dispute fees",
      },
      {
        type: "p",
        text: "Most processors charge a fee when a dispute opens. Stripe's documentation says its dispute received fee is generally nonrefundable outside Mexico, even if you win, and that a separate dispute countered fee may apply when you respond manually, which is returned if you win. The amounts depend on your country and contract, so check your own provider's pricing page or agreement rather than relying on a number from a blog post, this one included.",
      },
      {
        type: "h3",
        text: "PayPal works differently",
      },
      {
        type: "p",
        text: "If customers pay with PayPal, there are two routes. A buyer can open a dispute in PayPal's Resolution Center, which can be escalated to a claim that PayPal decides, or they can go to their card issuer, which is a chargeback. PayPal's developer documentation says the buyer has [180 days from the payment date](https://developer.paypal.com/docs/disputes/) to dispute a transaction, that the buyer and merchant have up to 20 days to sort it out before it can be escalated, and that PayPal holds the disputed payment until the case is resolved. Respond inside the Resolution Center as soon as a case appears; that 20-day window is your best chance to settle it directly.",
      },
      {
        type: "callout",
        title: "Always use the deadline on the dispute itself",
        text: "Timelines vary by card network, payment method and country. The dates above are typical, not guaranteed. The deadline shown in your Stripe Dashboard, PayPal Resolution Center or processor's dispute email is the one that counts. Put it in your calendar the day the notice arrives.",
      },
      { type: "h2", id: "prevent-chargebacks-checklist", text: "Eight ways to prevent chargebacks" },
      {
        type: "p",
        text: "None of these needs a developer, and most take less than an hour. Start at the top.",
      },
      {
        type: "h3",
        text: "1. Make your billing descriptor recognizable",
      },
      {
        type: "p",
        text: "The statement descriptor is the text that shows on the customer's card statement. Stripe says that [clear and accurate statement descriptors can reduce chargebacks](https://docs.stripe.com/get-started/account/statement-descriptors), and recommends your website domain or business name. On Stripe it must be 5 to 22 characters and reflect the name you do business as. If your legal company name is different from your store name, use the store name customers know. Check what it actually looks like by buying something from your own store and reading your statement.",
      },
      {
        type: "h3",
        text: "2. Send receipts and shipping updates",
      },
      {
        type: "p",
        text: "An order confirmation that repeats your store name, the items and the amount, followed by a shipping email with the tracking link, answers \"what is this charge?\" before it gets asked. Make those emails reply-able so a worried customer contacts you instead of the bank.",
      },
      {
        type: "h3",
        text: "3. Ship with tracking, and a signature for expensive orders",
      },
      {
        type: "p",
        text: "Use carriers and services with online tracking and delivery confirmation, and keep the labels. Stripe suggests [considering a signature on delivery](https://docs.stripe.com/disputes/categories) for high-value products. Pick a threshold that fits your store and build the cost into your shipping options; our guide to [setting shipping rates](/blog/set-shipping-rates-online-store) covers how to price that in. Over the holidays, tell customers early when a carrier is running late. A delay you announced is a delay, not a dispute.",
      },
      {
        type: "h3",
        text: "4. Turn on AVS and CVC checks",
      },
      {
        type: "p",
        text: "Address verification (AVS) compares the billing address the customer typed with the one their bank has, and the CVC check confirms the three or four digits on the card. Ask for the full billing address and CVC at checkout, and consider declining or reviewing payments that fail. Stripe also points out that shipping to a [verified billing address](https://docs.stripe.com/risk/fraud/best-practices) is the safest option, because otherwise you cannot prove you shipped to the real cardholder.",
      },
      {
        type: "p",
        text: "Watch for the red flags Stripe lists: an order much larger than usual, only your most expensive products, a shipping address changed after ordering, a request for expedited shipping, high-resale items, or a shipping country that does not match the billing address. When an order looks off, email the customer before you ship. Stripe also suggests that holding physical orders for 24 to 48 hours gives cardholders time to spot fraud before the goods leave.",
      },
      {
        type: "h3",
        text: "5. Consider 3D Secure",
      },
      {
        type: "p",
        text: "3D Secure adds a step where the customer's bank verifies the purchase, often with a code or an app approval. According to Stripe, payments authenticated with 3D Secure [might be protected from most fraud disputes](https://docs.stripe.com/risk/fraud/best-practices) through what is called liability shift, where the fraud liability moves from you to the card issuer. Stripe adds that you can still receive early fraud warnings on those payments. The trade-off is an extra step at checkout, so check what your processor offers and when it asks for it.",
      },
      {
        type: "h3",
        text: "6. Use your processor's fraud tools",
      },
      {
        type: "p",
        text: "Most payment providers include some fraud screening. On Stripe that is [Radar](https://docs.stripe.com/risk/fraud/best-practices), which scores each payment and lets you write rules to block payments or send them to a review queue, depending on your plan. PayPal and other providers have their own equivalents. Whichever you use, look at your settings once; the defaults are a starting point, not a fit for every store. If you have not chosen a processor yet, our guide to [accepting payments on your website](/blog/accept-payments-on-your-website) compares the options.",
      },
      {
        type: "h3",
        text: "7. Show your refund policy in full, before they pay",
      },
      {
        type: "p",
        text: "A clear refund policy prevents disputes and wins them. Stripe advises showing the full policy at checkout and requiring customers to agree, and warns that a checkbox containing only a link [might be rejected by the issuer](https://docs.stripe.com/risk/fraud/best-practices) as weak evidence that the customer saw your terms. Put the key points (window, condition, who pays return shipping, how long refunds take) right on the checkout page. If your policy needs work, start with our guide to [writing a return and refund policy](/blog/return-and-refund-policy-online-store), and for this season specifically, [handling holiday returns](/blog/handle-holiday-returns-online-store).",
      },
      {
        type: "h3",
        text: "8. Answer fast, and refund when it is the right call",
      },
      {
        type: "p",
        text: "Stripe's own advice is that customers who get quick replies, refunds or replacements are less likely to take the time to dispute. Make your contact details easy to find on every page, reply within a day, and keep the tone helpful. When a claim is fair (the parcel really is lost, the item really is faulty), refund or replace it straight away. When you are sure an order was fraud and it has not shipped, refund it before the dispute arrives; Stripe's Dashboard has a \"Refund as fraud\" option for this.",
      },
      {
        type: "quote",
        text: "The cheapest chargeback is the one that turns into an email to you instead.",
      },
      { type: "h2", id: "win-a-chargeback", text: "How to respond to a chargeback and win it" },
      {
        type: "p",
        text: "When a dispute arrives, work through it in this order:",
      },
      {
        type: "ol",
        items: [
          "**Find the deadline** and put it in your calendar.",
          "**Read the reason.** Your evidence has to answer that reason, not tell the whole story of the order.",
          "**Decide honestly.** If the payment really was fraud, Stripe's advice is to accept the dispute. Spending hours on a claim you cannot win costs more than it saves.",
          "**Contact the customer** if it looks like a misunderstanding. If they agree it was a mistake, they can withdraw the dispute with their bank, but Stripe warns not to assume it is closed; still send your evidence by the deadline.",
          "**Gather evidence, write a short summary, and submit once,** before the deadline. Card issuers do not follow links, so attach screenshots or PDFs of tracking pages instead of URLs.",
        ],
      },
      {
        type: "h3",
        text: "Evidence to collect by dispute reason",
      },
      {
        type: "table",
        head: ["Reason", "Evidence that helps (physical products)"],
        rows: [
          ["Fraud or unrecognized", "Shipping address matching an AVS-verified billing address; tracking and delivery confirmation; signature; emails or chats with the customer about the order; earlier undisputed orders from the same card; proof of 3D Secure authentication if used"],
          ["Product not received", "Carrier name, tracking number, ship date and delivery confirmation; signature if collected; any messages where the customer mentioned the order; proof the promised delivery date has not passed yet"],
          ["Not as described or defective", "The product listing as it looked at the time of purchase; photos of the item before shipping; your return policy as shown at checkout; messages offering a return or replacement"],
          ["Credit not processed", "Your refund policy, and proof of any refund already issued or why one was not owed (for example, the item was never returned)"],
        ],
      },
      {
        type: "p",
        text: "This list follows Stripe's [evidence suggestions per category](https://docs.stripe.com/disputes/categories), which go into more detail for digital products and services (download logs, IP address, account activity). Whatever your processor, the principle is the same: answer the claim directly, with dated documents.",
      },
      {
        type: "h3",
        text: "A summary the reviewer can read in a minute",
      },
      {
        type: "p",
        text: "Keep the written part short and factual, and point to each attachment. Something like this works:",
      },
      {
        type: "code",
        lang: "text",
        code: "Order #4821, placed Dec 2, 2026, $84.00, wool scarf.\nBilling and shipping address match; AVS and CVC checks passed (Exhibit A).\nShipped Dec 3 via USPS, tracking 9400 0000 0000 0000 0000 00,\ndelivered Dec 6 to the same address (Exhibit B, tracking screenshot).\nCustomer emailed Dec 7 to thank us for fast delivery (Exhibit C).\nThe customer did not contact us before filing this dispute.\nOur refund policy, shown in full at checkout, offers returns until Jan 31 (Exhibit D).",
      },
      {
        type: "p",
        text: "That example is invented for illustration; use your own order details. No emotion, no accusations, just facts that match the reason code.",
      },
      { type: "h2", id: "keep-records", text: "Keep the records you will need later" },
      {
        type: "p",
        text: "Disputes can arrive months after the sale, so the evidence has to still exist. A few habits make that easy:",
      },
      {
        type: "ul",
        items: [
          "Keep orders, customer emails and chat transcripts for at least as long as customers can dispute: usually 120 days for cards per Stripe, and 180 days for PayPal.",
          "Screenshot your product page and checkout policy text whenever you change them, so you can show what the customer saw on the day they bought.",
          "Photograph valuable orders before they ship.",
          "Back up your store. If a plugin update or a bad edit wipes order notes in March, you still need December's records.",
        ],
      },
      {
        type: "p",
        text: "If your store runs on WooCommerce with Serverlys [ecommerce hosting](/ecommerce-hosting), daily backups and free SSL are included, so a copy of your order data is kept and checkout runs over HTTPS (our [SSL explainer](/blog/ssl-certificate-explained) covers why that matters for trust). Every hosting plan also includes ConvoAI Essentials, an AI assistant in the chat window on your site. Add answers about shipping times, your refund policy and how to start a return, and customers get a reply at any hour instead of reaching for their banking app. Our guide to [adding a chatbot to your website](/blog/add-a-chatbot-to-your-website) explains how to set one up.",
      },
      { type: "h2", id: "chargebacks-faq", text: "Chargebacks: common questions" },
      { type: "h3", text: "Can I refund a customer after they file a chargeback?" },
      {
        type: "p",
        text: "On Stripe, no: while a dispute is open you cannot issue a separate refund for that payment. You either accept the dispute or respond with evidence. That is why refunding early, when a refund is fair, is the better move.",
      },
      { type: "h3", text: "Do I get the dispute fee back if I win?" },
      {
        type: "p",
        text: "It depends on your provider. Stripe says its dispute received fee is generally nonrefundable outside Mexico even when you win, while a separate countered fee, where charged, is returned if you win. Check your own processor's terms.",
      },
      { type: "h3", text: "Is it worth fighting a small chargeback?" },
      {
        type: "p",
        text: "If you have clear evidence (tracking, delivery, matching addresses, customer messages), usually yes, because winning returns the money and responding is quick once your records are in order. If the payment really was fraud, accepting it is often the sensible choice.",
      },
      { type: "h3", text: "What should I do this week?" },
      {
        type: "p",
        text: "Check your statement descriptor, make sure your shipping emails include tracking, turn on AVS and CVC checks, put your refund policy on the checkout page, and set a reminder to read every dispute or inquiry email the day it arrives. Setting up a new store? Our [online store setup guide](/blog/online-store-setup-guide) and [pre-launch checklist](/blog/online-store-pre-launch-checklist) build these in from day one, and our team is reachable by email and chat through [support](/support) if you need help with your site.",
      },
    ],
  },
];
