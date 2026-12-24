import { SaleBar } from "@/components/campaign/sale-bar";
import { JsonLd } from "@/components/ui/json-ld";
import { DomainHero, Manage, Reasons, Steps } from "../domain-name/_components/domain-ui";
import { TransferTable } from "./_components/transfer-table";
import { Faqs } from "@/components/ref/faqs";
import { DomainSearchApp } from "@/components/domain/domain-search-app";
import { getTldPricing } from "@/lib/domains/pricing";
import { formatPrice } from "@/data/pricing";
import type { Tld } from "@/data/tlds";
import { faqGraph, pageMetadata } from "@/lib/seo";
import { FAQ_HEAD, GUIDE, GUIDE_SECTIONS, HERO, REASONS, STEPS } from "./_content";
import { Guide } from "@/components/ref/guide";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { t as tx } from "@/i18n/t";

/**
 * Transfer a domain.
 *
 * Built from hostinger.com/domain-name-search at the owner's instruction,
 * sharing its bands via components/ref/domain/*.
 *
 * The tool is the same real <DomainSearchApp>, and that is the right one here:
 * it reports a name as `registered`, and every result row already offers the
 * transfer cart alongside the register cart. A registered name is a transfer
 * candidate, which is exactly what someone on this page has.
 *
 * 2026-12-22: the registration bands (popular extensions, explainers, the
 * registration price table) were removed. They were shared word for word with
 * /domain-name and made the two pages ~75% identical; this page now carries
 * only transfer content plus its own transfer-price table.
 *
 * No productGraph: a transfer is not priced per extension on our side — the
 * registry's transfer fee applies at checkout — so there is no honest offer
 * range to publish here. The TLD table's first-year column is registration.
 */

const PATH = "/transfer-domain";

const TITLE = "Domain Transfer: Transfer Your Domain to Serverlys";
const DESCRIPTION =
  "Transfer your domain to Serverlys without downtime. Remaining time carries over plus a year, DNS keeps resolving, and every step is explained.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** Prices come from WHMCS (lib/domains/pricing); re-render at the same cadence. */
// Rendered per request so domain prices are always the live WHMCS ones
// (lib/domains/pricing caches the WHMCS call for 60s).
export const dynamic = "force-dynamic";

/** The cost answer reads the live WHMCS transfer price for .com when it has one. */
function costFaq(tlds: readonly Tld[]) {
  const com = tlds.find((t) => t.tld === ".com");
  const price = com?.transfer;
  return {
    question: "How much does it cost to transfer a domain to Serverlys?",
    answer: price
      ? `A .com transfer is ${formatPrice(price)}, and that payment adds a year to the registration, so you are not paying for nothing. Other extensions are priced the same way: one year at that extension's normal rate.`
      : "One year at the extension's normal rate, and that payment adds a year to the registration, so you are not paying for nothing.",
    scopes: [PATH],
  };
}

