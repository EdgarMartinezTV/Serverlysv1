/**
 * One article published 2026-12-19 (Domains).
 *
 *   · how-to-buy-a-domain-name
 *                         "how to buy a domain name", "how to buy a domain",
 *                         "buy a domain name step by step", "where to buy a
 *                         domain name", "how to buy a domain someone already
 *                         owns" (estimated targets, volumes not verified). The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Walks through the purchase in
 *                         order: pick the name, search, choose the extension,
 *                         compare first-year vs renewal, privacy, accurate
 *                         contact details and the verification email,
 *                         checkout, the first things to do afterwards (DNS,
 *                         auto-renew, the post-registration transfer
 *                         restriction), and buying a name that is taken.
 *
 * Linked, not repeated:
 *   - how-much-does-a-domain-name-cost (price breakdown, ICANN fee, premium vs
 *     aftermarket table: only one .com example is quoted here),
 *   - how-to-choose-a-domain-name (naming rules, trademarks, handles),
 *   - how-to-check-if-a-domain-name-is-good (the 10 checks),
 *   - tld-comparison-guide (which extension), whois-privacy-protection,
 *     connect-domain-to-website (DNS/nameserver steps), domain-renewal-scams,
 *     keep-control-of-your-domain (locks, account ownership),
 *     domain-transfer-guide, what-happens-when-a-domain-expires.
 *
 * External facts (all checked 2026-12-19):
 *   - Contact verification: ICANN 2013 Registrar Accreditation Agreement,
 *     Whois Accuracy Program Specification, section 1(f)(i) and following
 *     (icann.org/resources/pages/approved-with-specs-2013-09-17-en): within
 *     15 days of a registration, transfer or change of registrant, the
 *     registrar must verify the registrant's email by sending an email that
 *     needs an affirmative response; with no response it must verify manually
 *     or suspend the registration until verified. This is a gTLD (ICANN)
 *     rule, so the article says "generic extensions such as .com".
 *   - Transfer restriction: ICANN registrant FAQ
 *     (icann.org/resources/pages/name-holder-faqs-2017-10-10-en): "Your
 *     registrar may deny a transfer request if the domain name is within 60
 *     days of initial registration", same for 60 days after a previous
 *     transfer. The GNSO Transfer Policy Review final report
 *     (gnso.icann.org/sites/default/files/policy/2025/correspondence/
 *     tpr-team-to-gnso-council-04feb25.pdf-en.pdf) recommends a mandatory
 *     720-hour (30-day) restriction instead; no ICANN-published effective date
 *     was found, so the article says the period is being revised and does not
 *     give a date or claim the new number is in force.
 *
 * Serverlys facts and where they come from:
 *   - Domain search at /domain-name, /domain-name, /tld, /whois-lookup,
 *     /transfer-domain, /dns-propagation-checker: routes exist in src/app/(en).
 *   - Search asks the registry; "unknown" never means free; search hands off
 *     to the cart with the name prefilled; the cart is the authority on
 *     premium pricing: src/app/(en)/domain-name/_content.ts (STEPS).
 *   - Renewal shown at checkout before you pay; free privacy where the
 *     registry permits; point to Serverlys hosting, own nameservers or another
 *     provider: register-domain/_content.ts, src/data/faqs.ts.
 *   - .com $17.95 first year / $20.95 renewal: src/data/tlds.ts and
 *     src/data/tld-catalog.ts (same figures as the Dec 14 cost article).
 *     Screenshot public/blog/plans/domain-prices.webp (1408x2271).
 *   - Free first-year .com/.net/.org/.info with yearly-or-longer hosting:
 *     tlds.ts FREE_WITH_HOSTING; faqs.ts ("annual plans include a free
 *     domain for the first year").
 *   - Domains not refundable once registered; no hosting needed to register:
 *     faqs.ts.
 * No competitor named or disparaged; no invented stats; marketplace and broker
 * names deliberately left out. Example names are fictional.
 */
import type { Article } from "./types";

