import { JsonLd } from "@/components/ui/json-ld";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { designFromPrice, designPlans, formatDesignPrice } from "@/data/design-plans";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { StickyCta } from "@/app/(en)/website-design/_components/sticky-cta";
import { Showcase } from "@/app/(en)/website-design/_components/showcase";
import { SectionNav } from "@/app/(en)/website-design/_components/hg-client";
import { Faq, FinalCta, H2, Hero, Included, OneTeam, Pricing, Steps, Wrap } from "@/app/(en)/website-design/_components/hg";
import { Areas, Local, Trades } from "./_components/miami";
import { MIAMI_FAQS } from "./_content";

/**
 * /web-design-miami — local landing page for the web design service
 * (2026-12-09, Edgar approved Miami targeting for web design; hosting stays a
 * global brand). Same visual system and sections as /website-design, plus
 * Miami-only sections (bilingual, local search, service areas, trades).
 *
 * Schema: Service with areaServed (City + the two counties) and the real plan
 * prices. Still no LocalBusiness, street address, geo or ratings: Edgar's
 * no-address rule stands (serverlys-seo-entity).
 */

const PATH = "/web-design-miami";
const DESCRIPTION = `Miami web design for small businesses: custom websites in English and Spanish, built on WordPress by a Miami team. Fixed prices from ${formatDesignPrice(designFromPrice)}.`;

export const metadata = pageMetadata({
  title: "Miami Web Design Company | Custom Websites | Serverlys",
  description: DESCRIPTION,
  path: PATH,
});

function miamiServiceGraph() {
  return {
    ...serviceGraph({
      name: "Miami web design for small businesses",
      serviceType: "Website design",
      description: DESCRIPTION,
      path: PATH,
    }),
    areaServed: [
      { "@type": "City", name: "Miami", containedInPlace: { "@type": "State", name: "Florida" } },
      { "@type": "AdministrativeArea", name: "Miami-Dade County, Florida" },
      { "@type": "AdministrativeArea", name: "Broward County, Florida" },
    ],
    availableLanguage: ["English", "Spanish"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website design plans",
      itemListElement: designPlans.map((p) => ({
        "@type": "Offer",
        name: `${p.name} website design`,
        description: p.summary,
        price: p.price.toFixed(2),
        priceCurrency: "USD",
        itemOffered: { "@type": "Service", name: `${p.name} website design`, url: canonical(PATH) },
      })),
    },
  };
}

export default function WebDesignMiamiPage() {
  const from = formatDesignPrice(designFromPrice);
  return (
    <>
      <JsonLd data={miamiServiceGraph()} />
      <JsonLd data={faqGraph(MIAMI_FAQS.map((f) => ({ ...f, scopes: [PATH] })), PATH)} />

      <Hero
        from={from}
        lead="Miami web design"
        rest="that brings in the work"
        lede="Custom websites for Miami businesses, in English and Spanish. Designed around the call, the booking or the quote that pays your bills, and built by a Miami team."
      />

      <div className="relative bg-[#eef1f8]">
        <SectionNav
          items={[
            { id: "plans", label: "Pricing" },
            { id: "miami", label: "Why us in Miami" },
            { id: "areas", label: "Areas" },
            { id: "included", label: "What’s included" },
            { id: "how", label: "How it works" },
            { id: "faq", label: "FAQ" },
          ]}
        />
        <Pricing />
        <Local />
        <Areas />
        <Included />

        <section id="designs" aria-labelledby="miami-showcase-heading" className="scroll-mt-40 overflow-hidden bg-[#0b0b12] py-24 text-white lg:py-32">
          <Wrap>
            <h2 id="miami-showcase-heading" className={`${H2} mx-auto max-w-[720px] text-center text-white!`}>
              Designs for businesses like yours
            </h2>
            <p className="mx-auto mt-5 max-w-[620px] text-center text-[18px] text-white/70">
              Concept homepages in our style, one per trade. Yours is designed from scratch around your business.
            </p>
          </Wrap>
          <div className="mt-14">
            <Showcase />
          </div>
        </section>

        <div className="bg-white pt-24 lg:pt-32">
          <Trades />
          <OneTeam />
          <Steps />
          <Faq
            items={MIAMI_FAQS}
            title="Miami web design FAQs"
            lede="What Miami business owners ask us before they hire a web designer."
          />
        </div>
        <FinalCta title="Your next Miami customer is already searching." />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
      <StickyCta from={from} />
    </>
  );
}
