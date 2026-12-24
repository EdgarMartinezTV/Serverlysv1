import type { FaqItem } from "@/components/ref/faqs";
import type { GuideSection } from "@/components/ref/guide";

/**
 * Copy for /email-dns-checker (built 2026-12-24 as a free linkable tool).
 *
 * Every external fact below was checked against its source that day:
 *  · RFC 7208 (SPF): one record only (§3.2/§4.5 → permerror), 10-lookup cap
 *    on include/a/mx/ptr/exists/redirect (§4.6.4), ptr "do not use" (§5.5),
 *    qualifiers (§4.6.2).
 *  · RFC 6376 (DKIM): <selector>._domainkey.<domain>, empty p= = revoked.
 *  · RFC 7489 (DMARC, 2015) is obsolete since RFC 9989 (May 2026): p, sp, rua
 *    kept; pct removed, replaced by t=y|n; record at _dmarc.<domain>.
 *  · RFC 7505 (null MX).
 *  · Google (support.google.com/a/answer/81126) and Yahoo
 *    (senders.yahooinc.com/best-practices) sender requirements from
 *    February 2024: all senders SPF or DKIM; bulk (5,000+/day to Gmail)
 *    SPF and DKIM, DMARC (p=none allowed), From alignment, one-click
 *    unsubscribe, spam rate under 0.3%.
 * What the tool itself does is in lib/dns/email-auth.ts — keep the two in step.
 */

export const HERO = {
  title: "Email DNS Checker",
  lede: "Check a domain's MX, SPF, DKIM and DMARC records in one go, and see what to fix.",
  placeholder: "Enter a domain name",
  links: [
    { label: "Business email", href: "/business-email" },
    { label: "DNS propagation checker", href: "/dns-propagation-checker" },
  ],
};

const RFC7208 = "https://www.rfc-editor.org/rfc/rfc7208.html";
const RFC6376 = "https://www.rfc-editor.org/rfc/rfc6376.html";
const RFC9989 = "https://www.rfc-editor.org/rfc/rfc9989.html";
const RFC7489 = "https://www.rfc-editor.org/rfc/rfc7489.html";
const GOOGLE = "https://support.google.com/a/answer/81126";
const YAHOO = "https://senders.yahooinc.com/best-practices/";

export const GUIDE = {
  title: "How email DNS records work, and how to fix them",
  intro:
    "Four kinds of DNS record decide whether your mail arrives and whether other people can send mail pretending to be you. Here is what each one does, what the checker's warnings mean, and how to fix the most common problems.",
};

