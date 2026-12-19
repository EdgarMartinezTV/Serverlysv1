/**
 * One article published 2026-12-19 (Business).
 *
 *   · how-to-price-your-services
 *                         "how to price your services", "how to price services
 *                         small business", "how to calculate hourly rate
 *                         self employed", "cost-plus vs value-based pricing",
 *                         "flat rate vs hourly pricing", "how to raise your
 *                         prices" (all estimated, volumes not verified). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Covers knowing your costs
 *                         (direct + overhead), a target hourly rate from
 *                         billable vs non-billable hours, cost-plus vs
 *                         market-based vs value-based pricing (incl. markup vs
 *                         margin), hourly vs flat/project vs packages vs
 *                         retainers, checking local competitors' published
 *                         prices, testing and raising prices, presenting
 *                         prices on a website (starting-at prices, packages
 *                         table) and writing a quote. One worked example runs
 *                         through the whole article for a clearly FICTIONAL
 *                         business (Juniper Lane Bookkeeping) with invented,
 *                         labelled figures.
 *
 * Linked, not repeated:
 *   - how-to-write-a-business-plan (break-even formula, startup cost list)
 *   - start-a-business-with-500-dollars (a real low budget, first steps)
 *   - how-to-start-a-cleaning-business (hourly / per-square-foot / flat-rate
 *     pricing for cleaning specifically, timed cleans)
 *   - profitable-business-ideas (choosing the idea)
 *   - pages-every-small-business-website-needs (which pages a site needs,
 *     including whether to show prices)
 *   - why-your-business-needs-a-website (why a site at all)
 *
 * External facts, checked 2026-12-19:
 *   - IRS "Self-employment tax (Social Security and Medicare taxes)": the SE
 *     tax rate is 15.3% (12.4% Social Security, 2.9% Medicare).
 *     https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes
 *   - SBA "Calculate your startup costs": fixed costs don't change with
 *     output; break-even = fixed costs ÷ (price − variable costs); says
 *     break-even analysis helps you price smarter; market research should ask
 *     what customers pay for alternatives.
 *     https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs
 *   - Markup vs margin arithmetic is standard math, not a sourced claim.
 *
 * Serverlys facts: none quoted with prices. /website-design and
 * /business-solutions routes exist in src/app/(en)/; the business-solutions
 * wording ("website, hosting, SEO, email and AI, on one bill") is from
 * src/app/(en)/business-solutions/page.tsx. No plan screenshot because no
 * Serverlys plan or price is discussed.
 *
 * No price quoted for any real business, no competitor disparaged, no
 * invented statistics. Every dollar figure is part of the labelled fictional
 * example.
 */
import type { Article } from "./types";

