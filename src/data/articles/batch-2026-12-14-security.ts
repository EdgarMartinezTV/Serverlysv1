/**
 * One article published 2026-12-14 (Security).
 *
 *   · how-to-check-if-a-website-is-safe
 *                         "how to check if a website is safe", "is this
 *                         website legit", "how to tell if a website is fake",
 *                         "website safety check", "is this site a scam"
 *                         (estimated targets, no volumes verified). Consumer
 *                         and small-business angle: seven checks before you
 *                         buy or log in (address/lookalikes, padlock meaning,
 *                         Safe Browsing site status, domain age via
 *                         /whois-lookup, off-site reviews, contact info and
 *                         policies, price and payment pressure), payment
 *                         protections, what to do if you already entered a
 *                         card or password, and a short section for site
 *                         owners on looking trustworthy. The question is the
 *                         first H2 and is answered in its first two sentences.
 *
 * Linked, not repeated:
 *   - how-to-spot-phishing-emails (the email side of the same scams)
 *   - domain-renewal-scams (fake invoices aimed at site owners)
 *   - password-manager-for-small-business, two-factor-authentication
 *   - ssl-certificate-explained (what HTTPS proves), website-not-secure-warning
 *   - whois-privacy-protection (why WHOIS contacts are often redacted)
 *   - return-and-refund-policy-online-store,
 *     pages-every-small-business-website-needs
 *
 * External facts (checked 2026-12-14):
 *   - Google Transparency Report Safe Browsing site status:
 *     transparencyreport.google.com/safe-browsing/search (checks a URL's
 *     current Safe Browsing status without visiting it).
 *   - FTC "What to do if you were scammed": card -> contact issuer, ask for a
 *     refund, federal law protects against unauthorized use; password ->
 *     change it (and anywhere reused), turn on 2FA; SSN -> IdentityTheft.gov.
 *     consumer.ftc.gov/articles/what-do-if-you-were-scammed.
 *   - FTC credit card disputes: letter must reach the issuer within 60 days
 *     after the first bill with the error; unauthorized-charge liability
 *     limited to $50. consumer.ftc.gov/articles/using-credit-cards-and-disputing-charges.
 *   - FTC shopping advice: search the seller's name + "review", "complaint",
 *     "scam"; pay by credit card where possible.
 *   - ReportFraud.ftc.gov and IdentityTheft.gov resolve (HTTP 200).
 *
 * Serverlys facts and where they come from:
 *   - /whois-lookup shows registrar, "Registered on" and expiry dates, status
 *     and nameservers, read live from the registry, free and with no account:
 *     src/app/(en)/whois-lookup/page.tsx + _content.ts.
 *   - "FREE Auto SSL Certificate" on every hosting plan: src/data/pricing.ts
 *     (INCLUDES).
 * No product or company named as unsafe, no invented statistics, no prices.
 */
import type { Article } from "./types";

