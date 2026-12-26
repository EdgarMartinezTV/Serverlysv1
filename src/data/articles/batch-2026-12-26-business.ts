/**
 * One article published 2026-12-26 (Business).
 *
 *   · llc-vs-sole-proprietorship
 *                         "LLC vs sole proprietorship", "sole proprietor vs
 *                         LLC taxes", "do I need an LLC", "switch from sole
 *                         proprietorship to LLC" (estimated targets, volumes
 *                         not verified). US only. Answered in the first two
 *                         paragraphs.
 *
 * Linked, not repeated:
 *   - how-to-write-a-business-plan, start-a-business-with-500-dollars (budget;
 *     it already quotes the Florida and Texas LLC fees, repeated here only as
 *     table rows), how-to-price-your-services, how-to-choose-a-domain-name,
 *     keep-control-of-your-domain, setup-business-email,
 *     sales-tax-for-online-stores (same day).
 *
 * External facts (all checked 2026-12-26):
 *   - Structures, liability, DBA: sba.gov/counseling/launch-your-business/
 *     (the old /business-guide/ URLs redirect there).
 *   - Default classification; single-member LLC on Schedule C and subject to
 *     self-employment tax "in the same manner as a sole proprietorship"; EIN
 *     only needed with employees or excise tax: irs.gov single-member LLC page.
 *   - SE tax 15.3% (12.4% + 2.9%), 2026 Social Security limit $184,500, $400
 *     filing floor, half deductible: irs.gov self-employment tax page.
 *   - 2027 limit $192,300: Federal Register doc. 2026-21796 (SSA notice).
 *   - Estimated payments if you expect to owe $1,000 or more: irs.gov.
 *   - S corp: Form 2553, 2 months and 15 days (i2553 instructions);
 *     reasonable compensation (irs.gov S corporation compensation page).
 *   - EIN free; online tool down Dec 29, 2026 to Jan 4, 2027; form the LLC with
 *     the state first: irs.gov EIN page. New-EIN rules: irs.gov
 *     when-to-get-a-new-ein.
 *   - BOI: FinCEN final rule issued 2026-08-11, effective 2026-08-14, exempts
 *     U.S. companies: fincen.gov/boi, Federal Register 2026-16576.
 *   - LLC member shield wording: Florida Statutes 605.0304.
 *   - Fees: Florida dos.fl.gov LLC fees ($125; $138.75 annual report);
 *     Texas sos.texas.gov fee schedule ($300); California Form LLC-1 ($70) and
 *     ftb.ca.gov ($800 annual tax); New York dos.ny.gov ($200, publication,
 *     $50 certificate); Colorado coloradosos.gov ($50; $25 periodic report);
 *     Delaware corp.delaware.gov ($400 annual tax). Florida fictitious name $50.
 *   - Massachusetts left out on purpose: a pending bill could change its fees.
 *
 * Fictional: business names in examples. No Serverlys prices quoted.
 */
import type { Article } from "./types";

