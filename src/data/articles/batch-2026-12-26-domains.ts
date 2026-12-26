/**
 * One article published 2026-12-26 (Domains).
 *
 *   · how-to-sell-a-domain-name
 *                         "how to sell a domain name", "sell my domain",
 *                         "how to sell a domain you own", "where to sell a
 *                         domain name", "domain escrow" (estimated targets,
 *                         volumes not verified). Seller's side only: realistic
 *                         value, whether you may sell, detaching email and
 *                         website, pricing, where to list, escrow, registrar
 *                         push vs transfer, scams aimed at sellers.
 *
 * Linked, not repeated:
 *   - domain-parking-guide (parking and ad income), domain-transfer-guide and
 *     how-long-does-a-domain-transfer-take (transfer steps and timing),
 *     how-to-check-if-a-domain-name-is-good, where-is-my-domain-registered,
 *     keep-control-of-your-domain, website-backup-tutorial.
 *   Buying a taken name stays in how-to-buy-a-domain-name.
 *
 * External facts (checked 2026-12-26):
 *   - ICANN Transfer Policy, icann.org/en/contracted-parties/accredited-
 *     registrars/resources/domain-name-transfers/policy: registrar MAY deny
 *     within 60 days of creation (I.A.3.7.5) or of a previous transfer
 *     (3.7.6); MUST deny during a pending UDRP proceeding (3.8.1) or a 60-day
 *     Change of Registrant lock not opted out of (3.8.5); auth code within
 *     five calendar days of the request (I.A.5.2); Change of Registrant =
 *     material change to name, organization or email (II.A.1.1); advice to
 *     transfer registrar before changing registrant (II.C.1.3).
 *   - Board adopted the Transfer Policy Review recommendations 2026-06-07,
 *     Resolved 2026.06.07.04: icann.org approved resolutions of that date. No
 *     effective date found, so the 60-day rules are given as current.
 *   - UDRP 4(a), 4(b)(i) and 8: icann.org/resources/pages/policy-2012-02-25-en
 *   - Confusingly similar marks need not be identical:
 *     uspto.gov/trademarks/search/likelihood-confusion
 *   - Afternic commission (25% standard, 15% on its nameservers, Basic plan;
 *     $15 minimum): afternic.com/sell-domains. Sedo selling formats:
 *     sedo.com/us/sell-domains/. Other marketplace fees deliberately omitted.
 *   - Escrow.com holds the buyer's payment until the transfer is verified:
 *     escrow.com/domains. Fake escrow sites:
 *     escrow.com/support/faqs/how-does-a-fraudulent-escrow-site-defraud-sellers
 *   - Appraisal scam: isc.sans.edu/diary/2504 (2007, still the same pattern).
 *
 * Serverlys facts: transfers need an authorisation code and an unlocked
 * domain (src/data/faqs.ts). Serverlys does not run a marketplace or broker
 * domains, and the article says so. Routes /whois-lookup, /domain-name,
 * /business-email and /support exist in src/app/(en).
 * No Serverlys price quoted. Example domains and amounts are fictional.
 */
import type { Article } from "./types";