export const batch20261214Security: readonly Article[] = [
  {
    slug: "how-to-check-if-a-website-is-safe",
    title: "How to check if a website is safe (before you buy or log in)",
    seoTitle: "How to check if a website is safe before you buy or log in",
    description:
      "Seven quick checks to tell if a website is safe or a scam before you pay or sign in, what the padlock really means, and what to do if you already entered details.",
    category: "Security",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "You found a great price on something you have wanted for months, or an email sent you to a login page that looks almost right. Before you type a card number or a password, you want to know one thing: is this website safe?",
      },
      {
        type: "p",
        text: "No single test answers that, but a handful of quick checks catch most fake shops and fake login pages. This guide walks through them in the order worth doing, explains what the padlock does and does not tell you, and covers what to do if you have already entered your details. At the end there is a short section for business owners on making your own site easy to trust.",
      },
      { type: "h2", id: "how-to-check", text: "How can you tell if a website is safe?" },
      {
        type: "p",
        text: "Check the exact domain name in the address bar, look the site up in Google's Safe Browsing site status tool, and see how old the domain is with a WHOIS lookup. Then search the business name with the word \"scam\" or \"reviews\", confirm there is real contact information and a return policy, and pay with a credit card rather than a bank transfer, gift card or crypto.",
      },
      {
        type: "p",
        text: "If a site fails any of those checks, do not buy or log in. If it passes all of them, it is very likely legitimate, and paying by credit card protects you if it turns out not to be.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "A padlock only means the connection is encrypted, not that the owner is honest: scam sites have them too. The strongest signals are the exact domain name, the domain's age, what other people say about the business on other sites, and how it wants you to pay. If you arrived from an email, text or ad, type the address yourself or use a bookmark instead. If you already entered a card or password, call your card issuer, change the password everywhere you used it, and report it at ReportFraud.ftc.gov.",
      },
      { type: "h2", id: "seven-checks", text: "Seven checks before you buy or log in" },
      { type: "h3", text: "1. Read the domain name, letter by letter" },
      {
        type: "p",
        text: "Most fake sites are given away by their address. Scammers register names that look like a real brand at a glance. Watch for:",
      },
      {
        type: "ul",
        items: [
          "**Swapped or extra characters:** `rn` that looks like `m`, a zero instead of an `o`, a doubled letter, or a hyphen added, as in `your-bank-login.com`.",
          "**The real brand in the wrong place:** in `yourbank.com.account-verify.net`, the site you are actually on is `account-verify.net`. The real domain is the part just before the first single `/`, read from right to left.",
          "**A different ending:** the brand you trust is on `.com`, and this one is on a different extension you have never seen it use.",
          "**A long string of random words** for a shop that claims to be a well-known store.",
        ],
      },
      {
        type: "p",
        text: "A password manager is a quiet help here: it fills in your login only on the exact domain where you saved it. If it offers nothing on a page that claims to be your bank, stop and look at the address again. Our guide to [password managers for small business](/blog/password-manager-for-small-business) explains how to set one up.",
      },
      { type: "h3", text: "2. Understand what the padlock does and does not mean" },
      {
        type: "p",
        text: "The padlock (or the `https://` at the start of the address) means the connection between you and the site is encrypted, so nobody in between can read what you send. It does not mean the person on the other end is honest. Free certificates are issued automatically to anyone who controls a domain, scammers included. Treat a missing padlock as a reason to leave, and a present padlock as the bare minimum, not a seal of approval. [SSL certificates explained](/blog/ssl-certificate-explained) covers what a certificate actually proves.",
      },
      { type: "h3", text: "3. Look the site up in Google's Safe Browsing tool" },
      {
        type: "p",
        text: "Google's Safe Browsing [site status tool](https://transparencyreport.google.com/safe-browsing/search) lets you paste an address and see whether Google currently considers it dangerous, without visiting it. It catches known malware and phishing pages. A clean result does not prove a site is honest, because brand-new scam sites may not have been reported yet, but a warning is a clear sign to stay away.",
      },
      { type: "h3", text: "4. Check how old the domain is" },
      {
        type: "p",
        text: "Fake shops are often set up days or weeks before a sale season and abandoned soon after. Paste the domain into our free [WHOIS lookup](/whois-lookup) and look at the **Registered on** date, which is read live from the registry. A store that claims to have served customers for years on a domain registered last month is a red flag.",
      },
      {
        type: "p",
        text: "Two things are normal and not suspicious on their own: hidden owner details, because many registrars redact them for privacy (see [WHOIS privacy protection](/blog/whois-privacy-protection)), and a young domain for a genuinely new business. Age is one signal; combine it with the others.",
      },
      { type: "h3", text: "5. Look for reviews somewhere other than the site itself" },
      {
        type: "p",
        text: "Testimonials on a site are written by the site. Search for the business name and the site's address together with words like \"review\", \"complaint\" or \"scam\", as the FTC suggests, and read what people say on independent review sites, forums and social media. No trace of the business anywhere outside its own site, for a shop that claims to be established, is a warning sign in itself.",
      },
      { type: "h3", text: "6. Find real contact details and policies" },
      {
        type: "p",
        text: "A legitimate business wants you to be able to reach it. Look for an email address on the business's own domain, a phone number or live chat, and clear pages for shipping, returns and privacy. Be wary if the only contact is a form, if the email is a free webmail address for a store claiming to be large, or if the return policy is missing, vague, or says you must pay to ship items abroad.",
      },
      { type: "h3", text: "7. Be suspicious of prices and pressure that are too good to be true" },
      {
        type: "p",
        text: "Brand-name goods at 70 to 90 percent off, every item \"almost sold out\", and countdown timers that reset when you reload are classic tactics. So is a checkout that asks for payment by bank transfer, wire, gift cards, cryptocurrency or a payment app instead of a card. Those methods are hard or impossible to reverse, which is exactly why scammers prefer them.",
      },
      { type: "h2", id: "quick-checklist", text: "Quick checklist: safe or suspicious?" },
      {
        type: "table",
        head: ["Check", "Reassuring", "Suspicious"],
        rows: [
          ["Domain name", "Exactly the brand you expected", "Lookalike spelling, extra words, unfamiliar ending"],
          ["How you got there", "Typed it or used a bookmark", "Link in an unexpected email, text or ad"],
          ["Safe Browsing status", "No unsafe content found", "Flagged as dangerous"],
          ["Domain age", "Matches the business's story", "Registered weeks ago for an \"established\" store"],
          ["Outside reviews", "A history on independent sites", "Nothing, or many reports of non-delivery"],
          ["Contact and policies", "Domain email, phone, clear returns", "Form only, no returns page"],
          ["Payment", "Card or a known checkout service", "Wire, gift cards, crypto, payment apps only"],
        ],
      },
      { type: "h2", id: "pay-safely", text: "Pay in a way you can take back" },
      {
        type: "p",
        text: "Even after all the checks, the payment method is your safety net. In the US, the FTC notes that federal law limits your responsibility for unauthorized credit card charges to $50, and that a billing-error dispute should reach the issuer within 60 days after the first bill showing the error ([FTC: using credit cards and disputing charges](https://consumer.ftc.gov/articles/using-credit-cards-and-disputing-charges)). The CFPB explains how to [dispute a charge on your credit card bill](https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-a-charge-on-my-credit-card-bill-en-61/). Bank transfers, gift cards and crypto have no equivalent protection.",
      },
      {
        type: "p",
        text: "Outside the US, card protections and dispute windows differ, so check with your card issuer. The principle is the same everywhere: pay with something you can dispute.",
      },
      { type: "h2", id: "before-you-log-in", text: "Before you log in anywhere" },
      {
        type: "p",
        text: "Fake login pages usually arrive through a message, not a search. The simplest habit is never to sign in from a link: open the app, use a bookmark, or type the address yourself. Our guide on [how to spot phishing emails](/blog/how-to-spot-phishing-emails) covers the message side in detail. Turning on [two-factor authentication](/blog/two-factor-authentication) means a stolen password alone is not enough to get into your account.",
      },
      { type: "h2", id: "already-entered-details", text: "What to do if you already entered your card or password" },
      {
        type: "p",
        text: "Act quickly; minutes matter more than embarrassment. These steps follow the FTC's advice on [what to do if you were scammed](https://consumer.ftc.gov/articles/what-do-if-you-were-scammed):",
      },
      {
        type: "ol",
        items: [
          "**Card details:** call your card issuer using the number on the back of the card, report the charge as fraud and ask for a refund and a new card.",
          "**Bank transfer or payment app:** contact your bank or the app straight away and ask whether the payment can be stopped or reversed.",
          "**Password:** if you can still log in, change it to a new, strong one, change it on every other site where you used the same password, and turn on two-factor authentication. Check your email account first, because whoever controls it can reset everything else.",
          "**Social Security number or other identity details:** in the US, go to [IdentityTheft.gov](https://www.identitytheft.gov/) for a personalized recovery plan.",
          "**Report it** at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov/) in the US, or to your national consumer protection or fraud agency elsewhere. Reports help authorities spot and shut down scams.",
          "**Watch your statements and accounts** over the following weeks for anything you do not recognize.",
        ],
      },
      { type: "h2", id: "for-site-owners", text: "For site owners: make your website easy to trust" },
      {
        type: "p",
        text: "Your customers are running these same checks on your site. A legitimate small business can look suspicious simply by leaving out the signals people look for. Here is what helps:",
      },
      {
        type: "ul",
        items: [
          "**HTTPS everywhere, with no browser warnings.** A \"Not secure\" label scares off real customers. If you see one, [fix the website not secure warning](/blog/website-not-secure-warning). Every Serverlys hosting plan includes a free SSL certificate that is issued and renewed automatically.",
          "**A real contact page** with an email address on your own domain, a phone number or chat, and your hours. A [business email](/business-email) address looks far more established than free webmail.",
          "**Clear policies:** shipping, privacy and, for stores, a [return and refund policy](/blog/return-and-refund-policy-online-store) that is easy to find.",
          "**An About page with real people and photos,** not stock images of smiling strangers. Our list of [pages every small business website needs](/blog/pages-every-small-business-website-needs) covers the essentials.",
          "**Consistent details everywhere:** the same name, domain and contact details on your site, Google Business Profile and social profiles.",
          "**Keep your domain renewed and in your name.** A lapsed domain can be bought by someone else. Be careful with renewal notices, too: many are fake, as our guide to [domain renewal scams](/blog/domain-renewal-scams) shows.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Trusting the padlock.** It proves encryption, not honesty.",
          "**Trusting the top search result or a social ad.** Scam stores buy ads too. Check the domain, not just where you found it.",
          "**Reading only the reviews on the site.** They are chosen by the seller.",
          "**Paying by transfer \"to get the discount\".** A seller offering a lower price for an irreversible payment method is telling you something.",
          "**Waiting to see if the order arrives** before acting on a card number you are unsure about. Call the issuer as soon as you are suspicious.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Does a padlock mean a website is safe?" },
      {
        type: "p",
        text: "No. The padlock means your connection to the site is encrypted, so others cannot read what you send. Anyone who controls a domain can get a certificate for free, including scammers, so the padlock says nothing about whether the business behind the site is honest.",
      },
      { type: "h3", text: "How can I check if a website is legit for free?" },
      {
        type: "p",
        text: "Paste the address into Google's Safe Browsing site status tool, check the domain's registration date with a free WHOIS lookup, and search the business name with words like \"scam\", \"review\" or \"complaint\". Together with checking the exact spelling of the domain and the contact details, these free checks catch most fake sites.",
      },
      { type: "h3", text: "Is a new domain always a scam?" },
      {
        type: "p",
        text: "No. Every real business starts with a new domain. A young domain is only a warning when it does not match the story, such as a store claiming years of happy customers on a domain registered last month, or when it appears alongside other red flags like huge discounts and no contact details.",
      },
      { type: "h3", text: "What is the safest way to pay online?" },
      {
        type: "p",
        text: "A credit card, or a well-known checkout service linked to one. In the US, federal law limits your liability for unauthorized credit card charges and gives you a way to dispute billing errors. Bank transfers, wires, gift cards and cryptocurrency are very hard to get back if something goes wrong.",
      },
      { type: "h3", text: "What should I do if I entered my password on a fake site?" },
      {
        type: "p",
        text: "Change that password straight away, starting with your email account, change it on every other site where you reused it, and turn on two-factor authentication. Then check the account's recent activity and recovery details, and report the fake site at ReportFraud.ftc.gov if you are in the US.",
      },
      { type: "h2", id: "check-a-domain", text: "Check a domain now" },
      {
        type: "p",
        text: "Not sure about a site in front of you? Run the domain through our free [WHOIS lookup](/whois-lookup) to see when it was registered and by which registrar; no account needed. And if you run a business site yourself, our [hosting plans](/hosting) include free automatic SSL and daily backups, so your visitors see the padlock and you always have a copy to restore.",
      },
    ],
  },
];
