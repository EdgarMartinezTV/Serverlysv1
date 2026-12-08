/**
 * One article published 2026-12-08 (Domains).
 *
 *   · what-happens-when-a-domain-expires
 *                         "what happens when a domain expires", "domain
 *                         expired what now", "domain grace period",
 *                         "domain redemption period", "how long after a
 *                         domain expires can I renew it", "expired domain
 *                         email stopped working". The owner's view of the
 *                         expiry timeline: expiry day → website and email
 *                         stop → registrar grace period → redemption with a
 *                         restore fee → pending delete → released. What
 *                         stops working and when, how to get the name back
 *                         at each stage, and how to never get there. The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. Stage lengths are given as
 *                         "commonly / typically" for .com and similar generic
 *                         domains, with a clear "check your registrar and
 *                         your extension" caveat, because they vary.
 *                         Linked, not repeated: domain-renewal-scams (fake
 *                         renewal notices), keep-control-of-your-domain
 *                         (registrant, account email, locks),
 *                         where-is-my-domain-registered (finding the
 *                         registrar), expired-domains-guide (the buyer's
 *                         side: drop-catching and expired-domain history),
 *                         domain-transfer-guide (transferring a domain close
 *                         to expiry).
 *
 * Serverlys facts come from:
 *   - src/app/(en)/domain-registration-agreement/page.tsx, "Renewal, expiry
 *     and recovery": domains renew on their expiry date, not the hosting
 *     cycle; renewal reminders go to the account email before expiry; grace
 *     period at the standard price; redemption fee charged by the registry and
 *     passed on at cost; after redemption the name is released; periods are
 *     set by the registry per extension and differ.
 *   - src/app/(en)/domain-name/_content.ts: one-year minimum, longer terms for
 *     .com/.net/.org and others, .ai needs two years, automatic renewal
 *     recommended; free WHOIS privacy on supported extensions.
 *   - src/app/(en)/register-domain/_content.ts: "A lapsed domain can be
 *     re-registered by anyone", turn on auto-renewal; renewal charged at the
 *     published renewal rate, shown at checkout.
 *   - src/data/tutorials/domains.ts: domains are managed under
 *     serverlys.com/login → Domains → Domain portfolio; check auto-renew after
 *     a transfer.
 *   - src/app/(en)/transfer-domain/page.tsx: an already-expired domain depends
 *     on the current registrar's grace-period rules; a transfer adds a year.
 * No invented stats, no competitor, no price, no restore-fee figure.
 */
import type { Article } from "./types";

