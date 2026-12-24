import { JsonLd } from "@/components/ui/json-ld";
import { Faqs } from "@/components/ref/faqs";
import { Guide } from "@/components/ref/guide";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { canonical, faqGraph, pageMetadata } from "@/lib/seo";
import { FAQS, FAQ_HEAD, GUIDE, GUIDE_SECTIONS, HERO } from "./_content";
import { EmailChecker } from "./_components/email-checker";

/**
 * Email DNS checker (2026-12-24): MX, SPF, DKIM and DMARC for any domain.
 * Same build as /whois-lookup — hero search, accordion results, the long-form
 * Guide band and the FAQ — so the free tools read as one set. The check is
 * real: <EmailChecker> calls /api/dns/email (lib/dns/email-auth.ts).
 * English only: no /es twin.
 */

const PATH = "/email-dns-checker";
const DESCRIPTION =
  "Free email DNS checker. Look up any domain's MX, SPF, DKIM and DMARC records, count SPF DNS lookups and see what to fix so your mail reaches the inbox.";

export const metadata = pageMetadata({
  title: "Email DNS Checker: MX, SPF, DKIM & DMARC | Serverlys",
  description: DESCRIPTION,
  path: PATH,
});

const FAQ_TEXT = FAQS.map((f) => ({
  question: f.q,
  answer: f.a
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.runs.map((r) => r.text).join("")))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim(),
  scopes: [PATH],
}));

/** Free tool, no ratings: there are none, and inventing them is not on. */
const APP_GRAPH = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Email DNS Checker",
  url: canonical(PATH),
  description: DESCRIPTION,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@type": "Organization", name: "Serverlys", url: canonical("/") },
};

export default function EmailDnsCheckerPage() {
  return (
    <div className="bg-white font-display [&_h1]:text-wrap [&_h2]:text-wrap [&_h3]:text-wrap [&_p]:text-wrap">
      <JsonLd data={APP_GRAPH} />
      <JsonLd data={faqGraph(FAQ_TEXT, PATH)} />
      <EmailChecker hero={HERO} />
      <Guide id="edc-guide" title={GUIDE.title} intro={GUIDE.intro} sections={GUIDE_SECTIONS} surface="white" />
      <div className="[&>section]:bg-white [&>section]:py-14 xl:[&>section]:py-20">
        <Faqs idPrefix="edc" title={FAQ_HEAD.title} description={FAQ_HEAD.description} items={FAQS} size="lg" defaultOpen={0} />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
    </div>
  );
}
