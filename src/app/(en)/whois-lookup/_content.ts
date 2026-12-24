import type { FaqItem } from "@/components/ref/faqs";
import type { GuideSection } from "@/components/ref/guide";

/**
 * Copy for /whois-lookup.
 *
 * Layout rebuilt from hostinger.com/whois at the owner's instruction
 * (2026-11-24): lavender hero with the pill search, the results block
 * (accordion record + "Want similar domain name?" + transfer card), three
 * feature columns, the "What is the Whois lookup tool?" split and "Whois
 * FAQs". The headings follow the reference; the body copy is ours and says
 * what OUR tool does — in particular it never promises an owner's personal
 * details, because since GDPR the registries do not publish them for most
 * domains, and a lookup page that claims otherwise is misleading.
 */

export const HERO = {
  title: "WHOIS Domain Lookup",
  lede: "Find out everything you need to know about a domain name.",
  placeholder: "Enter a domain name",
  links: [
    { label: "Buy a domain", href: "/domain-name" },
    { label: "Domain transfer", href: "/transfer-domain" },
  ],
};

export const FEATURES = [
  {
    icon: "globe",
    title: "Check domain name availability",
    runs: [
      {
        text: "Our WHOIS search tells you straight away whether a domain is taken. If it's free, our ",
      },
      { text: "domain checker", href: "/domain-name" },
      {
        text: " shows every extension and its price, so you can register it for your site.",
      },
    ],
  },
  {
    icon: "globe-search",
    title: "Find a domain name owner",
    runs: [
      {
        text: "If the name you want is taken, see its public record: the registrar it's held with, its nameservers and whatever contact details the registry publishes. Most owners' personal details are hidden for privacy.",
      },
    ],
  },
  {
    icon: "history",
    title: "See the domain expiration date",
    runs: [
      {
        text: "Find out when a domain is due to expire, so you can renew yours in time, or be ready to register a name you want if its current owner lets it go.",
      },
    ],
  },
] as const;

export const WHAT_IS = {
  title: "What is the Whois lookup tool?",
  body: "Our Whois lookup tool shows the latest data published in the official domain registration databases, read live from the registry. Use it as many times as you want, for free.",
  howTitle: "How does it work?",
  how: "Whenever someone registers a domain name, their registrar records it with the registry that runs that extension, under ICANN's rules. Part of that record is made public, and our lookup reads it straight from the source over RDAP, the modern replacement for WHOIS.",
};

/**
 * The long-form guide below the tool (2026-12-24 SEO pass: ~650 words, pos ~55
 * for "whois lookup"). External facts verified on icann.org that day: the RDAP
 * page (WHOIS no longer required for gTLDs from 28 January 2025, except .com,
 * .name and .post; RDAP mandatory) and the EPP status codes page. Field names
 * match what our result block actually shows (whois-tool.tsx).
 */
const EPP = "https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en";

export const GUIDE = {
  title: "How to use a WHOIS domain lookup",
  intro:
    "A WHOIS lookup answers three everyday questions: is this domain taken, where is it registered, and when does it expire. Here is how to read a record and what to do with what you find.",
};

