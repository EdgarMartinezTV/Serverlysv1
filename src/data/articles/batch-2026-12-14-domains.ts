/**
 * One article published 2026-12-14 (Domains).
 *
 *   · how-much-does-a-domain-name-cost
 *                         "how much does a domain name cost", "domain name
 *                         cost", "domain price per year", "domain renewal
 *                         price", "why is my domain renewal more expensive"
 *                         (estimated targets, volumes not verified). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Covers where the money goes
 *                         (registry fee + ICANN fee + registrar margin),
 *                         first-year vs renewal, why extensions differ,
 *                         registry-premium vs aftermarket names, transfer,
 *                         privacy, late-renewal and other extras, and how to
 *                         keep the total down.
 *
 * Linked, not repeated:
 *   - how-to-get-a-free-domain-name (the free-first-year routes and its
 *     3-year .com table; this article uses a 5-year example instead),
 *   - tld-comparison-guide (which extension to pick; its price table is not
 *     copied, only the screenshot is shared),
 *   - domain-renewal-scams, how-to-choose-a-domain-name,
 *     what-happens-when-a-domain-expires, whois-privacy-protection,
 *     domain-transfer-guide, how-to-read-hosting-renewal-pricing.
 *
 * External facts (all checked 2026-12-14):
 *   - ICANN registrar fee USD 0.20 per transaction/year for FY27: ICANN letter
 *     "registrar-fee-approved-fy27-30-07-2026-en.pdf" (itp.cdn.icann.org); the
 *     FY26 announcement (icann.org, 21 Jul 2025) says it is assessed on each
 *     annual increment of an add, renew or transfer. It is a gTLD fee, so the
 *     article says it applies to generic extensions like .com.
 *   - .com registry (Verisign) wholesale price raised from $10.26 to $10.97
 *     effective 1 November 2026, announced by Verisign 23 Apr 2026: Domain
 *     Name Wire, domainnamewire.com/2026/04/23/breaking-verisign-raising-
 *     wholesale-com-prices/ (Verisign's own release returned 403 to fetch).
 *   - The transfer-lock length is deliberately NOT stated: ICANN's revised
 *     Transfer Policy changes it and the effective date could not be
 *     confirmed from an official source.
 *
 * Serverlys facts and where they come from:
 *   - Prices: src/data/tlds.ts (allTlds; what /domain-name and the price table
 *     display) and src/data/tld-catalog.ts (register/transfer/renew); both
 *     agree, and the live WHMCS feed (serverlys.com/feeds/domainpricing.php)
 *     matched on 2026-12-14: .com $17.95 / transfer $20.95 / renew $20.95,
 *     .net $18.95/$23.95, .org $19.95/$24.95, .us $11.95/$14.95,
 *     .eu $11.95/$15.95, .io $80.95/$95.95, .store $75.95/$75.95,
 *     .online $50.95/$50.95, .host $170.95/$202.95.
 *   - Screenshot: public/blog/plans/domain-prices.webp (1408x2271), matches
 *     tlds.ts.
 *   - Free WHOIS privacy where the registry allows it: register-domain
 *     _content.ts, domain-name _content.ts, faqs.ts.
 *   - Premium names "labelled as premium before checkout", WHMCS cart is the
 *     authority: faqs.ts, domain-name _content.ts, tlds.ts header.
 *   - Free domain first year on yearly-or-longer hosting for .com/.net/.org/
 *     .info: tlds.ts FREE_WITH_HOSTING.
 *   - Transfer adds a year: transfer-domain/page.tsx.
 *   - Domains not refundable once registered: faqs.ts.
 * No competitor named or disparaged; no invented market averages.
 */
import type { Article } from "./types";

