/**
 * One article published 2026-11-14, timed for the Black Friday buying window.
 *
 *   · black-friday-web-hosting-deals-checklist
 *                         "black friday web hosting deals", "black friday
 *                         hosting", "is black friday hosting worth it",
 *                         "hosting renewal price black friday" — supports
 *                         /pricing and the hosting product pages. Written to
 *                         stay useful every November: the Serverlys sale is
 *                         one dated callout plus one worked example, both
 *                         with the end date spelled out.
 *
 * Same editorial rules as original.ts: no invented statistics, customer
 * counts, case studies or quotes. Every Serverlys figure comes from
 * data/pricing.ts (BLACK_FRIDAY, TERM_PRICES; Starter 36 mo $178.20 → $112.27
 * was verified on the live cart) and the refund / migration facts from
 * data/faqs.ts and data/company.ts.
 *
 * 2026-11-23 refresh (GSC: "black friday hosting deals" pos ~24-28): dates table,
 * quick-answer callout, all-plan BF table (bfPrice() on TERM_PRICES annually /
 * triennially, identical across cloud/wordpress/ecommerce groups), Cyber Monday +
 * end-date FAQs. ⚠ After 2026-12-07 the Serverlys section is stale: rewrite it.
 */
import type { Article } from "./types";

export const batch20261114: readonly Article[] = [
  {
    slug: "black-friday-web-hosting-deals-checklist",
    title: "Black Friday web hosting deals 2026: 9 things to check before you buy",
    seoTitle: "Black Friday Hosting Deals 2026: 9 Checks Before You Buy",
    description:
      "Black Friday 2026 is November 27 and Cyber Monday is November 30. Nine checks that separate a real web hosting deal from a renewal trap, plus every Serverlys Black Friday price.",
    category: "Hosting",
    published: "2026-11-14",
    updated: "2026-12-04",
    body: [
      {
        type: "p",
        text: "Black Friday is the one week a year when almost every web host cuts its prices at the same time. For a small business that needs a website, or one that is unhappy with its current host, that makes it a genuinely good moment to buy. It is also the week when the biggest number on the page tells you the least about what you will actually pay.",
      },
      {
        type: "p",
        text: "A hosting deal is only a deal if it still makes sense on the second invoice. This checklist covers the nine things worth checking before you pay, a worked example of how to compare two offers, and when it is smarter to wait.",
      },
      {
        type: "callout",
        title: "The quick answer",
        text: "**Black Friday 2026 is Friday, November 27, and Cyber Monday is November 30.** Before you buy any hosting deal, find three numbers: the price you pay at checkout, the renewal price, and the length of the refund window. A deal with a low renewal price and a 30-day money-back guarantee is low risk. A deal that hides its renewal price is not a deal. [Serverlys hosting is 37% off the first payment until December 7](#serverlys-black-friday).",
      },
      { type: "h2", id: "is-black-friday-the-best-time-to-buy-web-hosting", text: "Is Black Friday the best time to buy web hosting?" },
      {
        type: "p",
        text: "Usually, yes: most hosts run their deepest discount of the year between late November and Cyber Monday, so the first payment is rarely lower at any other time. But the discount normally covers only the first term, so the best time to buy is when the renewal price is also fair, and a Black Friday deal with a high renewal can cost more over three years than a smaller discount from an honest host.",
      },
      {
        type: "p",
        text: "If you already need a host, or your current one has become slow or expensive, Black Friday is a good week to switch. If you are happy where you are, or you will not build the site for months, there is no reason to rush: see [when it is better not to buy](#when-to-wait).",
      },
      { type: "h2", id: "dates", text: "Black Friday and Cyber Monday 2026: the dates" },
      {
        type: "table",
        head: ["", "Date"],
        rows: [
          ["Black Friday", "Friday, November 27, 2026"],
          ["Cyber Monday", "Monday, November 30, 2026"],
          ["Serverlys Black Friday ends", "Monday, December 7, 2026"],
        ],
      },
      {
        type: "p",
        text: "Many hosts start their sale before Black Friday and keep it running through Cyber Monday or later, so the deal you see on a Tuesday in mid-November is often the same one you will see on the day. There is rarely a reason to wait for Cyber Monday if the offer already passes the checklist below. Check each host's own end date rather than assuming the sale stops on Monday night.",
      },
      { type: "h2", id: "checklist", text: "The 9-point Black Friday hosting checklist" },
      { type: "h3", text: "1. Find the renewal price before anything else" },
      {
        type: "p",
        text: "Most hosting discounts apply to the first term only. After that the plan renews at a different, often much higher, rate. Some hosts print it in small grey text under the offer, others only show it in the terms of service. If you cannot find the renewal price in under a minute, treat that as an answer in itself. Our guide to [reading hosting renewal pricing](/blog/how-to-read-hosting-renewal-pricing) shows exactly where to look.",
      },
      { type: "h3", text: "2. Check how long you are committing for" },
      {
        type: "p",
        text: "The lowest advertised monthly price is usually the 36- or 48-month price, paid up front. That can be good value if you are certain about the host, but it is a long time to be locked in with one you have never used. Compare the price for the term you would actually choose, not the term the banner is built around.",
      },
      { type: "h3", text: "3. Add up what you pay on day one" },
      {
        type: "p",
        text: "A \"per month\" price on a multi-year plan is billed as one lump sum at checkout. Add any setup fee, paid add-ons that are pre-ticked in the cart, and tax. The checkout total is the real number to compare, not the monthly figure on the sales page.",
      },
      { type: "h3", text: "4. See exactly what the discount covers" },
      {
        type: "p",
        text: "Read whether the percentage applies to the plan only, or to setup fees and add-ons too, and whether it covers every billing term or only the longest one. A \"70% off\" headline that applies to one plan on one term is a very different offer from a smaller discount that applies to everything.",
      },
      { type: "h3", text: "5. Look at the free extras, and what they cost later" },
      {
        type: "p",
        text: "SSL certificates, daily backups, website migration and a domain name are common sweeteners. Check which ones are free for as long as you host there and which are free for the first year only. A domain that renews at full price, or backups that become a paid add-on after twelve months, change the maths of the deal.",
      },
      { type: "h3", text: "6. Make sure the plan fits your site" },
      {
        type: "p",
        text: "A cheap plan that cannot handle your traffic or your number of websites is not cheap once you have to upgrade mid-term. Check the limits that matter: number of websites, storage, and how many monthly visits the plan is sized for. If you are unsure, our guide on [how much hosting you need](/blog/how-much-hosting-do-you-need) walks through it, and [shared, cloud, VPS or dedicated](/blog/shared-cloud-vps-or-dedicated) explains the difference between plan types.",
      },
      { type: "h3", text: "7. Confirm the money-back guarantee" },
      {
        type: "p",
        text: "A refund window lets you test the host with a real website before you are committed. Look for how many days it lasts, whether it covers the whole first payment or only part of it, and what is excluded. Domain registrations are almost never refundable anywhere, because the registry fee is paid the moment the name is registered.",
      },
      { type: "h3", text: "8. Ask who moves your existing website" },
      {
        type: "p",
        text: "If you already have a site, switching hosts is part of the purchase. Some hosts migrate it for you at no cost; others charge per site or leave it to you. Before you buy, read [how to move a website without downtime](/blog/move-a-website-without-downtime) so you know what a good migration looks like, and keep your old hosting active until the new site is confirmed working.",
      },
      { type: "h3", text: "9. Check the host, not just the deal" },
      {
        type: "p",
        text: "Uptime, support response times, server speed and how easy it is to cancel matter more over three years than a few dollars at checkout. Read recent independent reviews, test the support chat with a real question before you buy, and look out for the warning signs in our list of [hosting red flags](/blog/hosting-red-flags).",
      },
      { type: "h2", id: "worked-example", text: "Worked example: comparing two offers properly" },
      {
        type: "p",
        text: "Imagine two hosts advertising the same headline price for a three-year plan. On the sales page they look identical. Over six years they are not:",
      },
      {
        type: "table",
        head: ["", "Host A", "Host B"],
        rows: [
          ["Advertised price", "$3.00/mo for 36 months", "$3.00/mo for 36 months"],
          ["Paid at checkout (years 1–3)", "$108", "$108"],
          ["Renewal price", "$3.00/mo (same as the term price)", "$10.99/mo"],
          ["Paid at renewal (years 4–6)", "$108", "$395.64"],
          ["Total over 6 years", "$216", "$503.64"],
        ],
      },
      {
        type: "p",
        text: "The figures are illustrative, but the pattern is real and common. Host B's \"deal\" costs more than twice as much over six years, and none of that difference is visible on the day you buy. Do this sum for any offer you are considering: first payment, plus renewal price times the number of renewals you expect.",
      },
      { type: "h2", id: "serverlys-black-friday", text: "Serverlys Black Friday 2026: the numbers, checked against this list" },
      {
        type: "callout",
        title: "37% off your first payment, until December 7, 2026",
        text: "The discount applies automatically at checkout on every Serverlys hosting plan, business email plan and ConvoAI Pro, on every billing term, including the setup fee. It covers the first payment; renewals are at the normal price for the term you chose. The offer ends on December 7, 2026.",
      },
      {
        type: "p",
        text: "Here is how the Starter plan works out on two terms, using the same method as above:",
      },
      {
        type: "table",
        head: ["Starter plan", "12 months", "36 months"],
        rows: [
          ["Normal price for the term", "$83.40", "$178.20"],
          ["Black Friday first payment", "$52.54", "$112.27"],
          ["Renews at", "$83.40 a year", "$178.20 every 3 years"],
        ],
      },
      {
        type: "p",
        text: "And every plan, on the two most popular terms. The prices are the same for cloud, WordPress and ecommerce hosting:",
      },
      {
        type: "table",
        head: ["Plan", "12 months: Black Friday price (renews at)", "36 months: Black Friday price (renews at)"],
        rows: [
          ["Starter", "$52.54 ($83.40 a year)", "$112.27 ($178.20 every 3 years)"],
          ["Plus", "$82.78 ($131.40 a year)", "$202.99 ($322.20 every 3 years)"],
          ["Turbo", "$128.14 ($203.40 a year)", "$339.07 ($538.20 every 3 years)"],
          ["Business", "$173.50 ($275.40 a year)", "$475.15 ($754.20 every 3 years)"],
        ],
      },
      {
        type: "p",
        text: "Going through the checklist: the renewal price is shown on the [pricing page](/pricing) beside the plan price; you can choose a 1, 12, 24 or 36-month term; free SSL, daily backups and free migration are part of the plan, not a first-year extra; and every hosting plan has a 30-day money-back guarantee, set out in the [refund policy](/refund-policy). Compare plans for [cloud hosting](/cloud-hosting), [WordPress hosting](/wordpress-hosting) or [ecommerce hosting](/ecommerce-hosting), or ask us to [move your existing site](/migrations).",
      },
      { type: "h2", id: "when-to-wait", text: "When it is better not to buy on Black Friday" },
      {
        type: "ul",
        items: [
          "**You are happy with your current host** and your renewal is fairly priced. Switching for a small saving rarely pays for the effort.",
          "**You are months away from building a site.** A long prepaid term starts the day you buy, whether the site is live or not.",
          "**The deal only exists on the longest term** and you have never used the host before. A shorter term at a slightly higher price is cheaper insurance.",
          "**You cannot find the renewal price.** A host that hides it now will not be more transparent at renewal time.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Should I choose the longest term to get the biggest discount?" },
      {
        type: "p",
        text: "Only if you already trust the host, or the refund window is long enough to test it properly. A longer term gives the lowest monthly figure but locks in more money up front. If the renewal price is the same as the term price, the risk is lower because the deal does not end with a price jump.",
      },
      { type: "h3", text: "Can I use a Black Friday deal to switch from my current host?" },
      {
        type: "p",
        text: "Yes, and it is one of the best reasons to buy in November. Check whether migration is included, do not cancel the old host until the new site is live and tested, and remember that moving your domain registration is a separate step from moving the website. Our [domain transfer guide](/blog/domain-transfer-guide) covers that part.",
      },
      { type: "h3", text: "What happens when the Black Friday price ends?" },
      {
        type: "p",
        text: "Your plan renews at the host's renewal price for your billing term. That is why the renewal price, not the sale price, is the most important number to check before you buy. For a broader view of what hosting should cost, see [web hosting cost in 2026](/blog/web-hosting-cost-2026), and compare real renewal rates on our [web hosting renewal prices](/web-hosting-renewal-prices) page.",
      },
      { type: "h3", text: "Are Cyber Monday hosting deals better than Black Friday?" },
      {
        type: "p",
        text: "Usually they are the same deal. Most hosts run one sale across the whole weekend rather than a second, deeper discount on Monday. A few add a short extra offer, but waiting risks missing a sale that ends early. If an offer passes the nine checks above, there is little to gain by holding out.",
      },
      { type: "h3", text: "When does the Serverlys Black Friday sale end?" },
      {
        type: "p",
        text: "On December 7, 2026. Until then the 37% discount applies automatically at checkout on the first payment of every hosting plan, business email plan and ConvoAI Pro, on every billing term. See the current prices on the [pricing page](/pricing).",
      },
    ],
  },
];
