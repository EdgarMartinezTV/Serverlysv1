/**
 * One article published 2026-12-24 (Business).
 *
 *   · website-design-brief
 *                         "website design brief", "website brief template",
 *                         "how to write a website brief", "web design brief
 *                         example", "what to include in a website design
 *                         brief", "questions before hiring a web designer"
 *                         (all estimated targets, volumes not verified). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Covers what a brief is and
 *                         isn't, why it saves money and revision rounds, a
 *                         section-by-section template (business and goals,
 *                         audience, pages/sitemap, content and who writes it,
 *                         features, examples you like and why, brand assets,
 *                         domain/hosting/email access, budget range, timeline,
 *                         who approves, success measures), a copy-paste
 *                         one-page template, a filled-in example for a clearly
 *                         FICTIONAL business (Bramble & Birch Plant Studio,
 *                         brambleandbirch.example, every figure invented),
 *                         common mistakes and the questions to ask the
 *                         designer back (incl. ownership in writing).
 *
 * Linked, not repeated:
 *   - freelancer-vs-agency (who to hire)
 *   - website-cost-guide (what a site costs)
 *   - pages-every-small-business-website-needs (which pages)
 *   - small-business-website-examples (examples to borrow from)
 *   - write-an-about-page (About page copy)
 *   - how-to-price-your-services (prices to show on the site)
 *   - use-ai-to-write-website-content (drafting copy)
 *   - website-photos-with-your-phone (your own photos)
 *   - keep-control-of-your-domain (domain in your own name)
 *   - domain-vs-hosting (the difference, for the access section)
 *   - website-accessibility-checklist (accessibility detail)
 *   - first-week-after-launching-a-website (after launch)
 *
 * External facts (checked 2026-12-24):
 *   - U.S. Copyright Office Circular 30 "Works Made for Hire": ordinarily the
 *     author is the person who created the work; a commissioned work is a
 *     work made for hire only for an employee's regular duties or for certain
 *     listed types of work under an express written agreement signed by both.
 *     https://www.copyright.gov/circs/circ30.pdf
 *   - W3C WCAG 2.2 is a W3C Recommendation (12 December 2024) of testable
 *     guidelines for making web content accessible.
 *     https://www.w3.org/TR/WCAG22/
 *   - DOJ ADA web guidance (2022): Title III covers businesses open to the
 *     public, and the ADA's requirements apply to all goods and services a
 *     public accommodation offers, including online.
 *     https://www.ada.gov/resources/web-guidance/
 *
 * Serverlys facts and where they come from:
 *   - /website-design route exists (src/app/(en)/website-design/). The
 *     process wording — start from the actions the site must drive, a written
 *     scope with page list and price before work starts, homepage and web
 *     style guide approved first, WordPress, analytics at launch, you own the
 *     site — is from src/app/(en)/website-design/_content.tsx (STEPS,
 *     PROMISES, FAQ). What every plan includes is designIncludes in
 *     src/data/design-plans.ts. No prices quoted.
 *   - /support route exists (src/app/(en)/support/); support is chat + email,
 *     no phone (none mentioned).
 *
 * No price quoted for any real business, no competitor disparaged, no
 * invented statistics, no legal advice beyond what the cited sources say.
 * Every dollar figure belongs to the labelled fictional example.
 */
import type { Article } from "./types";

