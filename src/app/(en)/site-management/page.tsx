import { JsonLd } from "@/components/ui/json-ld";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import {
  careFromPrice,
  careOrderUrl,
  carePlans,
  formatCarePrice,
} from "@/data/care-plans";
import { SectionNav } from "../website-design/_components/hg-client";
import { StickyCta } from "../website-design/_components/sticky-cta";
import { FAQS } from "./_content";
import { Channels, Faq, FinalCta, Handles, Hero, Included, More, OneTeam, Pricing, Steps } from "./_components/hg";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";

/**
 * /site-management — rebuilt 2026-12-06 to the same structure as
 * /website-design, /website-development, /seo and /marketing (sections in
 * ./_components/hg.tsx); before that the Retell-style kit page of 2026-10-13. Plans: data/care-plans.ts (WHMCS
 * ServerCare, pids 17–19). Copy: ./_content.tsx.
 *
 * Still distinct from /managed-hosting: that page is the SERVER, this one is
 * the SITE. The image + accordion section says so in its heading.
 */

const PATH = "/site-management";
const DESCRIPTION = `Website maintenance for small businesses: daily backups, updates, security scans, uptime monitoring, content changes and reports. ServerCare from ${formatCarePrice(careFromPrice)}/mo.`;

export const metadata = pageMetadata({
  title: `Website Maintenance Plans | From ${formatCarePrice(careFromPrice)}/mo | Serverlys`,
  description: DESCRIPTION,
  path: PATH,
});

function careServiceGraph() {
  return {
    ...serviceGraph({
      name: "Website maintenance and management",
      serviceType: "Website maintenance",
      description: DESCRIPTION,
      path: PATH,
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ServerCare website maintenance plans",
      itemListElement: carePlans.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.summary,
        url: careOrderUrl(p),
        price: p.price.toFixed(2),
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price.toFixed(2),
          priceCurrency: "USD",
          unitCode: "MON",
        },
        itemOffered: { "@type": "Service", name: p.name, url: canonical(PATH) },
      })),
    },
  };
}

export default function SiteManagementPage() {
  const from = formatCarePrice(careFromPrice);
  return (
    <>
      <JsonLd data={careServiceGraph()} />
      <JsonLd data={faqGraph(FAQS, PATH)} />

      <Hero from={from} />

      <div className="relative bg-[#eef1f8]">
        <SectionNav
          items={[
            { id: "plans", label: "Pricing" },
            { id: "covered", label: "What’s covered" },
            { id: "included", label: "How it works" },
            { id: "handles", label: "What we handle" },
            { id: "how", label: "Getting started" },
            { id: "faq", label: "FAQ" },
          ]}
        />
        <Pricing />
        <Channels />
        <Included />
        <Handles />
        <div className="bg-white pt-24 lg:pt-32">
          <More />
          <OneTeam />
          <Steps />
          <Faq items={FAQS} />
        </div>
        <FinalCta />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
      <StickyCta from={from} label="Website maintenance" price={`From ${from}/mo`} heroId="care-hero" />
    </>
  );
}
