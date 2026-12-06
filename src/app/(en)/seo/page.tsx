import { JsonLd } from "@/components/ui/json-ld";
import { faqsFor } from "@/data/faqs";
import { formatSeoPrice, seoFromPrice, seoOrderUrl, seoPlans } from "@/data/seo-plans";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { SectionNav } from "../website-design/_components/hg-client";
import { StickyCta } from "../website-design/_components/sticky-cta";
import { Channels, Faq, FinalCta, Handles, Hero, Included, More, OneTeam, Pricing, Steps } from "./_components/hg";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";

const PATH = "/seo";
const DESCRIPTION = `SEO services for small businesses: keyword research, local SEO, Google Business Profile, technical fixes, link building and monthly reports. From ${formatSeoPrice(seoFromPrice)}/mo.`;

export const metadata = pageMetadata({
  title: `SEO Services for Small Business | From ${formatSeoPrice(seoFromPrice)}/mo | Serverlys`,
  description: DESCRIPTION,
  path: PATH,
});

/**
 * Service schema with the real plan prices as an OfferCatalog, so the page
 * can surface as a priced service. Prices come from data/seo-plans.ts (the
 * WHMCS store) — the same array the plan cards render.
 */
function seoServiceGraph() {
  const base = serviceGraph({
    name: "SEO services for small businesses",
    serviceType: "Search engine optimization",
    description: DESCRIPTION,
    path: PATH,
  });
  return {
    ...base,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SEO plans",
      itemListElement: seoPlans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        description: plan.summary,
        url: seoOrderUrl(plan),
        price: plan.price.toFixed(2),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: plan.price.toFixed(2),
          priceCurrency: "USD",
          unitCode: "MON",
          referenceQuantity: {
            "@type": "QuantitativeValue",
            value: 1,
            unitCode: "MON",
          },
        },
        itemOffered: { "@type": "Service", name: plan.name, url: canonical(PATH) },
      })),
    },
  };
}

/**
 * /seo — rebuilt 2026-12-06 to the same structure as /website-design and
 * /website-development (hostinger.com/ecommerce sections, hostinger.com/vps-hosting
 * hero); sections in ./_components/hg.tsx. Before that: the Retell-style kit
 * page (git history). Plans: data/seo-plans.ts. FAQs: faqsFor("/seo").
 */
export default function SeoPage() {
  const faqs = faqsFor(PATH);
  const from = formatSeoPrice(seoFromPrice);
  return (
    <>
      <JsonLd data={seoServiceGraph()} />
      <JsonLd data={faqGraph(faqs, PATH)} />

      <Hero from={from} />

      <div className="relative bg-[#eef1f8]">
        <SectionNav
          items={[
            { id: "plans", label: "Pricing" },
            { id: "channels", label: "Where you rank" },
            { id: "included", label: "Every month" },
            { id: "handles", label: "What we handle" },
            { id: "how", label: "How it works" },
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
          <Faq items={faqs} />
        </div>
        <FinalCta />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
      <StickyCta from={from} label="SEO services" price={`From ${from}/mo`} heroId="seo-hero" />
    </>
  );
}
