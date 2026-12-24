/**
 * One article published 2026-12-14 (Business).
 *
 *   · how-to-write-a-business-plan
 *                         "how to write a business plan", "business plan
 *                         template", "simple business plan", "lean business
 *                         plan", "break-even formula" (all estimated, not
 *                         verified volumes). The question is the first H2 and
 *                         is answered in its first two sentences. Covers
 *                         traditional vs lean plans as the SBA describes
 *                         them, every traditional section with what to write
 *                         and a short example for a clearly FICTIONAL service
 *                         business (Harbor Lane Window Cleaning), startup
 *                         costs and break-even with an invented, labelled
 *                         example, a one-page lean template table, common
 *                         mistakes, when a full plan is actually needed, and
 *                         free help (SBA, SCORE, SBDCs).
 *
 * Linked, not repeated:
 *   - profitable-business-ideas (choosing the idea)
 *   - start-a-business-with-500-dollars (a real low budget and first steps)
 *   - how-to-start-a-cleaning-business (licenses, insurance, pricing for a
 *     cleaning business)
 *   - why-your-business-needs-a-website, website-cost-guide (the website line
 *     of the budget)
 *
 * External facts, checked 2026-12-14:
 *   - SBA "Write your business plan": traditional format (executive summary,
 *     company description, market analysis, organization and management,
 *     service or product line, marketing and sales, funding request,
 *     financial projections; lenders and investors often request it;
 *     projections for the next five years, first year quarterly or monthly)
 *     and lean startup format (key partnerships, key activities, key
 *     resources, value proposition, customer relationships, customer
 *     segments, channels, cost structure, revenue streams). SBA publishes
 *     fictional example plans. The appendix is described as common practice,
 *     not attributed to SBA (its page did not list one).
 *   - SBA SCORE page: volunteer expert mentors, advice at no cost.
 *   - SBA local assistance page lists SBDCs, SCORE, Women's Business Centers.
 *   - Break-even formula is the standard fixed costs / (price - variable cost).
 *
 * Serverlys facts: none quoted with prices. /business-solutions copy
 * ("everything a small business needs online from one supplier: a website,
 * hosting, SEO, email and AI, on one bill") from
 * src/app/(en)/business-solutions/page.tsx; no plan screenshot because no
 * Serverlys plan or price is discussed.
 */
import type { Article } from "./types";

