/**
 * Batch 4 of the 2026-12-13 article program (Business + Marketing).
 *
 *   · profitable-business-ideas        "profitable business ideas 2027" pillar for
 *                                      the Business cluster. 30 ideas in five
 *                                      groups, each with a cost TIER (not a
 *                                      survey figure), skills, first customers
 *                                      and honest risk. No income figures.
 *   · start-a-business-with-500-dollars a sample $500 budget built from real
 *                                      Serverlys prices and two official state
 *                                      filing fees; hosting-plans screenshot.
 *   · how-to-start-a-cleaning-business  long guide; describes
 *                                      /cleaning-company-websites from its own
 *                                      copy; design-plans screenshot.
 *   · how-to-rank-on-google             SEO pillar. Links (does not repeat)
 *                                      website-not-showing-on-google (indexing
 *                                      troubleshooting) and wordpress-seo-guide;
 *                                      seo-plans screenshot.
 *
 * Sources of Serverlys facts:
 *   - Hosting: src/data/pricing.ts (Starter Cloud $7.95 monthly + $2.95 setup,
 *     12-month total $83.40, 36-month total $178.20; free .com/.net/.org/.info
 *     for the first year on 12/24/36-month terms; renews at the same price).
 *   - Email: src/app/(en)/business-email/page.tsx (Essentials $5.95/mo,
 *     2 accounts, 35 GB, $2.95 one-time setup).
 *   - .com register $17.95 / renew $20.95: src/data/tld-catalog.ts.
 *   - Design plans $1,399 / $1,899 / $2,699 / $5,295.95 one-time:
 *     src/data/design-plans.ts. ServerCare from $149.95/mo: care-plans.ts.
 *   - SEO plans $249 / $499 / $1,190 a month: src/data/seo-plans.ts.
 *   - Cleaning page features (quote estimator and booking integrations quoted
 *     separately, Jobber/Housecall Pro/BookingKoala/ZenMaid, English + Spanish,
 *     Brisa Clean Co. fictional demo): cleaning-company-websites/_content/en.ts.
 * External facts were checked on 2026-12-13 against the linked official pages
 * (Google Search Central, Google Business Profile help, SBA, IRS, BLS, EPA,
 * OSHA, Florida Sunbiz, Texas SOS). The Christmas Sale is deliberately not
 * mentioned (ends 2026-12-31).
 */
import type { Article, Block } from "./types";

/** One business idea: an h3 plus a four-line fact list. */
const idea = (name: string, cost: string, skills: string, first: string, risk: string): Block[] => [
  { type: "h3", text: name },
  {
    type: "ul",
    items: [`**Startup cost:** ${cost}`, `**Skills:** ${skills}`, `**First customers:** ${first}`, `**Honest risk:** ${risk}`],
  },
];

const HOSTING_SHOT: Block = {
  type: "image",
  src: "/blog/plans/hosting-plans.webp",
  alt: "Serverlys cloud hosting plan cards: Starter Cloud $4.95/mo, Plus Cloud $8.95/mo, Turbo Cloud $14.95/mo and Business Cloud $20.95/mo on a 36-month plan, each with a free domain for 1 year, free SSL, daily backups and a 30-day money-back guarantee",
  w: 1408,
  h: 1749,
  caption:
    "Serverlys cloud hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD; check the page for current pricing.",
  href: "/hosting",
};

const DESIGN_SHOT: Block = {
  type: "image",
  src: "/blog/plans/design-plans.webp",
  alt: "Serverlys website design plan cards: Starter, Plus, Pro and Signature, with one-time starting prices and the number of subpages included in each",
  w: 1408,
  h: 1654,
  caption:
    "Serverlys website design plans as shown on [serverlys.com/website-design](/website-design), December 2026. Prices in USD; check the page for current pricing.",
  href: "/website-design",
};

const SEO_SHOT: Block = {
  type: "image",
  src: "/blog/plans/seo-plans.webp",
  alt: "Serverlys SEO plan cards billed monthly: SEO Starter $249, SEO Growth $499 and SEO Elite $1,190, listing target keywords, Google Business Profile optimization, local SEO, backlinks, technical fixes and reporting",
  w: 1408,
  h: 1632,
  caption:
    "Serverlys SEO plans as shown on [serverlys.com/seo](/seo), December 2026. Prices in USD; check the page for current pricing.",
  href: "/seo",
};