export const GUIDE_SECTIONS: readonly GuideSection[] = [
  {
    id: "whois-and-rdap",
    title: "WHOIS and RDAP: what a domain lookup reads",
    blocks: [
      "WHOIS is the decades-old system for looking up who a domain is registered to. Its replacement is RDAP, the Registration Data Access Protocol, developed by the IETF. RDAP returns the same kind of registration data, but in a structured format, with support for international characters and a standard way to find the right server for each domain.",
      "The switch is already official. According to [ICANN](https://www.icann.org/rdap), since 28 January 2025 registries and registrars of generic domains are no longer required to run WHOIS services (except for .com, .name and .post), while RDAP is mandatory for all of them. That is why our tool reads RDAP: it asks the registry for the domain's record, then follows the registry's link to the registrar's own RDAP server for the registrar and contact details. People still say \"WHOIS lookup\", and both names describe the same public record.",
    ],
  },
  {
    id: "read-a-record",
    title: "How to read a WHOIS record, field by field",
    blocks: [
      "Each result opens with the domain information, then the registrar details, any published contacts and the raw registry data. These are the fields that matter most:",
      {
        ul: [
          "**Registered on.** The date the domain was first created. It tells you how old a name is, and whether it is still inside the 60-day window in which most registrars refuse transfers.",
          "**Updated on.** The last time something in the record changed, such as nameservers, contacts or status.",
          "**Expires on.** The date the current registration period ends. A renewal moves it forward; if it is in the past, see the expiry section below.",
          "**Registrar.** The company the domain is registered through, with its IANA ID. This is the answer to \"where is this domain registered\", and the company to contact about it.",
          "**Name servers.** The servers that answer DNS queries for the domain. They usually reveal the DNS or hosting provider, which is often a different company from the registrar.",
          "**Status.** One or more EPP status codes describing what can and cannot happen to the domain right now (explained in the next section).",
          "**DNSSEC.** Whether the domain's DNS answers are cryptographically signed, which protects visitors from forged responses.",
          "**Contacts.** Registrant, administrative, technical and billing contacts, where the registry publishes them. For most domains these are redacted (see below).",
          "**Abuse contact.** The registrar's email and phone for reporting spam, phishing or malware on the domain.",
        ],
      },
    ],
  },
  {
    id: "status-codes",
    title: "Domain status codes explained",
    blocks: [
      "Status codes come from the EPP protocol registries use. Codes starting with client are set by the registrar; codes starting with server are set by the registry. ICANN's [EPP status codes](" + EPP + ") page is the full reference. The ones you will see most often:",
      {
        ul: [
          "**ok**: the normal state, with no pending operations or restrictions.",
          "**clientTransferProhibited**: the registrar lock is on, so transfers to another registrar are refused. This is normal and protects against hijacking; turn it off only when you want to transfer.",
          "**clientUpdateProhibited** and **clientDeleteProhibited**: the registrar has blocked changes to, or deletion of, the domain.",
          "**serverTransferProhibited**: the registry itself is blocking transfers, usually because of a dispute, at the owner's request or during redemption.",
          "**clientHold** or **serverHold**: the domain is not active in DNS, so it does not resolve. It often relates to non-payment, a legal dispute or a pending deletion.",
          "**pendingTransfer**: a transfer has been requested. If you own the domain and did not ask for one, contact your registrar straight away.",
          "**autoRenewPeriod**: the registry has just renewed an expired domain automatically, and a short grace period is running.",
          "**redemptionPeriod**: the registrar asked for the domain to be deleted. It is held for 30 days, during which only the current registrar can restore it.",
          "**pendingDelete**: the redemption period has passed; the domain will be purged and then become available to register.",
        ],
      },
    ],
  },
  {
    id: "redacted",
    title: "Why owner details are redacted",
    blocks: [
      "If you are looking for a domain owner's name, email or phone number, you will usually find \"REDACTED FOR PRIVACY\", a privacy service, or the registrar's details instead. Since 2018, data protection laws such as the GDPR, and ICANN policy that followed, have required registries and registrars to keep personal data of individuals out of public records. On top of that, many owners turn on a WHOIS privacy service.",
      "Organisations sometimes still publish their company name and a role email, and some country-code registries publish more or less than others. Redaction is not a sign that something is wrong with a domain: it is the default. If you own a domain, our guide to [WHOIS privacy protection](/blog/whois-privacy-protection) explains what is hidden and what stays public. At Serverlys, WHOIS privacy is included free with every domain.",
    ],
  },
  {
    id: "registered-vs-hosted",
    title: "Where a domain is registered vs where a site is hosted",
    blocks: [
      "The registrar shown in a WHOIS lookup is where the domain is registered: the company it is renewed through. It is not necessarily where the website is hosted. A domain can be registered with one company, use a second company's DNS and have its website and email hosted by others.",
      {
        ul: [
          "**To find where a domain is registered**, read the registrar line in the result. Our guide on [finding where your domain is registered](/blog/where-is-my-domain-registered) shows how to use it to recover access to an account you forgot.",
          "**To find who runs its DNS**, look at the name servers. Names like ns1.examplehost.com usually point to the DNS or hosting provider.",
          "**To find who hosts the website**, look up the domain's A record and see which network the IP address belongs to. Our [DNS propagation checker](/dns-propagation-checker) shows the records, and the guide to [finding who is hosting a website](/blog/who-is-hosting-this-website) walks through the rest.",
        ],
      },
    ],
  },
  {
    id: "contact-owner",
    title: "How to contact a domain owner",
    blocks: [
      "If the record shows a registrant email or organisation, that is the simplest route. When the contacts are redacted, many registrars publish a web form or a forwarding address that passes your message to the owner without revealing who they are; look for it in the registrar details or on the registrar's website. To report spam, phishing or malware, use the registrar's abuse contact shown in the result.",
      "If you want to buy a domain that is taken, be careful with unsolicited replies and never pay outside a reputable escrow or marketplace. And if the name is simply taken, it is often quicker to find a strong alternative: our [domain name search](/domain-name) shows every available extension and its price.",
    ],
  },
  {
    id: "expiring",
    title: "What to do if your domain is about to expire",
    blocks: [
      "Look up your own domain and check the Expires on date. If it is coming up, renew it at the registrar shown in the result, and switch on auto-renew so it does not happen again. Make sure the email address on your registrar account is one you read, because renewal reminders go there.",
      "If the date has already passed, act quickly. Most registrars keep an expired domain for a grace period in which it can still be renewed at the normal price. After that, a domain that shows redemptionPeriod can only be restored by the current registrar for 30 days, usually at a higher fee, before it becomes pendingDelete and is released for anyone to register. Our article on [what happens when a domain expires](/blog/what-happens-when-a-domain-expires) covers each stage.",
      "Unhappy with your current registrar? You can [transfer your domain to Serverlys](/transfer-domain) as long as it is not expired and was not registered or transferred in the last 60 days. The time you have left carries over, and the transfer adds a year.",
    ],
  },
];

