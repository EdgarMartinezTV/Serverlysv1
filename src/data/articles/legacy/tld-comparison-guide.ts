import type { Article } from "../types";

/*
 * Rewritten 2026-12-13 (slug kept): retargeted from ".com vs .io vs .co vs
 * .store" to ".com vs .net vs .co", with .io/.store/.ai and others kept as a
 * secondary section.
 *
 * Sources:
 *  - Registry facts: IANA root zone database pages for .com, .net (generic,
 *    VeriSign) and .co (country-code, MinTIC; redelegated to .CO Internet SAS
 *    2009-11-24 report, transferred to MinTIC 2020-09-04).
 *  - SEO: Google Search Central "Managing multi-regional and multilingual
 *    sites" lists .co, .io, .ai, .me and .tv among the ccTLDs Google treats as
 *    generic; Google Search Central blog 2015-07-21 on new gTLDs.
 *  - Wholesale prices: Domain Name Wire (2026-04-23 .com to $10.97 from
 *    Nov 1 2026; 2026-08-27 .net to $12.00 from Mar 1 2027).
 *  - Serverlys prices: data/tld-catalog.ts / data/tlds.ts and the screenshot
 *    /blog/plans/domain-prices.webp. .co, .ai, .app and .dev are NOT in those
 *    files or the screenshot; their prices were read from the live WHMCS feed
 *    (serverlys.com/feeds/domainpricing.php) on 2026-12-13 and are labelled
 *    with that date. /tld/co does not exist, so it is not linked.
 *  - WHOIS privacy free on every domain: data/faqs.ts.
 */