export const batch20261208Domains: readonly Article[] = [
  {
    slug: "what-happens-when-a-domain-expires",
    title: "What happens when a domain expires (and how to get it back)",
    seoTitle: "What happens when a domain expires? The full timeline",
    description:
      "When a domain expires, your website and email stop, then it passes through grace, redemption and deletion. Here is the timeline and how to recover it.",
    category: "Domains",
    published: "2026-12-08",
    body: [
      {
        type: "p",
        text: "One morning your website shows a parking page full of ads, or a message saying the domain has expired. Customers' emails bounce. Nobody changed anything; a renewal simply did not go through. It happens to careful business owners too: an old card on file, a reminder sent to an inbox nobody reads, a web designer who registered the name on their own account years ago.",
      },
      {
        type: "p",
        text: "The good news is that an expired domain is almost never lost on day one. There is a sequence of stages between the expiry date and the moment anyone else can register the name, and at most of them you can still get it back. This guide walks through that timeline, what stops working at each step, what it costs you in effort to recover, and how to make sure it never happens again.",
      },
      {
        type: "h2",
        id: "what-happens-when-a-domain-expires",
        text: "What happens when a domain name expires?",
      },
      {
        type: "p",
        text: "When a domain expires, your registrar stops it from working: within a short time your website stops loading and email to your addresses stops arriving, but the name is still reserved for you. It then moves through a **grace period** (renew at the normal price), a **redemption period** (restore it for an extra fee) and a short **pending delete** stage, after which it is released and anyone can register it.",
      },
      {
        type: "p",
        text: "For a .com, that whole journey commonly takes around two to two and a half months. The exact length of each stage depends on your registrar and on the extension. Country-code domains such as .co.uk, .de or .ca follow their own registry rules, and some have no grace period at all. Always check your own registrar's renewal policy rather than relying on typical numbers.",
      },
      { type: "h2", id: "expiry-timeline", text: "The domain expiry timeline, stage by stage" },
      {
        type: "p",
        text: "This is the typical path for a .com and similar generic domains. Treat the day counts as a rough guide, not a promise:",
      },
      {
        type: "table",
        head: ["Stage", "Typical length (.com)", "Website and email", "Can you get it back?"],
        rows: [
          ["Expiry date", "Day 0", "May keep working for hours or a few days, then stop", "Yes, renew normally"],
          ["Grace period", "Often up to about 30–45 days, depending on the registrar", "Usually stopped; a parking or renewal page shows", "Yes, at the normal renewal price"],
          ["Redemption period", "Typically 30 days", "Stopped", "Yes, but with a restore fee on top of the renewal"],
          ["Pending delete", "5 days", "Stopped", "No, nobody can renew or register it"],
          ["Released", "After pending delete", "Gone", "Only by registering it again, if nobody else gets it first"],
        ],
      },
      { type: "h3", text: "Day 0: the expiry date" },
      {
        type: "p",
        text: "If the renewal was not paid, the registration ends on its expiry date. Some registrars change the domain's settings the same day; others wait a few days. Either way, the domain stays registered in your name for now. Nobody else can buy it at this point.",
      },
      { type: "h3", text: "The grace period" },
      {
        type: "p",
        text: "Right after expiry, most registrars give you a window to renew at the normal price, with no penalty. For .com this is often somewhere between about 30 and 45 days, but it varies by registrar, and a few keep it much shorter. During this time the registrar usually points the domain to its own parking or \"this domain has expired\" page, which is why your site disappears even though the name is still yours. Renewing here is the same as a normal renewal: pay, and things come back once DNS catches up.",
      },
      { type: "h3", text: "The redemption period" },
      {
        type: "p",
        text: "If the grace period passes, many domains enter a redemption period, typically 30 days for .com. The domain is still recoverable, but only by the registered owner and only with a **restore fee** on top of the renewal. That fee comes from the registry and is usually much higher than a normal renewal. Recovery also takes longer, because the registrar has to request the restore from the registry.",
      },
      { type: "h3", text: "Pending delete" },
      {
        type: "p",
        text: "After redemption, the domain goes into pending delete, which is 5 days for .com. At this stage nothing can be done: not by you, not by your registrar, not by support. The name is simply waiting to be removed from the registry.",
      },
      { type: "h3", text: "Released: anyone can register it" },
      {
        type: "p",
        text: "When pending delete ends, the domain is released and becomes available to the public. Names with any traffic, links or a recognisable brand are often snapped up within seconds by automated drop-catching services, then parked with ads or offered back for sale. Our guide to [expired domains](/blog/expired-domains-guide) explains that side of the market. For you, it means that once a name reaches this point, getting it back may not be possible at any price.",
      },
      {
        type: "callout",
        title: "Do not plan around the grace period",
        text: "Grace and redemption are a safety net, not extra time. They are set by registries and registrars, differ between extensions, and your site and email are already down while you are in them. Renew before the expiry date.",
      },
      { type: "h2", id: "what-stops-working", text: "What stops working, and when" },
      {
        type: "p",
        text: "A domain does more than show your website. Everything that relies on the name stops once the registrar changes its settings after expiry:",
      },
      {
        type: "ul",
        items: [
          "**Your website.** Visitors see a parking page, a renewal notice or an error instead of your site. Your hosting and files are still there; the name just no longer points to them.",
          "**Email on your domain.** Messages to addresses like name@yourbusiness.com bounce or vanish, because the mail records stop resolving. This often hurts more than the website: customers, suppliers and password-reset emails all go missing.",
          "**Logins that use that email.** If your bank, payment processor, social accounts or ad accounts use an address on the expired domain, you cannot receive their reset codes until it is renewed.",
          "**Search visibility.** A short outage is usually recoverable once the site comes back. A long one, or losing the domain to someone else, can undo years of rankings and links.",
          "**SSL and connected services.** Certificates cannot renew, and anything verified through DNS (email sending, site verifications) fails while the domain is down.",
        ],
      },
      { type: "h2", id: "how-to-renew-or-restore", text: "How to renew or restore an expired domain" },
      {
        type: "ol",
        items: [
          "**Find out where the domain is registered.** If you are not sure who your registrar is, our [WHOIS lookup](/whois-lookup) shows the registrar and the expiry date, and [where is my domain registered](/blog/where-is-my-domain-registered) explains how to read the result.",
          "**Log in to that registrar account.** If the domain was registered by a former employee or a designer on their own account, contact them or the registrar's support now. Every day you wait moves you closer to redemption.",
          "**Renew it.** In the grace period, this is a normal renewal. In redemption, look for a \"restore\" or \"redeem\" option, or ask support to restore it; expect the restore fee and a longer wait.",
          "**Fix the payment method and turn on auto-renew** in the same visit, so it does not happen again next year.",
          "**Check that everything comes back.** Once the domain is active again, test the website on a phone using mobile data, send a test email to your domain from an outside address, and check your SSL padlock.",
        ],
      },
      {
        type: "p",
        text: "Can you move an expired domain to a different registrar to renew it there? Sometimes, during the grace period, if the current registrar allows it. A transfer normally adds a year to the registration, but it can be refused or delayed for an expired name, so renewing where the domain already is tends to be the fastest route. Once it is safely renewed, you can [transfer it](/blog/domain-transfer-guide) at your own pace.",
      },
      { type: "h2", id: "how-to-prevent-it", text: "How to stop your domain expiring" },
      {
        type: "p",
        text: "Almost every expired domain comes down to one of a few small things. Each takes minutes to fix:",
      },
      {
        type: "ul",
        items: [
          "**Turn on auto-renew.** It is the single most effective step. With it on, the registrar renews the domain before the expiry date without you having to remember.",
          "**Keep a valid card on file.** Auto-renew only works if the payment goes through. Update the card whenever yours is replaced or expires.",
          "**Use a contact email you actually read.** Renewal reminders and payment-failure notices go to the account email. If that is an old address, or an address on the domain itself, you may never see them. Use one that does not depend on the domain, and keep it current.",
          "**Renew for several years.** Most extensions let you register or renew for more than one year at a time. A longer term means fewer chances for a payment to fail.",
          "**Make sure the domain is in your own account.** If someone else registered it for you, move it into your name. Our guide on [making sure your domain really belongs to you](/blog/keep-control-of-your-domain) covers the registrant, the account email and the transfer lock.",
        ],
      },
      { type: "h2", id: "renewal-scams", text: "Watch out for fake renewal notices" },
      {
        type: "p",
        text: "Because domain expiry dates are easy to look up, scammers send official-looking letters and emails that say your domain is about to expire and ask you to pay. Some are \"listing\" or \"search engine registration\" offers dressed up as invoices; others try to move your domain to a different company or collect your login details. A real renewal notice only ever comes from the registrar you already use, and you can always check by logging in to your account directly rather than clicking a link. Our guide to [domain renewal scams](/blog/domain-renewal-scams) shows how to spot one.",
      },
      { type: "h2", id: "serverlys", text: "Domain renewals on Serverlys" },
      {
        type: "p",
        text: "If your domain is registered with Serverlys, it renews on its own expiry date, not on your hosting billing cycle, and we send renewal reminders to your account email before that date. You can see the expiry date and auto-renew setting for each name by logging in at serverlys.com and opening Domains, then Domain portfolio. We recommend keeping automatic renewal on: a lapsed domain can be re-registered by anyone.",
      },
      {
        type: "p",
        text: "If a renewal is missed, the same stages apply. After expiry a domain normally enters a grace period in which you can still renew at the standard price. After that it may enter redemption, where recovery is still possible but the registry charges a redemption fee, which we pass on at cost. Once redemption ends, the name is released and cannot be brought back. These periods are set by the registry for each extension, so they differ between extensions; our [domain registration agreement](/domain-registration-agreement) explains the terms.",
      },
      {
        type: "p",
        text: "When you [register a domain](/domain-name) with us, you can choose a longer term for .com, .net, .org and many other extensions (some, like .ai, require at least two years), renewals are charged at the published renewal rate shown at checkout, and free WHOIS privacy is included on supported extensions. You can also [transfer a domain in](/transfer-domain) to keep it next to your hosting; if the domain is close to expiry, start at least a week ahead. And if your domain has just expired and you are not sure what stage it is in, [contact support](/support) and we will help you work out the next step.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How long after a domain expires can I still renew it?" },
      {
        type: "p",
        text: "For a .com, you can usually renew at the normal price during the registrar's grace period, often up to about 30 to 45 days, then restore it for an extra fee during a redemption period of typically 30 days. Lengths vary by registrar and extension, so check your registrar's policy and renew as soon as you can.",
      },
      { type: "h3", text: "Will my website and email stop working as soon as the domain expires?" },
      {
        type: "p",
        text: "Usually within hours to a few days. The registrar points the domain to a parking or renewal page, so the site disappears and email to your addresses stops arriving. Your hosting, files and mailboxes are not deleted by the domain expiring; they come back once the domain is renewed and DNS updates.",
      },
      { type: "h3", text: "What is a domain redemption fee?" },
      {
        type: "p",
        text: "It is a fee the registry charges to restore a domain that has passed its grace period and entered redemption. It is paid on top of the normal renewal and is usually much higher than a renewal, which is why it pays to renew during the grace period or, better, before the expiry date.",
      },
      { type: "h3", text: "Can someone else buy my domain after it expires?" },
      {
        type: "p",
        text: "Not during the grace or redemption periods, when only you can renew or restore it. Once pending delete ends and the domain is released, anyone can register it, and valuable names are often taken by automated services within moments.",
      },
      { type: "h3", text: "I got a letter saying my domain is expiring. Is it real?" },
      {
        type: "p",
        text: "Check who sent it. Real renewal notices come only from your current registrar. Do not pay or click through; log in to your registrar's site directly to see the expiry date. Letters from companies you have never dealt with are often renewal scams.",
      },
    ],
  },
];
