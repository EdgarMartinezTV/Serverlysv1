/**
 * One Ecommerce article published 2026-12-20, timed for the start of the
 * post-holiday returns season.
 *
 *   · handle-holiday-returns-online-store
 *                         "holiday returns", "how to handle holiday returns",
 *                         "holiday return policy online store", "gift
 *                         returns small business", "return fraud small
 *                         business", "returns season ecommerce" (estimated
 *                         targets, volumes not verified). The question is the
 *                         first H2 and is answered in its first two
 *                         sentences. Opens with the December 2026 news
 *                         (record Cyber Week, NRF and Happy Returns holiday
 *                         return expectations), then: extended windows, gift
 *                         returns, exchange and store credit first, who pays
 *                         return shipping, fraud basics without treating
 *                         customers as suspects, inspection/restock/refund
 *                         timing, the returns page update, and using chat for
 *                         "where is my refund?".
 *
 * Linked, not repeated:
 *   - return-and-refund-policy-online-store (owns how to WRITE the policy,
 *     the checklist, the template and the legal-floor notes; this post only
 *     covers the seasonal changes and the operational side),
 *   - set-shipping-rates-online-store (shipping zones and rates; here only
 *     who pays the return label),
 *   - prepare-online-store-for-holiday-traffic (the pre-season side),
 *   - abandoned-cart-recovery (win back the January visitor),
 *   - add-a-chatbot-to-your-website, email-marketing-for-small-business.
 *
 * External facts (checked 2026-12-20):
 *   - Adobe, Dec 1 2026: Cyber Monday $15.6B online (up 9.5% YoY), Black
 *     Friday $13.1B (up 11.1%), Thanksgiving $7.1B, Cyber Week $48.6B (up
 *     9.9%): news.adobe.com/news/2026/12/us-cyber-monday-hits-record
 *   - NRF + ReturnPro holiday preview (page dated Dec 17 2026): retailers
 *     expect 18.6% of holiday sales returned (16.8% last year); 78% expect
 *     more return fraud; 46% extending return windows (37% in 2025); 48%
 *     hiring seasonal staff for returns: nrf.com/research/2027-state-of-retail-returns
 *   - Happy Returns "Returns Happen 2026" (report landing page, gated PDF):
 *     84% of shoppers say box-free, label-free returns with instant refunds
 *     are their favorite way to return; 46% abandon purchases over
 *     inconvenient return methods; in the last year 47% of shoppers returned
 *     items with tags removed, 32% a worn item, 25% a different item:
 *     happyreturns.com/returns-happen-2026
 *     The holiday numbers from the same report (19% of holiday sales
 *     expected back, 69% expect more fraud, 18% online vs 9% in-store return
 *     rate, 15% overall; surveyed 2,006 consumers and 375 ecommerce
 *     professionals) are taken from Logistics Management's write-up of the
 *     report (Nov 30 2026), because the PDF itself is behind a form:
 *     logisticsmgmt.com/article/happy_returns_survey_finds_that_retailers_expect_19_of_2026_holiday_sales_to_come_back_as_returns
 *     The text attributes them that way.
 *   - FTC consumer alert on holiday gift returns: policies vary by store,
 *     "pay attention to who pays for shipping", no receipt -> expect store
 *     credit: consumer.ftc.gov/consumer-alerts/2023/12/what-know-about-holiday-gift-returns
 *   - New York: stores must post their refund policy; with no posted policy,
 *     returns accepted within 30 days (the page says "a store"; not stated
 *     for online sellers, so the text only uses it as an example of state
 *     rules): dos.ny.gov/refunds-rebates-and-rainchecks
 *   - Stripe: refunds reach the customer as a credit about 5-10 business
 *     days later depending on the bank; original processing fees are not
 *     returned; refunds can carry a reference number (ARN):
 *     docs.stripe.com/refunds
 *
 * Serverlys facts and where they come from:
 *   - Every hosting plan includes ConvoAI Essentials, an AI agent in the
 *     website chat that answers from the answers you write and hands off:
 *     src/data/faqs.ts ("Is ConvoAI included with hosting?") and
 *     src/app/(en)/ai-agents/page.tsx. No order lookup or refund automation
 *     is claimed.
 *   - Ecommerce hosting = managed WooCommerce hosting with daily backups:
 *     src/app/(en)/ecommerce-hosting/page.tsx (DESCRIPTION).
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor named, no invented stats, not legal advice.
 */
