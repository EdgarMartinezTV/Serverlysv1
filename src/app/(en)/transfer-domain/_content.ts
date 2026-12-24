import type { HeroCopy } from "@/components/ref/domain/hero";
import type { ReasonsCopy } from "@/components/ref/domain/reasons";
import type { StepsCopy } from "@/components/ref/domain/steps";
import type { GuideSection } from "@/components/ref/guide";
import { billing } from "@/data/company";

/**
 * Transfer a domain — built from hostinger.com/domain-name-search at the
 * owner's instruction, sharing that reference's bands.
 *
 * ⚠ See the note in /domain-name/_content.ts: four pages now share this
 * layout, so the copy here is transfer-specific on purpose.
 *
 * The transfer facts below (60-day lock, auth code, registration carried over)
 * are ICANN rules, not marketing — they are the same wherever you transfer to,
 * and getting them wrong costs someone a domain.
 */

export const HERO: HeroCopy = {
  title: "Domain transfer: move your domain to Serverlys",
  lede: "Check the name, then move it. Your remaining registration comes with it.",
  promo: {
    title: "Your remaining registration comes with the domain",
    body: "A transfer adds to the term. Most registries add a further year at transfer.",
  },
  stats: [
    { value: "60 days", label: "the ICANN lock after a registration or transfer" },
    { value: "No downtime", label: "DNS keeps resolving while the transfer runs" },
  ],
  aside: {
    label: "Need a new name?",
    body: "If the name you want is still free, register it rather than transferring.",
    href: "/domain-name",
  },
};

export const REASONS: ReasonsCopy = {
  title: "What a transfer to Serverlys involves",
  cta: { label: "Start a transfer", href: billing.transferDomain },
  items: [
    {
      icon: "shield",
      title: "You keep the time you paid for",
      body: "A transfer moves the registration; it does not restart it. Remaining years carry over, and most registries add a year at transfer.",
    },
    {
      icon: "lock",
      title: "Two things from your old registrar",
      body: "Unlock the domain and get the auth code (sometimes called EPP). Without both, no registrar can move it — including us.",
    },
    {
      icon: "chat",
      title: "The 60-day rule",
      body: "Under ICANN's Transfer Policy, registrars can refuse a transfer for 60 days after a registration or a previous transfer, and almost all do. If yours is inside that window, wait it out.",
    },
    {
      icon: "gear",
      title: "Your DNS stays up",
      body: "Records keep resolving throughout. Copy them to Serverlys before the transfer completes and nothing goes dark.",
    },
  ],
};

export const STEPS: StepsCopy = {
  title: "How to transfer a domain",
  items: [
    {
      title: "Check the name",
      body: "Look it up first. Registered at another registrar is exactly what a transfer candidate looks like.",
      cta: "Look it up",
    },
    {
      title: "Unlock it",
      body: "Turn off the registrar lock in your current provider's panel. Transfers silently fail while it is on.",
    },
    {
      title: "Get the auth code",
      body: "Your current registrar must give you this on request. It usually arrives by email to the registrant address.",
    },
    {
      title: "Check the 60-day window",
      body: "Registered or transferred in the last 60 days? The registry will refuse. Wait it out.",
    },
    {
      title: "Start the transfer",
      body: "Enter the name and the auth code in the Serverlys cart and pay. Any approval email goes to the registrant address, so make sure you can open it.",
    },
    {
      title: "Approve it",
      body: "Approve it at the registrar you are leaving if it asks. For generic endings like .com, a transfer nobody rejects completes automatically within five days.",
    },
  ],
};

export const FAQ_HEAD = {
  title: "Domain transfer FAQs",
  description: "Find answers to frequently asked questions about moving a domain to Serverlys.",
};

/**
 * The long-form transfer guide (2026-12-24 SEO pass: the page ranked 83–89 for
 * "domain transfer" with ~1,000 words). ICANN facts verified on icann.org that
 * day: Transfer Policy §I.A.2.15 (one-year extension, 10-year cap), §I.A.3.7
 * (60-day denials), §I.A.3.8 (Change of Registrant lock), §I.A.5.2 (code within
 * five calendar days), §I.A.5.4 (no refusal over a payment dispute), §I.A.6.2
 * (five-day default approval); EPP status codes page; Board resolution
 * 2026.06.07.04 adopting the Transfer Policy Review (no effective date yet).
 * Serverlys facts: data/faqs.ts (free WHOIS privacy, cart + auth code), the
 * transfer tutorial (Domains → Transfers in the client area).
 */
const POLICY = "https://www.icann.org/resources/pages/transfer-policy-2016-06-01-en";
const EPP = "https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en";