export const GUIDE_SECTIONS: readonly GuideSection[] = [
  {
    id: "mx",
    title: "MX records: where your email is delivered",
    blocks: [
      "MX (mail exchanger) records tell other mail servers where to deliver email addressed to your domain. Each one has a priority number: senders try the lowest number first and fall back to higher numbers if it does not answer. Two records with the same number share the load.",
      "No MX records usually means the domain cannot receive email at all, or that mail is being delivered to the domain's A record by fallback, which you rarely want. A single MX record of priority 0 pointing at \".\" is a \"null MX\" ([RFC 7505](https://www.rfc-editor.org/rfc/rfc7505.html)): it says on purpose that the domain accepts no email, which is good practice for domains that never receive mail.",
    ],
  },
  {
    id: "spf",
    title: "SPF: which servers may send as your domain",
    blocks: [
      "SPF (Sender Policy Framework, [RFC 7208](" + RFC7208 + ")) is a TXT record on your domain that starts with v=spf1 and lists the servers allowed to send mail for it. Receivers check the server a message came from against that list. The parts you will see:",
      {
        ul: [
          "**ip4: and ip6:** list addresses or ranges directly. They cost no DNS lookups.",
          "**include:** pulls in another domain's SPF record, which is how you authorise a provider such as Google Workspace, Microsoft 365 or a newsletter tool.",
          "**a and mx** authorise the servers your domain's A or MX records point to.",
          "**all** comes last and decides what happens to everyone else: -all means fail, ~all means softfail (treat as suspicious), ?all means neutral, and +all means pass, which lets anyone send as you.",
        ],
      },
      "**Multiple SPF records.** A domain may publish only one SPF record. With two or more, receivers return a permanent error and SPF fails for all of your mail. It usually happens when a second provider's setup guide says \"add this TXT record\" and nobody merges it. The fix is one record with every include in it, for example v=spf1 include:_spf.google.com include:servers.mcsv.net ~all.",
      "**Too many DNS lookups.** RFC 7208 caps the include, a, mx, ptr, exists and redirect terms at 10 lookups for the whole check, counting the ones inside every included record. Past 10, SPF returns a permanent error. Our checker follows each include and counts them for you. To get under the limit, remove includes for services you no longer use, replace a and mx with the ip4: addresses they resolve to, and avoid ptr, which the RFC says should not be published.",
    ],
  },
  {
    id: "dkim",
    title: "DKIM: a signature that proves the message is yours",
    blocks: [
      "DKIM (DomainKeys Identified Mail, [RFC 6376](" + RFC6376 + ")) adds a cryptographic signature to every message you send. The public key that verifies it is published in DNS at selector._domainkey.yourdomain, where the selector is a name your email provider chooses, so one domain can have several keys at once (one per provider, or old and new during a key change).",
      "Because the selector can be anything, no tool can list every DKIM key a domain has. Ours tries the ones common providers use (google, selector1, selector2, default, k1, s1, mail and dkim) plus any you type in. To find yours, open a message you sent, view the original headers and look for s= in the DKIM-Signature line. A key with an empty p= value has been revoked on purpose. If your provider supports 2048-bit keys, use them rather than 1024-bit ones.",
    ],
  },
  {
    id: "dmarc",
    title: "DMARC: what receivers should do when checks fail",
    blocks: [
      "DMARC is a TXT record at _dmarc.yourdomain that ties SPF and DKIM to the address people actually see in the From line, tells receivers what to do with mail that fails, and asks them to send you reports. The tags that matter:",
      {
        ul: [
          "**p** is the policy: none (monitor only), quarantine (send failing mail to spam) or reject (refuse it).",
          "**sp** is the policy for subdomains; without it, they follow p.",
          "**rua** is the address that receives daily aggregate reports, which show every server sending mail as your domain and whether it passed.",
          "**pct** applied the policy to only a percentage of failing mail. It was defined in [RFC 7489](" + RFC7489 + "); [RFC 9989](" + RFC9989 + "), which replaced it in May 2026, removed pct and added t=y as a test-mode flag instead.",
        ],
      },
      "**Stuck on p=none.** p=none is the right place to start, but it protects nothing: mail that fails is still delivered. Add a rua address, read the reports for a few weeks until every service you use passes SPF or DKIM, then move to p=quarantine and finally p=reject. Mail from a server you forgot about is what the reports are there to catch before you tighten the policy.",
    ],
  },
  {
    id: "gmail-yahoo",
    title: "What Gmail and Yahoo require from senders",
    blocks: [
      "Since February 2024, [Google](" + GOOGLE + ") and [Yahoo](" + YAHOO + ") have enforced sender requirements. Every sender must set up SPF or DKIM for their domain. Bulk senders (Google defines them as sending more than 5,000 messages a day to Gmail accounts) must have SPF and DKIM, publish a DMARC record (p=none is accepted), make the From domain align with the SPF or DKIM domain, offer one-click unsubscribe on marketing mail and keep their spam rate below 0.3%.",
      "Even if you send far less than that, setting up all three is the simplest way to stay out of spam folders. If your messages already land there, our guide to [why emails go to spam](/blog/why-are-my-emails-going-to-spam) walks through the other causes, and the [email deliverability tutorial](/tutorials/email-deliverability) covers the setup step by step.",
    ],
  },
  {
    id: "fix-checklist",
    title: "A quick fix checklist",
    blocks: [
      {
        ol: [
          "Make sure the MX records point at your current email provider, and remove any left over from an old one.",
          "Keep exactly one SPF record, with an include for every service that sends as your domain and ~all or -all at the end, under 10 lookups.",
          "Turn on DKIM signing in each sending service and publish the key it gives you. Our tutorial shows [how to set up DKIM](/tutorials/set-up-dkim).",
          "Publish a DMARC record with p=none and a rua address, then tighten it once the reports are clean. See [how to set up DMARC](/tutorials/set-up-dmarc).",
          "Run this checker again: DNS changes can take a while to reach every resolver, and the [DNS propagation checker](/dns-propagation-checker) shows how far they have got.",
        ],
      },
      "For the background on all three records, read our guide to [SPF, DKIM and DMARC](/blog/email-security-spf-dkim-dmarc). And if you would rather not manage this yourself, [Serverlys business email](/business-email) comes with the records it needs.",
    ],
  },
];

