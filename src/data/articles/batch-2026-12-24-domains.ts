/**
 * One article published 2026-12-24 (Domains).
 *
 *   · what-is-a-domain-name
 *                         "what is a domain name", "what is a domain",
 *                         "domain name meaning", "parts of a domain name",
 *                         "how does a domain name work", "do you own a domain
 *                         name" (estimated targets, volumes not verified). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Beginner explainer: the parts
 *                         of a name (subdomain, second-level, TLD), how DNS
 *                         turns a name into an IP address, who does what
 *                         (ICANN, registry, registrar, you), why you register
 *                         rather than own outright, domain vs website vs
 *                         hosting vs email, cost in general terms, and how to
 *                         get one.
 *
 * Linked, not repeated:
 *   - how-much-does-a-domain-name-cost (all pricing detail; no price quoted
 *     here), how-to-buy-a-domain-name (the purchase steps, verification
 *     email, transfer restriction), how-to-choose-a-domain-name,
 *     how-to-check-if-a-domain-name-is-good, tld-comparison-guide,
 *     domain-vs-hosting (the deeper side-by-side), dns-records-explained,
 *     nameservers-explained, dns-propagation-explained,
 *     subdomain-vs-subdirectory, what-happens-when-a-domain-expires,
 *     keep-control-of-your-domain, whois-privacy-protection,
 *     how-to-get-a-free-domain-name, setup-business-email,
 *     what-is-web-hosting, where-is-my-domain-registered,
 *     connect-domain-to-website; tutorials set-up-subdomain, point-your-domain.
 *
 * External facts (checked 2026-12-24):
 *   - ICANN's role: icann.org/resources/pages/what-2012-02-25-en — "ICANN
 *     coordinates these unique identifiers across the world", "draws up
 *     contracts with each registry", "runs an accreditation system for
 *     registrars", "doesn't control content on the Internet".
 *   - Registration term "typically between one and 10 years", renew before
 *     it expires or risk losing it: icann.org/resources/pages/
 *     renew-domain-name-2018-12-07-en. The article says "typically" and "for
 *     .com and similar extensions up to ten years", and tells readers to
 *     check per extension (country extensions vary).
 *   - .com registry manager is VeriSign Global Registry Services:
 *     iana.org/domains/root/db/com.html. TLD types Generic / Country Code in
 *     the IANA Root Zone Database: iana.org/domains/root/db.
 *   - 13 root name servers operated by 12 independent organisations:
 *     root-servers.org (instance count deliberately not quoted, it changes).
 *   - Labels 63 characters or less; letters, digits and hyphens:
 *     rfc-editor.org/rfc/rfc1035 (sections 2.3.1 and 3.1).
 *   - 203.0.113.10 is from a documentation-only address range, used as a
 *     fictional example.
 *
 * Serverlys facts and where they come from:
 *   - Domain search checks the registry, renewal rate shown before you pay:
 *     src/app/(en)/domain-name/_content.ts and page.tsx.
 *   - Free WHOIS privacy where the registry permits; no hosting needed to
 *     register; annual hosting plans include a free domain for the first
 *     year; registrations generally not refundable: src/data/faqs.ts,
 *     src/data/tlds.ts (FREE_WITH_HOSTING .com/.net/.org/.info).
 *   - Routes used: /domain-name, /tld, /whois-lookup, /transfer-domain,
 *     /dns-propagation-checker, /business-email, /hosting, /support — all
 *     exist in src/app/(en).
 * No prices quoted or invented; no competitor named or disparaged; no
 * invented stats. Example business names (harborloaf.com) are fictional.
 */
import type { Article } from "./types";