export const batch20261214Business: readonly Article[] = [
  {
    slug: "how-to-write-a-business-plan",
    title: "How to write a business plan (with a simple template)",
    seoTitle: "How to Write a Business Plan (Simple Template)",
    description:
      "How to write a business plan step by step: lean vs traditional formats, what goes in each section, a break-even example and a one-page template to copy.",
    category: "Business",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "A business plan sounds like a 40-page document for bankers. For most small businesses it's something simpler and more useful: a short, honest description of who you'll serve, how you'll reach them, what it will cost and how many sales you need before you stop losing money. Writing it down is how you find the holes in an idea before they cost you anything.",
      },
      {
        type: "p",
        text: "This guide shows you both formats the U.S. Small Business Administration describes, what to write in each section with examples from a fictional business, how to work out your startup costs and break-even point, and a one-page template you can fill in this afternoon.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Start with a **one-page lean plan**: your customers, the problem you solve, how you'll reach people, your costs and how you'll make money. Add a startup cost list and a break-even calculation (fixed costs divided by what each sale contributes after its direct costs). Write a full **traditional plan** only when someone needs one, usually a lender or investor. Keep it honest, keep the numbers traceable to real quotes, and update it as you learn. Free help is available from SCORE mentors and Small Business Development Centers.",
      },
      { type: "h2", id: "how-to-write-one", text: "How do you write a business plan?" },
      {
        type: "p",
        text: "You write a business plan by answering a fixed set of questions about your business in order: what you sell, who buys it, who else sells it, how you'll reach customers, who runs it, what it costs and how it makes money. Choose the format first (a one-page lean plan or a longer traditional plan), then fill in each section with facts you can back up, finishing with your numbers.",
      },
      {
        type: "p",
        text: "If you haven't settled on an idea yet, do that first; our list of [profitable business ideas](/blog/profitable-business-ideas) compares startup costs, skills and risks. A plan is for testing an idea, not choosing one.",
      },
      { type: "h2", id: "traditional-vs-lean", text: "Traditional vs lean business plan" },
      {
        type: "p",
        text: "The SBA's guide to [writing your business plan](https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan) describes two formats. A **traditional plan** is detailed and takes longer to write, and the SBA notes lenders and investors often ask for it. A **lean startup plan** is high-level and quick, covering only the key elements; it suits you if you want to start quickly, your business is simple or you expect to change the plan often.",
      },
      {
        type: "table",
        head: ["", "Lean plan", "Traditional plan"],
        rows: [
          ["Length", "One page, often a grid or table", "Usually many pages, plus supporting documents"],
          ["Time to write", "An afternoon", "Days to weeks"],
          ["Best for", "Testing an idea, steering your first year", "Bank loans, SBA-backed loans, investors, partners"],
          ["Sections", "Nine short boxes (partners, activities, resources, value, relationships, segments, channels, costs, revenue)", "Executive summary through financial projections"],
          ["Numbers", "Main costs and revenue streams", "Detailed projections, usually several years"],
        ],
      },
      {
        type: "p",
        text: "Most owners should write the lean version first. If you later need a traditional plan, the lean one becomes its outline.",
      },
      { type: "h2", id: "sections", text: "The sections of a traditional plan, with examples" },
      {
        type: "p",
        text: "Below are the sections the SBA lists for a traditional plan. Each example comes from **Harbor Lane Window Cleaning, a fictional business** we invented for this guide; the names, places and figures are not real. Replace them with your own.",
      },
      { type: "h3", text: "1. Executive summary" },
      {
        type: "p",
        text: "What it is, who it's for, why it will work and, if you're asking for money, how much and for what. Write it last, keep it to a page. Example: \"Harbor Lane Window Cleaning will offer interior and exterior window cleaning to homeowners and small shops in two neighboring towns, with recurring quarterly visits as the core product. The owner has four years' experience with a regional cleaning company. We are requesting a $10,000 loan for equipment, a used van and three months of operating reserve.\"",
      },
      { type: "h3", text: "2. Company description" },
      {
        type: "p",
        text: "The problem you solve, who you solve it for and what makes you different. Add your legal structure and location. Example: \"Homeowners struggle to find a window cleaner who books online and arrives on time. Harbor Lane offers instant online quotes, fixed arrival windows and a recurring schedule customers set once. Sole proprietorship, home-based, serving residential and small retail clients.\"",
      },
      { type: "h3", text: "3. Market analysis" },
      {
        type: "p",
        text: "Who your customers are, how many there are in your area, who your competitors are and what they charge. Use sources you can name: local census data, competitor websites, your own phone calls for quotes. Example: \"Target customers are owners of single-family homes and shopfronts within a 15-mile radius. We found six competitors listed locally; three publish prices, none offers online booking.\" Never invent a market size; say how you estimated it.",
      },
      { type: "h3", text: "4. Organization and management" },
      {
        type: "p",
        text: "Who does what, their experience and your legal structure. A one-person business still answers this: who handles sales, the work itself, bookkeeping and insurance? Example: \"The owner does all cleaning in year one; an accountant handles year-end taxes; a second cleaner is hired once the schedule is full three weeks in a row.\"",
      },
      { type: "h3", text: "5. Service or product line" },
      {
        type: "p",
        text: "What you sell, how it's priced and how it benefits customers. Example: \"Exterior-only clean, interior and exterior clean, screen and track cleaning add-on, quarterly plan at a discount to one-off visits.\" If you're unsure how to price a service business, our [cleaning business guide](/blog/how-to-start-a-cleaning-business) walks through hourly, flat-rate and recurring pricing.",
      },
      { type: "h3", text: "6. Marketing and sales" },
      {
        type: "p",
        text: "How customers will find you and how a lead becomes a paying customer. Be specific about channels and the first steps. Example: \"Google Business Profile and a website with online quotes; door hangers in target streets after each job; a referral credit for existing customers; a follow-up email to every quote within a day.\" A website is the place most of these channels send people, which is why [your business needs a website](/blog/why-your-business-needs-a-website) even in year one.",
      },
      { type: "h3", text: "7. Funding request" },
      {
        type: "p",
        text: "Only if you're asking for money: how much, over what period, what it's for and how you'll repay it. Example: \"$10,000 over five years: $6,000 for a used van, $1,500 for equipment, $2,500 operating reserve.\"",
      },
      { type: "h3", text: "8. Financial projections" },
      {
        type: "p",
        text: "Your expected income, expenses and cash flow. The SBA suggests a five-year outlook, with monthly or quarterly detail for the first year. For a small business, the most important parts are startup costs, monthly running costs and the break-even point, covered next. Many plans also end with an **appendix** for supporting documents such as quotes, licenses, résumés and credit history.",
      },
      { type: "h2", id: "financial-projections", text: "Financial projections: startup costs and break-even" },
      {
        type: "p",
        text: "You don't need an accounting degree for this part. You need two lists and one formula.",
      },
      { type: "h3", text: "Startup costs" },
      {
        type: "p",
        text: "List everything you must pay before your first sale, using real quotes where you can. The SBA's guide to [calculating startup costs](https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs) is a good checklist. For Harbor Lane (fictional, invented figures for illustration only):",
      },
      {
        type: "table",
        head: ["Startup cost", "Example amount"],
        rows: [
          ["Used van", "$6,000"],
          ["Ladders, poles, squeegees, supplies", "$1,500"],
          ["Business registration and local licenses", "$200"],
          ["Insurance, first payment", "$400"],
          ["Domain, hosting and a simple website", "$150"],
          ["Printed door hangers and cards", "$150"],
          ["Operating reserve (cash for slow months)", "$2,500"],
          ["**Total**", "**$10,900**"],
        ],
      },
      {
        type: "p",
        text: "Your website line could be much higher if you hire a designer; our [website cost guide](/blog/website-cost-guide) explains the range. If your budget is very tight, see [how to start a business with $500](/blog/start-a-business-with-500-dollars) for which costs can wait.",
      },
      { type: "h3", text: "Break-even point" },
      {
        type: "p",
        text: "Your break-even point is the number of sales at which revenue exactly covers costs. Split costs into **fixed costs** (the same every month whatever you sell: insurance, loan payment, phone, software) and **variable costs** (spent on each sale: supplies, fuel for the job). Then:",
      },
      {
        type: "code",
        lang: "text",
        code: "Break-even sales per month = Fixed costs per month ÷ (Price per sale − Variable cost per sale)\n\nBreak-even revenue per month = Break-even sales × Price per sale",
      },
      {
        type: "p",
        text: "Harbor Lane example (invented figures): fixed costs of $1,500 a month, an average job of $180 and $30 of variable cost per job. Each job contributes $180 − $30 = $150 toward fixed costs, so the break-even point is $1,500 ÷ $150 = **10 jobs a month**, or $1,800 in revenue. Job 11 onward is profit before tax and the owner's pay. If the owner also needs $3,000 a month to live on, add it to the fixed costs: ($1,500 + $3,000) ÷ $150 = 30 jobs a month. That second number is the one that tells you whether the business can support you.",
      },
      { type: "h2", id: "one-page-template", text: "One-page lean plan template" },
      {
        type: "p",
        text: "Copy this table into a document or spreadsheet and fill in the right-hand column. The nine boxes are the lean format the SBA describes; the example column is again our fictional Harbor Lane.",
      },
      {
        type: "table",
        head: ["Box", "Question to answer", "Example (fictional)"],
        rows: [
          ["Customer segments", "Who exactly are you serving?", "Homeowners and shopfronts within 15 miles"],
          ["Value proposition", "Why would they choose you?", "Online quotes, fixed arrival windows, recurring schedule"],
          ["Channels", "How will they find and buy from you?", "Google Business Profile, website, door hangers, referrals"],
          ["Customer relationships", "How will you keep them?", "Quarterly plan, reminder emails, follow-up after each visit"],
          ["Revenue streams", "How do you get paid?", "One-off cleans, quarterly plan, add-ons"],
          ["Key activities", "What must you do well every week?", "Cleaning, quoting quickly, scheduling routes efficiently"],
          ["Key resources", "What do you need to deliver?", "Van, equipment, insurance, booking system, website"],
          ["Key partnerships", "Who helps you deliver or sell?", "Real estate agents, property managers, a supplier"],
          ["Cost structure", "What are your main costs?", "Van loan, insurance, fuel, supplies, marketing"],
        ],
      },
      {
        type: "p",
        text: "Under the table, add three lines: your total startup cost, your monthly fixed costs and your break-even number of sales. That's a complete one-page plan.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Numbers with no source.** \"The market is worth billions\" means nothing to a lender. Use figures you can trace to a quote, a published source or your own research.",
          "**Assuming you'll be busy from day one.** Model a slow first few months and keep cash in reserve.",
          "**Forgetting your own pay.** A business that only breaks even without paying you is a hobby that costs your time.",
          "**Leaving out recurring costs** such as insurance renewals, software subscriptions, domain and hosting renewals, and taxes.",
          "**\"Everyone\" as the target customer.** A specific customer makes every other section easier to write.",
          "**Writing it once and never opening it again.** Compare the plan with reality every quarter and update it.",
        ],
      },
      { type: "h2", id: "when-you-need-a-full-plan", text: "When you actually need a full plan" },
      {
        type: "p",
        text: "You need a full traditional plan when someone else will decide based on it. That usually means a bank or SBA-backed loan, an investor, a business partner putting in money, or some grant and incubator applications. Lenders will look closely at the funding request and financial projections, so those sections deserve the most care, and they may ask for personal financial statements and tax returns alongside the plan.",
      },
      {
        type: "p",
        text: "If you're funding the business yourself and starting small, a lean plan plus a startup cost list and break-even calculation is usually enough. You can always expand it later.",
      },
      { type: "h2", id: "free-help", text: "Free help writing your plan" },
      {
        type: "ul",
        items: [
          "**SCORE:** a network of volunteer business mentors that the SBA describes as offering advice [at no cost](https://www.sba.gov/local-assistance/resource-partners/score-business-mentoring), including on business planning, by email, phone or video.",
          "**Small Business Development Centers and Women's Business Centers:** find yours through the SBA's [local assistance](https://www.sba.gov/local-assistance) page. Many run business planning workshops.",
          "**SBA example plans:** the SBA's business plan guide links to fictional example plans in both formats, useful for seeing the level of detail expected.",
          "**Your bank:** if you're applying for a loan, ask what the lender wants to see before you write.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long should a business plan be?" },
      {
        type: "p",
        text: "A lean plan fits on one page. A traditional plan for a small business is usually much longer, plus supporting documents, but length isn't the goal: a lender would rather read a clear, short plan with realistic numbers than a long one padded with generic text.",
      },
      { type: "h3", text: "Do I need a business plan to start a small business?" },
      {
        type: "p",
        text: "Legally, no. Practically, a one-page plan with startup costs and a break-even number is worth an afternoon for any business, because it shows how many sales you need before you're making money. A full plan is needed mainly when you're asking a lender or investor for money.",
      },
      { type: "h3", text: "What is the difference between a lean plan and a traditional plan?" },
      {
        type: "p",
        text: "A lean plan summarizes the business in nine short boxes, such as customer segments, value proposition, channels, costs and revenue streams, and takes an afternoon. A traditional plan covers the executive summary, company description, market analysis, management, products, marketing, funding request and financial projections in detail, and is what lenders and investors usually expect.",
      },
      { type: "h3", text: "How do I calculate my break-even point?" },
      {
        type: "p",
        text: "Divide your fixed monthly costs by what each sale contributes after its direct costs: break-even sales = fixed costs ÷ (price − variable cost per sale). For example, with $1,500 of fixed costs, a $180 price and $30 of variable cost, you need $1,500 ÷ $150 = 10 sales a month to break even.",
      },
      { type: "h3", text: "Can I get free help writing a business plan?" },
      {
        type: "p",
        text: "Yes. In the U.S., SCORE offers free mentoring from volunteer business mentors, and Small Business Development Centers and Women's Business Centers offer free or low-cost advice and workshops. You can find local help through the SBA's local assistance page, and the SBA publishes example plans to model yours on.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Once your plan is written, the marketing and sales section usually starts with the same thing: a website people can find, trust and book from. If you'd rather not juggle separate suppliers, [Serverlys business solutions](/business-solutions) bring your website, hosting, SEO, email and AI together from one supplier on one bill, or our [website design](/website-design) team can build just the site your plan calls for. When you are ready to grow the channels in your plan, our [marketing plans](/marketing) include local SEO and Google Business Profile optimization.",
      },
    ],
  },
];
