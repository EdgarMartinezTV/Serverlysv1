/**
 * One article published 2026-12-20 (Domains), trending topic.
 *
 *   · new-gtld-2026-round
 *                         "new gtld 2026", "icann new gtld round", "new domain
 *                         extensions 2026", "icann 2026 round applications",
 *                         "when will new domain extensions be available",
 *                         "do I need to register my business name in new
 *                         domain extensions", "brand tld" (estimated targets,
 *                         volumes not verified). The question is the first H2
 *                         and is answered in its first two sentences. Covers:
 *                         what happened (window, Reveal Day, String
 *                         Confirmation Day, objections period), what ICANN has
 *                         and has NOT published about when names go on sale,
 *                         brand TLDs, sunrise / Trademark Clearinghouse /
 *                         claims, whether a small business needs defensive
 *                         registrations, how to watch strings in your
 *                         industry, scam warning, why .com and country
 *                         endings still matter.
 *
 * Linked, not repeated:
 *   - tld-comparison-guide (which extension to choose today),
 *   - how-to-choose-a-domain-name, how-to-buy-a-domain-name,
 *     how-much-does-a-domain-name-cost (first-year vs renewal pricing),
 *   - domain-renewal-scams (fake "someone is registering your name" emails),
 *   - keep-control-of-your-domain (account ownership, locks),
 *   - domain-name-seo (extension and ranking in depth),
 *   - redirect-one-domain-to-another (pointing defensive names at the main site).
 *
 * External facts (all checked 2026-12-20):
 *   - Application window 30 April to 12 August 2026; Reveal Day 7 October
 *     2026 with 1,615 applications, 333 brand, 16 community, 15 self-identified
 *     geographic, 21 IDN, North America 864; String Confirmation Day set for
 *     17 November 2026; the 2012 round added more than 1,200 new gTLDs:
 *     icann.org/resources/press-material/release-2026-10-07-en
 *   - String Confirmation Day: 1,606 applications proceeding (nine withdrawn
 *     since Reveal Day), 152 applicants switched to a replacement string,
 *     226 contention sets holding 705 applications; comments considered if
 *     submitted before 16 March 2027; objections (string confusion, legal
 *     rights, limited public interest, community) to be filed by 16 March
 *     2027; singular/plural notifications within 30 days; all confirmed
 *     applications move to String Evaluation; ICANN has not yet confirmed
 *     dates for the Prioritization Draw, String Evaluation results or later
 *     stages:
 *     icann.org/en/announcements/details/icann-confirms-2026-round-applications-input-and-objections-period-begins-updated-17-11-2026-en
 *   - Applicant Guidebook V3-2026.10.07
 *     (newgtldprogram.icann.org/sites/default/files/documents/new-gtld-program-2026-round-applicant-guidebook-current-en.pdf):
 *     Prioritization Draw "expected to be held on a to-be-determined date in
 *     the first half of 2027" (1.2.2.5); evaluations, contracting and
 *     delegation estimated to continue "through approximately 30 June 2030"
 *     (fees section); root zone growth capped at approximately five percent
 *     per month, roughly 75 Temporary Delegations per month initially
 *     (2.5 and the name-collision section); .Brand TLDs = only the registry
 *     operator, its affiliates or trademark licensees are registrants (Spec 13
 *     s9.3, quoted in the closed-generics section); .Brand applicants must
 *     supply Trademark Clearinghouse SMD files (7.3.3).
 *   - Sunrise / Claims: Start-Date Sunrise at least 30 days, End-Date Sunrise
 *     at least 60 days; Claims for at least the first 90 days of General
 *     Registration; Spec 13 (.Brand) TLDs not required to run a Sunrise:
 *     icann.org/en/contracted-parties/registry-operators/rights-protection-mechanisms/trademark-clearinghouse-rights-protection-mechanism-requirements-frequently-asked-questions-25-10-2019-en
 *     (ICANN published a February 2026 draft update of the TMCH requirements
 *     for the 2026 round, still under review, so the article says "current
 *     rules" and does not claim the 2026 numbers are final.)
 *   - TMCH "to facilitate the sunrise services and trademark claims services":
 *     icann.org/en/contracted-parties/registry-operators/services/rights-protection-mechanisms-and-dispute-resolution-procedures
 *   - Google treats new gTLDs like .com/.org; keywords in a TLD give no
 *     advantage; .BRAND gets no extra weight:
 *     developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level
 *   NOT stated (unverified on icann.org): which strings were applied for,
 *   who applied, any launch date for a specific string, the evaluation fee
 *   as advice to readers, third-party tallies of strings.
 *
 * Serverlys facts and where they come from:
 *   - Domain search at /domain-name; "500+ domain extensions at checkout":
 *     src/app/(en)/domain-name/_content.ts (HERO.stats).
 *   - /tld lists every extension with first-year and renewal price side by
 *     side: src/app/(en)/tld/page.tsx (26 entries in src/data/tld-catalog.ts;
 *     no count quoted in text).
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor named, no invented stats. Example names are
 * fictional.
 */