export const batch20261224Domains: readonly Article[] = [
  {
    slug: "what-is-a-domain-name",
    title: "What is a domain name? A plain-English guide for beginners",
    seoTitle: "What is a domain name? A beginner's guide (2026)",
    description:
      "What a domain name is, its parts, how DNS turns it into an IP address, who runs the system, why you register rather than own it, and how to get one.",
    category: "Domains",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "Every website you have ever visited has one, and every business email address ends in one. Yet when you go to set up your own, the words pile up fast: registrar, registry, TLD, DNS, nameserver, hosting. It is easy to buy the wrong thing, or to pay for something you already had.",
      },
      {
        type: "p",
        text: "This guide explains what a domain name actually is, how its parts fit together, what happens in the second between typing it and seeing a page, who is in charge of the whole system, and what you need to do to get one of your own. Where we already have a detailed guide on a topic, we link to it instead of repeating it.",
      },
      { type: "h2", id: "what-is-a-domain-name", text: "What is a domain name?" },
      {
        type: "p",
        text: "A domain name is the human-readable address of a website or email system on the internet, such as `harborloaf.com`. It stands in for the numeric IP address of the server behind it, so people can type a memorable name instead of a string of numbers.",
      },
      {
        type: "p",
        text: "Think of it like a contact name in your phone. You tap \"Mom\" and the phone dials the number saved under it. You type a domain, and the internet looks up the number saved under that name. If the number changes (say you move to a new host), you update the entry and everyone still reaches you by the same name.",
      },
      {
        type: "callout",
        title: "The one-sentence version",
        text: "A domain name is a name you register for a set period that points visitors and email to the servers you choose. It is not the website itself, and it is not the hosting.",
      },
      { type: "h2", id: "parts-of-a-domain-name", text: "The parts of a domain name" },
      {
        type: "p",
        text: "A domain name is read from right to left, from the most general part to the most specific. Each part between the dots is called a label. Take `shop.harborloaf.com`:",
      },
      {
        type: "table",
        head: ["Part", "In the example", "What it is", "Who controls it"],
        rows: [
          ["Top-level domain (TLD)", "`.com`", "The extension at the end", "A registry, under contract with ICANN or a national authority"],
          ["Second-level domain", "`harborloaf`", "The name you choose and register", "You, while the registration is active"],
          ["Subdomain", "`shop`", "An optional prefix you create yourself", "You, in your DNS settings, at no extra cost"],
        ],
      },
      { type: "h3", text: "Top-level domain (the extension)" },
      {
        type: "p",
        text: "The TLD is the part after the last dot. The [IANA Root Zone Database](https://www.iana.org/domains/root/db) lists every one, sorted into types. The two you will meet most are **generic** TLDs such as .com, .net, .org and newer ones like .store or .studio, and **country-code** TLDs such as .us, .ca or .uk, which are tied to a country and sometimes have eligibility rules. Which one to pick is a whole decision of its own; our [.com vs .net vs .co guide](/blog/tld-comparison-guide) covers it, and the [domain extensions page](/tld) lists every extension Serverlys sells.",
      },
      { type: "h3", text: "Second-level domain (your name)" },
      {
        type: "p",
        text: "This is the part you actually choose: your business name, a short brand, or a descriptive phrase. Under the DNS standard, [RFC 1035](https://www.rfc-editor.org/rfc/rfc1035), each label can be **up to 63 characters**, made of letters, digits and hyphens. In practice, shorter is better. Our guides on [how to choose a domain name](/blog/how-to-choose-a-domain-name) and [how to check if a domain name is good](/blog/how-to-check-if-a-domain-name-is-good) walk through the naming decisions.",
      },
      { type: "h3", text: "Subdomain (the optional prefix)" },
      {
        type: "p",
        text: "Once you have registered `harborloaf.com`, you can create as many subdomains as you like, such as `shop.harborloaf.com`, `book.harborloaf.com` or `mail.harborloaf.com`, and point each one somewhere different. You do not register or pay for them separately. Even `www` is technically a subdomain. See [subdomain vs subdirectory](/blog/subdomain-vs-subdirectory) for when to use one, and the [set up a subdomain tutorial](/tutorials/set-up-subdomain) for the steps.",
      },
      {
        type: "callout",
        title: "Domain name vs URL",
        text: "A URL is the full address of one page, such as `https://www.harborloaf.com/menu`. The domain name is just the `harborloaf.com` part. The `https://` is the protocol and `/menu` is the path to a page on the site.",
      },
      { type: "h2", id: "how-domain-names-work", text: "How a domain name turns into a website: DNS in plain English" },
      {
        type: "p",
        text: "Computers on the internet find each other by IP address, a number such as `203.0.113.10`. The **Domain Name System (DNS)** is the worldwide directory that converts names into those numbers. When you type `harborloaf.com` into a browser, this happens, usually in a fraction of a second:",
      },
      {
        type: "ol",
        items: [
          "**Your device asks a resolver.** That is a DNS service run by your internet provider, your company or a public provider. If it looked the name up recently, it answers from memory and the process stops here.",
          "**The resolver asks a root server.** The root servers know where every TLD is handled. According to [root-servers.org](https://root-servers.org/), there are 13 root server identities, run by 12 independent organizations, with many copies spread around the world.",
          "**The root points to the TLD servers.** For a .com name, those are the servers run by the .com registry.",
          "**The TLD servers point to your nameservers.** The registry knows which nameservers you (or your registrar) set for `harborloaf.com`.",
          "**Your nameservers give the final answer.** They hold your DNS records: the A record with the website's IP address, MX records for email, and so on.",
          "**The browser connects to that IP address,** and the hosting server sends back the website.",
        ],
      },
      {
        type: "p",
        text: "Here is what the answer looks like if you ask for it yourself from a terminal (the address shown is a documentation example):",
      },
      {
        type: "code",
        lang: "shell",
        code: "$ dig +short harborloaf.com A\n203.0.113.10\n\n$ dig +short harborloaf.com NS\nns1.example-dns.net.\nns2.example-dns.net.",
      },
      {
        type: "p",
        text: "Two practical consequences follow. First, a domain only does something useful once its DNS records point somewhere; a freshly registered name with no records just fails to load. Second, because resolvers cache answers, a change you make can take a while to be seen everywhere. Our guides to [DNS records](/blog/dns-records-explained), [nameservers](/blog/nameservers-explained) and [DNS propagation](/blog/dns-propagation-explained) go deeper, and the [DNS propagation checker](/dns-propagation-checker) shows what resolvers around the world currently see.",
      },
      { type: "h2", id: "who-runs-domain-names", text: "Who runs domain names: ICANN, registries, registrars and you" },
      {
        type: "p",
        text: "Four parties are involved in every domain name. Knowing who does what saves a lot of confusion when something goes wrong.",
      },
      {
        type: "table",
        head: ["Who", "What they do", "Example"],
        rows: [
          ["ICANN", "Coordinates the system, contracts with registries, accredits registrars", "Sets rules such as transfer and contact-verification policies"],
          ["Registry", "Operates one TLD and keeps the master list of names in it", "The .com registry is run by VeriSign"],
          ["Registrar (or reseller)", "Sells registrations to the public and manages them for you", "The company whose cart you checked out in"],
          ["Registrant", "The person or business the name is registered to", "You"],
        ],
      },
      { type: "h3", text: "ICANN" },
      {
        type: "p",
        text: "ICANN is a nonprofit that, in its [own words](https://www.icann.org/resources/pages/what-2012-02-25-en), coordinates the internet's unique identifiers, \"draws up contracts with each registry\" and \"runs an accreditation system for registrars\". It does not sell domains, and it says plainly that it \"doesn't control content on the Internet\". So ICANN is not who you call about a website problem or a billing question.",
      },
      { type: "h3", text: "Registry" },
      {
        type: "p",
        text: "Each TLD has one registry operator that keeps the authoritative database of every name under it. For .com, the [IANA record](https://www.iana.org/domains/root/db/com.html) lists VeriSign Global Registry Services as the manager. You normally never deal with a registry directly; it sells through registrars, and its price to them is part of what you pay.",
      },
      { type: "h3", text: "Registrar" },
      {
        type: "p",
        text: "A registrar is the shop. It checks availability with the registry, takes your payment, submits the registration and gives you a control panel for renewals, DNS, privacy and transfers. Some companies, including many hosting providers, sell registrations as a reseller of an accredited registrar; the day-to-day experience is the same for you. If you are not sure who your domain is registered with, a [WHOIS lookup](/whois-lookup) shows the Registrar line, and [where is my domain registered](/blog/where-is-my-domain-registered) explains how to read it.",
      },
      { type: "h3", text: "Registrant: you" },
      {
        type: "p",
        text: "The registrant is whoever is named as the holder of the domain. That is the person or business with the right to renew, change and transfer it. Make sure it is you or your company, not a web designer, a former employee or an agency. Our guide to [keeping control of your domain](/blog/keep-control-of-your-domain) lists the settings worth checking.",
      },
      { type: "h2", id: "do-you-own-a-domain", text: "Do you own a domain name, or rent it?" },
      {
        type: "p",
        text: "Closer to rent. You register a domain for a fixed term and must renew it to keep it. ICANN describes it this way: once registered, [\"it's yours for the period of time you registered, which is typically between one and 10 years\"](https://www.icann.org/resources/pages/renew-domain-name-2018-12-07-en), and you have to renew it before it expires or risk losing it.",
      },
      {
        type: "p",
        text: "While the registration is active, the name is yours, not the registrar's: nobody else can register it, you decide where it points, and you can move it to another registrar. What you cannot do is pay once and keep it forever. For .com and similar generic extensions you can register or renew up to about ten years ahead; many country-code extensions allow less, so check the extension you want before you plan around a long term.",
      },
      {
        type: "callout",
        title: "The closest thing to permanent",
        text: "Register for several years, keep auto-renew on with a valid card, and keep your account email current. If a domain does lapse, there is usually a short grace period, then it can be lost. Read [what happens when a domain expires](/blog/what-happens-when-a-domain-expires) once so you know the timeline.",
      },
      { type: "h2", id: "domain-vs-website-vs-hosting-vs-email", text: "Domain vs website vs hosting vs email" },
      {
        type: "p",
        text: "These four are often sold together, which is why they get mixed up. They are separate things, and you can buy each from a different company if you want to.",
      },
      {
        type: "table",
        head: ["Thing", "What it is", "Analogy"],
        rows: [
          ["Domain name", "The registered name, plus the DNS that says where it points", "Your street address"],
          ["Website", "The pages, images and code people see", "The shop itself: shelves, signs, stock"],
          ["Hosting", "The always-on server that stores the website and sends it to visitors", "The building the shop rents"],
          ["Email", "Mailboxes that send and receive mail at your domain", "The mailbox at that address"],
        ],
      },
      {
        type: "p",
        text: "A domain on its own shows nothing. A website with hosting but no domain is only reachable by an awkward temporary address. And `you@harborloaf.com` only works once the domain's MX records point to an email service. For the full comparison, see [domain vs hosting](/blog/domain-vs-hosting) and [what is web hosting](/blog/what-is-web-hosting); for email, see [how to set up business email](/blog/setup-business-email).",
      },
      {
        type: "quote",
        text: "Changing hosts or email providers does not mean changing your domain. You keep the name and update where it points.",
      },
      { type: "h2", id: "what-does-a-domain-cost", text: "What does a domain name cost?" },
      {
        type: "p",
        text: "In general terms, a standard name in a common extension is a modest yearly fee, and you pay it every year you keep the name. Three things move the price: the extension (some newer and country extensions cost far more), whether the name is a **premium** name priced higher by the registry, and the difference between a discounted first year and the regular **renewal** price.",
      },
      {
        type: "p",
        text: "We have a whole guide to [how much a domain name costs](/blog/how-much-does-a-domain-name-cost), with the fees broken down and real prices, so we will not repeat it here. Two quick tips: compare renewal prices rather than first-year offers, and check whether privacy protection is included. At Serverlys, WHOIS privacy is free wherever the registry allows it, and annual hosting plans include a free domain for the first year (see [how to get a free domain name](/blog/how-to-get-a-free-domain-name) for the catches to watch for anywhere).",
      },
      { type: "h2", id: "how-to-get-a-domain-name", text: "How to get a domain name" },
      {
        type: "p",
        text: "Getting a domain takes minutes. In short:",
      },
      {
        type: "ol",
        items: [
          "**Pick a short list of names** that are easy to say and spell.",
          "**Search availability** with a domain search that checks the registry, such as the [Serverlys domain search](/domain-name).",
          "**Choose the extension,** usually .com if you can get it.",
          "**Check the renewal price** before you pay, not just the first year.",
          "**Register it in your own account** with accurate contact details and an email you will keep.",
          "**Click the verification email** your registrar sends, so the domain is not suspended.",
          "**Point it somewhere:** your hosting, a website builder, or an email service.",
        ],
      },
      {
        type: "p",
        text: "Our step-by-step guide to [how to buy a domain name](/blog/how-to-buy-a-domain-name) covers each of those in detail, including what to do when the name you want is already taken. Once you have it, [connecting a domain to a website](/blog/connect-domain-to-website) and the [point your domain tutorial](/tutorials/point-your-domain) show how to make it load your site.",
      },
      {
        type: "callout",
        title: "You do not need hosting to register a domain",
        text: "You can register a name on its own, keep it for later, or use it just for email. Many people register their name first so nobody else takes it, then build the website when they are ready.",
      },
      { type: "h2", id: "beginner-mistakes", text: "Common beginner mistakes" },
      {
        type: "ul",
        items: [
          "**Thinking the domain is the website.** Registering a name does not build or host anything; it just reserves the address.",
          "**Letting someone else register it for you,** so their name is on the registration and you cannot move or renew it without them.",
          "**Leaving auto-renew off** and losing the name a year later.",
          "**Paying for subdomains.** You create them yourself in DNS for free once you own the main name.",
          "**Answering unsolicited renewal letters.** Look-alike invoices from companies you never used are a known scam; see [domain renewal scams](/blog/domain-renewal-scams).",
          "**Publishing your home address** because privacy protection was not on. See [WHOIS privacy protection](/blog/whois-privacy-protection).",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is a domain name the same as a website?" },
      {
        type: "p",
        text: "No. The domain is the address; the website is the content at that address, stored on hosting. You can have a domain with no website, and you can move a website to a new host while keeping the same domain.",
      },
      { type: "h3", text: "Can two businesses have the same domain name?" },
      {
        type: "p",
        text: "Not the exact same one. Each full name, such as `harborloaf.com`, can only be registered to one holder at a time. A different extension, like `harborloaf.net`, is a separate domain that someone else could hold.",
      },
      { type: "h3", text: "How long can I register a domain for?" },
      {
        type: "p",
        text: "Typically one to ten years at a time, depending on the extension, according to ICANN. After that you renew it. Some country-code extensions have shorter maximum terms.",
      },
      { type: "h3", text: "What is the difference between a registrar and a registry?" },
      {
        type: "p",
        text: "The registry runs one extension, such as .com, and keeps the master list of names in it. The registrar is the company that sells you the registration and manages it on your behalf. You deal with the registrar; the registrar deals with the registry.",
      },
      { type: "h3", text: "Can I move my domain to another company later?" },
      {
        type: "p",
        text: "Yes. Domains can be transferred between registrars, usually with an authorization code from your current one, after any initial transfer restriction has passed. The [domain transfer guide](/blog/domain-transfer-guide) explains the steps.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "If you are ready to claim a name, search it on the [Serverlys domain search](/domain-name) to see availability and the renewal rate before you pay. If you already own a domain elsewhere, you can [transfer it to Serverlys](/transfer-domain) or simply point it at Serverlys [hosting](/hosting) and [business email](/business-email). Questions about your own setup? Ask us through [support](/support) by email or chat.",
      },
    ],
  },
];