export const batch20261226Domains: readonly Article[] = [
  {
    slug: "how-to-sell-a-domain-name",
    title: "How to sell a domain name safely: value, listing, escrow and handover",
    seoTitle: "How to sell a domain name safely, step by step",
    description:
      "How to sell a domain name: judge its value, check you are free to sell, choose where to list it, get paid through escrow and hand it over safely.",
    category: "Domains",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "To sell a domain name, confirm that you are the registered holder and that nothing blocks a transfer, move your email and website off it, set a price, and list it on a marketplace or approach likely buyers directly. When someone agrees to buy, have them pay into escrow, transfer the domain, and collect the money once the buyer confirms they control it.",
      },
      {
        type: "p",
        text: "The two hard parts are pricing the name honestly, because many domains never attract a buyer, and handing it over without losing either the domain or the money. This guide covers both.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Check the registrant, the locks and the trademark risk before you advertise. Never pay for an appraisal a buyer asks for. Do not release the authorization code until a genuine escrow service, reached by typing its address yourself, shows the payment as received. Detach email first: whoever holds the domain can receive its mail.",
      },
      { type: "h2", id: "what-is-it-worth", text: "Step 1: judge what your domain is realistically worth" },
      {
        type: "p",
        text: "A domain is worth what a specific buyer will pay for it. There is no official price list, and a name you registered for a project you never launched may be worth no more than its registration fee. Start from that assumption and look for reasons to raise it.",
      },
      {
        type: "table",
        head: ["Question", "Points to more value", "Points to less value"],
        rows: [
          ["Who would want it?", "Many businesses could use it", "It fits only your old business"],
          ["Can people spell it after hearing it once?", "Yes, with no explanation", "It has hyphens, odd spellings or extra words"],
          ["Which extension?", "The one buyers in that market expect, often .com", "A less familiar extension with cheap alternatives free"],
          ["Is it free of other people's brands?", "It uses ordinary words", "It contains or resembles a trademark"],
          ["Is there a clean track record?", "Real past use and genuine links", "Past spam, or no history at all"],
        ],
      },
      {
        type: "p",
        text: "Search for **completed sales** of similar names: same extension, similar length, same kind of word. Asking prices tell you what other sellers hope for, not what buyers pay. Treat automated appraisals as a rough second opinion. Our guide on [how to check if a domain name is good](/blog/how-to-check-if-a-domain-name-is-good) helps you look at your name the way a buyer will.",
      },
      { type: "h2", id: "check-you-can-sell", text: "Step 2: check that you are free to sell it" },
      { type: "h3", text: "Are you the registrant?" },
      {
        type: "p",
        text: "The registrant is the person or organization that legally holds the registration. Sign in to your registrar and read the registrant contact, not just the billing name. If it shows a former web designer, an ex-partner or a company that has closed, sort that out first. A public [WHOIS lookup](/whois-lookup) shows the registrar and key dates, although owner details are often hidden. If you cannot remember where the name is held, see [where is my domain registered](/blog/where-is-my-domain-registered).",
      },
      { type: "h3", text: "Is a transfer lock in the way?" },
      {
        type: "p",
        text: "For .com and other generic extensions, the [ICANN Transfer Policy](https://www.icann.org/en/contracted-parties/accredited-registrars/resources/domain-name-transfers/policy) sets the rules. These are the ones that affect a sale:",
      },
      {
        type: "ul",
        items: [
          "**New registration:** a registrar may refuse a move to another registrar within 60 days of the domain's creation.",
          "**Recent transfer:** it may also refuse within 60 days of the previous transfer between registrars.",
          "**Recent change of owner details:** a material change to the registrant's name, organization or email address triggers a 60-day transfer lock, unless the registrar offers an opt-out and you took it before making the change.",
          "**Open dispute:** a registrar must refuse the transfer while a domain dispute proceeding it knows about is pending.",
        ],
      },
      {
        type: "p",
        text: "Change is coming. On June 7, 2026 the [ICANN Board adopted recommendations](https://www.icann.org/en/board-activities-and-meetings/materials/approved-resolutions-regular-meeting-of-the-icann-board-07-06-2026-en) that rework these rules, including shorter 30-day restrictions. We found no effective date as of December 26, 2026, so plan around 60 days and ask your registrar. Country extensions such as .uk or .ca follow their own registry's rules.",
      },
      { type: "h3", text: "Could the name infringe a trademark?" },
      {
        type: "p",
        text: "Holding a registration does not give you the right to use someone else's brand. Under [ICANN's dispute policy](https://www.icann.org/resources/pages/policy-2012-02-25-en), a trademark owner can win a domain by proving three things: it is identical or confusingly similar to their mark, you have no legitimate interest in it, and it was registered and used in bad faith. Registering a name mainly to sell it to the trademark owner for more than your direct costs is listed as evidence of bad faith.",
      },
      {
        type: "p",
        text: "Search the trademark database in the countries where the name would be used. Marks do not have to match exactly: the [US trademark office](https://www.uspto.gov/trademarks/search/likelihood-confusion) says similar sound, appearance or meaning can be enough for confusion. If the name is close to a known brand, do not email that company an offer. Speak to a trademark lawyer.",
      },
      { type: "h2", id: "detach-email-and-website", text: "Step 3: detach your email and website first" },
      {
        type: "p",
        text: "Once the buyer controls the domain, they can create any mailbox on it, including your old address. Password resets, invoices and customer messages sent there would reach them. Before you hand anything over:",
      },
      {
        type: "ol",
        items: [
          "List every account that uses an address at the domain: bank, registrar, hosting, social media, tax, payment processor and software subscriptions.",
          "Change each login to an address on a domain you are keeping, then sign in once to prove it works.",
          "Tell customers and suppliers about the new address, and leave a gap of several weeks before the sale if the old one is still busy.",
          "Export old mail, then remove the domain from your email provider so the buyer can add it to theirs.",
          "[Back up the website](/blog/website-backup-tutorial), including files and database, and move it to another domain if you are keeping it.",
          "Remove the domain from analytics, search tools, ad accounts and your Google Business Profile.",
        ],
      },
      {
        type: "p",
        text: "Decide in writing whether the website, logo, content and social accounts are part of the deal. By default, a domain sale should mean the name only. Keep auto-renew on until the handover is finished.",
      },
      { type: "h2", id: "set-a-price", text: "Step 4: choose a pricing approach" },
      {
        type: "ul",
        items: [
          "**Fixed price.** A buyer can act without a conversation. It suits ordinary names where you know what you would accept.",
          "**Make an offer.** Useful when you are unsure of the value, but it asks more of the buyer. A published minimum filters out token bids.",
          "**Auction.** Works when several buyers are likely to compete. Set a reserve in case only one turns up.",
        ],
      },
      {
        type: "p",
        text: "Write down three numbers before anyone contacts you: your asking price, the price you would be content with, and the lowest you will take after fees. As an example, suppose you list `maplelanebakes.example` at $900 and would accept $600. If the platform keeps 25%, a $600 sale leaves you $450.",
      },
      { type: "h2", id: "where-to-sell", text: "Step 5: choose where to list it" },
      {
        type: "table",
        head: ["Route", "Best for", "Watch for"],
        rows: [
          ["Marketplace", "Most names; buyers already search there", "Commission, exclusivity and payout terms"],
          ["For-sale page on the domain", "Names people type in directly", "Pointing the domain at the page can stop your site and email"],
          ["Broker", "Names with clear high value", "Many brokers decline ordinary names; read the contract length and fee"],
          ["Direct approach", "A name with a few obvious buyers", "Trademark risk, and you handle payment safety yourself"],
        ],
      },
      { type: "h3", text: "Marketplaces" },
      {
        type: "p",
        text: "Marketplaces handle offers and usually manage payment and transfer. [Sedo](https://sedo.com/us/sell-domains/), for example, offers fixed-price, make-offer and auction listings plus a brokerage service. [Afternic](https://www.afternic.com/sell-domains) also distributes listings to partner registrars. Commission is significant: in December 2026 Afternic's seller page gave a standard rate of 25% on its Basic plan, or 15% if the domain points to its nameservers, with a $15 minimum. Fees change, so read the current page before you list, and check whether you may list elsewhere at the same time.",
      },
      { type: "h3", text: "A for-sale landing page" },
      {
        type: "p",
        text: "The person most likely to want your domain may simply type it into a browser. A page saying the name is for sale, with a price and a contact form, catches them. Marketplaces provide these pages, or you can publish your own. Be careful with the setup: switching nameservers to a sales page replaces your existing DNS, so a live website and email on that domain will stop unless you have already moved them. For running ads on an idle name instead, see our [domain parking guide](/blog/domain-parking-guide).",
      },
      { type: "h3", text: "Brokers and direct offers" },
      {
        type: "p",
        text: "A broker contacts buyers and negotiates for a fee, which makes sense only when the likely price is high enough to pay for the work. For a direct approach, send a short, personal message to a few businesses that would plainly benefit. State the domain, the price and how you will handle escrow.",
      },
      { type: "h2", id: "use-escrow", text: "Step 6: get paid through escrow" },
      {
        type: "p",
        text: "In a private sale, someone has to go first. With escrow, a neutral company holds the buyer's money while you transfer the name. [Escrow.com](https://www.escrow.com/domains), one such service, says it checks that the registration shows the new buyer before it releases payment.",
      },
      {
        type: "ol",
        items: [
          "Agree in writing on the domain, price, currency, who pays the escrow fee, the transfer method and the deadline.",
          "Open the transaction on the escrow company's site. Type the address yourself; do not follow a link the buyer sent.",
          "Wait until **your own account** on that site shows the payment as received and tells you to proceed. An email or screenshot is not proof.",
          "Transfer the domain and save the confirmation messages.",
          "The buyer confirms control, and the escrow company pays you.",
        ],
      },
      {
        type: "p",
        text: "Avoid checks, and avoid payment methods that let the sender reverse the charge after the domain is gone. Keep the agreement, invoice and transfer emails, and ask an accountant how the sale should be taxed where you live.",
      },
      { type: "h2", id: "hand-over-the-domain", text: "Step 7: hand over the domain, by push or by transfer" },
      {
        type: "table",
        head: ["", "Registrar push", "Transfer to another registrar"],
        rows: [
          ["What moves", "The name moves to the buyer's account at the same registrar", "The name moves to the buyer's registrar"],
          ["Authorization code", "Usually not needed", "Required for .com and most generic extensions"],
          ["Speed", "Often quick once both accounts are ready", "Usually takes days"],
          ["Main catch", "The buyer needs an account there, and the change of owner can lock later transfers for 60 days", "60-day locks can block it"],
        ],
      },
      {
        type: "p",
        text: "**For a push,** ask the buyer for the account identifier your registrar requires, never their password. Check it character by character, then use the registrar's option to move the domain to another account. The names for this vary, so ask support if you cannot see it. Make sure the registrant contact changes to the buyer as well, not just the account.",
      },
      {
        type: "p",
        text: "**For a transfer,** unlock the domain and request the authorization code, also called an auth or EPP code. If your registrar has no self-service option, ICANN's policy requires it to provide the code within five calendar days of your request. Treat it like a key: send it only after escrow confirms the funds, and only to the agreed buyer. Do not edit the registrant details first, because that can start the 60-day lock. ICANN's own advice is to move registrar before changing the registrant.",
      },
      {
        type: "p",
        text: "The step-by-step process is in our [domain transfer guide](/blog/domain-transfer-guide), and [how long a domain transfer takes](/blog/how-long-does-a-domain-transfer-take) explains the waiting. Afterwards, confirm that the domain has left your account, turn off its renewal billing and delete DNS records you still host for it.",
      },
      { type: "h2", id: "scams-aimed-at-sellers", text: "Scams aimed at domain sellers" },
      {
        type: "ul",
        items: [
          "**The paid appraisal.** A \"buyer\" offers an exciting price but first wants a certificate from a particular appraiser, sometimes recommended in a planted forum thread. You pay, and the buyer disappears. The [SANS Internet Storm Center described this scheme](https://isc.sans.edu/diary/2504) back in 2007, and it still circulates. If a buyer wants an appraisal, they can pay for it.",
          "**The fake escrow site.** The buyer insists on an escrow company you have never heard of. Its site says the money has arrived, you release the domain, and [no payment ever comes](https://www.escrow.com/support/faqs/how-does-a-fraudulent-escrow-site-defraud-sellers).",
          "**The login request.** An email asks you to \"verify ownership\" through a link, which leads to a copy of your registrar's sign-in page. Go to your registrar directly instead.",
          "**The early code.** The buyer asks for the authorization code to \"check the domain is transferable\". The code is how the domain leaves you. A real buyer can wait for escrow.",
        ],
      },
      {
        type: "p",
        text: "Turn on two-factor authentication at your registrar before you advertise, and keep the transfer lock on until a funded sale needs it off. See [keeping control of your domain](/blog/keep-control-of-your-domain) for the full checklist.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long does it take to sell a domain name?" },
      {
        type: "p",
        text: "There is no reliable average. A name with an obvious buyer can sell quickly, while many listed names never sell. Set a review date before each renewal and decide whether the name is still worth paying to keep.",
      },
      { type: "h3", text: "Can I sell a domain I registered recently?" },
      {
        type: "p",
        text: "You can agree to a sale, but the registrar may refuse a transfer to a different registrar in the first 60 days. A push to the buyer's account at the same registrar may still be possible. Ask your registrar before you promise a date.",
      },
      { type: "h3", text: "Should I pay for a domain appraisal?" },
      {
        type: "p",
        text: "Usually not for an ordinary name, and never because a buyer demands it before making a purchase. Compare completed sales of similar names first. For a name you believe is very valuable, choose an independent broker or appraiser yourself.",
      },
      { type: "h3", text: "When should I give the buyer the authorization code?" },
      {
        type: "p",
        text: "Only after you have signed in to the escrow service yourself and seen that the buyer's payment has been received. Until then, keep the domain locked and the code private, even if the buyer sends a payment receipt.",
      },
      { type: "h2", id: "what-to-do-next", text: "What to do next" },
      {
        type: "p",
        text: "Today, sign in to your registrar and check three things: the registrant name, the creation date and any lock. Then list the accounts still using an email address at that domain.",
      },
      {
        type: "p",
        text: "Serverlys registers domains and hosts websites. We do not run a domain marketplace or broker sales, so use one of the routes above for the sale itself. If you need a new home for your business first, you can [search for a replacement domain](/domain-name), set up [business email](/business-email) on it, and move your logins across before you let the old name go.",
      },
    ],
  },
];