export const GUIDE = {
  title: "The complete domain transfer guide",
  intro:
    "Everything you need to transfer a domain to Serverlys without surprises: what to do at your current registrar, how long each stage takes, what carries over, and how to fix a transfer that gets stuck.",
};

export const GUIDE_SECTIONS: readonly GuideSection[] = [
  {
    id: "transfer-process",
    title: "The domain transfer process, step by step",
    blocks: [
      "A domain transfer moves the registration of a name you already own from one registrar to another. The name, the website and the email addresses stay exactly the same; only the company you renew it with changes. For generic endings such as .com, .net and .org the process is set by ICANN's [Transfer Policy](" + POLICY + "), so it works the same way whichever registrar you are leaving.",
      {
        ol: [
          "**Check the domain is eligible.** Run it through our [WHOIS lookup](/whois-lookup) and look at the registered date and the status list. If it was registered or transferred in the last 60 days, it is not ready yet.",
          "**Find out who runs your DNS.** The same lookup shows the nameservers. If they belong to the registrar you are leaving, copy your DNS records somewhere else first (see the downtime section below).",
          "**Make sure you can receive the owner's email.** Approval messages and sometimes the code go to the registrant email on the domain. If WHOIS privacy hides that address, the privacy service forwards mail to you; check the address on file is one you still read before you begin.",
          "**Unlock the domain.** In your current registrar's panel, turn off the setting called registrar lock, domain lock or transfer lock. A WHOIS lookup should then no longer show clientTransferProhibited.",
          "**Get the authorisation code.** Also called the auth code, EPP code or transfer key. Under ICANN's policy, a registrar that does not let you generate it yourself must give it to you within five calendar days of asking, and it cannot refuse because of a payment dispute.",
          "**Start the transfer at Serverlys.** Enter the domain and the code in the transfer cart and pay for the year the transfer adds. You can follow it under Domains, then Transfers, in your client area.",
          "**Approve it, or let it complete.** The registrar you are leaving may email you a link to approve the transfer straight away. If nobody rejects it, the registry completes it automatically after five calendar days.",
          "**Lock it again.** Once WHOIS shows Serverlys as the registrar, check that the transfer lock is back on, auto-renew is set the way you want and the contact details are correct.",
        ],
      },
      "Prefer a walkthrough with checks at every stage? Our tutorial on [how to transfer a domain to another registrar](/tutorials/transfer-a-domain) covers the same steps in more detail.",
    ],
  },
  {
    id: "transfer-time",
    title: "How long does a domain transfer take?",
    blocks: [
      "For generic endings, up to five calendar days from the moment the transfer is requested. ICANN gives the registrar you are leaving five days to respond; if it neither approves nor rejects the transfer in that time, the registry approves it by default. If you approve it at your old registrar, it usually completes within hours.",
      "The days before the transfer starts are the part you control. Unlocking takes minutes, and most registrars show the auth code in their panel or email it within the hour. Plan for up to a week end to end, and start well before your renewal date. Our article on [how long a domain transfer takes](/blog/how-long-does-a-domain-transfer-take) breaks the timeline down stage by stage.",
    ],
  },
  {
    id: "what-carries-over",
    title: "What carries over when you transfer a domain",
    blocks: [
      {
        ul: [
          "**The time you already paid for.** A transfer moves the registration rather than restarting it. For generic endings, ICANN's policy adds one year to the existing expiry date when a transfer completes, which is what the transfer price pays for. The only cap is that a registration can never run more than ten years ahead.",
          "**The name itself.** Same spelling, same ending, same history. Search engines see no change, because the website address does not change.",
          "**Your nameservers.** A transfer does not change them on its own, so your website and email keep resolving from wherever they are hosted today.",
          "**Privacy.** WHOIS privacy is included free with every domain at Serverlys, so your personal details stay out of the public record after the move too.",
        ],
      },
      "What does not carry over is anything the old registrar provided as an extra: its free DNS hosting, email forwarding or a parked page. Make a note of those before you start.",
    ],
  },
  {
    id: "no-downtime",
    title: "Keep your website and email online during a transfer",
    blocks: [
      "Where your website and email live is decided by your nameservers and DNS records, not by which registrar holds the domain. If your nameservers point at your hosting or an independent DNS provider, the transfer changes nothing your visitors can see.",
      "The one real risk is DNS run by the registrar you are leaving. When the domain leaves, that registrar may delete the records, and the website and inbox stop working. If WHOIS shows your old registrar's nameservers, copy every record first, especially the MX records for email, then move the nameservers to your hosting before you start the transfer. Our guide to [changing nameservers](/tutorials/change-nameservers) explains how, and the [DNS propagation checker](/dns-propagation-checker) shows when the change has spread.",
      "You do not need Serverlys hosting to transfer a domain here. If you do want the website to move as well, that is a separate step, and our [free website migration](/migrations) handles it with every cloud hosting plan.",
    ],
  },
  {
    id: "60-day-lock",
    title: "The 60-day transfer lock",
    blocks: [
      "Under the Transfer Policy in force today, a registrar may refuse a transfer in two situations tied to time, and almost every registrar does:",
      {
        ul: [
          "**Within 60 days of the domain's creation date.** A name registered last month cannot move yet.",
          "**Within 60 days of a previous transfer.** A name that has just arrived somewhere has to stay there for 60 days.",
        ],
      },
      "There is a third lock people forget. After a **change of registrant**, such as a new owner name, organisation or email address, the registrar must apply a 60-day transfer lock unless you opted out when you made the change. If you need to update the owner details and transfer, transfer first and update the details afterwards.",
      "No fee or form shortens these locks. In June 2026 the ICANN Board [adopted the Transfer Policy Review recommendations](https://www.icann.org/en/board-activities-and-meetings/materials/approved-resolutions-regular-meeting-of-the-icann-board-07-06-2026-en), which are expected to cut the post-registration and post-transfer locks to 30 days once implemented. No effective date has been announced, so the 60-day rules still apply to every transfer today.",
    ],
  },
  {
    id: "which-extensions",
    title: "Which domain extensions can you transfer?",
    blocks: [
      "The price table on this page lists the extensions you can transfer to Serverlys, with the live transfer price and the renewal rate that follows. It includes the common generic endings such as .com, .net, .org, .info, .biz and .xyz, which all follow the ICANN process described here.",
      "Country-code endings such as .us or .eu are run by national registries that set their own transfer rules, timing and locks. Some move in minutes without a 60-day rule, others use a different kind of approval. If your ending is not in the table, or you are unsure how it transfers, [ask our support team](/support) before you start.",
    ],
  },
  {
    id: "from-another-registrar",
    title: "Transfer a domain from GoDaddy, Namecheap or any other registrar",
    blocks: [
      "Because the rules come from ICANN, transferring from GoDaddy, Namecheap, Squarespace, IONOS, Bluehost or any other registrar follows the same pattern. Only the names of the buttons change:",
      {
        ol: [
          "Sign in to the account that holds the domain and open the domain's settings page.",
          "Find the lock setting, often called domain lock, registrar lock or transfer lock, and switch it off.",
          "Find the option to transfer the domain away or get the authorisation code. Some panels show the code on screen; others email it to the registrant address.",
          "Check any extras the old registrar provides, such as DNS, email forwarding or bundled email, and move them first.",
          "Start the transfer in the Serverlys cart with the code, then approve it if your old registrar emails you.",
        ],
      },
      "Your old registrar can only refuse a transfer for the specific reasons the policy lists, such as fraud, a dispute or the 60-day windows. Unpaid invoices with them are a separate matter: under ICANN's policy they cannot withhold the auth code over a payment dispute, although an unpaid renewal on an expired domain is a different case (see below).",
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting a domain transfer",
    blocks: [
      {
        ul: [
          "**The auth code was rejected.** Codes are case-sensitive and easy to mistype. Paste it without spaces, and if you requested a new code since, only the newest one works. Ask your old registrar for a fresh code if in doubt.",
          "**The domain is still locked.** If WHOIS still shows clientTransferProhibited, the lock is on at your old registrar. If it shows serverTransferProhibited, the lock was set by the registry, usually for a dispute or at the owner's request, and your old registrar has to arrange its removal. ICANN's [EPP status codes](" + EPP + ") page explains every status.",
          "**The domain is inside the 60-day window.** Nothing speeds this up. Point the domain at your new hosting with a nameserver change in the meantime, and transfer when the 60 days are up.",
          "**The domain has expired.** Renew it at your current registrar first if you still can. If WHOIS shows redemptionPeriod, the name was deleted and has a 30-day window in which only the current registrar can restore it, usually for a fee. After that it becomes pendingDelete and will be released.",
          "**The transfer is pending for days.** It is waiting for the old registrar's response. Approve it there, or wait for the five-day default approval.",
          "**You see pendingTransfer and you did not ask for one.** Contact your current registrar straight away and ask them to deny it, then change your account password.",
        ],
      },
      "Still stuck? [Contact Serverlys support](/support) by email or chat with the domain name and what you see, and we will check it with you.",
    ],
  },
];