export const batch20261219Business: readonly Article[] = [
  {
    slug: "how-to-price-your-services",
    title: "How to price your services (a simple method for small businesses)",
    seoTitle: "How to Price Your Services: A Simple Method",
    description:
      "How to price your services step by step: add up your costs, set a target hourly rate, choose hourly, flat or package pricing, check the market and show prices.",
    category: "Business",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "Pricing is the decision most new business owners guess at. They look at what someone else charges, take a little off to be safe and hope it works out. Sometimes it does. Often the calendar fills up with work that never quite pays for the insurance, the software, the slow weeks and the owner's own salary.",
      },
      {
        type: "p",
        text: "This guide gives you a simple method you can finish in an afternoon with a spreadsheet: work out what your business costs to run, turn that into the hourly rate you actually need, choose how to package it, check it against the market, and present it on your website and in quotes. One fictional business runs through every step so you can see the arithmetic.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Add up a year of **overhead** plus the **pay you need**, add a **profit margin**, and divide by the hours you can realistically **bill** (not the hours you work). That's your floor rate. Then decide how to sell it: hourly for unpredictable work, **flat or package prices** for work you can scope, **retainers** for ongoing work. Check local competitors' published prices last, raise prices for new customers first, and show **starting-at prices** on your website so visitors know roughly what to expect.",
      },
      { type: "h2", id: "how-to-price", text: "How do you price your services?" },
      {
        type: "p",
        text: "You price your services by working out the minimum you must charge to cover your costs, pay yourself and make a profit, then adjusting that number up or down based on what the market pays and how much the work is worth to the customer. In practice that means: total your yearly overhead and target pay, divide by your billable hours to get a floor rate, and turn that rate into hourly, flat, package or retainer prices.",
      },
      {
        type: "p",
        text: "The order matters. Starting from your own numbers protects you from underpricing; checking the market afterwards stops you from overpricing. If you're still choosing what to sell, start with our list of [profitable business ideas](/blog/profitable-business-ideas) and come back once you know your service.",
      },
      {
        type: "callout",
        title: "About the example in this guide",
        text: "**Juniper Lane Bookkeeping is a fictional business** we made up for this article: a one-person bookkeeping service for local shops and tradespeople. Every figure attached to it is invented for illustration. Your costs, hours and local prices will be different, so replace each number with your own.",
      },
      { type: "h2", id: "know-your-costs", text: "Step 1: Know your costs" },
      {
        type: "p",
        text: "Your costs come in two kinds, and you need both before you can set a price.",
      },
      {
        type: "ul",
        items: [
          "**Direct costs** (also called variable costs) are spent on a specific job: materials, supplies, fuel to get there, a subcontractor, a payment processing fee. No job, no cost.",
          "**Overhead** (fixed costs) is what you pay to stay in business whether you work or not: insurance, software, phone, website and email, accounting, equipment, marketing, training. The SBA's guide to [calculating startup costs](https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs) describes fixed costs as those that don't change with how much you sell.",
        ],
      },
      {
        type: "p",
        text: "Direct costs get added to each job's price. Overhead gets spread across every hour you bill, which is what the next step does. Go through a year of bank and card statements (or your best estimates if you're just starting) and list every overhead line. Annual and quarterly bills are the ones people forget.",
      },
      {
        type: "table",
        head: ["Juniper Lane yearly overhead (example figures)", "Per year"],
        rows: [
          ["Accounting software and cloud storage", "$1,200"],
          ["Professional liability insurance", "$900"],
          ["Laptop and equipment (spread over its useful life)", "$700"],
          ["Phone and internet (business share)", "$600"],
          ["Website, domain and business email", "$300"],
          ["Marketing: printing, directory listings, networking", "$1,500"],
          ["Training and certification", "$500"],
          ["Accountant for year-end taxes", "$800"],
          ["**Total overhead**", "**$6,500**"],
        ],
      },
      { type: "h2", id: "target-hourly-rate", text: "Step 2: Set your target hourly rate" },
      {
        type: "p",
        text: "Your target rate is the hourly price that covers your overhead, pays you and leaves a profit, based on the hours you can actually charge for. The key is the difference between **hours worked** and **billable hours**.",
      },
      {
        type: "p",
        text: "As a business owner you spend a large share of your week on work nobody pays for directly: answering emails, quoting, invoicing, chasing payments, marketing, travel between jobs, learning and admin. If you divide your costs by every hour you work, your rate will be too low. Track a few normal weeks and see how your time really splits; if you're starting out, make a cautious estimate and correct it after a month.",
      },
      {
        type: "code",
        lang: "text",
        code: "Money needed per year = Overhead + Your pay + Profit margin\nBillable hours per year = Working weeks × Hours per week × Billable share\nTarget hourly rate = Money needed per year ÷ Billable hours per year",
      },
      {
        type: "p",
        text: "**Your pay** is what you want to earn before income tax, as if the business employed you. Remember that self-employed people in the U.S. also pay self-employment tax, which the IRS lists at [15.3%](https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes) (12.4% Social Security plus 2.9% Medicare), on top of income tax. An accountant can tell you what to set aside; the point here is not to treat every dollar the business takes in as take-home pay. **Profit margin** is money the business keeps beyond your pay, for slow months, new equipment and growth.",
      },
      { type: "h3", text: "Worked example (fictional figures)" },
      {
        type: "table",
        head: ["Line", "Juniper Lane example"],
        rows: [
          ["Overhead (from Step 1)", "$6,500"],
          ["Owner's target pay before tax", "$60,000"],
          ["Subtotal", "$66,500"],
          ["Profit margin, 10% of subtotal", "$6,650"],
          ["**Money needed per year**", "**$73,150**"],
          ["Working weeks (after holidays, vacation and sick days)", "48"],
          ["Hours worked per week", "40"],
          ["Billable share of those hours", "60%"],
          ["**Billable hours per year** (48 × 40 × 0.6)", "**1,152**"],
          ["**Target hourly rate** ($73,150 ÷ 1,152)", "**about $63.50, rounded up to $65**"],
        ],
      },
      {
        type: "p",
        text: "If the owner had divided by all 1,920 hours worked, the rate would have come out near $38 an hour, and the business would have fallen well short of the owner's target pay without anyone noticing until the year was over. That gap is the most common pricing mistake in service businesses.",
      },
      {
        type: "p",
        text: "This is your **floor**, not necessarily your price. Charging less means you're paying for the privilege of working. You can also sanity-check it with a break-even calculation; our guide to [writing a business plan](/blog/how-to-write-a-business-plan) shows the formula.",
      },
      { type: "h2", id: "pricing-strategies", text: "Step 3: Cost-plus, market-based or value-based pricing" },
      {
        type: "p",
        text: "There are three common ways to arrive at a price. Most small businesses use the first as a floor, check against the second, and use the third where they can.",
      },
      {
        type: "table",
        head: ["Method", "How it works", "Good for", "Watch out for"],
        rows: [
          ["Cost-plus", "Your costs plus a set markup or margin", "Products, materials, any job with clear direct costs", "Ignores what customers would pay; can leave money on the table"],
          ["Market-based", "Priced in line with what local competitors charge", "Common services customers shop around for", "Copies other people's costs and mistakes; you may not share their overhead"],
          ["Value-based", "Priced on what the result is worth to the customer", "Work with a clear payoff: urgent fixes, revenue, saved time, avoided penalties", "Needs a confident conversation and a customer who sees the value"],
        ],
      },
      { type: "h3", text: "Cost-plus: markup vs margin" },
      {
        type: "p",
        text: "If you resell materials or parts, know the difference between **markup** (added on top of cost) and **margin** (the share of the selling price that's profit). They're not the same number. A part that costs you $40 sold with a 50% markup goes for $60, but your margin on that sale is $20 ÷ $60, about 33%. If you want a 50% margin, you need to sell it for $80.",
      },
      {
        type: "code",
        lang: "text",
        code: "Price with markup  = Cost × (1 + Markup %)\nPrice for a margin = Cost ÷ (1 − Margin %)\n\n$40 × 1.5 = $60   (50% markup, ~33% margin)\n$40 ÷ 0.5 = $80   (100% markup, 50% margin)",
      },
      { type: "h3", text: "Value-based pricing in practice" },
      {
        type: "p",
        text: "Value-based doesn't mean inventing a big number. It means noticing when the same hours are worth much more to one customer than another. For Juniper Lane, routine monthly bookkeeping is priced near the floor rate. But a shop owner who arrives with a year of unreconciled receipts two weeks before a tax deadline is buying speed, relief and a deadline met, so a rush catch-up project can fairly carry a higher price than the hours alone suggest. Explain what's included and why, and let the customer decide.",
      },
      { type: "h2", id: "pricing-models", text: "Step 4: Hourly, flat rate, packages or retainers" },
      {
        type: "p",
        text: "Once you know your rate, decide how customers will actually pay it. You can mix models; many businesses quote packages for standard work and hourly for everything outside them.",
      },
      {
        type: "table",
        head: ["Model", "Customer pays", "Use it when", "Risk"],
        rows: [
          ["Hourly", "Your rate × hours worked", "The scope is unclear or keeps changing", "Customers can't budget; you earn less as you get faster"],
          ["Flat / project", "One fixed price for a defined result", "You can scope the work and estimate it well", "You absorb overruns if the scope wasn't written down"],
          ["Packages", "A fixed price for a named bundle, often in tiers", "You sell the same few things repeatedly", "Too many tiers or vague contents confuse buyers"],
          ["Retainer", "A set monthly fee for ongoing work or availability", "Work repeats every month (bookkeeping, maintenance, marketing)", "Scope creep unless hours or tasks are capped"],
        ],
      },
      {
        type: "p",
        text: "To turn an hourly rate into a flat price, estimate the hours carefully, add a buffer for the unexpected, multiply by your rate and add any direct costs. Juniper Lane (fictional figures): monthly books for a small shop take about 4 hours, so 4 × $65 = $260; with a small buffer that becomes a **$275 a month** package. A larger client with payroll might take 7 hours, becoming a $475 package. Anything outside the package, such as cleaning up old years, is billed hourly or quoted as a project.",
      },
      {
        type: "callout",
        title: "Getting faster is a reason for flat prices",
        text: "With hourly pricing, every improvement you make (templates, better tools, experience) lowers your income for the same job. With flat and package prices, the customer pays for the result and you keep the time you save.",
      },
      { type: "h2", id: "check-competitors", text: "Step 5: Check local competitors' published prices" },
      {
        type: "p",
        text: "Now compare your numbers with the market. The SBA suggests that market research should ask what potential customers pay for the alternatives. Look up five to ten local businesses that sell something similar and note:",
      },
      {
        type: "ul",
        items: [
          "Prices they publish on their websites, Google Business Profiles and price lists, and whether those are hourly, flat, packages or \"from\" prices.",
          "What's included at each price: visits, hours, turnaround, guarantees, materials.",
          "How they present themselves: budget, standard or premium, and who they seem to serve.",
          "Which ones publish no prices at all and ask you to request a quote.",
        ],
      },
      {
        type: "p",
        text: "Use what you find to position yourself, not to copy a number. If your floor rate is far above most local prices, look for overhead to trim, a more efficient way to deliver, or a customer group willing to pay for something extra (speed, specialization, availability). If your rate is far below everyone else's, you're probably underestimating your costs or underselling your work. Our [cleaning business guide](/blog/how-to-start-a-cleaning-business) shows the same check applied to a specific trade.",
      },
      { type: "h2", id: "test-and-raise", text: "Step 6: Test and raise your prices" },
      {
        type: "p",
        text: "Your first price is a hypothesis. Watch what happens and adjust.",
      },
      {
        type: "ul",
        items: [
          "**Signs you're too cheap:** your calendar is full weeks ahead, nearly every quote is accepted without a question, and you're busy but your bank balance isn't growing.",
          "**Signs you may be too expensive, or explaining it badly:** quotes are rarely accepted, prospects go quiet after seeing the price, or people keep asking what's included.",
          "**Test with new customers first.** Quote new enquiries at the higher price for a month or two and see how many accept, before touching existing clients.",
          "**Give existing clients notice.** Tell them in writing, say when the new price starts, and give them time to plan. A short, matter-of-fact message works better than a long apology.",
          "**Review prices regularly.** Put a yearly reminder in your calendar to redo Steps 1 and 2. Your insurance, software and other costs rise over time even if your prices don't.",
        ],
      },
      { type: "h2", id: "prices-on-your-website", text: "Step 7: Show your prices on your website" },
      {
        type: "p",
        text: "Many people visit a website hoping to get at least a rough idea of cost before they get in touch. Even if every job is different, you can usually give them something: a starting price, a range or a short explanation of what affects the price. Our list of [pages every small business website needs](/blog/pages-every-small-business-website-needs) covers where a pricing page fits; here's how to fill it.",
      },
      {
        type: "ul",
        items: [
          "**Use starting-at prices** (\"from $275 a month\") when the price depends on size or complexity. The visitor gets an anchor, and you keep room to quote.",
          "**Show a packages table** with two to four tiers, a clear name for each, what's included and who it's for. Put the most popular option in the middle.",
          "**Say what changes the price**: size, number of transactions, distance, urgency, materials.",
          "**List what isn't included** so nobody is surprised later.",
          "**End with one clear next step**: request a quote, book a call or buy the package.",
        ],
      },
      {
        type: "p",
        text: "For example, Juniper Lane's pricing page (fictional figures) could look like this:",
      },
      {
        type: "table",
        head: ["Package", "Starting at", "Includes", "Best for"],
        rows: [
          ["Essentials", "from $275 / month", "Monthly reconciliation, profit and loss report, email support", "Sole traders and small shops"],
          ["Growth", "from $475 / month", "Everything in Essentials, plus payroll and sales tax filings", "Businesses with a few employees"],
          ["Catch-up project", "quoted per job", "Bringing past months or years up to date", "Anyone behind before a tax deadline"],
        ],
      },
      {
        type: "p",
        text: "If you don't have a website yet, our guide to [starting a business with $500](/blog/start-a-business-with-500-dollars) shows how to fit a simple one into a tight budget.",
      },
      { type: "h2", id: "quoting", text: "Step 8: Write clear quotes" },
      {
        type: "p",
        text: "For anything outside your published packages, send a written quote. A good quote protects both sides and makes saying yes easy. Include:",
      },
      {
        type: "ol",
        items: [
          "**What you'll do**, in plain language, as a short list of deliverables.",
          "**What's not included**, and how extra work will be priced (usually your hourly rate).",
          "**Assumptions** you based the price on: the number of items, the condition of what you're starting with, who supplies what.",
          "**The price**, as one total or a few clear options, plus any direct costs.",
          "**Timing**: when you can start and roughly when it will be done.",
          "**Payment terms**: deposit, when the balance is due and how to pay.",
          "**How long the quote is valid**, for example 30 days.",
          "**How to accept**: reply, sign or pay the deposit.",
        ],
      },
      {
        type: "p",
        text: "Send quotes quickly while the customer is still deciding, and follow up once a few days later if you haven't heard back. If you offer options, three is usually plenty: a basic version, the one you recommend, and a fuller version.",
      },
      { type: "h2", id: "common-mistakes", text: "Common pricing mistakes" },
      {
        type: "ul",
        items: [
          "**Dividing by hours worked instead of billable hours.** It makes your rate look healthy while the business quietly underpays you.",
          "**Forgetting yearly and irregular costs** such as insurance renewals, equipment replacement, software subscriptions and accounting fees.",
          "**Copying a competitor's price** without knowing their costs, their volume or what they include.",
          "**Discounting to win the first jobs** and never raising the price afterwards.",
          "**Leaving scope unwritten** on flat-price work, then absorbing every extra request.",
          "**Never reviewing prices.** Costs rise every year; prices that never change shrink in real terms.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How do I calculate my hourly rate as a self-employed person?" },
      {
        type: "p",
        text: "Add your yearly overhead, the pay you want before income tax and a profit margin, then divide by the hours you can realistically bill in a year, not the hours you work. For example (fictional figures), $73,150 needed ÷ 1,152 billable hours is about $63.50 an hour, which you might round up to $65.",
      },
      { type: "h3", text: "Should I charge hourly or a flat rate?" },
      {
        type: "p",
        text: "Charge hourly when the scope is unclear or keeps changing. Charge a flat rate or package when you can define the work and estimate it well; customers can budget, and you benefit when you get faster. Many businesses use packages for standard work and hourly for extras.",
      },
      { type: "h3", text: "What is the difference between markup and margin?" },
      {
        type: "p",
        text: "Markup is a percentage added to your cost; margin is the share of the selling price that's profit. A $40 cost with a 50% markup sells for $60, which is about a 33% margin. To get a 50% margin on a $40 cost, you sell at $80.",
      },
      { type: "h3", text: "Should I put prices on my website?" },
      {
        type: "p",
        text: "Usually yes, even if only as starting-at prices or a range. It sets expectations before people contact you. If every job is genuinely different, explain what affects the price and make requesting a quote easy.",
      },
      { type: "h3", text: "How often should I raise my prices?" },
      {
        type: "p",
        text: "Review them at least once a year by redoing your cost and hourly-rate calculation, and raise them sooner if you're consistently fully booked. Try new prices on new customers first, and give existing clients written notice before a change takes effect.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Open a spreadsheet, list a year of overhead, pick your target pay and estimate your billable hours honestly. That one number, your floor rate, will make every other pricing decision easier. Then put your packages and starting-at prices somewhere customers can see them. If you need a site to show them on, our [website design](/website-design) team can build one around your services, or [Serverlys business solutions](/business-solutions) bring your website, hosting, SEO, email and AI together on one bill.",
      },
    ],
  },
];