export const batch20261214Domains: readonly Article[] = [
  {
    slug: "how-much-does-a-domain-name-cost",
    title: "How much does a domain name cost? Registration, renewal and hidden extras",
    seoTitle: "How much does a domain name cost? (Real prices, 2026)",
    description:
      "What a domain name really costs per year: registration vs renewal, why extensions differ, the ICANN fee, premium names, transfers, privacy and extras to watch.",
    category: "Domains",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "Domain prices look simple until you compare two offers. One site advertises a name for a dollar, another asks twenty, and a third wants thousands for a name that seems no different. Then the renewal arrives and the cheap one costs more than you expected.",
      },
      {
        type: "p",
        text: "This guide explains what you actually pay for a domain name, year after year: where the money goes, why the first year is often cheaper than the rest, why some extensions cost five times more than others, and the extra charges worth checking before you buy.",
      },
      { type: "h2", id: "how-much-does-a-domain-name-cost", text: "How much does a domain name cost?" },
      {
        type: "p",
        text: "A standard domain name costs a yearly fee that depends mostly on its extension: at Serverlys a .com is **$17.95 for the first year and $20.95 a year to renew**, and most of the extensions we sell cost between about $12 and $60 a year. Names the registry treats as premium, and names you buy from their current owner, can cost far more.",
      },
      {
        type: "p",
        text: "A domain is never a one-off purchase. You rent the name one year (or more) at a time, so the price that matters most is the renewal price, multiplied by every year you plan to keep it.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "You pay a yearly fee made of the registry's wholesale price, a $0.20 ICANN fee on generic extensions, and the registrar's margin. First-year prices are often discounted, so always compare renewal prices. Extensions are priced by their registries, which is why .io costs several times more than .com. Premium and aftermarket names are priced individually. Check transfer, privacy and late-renewal fees before you buy, and keep auto-renew on.",
      },
      {
        type: "image",
        src: "/blog/plans/domain-prices.webp",
        alt: "Serverlys domain extension price table listing first-year and renewal prices: .com $17.95 then $20.95/yr, .net $18.95 then $23.95/yr, .org $19.95 then $24.95/yr, .us $11.95 then $14.95/yr, .io $80.95 then $95.95/yr, .store $75.95 then $75.95/yr and .host $170.95 then $202.95/yr.",
        w: 1408,
        h: 2271,
        caption: "Serverlys domain prices as shown on [serverlys.com/domain-name](/domain-name), December 2026. Prices in USD; check the page for current pricing.",
        href: "/domain-name",
      },
      { type: "h2", id: "where-the-money-goes", text: "Where the money goes" },
      {
        type: "p",
        text: "Every domain price is built from three parts. Most of it does not go to the company you buy from:",
      },
      {
        type: "ol",
        items: [
          "**The registry fee.** Each extension is run by a registry that keeps the master list of names and charges registrars a wholesale fee for every year of every name.",
          "**The ICANN fee.** For generic extensions such as .com, .net and .org, ICANN charges accredited registrars [$0.20 per domain per year](https://itp.cdn.icann.org/en/files/communications/registrar-fee-approved-fy27-30-07-2026-en.pdf) for registrations, renewals and transfers. Some registrars list it as a separate line at checkout; others include it in the price.",
          "**The registrar's margin.** What is left covers the registrar's costs: support, the control panel, DNS, privacy services, payment fees and profit.",
        ],
      },
      {
        type: "p",
        text: "For .com, the registry is Verisign. It raised its wholesale price from $10.26 to [$10.97 a year from November 1, 2026](https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/). As of December 2026, that means a registrar pays about **$11.17 a year** for every .com before any of its own costs:",
      },
      {
        type: "table",
        head: ["Part of a .com price", "Per year, as of December 2026"],
        rows: [
          ["Verisign registry fee", "$10.97"],
          ["ICANN fee", "$0.20"],
          ["Cost to the registrar before its own costs", "$11.17"],
        ],
      },
      {
        type: "p",
        text: "That is a useful reality check. A .com sold well below that is being sold at a loss, which the registrar has to win back somewhere, usually at renewal or through add-ons.",
      },
      { type: "h2", id: "registration-vs-renewal", text: "Why the first year costs less than renewal" },
      {
        type: "p",
        text: "Many registrars and hosts discount the first year to win the sale, then charge their regular price from year two. Nothing is wrong with that as long as the renewal price is shown clearly, but it means the advertised price says little about what the domain costs to own.",
      },
      {
        type: "p",
        text: "Our own prices work the same way on several extensions, and some are the same every year. Here is what a few cost at Serverlys, first year and renewal, and what that adds up to over five years:",
      },
      {
        type: "table",
        head: ["Extension", "First year", "Renews at", "Total over 5 years"],
        rows: [
          [".com", "$17.95", "$20.95/yr", "$101.75"],
          [".net", "$18.95", "$23.95/yr", "$114.75"],
          [".org", "$19.95", "$24.95/yr", "$119.75"],
          [".us", "$11.95", "$14.95/yr", "$71.75"],
          [".store", "$75.95", "$75.95/yr", "$379.75"],
          [".io", "$80.95", "$95.95/yr", "$464.75"],
        ],
      },
      {
        type: "p",
        text: "The pattern to watch for elsewhere is a very low first year paired with a high renewal. Over five years, a name that is fairly priced from the start can cost less than one advertised for almost nothing. The same habit applies to hosting: our guide to [reading renewal pricing](/blog/how-to-read-hosting-renewal-pricing) shows how to spot it.",
      },
      {
        type: "p",
        text: "A free domain with a hosting plan is the same idea: the first year is included, and you pay the normal renewal from year two. Our guide to [getting a free domain name](/blog/how-to-get-a-free-domain-name) explains the routes and what each really costs later.",
      },
      { type: "h2", id: "why-extensions-differ", text: "Why some extensions cost much more than others" },
      {
        type: "p",
        text: "The extension is the biggest single factor in the price, because each registry sets its own wholesale fee. In our own price list, standard prices run from $11.95 for a first year of .us or .eu to $202.95 a year to renew a .host. A few reasons for the spread:",
      },
      {
        type: "ul",
        items: [
          "**Demand and positioning.** Registries for newer or specialised extensions often price higher, aiming at fewer, more motivated buyers.",
          "**Country-code rules.** Country extensions are run under national policies, and some, such as .us and .eu, have eligibility rules. Some popular ones, like .io, are priced well above the classic generic extensions.",
          "**Registry price changes.** Registries can raise wholesale prices, within the limits of their agreements, and registrars pass the change on at renewal.",
        ],
      },
      {
        type: "p",
        text: "If you are still choosing an extension, compare them on more than price: our [.com vs .net vs .co guide](/blog/tld-comparison-guide) covers trust, typing and SEO, and the [domain extensions page](/tld) lists every one we sell.",
      },
      { type: "h2", id: "premium-and-aftermarket", text: "Premium domains and the aftermarket" },
      {
        type: "p",
        text: "Sometimes a name that shows as available comes with a much higher price, or a name that is taken is offered for sale. Those are two different things:",
      },
      {
        type: "table",
        head: ["", "Registry premium name", "Aftermarket name"],
        rows: [
          ["Who sets the price", "The registry, for short or keyword names it reserves", "The current owner, often through a marketplace or broker"],
          ["What you pay", "A premium registration fee, sometimes many times the standard price", "A one-off purchase price, plus any marketplace, escrow or transfer fees"],
          ["Renewal", "May renew at a premium rate every year: check before you buy", "Usually the normal renewal price for that extension at your registrar"],
          ["How you find it", "Labelled premium in the domain search or cart", "Listed for sale, or found through a lookup of a parked name"],
        ],
      },
      {
        type: "p",
        text: "At Serverlys, premium names are labelled as premium before checkout, and the cart shows the real price. The trap with registry premiums is the renewal: a name that costs a lot to register may also cost a lot every year after. If a name you want is taken, a [WHOIS lookup](/whois-lookup) shows whether it is registered and when it expires, but usually a slightly different name at a standard price is the better buy. Our guide to [choosing a domain name](/blog/how-to-choose-a-domain-name) has ideas.",
      },
      { type: "h2", id: "other-costs", text: "Other costs to check before you buy" },
      { type: "h3", text: "Privacy protection" },
      {
        type: "p",
        text: "Your contact details can appear in public registration records unless they are hidden. Some registrars charge a yearly fee for privacy; at Serverlys it is free on every extension whose registry allows it. Our guide to [WHOIS privacy](/blog/whois-privacy-protection) explains what it hides.",
      },
      { type: "h3", text: "Transfers" },
      {
        type: "p",
        text: "Moving a domain to another registrar usually costs one year at the new registrar's transfer price, and for most extensions that year is added to the registration, so it is not wasted. At Serverlys a .com transfer is $20.95, the same as a renewal. Registrars also restrict transfers for a period after a name is registered or moved. The [domain transfer guide](/blog/domain-transfer-guide) covers the steps.",
      },
      { type: "h3", text: "Late renewal and restore fees" },
      {
        type: "p",
        text: "Let a domain expire and the cost can jump. After a grace period, many names enter a redemption period where getting them back means paying a restore fee on top of the renewal, often far more than a normal year. After that, the name can be released for anyone to register. Read [what happens when a domain expires](/blog/what-happens-when-a-domain-expires) before it matters.",
      },
      { type: "h3", text: "Add-ons and bundles" },
      {
        type: "p",
        text: "Checkout pages often add extras: email, website builders, security add-ons, extra years. Some are useful, but each one adds to the yearly total. Look at the final renewal amount, not just the domain line.",
      },
      { type: "h3", text: "Refunds" },
      {
        type: "p",
        text: "Domain registrations are generally not refundable once registered, because the registry fee is paid immediately. That is standard across registrars, so check the spelling before you pay.",
      },
      { type: "h2", id: "save-money", text: "How to keep your domain costs down" },
      {
        type: "ul",
        items: [
          "**Compare the renewal price,** and the total over the years you plan to keep the name, not the first-year offer.",
          "**Pick a standard-priced extension** unless a specialised one is worth paying for every year.",
          "**Take the free first year** if you need hosting anyway. On Serverlys cloud, WordPress and [WooCommerce plans](/ecommerce-hosting) billed yearly or longer, a .com, .net, .org or .info domain is free for the first year.",
          "**Keep auto-renew on** and your card up to date, so you never pay a restore fee.",
          "**Ignore unexpected renewal notices** from companies you have never used. They are a common scam; see [domain renewal scams](/blog/domain-renewal-scams).",
          "**Do not buy every extension** of your name by reflex. Protect the ones people are likely to type, and let the rest go.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Judging a registrar by its first-year price.** The renewal is what you pay for as long as you own the name.",
          "**Not reading the premium renewal.** A registry premium name can be expensive every year, not just once.",
          "**Paying for privacy without checking** whether it is already included.",
          "**Registering the domain in someone else's account,** such as a designer's. You pay for it, but you do not control it.",
          "**Letting the card on file expire,** and finding out when the website goes offline.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How much does a domain name cost per year?" },
      {
        type: "p",
        text: "It depends on the extension and the registrar. At Serverlys, as of December 2026, a .com renews at $20.95 a year, a .net at $23.95 and a .org at $24.95, while specialised extensions such as .io cost more. Premium names are priced individually.",
      },
      { type: "h3", text: "Why is my domain renewal more expensive than the first year?" },
      {
        type: "p",
        text: "Many registrars discount the first year to win new customers and charge their regular price from the second year. Registries can also raise their wholesale prices, which registrars pass on at renewal. Compare renewal prices before you register so the second-year bill is not a surprise.",
      },
      { type: "h3", text: "What is the ICANN fee on a domain?" },
      {
        type: "p",
        text: "It is a fee ICANN charges accredited registrars for each year of a generic domain registration, renewal or transfer. As of December 2026 it is $0.20 per domain per year. Some registrars show it separately at checkout and others include it in the price.",
      },
      { type: "h3", text: "Can I buy a domain name forever?" },
      {
        type: "p",
        text: "No. Domain names are registered for a set term and must be renewed to keep them. You can register some extensions for several years at once, but there is no permanent purchase, so keep auto-renew on.",
      },
      { type: "h3", text: "Why do some domain names cost thousands of dollars?" },
      {
        type: "p",
        text: "Either the registry has marked the name as premium, usually because it is short or a common word, or someone already owns it and is selling it on the aftermarket. In both cases the price is set for that one name, not by the extension's standard price list.",
      },
      { type: "h3", text: "Does it cost money to transfer a domain?" },
      {
        type: "p",
        text: "Usually yes, the price of one year at the new registrar, but for most extensions that year is added to the registration, so you do not lose it. At Serverlys, as of December 2026, a .com transfer costs $20.95, the same as a renewal.",
      },
      { type: "h2", id: "find-your-domain", text: "Check the price of your domain" },
      {
        type: "p",
        text: "The fastest way to see what a name will cost, first year and renewal, is to search for it. Use the [Serverlys domain search](/domain-name) to check availability and prices across every extension we sell, or go straight to [register a domain](/domain-name). Already own one elsewhere? You can [transfer it to Serverlys](/transfer-domain) and keep the time you have already paid for.",
      },
    ],
  },
];