export const batch20261226Business: readonly Article[] = [
  {
    slug: "llc-vs-sole-proprietorship",
    title: "LLC vs sole proprietorship: which is right for your small business?",
    seoTitle: "LLC vs sole proprietorship: liability, taxes and costs",
    description:
      "LLC vs sole proprietorship compared: personal liability, self-employment tax, state fees, DBA names, EINs and banking, plus how to switch to an LLC later.",
    category: "Business",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "The main difference is liability. A **sole proprietorship** is you doing business as yourself, so business debts and lawsuits can reach your personal savings, car and home. An **LLC** (limited liability company) is a separate legal entity you create with your state, and in most cases only the company's assets are at risk.",
      },
      {
        type: "p",
        text: "What usually does not change is your federal tax bill. A one-owner LLC is taxed like a sole proprietorship unless you choose otherwise. So the real question is whether the protection is worth the state fees and extra paperwork. For low-risk work you are still testing, often not yet. Once you sign contracts, enter customers' homes, hire people or have assets to protect, often yes.",
      },
      {
        type: "callout",
        title: "General information, not legal or tax advice",
        text: "This guide covers US businesses and reflects official sources as of December 2026. Fees and rules vary by state and can change. Talk to an attorney or accountant about your own situation before you decide.",
      },
      { type: "h2", id: "comparison-table", text: "LLC vs sole proprietorship at a glance" },
      {
        type: "table",
        head: ["", "Sole proprietorship", "LLC"],
        rows: [
          ["How it starts", "Automatically, when you start doing business", "You file formation documents with a state"],
          ["Owners", "One", "One or more, called members"],
          ["Personal liability", "Unlimited", "Usually limited to the business"],
          ["Default federal tax", "Schedule C on your personal return", "One owner: same as sole proprietor. Two or more: partnership"],
          ["Self-employment tax", "Yes", "Yes, by default"],
          ["S corporation election", "Not available", "Available if you qualify"],
          ["State cost", "Often nothing, or a small DBA fee", "Filing fee, and often a yearly fee or tax"],
          ["Ongoing paperwork", "Licenses and tax returns", "Those, plus annual reports in many states"],
          ["Business name", "Your legal name, or a DBA", "The registered LLC name, or a DBA"],
        ],
      },
      { type: "h2", id: "liability", text: "Liability: what an LLC does and doesn't protect" },
      {
        type: "p",
        text: "The [SBA](https://www.sba.gov/counseling/launch-your-business/#business-structure) says a sole proprietorship doesn't produce a separate business entity, so you can be held personally liable for the debts and obligations of the business. It says LLCs protect you from personal liability \"in most instances.\" Those three words matter.",
      },
      {
        type: "p",
        text: "State law sets the exact shield. [Florida's statute](https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0605/Sections/0605.0304.html), as one example, says a member is not personally liable for the company's debts \"solely by reason of being or acting as a member.\" You can still be liable for other reasons. Common gaps:",
      },
      {
        type: "ul",
        items: [
          "**Your own actions.** If you personally cause an injury or make a professional error, an LLC generally doesn't erase your responsibility.",
          "**Personal guarantees.** Banks and landlords often ask owners of new companies to sign one. If you do, you owe that debt personally.",
          "**Mixed money.** Paying personal bills from the business account gives a creditor an argument that the company isn't really separate.",
          "**Signing as yourself.** Sign contracts as \"Your Name, Member, Company LLC,\" not just your name.",
        ],
      },
      {
        type: "quote",
        text: "An LLC is not insurance. It limits who can be asked to pay; insurance helps pay. Many small businesses need both.",
      },
      { type: "h2", id: "taxes", text: "Taxes: why the default is nearly the same" },
      {
        type: "p",
        text: "Both structures are **pass-through** by default. The business itself doesn't pay federal income tax. The profit goes on your personal return.",
      },
      {
        type: "ul",
        items: [
          "**Sole proprietor:** you report income and expenses on Schedule C with your Form 1040.",
          "**One-owner LLC:** the IRS treats it as a \"disregarded entity,\" so an individual owner generally uses the same Schedule C.",
          "**LLC with two or more owners:** taxed as a partnership by default. It files its own information return, and each owner pays tax on their share.",
        ],
      },
      { type: "h3", text: "Self-employment tax" },
      {
        type: "p",
        text: "On top of income tax, you pay self-employment tax for Social Security and Medicare. The [IRS rate is 15.3%](https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes): 12.4% for Social Security and 2.9% for Medicare. It applies once your net earnings from self-employment reach $400. The Social Security part stops at $184,500 of combined earnings for 2026, and at [$192,300 for 2027](https://public-inspection.federalregister.gov/2026-21796.pdf). High earners pay an extra 0.9% Medicare tax, and part of the tax is deductible on your income tax return.",
      },
      {
        type: "p",
        text: "Forming an LLC doesn't lower this. The IRS says a single-member LLC owner is subject to it [\"in the same manner as a sole proprietorship.\"](https://www.irs.gov/businesses/small-businesses-self-employed/single-member-limited-liability-companies) Either way, you generally need to make [quarterly estimated payments](https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes) if you expect to owe $1,000 or more. Build that into [your prices](/blog/how-to-price-your-services).",
      },
      { type: "h3", text: "The S corporation election, in brief" },
      {
        type: "p",
        text: "An LLC can ask to be taxed as an S corporation by filing Form 2553. You become an employee of your company and take a salary, which is subject to payroll taxes. Profit left over can be paid as distributions, which aren't subject to self-employment tax. That is where the possible savings come from.",
      },
      {
        type: "p",
        text: "The catch is that the IRS requires [reasonable compensation](https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues) for your work before distributions, so you can't pay yourself a token wage. You also take on payroll and a separate business return. It tends to make sense only when profit is steadily above a fair salary for your job. To cover a full tax year, the form is generally due within [2 months and 15 days](https://www.irs.gov/instructions/i2553) of the start of that year. Ask an accountant to run the numbers first.",
      },
      { type: "h2", id: "cost-and-paperwork", text: "Cost and paperwork by state" },
      {
        type: "p",
        text: "A sole proprietorship can cost nothing to start. If you operate under your own legal name, you may not need to register the business at all, though local licenses and permits still apply. An LLC has a filing fee and, in many states, a yearly cost. Examples from state websites, as of December 2026:",
      },
      {
        type: "table",
        head: ["State", "To form an LLC", "Ongoing or extra"],
        rows: [
          ["[Colorado](https://www.coloradosos.gov/pubs/info_center/fees/business.html)", "$50", "$25 periodic report each year"],
          ["[Florida](https://dos.fl.gov/sunbiz/forms/fees/llc-fees/)", "$125", "$138.75 annual report; $538.75 if received after May 1"],
          ["[Texas](https://www.sos.texas.gov/business/fee-schedule)", "$300", "Annual [franchise tax](https://comptroller.texas.gov/taxes/franchise/) filing; no tax due below a revenue threshold"],
          ["[New York](https://dos.ny.gov/forming-limited-liability-company-new-york)", "$200", "Must publish a notice in two newspapers (they set the price), then file a $50 certificate"],
          ["[California](https://bpd.cdn.sos.ca.gov/llc/forms/llc-1.pdf)", "$70", "[$800 annual tax](https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html), plus a fee on higher income"],
        ],
      },
      {
        type: "p",
        text: "Look at the yearly column, not just the first one. California's filing fee is among the lowest here, but the $800 is due every year, even if the business makes nothing.",
      },
      {
        type: "callout",
        title: "Should you form your LLC in Delaware or another state?",
        text: "For a small business working in one state, usually not. You will probably still have to register in the state where you do business, so you pay twice. Delaware also charges LLCs a $400 annual tax. Your home state is normally the simple choice.",
      },
      {
        type: "p",
        text: "An LLC should also have an **operating agreement**, a short document that says who owns what and how decisions are made. Some states require one. With two or more owners, write it before any money arrives.",
      },
      { type: "h3", text: "Do you still need to file a BOI report?" },
      {
        type: "p",
        text: "No, not if your company was created in the United States. You may have read that new LLCs must send beneficial ownership information (BOI) to FinCEN, part of the US Treasury. A [final rule effective August 14, 2026](https://www.federalregister.gov/documents/2026/08/14/2026-16576/beneficial-ownership-information-reporting-requirement-revision) made the exemption for US companies permanent, and [FinCEN's own page](https://www.fincen.gov/boi) says they are no longer required to file. Some companies formed abroad and registered to do business here still must. Be wary of letters or emails asking a US company to pay for a federal BOI filing. A state can set its own rules, so check yours.",
      },
      { type: "h2", id: "dba-ein-and-banking", text: "Names, EINs and bank accounts" },
      { type: "h3", text: "DBA names" },
      {
        type: "p",
        text: "A DBA (\"doing business as\") lets you trade under a name that isn't your legal one. If Maria Lopez runs Bright Fern Cleaning as a sole proprietor, she would usually register that name with her state, county or city. In Florida it is called a [fictitious name](https://dos.fl.gov/sunbiz/start-business/efile/fl-fictitious-name-registration/) and costs $50. An LLC can have one too.",
      },
      {
        type: "p",
        text: "A DBA is only a name. The SBA notes that registering one doesn't provide legal protection by itself. It isn't an LLC, and it isn't a trademark.",
      },
      { type: "h3", text: "EIN" },
      {
        type: "p",
        text: "An Employer Identification Number is a federal tax ID for a business. You need one to hire employees or run a partnership, which includes a multi-owner LLC. A one-owner LLC with no employees and no excise tax doesn't need one for federal tax, but a bank or state may ask for it. It is [free from the IRS](https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number), so never pay a website for one. Form the LLC with the state first, then apply. The online tool sometimes closes for maintenance, so check that page for its current hours; you can also apply by phone, fax or mail.",
      },
      { type: "h3", text: "Business banking" },
      {
        type: "p",
        text: "Open a separate account either way. For a sole proprietor it makes tax time easier. For an LLC it also supports the separation that protects you. Call the bank first to ask which documents it needs.",
      },
      { type: "h2", id: "when-each-makes-sense", text: "When each one makes sense" },
      {
        type: "table",
        head: ["A sole proprietorship may fit if", "An LLC may fit if"],
        rows: [
          ["You are testing an idea or earning side income", "The business is your main income"],
          ["The work is low-risk, such as writing or tutoring online", "Someone could be hurt or property damaged"],
          ["You have no employees or partners", "You have a co-owner or plan to hire"],
          ["You rarely sign contracts or take on debt", "You sign leases, contracts or supplier credit"],
          ["Your state's yearly LLC cost is high next to your profit", "You have savings or property you want to protect"],
        ],
      },
      {
        type: "p",
        text: "Two made-up examples. Dana designs logos on weekends and earns $4,000 a year in California. An $800 annual tax would take a fifth of that, so starting as a sole proprietor with a good contract is reasonable. Theo repairs roofs in Colorado with one helper. A single accident could cost far more than he owns, so the $50 filing and proper insurance make sense from the first job.",
      },
      {
        type: "p",
        text: "Two people going into business together should be especially careful. If you do nothing, you are generally treated as a partnership, and each of you can be personally liable. Choose a structure on purpose.",
      },
      { type: "h2", id: "how-to-switch-to-an-llc", text: "How to switch from sole proprietor to LLC later" },
      {
        type: "p",
        text: "Starting simple doesn't lock you in. The usual order is:",
      },
      {
        type: "ol",
        items: [
          "**Check that the name is free** in your state's business search, and that a matching domain is available.",
          "**File formation documents** (often called articles of organization) with the state and name a registered agent, who receives legal mail.",
          "**Write an operating agreement.**",
          "**Sort out the EIN.** The [IRS says](https://www.irs.gov/businesses/small-businesses-self-employed/when-to-get-a-new-ein) a one-owner LLC can keep using the owner's sole proprietor EIN if it has no employees, owes no excise tax and isn't taxed as a corporation. Hire someone and the LLC needs its own.",
          "**Open an account in the LLC's name** and stop using the old one.",
          "**Move licenses, permits, insurance and any sales tax account** to the LLC. Many don't transfer automatically.",
          "**Update contracts, invoices and payment accounts** so customers are dealing with the company.",
          "**Update your website.** Change the name in your footer, terms and privacy policy.",
        ],
      },
      {
        type: "p",
        text: "The LLC generally protects you from the date it exists. It doesn't undo debts you took on personally before then.",
      },
      { type: "h2", id: "domain-and-business-email", text: "Where your domain and business email fit" },
      {
        type: "p",
        text: "You don't need an LLC to register a domain or set up email, and the name you trade under online doesn't have to match your legal name. A few habits make a later switch painless:",
      },
      {
        type: "ul",
        items: [
          "**Search the domain before you file.** It is easier to adjust a name on a shortlist than on state records, signs and invoices. See [how to choose a domain name](/blog/how-to-choose-a-domain-name), then [search for it](/domain-name).",
          "**Leave \"LLC\" out of the domain.** `brightfern.example` still works if your structure changes.",
          "**Keep the registration in your control,** then update the registrant to the LLC once it exists. See [how to keep control of your domain](/blog/keep-control-of-your-domain).",
          "**Use an address at your domain** for the state, IRS, bank and customers, so records don't depend on a personal inbox. Our [business email setup guide](/blog/setup-business-email) has the steps.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Forming an LLC to save tax.** By default it doesn't change your federal tax.",
          "**Treating the LLC as a one-time purchase.** Miss an annual report and a state can add late fees or dissolve the company.",
          "**Forgetting sales tax.** Neither structure exempts you. If you sell products, read [sales tax for online stores](/blog/sales-tax-for-online-stores).",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is it better to be a sole proprietor or an LLC?" },
      {
        type: "p",
        text: "It depends on risk and cost. A sole proprietorship is cheaper and simpler, which suits low-risk work you are still testing. An LLC is usually better once a lawsuit or unpaid debt could threaten your personal assets, or when you have partners, employees or significant contracts.",
      },
      { type: "h3", text: "Does an LLC pay less tax than a sole proprietorship?" },
      {
        type: "p",
        text: "Not by default. The IRS taxes a one-owner LLC the same way as a sole proprietorship, including the 15.3% self-employment tax. An LLC can elect S corporation treatment, which may reduce that tax at higher profits but adds payroll, a reasonable salary requirement and another tax return.",
      },
      { type: "h3", text: "Can I start as a sole proprietor and change to an LLC later?" },
      {
        type: "p",
        text: "Yes, and it is common. You file formation documents with your state, then move your bank account, contracts, licenses and insurance to the new company. The LLC won't cover personal debts or claims from before it was formed.",
      },
      { type: "h3", text: "Do I need an EIN as a sole proprietor?" },
      {
        type: "p",
        text: "Usually not if you have no employees and no excise tax to pay; you can use your Social Security number. Many sole proprietors still get one because it is free and keeps their Social Security number off forms sent to clients.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "ol",
        items: [
          "Write down the worst realistic thing that could go wrong in your work, and what it could cost.",
          "Look up your state's LLC filing fee and yearly cost on its official website.",
          "If the risk outweighs the cost, form the LLC. If not, start as a sole proprietor and set a date to review it.",
        ],
      },
      {
        type: "p",
        text: "Then put the decision into your [business plan](/blog/how-to-write-a-business-plan), and if money is tight, see how it fits in a [$500 startup budget](/blog/start-a-business-with-500-dollars). When you have a name, check the [domain](/domain-name) and set up [business email](/business-email) so you look established from your first invoice. Questions about domains or email? Serverlys [support](/support) can help by email or chat. For legal and tax questions, speak to a licensed professional in your state.",
      },
    ],
  },
];