export const article: Article = {
  slug: "tld-comparison-guide",
  title: ".com vs. .net vs. .co: which domain extension is better?",
  seoTitle: ".com vs .net vs .co: Which Domain Extension Is Better?",
  description:
    ".com vs .net vs .co compared: history, what Google actually does with each, typo risk, real prices, and when .io, .store or another extension makes sense.",
  category: "Domains",
  published: "2026-07-12",
  updated: "2026-12-13",
  body: [
    {
      type: "p",
      text: "If the .com of your business name is taken, the next two extensions most people consider are .net and .co. All three work technically, all three can rank in Google, and none of them will make or break a business on its own. The differences are in what people remember, what they type by habit, and what you pay every year.",
    },
    {
      type: "p",
      text: "This guide compares the three on the things that matter in practice: where each came from, how Google treats them, typo risk, trust and price. It ends with when a different extension, such as .io or .store, is the better choice.",
    },
    {
      type: "callout",
      title: "The short version",
      text: ".com is the better choice for almost every business, because it is the extension people assume and type by default. .net is a reasonable second choice and costs about the same. .co is short and brandable, but it is a Colombian country code that people often mistype as .com, and it costs more than twice as much per year at Serverlys. Google treats all three as generic, so none has a built-in ranking advantage. If you choose .net or .co, try to own the .com too.",
    },
    { type: "h2", id: "at-a-glance", text: ".com vs .net vs .co at a glance" },
    {
      type: "table",
      head: ["", ".com", ".net", ".co"],
      rows: [
        ["Type", "Generic (gTLD)", "Generic (gTLD)", "Country code (ccTLD) for Colombia"],
        ["Introduced", "1985", "1985", "Delegated 1991; open worldwide since 2010"],
        ["Registry", "Verisign", "Verisign", "Colombia's Ministry of ICT (MinTIC)"],
        ["Who can register", "Anyone", "Anyone", "Anyone, no residency requirement"],
        ["Google treats it as", "Generic", "Generic", "Generic (listed by Google as a generic ccTLD)"],
        ["Typo risk", "Lowest: it is the default", "Moderate: people may type .com", "Highest: one letter short of .com"],
        ["Serverlys first year / renewal", "$17.95 / $20.95", "$18.95 / $23.95", "$42.95 / $51.95"],
        ["Best for", "Almost any business", "Tech, network and IT firms, or when .com is taken", "Start-ups and short brand names when .com is taken"],
      ],
    },
    { type: "h2", id: "dot-com", text: ".com: the default" },
    {
      type: "p",
      text: ".com was one of the original generic top-level domains, set out in [RFC 920](https://www.rfc-editor.org/rfc/rfc920) in 1984 and put into use in 1985. It was meant for commercial organizations, but it has long been open to anyone for any purpose. The [IANA root zone record](https://www.iana.org/domains/root/db/com.html) lists Verisign as its registry operator.",
    },
    {
      type: "p",
      text: "Its advantage is habit. When people hear a business name, they assume .com; when they type an address from memory, they reach for .com; email autocompletes and phone keyboards suggest it. That makes a .com the easiest domain to pass on by word of mouth. The downside is availability: short dictionary .com names are almost all registered, so new businesses often need two words or a qualifier.",
    },
    {
      type: "ul",
      items: [
        "**Choose .com if** a clear, short version of your name is available, even with an extra word such as hearthbakery.com.",
        "**Watch for** aftermarket prices on taken names, and the renewal price, which moves with Verisign's wholesale fee (raised from $10.26 to $10.97 a year on November 1, 2026, per [Domain Name Wire](https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/)).",
      ],
    },
    { type: "h2", id: "dot-net", text: ".net: the original alternative" },
    {
      type: "p",
      text: ".net was created alongside .com in 1985 for organizations involved in networking, such as internet providers. Like .com it is now open to anyone and is run by Verisign ([IANA record](https://www.iana.org/domains/root/db/net.html)). It is familiar to almost everyone, so it rarely looks odd, but it can read as \"the .com was taken\".",
    },
    {
      type: "p",
      text: "Its typo risk is moderate: some visitors will type .com out of habit and land on whoever owns it. Before choosing .net, look at what is on the .com of the same name. If it is a competitor or anything you would not want customers to see, pick a different name instead.",
    },
    {
      type: "ul",
      items: [
        "**Choose .net if** you are an IT, hosting, network or software business, or the .com is parked or unused and you can live with the overlap.",
        "**Watch for** the scheduled price change: Verisign announced a .net wholesale increase from $10.91 to $12.00 a year, effective March 1, 2027 ([Domain Name Wire](https://domainnamewire.com/2026/08/27/verisign-announces-net-price-increase/)), so expect registrar renewal prices to follow.",
      ],
    },
    { type: "h2", id: "dot-co", text: ".co: the short, brandable country code" },
    {
      type: "p",
      text: ".co is the country-code top-level domain for Colombia. It was delegated in 1991, opened to registrants worldwide in July 2010 and marketed as short for \"company\". The [IANA record](https://www.iana.org/domains/root/db/co.html) now lists Colombia's Ministry of Information and Communications Technologies as its manager. Anyone can register one; you do not need a presence in Colombia.",
    },
    {
      type: "p",
      text: "Its appeal is that more short names are available than on .com, and it still reads like a business. Its weakness is that it is exactly one letter short of .com. People who hear \"hearth dot co\" may type hearth.com, and email addresses at .co are easy to mis-send to .com, which can leak messages to whoever owns that domain. It also costs noticeably more than .com or .net every year.",
    },
    {
      type: "ul",
      items: [
        "**Choose .co if** you have a short brand that is unavailable on .com, your audience is used to start-up names, and you can register or redirect the matching .com.",
        "**Watch for** email typos (tell people \"dot c-o, no m\"), and price: at Serverlys a .co is $42.95 for the first year and $51.95 a year after, based on our live price list on 13 December 2026.",
      ],
    },
    { type: "h2", id: "seo", text: "Does the extension affect SEO?" },
    {
      type: "p",
      text: "Not directly. Google's documentation on [managing multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) says it treats any top-level domain in the root zone as generic unless it is a country code, and it lists a set of country codes it also treats as generic because they are widely used that way. That list includes .co, as well as .io, .ai, .me and .tv. So .com, .net and .co are all handled as generic: none is tied to a country and none ranks better because of its ending.",
    },
    {
      type: "p",
      text: "For newer extensions, Google said in 2015 that its systems treat them like other generic domains and that **keywords in a top-level domain give no advantage or disadvantage** in search ([Google Search Central blog](https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level)). True country codes are different: a domain like .ca or .de tells Google the site is aimed at that country, which helps there and limits reach elsewhere.",
    },
    {
      type: "p",
      text: "Where the extension can matter indirectly is behaviour: people are more likely to remember, type and click a domain that looks familiar. That is a branding effect, not a ranking rule. Our guide to [domain names and SEO](/blog/domain-name-seo) covers what does influence rankings.",
    },
    { type: "h2", id: "typo-risk", text: "Typo risk and lost traffic" },
    {
      type: "p",
      text: "Typo risk is the most practical difference between the three. Every time someone types your address or email from memory, there is a chance they reach for the default. In order of risk:",
    },
    {
      type: "ol",
      items: [
        "**.co**: the ending is a prefix of .com, so a single extra keystroke sends visitors and email elsewhere.",
        "**.net**: a different word, so fewer accidental slips, but habit still pulls people to .com.",
        "**.com**: lowest risk, because it is what people type anyway.",
      ],
    },
    {
      type: "p",
      text: "You can reduce the risk by registering the .com (and any common misspelling) and [redirecting it to your main domain](/blog/redirect-one-domain-to-another), by saying the full address clearly in ads and on the phone, and by printing it rather than relying on people to remember it.",
    },
    { type: "h2", id: "prices", text: "What each extension costs at Serverlys" },
    {
      type: "p",
      text: "Serverlys lists both the first-year price and the renewal price for every extension, and WHOIS privacy is free on every domain we register. .com and .net are among the cheapest to keep; .co, .io and .store cost several times more each year.",
    },
    {
      type: "image",
      src: "/blog/plans/domain-prices.webp",
      alt: "Serverlys domain extension price table with first-year and renewal prices, including .com $17.95 renewing at $20.95/yr, .net $18.95 at $23.95/yr, .org $19.95 at $24.95/yr, .io $80.95 at $95.95/yr and .store $75.95 at $75.95/yr.",
      w: 1408,
      h: 2271,
      caption: "Serverlys domain prices as shown on [serverlys.com/domain-name](/domain-name), December 2026. Prices in USD; check the page for current pricing.",
      href: "/domain-name",
    },
    {
      type: "table",
      head: ["Extension", "First year", "Renews at", "Note"],
      rows: [
        [".com", "$17.95", "$20.95/yr", "See [.com domains](/tld/com)"],
        [".net", "$18.95", "$23.95/yr", "See [.net domains](/tld/net)"],
        [".co", "$42.95", "$51.95/yr", "Live price list, 13 December 2026"],
        [".org", "$19.95", "$24.95/yr", "Non-profits and communities"],
        [".io", "$80.95", "$95.95/yr", "See [.io domains](/tld/io)"],
        [".store", "$75.95", "$75.95/yr", "See [.store domains](/tld/store)"],
      ],
    },
    {
      type: "p",
      text: "The full list of extensions is on the [domain extensions page](/tld). Prices on this page are standard registration prices; premium names are priced by the registry and labelled before checkout.",
    },
    { type: "h2", id: "other-extensions", text: "Other extensions worth considering: .io, .store, .ai and more" },
    {
      type: "p",
      text: "If none of the big three fits, a purpose-specific extension can be clearer than a compromised .com. The same rules apply: Google treats them as generic, so pick for your audience and budget, not for SEO.",
    },
    {
      type: "table",
      head: ["Extension", "What it signals", "Serverlys first year / renewal", "Consider it for"],
      rows: [
        [".io", "Tech and software (a British Indian Ocean Territory country code Google treats as generic)", "$80.95 / $95.95", "Developer tools, SaaS, games"],
        [".ai", "Artificial intelligence (Anguilla's country code, treated as generic)", "$279.90 for the two-year minimum term (live price list, 13 Dec 2026)", "AI products, if the budget allows"],
        [".store / .shop", "Retail and ecommerce", "$75.95 / $75.95 and $49.95 / $59.95", "Online shops, a store next to a main brand site"],
        [".org", "Non-profit, community, open source", "$19.95 / $24.95", "Charities, associations, projects"],
        [".app / .dev", "Apps and developers; both require HTTPS", "$23.95 / $28.95 and $20.95 / $24.95 (live price list, 13 Dec 2026)", "App landing pages, developer portfolios"],
        [".us / .eu", "A specific country or region, with eligibility rules", "$11.95 / $14.95 and $11.95 / $15.95", "Businesses serving only that market"],
      ],
    },
    {
      type: "p",
      text: "Country codes that carry eligibility rules, such as .us (a US connection) or .eu (residents and organizations in the EU and EEA), are worth reading up on before you buy; each [extension page](/tld) lists its rules.",
    },
    { type: "h2", id: "how-to-choose", text: "How to choose between .com, .net and .co" },
    {
      type: "ol",
      items: [
        "**Search the .com first.** If a clear version of your name is available, take it, even if you also register another extension.",
        "**If the .com is taken, look at what is on it.** A competitor, an active business or anything unsavoury is a reason to change the name, not just the extension.",
        "**Weigh audience against typo risk.** General consumers and older audiences default to .com hardest; tech audiences are comfortable with .co and .io.",
        "**Compare renewal prices over five years,** not the first-year price.",
        "**Check trademarks and social handles** for the name itself; our guide to [how to choose a domain name](/blog/how-to-choose-a-domain-name) walks through those steps.",
      ],
    },
    { type: "h2", id: "common-mistakes", text: "Common mistakes" },
    {
      type: "ul",
      items: [
        "**Choosing .co without owning the .com,** then losing visitors and email to whoever holds it.",
        "**Picking an extension for an SEO boost** that does not exist.",
        "**Ignoring the renewal price** of a premium-priced extension you will pay every year.",
        "**Using a true country code abroad,** such as .ca for a business selling worldwide, and being treated as local to that country.",
        "**Registering defensively in a designer's account** instead of your own; see [keep control of your domain](/blog/keep-control-of-your-domain).",
      ],
    },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "Is .com better than .net?" },
    {
      type: "p",
      text: "For most businesses, yes, because .com is what people assume and type by default. .net works well and costs about the same, but some visitors will type .com instead, so check who owns the .com of your name first.",
    },
    { type: "h3", text: "Is .co good for SEO?" },
    {
      type: "p",
      text: "It is neutral. Although .co is Colombia's country code, Google lists it among the country codes it treats as generic, so it is not tied to Colombia and ranks like any other generic domain.",
    },
    { type: "h3", text: "Does Google rank .com domains higher than other extensions?" },
    {
      type: "p",
      text: "No. Google treats generic extensions alike and has said keywords in a top-level domain give no advantage. Any edge .com has comes from people remembering and trusting it, not from the ranking system.",
    },
    { type: "h3", text: "Should I buy .com, .net and .co for my brand?" },
    {
      type: "p",
      text: "Owning your main domain plus the .com, if your main one is not .com, covers most of the risk. Extra extensions are optional defensive registrations; redirect them all to one primary domain.",
    },
    { type: "h3", text: "Can anyone register a .co domain?" },
    {
      type: "p",
      text: "Yes. Second-level .co domains have been open to registrants worldwide since 2010, with no requirement to live or trade in Colombia.",
    },
    { type: "h2", id: "next-steps", text: "Find your domain" },
    {
      type: "p",
      text: "Search your name across extensions at [serverlys.com/domain-name](/domain-name) and compare first-year and renewal prices on the [domain extensions page](/tld). If the .com you wanted is taken, our guide to [checking whether a domain name is good](/blog/how-to-check-if-a-domain-name-is-good) helps you decide whether an alternative is worth it.",
    },
  ],
};