export const FAQ_HEAD = {
  title: "Email DNS questions",
  description: "",
};

export const FAQS: readonly FaqItem[] = [
  {
    q: "What does this email DNS checker look up?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Four things: the domain's MX records (sorted by priority), its SPF record with every mechanism listed and the DNS lookups counted, its DMARC policy, and DKIM keys for the common selectors plus any selector you add. Each query goes to Cloudflare's 1.1.1.1 resolver, with Google's 8.8.8.8 as a fallback, so you see what the rest of the internet sees. Nothing is stored.",
          },
        ],
      },
    ],
  },
  {
    q: "Why does it say no DKIM was found when I have DKIM set up?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "DKIM keys live under a selector name your email provider picks, and DNS has no way to list them all. We try google, selector1, selector2, default, k1, s1, mail and dkim. If your provider uses something else, find the s= value in the DKIM-Signature header of a message you sent and enter it in the selector field.",
          },
        ],
      },
    ],
  },
  {
    q: "Can I have two SPF records?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "No. RFC 7208 allows one SPF record per domain, and receivers treat two or more as a permanent error, so SPF fails for every message. Merge them into one v=spf1 record that includes every service you send from.",
          },
        ],
      },
    ],
  },
  {
    q: "What is the SPF 10 DNS lookup limit?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Each include, a, mx, ptr, exists and redirect term makes the receiver do a DNS lookup, and so do the same terms inside every record you include. RFC 7208 caps the total at 10; beyond that SPF returns a permanent error. ip4 and ip6 don't count, so swapping lookups for addresses, and removing services you no longer use, brings the count down.",
          },
        ],
      },
    ],
  },
  {
    q: "Should I use ~all or -all?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Both are fine once your record lists every server that sends for you. ~all (softfail) asks receivers to treat unlisted senders as suspicious, -all (fail) says they are not authorised. Most domains rely on DMARC to decide what actually happens to failing mail, so ~all is a common, safe choice. Never use +all: it authorises everyone.",
          },
        ],
      },
    ],
  },
  {
    q: "Is DMARC p=none enough?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "It meets Google's and Yahoo's bulk-sender requirement, which accepts p=none, but it doesn't stop anyone spoofing your domain: failing mail is still delivered. Use it to collect reports first, then move to p=quarantine and p=reject once your legitimate mail passes.",
          },
        ],
      },
    ],
  },
  {
    q: "Do I need SPF, DKIM and DMARC if I only send a little email?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Since February 2024 Gmail and Yahoo require every sender to have at least SPF or DKIM, and bulk senders need all three. Small senders benefit too: without them your mail is easier to fake and more likely to land in spam.",
          },
        ],
      },
    ],
  },
  {
    q: "I changed my records. Why does the checker still show the old ones?",
    a: [
      {
        type: "p",
        runs: [
          {
            text: "Resolvers keep a copy of each record until its TTL runs out, so a change can take from minutes to a few hours to show everywhere. Check again later, or use our ",
          },
          { text: "DNS propagation checker", href: "/dns-propagation-checker" },
          { text: " to see which servers around the world already have the new value." },
        ],
      },
    ],
  },
];