export const batch20261213B4: readonly Article[] = [
  /* ───────────────────────── 1. profitable-business-ideas ───────────────────────── */
  {
    slug: "profitable-business-ideas",
    title: "30 Profitable Business Ideas for 2027",
    seoTitle: "30 Profitable Business Ideas for 2027: Costs and Risks",
    description:
      "30 profitable business ideas for 2027 across services, online, trades, food and AI, with rough startup costs, skills needed, first customers and real risks.",
    category: "Business",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "No business idea is profitable on its own. A business is profitable when enough customers pay more than it costs you to serve them, soon enough that you don't run out of money first. That's why the same idea makes one person a good living and costs another their savings: what matters is the cost to start, the skills you already have, how quickly you can find paying customers and what can go wrong.",
      },
      {
        type: "p",
        text: "So this list gives you those four things for every idea, not a promise of income. The 30 ideas are grouped into service businesses, online businesses, skilled trades, food businesses and businesses that grew out of AI tools. Where we talk about 2027, we say clearly what is a current fact (as of December 2026) and what is our expectation.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "The ideas with the best odds for a first business are **low-cost service businesses you can sell this month**: cleaning, pet care, bookkeeping, website or automation help for local businesses. They need little money, and customers pay you for time, so you learn fast whether there's demand. Inventory-heavy and licensed businesses (food trucks, stores, trades) can earn well but take more money, permits or years of training before the first sale. Pick an idea that fits your skills and budget, test it with three paying customers, then invest.",
      },
      { type: "h2", id: "how-to-read-this-list", text: "How to read this list" },
      {
        type: "p",
        text: "Startup costs vary too much by city, equipment and ambition for a single number to be honest, so each idea gets a cost tier. The tiers are rough planning ranges based on the equipment and fees each business typically needs, not survey data:",
      },
      {
        type: "table",
        head: ["Tier", "Rough range", "Typically covers"],
        rows: [
          ["Very low", "Under $500", "Registration, a website and email, basic supplies, using a car and computer you already own"],
          ["Low", "$500 to $2,000", "The above plus starter equipment, insurance and some printed marketing"],
          ["Moderate", "$2,000 to $10,000", "Specialist equipment, a trailer, training or licensing, rented kitchen time"],
          ["High", "Over $10,000", "A vehicle built for the business, inventory, a lease or a commercial kitchen"],
        ],
      },
      {
        type: "p",
        text: "We don't quote income figures, because what a business earns depends on your prices, your area and how many hours you sell. If you want a reference point for jobs that have an employee equivalent, the U.S. Bureau of Labor Statistics [Occupational Outlook Handbook](https://www.bls.gov/ooh/) publishes median pay and outlook by occupation. Remember that's what an employee earns, not what a business owner keeps after costs.",
      },
      { type: "h2", id: "service-business-ideas", text: "Service business ideas (1 to 8)" },
      {
        type: "p",
        text: "Service businesses are the classic low-cost start: you sell your time and skill, the tools are affordable and customers are nearby. The trade-off is that income is tied to hours until you hire.",
      },
      ...idea(
        "1. Residential cleaning",
        "Very low to low: supplies, basic equipment, insurance, and a car you already have.",
        "Thoroughness, reliability, time management and clear communication.",
        "Neighbors and friends, local community groups, a Google Business Profile, and real estate agents who need move-out cleans.",
        "Physically demanding, income stops when you stop, and many clients expect you to be insured. Our [cleaning business guide](/blog/how-to-start-a-cleaning-business) covers it step by step.",
      ),
      ...idea(
        "2. Short-term rental turnover cleaning",
        "Low: supplies, a checklist system and often laundry handling.",
        "Speed, checklists, photo reports and dependability on tight same-day windows.",
        "Hosts and property managers in your area, local host meetups and online host groups.",
        "Demand follows the season and local rules: some cities restrict short-term rentals, which can shrink the market quickly.",
      ),
      ...idea(
        "3. Pet sitting and dog walking",
        "Very low: leashes, waste bags, a background check and pet-care liability insurance.",
        "Comfort with animals, trustworthiness and a predictable schedule.",
        "Neighbors, vets and groomers who can refer you, and local social groups. Marketplace apps exist but take a commission.",
        "You're responsible for other people's animals, so insure it. Income is capped by how many walks fit in a day.",
      ),
      ...idea(
        "4. Mobile car detailing",
        "Low to moderate: pressure washer, vacuum, products, and a way to carry water and power.",
        "Attention to detail, product knowledge and working fast without damaging paint.",
        "Offices and apartment buildings (with permission from the property), friends' cars for before-and-after photos, and repeat monthly plans.",
        "Weather cancels days, and some cities restrict where wash water can drain. Check local rules before washing on the street.",
      ),
      ...idea(
        "5. Lawn care and yard maintenance",
        "Low to moderate: mower, trimmer, blower, and often a trailer.",
        "Equipment care, scheduling routes efficiently and physical stamina.",
        "One street at a time: door hangers, neighbors of your existing customers, and a Google Business Profile.",
        "Seasonal in many climates, and applying pesticides or herbicides for pay usually requires a state applicator license.",
      ),
      ...idea(
        "6. Pressure washing",
        "Low to moderate: a commercial-grade pressure washer, surface cleaner, hoses and ladders.",
        "Knowing which pressure and detergent each surface can take.",
        "Homeowners before selling, small storefronts, and property managers with driveways and walkways to maintain.",
        "Too much pressure damages siding, wood and roofs, and wash-water rules apply in some areas. Insurance matters.",
      ),
      ...idea(
        "7. Moving help and junk removal",
        "Low if you own a truck, moderate or high if you need one.",
        "Lifting safely, packing, and planning loads.",
        "Real estate agents, landlords between tenants, and estate cleanouts.",
        "Injuries, vehicle costs and disposal fees eat margins. Moving household goods across state lines brings federal registration rules.",
      ),
      ...idea(
        "8. Bookkeeping for small businesses",
        "Very low: accounting software and a computer.",
        "Accounting basics, accuracy and discretion. A bookkeeping course or certification helps you sell.",
        "Small businesses you already know, and accountants who need help with overflow work.",
        "Mistakes cost clients money, so carry professional liability insurance. Preparing tax returns for pay requires a [PTIN from the IRS](https://www.irs.gov/tax-professionals/ptin-requirements-for-tax-return-preparers).",
      ),
      { type: "h2", id: "online-business-ideas", text: "Online business ideas (9 to 15)" },
      {
        type: "p",
        text: "Online businesses can start from a laptop and serve customers anywhere. The low barrier is also the catch: you compete with more people, so a clear niche matters more than in a local service business.",
      },
      ...idea(
        "9. Freelance writing and editing",
        "Very low.",
        "Clear writing, research, and ideally knowledge of one industry.",
        "Businesses in a field you know, agencies, and past employers.",
        "Generic writing now competes with AI tools, so writers who know a subject deeply (law, health, finance, software) are in a stronger position.",
      ),
      ...idea(
        "10. Website design for local businesses",
        "Very low to low: hosting for client sites, a design tool, and a portfolio site.",
        "Design, WordPress or a similar builder, writing basics and SEO fundamentals.",
        "Local businesses with no website or an outdated one. Build a few for real clients at a fair price and show the work, with their permission.",
        "Scope creep and support requests after launch. Agree in writing what's included. Our guide to [creating a WordPress website](/blog/how-to-create-a-wordpress-website) shows the basics.",
      ),
      ...idea(
        "11. Social media management",
        "Very low.",
        "Content planning, photography or video, writing and reading analytics.",
        "Local businesses that post rarely, starting with one platform they already use.",
        "Results are hard to prove and platforms change their rules often, so clients come and go.",
      ),
      ...idea(
        "12. Virtual assistant",
        "Very low.",
        "Organization, email and calendar management, and fast, reliable replies.",
        "Busy owners in your network, real estate agents and consultants.",
        "Low barrier means lots of competition. Specializing (for example, bookkeeping support for contractors) helps you stand out.",
      ),
      ...idea(
        "13. Online tutoring",
        "Very low: video-call software and a good microphone.",
        "Expertise in a subject and patience. Many parents and platforms ask for a background check.",
        "Parents in local school groups, test-prep students, and adult learners.",
        "Demand rises and falls with the school calendar.",
      ),
      ...idea(
        "14. Digital products",
        "Very low: templates, printables, presets, short courses.",
        "Making something useful once, and marketing it over and over.",
        "An audience you build first: an email list, a social account or a community in your niche.",
        "Getting discovered is the hard part, marketplaces are crowded, and copies spread.",
      ),
      ...idea(
        "15. A niche online store",
        "Low with print-on-demand or dropshipping, moderate or high if you hold inventory.",
        "Product selection, photography, writing product pages and customer service.",
        "A specific audience you understand. Our list of [products to sell online](/blog/best-products-to-sell-online) helps you choose.",
        "Advertising costs, returns and sales-tax obligations. Print-on-demand lowers inventory risk but leaves thinner margins.",
      ),
      { type: "h2", id: "trade-business-ideas", text: "Skilled trade business ideas (16 to 20)" },
      {
        type: "p",
        text: "Trades take longer to enter because of training and licensing, but those same barriers limit competition. Licensing rules differ by state and city, so check before you advertise any trade work.",
      },
      ...idea(
        "16. Handyman services",
        "Low: hand and power tools, a ladder and insurance.",
        "Broad repair skills and honest estimating.",
        "Neighbors, landlords and real estate agents preparing homes for sale.",
        "Some states and cities require a contractor license above a certain job value, and electrical or plumbing work usually needs a licensed tradesperson.",
      ),
      ...idea(
        "17. Residential painting",
        "Low: brushes, rollers, sprayer, drop cloths and ladders.",
        "Preparation, clean lines and accurate quoting by area.",
        "Homeowners before a sale, landlords between tenants, and referrals from happy clients.",
        "Work that disturbs paint in homes built before 1978 falls under the EPA's [lead renovation, repair and painting rule](https://www.epa.gov/lead/renovation-repair-and-painting-program), which requires certification.",
      ),
      ...idea(
        "18. Electrical, plumbing or HVAC contracting",
        "Moderate to high once licensed: a work vehicle, tools, insurance and licensing fees.",
        "Years of supervised training. The BLS notes most electricians complete a [4- or 5-year apprenticeship](https://www.bls.gov/ooh/construction-and-extraction/electricians.htm) and most states require a license.",
        "Former employers, general contractors and property managers.",
        "The longest path on this list, but licensing keeps competition limited once you're through it.",
      ),
      ...idea(
        "19. Appliance repair",
        "Low to moderate: diagnostic tools and a parts budget.",
        "Electrical and mechanical troubleshooting. Handling refrigerants requires [EPA Section 608 certification](https://www.epa.gov/section608).",
        "Landlords, property managers and homeowners searching for repair near them.",
        "Parts availability, and some newer appliances are hard to repair without the manufacturer's tools.",
      ),
      ...idea(
        "20. Home inspection",
        "Moderate: training, licensing in many states, tools and errors-and-omissions insurance.",
        "Building systems knowledge and clear report writing.",
        "Real estate agents and buyers. Relationships with agents drive most of the work.",
        "Liability for missed defects, and work slows when the housing market slows.",
      ),
      { type: "h2", id: "food-business-ideas", text: "Food business ideas (21 to 25)" },
      {
        type: "p",
        text: "Food businesses are popular and regulated. Before you spend anything, call your local health department: it decides what you can make, where you can make it and where you can sell it.",
      },
      ...idea(
        "21. Home bakery under a cottage food law",
        "Very low to low.",
        "Consistent recipes, food safety, labeling and pricing that covers ingredients and time.",
        "Farmers markets, local events, and pre-orders from friends and neighbors.",
        "Cottage food laws differ by state: many limit which foods you can sell, where, and in some states how much per year.",
      ),
      ...idea(
        "22. Meal prep service",
        "Moderate: time in a licensed commercial or shared kitchen, containers and delivery.",
        "Menu planning, food safety, batch cooking and logistics.",
        "Gyms, busy parents and local workplaces.",
        "Perishable inventory, permits, and food-safety responsibility for every meal you sell.",
      ),
      ...idea(
        "23. Food truck",
        "High: the truck, equipment, permits and often a commissary kitchen.",
        "Cooking at speed, operations and event booking.",
        "Office parks, breweries, private events and festivals.",
        "Large upfront cost, vehicle breakdowns, and parking and permit rules that vary by city.",
      ),
      ...idea(
        "24. Catering",
        "Moderate: a licensed kitchen, serving equipment and transport.",
        "Cooking for groups, planning and staffing events.",
        "Small office lunches and family events first, then weddings and corporate work.",
        "Demand is lumpy, and one bad event can cost you referrals.",
      ),
      ...idea(
        "25. Specialty food products (sauces, jams, snacks)",
        "Low to start under cottage food rules, moderate when you scale to a commercial kitchen.",
        "Recipe development, labeling and packaging.",
        "Farmers markets, local shops and an online store once your rules allow shipping.",
        "Some products, such as canned low-acid or acidified foods, usually need extra approval beyond cottage food rules.",
      ),
      { type: "h2", id: "ai-business-ideas", text: "AI-era business ideas (26 to 30)" },
      {
        type: "p",
        text: "These businesses help other businesses use AI tools well. They need little money but a lot of up-to-date skill, because the tools change month to month.",
      },
      ...idea(
        "26. AI workflow automation for small businesses",
        "Very low: automation tool subscriptions or a small server.",
        "Mapping a business process, connecting tools (email, forms, CRM, spreadsheets) and testing edge cases.",
        "Owners drowning in repetitive admin. Our guide to [automating your business with AI](/blog/automate-your-business-with-ai) shows what is realistic, and you can [self-host n8n on a VPS](/tutorials/self-host-n8n-on-a-vps) to learn.",
        "Tools change fast, you handle client data responsibly, and clients expect you to fix things when an integration breaks.",
      ),
      ...idea(
        "27. AI customer service agent setup",
        "Very low.",
        "Writing clear knowledge-base answers, testing conversations and setting up human handoff.",
        "Businesses that miss calls and messages after hours. See how to [build an AI customer service agent](/blog/build-an-ai-customer-service-agent).",
        "An agent that gives wrong answers damages trust, so testing and a clear handoff to a person are part of the job.",
      ),
      ...idea(
        "28. AI-assisted content production with human editing",
        "Very low.",
        "Editing, fact-checking and knowing a subject well enough to catch errors.",
        "Businesses that need regular, accurate content but have no time to write.",
        "Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) treat mass-produced pages made mainly to manipulate rankings as spam, however they're produced. Your value is accuracy and real expertise.",
      ),
      ...idea(
        "29. AI training workshops for teams",
        "Very low.",
        "Teaching, and hands-on experience with the tools a team actually uses.",
        "Local business associations, chambers of commerce and small offices.",
        "What you teach goes out of date quickly, so you keep learning to stay credible.",
      ),
      ...idea(
        "30. Data cleanup and CRM setup",
        "Very low.",
        "Spreadsheets, CRM tools, and patience with messy data.",
        "Businesses switching software or preparing to use AI tools on their own customer data.",
        "You'll touch sensitive customer data, so privacy, access control and clear contracts matter.",
      ),
      { type: "h2", id: "what-to-expect-in-2027", text: "What to expect in 2027 (our expectation, not data)" },
      {
        type: "p",
        text: "Nobody can measure 2027 yet, so treat this section as our reading of trends visible in December 2026, not as statistics:",
      },
      {
        type: "ul",
        items: [
          "**Hands-on services stay hard to automate.** Cleaning a home, fixing a leak or caring for a pet still needs a person on site, which keeps these businesses resilient.",
          "**Small businesses keep adopting AI tools,** and many will want someone to set them up, connect them and keep them working. That's the opportunity behind ideas 26 to 30.",
          "**Customers keep checking a business online before they buy.** A website, a Google Business Profile and reviews are part of starting almost any idea on this list. Our article on [why every business needs a website](/blog/why-your-business-needs-a-website) explains why.",
        ],
      },
      { type: "h2", id: "how-to-choose", text: "How to choose the right idea for you" },
      {
        type: "ol",
        items: [
          "**Start from what you can already do.** A business built on an existing skill earns sooner than one that needs training first.",
          "**Match the idea to your budget.** If you have a few hundred dollars, stay in the very-low tier. Our guide to [starting a business with $500](/blog/start-a-business-with-500-dollars) has a sample budget.",
          "**Check local demand.** Search for the service in your area. Competitors aren't a bad sign; no one offering it at all can mean no one is buying.",
          "**Talk to 10 potential customers** before spending money. Ask what they pay now and what annoys them about it.",
          "**Check the rules.** Use the SBA's guide to [licenses and permits](https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits) and call your city or county.",
          "**Get three paying customers** before you buy expensive equipment or inventory. Paying customers are the only test that counts.",
        ],
      },
      { type: "h2", id: "first-steps", text: "Your first steps after choosing" },
      {
        type: "p",
        text: "Once you've picked an idea, the start-up work is similar for most of them: choose a name, register the business the way your state requires, get an EIN if you need one (it's free from the IRS), open a separate bank account, and set up a simple online presence so customers can find and trust you. That usually means a domain name, a basic website, a professional email address and a Google Business Profile if you serve customers locally.",
      },
      {
        type: "p",
        text: "Then focus on customers. Our guide to [getting your first 100 customers](/blog/get-your-first-100-customers) walks through it, from asking your own network to earning referrals and reviews.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes when picking a business idea" },
      {
        type: "ul",
        items: [
          "**Choosing by trend instead of fit.** An idea that's popular online is only good for you if you can do it well and afford to start it.",
          "**Spending before selling.** Equipment, inventory and a polished logo can wait until someone has paid you.",
          "**Underpricing to win the first jobs.** Low prices attract price shoppers and leave nothing to reinvest. Price to cover your time, costs and profit.",
          "**Ignoring licensing and insurance.** Fines, or one uninsured accident, can end a small business.",
          "**Skipping the online basics.** If customers can't find you or verify you're real, many will call someone else.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What is the most profitable business to start with little money?" },
      {
        type: "p",
        text: "There is no single answer, because profit depends on your prices, area and hours. Low-cost service businesses such as cleaning, pet care, bookkeeping and website or automation help for local businesses usually have the best odds for a first business: they cost little to start, customers pay for your time, and you find out quickly whether there's demand.",
      },
      { type: "h3", text: "Which business ideas will grow in 2027?" },
      {
        type: "p",
        text: "No one can know for certain. Our expectation, based on trends visible in December 2026, is that hands-on local services stay resilient because they're hard to automate, and that demand grows for people who can set up and maintain AI tools for small businesses. Treat any 2027 prediction, including ours, as a guess to test, not a fact.",
      },
      { type: "h3", text: "Can I start a business while working a full-time job?" },
      {
        type: "p",
        text: "Yes, many people do. Ideas you can run on evenings and weekends, such as bookkeeping, website design, tutoring, digital products or weekend cleaning, work best. Check your employment contract for rules about outside work and conflicts of interest before you start.",
      },
      { type: "h3", text: "Do I need an LLC to start a business?" },
      {
        type: "p",
        text: "Not always. In many places you can start as a sole proprietor under your own name, and register a business name if you use one. An LLC can separate your personal assets from business debts, but it costs a state filing fee. The SBA's guide to [choosing a business structure](https://www.sba.gov/business-guide/launch-your-business/choose-business-structure) explains the options, and an accountant can advise on your situation.",
      },
      { type: "h3", text: "How do I know if a business idea will work?" },
      {
        type: "p",
        text: "Sell it before you build much. Talk to potential customers, offer the service to a few of them at a real price, and see whether they pay and come back. Three paying customers tell you more than any amount of research.",
      },
      { type: "h2", id: "get-started", text: "Get your business online" },
      {
        type: "p",
        text: "Whichever idea you choose, customers will look you up before they call. You can [start with your business name at serverlys.com/start](/start) to find a domain and get a website online, or, if you'd rather have it built for you, see our [website design plans](/website-design).",
      },
    ],
  },

  /* ───────────────────────── 2. start-a-business-with-500-dollars ───────────────────────── */
  {
    slug: "start-a-business-with-500-dollars",
    title: "How to Start a Business With $500",
    seoTitle: "How to Start a Business With $500: Budget and Steps",
    description:
      "A realistic plan to start a business with $500: a sample budget with real registration, domain, hosting and email costs, ideas that fit, and the steps in order.",
    category: "Business",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Yes, you can start a real business with $500. You can't open a shop, stock a warehouse or buy a food truck with it, but you can register a service business, get a website and professional email, buy starter supplies and find your first paying customers. Many durable small businesses started exactly that way.",
      },
      {
        type: "p",
        text: "The trick is to spend the $500 only on what helps you get paid, and to pick an idea where the customer pays for your time or skill rather than for inventory you buy first. This guide gives you a sample budget built from real prices, the business ideas that fit it and the steps in the right order.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Choose a service you can sell this month. Register the business the way your state requires (fees range from nothing for a sole proprietor in many places to a few hundred dollars for an LLC), get a free EIN from the IRS, and put about $100 into a domain, a year of hosting and business email. Spend most of the rest on the supplies the work needs, keep a small cushion, and skip ads and inventory until you have paying customers.",
      },
      { type: "h2", id: "what-500-can-do", text: "What $500 can and can't do" },
      {
        type: "table",
        head: ["Realistic with $500", "Not realistic with $500"],
        rows: [
          ["A service business using tools you mostly own", "A retail shop or anything with a lease"],
          ["Registering as a sole proprietor or, in many states, an LLC", "Buying significant inventory upfront"],
          ["A domain, website and business email for a year", "A custom-designed website from an agency"],
          ["Starter supplies and printed marketing", "A vehicle or specialist equipment"],
          ["Testing an idea with real customers", "Running paid ads long enough to learn from them"],
        ],
      },
      { type: "h2", id: "sample-budget", text: "A sample $500 startup budget" },
      {
        type: "p",
        text: "Here's one way to split $500 for a simple service business, such as cleaning, pet sitting or bookkeeping. The Serverlys prices are our own published prices in December 2026; the registration examples come from official state websites; the rest are allowances you should adjust to your idea.",
      },
      {
        type: "table",
        head: ["Item", "Budget", "Notes"],
        rows: [
          ["Business registration", "$125", "Example: a Florida LLC costs $125 in total ($100 filing + $25 registered agent) per [Florida's Division of Corporations](https://dos.fl.gov/sunbiz/forms/fees/llc-fees/). A Texas LLC is $300 ([Form 205](https://www.sos.state.tx.us/corp/forms/205_boc.pdf)). Many places let you start as a sole proprietor for little or nothing. Check your state."],
          ["EIN (tax ID)", "$0", "Free from the IRS. Applying online takes minutes. Beware of sites that charge for it."],
          ["Local business license", "$50 allowance", "Varies by city and county, and some don't require one. Ask your local government."],
          ["Hosting + domain for a year", "$83.40", "Serverlys Starter Cloud on the 12-month term. Includes a free .com, .net, .org or .info for the first year, SSL and daily backups."],
          ["Business email", "$20.80", "Serverlys Email Essentials: $5.95 a month for 2 accounts plus a $2.95 one-time setup; this is the first 3 months."],
          ["Google Business Profile", "$0", "Free, if your business serves customers in person."],
          ["Business cards and flyers", "$40 allowance", "Enough for a first print run. Shop around."],
          ["Tools and supplies", "$150 allowance", "Whatever the work itself needs."],
          ["Cushion", "$30.80", "For the surprise cost you will have."],
          ["**Total**", "**$500.00**", ""],
        ],
      },
      HOSTING_SHOT,
      {
        type: "p",
        text: "A note on the hosting line: Starter Cloud is $83.40 for 12 months ($6.95 a month) and renews at that same price. If you'd rather not pay a year upfront, it's $7.95 a month plus a $2.95 one-time setup fee, but monthly terms don't include the free domain, so add a domain separately (a .com is $17.95 for the first year and renews at $20.95). The free domain on yearly plans renews at the regular domain price after the first year. Our guide to [how much web hosting costs](/blog/web-hosting-cost-2026) explains renewal pricing in general.",
      },
      {
        type: "p",
        text: "If you start as a sole proprietor in a place with no filing fee, the $125 registration line becomes cushion or supplies. If your state's LLC fee is higher, take it out of supplies and print, not out of the website: being findable online is how most new customers will check you out.",
      },
      { type: "h2", id: "ideas-that-fit", text: "Business ideas that fit a $500 budget" },
      {
        type: "p",
        text: "These ideas need little more than skills, basic tools and a way for customers to reach you. Our list of [30 profitable business ideas](/blog/profitable-business-ideas) covers each with costs, skills and risks.",
      },
      {
        type: "ul",
        items: [
          "**Residential cleaning:** supplies are inexpensive, and repeat clients book weekly or every two weeks. See [how to start a cleaning business](/blog/how-to-start-a-cleaning-business).",
          "**Pet sitting and dog walking:** almost no equipment, though insurance is wise.",
          "**Bookkeeping:** accounting software and a computer.",
          "**Freelance writing, editing or design:** a portfolio and a laptop.",
          "**Website setup for local businesses:** hosting, a WordPress install and your time.",
          "**Virtual assistant work:** organization skills and reliable internet.",
          "**Tutoring:** subject knowledge and a video-call setup.",
          "**AI and automation setup for small businesses:** free or low-cost tool tiers while you learn.",
          "**Handyman work:** if you already own the tools, and within your area's licensing limits.",
        ],
      },
      { type: "h2", id: "step-by-step", text: "How to start a business with $500, step by step" },
      {
        type: "ol",
        items: [
          "**Pick a service you can sell this month.** Choose something you already know how to do. Training costs money and time you don't have yet.",
          "**Check demand for free.** Talk to 10 people who might buy it. Ask what they use now, what they pay and what they'd change. The SBA's guide to [market research](https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis) lists free data sources.",
          "**Set your price.** Add up your time, supplies, travel and a profit margin. Don't price below what you need just to win the first job.",
          "**Choose a structure and register.** Read the SBA's pages on [business structures](https://www.sba.gov/business-guide/launch-your-business/choose-business-structure) and [registering your business](https://www.sba.gov/business-guide/launch-your-business/register-your-business). If you use a name other than your own, you may need to register it (often called a DBA).",
          "**Get an EIN.** Apply free on the [IRS website](https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number). You need one if you form an LLC with more than one member or hire employees, and banks often ask for one.",
          "**Open a separate bank account.** Keeping business money apart from personal money makes taxes simpler and protects the liability shield of an LLC.",
          "**Check licenses and permits.** Use the SBA's guide to [licenses and permits](https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits), then call your city or county clerk.",
          "**Get online.** Register your domain, set up a simple website with your services, area, prices or a quote form and your contact details, and create a professional email at your domain. Our guide to [setting up business email](/blog/setup-business-email) walks through it.",
          "**Claim your Google Business Profile** if you serve customers in person, and ask your first happy customers for honest reviews. Our [local SEO guide](/blog/local-seo-guide) shows how.",
          "**Find your first customers.** Start with people you know, then their referrals. Our guide to [getting your first 100 customers](/blog/get-your-first-100-customers) has the playbook.",
          "**Reinvest the first profits** into the thing that limits you most: better equipment, insurance, or time saved by tools.",
        ],
      },
      { type: "h2", id: "free-help", text: "Free help worth using" },
      {
        type: "ul",
        items: [
          "**SBA resource partners:** Small Business Development Centers, SCORE mentors and Women's Business Centers give free or low-cost advice. Find yours through the SBA's [local assistance](https://www.sba.gov/local-assistance) page.",
          "**The SBA's startup cost worksheet:** its guide to [calculating startup costs](https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs) helps you list what your idea needs.",
          "**The IRS small business pages:** explain EINs, self-employment tax and estimated payments.",
          "**Your local library:** many offer free business databases and workshops.",
        ],
      },
      { type: "h2", id: "where-not-to-spend", text: "Where not to spend your $500" },
      {
        type: "ul",
        items: [
          "**Paid ads before you've sold anything.** A small ad budget runs out before you learn much. Use free channels first.",
          "**Inventory you aren't sure will sell.** Start with services or pre-orders.",
          "**A long list of software subscriptions.** Use free tiers until a tool clearly pays for itself.",
          "**An expensive logo.** A clean wordmark in a readable font is enough to start.",
          "**Paid listings that promise top placement.** Your Google Business Profile is free, and no one can guarantee a ranking.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Waiting until everything is perfect.** Your first website and cards only need to be clear and accurate.",
          "**Mixing personal and business money.** It makes taxes harder and can weaken an LLC's protection.",
          "**Forgetting renewals.** Domains, hosting and licenses renew. Put the dates in your calendar and budget for them.",
          "**Forgetting taxes.** Self-employed income usually means paying estimated tax during the year. Set some of every payment aside.",
          "**Skipping insurance once you work in clients' homes or businesses.** One accident can cost more than your whole first year's profit.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is $500 really enough to start a business?" },
      {
        type: "p",
        text: "For a service business, yes. $500 covers basic registration in many states, a domain, a year of hosting, business email, starter supplies and printed marketing. It isn't enough for a business that needs inventory, a lease, a vehicle or specialist equipment, so choose an idea where customers pay for your time and skill.",
      },
      { type: "h3", text: "Do I need an LLC to start?" },
      {
        type: "p",
        text: "No. In many places you can start as a sole proprietor and form an LLC later. An LLC can protect personal assets from business debts, but filing fees vary by state, for example $125 in Florida and $300 in Texas. The SBA's business structure guide and an accountant can help you decide.",
      },
      { type: "h3", text: "How much does a website cost for a new business?" },
      {
        type: "p",
        text: "If you build it yourself, very little: Serverlys Starter Cloud hosting is $83.40 for a 12-month term, including a free domain for the first year, SSL and daily backups. If you want a designer to build it, budgets start much higher; our website design plans start at $1,399 one-time.",
      },
      { type: "h3", text: "What's the cheapest business to start?" },
      {
        type: "p",
        text: "Businesses that sell a skill you already have, using tools you already own, such as bookkeeping, writing, tutoring, virtual assistance or pet sitting. Your main costs are registration, a simple website and email, and your time.",
      },
      { type: "h3", text: "Should I spend part of my $500 on ads?" },
      {
        type: "p",
        text: "Usually not at the start. With a small budget, free channels such as your own network, referrals, a Google Business Profile and local community groups bring customers without spending. Try ads later, once you know what customers buy and what a customer is worth to you. When you are ready to pay for help, our [small business marketing](/marketing) plans include local SEO and Google Business Profile optimization.",
      },
      { type: "h2", id: "get-started", text: "Get your business online for less than $100" },
      {
        type: "p",
        text: "The online part of your $500 plan takes an afternoon. [Start with your business name](/start) to check a domain, or compare our [hosting plans](/hosting), which include a free domain for the first year on 12-, 24- and 36-month terms, free SSL, daily backups and a 30-day money-back guarantee.",
      },
    ],
  },

  /* ───────────────────────── 3. how-to-start-a-cleaning-business ───────────────────────── */
  {
    slug: "how-to-start-a-cleaning-business",
    title: "How to Start a Cleaning Business: Step-by-Step Guide",
    description:
      "How to start a cleaning business: residential or commercial, licenses, insurance and bonding, pricing, supplies, first clients and getting found online.",
    category: "Business",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "A cleaning business is one of the most practical businesses to start. The equipment is affordable, demand comes from homes and businesses in every town, and customers who like your work book again every week or two. It's also hard physical work with real legal and insurance responsibilities, because you're working inside other people's homes and offices.",
      },
      {
        type: "p",
        text: "This guide walks through every step in order: choosing residential or commercial work, picking services, registering, licensing, insurance and bonding, pricing, supplies, hiring, finding your first clients, and getting found online.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Start with one market (most people start residential, because it's easier to win the first jobs) and a short list of services. Register the business, check your state and city licensing rules, and buy general liability insurance before your first job. Price by the hour, by square foot or by flat rate, but always from your real costs and timed cleans, never by copying a competitor. Then win your first clients through people you know, referrals and a Google Business Profile, and give them a simple website where they can see your services and request a quote.",
      },
      { type: "h2", id: "residential-vs-commercial", text: "Residential vs commercial cleaning" },
      {
        type: "p",
        text: "Your first big decision is who you clean for. You can do both later, but they're different businesses with different buyers, schedules and paperwork.",
      },
      {
        type: "table",
        head: ["", "Residential", "Commercial"],
        rows: [
          ["Customer", "Homeowners and renters", "Office managers, property managers, business owners"],
          ["How they buy", "Quickly, based on trust, reviews and convenience", "Through quotes, walkthroughs and sometimes formal bids"],
          ["Schedule", "Daytime, weekly or every two weeks", "Often evenings, nights or weekends"],
          ["Job size", "Smaller jobs, many clients", "Larger contracts, fewer clients"],
          ["Paperwork", "Simple service agreement", "Contracts, certificates of insurance, sometimes bonding"],
          ["Getting started", "Easier to win the first jobs", "Slower to win, steadier once you have them"],
        ],
      },
      {
        type: "p",
        text: "Most solo founders start residential because it's quicker to land the first clients. Commercial contracts can be steadier, but buyers usually want proof of insurance, references and a crew that can handle the space.",
      },
      { type: "h2", id: "choose-services", text: "Choose your services" },
      {
        type: "p",
        text: "Start with a short list you can do well and price confidently. You can add more once you know your timing.",
      },
      {
        type: "ul",
        items: [
          "**Standard (recurring) cleaning:** the core of most residential businesses, booked weekly, every two weeks or monthly.",
          "**Deep cleaning:** a one-time, top-to-bottom clean, often the first visit before recurring service.",
          "**Move-in and move-out cleaning:** timed to lease ends and home sales. Real estate agents and landlords are good referral sources.",
          "**Short-term rental turnovers:** fast resets between guests, with checklists and photo reports.",
          "**Office and janitorial cleaning:** recurring commercial work, usually after hours.",
          "**Post-construction cleaning:** dust and debris removal after renovations, often for builders and remodelers.",
          "**Specialty services:** carpets, windows, upholstery or floors, which usually need extra equipment and training.",
        ],
      },
      {
        type: "p",
        text: "Write down exactly what each service includes, room by room. A clear checklist prevents disputes, helps you quote accurately and makes it much easier to train someone later.",
      },
      { type: "h2", id: "register-your-business", text: "Register your business" },
      {
        type: "ol",
        items: [
          "**Pick a name** that's easy to say and spell, and check that a matching domain name is available. The SBA's guide to [choosing a business name](https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name) covers trademarks and registering a DBA.",
          "**Choose a structure.** Many cleaners start as sole proprietors or form an LLC to separate personal and business liability. The SBA explains the options in [choosing a business structure](https://www.sba.gov/business-guide/launch-your-business/choose-business-structure).",
          "**Register with your state** if your structure requires it. Fees vary: a Florida LLC is $125 in total and a Texas LLC is $300, for example.",
          "**Get an EIN** free from the [IRS](https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number). You need one to hire employees, and most banks ask for one.",
          "**Open a business bank account** and keep all business income and costs in it.",
        ],
      },
      { type: "h2", id: "licenses-and-permits", text: "Licenses and permits" },
      {
        type: "p",
        text: "There's no single license for cleaning businesses across the U.S. In many places, cleaning doesn't need a specialized state license, but you'll usually need a general business license or tax registration from your city or county. As the SBA puts it, the licenses you need depend on your business activities and where you're located, and [requirements vary by state, county and municipality](https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits).",
      },
      {
        type: "ul",
        items: [
          "**City or county business license:** the most common requirement. Check your local government's website or call the clerk's office.",
          "**Home occupation permit:** some cities require one if you run the business from home, even if clients never visit.",
          "**Sales tax registration:** a few states charge sales tax on some cleaning or janitorial services. Ask your state's revenue department whether yours does.",
          "**Specialty work:** services such as mold remediation or pest control can bring separate licensing. Don't advertise them until you've checked.",
        ],
      },
      { type: "h2", id: "insurance-and-bonding", text: "Insurance and bonding" },
      {
        type: "p",
        text: "Insurance isn't optional in practice. Clients trust you with their homes, and commercial clients often ask for a certificate of insurance before signing. Here are the types cleaning businesses commonly carry:",
      },
      {
        type: "table",
        head: ["Coverage", "What it does", "Who needs it"],
        rows: [
          ["General liability", "Covers injury to others and damage to their property, like a broken vase or a slip on a wet floor", "Every cleaning business, from the first job"],
          ["Workers' compensation", "Covers employees injured on the job", "Required by states once you have employees; rules vary by state"],
          ["Commercial auto", "Covers vehicles used for business", "If you drive to jobs, check whether your personal policy excludes business use"],
          ["Janitorial or business service bond", "Protects your client if an employee is found to have stolen from them", "Often requested by commercial clients and some homeowners"],
        ],
      },
      {
        type: "p",
        text: "The SBA's guide to [business insurance](https://www.sba.gov/business-guide/launch-your-business/get-business-insurance) lists workers' compensation, unemployment and disability insurance as requirements for businesses with employees, with extra requirements in some states. A bond is not insurance for you: it's a promise to your client, and if the bonding company pays a claim, it usually expects you to pay it back. Ask an independent insurance agent to quote all of these together.",
      },
      { type: "h2", id: "pricing", text: "How to price cleaning services" },
      {
        type: "p",
        text: "Prices vary enormously by city, so we won't give you a rate to copy. Instead, here's how to set yours. There are three common methods:",
      },
      {
        type: "table",
        head: ["Method", "How it works", "Best for", "Watch out for"],
        rows: [
          ["Hourly", "A rate per cleaner per hour", "Unusual jobs, first visits, unknown condition", "Clients may worry about the final bill; give an estimated range"],
          ["Per square foot", "A rate multiplied by the area cleaned", "Commercial spaces and large homes", "Square footage doesn't capture clutter, pets or bathrooms"],
          ["Flat rate", "A fixed price per job, often by bedrooms and bathrooms", "Recurring residential cleaning", "You absorb the cost if a job runs long; define what's included"],
        ],
      },
      {
        type: "p",
        text: "Whichever method you use, build the price from your real numbers:",
      },
      {
        type: "ol",
        items: [
          "**Time a real clean.** Clean a few homes of different sizes (your own, friends') and record how long each takes.",
          "**Work out your labor cost per hour.** If you'll hire, research local wages. For reference, the BLS reports that the median pay for [janitors and building cleaners](https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm) was $17.71 an hour in 2025, nationwide; wages in your area may be higher or lower, and payroll taxes and insurance come on top.",
          "**Add supplies per job:** products, cloths, vacuum bags and wear on equipment.",
          "**Add travel:** time and fuel between jobs.",
          "**Add overhead:** insurance, software, phone, website, marketing and licenses, spread across your expected jobs per month.",
          "**Add profit.** That's what lets you replace equipment, cover slow weeks and grow.",
          "**Compare with the market last.** Check what local competitors advertise. If your number is far above theirs, find costs to cut; if it's far below, you're probably underpricing.",
        ],
      },
      {
        type: "p",
        text: "For a first visit, quote a range after a short walkthrough or video call, then confirm a recurring price once you've seen the home. Many cleaners charge less per visit for weekly service than for one-time cleans, because recurring homes take less time to keep clean.",
      },
      { type: "h2", id: "supplies-and-equipment", text: "Supplies and equipment" },
      {
        type: "p",
        text: "You don't need much to start. A good starter kit:",
      },
      {
        type: "ul",
        items: [
          "A reliable vacuum with a HEPA filter, and attachments for stairs and upholstery.",
          "Microfiber cloths in several colors (one color per area, so bathroom cloths never touch kitchens).",
          "A mop system, buckets, scrub brushes, a squeegee and an extendable duster.",
          "All-purpose cleaner, glass cleaner, a bathroom cleaner, a degreaser and a disinfectant.",
          "Gloves, and other protective gear the products' labels call for.",
          "A caddy to carry everything, and a checklist for each service.",
        ],
      },
      {
        type: "p",
        text: "Read every product label and follow it. Never mix bleach with ammonia or acids, which releases toxic gases. Once you have employees, OSHA's [Hazard Communication standard](https://www.osha.gov/hazcom) generally requires you to keep safety data sheets for the chemicals they use and train them on the hazards.",
      },
      { type: "h2", id: "hiring", text: "Hiring your first cleaners" },
      {
        type: "p",
        text: "When you have more work than hours, it's time to hire. Decide carefully whether helpers are employees or independent contractors: the difference depends on how much control you have over how, when and where they work, not on what you call them. The IRS explains the tests in [independent contractor or employee](https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee). Getting this wrong can mean back taxes and penalties.",
      },
      {
        type: "ul",
        items: [
          "Run background checks (with written consent) and check references. Clients are trusting you with their homes.",
          "Train with your checklists, and do the first jobs together.",
          "Update your insurance before anyone starts, including workers' compensation where required.",
        ],
      },
      { type: "h2", id: "first-clients", text: "How to get your first cleaning clients" },
      {
        type: "ol",
        items: [
          "**Tell everyone you know.** Friends, family, neighbors and former coworkers are your first clients and your first referrals.",
          "**Ask for referrals and reviews from day one.** A happy client who tells two neighbors is the best marketing you'll ever have.",
          "**Partner with people who meet your customers first:** real estate agents and landlords (move-out cleans), property managers, short-term rental hosts and remodelers (post-construction).",
          "**Join local community groups,** both online and in person, and answer questions helpfully instead of only posting ads.",
          "**Go door to door for commercial work** with a one-page flyer, and ask who manages cleaning.",
          "**Be careful with paid lead platforms.** They can bring work, but leads are often shared with several competitors. Our guide to [getting leads without Angi or HomeAdvisor](/blog/get-leads-without-angi-or-homeadvisor) shows other channels.",
        ],
      },
      {
        type: "p",
        text: "For a full playbook beyond the first handful, read [how to get your first 100 customers](/blog/get-your-first-100-customers). Once referrals are coming in and you want a steadier flow of local leads, our [marketing plans](/marketing) can run local SEO and Google Business Profile optimization for you.",
      },
      { type: "h2", id: "website-and-google-business-profile", text: "Your website and Google Business Profile" },
      {
        type: "p",
        text: "Most people looking for a cleaner search on their phone, compare a few options and contact the one that looks trustworthy and makes it easy to ask for a price. Two things make that happen: a Google Business Profile and a website.",
      },
      { type: "h3", text: "Set up your Google Business Profile" },
      {
        type: "p",
        text: "Your profile is free and is what appears in Google Maps and local results. Most cleaning companies serve customers at the customer's location, so Google treats them as service-area businesses: its [guidelines](https://support.google.com/business/answer/3038177) say a service-area business should hide its address, and that your service area shouldn't extend farther than about two hours' driving from your base. Use your real business name with no extra keywords, pick the category that describes what your business is, add real photos of your work and ask every happy client for an honest review. Our [local SEO guide](/blog/local-seo-guide) covers the rest.",
      },
      { type: "h3", text: "What your cleaning website needs" },
      {
        type: "ul",
        items: [
          "A clear headline saying what you clean and where.",
          "A page or section for each service, with what's included.",
          "The areas you serve.",
          "Prices or price ranges, or at least a simple quote request form.",
          "Real photos of your team and your work (not stock photos of strangers).",
          "Your insurance details, and bonding if you have it.",
          "Honest reviews from real clients, ideally linked to your Google profile.",
          "A phone number you can tap to call on mobile, on every page.",
        ],
      },
      { type: "h3", text: "Build it yourself or have it built" },
      {
        type: "p",
        text: "If you're on a tight budget, you can build a simple site yourself on [Serverlys hosting](/hosting) with WordPress, starting at $83.40 for 12 months including a free domain for the first year. If you'd rather spend your time cleaning, Serverlys has a dedicated [cleaning company websites](/cleaning-company-websites) service. Those sites are built on our standard website design plans and can include an instant quote estimator, booking software integrations (such as Jobber, Housecall Pro, BookingKoala or ZenMaid), before-and-after galleries and a complete English and Spanish version; those cleaning-specific features are quoted for your business after a free consultation. You can try a live demo built for a fictional company, Brisa Clean Co., before you decide.",
      },
      DESIGN_SHOT,
      {
        type: "p",
        text: "The design plans start at $1,399 (Starter), $1,899 (Plus) and $2,699 (Pro) one-time, and ServerCare maintenance plans start at $149.95 a month if you want updates, backups and changes handled for you.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes new cleaning businesses make" },
      {
        type: "ul",
        items: [
          "**Underpricing to win jobs.** It fills your calendar with work that can't pay for insurance, equipment or help.",
          "**Working without insurance.** One damaged floor or injury can cost more than a year of premiums.",
          "**Vague service descriptions.** If “deep clean” isn't defined in writing, every client will expect something different.",
          "**Saying yes to every service.** Specialty work done badly costs you reviews. Add services once you can do them well.",
          "**Not asking for reviews.** Happy clients rarely leave reviews unprompted. Ask, and make it easy with a direct link.",
          "**Misclassifying workers.** Calling employees contractors doesn't make them contractors.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How much does it cost to start a cleaning business?" },
      {
        type: "p",
        text: "A solo residential cleaning business can start for a few hundred to a couple of thousand dollars, mostly for supplies, a vacuum, insurance, registration and a basic website, assuming you already have a car. Commercial cleaning, specialty services and hiring raise the cost. Our guide to [starting a business with $500](/blog/start-a-business-with-500-dollars) has a sample budget.",
      },
      { type: "h3", text: "Do I need a license to start a cleaning business?" },
      {
        type: "p",
        text: "Usually you need a general business license or tax registration from your city or county rather than a cleaning-specific license, but requirements vary by state, county and city. Check with your local government and your state's business registration office, and use the SBA's licenses and permits guide as a starting point.",
      },
      { type: "h3", text: "Do I need to be bonded to clean houses?" },
      {
        type: "p",
        text: "It's not universally required, but many clients, especially commercial ones, ask for it. A janitorial bond protects your client if an employee is found to have stolen from them; it is different from liability insurance, which covers accidents and damage. Most cleaning businesses get general liability insurance first and add a bond when clients ask or when they hire.",
      },
      { type: "h3", text: "Should I charge by the hour or a flat rate?" },
      {
        type: "p",
        text: "Many residential cleaners quote flat rates for recurring service, because clients like knowing the price, and use hourly pricing for first visits or unusual jobs. Commercial work is often priced per square foot or per visit. Whichever you choose, base it on timed cleans and your full costs.",
      },
      { type: "h3", text: "How do I get cleaning clients fast?" },
      {
        type: "p",
        text: "Start with your own network and ask every client for referrals and a review. Build relationships with real estate agents, landlords, property managers and short-term rental hosts, set up a Google Business Profile, and give people a simple website where they can see your services and request a quote.",
      },
      { type: "h3", text: "Is a cleaning business profitable?" },
      {
        type: "p",
        text: "It can be, when your prices cover labor, supplies, travel, insurance and overhead with a margin left over, and when you keep recurring clients. Profit depends on your prices, area and efficiency, so we don't quote typical earnings; build your own numbers from timed cleans.",
      },
      { type: "h2", id: "get-started", text: "Get your cleaning business online" },
      {
        type: "p",
        text: "When your first clients start recommending you, the next people will look you up. Give them a site that answers their questions and makes it easy to ask for a quote: see our [cleaning company websites](/cleaning-company-websites) service and its live demo, or compare all of our [website design plans](/website-design).",
      },
    ],
  },

  /* ───────────────────────── 4. how-to-rank-on-google ───────────────────────── */
  {
    slug: "how-to-rank-on-google",
    title: "How to Rank on Google: A Practical Google SEO Ranking Guide",
    seoTitle: "Google SEO Ranking: How to Rank on Google",
    description:
      "How to rank on Google: what Google's ranking systems look at, how to check your Google position in Search Console, and a realistic plan for small businesses.",
    category: "Marketing",
    published: "2026-12-13",
    updated: "2026-12-24",
    body: [
      {
        type: "p",
        text: "Your Google SEO ranking is where your pages appear in Google's organic (unpaid) results for a given search. Ranking well comes down to three things: Google has to be able to find and understand your pages, your pages have to be the most useful answer to what people search, and other people have to trust your site enough to link to it and choose it. There's no trick or payment that shortcuts that. As Google puts it plainly, it [doesn't accept payment to crawl a site more frequently, or rank it higher](https://developers.google.com/search/docs/fundamentals/how-search-works).",
      },
      {
        type: "p",
        text: "This guide answers the question directly, shows you how to check your current Google position for free, explains what Google's ranking systems actually look at, and then walks through each part of search engine optimization (SEO) in the order that matters for a small business: keyword research, on-page SEO, technical SEO, content quality, links and local search. It ends with a realistic step plan, how long ranking takes, and the mistakes that hold most small sites back.",
      },
      { type: "h2", id: "how-to-rank-on-google", text: "How do you rank on Google?" },
      {
        type: "p",
        text: "You rank on Google by publishing pages that Google can crawl and index, that answer a specific search better than the pages already ranking, on a site that other people trust enough to link to and choose. Google's automated systems weigh the meaning of the search, the relevance and quality of your content, how usable your page is and the searcher's own context, so the only reliable path is steady improvement on each of those, measured in Google Search Console.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Make sure Google can crawl and index your site (set up Search Console and submit a sitemap). Pick one clear search topic per page, based on what your customers actually type. Write pages that answer that search better than anything else, with a descriptive title and headings. Keep the site fast, secure and mobile-friendly. Earn links by being worth linking to, and if you serve a local area, complete your Google Business Profile. Then measure in Search Console and improve what's close to page one. Expect months, not days.",
      },
      { type: "h2", id: "check-google-ranking", text: "How to check your Google ranking and position" },
      {
        type: "p",
        text: "Searching for your own keywords in Google is a poor way to check your position: results change with your location, language, device and search history, so what you see isn't what your customers see. Use real data instead.",
      },
      { type: "h3", text: "Google Search Console (free, from Google)" },
      {
        type: "p",
        text: "The [Performance report](https://support.google.com/webmasters/answer/7576553) in [Google Search Console](https://search.google.com/search-console/about) is the most accurate free Google SEO ranking report you can get, because it's built from Google's own data about your site. To check your position:",
      },
      {
        type: "ol",
        items: [
          "Verify your site in Search Console (a domain property covers every version of your site).",
          "Open **Performance**, then **Search results**. The default view shows the last three months.",
          "Turn on the **Average position** metric alongside clicks, impressions and CTR.",
          "Use the **Queries** tab to see the searches you appear for and your average position for each, and the **Pages** tab to see each URL's position.",
          "Click a query, then switch to the Pages tab, to see which page ranks for it. Compare date ranges to see whether you're moving up.",
        ],
      },
      {
        type: "p",
        text: "Read average position carefully. Google explains that in the chart it's “the average position of the topmost result from your entire site,” while in the table it's the average position for that specific query, page or other row. Position 1 is the top of the results, and the figure is an average across every time you appeared, so a page at 8.4 sometimes shows higher and sometimes lower. Totals in the chart and the table can differ because they're aggregated differently.",
      },
      { type: "h3", text: "Other ranking tools" },
      {
        type: "p",
        text: "Third-party SEO ranking tools (rank trackers and SEO suites, many with free tiers or trials) check positions from a fixed location on a schedule and can track competitors' sites, which Search Console can't. Their numbers are estimates and won't match Search Console exactly; treat them as a second opinion, and use Search Console as the source of truth for your own site.",
      },
      {
        type: "callout",
        title: "What to look for first",
        text: "Sort the Queries table by impressions and look for searches where your average position is roughly 8 to 20. Those pages already have Google's attention and are usually the quickest to move onto page one with better content, a clearer title and more internal links.",
      },
      { type: "h2", id: "how-google-search-works", text: "How Google Search works" },
      {
        type: "p",
        text: "Google describes [three stages](https://developers.google.com/search/docs/fundamentals/how-search-works), and every SEO task maps to one of them:",
      },
      {
        type: "table",
        head: ["Stage", "What happens", "What you control"],
        rows: [
          ["Crawling", "Google's crawlers discover pages, mostly by following links and reading sitemaps, and download their text, images and video", "Links between your pages, a sitemap, a robots.txt that doesn't block important pages, a server that responds reliably"],
          ["Indexing", "Google analyzes each page and stores what it's about in the Google index", "Unique, substantial content, clear titles and headings, no accidental noindex tags, one canonical URL per page"],
          ["Serving", "When someone searches, Google returns the results it judges most relevant and useful", "Matching search intent, content quality, page experience, links and reputation, and local relevance"],
        ],
      },
      {
        type: "p",
        text: "Two points from Google's own documentation are worth remembering. First, nothing is guaranteed: “Google doesn't guarantee that it will crawl, index, or serve your page.” Second, results depend on the searcher: relevance can include their location, language and device, so two people searching the same words can see different results.",
      },
      {
        type: "p",
        text: "If your site doesn't appear in Google at all, that's an indexing problem, not a ranking problem. Fix it first with our guide to [why your website isn't showing on Google](/blog/website-not-showing-on-google), then come back to this one.",
      },
      { type: "h2", id: "ranking-systems", text: "What Google's ranking systems look at" },
      {
        type: "p",
        text: "Google says its [automated ranking systems](https://developers.google.com/search/docs/appearance/ranking-systems-guide) “look at many factors and signals” to present the most relevant, useful results. It doesn't publish a weighted list, but its [How Search works](https://www.google.com/search/howsearchworks/how-search-works/ranking-results/) site names the main kinds of factor, and notes that how much each one counts varies by search:",
      },
      {
        type: "table",
        head: ["Factor", "What Google looks at", "What it means for your page"],
        rows: [
          ["Meaning of the query", "The intent behind the words, including spelling corrections and related terms", "Write for what the searcher wants, not just the exact phrase"],
          ["Relevance of content", "Whether the page contains information related to the search, such as the keywords in headings or body text", "Use the words your customers use, in your title, headings and opening paragraph"],
          ["Quality of content", "Signals of expertise, authoritativeness and trustworthiness, including whether prominent sites link to the page", "Show real experience, keep facts accurate and earn genuine links"],
          ["Usability", "When other signals are similar, pages that are easier to use, such as mobile-friendly and fast-loading ones, may do better", "Keep the site fast, secure and comfortable on a phone"],
          ["Context and settings", "The searcher's location, language, search history and settings", "Local businesses need local signals, such as a Google Business Profile"],
        ],
      },
      {
        type: "p",
        text: "Google's guide to its ranking systems lists the individual systems behind those factors. A few that matter most for small business sites:",
      },
      {
        type: "ul",
        items: [
          "**Link analysis systems and PageRank:** Google's systems understand how pages link to each other, which helps it judge what pages are about and which may be most helpful.",
          "**Reviews system:** aims to reward high-quality reviews with insightful analysis and original research, which matters if you publish product or service comparisons.",
          "**Passage ranking:** Google can identify an individual section of a long page that answers a search, so clear headings and focused sections help.",
          "**Freshness systems:** for searches where up-to-date information is expected, fresher content may be shown.",
          "**Original content systems:** help make sure original content is shown prominently in results, rather than pages that only repeat it.",
          "**Spam detection systems:** including SpamBrain, which deal with content and behavior that break Google's spam policies.",
        ],
      },
      {
        type: "p",
        text: "You'll also read about Google's “helpful content system”. Google's guide notes that it became part of its core ranking systems in March 2024, so it's no longer a separate system, but the idea is unchanged: its [helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) says the systems are designed to prioritize “helpful, reliable information that's created to benefit people,” not content made to manipulate rankings.",
      },
      { type: "h2", id: "google-search-essentials", text: "Start with Google Search Essentials" },
      {
        type: "p",
        text: "Google's [Search Essentials](https://developers.google.com/search/docs/essentials) are the baseline every site must meet to be eligible to appear. They have three parts:",
      },
      {
        type: "ul",
        items: [
          "**Technical requirements:** Googlebot isn't blocked, the page works (returns a successful HTTP status) and it has indexable content.",
          "**Spam policies:** practices that can get pages demoted or removed, including keyword stuffing, cloaking, link schemes, scaled content abuse and doorway pages. Read the [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) once; most problems come from following bad advice.",
          "**Key best practices:** create helpful, people-first content, use the words people search for in prominent places like titles and headings, make links crawlable, and tell people about your site.",
        ],
      },
      { type: "h2", id: "keyword-research", text: "Keyword research: find what your customers search" },
      {
        type: "p",
        text: "Keyword research means finding the words your customers use and deciding which page on your site answers each one. You don't need expensive tools to start:",
      },
      {
        type: "ul",
        items: [
          "**Google Search Console:** the Performance report shows the queries you already appear for, with clicks, impressions and average position. It's the most reliable data you'll get, because it's your site's real numbers.",
          "**Google's own results:** type a topic and look at the autocomplete suggestions, the “People also ask” questions and the related searches at the bottom.",
          "**Your customers:** the questions people ask on the phone, by email and in reviews are keywords. Write them down.",
          "**Google Ads Keyword Planner:** gives broad volume ranges with a free Google Ads account.",
        ],
      },
      { type: "h3", text: "Match the search intent" },
      {
        type: "p",
        text: "Every search has a purpose, and Google ranks pages that serve it. Look at what already ranks on page one: that's Google telling you what kind of page people want.",
      },
      {
        type: "table",
        head: ["Intent", "Example search", "Page that fits"],
        rows: [
          ["Informational", "how to remove a stripped screw", "A clear how-to guide or article"],
          ["Commercial", "best accounting software for contractors", "A comparison or review"],
          ["Transactional", "book a dog groomer", "A service or booking page"],
          ["Local", "electrician near me", "A service page plus a Google Business Profile"],
          ["Navigational", "your business name", "Your homepage"],
        ],
      },
      { type: "h3", text: "One topic per page" },
      {
        type: "p",
        text: "Give each important topic one page, and make it the best page on your site for that topic. If several pages target the same search, they compete with each other and none ranks as well as one strong page would. Small, specific topics are often the fastest wins for a new site: “emergency boiler repair in [your town]” is more realistic than “plumber”.",
      },
      { type: "h2", id: "on-page-seo", text: "On-page SEO: help Google understand each page" },
      {
        type: "ul",
        items: [
          "**Title:** Google often uses your title element for the [title link](https://developers.google.com/search/docs/appearance/title-link) in results. Make it unique, descriptive and concise, with the main topic near the start.",
          "**Meta description:** a one- or two-sentence summary. It doesn't directly affect ranking, but Google may show it as the [snippet](https://developers.google.com/search/docs/appearance/snippet), and a clear one earns clicks.",
          "**Headings:** one main heading (H1) that matches the page's purpose, then H2s and H3s that break the topic into sections a reader can scan.",
          "**Content that answers the search early:** put the direct answer near the top, then the detail.",
          "**Descriptive URLs:** short, readable words, like `/services/drain-cleaning`, not random IDs.",
          "**Internal links:** link related pages to each other with descriptive anchor text, so visitors and crawlers find your important pages.",
          "**Images:** descriptive file names and alt text, compressed so they load fast. Our guide to [image optimization](/blog/image-optimization-web) covers sizes and formats.",
          "**Structured data:** markup such as LocalBusiness, Product or FAQ helps Google understand your content and can make pages eligible for rich results (not guaranteed).",
        ],
      },
      { type: "h2", id: "technical-seo", text: "Technical SEO: make your site easy to crawl" },
      { type: "h3", text: "Set up Google Search Console" },
      {
        type: "p",
        text: "[Search Console](https://search.google.com/search-console/about) is Google's free tool for site owners. Verify your domain, then use it to see which pages are indexed, why others aren't, which queries bring traffic, and whether Google has found problems with security, usability or structured data. Use the URL Inspection tool to check a specific page and request indexing after big changes.",
      },
      { type: "h3", text: "Submit a sitemap" },
      {
        type: "p",
        text: "A [sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) lists the URLs you want Google to know about. Most website platforms and SEO plugins generate one automatically; submit its address in Search Console's Sitemaps report. Check your [robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) too: it controls crawling, and a single wrong line can block your whole site.",
      },
      { type: "h3", text: "Speed and Core Web Vitals" },
      {
        type: "p",
        text: "Google's [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) measure real-world loading, responsiveness and visual stability. Google recommends these targets:",
      },
      {
        type: "table",
        head: ["Metric", "Measures", "Good"],
        rows: [
          ["Largest Contentful Paint (LCP)", "How fast the main content loads", "2.5 seconds or less"],
          ["Interaction to Next Paint (INP)", "How quickly the page responds to taps and clicks", "200 milliseconds or less"],
          ["Cumulative Layout Shift (CLS)", "How much the layout jumps while loading", "0.1 or less"],
        ],
      },
      {
        type: "p",
        text: "Good scores won't make a weak page rank, but slow pages lose visitors and can lose out to equally relevant, faster pages. Check your site with [PageSpeed Insights](https://pagespeed.web.dev/), and read our [Core Web Vitals guide](/blog/core-web-vitals-guide) and [how website speed affects SEO](/blog/website-speed-seo) for fixes. Fast hosting helps with the server side: our [cloud hosting](/cloud-hosting) runs on LiteSpeed servers with NVMe storage and built-in caching.",
      },
      { type: "h3", text: "HTTPS and mobile" },
      {
        type: "p",
        text: "Serve every page over HTTPS (free SSL is included with most hosting, including ours) and make sure the site works well on a phone. Google primarily uses the mobile version of a page for indexing and ranking, so content hidden or missing on mobile may not count.",
      },
      { type: "h2", id: "helpful-content", text: "Content quality: be the most helpful result" },
      {
        type: "p",
        text: "Google's ranking systems aim to reward content made to help people, not to rank. Its guide to [creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) suggests questions to ask about every page, such as:",
      },
      {
        type: "ul",
        items: [
          "Does it provide original information, reporting, research or analysis?",
          "Does it show first-hand experience or real expertise, for example by having actually used the product or done the work?",
          "Would someone leave feeling they learned enough to reach their goal?",
          "Would you bookmark it, share it or recommend it?",
          "Is it written for your audience, or mainly to attract search visits?",
        ],
      },
      {
        type: "p",
        text: "Google uses the idea of E-E-A-T (experience, expertise, authoritativeness and trustworthiness) to describe what it looks for, with trust the most important. For a small business, that usually means showing who you are, what you've done and how to contact you, using your own photos and examples, and keeping facts and prices accurate.",
      },
      { type: "h3", text: "What about AI-written content?" },
      {
        type: "p",
        text: "Google's position is that it rewards helpful content however it's produced, and that using automation, including AI, mainly to manipulate rankings breaks its spam policies; mass-producing pages with little value is called scaled content abuse. If you use AI to help draft, edit and fact-check everything, and add what only you know. Our guide to [using AI to write website content](/blog/use-ai-to-write-website-content) shows a workable process. Google also says the same SEO fundamentals apply to its [AI features](https://developers.google.com/search/docs/appearance/ai-features) such as AI Overviews, and our guide to [getting recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search) covers AI assistants beyond Google.",
      },
      { type: "h2", id: "links", text: "Links: earn trust from other sites" },
      {
        type: "p",
        text: "Links from other websites help Google discover your pages and are one of the signals it uses to judge how trusted and useful they are. Quality beats quantity: one link from a respected local newspaper, industry association or supplier is worth more than many from unrelated directories.",
      },
      {
        type: "ul",
        items: [
          "**Get listed where your customers look:** industry associations, your chamber of commerce and reputable local or trade directories.",
          "**Create things worth citing:** original guides, local data, checklists, tools or a price guide others will reference.",
          "**Use your relationships:** suppliers, partners and organizations you sponsor or volunteer with often list partners.",
          "**Avoid link schemes:** buying links that pass ranking credit, large-scale link exchanges and automated link building all break Google's spam policies.",
        ],
      },
      {
        type: "p",
        text: "Our guide to [how to get backlinks](/blog/how-to-get-backlinks) goes through safe tactics in detail.",
      },
      { type: "h2", id: "local-seo", text: "Local SEO: rank on Google in your area" },
      {
        type: "p",
        text: "If customers find you by searching for a service in their area, the map results (the local pack) can matter as much as your website's position. Google says local ranking is based mainly on [relevance, distance and prominence](https://support.google.com/business/answer/7091): how well your profile matches the search, how far you are from the searcher, and how well known your business is, which Google says draws on information such as links to your business and how many reviews you have. You can't change distance, so work on the other two:",
      },
      {
        type: "ul",
        items: [
          "**Claim and complete your Google Business Profile:** the right primary category, accurate hours, service areas, photos and a description in plain words. Our [Google Business Profile setup guide](/blog/google-business-profile-setup) walks through every field.",
          "**Keep your business details consistent:** the same name, website and contact details on your site, your profile and the directories you're listed in.",
          "**Earn a steady flow of genuine reviews and reply to them.** Here's [how to get more Google reviews](/blog/how-to-get-more-google-reviews) without breaking Google's rules.",
          "**Give each service a useful page on your website,** so Google has something relevant to match local searches to.",
        ],
      },
      {
        type: "p",
        text: "Our [local SEO guide](/blog/local-seo-guide) covers each step in more depth.",
      },
      { type: "h2", id: "wordpress-sites", text: "If your site runs on WordPress" },
      {
        type: "p",
        text: "WordPress handles most technical basics well, and an SEO plugin adds titles, descriptions, sitemaps and structured data without code. Our [WordPress SEO guide](/blog/wordpress-seo-guide) covers the settings, plugins and checks specific to WordPress, so we won't repeat them here.",
      },
      { type: "h2", id: "measure-progress", text: "Measure progress and keep improving" },
      {
        type: "ol",
        items: [
          "**Watch Search Console's Performance report monthly.** Track clicks, impressions and average position for the pages that matter to your business.",
          "**Improve pages that are almost there.** Queries where you average positions 8 to 20 are often the quickest wins: improve the content, the title and internal links to those pages.",
          "**Track what visitors do.** Use [Google Analytics 4](/blog/google-analytics-4-guide) to see whether search visitors call, book or buy.",
          "**Refresh important pages.** Update facts, prices and examples when they change, and say when you did.",
          "**Be patient.** Changes can take weeks to be recrawled and longer to show in rankings. Judge progress over months, and watch for broad [core updates](/blog/google-november-2026-core-update) before reacting to a sudden drop.",
        ],
      },
      { type: "h2", id: "how-long-to-rank", text: "How long does it take to rank on Google?" },
      {
        type: "p",
        text: "There's no fixed timeline, and Google doesn't give one. Its [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) says every change takes some time to be reflected: “Some changes might take effect in a few hours, others could take several months,” and suggests waiting a few weeks before judging whether a change helped.",
      },
      {
        type: "p",
        text: "In practice, how long it takes depends on how competitive the search is, how established your site is and how much better your page is than what already ranks. A specific, low-competition search (a niche service in your town) can move within weeks of a page being indexed. A broad, competitive term on a new site with few links usually takes many months of steady work, and may not be realistic at all at first. That's why the plan below starts with specific searches and builds from there.",
      },
      { type: "h2", id: "first-30-days", text: "A realistic ranking plan for a small business" },
      {
        type: "p",
        text: "If all of this feels like a lot, do it in this order. Each week builds on the one before, and none of it needs paid tools.",
      },
      {
        type: "ol",
        items: [
          "**Week 1, foundations:** verify your site in Search Console, submit your sitemap, check that your important pages are indexed, and confirm the whole site loads over HTTPS and works on a phone.",
          "**Week 2, research:** list the 10 to 20 searches your best customers would make. Group them by intent and decide which existing page answers each one, or which page is missing.",
          "**Week 3, on-page fixes:** rewrite the titles, headings and opening paragraphs of your most important pages so each one clearly answers its search. Add internal links between related pages.",
          "**Week 4, trust and reach:** complete your Google Business Profile if you serve a local area, ask recent customers for honest reviews, and get listed with one or two associations or partners that genuinely know your business.",
          "**Every month after:** check Search Console, improve the pages closest to page one, and publish or update one genuinely useful page.",
        ],
      },
      {
        type: "p",
        text: "Write down what you changed and when. When rankings move weeks later, a simple log tells you what worked, and stops you from undoing a good change too early.",
      },
      { type: "h2", id: "common-mistakes", text: "Common SEO mistakes" },
      {
        type: "ul",
        items: [
          "**Trying to rank for broad terms first.** Specific, intent-matched topics are where new sites can win.",
          "**Writing for search engines instead of people.** Repeating keywords makes pages worse and can count as keyword stuffing.",
          "**Many thin pages instead of a few useful ones.** City pages with only the town name swapped are doorway pages in Google's eyes.",
          "**Blocking Google by accident.** A leftover noindex tag or robots.txt rule from development can hide a whole site.",
          "**Buying links or “guaranteed rankings”.** As Google says, [no one can guarantee a #1 ranking on Google](https://developers.google.com/search/docs/fundamentals/do-i-need-seo).",
          "**Ignoring mobile and speed.** Most visitors arrive on phones; a slow, awkward page loses them.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How can I check my Google ranking for free?" },
      {
        type: "p",
        text: "Use the Performance report in Google Search Console. It shows the searches your site appears for, with clicks, impressions, click-through rate and average position, for each query and each page. It's free, it comes from Google's own data, and unlike searching yourself, it isn't skewed by your location or search history.",
      },
      { type: "h3", text: "Why is my position in Search Console different from what I see in Google?" },
      {
        type: "p",
        text: "Search Console's position is an average across every search where your site appeared, for every searcher, location and device. When you search yourself you see one result set personalized to you. Both are real; Search Console is the better guide to how you rank overall.",
      },
      { type: "h3", text: "How long does it take to rank on Google?" },
      {
        type: "p",
        text: "There's no fixed timeline. Google's [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) says some changes take effect in a few hours and others take several months. Specific, low-competition searches can move within weeks; competitive terms usually take months of steady work on content, technical health and links. Anyone who promises a fixed timeline or a guaranteed position is guessing.",
      },
      { type: "h3", text: "Can I pay Google to rank higher?" },
      {
        type: "p",
        text: "No. Google says it doesn't accept payment to crawl a site more often or rank it higher in organic results. You can pay for Google Ads, which appear in labeled ad positions, but that doesn't change your organic ranking.",
      },
      { type: "h3", text: "Do I need to submit my website to Google?" },
      {
        type: "p",
        text: "Google finds most sites on its own by following links, but submitting a sitemap in Google Search Console helps it discover your pages sooner and shows you which ones are indexed. You can also use the URL Inspection tool to request indexing for an important new page.",
      },
      { type: "h3", text: "What is the most important ranking factor?" },
      {
        type: "p",
        text: "Google uses many signals and doesn't publish a ranked list. In practice, the foundation is being indexable and having the page that best answers the search, with links, page experience and, for local searches, relevance, distance and prominence building on that. Focus on being the most helpful result for specific searches your customers make.",
      },
      { type: "h3", text: "Does blogging help SEO?" },
      {
        type: "p",
        text: "It can, when each post answers a real question your customers search for and links to your relevant service pages. Posting for the sake of posting doesn't help; a few genuinely useful articles beat many thin ones.",
      },
      { type: "h2", id: "get-help", text: "Want help ranking on Google?" },
      SEO_SHOT,
      {
        type: "p",
        text: "You can do everything in this guide yourself. If you'd rather hand it off, our [SEO services](/seo) cover keyword research, on-page and technical SEO, Google Business Profile optimization and monthly reporting. We use white-hat methods only and, like Google says, we don't promise rankings.",
      },
    ],
  },
];