const FAQ_TEXT = [
  {
    question: "Will I lose the time left on my registration?",
    answer:
      "No. A transfer moves the registration rather than restarting it, so remaining years carry over, and most registries add a further year at transfer.",
    scopes: [PATH],
  },
  {
    question: "What do I need from my current registrar?",
    answer:
      "Two things: the domain unlocked, and the authorisation code (sometimes called an EPP or transfer code). No registrar can move a domain without both.",
    scopes: [PATH],
  },
  {
    question: "Why was my transfer refused?",
    answer:
      "The most common reason is the ICANN 60-day rule, which blocks transfers for 60 days after a registration or a previous transfer. A registrar lock still being on, or an expired authorisation code, will also stop it.",
    scopes: [PATH],
  },
  {
    question: "Will my website or email go down during the transfer?",
    answer:
      "Not by itself — DNS keeps resolving from wherever it is currently hosted while the transfer runs. Copy your existing DNS records to Serverlys before it completes so nothing changes at the moment it does.",
    scopes: [PATH],
  },
  {
    question: "How long does a transfer take?",
    answer:
      "For generic endings like .com, up to five calendar days once the transfer is requested, and often a few hours if you approve it at the registrar you are leaving. If nobody rejects it, it completes automatically at the end of those five days.",
    scopes: [PATH],
  },
  {
    question: "Do I need Serverlys hosting to transfer my domain here?",
    answer:
      "No. You can transfer just the domain and keep your website and email where they are: the DNS records decide where they live, not the registrar. If you want to move the website too, our free migration with every cloud plan handles that separately.",
    scopes: [PATH],
  },
  {
    question: "Can I transfer a domain that is about to expire?",
    answer:
      "Yes, as long as it is not inside the 60-day lock. Start at least a week before the expiry date so there is time to approve it, and remember the transfer adds a year. A domain that has already expired depends on your current registrar's grace-period rules, so renew it there first if you can.",
    scopes: [PATH],
  },
  {
    question: "What is an EPP or auth code?",
    answer:
      "It is the password for a domain transfer: a code your current registrar issues that proves the owner agreed to move the domain. It is also called the authorisation code, auth code or transfer key. Treat it like a password and only enter it at the registrar you are moving to.",
    scopes: [PATH],
  },
  {
    question: "Can I transfer a domain I registered recently?",
    answer:
      "Not within 60 days of registration. ICANN's Transfer Policy lets registrars refuse transfers in the first 60 days after a domain is created or last transferred, and almost all do. You can still point it at any hosting with a nameserver change in the meantime.",
    scopes: [PATH],
  },
  {
    question: "Do I need to turn off WHOIS privacy before a transfer?",
    answer:
      "Usually not, but you do need to receive the emails sent to the domain's registrant address, which a privacy service forwards to you. If your current registrar asks you to switch privacy off before it releases the code, do it: WHOIS privacy is free with every domain at Serverlys, so you can switch it back on once the transfer completes.",
    scopes: [PATH],
  },
  {
    question: "Will my nameservers or DNS records change?",
    answer:
      "Not by themselves. A transfer keeps the nameservers the domain already uses. The exception is DNS run by the registrar you are leaving: copy those records to your hosting and switch the nameservers before you transfer, or they may be deleted when the domain leaves.",
    scopes: [PATH],
  },
  {
    question: "How do I know the transfer has finished?",
    answer:
      "Your client area shows the transfer under Domains, then Transfers, and a WHOIS lookup will list Serverlys as the registrar once it completes. Check that the transfer lock is back on afterwards.",
    scopes: [PATH],
  },
  {
    question: "Can I transfer a domain from GoDaddy or Namecheap to Serverlys?",
    answer:
      "Yes. The process is the same from any registrar for generic endings like .com: unlock the domain in your current account, get the auth code, then start the transfer in the Serverlys cart. The five-day window and the 60-day locks come from ICANN, not from the registrar.",
    scopes: [PATH],
  },
];

export default async function TransferDomainPage() {
  const { all, featured } = await getTldPricing();
  const faqs = [costFaq(all), ...FAQ_TEXT];

  return (
    /** globals.css balances headings; the reference wraps normally. */
    <div className="[&_h1]:text-wrap [&_h2]:text-wrap [&_h3]:text-wrap [&_p]:text-wrap">
      <JsonLd data={faqGraph(faqs, "/transfer-domain")} />

      <DomainHero copy={tx(HERO)} tlds={tx(featured)} tool={<DomainSearchApp tlds={tx(featured)} catalog={tx(all)} />} />
      {/* Free domain with yearly hosting, sold the reference's way (nothing renders after the sale). */}
      <SaleBar kind="domain" />
      <Reasons copy={tx(REASONS)} />
      <Steps copy={tx(STEPS)} />
      <Guide id="td-guide" title={GUIDE.title} intro={GUIDE.intro} sections={GUIDE_SECTIONS} surface="muted" />
      <TransferTable tlds={featured} />
      <Manage />

      <Faqs
        idPrefix="td"
        title={tx(FAQ_HEAD.title)}
        description={tx(FAQ_HEAD.description)}
        items={faqs.map((f) => ({
          q: f.question,
          a: [{ type: "p" as const, runs: [{ text: f.answer }] }],
        }))}
      />
      <PageBreadcrumbs trail={tx(breadcrumbTrail(PATH))} />
    </div>
  );
}