export const FAQ_HEAD = {
  title: "Whois FAQs",
  description:
    "Find answers to frequently asked questions about the Whois lookup database.",
};

const p = (text: string): FaqItem["a"][number] => ({ type: "p", runs: [{ text }] });

export const FAQS: readonly FaqItem[] = [
  {
    q: "What is the whois database?",
    a: [
      p(
        "It isn't one single database. Each registry keeps the records for its own extensions (Verisign for .com, for example), under rules set by ICANN for generic domains. Today those records are published over RDAP, the structured successor to WHOIS.",
      ),
      p(
        "A record shows when a domain was registered and when it expires, which registrar manages it, its nameservers and status codes, and any contact details the registry or registrar chooses to publish.",
      ),
    ],
  },
  {
    q: "What is whois privacy?",
    a: [
      p(
        "Whois privacy keeps your name, address, email and phone number out of the public record. In their place, the record shows the registrar's or a privacy service's details, and messages are forwarded to you. Serverlys includes it free with every domain.",
      ),
    ],
  },
  {
    q: "Is the whois checker tool free to use?",
    a: [
      p(
        "Yes. There's no account to create and nothing to pay. You can look up as many domains as you like; there is only a short per-minute limit, so the lookup stays fast for everyone.",
      ),
    ],
  },
  {
    q: "How to use the whois data search tool?",
    a: [
      p(
        "Type a domain name, like example.com, in the search box at the top of this page and press the arrow. You'll see its registration record: the dates, registrar, status and nameservers first, then the registrar details, any published contacts and the raw registry data. Each section opens and closes with a click.",
      ),
    ],
  },
  {
    q: "How to update your whois information?",
    a: [
      p(
        "Your contact details are kept by your registrar, so you change them there, not at the registry. If your domain is with Serverlys, sign in to the client area, open the domain and edit its contact information. The public record updates once the registry receives the change, usually within minutes.",
      ),
    ],
  },
  {
    q: "Why are some whois entries hidden?",
    a: [
      p(
        "Since 2018, data protection laws such as the GDPR and ICANN's own policy have required registries and registrars to hide personal data from public records. Many owners also turn on a privacy service. Where details are hidden, you'll see text such as \"REDACTED FOR PRIVACY\" or the registrar's contact instead, and you can usually reach the owner through the registrar.",
      ),
    ],
  },
  {
    q: "What is the process for hiding whois information?",
    a: [
      p(
        "Turn on whois privacy (also called domain privacy or ID protection) at your registrar. With Serverlys it's included free: open the domain in the client area and check that privacy protection is switched on. Personal details for most domains are also redacted by the registry automatically.",
      ),
    ],
  },
  {
    q: "How can I check where a domain is registered?",
    a: [
      p(
        "Type the domain into the lookup above and open the registrar details. The registrar name, with its IANA ID, is the company the domain is registered with. If it is your domain and you have forgotten the account, contact that registrar with proof of ownership.",
      ),
    ],
  },
  {
    q: "What is the difference between WHOIS and RDAP?",
    a: [
      p(
        "They publish the same registration data. RDAP is the newer protocol: structured, internationalised and able to point to the right server for each domain. ICANN no longer requires generic-domain registries and registrars to run WHOIS (except for .com, .name and .post) since 28 January 2025, while RDAP is mandatory.",
      ),
    ],
  },
  {
    q: "What does clientTransferProhibited mean?",
    a: [
      p(
        "It means the registrar lock is on, so the domain cannot be transferred to another registrar. It is a normal, protective setting. If you want to transfer your domain, turn the lock off at your registrar first, and it will disappear from the lookup.",
      ),
    ],
  },
  {
    q: "Can a WHOIS lookup tell me who hosts a website?",
    a: [
      p(
        "Not directly. WHOIS shows the registrar and the name servers. The name servers often reveal the DNS or hosting provider, and the domain's A record shows the server's IP address, which identifies the host.",
      ),
    ],
  },
  {
    q: "Why does the lookup show no data for some domains?",
    a: [
      p(
        "Either the domain is not registered, in which case you can buy it, or its registry does not publish a public record our tool can read. Some country-code registries run their own lookup services with their own rules.",
      ),
    ],
  },
  {
    q: "Can the whois search tool be used to register domains?",
    a: [
      p(
        "Not by itself, as it only reads public records. When a lookup shows a domain is available, use the Buy domain link in the result, or the suggestions next to it, to add it to your cart and register it.",
      ),
    ],
  },
];