export const batch20261219Domains: readonly Article[] = [
  {
    slug: "how-to-buy-a-domain-name",
    title: "How to buy a domain name (step by step, without overpaying)",
    seoTitle: "How to buy a domain name: step by step (2026)",
    description:
      "How to buy a domain name in nine steps: search, pick the extension, compare renewal prices, privacy, the ICANN verification email, checkout and what to do next.",
    category: "Domains",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "Buying a domain name takes about ten minutes. Buying it well takes a little longer, because the decisions that cost money show up later: the renewal price, the account the name sits in, an email you forgot to click, a setting you never turned on.",
      },
      {
        type: "p",
        text: "This guide walks through the whole purchase in order, from the first search to the first things to do after you pay, plus what to do when the name you want already belongs to someone else.",
      },
      { type: "h2", id: "how-to-buy-a-domain-name", text: "How do you buy a domain name?" },
      {
        type: "p",
        text: "You buy a domain name by searching for it at a domain registrar (or a host that registers domains), adding the available name to the cart, entering your contact details and paying for one or more years. The name is then registered to you for that term, and you renew it to keep it.",
      },
      {
        type: "p",
        text: "That is the whole mechanism. Nobody buys a domain forever: you rent it a year or more at a time, so the steps below are as much about what happens in year two as about today.",
      },
      {
        type: "callout",
        title: "The nine steps at a glance",
        text: "1. Settle on the name. 2. Search availability. 3. Choose the extension. 4. Compare the first-year and renewal price. 5. Get privacy included. 6. Enter accurate contact details. 7. Check out in your own account. 8. Click the verification email. 9. Point the name somewhere, turn on auto-renew and note the transfer restriction.",
      },
      { type: "h2", id: "step-1-pick-the-name", text: "Step 1: settle on the name before you search" },
      {
        type: "p",
        text: "Searching first and deciding later is how people end up with a name the search tool suggested rather than one that fits. Come to the search with a short list of two or three names that are easy to say, easy to spell and clearly yours.",
      },
      {
        type: "p",
        text: "If you are still brainstorming, our guide to [choosing a domain name](/blog/how-to-choose-a-domain-name) covers naming rules and trademark checks, and [how to check if a domain name is good](/blog/how-to-check-if-a-domain-name-is-good) gives you ten quick tests to run on each finalist.",
      },
      { type: "h2", id: "step-2-search", text: "Step 2: search availability" },
      {
        type: "p",
        text: "Type the name into a domain search, such as the [Serverlys domain search](/domain-name). A good search asks the registry directly and gives one of three answers:",
      },
      {
        type: "table",
        head: ["Result", "What it means", "What to do"],
        rows: [
          ["Available", "Nobody has registered it", "Go ahead, or check a second extension first"],
          ["Registered", "Someone owns it", "Pick another name, or see the last section of this guide"],
          ["Unknown", "The registry did not answer in time", "Search again; never assume it is free"],
        ],
      },
      {
        type: "p",
        text: "If a name shows as available but with a much higher price, it is a premium name set by the registry. Its renewal may be high too, so read the price carefully before you add it.",
      },
      {
        type: "callout",
        title: "Do not sit on a search for weeks",
        text: "Domain names are first come, first served. If you have found the right one and it is available at a normal price, register it. Waiting does not get you a better deal.",
      },
      { type: "h2", id: "step-3-extension", text: "Step 3: choose the extension" },
      {
        type: "p",
        text: "The extension is the part after the dot. For most businesses the order of preference is simple:",
      },
      {
        type: "ul",
        items: [
          "**.com** if you can get it, because it is what people type by default.",
          "**Your country's extension** (such as .us or .co.uk) if you only serve one country, after checking its eligibility rules.",
          "**A specific extension** (such as .store or .studio) only when it reads naturally with the name and you accept its renewal price.",
        ],
      },
      {
        type: "p",
        text: "Our [.com vs .net vs .co guide](/blog/tld-comparison-guide) goes deeper, and the [domain extensions page](/tld) lists every extension we sell.",
      },
      { type: "h2", id: "step-4-compare-prices", text: "Step 4: compare the first-year and renewal price" },
      {
        type: "p",
        text: "This is where most people overpay. Many registrars discount the first year and charge their regular price from year two, so the number in the advert tells you little. Always find the **renewal price** and multiply it by the years you plan to keep the name.",
      },
      {
        type: "p",
        text: "At Serverlys, for example, a .com is $17.95 for the first year and $20.95 a year to renew, and the renewal rate is shown before you pay. Here is the full list as of December 2026:",
      },
      {
        type: "image",
        src: "/blog/plans/domain-prices.webp",
        alt: "Serverlys domain extension price table listing first-year and renewal prices: .com $17.95 then $20.95/yr, .net $18.95 then $23.95/yr, .org $19.95 then $24.95/yr, .us $11.95 then $14.95/yr, .io $80.95 then $95.95/yr, .store $75.95 then $75.95/yr and .host $170.95 then $202.95/yr.",
        w: 1408,
        h: 2271,
        caption: "Serverlys domain prices as of December 2026, from [serverlys.com/domain-name](/domain-name). Prices in USD; check the page for current pricing.",
        href: "/domain-name",
      },
      {
        type: "p",
        text: "Two quick ways to pay less: if you need hosting anyway, Serverlys cloud, WordPress and [WooCommerce store hosting](/ecommerce-hosting) plans billed yearly or longer include a free .com, .net, .org or .info for the first year; and skip add-ons you do not need at checkout. Our guide to [what a domain name costs](/blog/how-much-does-a-domain-name-cost) breaks down every fee.",
      },
      { type: "h2", id: "step-5-privacy", text: "Step 5: make sure privacy is included" },
      {
        type: "p",
        text: "When you register a name, your contact details go into public registration records unless they are masked. Privacy protection replaces them with substitute details so your home address, phone and email are not published.",
      },
      {
        type: "p",
        text: "Some registrars charge for it every year. At Serverlys it is free on every extension whose registry allows it. A few country extensions do not permit privacy at all, so check before you buy one. Our [WHOIS privacy guide](/blog/whois-privacy-protection) explains what it hides and what it does not.",
      },
      { type: "h2", id: "step-6-contact-details", text: "Step 6: enter accurate contact details" },
      {
        type: "p",
        text: "Privacy hides your details from the public, but the registrar still needs the real ones. Use your real name (or your business's legal name), a postal address and, most of all, an email address you will still read in five years. That email is how you receive renewal notices, transfer approvals and security alerts.",
      },
      {
        type: "p",
        text: "Avoid two common mistakes: using an email at the domain you are buying (it will not work until the domain is set up, and it fails the day the domain has a problem), and putting a designer's or employee's details in as the owner. The person listed as registrant is the person who controls the name.",
      },
      { type: "h2", id: "step-7-checkout", text: "Step 7: check out in your own account" },
      {
        type: "p",
        text: "Before you pay, read the cart line by line:",
      },
      {
        type: "ul",
        items: [
          "**Spelling.** Registrations are generally not refundable once made, because the registry fee is paid immediately. Read the name out loud.",
          "**Term.** One year is fine. Several years is fine too, if the multi-year price is the renewal price you expected.",
          "**Renewal amount.** The figure you will pay next year, not just today's.",
          "**Add-ons.** Email, builders and security extras can be useful, but each adds to the yearly bill.",
          "**Whose account it is.** The account you check out in is the account that controls the name. It should be yours or your business's, even if someone else is building the website.",
        ],
      },
      {
        type: "p",
        text: "You do not need hosting to buy a domain. You can register the name on its own and point it at a website later. At Serverlys the [domain search](/domain-name) hands the name straight to the cart, or you can start from [register a domain](/domain-name).",
      },
      { type: "h2", id: "step-8-verification-email", text: "Step 8: click the verification email" },
      {
        type: "p",
        text: "Shortly after you buy a generic extension such as .com, .net or .org, you should receive an email asking you to confirm your contact details. Click it. Under ICANN's [registrar agreement](https://www.icann.org/resources/pages/approved-with-specs-2013-09-17-en), registrars must verify the registrant's email within **15 days** of a new registration, a transfer or a change of owner. If nobody responds, the registrar has to verify the details another way or **suspend the domain** until they are verified.",
      },
      {
        type: "p",
        text: "A suspended domain stops resolving, so your website and email go offline. If you do not see the message, check spam for an email from your registrar and ask its support to resend it. Be careful with lookalikes: a real verification email comes from the registrar you just paid, never asks for card details, and matches the domain you bought. Unsolicited \"renewal\" or \"listing\" letters are a known scam; see [domain renewal scams](/blog/domain-renewal-scams).",
      },
      { type: "h2", id: "step-9-after-buying", text: "Step 9: what to do right after you buy" },
      { type: "h3", text: "Point the domain at your website and email" },
      {
        type: "p",
        text: "A new domain does nothing until its DNS points somewhere. You either keep the registrar's nameservers and add records (an A record for the website, MX records for email), or change the nameservers to your host's. If the domain and hosting are with the same company, this is often set up for you. Our guide to [connecting a domain to a website](/blog/connect-domain-to-website) covers both methods, and the [DNS propagation checker](/dns-propagation-checker) shows when the change has spread.",
      },
      { type: "h3", text: "Turn on auto-renew" },
      {
        type: "p",
        text: "A domain that lapses can, after the grace and redemption periods, be registered by anyone. Turn auto-renew on, keep a valid card on file and keep that contact email current. Read [what happens when a domain expires](/blog/what-happens-when-a-domain-expires) once, so you never have to find out the hard way.",
      },
      { type: "h3", text: "Expect a transfer restriction at first" },
      {
        type: "p",
        text: "You usually cannot move a brand-new domain to another registrar straight away. ICANN's [registrant FAQ](https://www.icann.org/resources/pages/name-holder-faqs-2017-10-10-en) says a registrar **may deny a transfer within 60 days** of the initial registration, and within 60 days of a previous transfer. ICANN's policy community has [recommended changing this](https://gnso.icann.org/sites/default/files/policy/2025/correspondence/tpr-team-to-gnso-council-04feb25.pdf-en.pdf) to a fixed 30-day restriction, so ask your registrar which period applies to your name. This does not stop you from using the domain, only from moving it.",
      },
      { type: "h3", text: "Lock down the account" },
      {
        type: "p",
        text: "Use a strong unique password and two-factor authentication on the registrar account, and keep the registrar lock on. Our guide to [keeping control of your domain](/blog/keep-control-of-your-domain) lists every setting worth checking.",
      },
      { type: "h2", id: "buying-a-taken-domain", text: "How to buy a domain name someone already owns" },
      {
        type: "p",
        text: "If the search says registered, the name may still be for sale. Work through it in this order:",
      },
      {
        type: "ol",
        items: [
          "**Visit the domain.** A live business means it is almost certainly not for sale. A \"this domain is for sale\" page usually gives a price or a contact form.",
          "**Look it up.** A [WHOIS lookup](/whois-lookup) shows when it was registered, when it expires and which registrar holds it. Contact details are often masked, but the record may include a contact form or relay email.",
          "**Decide your ceiling first.** Aftermarket names are priced by their owner and can cost far more than a new registration. Know what the name is worth to you before you write.",
          "**Pay through an escrow service.** Never send money directly to a stranger. Escrow holds the payment until the domain has been transferred to your account.",
          "**Complete the transfer and change the contact details** to yours, then go through steps 8 and 9 above.",
        ],
      },
      {
        type: "p",
        text: "Do not count on a name dropping when it expires: most owners renew, and many expiring names are picked up the moment they are released. In most cases a slightly different name at a standard price is the better buy.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes when buying a domain" },
      {
        type: "ul",
        items: [
          "**Choosing a registrar on the first-year price** and paying much more from year two.",
          "**Ignoring the verification email** and finding the domain suspended a few weeks later.",
          "**Registering in someone else's account,** so you pay for the name but do not control it.",
          "**Using a contact email you will lose,** such as an old work address.",
          "**Buying a premium name without reading its renewal price.**",
          "**Leaving auto-renew off** and relying on remembering a date a year away.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can I buy a domain name without hosting?" },
      {
        type: "p",
        text: "Yes. A domain and hosting are separate things. You can register the name on its own, use it for email or keep it for later, and point it at a website whenever you are ready.",
      },
      { type: "h3", text: "How long does it take to buy a domain?" },
      {
        type: "p",
        text: "Registration is usually instant once payment goes through. Pointing the domain at a website can take a few minutes to a few hours while DNS changes spread, and occasionally longer.",
      },
      { type: "h3", text: "Can I buy a domain name forever?" },
      {
        type: "p",
        text: "No. Domains are registered for a fixed term, usually one to ten years, and must be renewed. Registering for several years and keeping auto-renew on is the closest thing to permanent.",
      },
      { type: "h3", text: "What happens if I do not verify my domain email?" },
      {
        type: "p",
        text: "For generic extensions, ICANN rules require the registrar to verify the registrant's email within 15 days. If you do not respond and the details cannot be verified another way, the domain is suspended until you do, which takes the website and email offline.",
      },
      { type: "h3", text: "Can I move my domain to another registrar right after buying it?" },
      {
        type: "p",
        text: "Usually not immediately. Registrars may refuse a transfer for a period after a new registration; under ICANN's current FAQ that period is up to 60 days. You can still use the domain normally in the meantime.",
      },
      { type: "h2", id: "next-steps", text: "Ready to buy your domain?" },
      {
        type: "p",
        text: "Search the name you want on the [Serverlys domain search](/domain-name) to see availability and the first-year and renewal price side by side, or go straight to [register a domain](/domain-name). Already own one somewhere else? You can [transfer it to Serverlys](/transfer-domain) once any transfer restriction has passed, and the [domain transfer guide](/blog/domain-transfer-guide) explains the steps.",
      },
    ],
  },
];