import type { Article } from "./types";

export const batch20261220Domains: readonly Article[] = [
  {
    slug: "new-gtld-2026-round",
    title: "ICANN's 2026 round of new domain endings: what small businesses should do",
    seoTitle: "ICANN 2026 new gTLD round: what businesses should do",
    description:
      "ICANN confirmed 1,606 applications for new domain endings on 17 November 2026. What that means, when they might go on sale, and whether you need to act.",
    category: "Domains",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "For the first time since 2012, ICANN, the non-profit that coordinates the internet's naming system, has opened the door to a new batch of domain endings. On 17 November 2026 it [confirmed 1,606 applications](https://www.icann.org/en/announcements/details/icann-confirms-2026-round-applications-input-and-objections-period-begins-updated-17-11-2026-en) for new generic top-level domains (gTLDs): the part after the last dot, like .com, .shop or .online. Some are words, some are cities, and hundreds are company names that big brands want to run for themselves.",
      },
      {
        type: "p",
        text: "If you own a small business, you may already be getting emails about it, some honest and some not. This guide explains what actually happened, what ICANN has and has not said about when these endings go on sale, and the short list of things worth doing now.",
      },
      {
        type: "h2",
        id: "what-is-the-2026-round",
        text: "What is ICANN's 2026 new gTLD round, and do you need to do anything?",
      },
      {
        type: "p",
        text: "The 2026 round is ICANN's process for letting organisations apply to create and run brand-new domain endings, and the applications are now being evaluated. For almost every small business the answer today is: nothing to buy yet, but keep your main domain safe, watch for endings in your industry, and ignore anyone pressuring you to pay now.",
      },
      {
        type: "p",
        text: "None of the applied-for endings can be registered today. They first have to pass ICANN's evaluations, objections, contracting and technical checks, and ICANN has not published a date for when the first one will open to the public.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "1,606 applications for new domain endings are moving through ICANN's evaluation. You cannot buy any of them yet and no launch date has been published. Make sure your main domain is renewed and in your own account, decide whether one or two endings matter for your industry, and check them again in 2027. If you hold a registered trademark, the Trademark Clearinghouse is how you get early access (sunrise) and alerts. Treat any \"someone is registering your name\" email as a sales pitch until proven otherwise.",
      },
      { type: "h2", id: "what-happened", text: "What happened in 2026: the timeline so far" },
      {
        type: "p",
        text: "The round has moved through four public milestones this year. Each one is published on ICANN's own site:",
      },
      {
        type: "table",
        head: ["Date", "What happened", "Source"],
        rows: [
          ["30 April to 12 August 2026", "Application window. Companies, communities and governments submitted applications for the endings they want to run.", "[ICANN press release](https://www.icann.org/resources/press-material/release-2026-10-07-en)"],
          ["7 October 2026", "Reveal Day. ICANN published every applied-for string and applicant: 1,615 applications, 333 of them for brand endings.", "[ICANN press release](https://www.icann.org/resources/press-material/release-2026-10-07-en)"],
          ["October 2026", "Replacement period. 152 applicants switched to an alternate string, often to get out of a fight with another applicant.", "[ICANN announcement](https://www.icann.org/en/announcements/details/icann-confirms-2026-round-applications-input-and-objections-period-begins-updated-17-11-2026-en)"],
          ["17 November 2026", "String Confirmation Day. Final list: 1,606 applications proceed. Community input and objections open; all confirmed applications move to String Evaluation.", "[ICANN announcement](https://www.icann.org/en/announcements/details/icann-confirms-2026-round-applications-input-and-objections-period-begins-updated-17-11-2026-en)"],
          ["By 16 March 2027", "Deadline for comments that evaluators will consider and for formal objections.", "[ICANN announcement](https://www.icann.org/en/announcements/details/icann-confirms-2026-round-applications-input-and-objections-period-begins-updated-17-11-2026-en)"],
          ["First half of 2027 (date not set)", "Prioritization Draw, which sets the order applications are processed in.", "[Applicant Guidebook](https://newgtldprogram.icann.org/sites/default/files/documents/new-gtld-program-2026-round-applicant-guidebook-current-en.pdf), section 1.2.2.5"],
        ],
      },
      {
        type: "p",
        text: "A few numbers help put it in proportion. At Reveal Day, North America accounted for 864 of the applications, the largest share of any region. After the replacement period, 705 applications sat in 226 \"contention sets\": groups of applicants that want the same or confusingly similar ending, where only one can win. For comparison, ICANN says the previous round, in 2012, added [more than 1,200 new gTLDs](https://www.icann.org/resources/press-material/release-2026-10-07-en). That round is where endings like .shop, .online and .app came from.",
      },
      { type: "h2", id: "when-can-you-buy", text: "When can you actually buy a new ending?" },
      {
        type: "p",
        text: "Not yet, and nobody can honestly give you a date. On String Confirmation Day ICANN said it has [not yet confirmed dates](https://www.icann.org/en/announcements/details/icann-confirms-2026-round-applications-input-and-objections-period-begins-updated-17-11-2026-en) for the Prioritization Draw, the String Evaluation results or the start of the later evaluations, and will announce them when it can.",
      },
      {
        type: "p",
        text: "What ICANN has published is the shape of the road ahead. An application has to get through, roughly in this order:",
      },
      {
        type: "ol",
        items: [
          "**String Evaluation**: checks for geographic names, similarity to existing endings, name-collision risk (whether the ending is already used inside private networks) and other safeguards.",
          "**Objections and comments**: open until 16 March 2027.",
          "**The Prioritization Draw**, expected in the first half of 2027, which decides the processing order.",
          "**Applicant and application evaluation**, plus **contention resolution** where several applicants want the same ending.",
          "**Contracting** with ICANN, then **delegation**: the ending is added to the internet's root zone.",
          "**The registry's own launch**: usually a sunrise period for trademark holders first, then general availability for everyone.",
        ],
      },
      {
        type: "p",
        text: "Two details in the [Applicant Guidebook](https://newgtldprogram.icann.org/sites/default/files/documents/new-gtld-program-2026-round-applicant-guidebook-current-en.pdf) explain why this will be gradual. First, the number of endings in the root zone should not grow by more than about five percent per month, so new endings arrive in waves, not all at once. Second, ICANN estimates that evaluations, contracting and delegation for the round will continue through approximately 30 June 2030. Some endings will open well before that; others, especially contested ones, will take longer. And brand endings, as the next section explains, will never be open to you at all.",
      },
      {
        type: "callout",
        title: "About \"pre-registration\"",
        text: "Some sellers take pre-orders for endings that do not exist yet. A pre-order is a request, not a registration. Until the registry launches, nobody owns a name in that ending, the price is not set, and the ending itself may never be approved. Do not pay for one expecting a guarantee.",
      },
      { type: "h2", id: "brand-tlds", text: "Brand TLDs: why 333 applications are not for sale" },
      {
        type: "p",
        text: "333 of the applications are for **brand endings**: a company applying to run its own name as an ending, the way some large brands have done since 2012. Under the brand rules in ICANN's registry agreement (Specification 13), only the registry operator, its affiliates or its trademark licensees can register names in a brand ending. To qualify, an applicant has to back its application with records from the Trademark Clearinghouse, the trademark database described below.",
      },
      {
        type: "p",
        text: "So if a company you know applied for its name, you will not be able to buy anything in that ending. It is effectively a private address space for that company's own sites. Running one is a large, multi-year commitment, which is why the applicants are mostly big companies rather than local businesses.",
      },
      {
        type: "p",
        text: "Does having one help search ranking? No. Google has said its systems [treat new gTLDs like other gTLDs](https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level) such as .com and .org, that keywords in an ending give no advantage or disadvantage, and that brand endings get no extra weight. More on extensions and SEO in our [domain name SEO guide](/blog/domain-name-seo).",
      },
      {
        type: "h2",
        id: "defensive-registration",
        text: "Do you need to register your business name in every new ending?",
      },
      {
        type: "p",
        text: "No. With 1,606 applications, registering your name everywhere would be expensive and pointless for a small business, and every name you add is another renewal to remember. The practical approach is to protect the endings a customer could realistically confuse with you, and nothing else.",
      },
      {
        type: "p",
        text: "A sensible rule of thumb:",
      },
      {
        type: "ul",
        items: [
          "**Your main domain comes first.** Make sure it is on auto-renew, in an account you control, with a current email address. That protects your business far more than any new ending. Our guide to [keeping control of your domain](/blog/keep-control-of-your-domain) covers the checks.",
          "**Consider an ending that names your exact trade**, if one launches and your name in it could pass for you. A bakery called Harbor Loaf might care about a baking-related ending; it does not need every city or hobby ending.",
          "**Your local or country ending**, if you sell mainly in one country and do not already hold it.",
          "**Skip the rest** unless your name is a famous brand or you have already seen people impersonate you.",
        ],
      },
      {
        type: "p",
        text: "If you do pick up an extra name, point it at your main site with a permanent redirect so it works for you instead of sitting idle: see [how to redirect one domain to another](/blog/redirect-one-domain-to-another). And compare the renewal price, not just the first year, because newer endings are often discounted only up front. [How much a domain costs](/blog/how-much-does-a-domain-name-cost) explains why.",
      },
      { type: "h2", id: "trademark-clearinghouse", text: "Trademark Clearinghouse, sunrise and claims, explained" },
      {
        type: "p",
        text: "If your business name is a **registered trademark**, ICANN's rights protection system gives you two tools when new endings launch. Both run through the Trademark Clearinghouse (TMCH), whose purpose, in ICANN's words, is [to facilitate the sunrise services and trademark claims services](https://www.icann.org/en/contracted-parties/registry-operators/services/rights-protection-mechanisms-and-dispute-resolution-procedures).",
      },
      {
        type: "table",
        head: ["Tool", "What it does", "Minimum length under current ICANN rules"],
        rows: [
          ["Sunrise period", "Before a new ending opens to the public, trademark holders recorded in the TMCH can register names that match their mark", "At least 30 days (start-date sunrise) or 60 days (end-date sunrise)"],
          ["Trademark Claims", "When someone tries to register a name matching your recorded mark, they see a warning; if they go ahead, you are notified", "At least the first 90 days of general registration"],
        ],
      },
      {
        type: "p",
        text: "The figures come from ICANN's [Trademark Clearinghouse requirements FAQ](https://www.icann.org/en/contracted-parties/registry-operators/rights-protection-mechanisms/trademark-clearinghouse-rights-protection-mechanism-requirements-frequently-asked-questions-25-10-2019-en), which also notes that brand endings are not required to run a sunrise at all. ICANN has published a draft update of these requirements for the 2026 round, so check the final version before the endings you care about launch.",
      },
      {
        type: "p",
        text: "Is it worth it for a small business? Recording a mark in the TMCH costs money and needs renewing, and it only works for registered trademarks, not for a business name you simply use. It makes the most sense if your name is distinctive, already registered as a trademark, and likely to be targeted. For a local service business with a common name, a calendar reminder to check new endings is usually enough. If a name is registered in bad faith later, dispute procedures such as the UDRP still exist; that is a conversation for a trademark lawyer.",
      },
      { type: "h2", id: "watch-your-industry", text: "How to watch for endings relevant to your industry" },
      {
        type: "p",
        text: "You do not need a paid monitoring service to keep an eye on this. ICANN publishes the applications itself:",
      },
      {
        type: "ol",
        items: [
          "Open ICANN's [Application Publication and Statistics site](https://newgtldprogram-aps.icann.org/) and search for words connected to your trade, your city and your business name.",
          "Note the endings that matter and who applied. If several applicants want the same one, it is in a contention set and will probably take longer.",
          "If an application genuinely affects you, for example it would confuse your customers or infringe your trademark, the comment forum and formal objection routes are open until 16 March 2027. Objections must be on specific grounds (string confusion, legal rights, limited public interest or community) and filed by someone with standing; for anything formal, get legal advice.",
          "Set a reminder to check again when ICANN announces the Prioritization Draw and String Evaluation results in 2027, and again before each relevant ending's sunrise.",
        ],
      },
      {
        type: "p",
        text: "Expect unsolicited emails during all of this. A common pitch says another company is about to register your name in a new ending or a foreign country and you must buy it today. That pressure is the tell. Our guide to [domain renewal scams](/blog/domain-renewal-scams) shows how these emails are built and how to check them.",
      },
      { type: "h2", id: "com-still-matters", text: "Why .com and country endings still matter" },
      {
        type: "p",
        text: "New endings add choice, not a replacement. For most small businesses the best domain is still the one customers can say out loud, spell after hearing it once and type without thinking, and for most audiences that is a .com or the local country ending. A new ending can be a good fit when it describes your business clearly and the .com is gone, or as a short, memorable second address. It is rarely a reason to move a domain that already works.",
      },
      {
        type: "p",
        text: "If you are choosing a name right now, there is no reason to wait for the 2026 round. Hundreds of endings are already on sale. Our [TLD comparison guide](/blog/tld-comparison-guide) walks through the main options, [how to choose a domain name](/blog/how-to-choose-a-domain-name) covers the naming rules, and [how to buy a domain name](/blog/how-to-buy-a-domain-name) goes through checkout step by step.",
      },
      {
        type: "p",
        text: "You can search more than 500 extensions with the Serverlys [domain search](/domain-name), which checks availability against the registry, and compare first-year and renewal prices side by side on the [domain extensions page](/tld). If you are not sure which endings are worth protecting for your business, ask us through [support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How many new domain endings were applied for in 2026?" },
      {
        type: "p",
        text: "ICANN published 1,615 applications on Reveal Day, 7 October 2026. After withdrawals, 1,606 applications were confirmed as proceeding on 17 November 2026. Some applications compete for the same ending, so the number of distinct new endings will be lower, and not every application will succeed.",
      },
      { type: "h3", text: "When will the first new endings from this round go live?" },
      {
        type: "p",
        text: "ICANN has not published a date. The Prioritization Draw that sets the processing order is expected in the first half of 2027, and ICANN estimates the whole round's evaluations, contracting and delegation will run through about mid-2030. Endings will launch one by one over that period.",
      },
      { type: "h3", text: "Can I apply for my own ending now?" },
      {
        type: "p",
        text: "No. The application window ran from 30 April to 12 August 2026 and is closed. ICANN has not opened a later window.",
      },
      { type: "h3", text: "Will a new ending help my Google ranking?" },
      {
        type: "p",
        text: "No. Google treats new gTLDs the same way as .com and .org, and keywords in the ending give no ranking advantage. What ranks is the site, not the extension.",
      },
      { type: "h3", text: "Someone emailed me saying my business name is being registered in a new ending. Should I pay?" },
      {
        type: "p",
        text: "Almost certainly not. None of the 2026-round endings can be registered yet, and urgency is the classic sign of a scam or a hard sell. If you hold a registered trademark, the Trademark Clearinghouse's claims service is the legitimate way to be warned when someone registers a matching name.",
      },
    ],
  },
];
