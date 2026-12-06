import { JsonLd } from "@/components/ui/json-ld";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { formatSeoPrice, seoFromPrice, seoOrderUrl, seoPlans } from "@/data/seo-plans";
import { SectionNav } from "../website-design/_components/hg-client";
import { StickyCta } from "../website-design/_components/sticky-cta";
import { Pricing } from "../seo/_components/hg";
import { FAQS } from "./_content";
import { Channels, Faq, FinalCta, Hero, Included, More, OneTeam, Results, Steps } from "./_components/hg";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";

/**
 * /marketing — rebuilt 2026-12-06 to the same structure as /website-design,
 * /website-development and /seo (sections in ./_components/hg.tsx). Marketing
 * is sold as the SEO plans: the pricing panel is the /seo one, so prices and
 * "Choose plan" links are the WHMCS SEO products. Copy: ./_content.tsx.
 */

const PATH = "/marketing";
const DESCRIPTION = `Digital marketing for small businesses, judged on customers: local SEO, Google Business Profile, content, links and monthly reports. From ${formatSeoPrice(seoFromPrice)}/mo.`;

export const metadata = pageMetadata({
  title: `Small Business Marketing | From ${formatSeoPrice(seoFromPrice)}/mo | Serverlys`,
  description: DESCRIPTION,
  path: PATH,
});

function marketingServiceGraph() {
  return {
    ...serviceGraph({
      name: "Digital marketing for small businesses",
      serviceType: "Digital marketing",
      description: DESCRIPTION,
      path: PATH,
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Marketing plans",
      itemListElement: seoPlans.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.summary,
        url: seoOrderUrl(p),
        price: p.price.toFixed(2),
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price.toFixed(2),
          priceCurrency: "USD",
          unitCode: "MON",
        },
        itemOffered: { "@type": "Service", name: p.name, url: canonical("/seo") },
      })),
    },
  };
}

export default function MarketingPage() {
  const from = formatSeoPrice(seoFromPrice);
  return (
    <>
      <JsonLd data={marketingServiceGraph()} />
      <JsonLd
        data={faqGraph(
          FAQS.map((f) => ({ ...f, scopes: [PATH] })),
          PATH,
        )}
      />

      <Hero from={from} />

      <div className="relative bg-[#eef1f8]">
        <SectionNav
          items={[
            { id: "plans", label: "Pricing" },
            { id: "channels", label: "Why search" },
            { id: "included", label: "Every month" },
            { id: "results", label: "What it does" },
            { id: "how", label: "How it works" },
            { id: "faq", label: "FAQ" },
          ]}
        />
        <Pricing title="Marketing plans, powered by our SEO plans" />
        <Channels />
        <Included />
        <Results />
        <div className="bg-white pt-24 lg:pt-32">
          <More />
          <OneTeam />
          <Steps />
          <Faq items={FAQS} />
        </div>
        <FinalCta />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
      <StickyCta from={from} label="Small business marketing" price={`From ${from}/mo`} heroId="mkt-hero" />
    </>
  );
}
