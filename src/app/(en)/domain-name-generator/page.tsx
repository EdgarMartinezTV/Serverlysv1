import { JsonLd } from "@/components/ui/json-ld";
import { Faqs } from "@/components/ref/faqs";
import { Guide } from "@/components/ref/guide";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { getTldPricing } from "@/lib/domains/pricing";
import { canonical, faqGraph, pageMetadata } from "@/lib/seo";
import { FAQS, FAQ_HEAD, GUIDE, GUIDE_SECTIONS, HERO } from "./_content";
import { NameGenerator } from "./_components/name-generator";

/**
 * Domain name generator (2026-12-24): keyword in, brandable name ideas out,
 * across every extension we sell. Built like /whois-lookup (hero search,
 * results, Guide band, FAQ). Ideas are generated client-side and
 * deterministically (_components/generate.ts); availability is only asked
 * for one name at a time, through the existing rate-limited
 * /api/domains/check. English only: no /es twin.
 */

const PATH = "/domain-name-generator";
const DESCRIPTION =
  "Free domain name generator. Turn a keyword into 100+ brandable domain name ideas across every extension we sell, then check any of them in one click.";

export const metadata = pageMetadata({
  title: "Domain Name Generator: Free Brandable Ideas | Serverlys",
  description: DESCRIPTION,
  path: PATH,
});

// Extensions and prices are the live WHMCS ones (cached 60s in lib/domains/pricing), as on /whois-lookup.
export const dynamic = "force-dynamic";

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
  name: "Domain Name Generator",
  url: canonical(PATH),
  description: DESCRIPTION,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@type": "Organization", name: "Serverlys", url: canonical("/") },
};

export default async function DomainNameGeneratorPage() {
  const { all } = await getTldPricing();
  return (
    <div className="bg-white font-display [&_h1]:text-wrap [&_h2]:text-wrap [&_h3]:text-wrap [&_p]:text-wrap">
      <JsonLd data={APP_GRAPH} />
      <JsonLd data={faqGraph(FAQ_TEXT, PATH)} />
      <NameGenerator hero={HERO} tlds={all} />
      <Guide id="dng-guide" title={GUIDE.title} intro={GUIDE.intro} sections={GUIDE_SECTIONS} surface="white" />
      <div className="[&>section]:bg-white [&>section]:py-14 xl:[&>section]:py-20">
        <Faqs idPrefix="dng" title={FAQ_HEAD.title} description={FAQ_HEAD.description} items={FAQS} size="lg" defaultOpen={0} />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
    </div>
  );
}