import type { Article } from "./types";

export const batch20261220Ecommerce: readonly Article[] = [
  {
    slug: "handle-holiday-returns-online-store",
    title: "Holiday returns: how a small online store should get ready and handle them",
    seoTitle: "Holiday returns: how a small online store should handle them",
    description:
      "Retailers expect close to a fifth of holiday sales to come back. How a small online store can handle gift returns, exchanges, refunds and fraud without losing customers.",
    category: "Ecommerce",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "The 2026 holiday rush was the biggest yet for online stores. Adobe reported on December 1 that US shoppers spent [$15.6 billion online on Cyber Monday](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record), up 9.5% on last year, after $13.1 billion on Black Friday and $48.6 billion across the five days of Cyber Week. Every one of those orders is now a possible return.",
      },
      {
        type: "p",
        text: "Retailers know it. In a preview of its 2027 returns report published on December 17, the National Retail Federation said retailers expect an average of [18.6% of holiday sales to be returned](https://nrf.com/research/2027-state-of-retail-returns), up from 16.8% last year, and 78% expect more return fraud this season. The busiest stretch starts on December 26 and runs through January. This guide is what a small store should set up this week so that stretch costs less and keeps customers coming back.",
      },
      {
        type: "h2",
        id: "how-to-handle-holiday-returns",
        text: "How should a small online store handle holiday returns?",
      },
      {
        type: "p",
        text: "Handle holiday returns by deciding your holiday rules now, publishing them where gift buyers and gift receivers will see them, and offering an exchange or store credit before a refund. Then process each return the same way every time: confirm it is in the window, inspect it within a day or two of arrival, restock or write it off, and refund promptly with a clear message about when the money will show up.",
      },
      {
        type: "p",
        text: "Your everyday return policy is the foundation. If you do not have one yet, or yours is vague, start with our guide to [writing a return and refund policy](/blog/return-and-refund-policy-online-store), which has a fill-in template and the legal basics. This article covers what changes in December and January, and the day-to-day handling that a policy page does not spell out.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Expect more returns than usual through January. Publish a clear holiday window (and when it ends), accept gift returns without the buyer's receipt for store credit or an exchange, lead with \"swap it\" before \"refund it\", decide who pays the return label and say so, check returns quickly and calmly for the few that are not genuine, refund fast and tell people when to expect the money, and let your website chat answer \"where is my refund?\" so you are not answering it 40 times by email.",
      },
      { type: "h2", id: "what-the-numbers-say", text: "What the 2026 numbers say about returns" },
      {
        type: "p",
        text: "Two big surveys came out in the last few weeks, and they point the same way:",
      },
      {
        type: "table",
        head: ["Finding", "Figure", "Source"],
        rows: [
          ["Holiday sales retailers expect back", "18.6% (16.8% last year)", "NRF and ReturnPro, Dec 17, 2026"],
          ["Retailers expecting more return fraud", "78%", "NRF and ReturnPro"],
          ["Retailers lengthening return windows", "46% (37% in 2025)", "NRF and ReturnPro"],
          ["Holiday sales retailers expect back", "19%", "Happy Returns, as reported by Logistics Management"],
          ["Return rate, online vs in-store", "18% vs 9%", "Happy Returns, as reported by Logistics Management"],
        ],
      },
      {
        type: "p",
        text: "The second set comes from Happy Returns, a UPS company, whose [Returns Happen 2026](https://www.happyreturns.com/returns-happen-2026) report surveyed 2,006 shoppers and 375 ecommerce professionals. The report itself sits behind a download form, so those figures are taken from [Logistics Management's write-up](https://www.logisticsmgmt.com/article/happy_returns_survey_finds_that_retailers_expect_19_of_2026_holiday_sales_to_come_back_as_returns) of it. The line that matters most for a small store: online purchases come back about twice as often as purchases made in a shop. If you only sell online, your return rate will be higher than a local store's, and that is normal, not a sign that something is wrong.",
      },
      {
        type: "p",
        text: "The Happy Returns report page also makes the case for being easy to deal with. It says 46% of shoppers abandon purchases because a store did not offer a convenient way to return, and 84% name box-free, label-free returns with instant refunds as their favorite. A small store cannot copy a national drop-off network, but it can make sending something back quick, clear and predictable.",
      },
      { type: "h2", id: "extend-your-window", text: "Set a holiday return window, and say when it ends" },
      {
        type: "p",
        text: "A gift bought on November 28 may not be opened until December 25. If your normal window is 30 days from delivery, the person who receives it may be out of time before they even try it. That is why so many retailers stretch their windows at this time of year: NRF found 46% are doing it this season.",
      },
      {
        type: "p",
        text: "A simple way to do it is to pick a date range rather than a number of days: \"Orders placed between [November 1] and [December 24] can be returned until [January 31].\" A fixed end date is easier for customers to remember and easier for you to check than a rolling count from each delivery.",
      },
      {
        type: "ul",
        items: [
          "**Write the end date in full** on the returns page, in the order confirmation email and in your chat answers. \"Extended holiday returns\" without a date only creates questions.",
          "**Keep exceptions the same.** Personalised, perishable and opened hygiene items stay non-returnable, holiday or not. Say so next to the extended date.",
          "**Put it on the calendar.** On the day after the window closes, switch the returns page back to the normal rules, so nobody finds an out-of-date promise in March.",
        ],
      },
      { type: "h2", id: "gift-returns", text: "Make gift returns easy for the person who received it" },
      {
        type: "p",
        text: "Holiday returns are different because the person sending the item back is often not the person who paid. They do not have the order email, they may not know the price, and the buyer usually does not want the refund going back to their card where the receiver can see it.",
      },
      {
        type: "ul",
        items: [
          "**Offer a gift receipt or gift order number.** Most store platforms can print a packing slip without prices, or add a gift note at checkout. Put the order number and a one-line \"how to return this gift\" on it, so the receiver has what they need.",
          "**Look up by order number or the buyer's name.** Accept a gift return if the receiver can give either. Do not insist on the buyer's email address.",
          "**Default to store credit for the receiver.** A gift card or credit in the receiver's name keeps the gift a gift and keeps the money in your store. The FTC's own advice to shoppers is that a return without a receipt often means [store credit rather than cash](https://consumer.ftc.gov/consumer-alerts/2023/12/what-know-about-holiday-gift-returns), so customers already expect it.",
          "**Let the buyer choose a refund instead.** If the buyer contacts you, they keep the right to a refund to their original payment method under your normal policy.",
        ],
      },
      { type: "h2", id: "exchanges-first", text: "Offer an exchange or store credit before a refund" },
      {
        type: "p",
        text: "Most holiday returns are not complaints. The sweater is the wrong size, the receiver already owns that book, the color is not their taste. Those customers do not need their money back; they need the right thing. When your return form asks \"What would you like instead?\" before it offers a refund, a good share of returns turn into exchanges, and the sale stays a sale.",
      },
      {
        type: "ol",
        items: [
          "**Exchange for a different size or color.** The fastest option. Ship the replacement as soon as the return is on its way, or as soon as it arrives if the item is valuable.",
          "**Store credit for anything in the shop.** Some stores add a small bonus for choosing credit over a refund. If you do, keep it simple and put the rule in writing.",
          "**Refund to the original payment method.** Always available within the window. Never hide it or make it hard to find, because that is how a return turns into a [chargeback](/blog/return-and-refund-policy-online-store).",
        ],
      },
      {
        type: "p",
        text: "January is also a good time to win people back. Shoppers who exchanged or used their credit are already on your site; the visitors who started a new cart and left can still be reached with [abandoned cart recovery](/blog/abandoned-cart-recovery) emails.",
      },
      { type: "h2", id: "who-pays-return-shipping", text: "Who pays for return shipping?" },
      {
        type: "p",
        text: "This is the question customers care about most, and the FTC tells shoppers to [pay attention to who pays for shipping](https://consumer.ftc.gov/consumer-alerts/2023/12/what-know-about-holiday-gift-returns) on returns. Whatever you choose, state it plainly. Here are the common options:",
      },
      {
        type: "table",
        head: ["Option", "Good for", "Watch out for"],
        rows: [
          ["Free prepaid label for every return", "Clothing and shoes, where fit is the usual reason; stores that compete on convenience", "The label cost comes out of your margin on every return, including the ones you could have saved with an exchange"],
          ["Free label for exchanges, customer pays for refunds", "Most small stores: it nudges people toward keeping the sale", "Explain it before the purchase, not when they ask to return"],
          ["Customer pays, using any carrier", "Low-cost items where a label would cost more than the item", "Returns arrive without tracking; ask for a tracking number"],
          ["Return label deducted from the refund", "Heavy or bulky items", "Show the deduction amount up front so it is not a surprise"],
          ["Faulty, damaged or wrong item: you pay", "Every store", "Not optional in practice: the mistake was yours"],
        ],
      },
      {
        type: "p",
        text: "If you have local customers, a free drop-off or pickup option is cheaper than any label. For how to set carrier rates and zones in the first place, see [how to set shipping rates for your online store](/blog/set-shipping-rates-online-store).",
      },
      { type: "h2", id: "return-fraud-basics", text: "Return fraud: the basics, without treating customers like suspects" },
      {
        type: "p",
        text: "Retailers are worried: 78% in the NRF survey expect more return fraud this season. Happy Returns' report page lists some of the behaviour behind that worry. In the last year, 47% of the shoppers it surveyed returned items with the tags removed, 32% returned a worn item and 25% returned a different item than the one they bought. Most of that is not organised crime. It is ordinary people bending the rules.",
      },
      {
        type: "p",
        text: "The common patterns are worth knowing by name:",
      },
      {
        type: "ul",
        items: [
          "**Wardrobing.** Buying something to wear once, for a party or a photo, and returning it as unworn.",
          "**Empty box or swapped item.** The parcel arrives empty, full of something heavy, or holding a cheaper or older version of the product.",
          "**\"Never arrived\" claims.** The tracking says delivered, the customer says it did not come.",
          "**Bracketing.** Ordering three sizes to keep one. This is not fraud, but it is costly, and a clear size guide on the [product page](/blog/write-product-descriptions-that-sell) reduces it.",
        ],
      },
      {
        type: "p",
        text: "The goal is to protect yourself without making honest customers feel accused. For a small store, a few quiet habits do most of the work:",
      },
      {
        type: "ul",
        items: [
          "**Photograph valuable orders before they ship**, including the serial number if there is one. It takes seconds and settles most \"wrong item\" disputes.",
          "**Use tamper-evident or branded tags** on clothing, and say in the policy that items must come back with tags attached. Tags removed is the line most shoppers cross, so a visible rule helps.",
          "**Require signature or photo proof of delivery** above a value you choose, so \"never arrived\" claims have evidence on both sides.",
          "**Open returns on camera** for expensive items. If a box arrives empty, you have a recording instead of an argument.",
          "**Keep notes per customer.** One odd return is a mistake. The same customer with the same story five times is a pattern, and you are allowed to decline further orders.",
        ],
      },
      {
        type: "p",
        text: "What not to do: do not add interrogations, demand photos for every size exchange, or delay refunds for everyone because of a few. The Happy Returns figures above show what shoppers do when returns feel like a fight. They buy somewhere else.",
      },
      { type: "h2", id: "restock-and-refund", text: "Inspecting, restocking and refunding on time" },
      {
        type: "p",
        text: "Returns pile up in January, and a box sitting unopened in a corner is both money you cannot sell and a customer waiting for their refund. Set up a simple routine:",
      },
      {
        type: "ol",
        items: [
          "**Check in every return the day it arrives.** Match it to the order, note the date and the condition.",
          "**Sort it into one of three piles:** back to stock as new, sell as open-box or seconds, or write off (and keep the record for your accounts).",
          "**Update your stock levels immediately** so the returned item can sell again while there is still January demand.",
          "**Refund or ship the exchange the same day you approve it**, and send an email saying so.",
        ],
      },
      {
        type: "p",
        text: "Two things about refunds catch new store owners out. First, the money does not land instantly. Stripe, for example, says a customer sees a card refund as a credit [about 5 to 10 business days later](https://docs.stripe.com/refunds), depending on their bank, and that the original processing fees are not returned to you. Second, many processors give you a reference number for each refund; Stripe calls it an ARN. Pass it on when a customer says the money has not arrived, because their bank can trace it.",
      },
      {
        type: "p",
        text: "So your refund email should say three things: the amount, the date you sent it, and \"it can take 5 to 10 business days to appear, depending on your bank\" (or whatever timing your own payment provider states). That one sentence prevents most of the follow-up emails.",
      },
      { type: "h2", id: "update-returns-page", text: "Update your returns page and FAQ this week" },
      {
        type: "p",
        text: "Shoppers read the return policy before they buy, and gift receivers read it before they ask. Before December 26, spend half an hour on the page and your FAQ:",
      },
      {
        type: "ul",
        items: [
          "The holiday window, with the exact end date.",
          "How to return a gift without the buyer's details, and that gift returns get store credit or an exchange.",
          "Who pays return shipping, for exchanges, refunds and faulty items.",
          "How long refunds take once you receive the item, and how long the bank adds.",
          "What cannot be returned, and the condition items must be in (tags on, unused).",
          "How to start a return: a link to a form or a clear email address, not \"contact us\".",
        ],
      },
      {
        type: "p",
        text: "Check it against the consumer rules where you and your customers are. In the US there is no single national return law, and state rules differ: New York, for example, requires stores to [post their refund policy](https://dos.ny.gov/refunds-rebates-and-rainchecks) and, if none is posted, to accept returns within 30 days. Our [return policy guide](/blog/return-and-refund-policy-online-store) has more on this, including the EU and UK rules. This article is not legal advice; if you sell across many states or countries, a short check with a lawyer is worth it.",
      },
      { type: "h2", id: "where-is-my-refund", text: "Let chat answer \"where is my refund?\"" },
      {
        type: "p",
        text: "In January the same few questions arrive again and again: \"How do I return this gift?\", \"Do I have to pay for the label?\", \"Is the window still open?\", \"Where is my refund?\" They arrive at night and on weekends, when nobody is there.",
      },
      {
        type: "p",
        text: "A chat window on your website can answer all of them from the policy you just updated, at any hour, and pass the real problems (a damaged item, an angry customer, an order lookup) to a person. Our guide to [adding a chatbot to your website](/blog/add-a-chatbot-to-your-website) covers how to set one up so it answers from your content instead of guessing.",
      },
      {
        type: "p",
        text: "If your store runs on Serverlys, every [hosting plan](/hosting) already includes ConvoAI Essentials, an [AI agent](/ai-agents) in the chat on your website that answers from the answers you write and hands off to you when it does not know. Add your holiday window, gift-return steps, shipping rule and refund timing as answers, and it will give customers the same reply you would, on December 26 at 11pm. Store owners on our [ecommerce hosting](/ecommerce-hosting) also get daily backups, which is reassuring when you are editing policy pages and stock levels in a hurry.",
      },
      { type: "h2", id: "holiday-returns-faq", text: "Holiday returns: common questions" },
      { type: "h3", text: "Should a small store extend its return window for the holidays?" },
      {
        type: "p",
        text: "Usually yes, for orders placed in the gift-buying weeks, because a normal 30-day window can run out before the gift is even opened. Use a fixed end date, such as January 31, and keep your usual exceptions.",
      },
      { type: "h3", text: "Can I give store credit instead of a refund?" },
      {
        type: "p",
        text: "For gift returns where the receiver has no receipt, store credit is common and expected. For the buyer returning within your window, follow the refund rules in your published policy and the consumer law where you sell. Offering credit first is fine; hiding the refund option is not.",
      },
      { type: "h3", text: "How fast should I refund a return?" },
      {
        type: "p",
        text: "As soon as you have checked the item, ideally within a day or two of it arriving. Then tell the customer the bank may take several more business days; with Stripe, for example, it is about 5 to 10.",
      },
      {
        type: "p",
        text: "Still getting ready? Our checklist to [prepare your online store for holiday traffic](/blog/prepare-online-store-for-holiday-traffic) covers the pre-season side, and our team is reachable by email and chat through [support](/support) if you need help with your site.",
      },
    ],
  },
];