export const batch20261224Business: readonly Article[] = [
  {
    slug: "website-design-brief",
    title: "How to write a website design brief (free template and example)",
    seoTitle: "Website Design Brief: Free Template + Example",
    description:
      "How to write a website design brief before hiring a designer: what to include, a copy-paste template, a filled-in example and the questions to ask back.",
    category: "Business",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "Most website projects that go over budget don't fail because the designer was bad. They drift because nobody wrote down, at the start, what the site was for, which pages it needed, who was writing the words and who had the final say. Each of those gaps turns into an email thread, an extra revision round or a change order later.",
      },
      {
        type: "p",
        text: "A design brief closes those gaps before any money changes hands. This guide explains what goes in one, section by section, gives you a one-page template you can copy, shows it filled in for a fictional business, and lists the questions to ask the designer once they've read it.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "A brief answers twelve questions: who you are and what the site must achieve, who it's for, which **pages** you need, who **writes the content**, which **features** it needs, sites you **like and why**, what **brand assets** you have, who controls the **domain, hosting and email**, your **budget range**, your **deadline**, who **approves** the work and how you'll **measure success**. One to three pages is plenty. Send the same brief to every designer you're considering so their quotes are comparable.",
      },
      { type: "h2", id: "what-is-a-website-design-brief", text: "What is a website design brief?" },
      {
        type: "p",
        text: "A website design brief is a short document, written by you before you hire anyone, that explains what your business does, what the new website has to achieve, who it's for and what you need built, along with your budget, deadline and who signs off. It gives a designer or agency enough information to quote accurately and design the right thing the first time.",
      },
      {
        type: "p",
        text: "It's worth separating the brief from two documents that come later. The **brief** is yours: your goals and constraints in plain language. The **proposal or scope of work** is the designer's answer: what they'll deliver, for how much and by when. The **contract** makes that scope binding. A good brief makes the other two faster to write and much harder to misunderstand.",
      },
      {
        type: "p",
        text: "You don't need design vocabulary to write one. \"I want people to book a workshop from their phone in under a minute\" is more useful to a designer than \"modern, clean and responsive,\" which describes almost every website.",
      },
      { type: "h2", id: "why-write-a-brief", text: "Why a brief saves money and revision rounds" },
      {
        type: "p",
        text: "Design projects are usually priced on the work the designer expects to do. Anything they can't predict, they either pad into the price or charge for later. A brief reduces both.",
      },
      {
        type: "ul",
        items: [
          "**Quotes you can compare.** If three designers read the same brief, the differences in their quotes reflect their approach and rates, not three different guesses about your project.",
          "**Fewer revision rounds.** Revision rounds often happen because the first design answered a question nobody asked. When your goals, audience and examples are written down, the first draft starts much closer.",
          "**No surprise extras.** Booking systems, online stores, extra pages and copywriting are the usual \"that wasn't included\" items. Listing them up front puts them in the price from day one.",
          "**A clear finish line.** Agreed pages, features and success measures tell everyone when the project is done.",
          "**Your own clarity.** Writing the brief forces decisions (which pages, which features, who writes) that you'd otherwise make in a hurry halfway through the project.",
        ],
      },
      {
        type: "p",
        text: "If you haven't decided who to hire yet, the brief helps there too. Our guide to [hiring a freelancer or an agency](/blog/freelancer-vs-agency) covers the trade-offs, and the [website cost guide](/blog/website-cost-guide) explains what drives the price, so your budget range is realistic before you send anything.",
      },
      { type: "h2", id: "brief-template-sections", text: "What to include: the brief, section by section" },
      {
        type: "p",
        text: "Work through these twelve sections in order. A sentence or a short list for each is often enough; detail matters most in pages, content and features, because those drive the price.",
      },
      { type: "h3", text: "1. Your business and the site's goals" },
      {
        type: "p",
        text: "Two or three sentences on what you sell, where and to whom. Then the most important part of the brief: the two or three actions the website must get visitors to take. Book an appointment, call, request a quote, buy, sign up. Rank them. Every layout decision a designer makes should trace back to this list. Add why you need a site now: new business, an outdated site, a new service, a site you can't edit.",
      },
      { type: "h3", text: "2. Your audience" },
      {
        type: "p",
        text: "Who visits, and what do they need to know before they act? Think about your two or three most common customers: what they search for, what questions they ask you on the phone or in person, what makes them hesitate, and whether they're mostly on a phone. Mention languages if you serve customers in more than one, and any accessibility needs you know about.",
      },
      { type: "h3", text: "3. Pages and sitemap" },
      {
        type: "p",
        text: "List every page you think you need, as a simple outline. Page count is one of the biggest drivers of design cost, so this is where accuracy pays. If you're unsure, start from our list of [pages every small business website needs](/blog/pages-every-small-business-website-needs) and cut or add from there. Mark which pages are must-haves for launch and which can come later.",
      },
      { type: "h3", text: "4. Content: who writes what" },
      {
        type: "p",
        text: "Content is where many website projects stall. For each page, say who provides the words and images: you, the designer, a copywriter or a mix. Be honest about your time. If you'll write it yourself, our guides to [writing an About page](/blog/write-an-about-page), [using AI to draft website content](/blog/use-ai-to-write-website-content) and [taking website photos with your phone](/blog/website-photos-with-your-phone) will help. Note any existing content that should carry over from an old site, including blog posts and pages that already get search traffic.",
      },
      { type: "h3", text: "5. Features" },
      {
        type: "p",
        text: "List anything the site needs to do, beyond displaying pages. Common examples for small businesses:",
      },
      {
        type: "ul",
        items: [
          "**Forms:** contact, quote request, job application, file upload.",
          "**Booking:** appointments, classes or rentals, and whether you already use a booking tool that has to be connected.",
          "**Online store:** roughly how many products, whether they have variations (sizes, colors), how you ship, and which payment methods you want.",
          "**Customer area:** logins, member content, downloads.",
          "**Integrations:** email newsletter signup, live chat, maps, reviews, [your CRM or accounting software](/custom-development).",
          "**Multiple languages**, a blog, an events calendar, a careers page.",
        ],
      },
      {
        type: "p",
        text: "For each feature, add one line on why you need it. \"Online booking, because most of our calls are people asking for a time slot\" tells a designer how prominent it should be. If a feature goes beyond what a plugin or off-the-shelf tool can do, flag it separately: that's [custom web development](/website-development) work, usually priced by the hour rather than in the design package.",
      },
      { type: "h3", text: "6. Examples you like, and why" },
      {
        type: "p",
        text: "Link three to five websites you like, and two you don't. The why is what makes this section useful: \"I like how the prices are visible on the services page,\" \"I like the big photos,\" \"I don't like that I have to scroll forever to find the phone number.\" Examples don't have to be in your industry. Our roundup of [small business website examples](/blog/small-business-website-examples) is a good place to start collecting.",
      },
      { type: "h3", text: "7. Brand assets" },
      {
        type: "p",
        text: "What do you already have? Logo files (ideally a vector version such as SVG, AI, EPS or PDF), brand colors, fonts, a style guide, photography, video, and any rules you follow. If you don't have a logo or the one you have doesn't work well on screens, say so: logo design is often a separate line in a quote. If your business name is still undecided, settle that first; [why your brand name matters](/blog/why-your-brand-name-matters) explains what to check.",
      },
      { type: "h3", text: "8. Domain, hosting and email access" },
      {
        type: "p",
        text: "Write down where your domain is registered, who has the login, where any current site is hosted, and where your business email lives. Waiting for these logins can hold up a launch. If the [difference between domain and hosting](/blog/domain-vs-hosting) is fuzzy, read that first. Make sure the domain is registered in your own name and account, not the designer's; [how to make sure your domain really belongs to you](/blog/keep-control-of-your-domain) shows you how to check. And flag your email specifically: changing a domain's DNS records during launch can interrupt email if nobody plans for it.",
      },
      { type: "h3", text: "9. Budget range" },
      {
        type: "p",
        text: "Give a range, not \"as cheap as possible\" and not nothing. Without a number, designers either guess or propose their standard package, and you can't compare. A range lets them tell you honestly what fits, what doesn't and what could be phased. Mention ongoing costs you expect to pay separately (hosting, domain renewal, maintenance) so nobody assumes they're included.",
      },
      { type: "h3", text: "10. Timeline" },
      {
        type: "p",
        text: "When do you need the site live, and why? A real deadline (a launch event, a seasonal rush, the old hosting expiring) is worth explaining, because it changes how a designer schedules your project. Mention dates when you're unavailable to give feedback. Delays often come from waiting on content and approvals, so be realistic about your own turnaround.",
      },
      { type: "h3", text: "11. Who approves" },
      {
        type: "p",
        text: "Name one person who gives final approval and collects everyone else's feedback. Three decision-makers sending separate, conflicting comments tend to make a project longer and more expensive. If a partner or manager has to sign off, involve them in the brief now, not at the final review.",
      },
      { type: "h3", text: "12. How you'll measure success" },
      {
        type: "p",
        text: "Pick a few things you can actually observe after launch: more quote requests through the form, more online bookings and fewer phone calls asking for availability, fewer \"do you offer X?\" emails, being able to update the site yourself. Ask for analytics to be set up at launch so you can see these numbers from day one.",
      },
      { type: "h2", id: "copy-paste-template", text: "A one-page brief template you can copy" },
      {
        type: "p",
        text: "Paste this into a document, replace the prompts with your answers and delete anything that doesn't apply.",
      },
      {
        type: "code",
        lang: "text",
        code: "WEBSITE DESIGN BRIEF — [Business name] — [Date]\n\n1. About us\n   What we do, where, for whom:\n   Why we need a new site now:\n   Top actions the site must drive (ranked): 1)      2)      3)\n\n2. Audience\n   Main customer types:\n   What they need to know before acting:\n   Mostly phone or desktop? Languages?\n\n3. Pages (mark MUST for launch / LATER)\n   - Home\n   - ...\n\n4. Content\n   Page | Words by | Photos by | Existing content to keep\n\n5. Features (and why)\n   Forms / booking / store / logins / integrations:\n\n6. Examples\n   Sites we like + why:\n   Sites we don't like + why:\n\n7. Brand assets we have\n   Logo (file types), colors, fonts, photos, style guide:\n\n8. Access\n   Domain registered at / login held by:\n   Current hosting:\n   Business email provider:\n\n9. Budget range: $_____ to $_____\n   Ongoing costs we expect separately:\n\n10. Timeline\n    Live by:       Because:\n    Dates we can't review:\n\n11. Decision-maker: [one name + email]\n\n12. Success looks like (3-6 months after launch):",
      },
      { type: "h2", id: "filled-in-example", text: "A filled-in example" },
      {
        type: "callout",
        title: "About this example",
        text: "**Bramble & Birch Plant Studio is a fictional business** invented for this article: a small plant shop that also runs weekend workshops. The domain, figures and dates are made up to show what a finished brief looks like. Use the structure, not the numbers.",
      },
      {
        type: "table",
        head: ["Section", "Bramble & Birch (fictional)"],
        rows: [
          ["About us", "Independent plant shop in a small town; sells houseplants and pots in store and runs weekend repotting and terrarium workshops. Current site is a one-page template we can't edit."],
          ["Top actions", "1) Book a workshop seat online. 2) Find opening hours and directions. 3) Join the email list for new-stock alerts."],
          ["Audience", "Local first-time plant owners, mostly on phones; gift buyers looking for workshop vouchers; a few local offices asking about plant care contracts."],
          ["Pages (launch)", "Home, Workshops (list + booking), Visit us, Plant care guides (blog), About, Contact. Later: Office plant care."],
          ["Content", "Owner writes About and workshop descriptions; designer edits for the web. Owner supplies phone photos of the shop; designer sources two or three licensed stock images if needed."],
          ["Features", "Workshop booking with payment and seat limits; gift vouchers; newsletter signup; map; no full online store yet (stock changes daily)."],
          ["Examples", "Likes: a bakery site with the next class dates on the homepage; a bookshop site with a big, friendly hours block. Dislikes: sites where booking opens in a confusing pop-up."],
          ["Brand assets", "Logo as a PNG only (needs a vector version); two brand greens; no set fonts."],
          ["Access", "Domain registered by the owner at their registrar (owner has login). Hosting comes with the old template builder. Email is a separate business email provider; must keep working during launch."],
          ["Budget range", "$2,500 to $4,000 for design and build (example figures); hosting and domain paid separately."],
          ["Timeline", "Live by March 1 for spring workshop season. Owner away February 10–14."],
          ["Decision-maker", "The owner (co-owner reviews the Workshops page only)."],
          ["Success", "Most workshop seats booked online instead of by phone; newsletter signups each week; owner can add new workshop dates without help."],
        ],
      },
      {
        type: "p",
        text: "Notice what this brief does well. The top action (book a workshop) is specific, so the designer knows the booking flow deserves the most attention. The online store is explicitly out of scope, with a reason, which avoids a costly assumption. The email warning protects something that matters more to the business than the website itself.",
      },
      { type: "h2", id: "common-mistakes", text: "Common brief mistakes" },
      {
        type: "ul",
        items: [
          "**Describing the look instead of the job.** \"Modern and clean\" gives a designer nothing to work with. Say what visitors must do and find.",
          "**No budget.** It feels safer to hide it, but it produces quotes you can't compare and proposals that don't fit.",
          "**Assuming the designer writes the content.** Many don't, or charge separately. Say who writes what.",
          "**Forgetting features until the end.** A booking system or store added after the design is approved can mean redesigning pages.",
          "**Examples without reasons.** Five links with no explanation leave the designer guessing which part you liked.",
          "**Several approvers with no lead.** Conflicting feedback burns through revision rounds quickly.",
          "**Ignoring accessibility.** The DOJ's [ADA guidance on web accessibility](https://www.ada.gov/resources/web-guidance/) says the ADA's requirements apply to all the goods and services a business open to the public offers, including online. Ask that the design follows [WCAG 2.2](https://www.w3.org/TR/WCAG22/), the W3C's published accessibility guidelines; our [website accessibility checklist](/blog/website-accessibility-checklist) covers the basics.",
          "**A 20-page brief.** Long briefs don't get read carefully. Keep it to what changes the design or the price.",
        ],
      },
      { type: "h2", id: "questions-to-ask-the-designer", text: "What to ask the designer back" },
      {
        type: "p",
        text: "A brief starts a conversation; it doesn't end one. Once a designer has read it, their questions tell you a lot about how they work. These are the ones to ask them:",
      },
      {
        type: "ol",
        items: [
          "**What's included in the price, and what isn't?** Ask for a written list of pages, features and deliverables, and how extra work is priced.",
          "**How many revision rounds are included,** and at what stage? Seeing the homepage design before the rest is built is a good sign.",
          "**Who owns the design and the site when it's done?** Ask for ownership in writing. The U.S. Copyright Office's [circular on works made for hire](https://www.copyright.gov/circs/circ30.pdf) explains that the person who creates a work is ordinarily its author, and that commissioned work only counts as \"made for hire\" in limited cases with a signed written agreement. Get the contract terms clear; a lawyer can advise on your situation.",
          "**What platform will it be built on,** and can I edit text, photos and pages myself afterwards?",
          "**Who writes the content and sources images?** Are stock images licensed for my use?",
          "**What happens to my domain, hosting and email?** Whose account is everything in, and how will email be protected at launch?",
          "**What does the timeline depend on?** Usually your content and feedback; ask what they need from you and when.",
          "**What happens after launch?** Bug fixes, training, maintenance, and what changes cost.",
          "**Is SEO part of the build?** Page titles, structure, speed, redirects from old pages if you're replacing a site.",
          "**What if I'm not happy with the first design?** Ask about the refund or cancellation terms before you pay a deposit.",
        ],
      },
      {
        type: "quote",
        text: "The best briefs are short, specific about what visitors should do, and honest about budget, content and who decides.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long should a website design brief be?" },
      {
        type: "p",
        text: "One to three pages for most small business sites. Spend your words on goals, pages, content and features, because those determine the design and the price. A designer can always ask follow-up questions.",
      },
      { type: "h3", text: "Should I include my budget in the brief?" },
      {
        type: "p",
        text: "Yes, as a range. It lets designers propose something that fits, tell you what could be phased, and give quotes you can compare. Without it, you'll get guesses.",
      },
      { type: "h3", text: "Is a design brief the same as a scope of work?" },
      {
        type: "p",
        text: "No. You write the brief to describe your needs. The designer replies with a proposal or scope of work that lists exactly what they'll deliver, at what price and by when. Read that scope against your brief before you sign.",
      },
      { type: "h3", text: "What if I don't know which pages or features I need?" },
      {
        type: "p",
        text: "Write down the actions you want visitors to take and the questions customers ask you most. A good designer can turn that into a page list. Our list of [pages every small business website needs](/blog/pages-every-small-business-website-needs) is a solid starting point.",
      },
      { type: "h3", text: "Should I send the same brief to every designer?" },
      {
        type: "p",
        text: "Yes. Identical briefs are the only way to compare quotes fairly. If one designer's questions reveal something you missed, update the brief and send the new version to everyone.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Copy the template, spend an hour filling it in, and share it with whoever else in your business has a say before it goes to any designer. If you're deciding what to charge on your new services page, [how to price your services](/blog/how-to-price-your-services) helps you get those numbers ready, and once the site is live, [your first week after launching a website](/blog/first-week-after-launching-a-website) covers what to check.",
      },
      {
        type: "p",
        text: "If you'd like us to read it, our [website design](/website-design) process starts from the same place a good brief does: the two or three actions your site has to drive. You get a written scope with your page list and price before any work starts, and you approve your custom homepage and web style guide before the rest is built. You can also send questions through [support](/support) first, with no commitment.",
      },
    ],
  },
];
