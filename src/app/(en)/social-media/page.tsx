import { JsonLd } from "@/components/ui/json-ld";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import {
  formatSocialPrice,
  socialFromPrice,
  socialOrderUrl,
  socialPlans,
} from "@/data/social-plans";
import { SectionNav } from "../website-design/_components/hg-client";
import { StickyCta } from "../website-design/_components/sticky-cta";
import { FAQS } from "./_content";
import { Channels, Faq, FinalCta, Handles, Hero, Included, More, OneTeam, Pricing, Steps } from "./_components/hg";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";

/**
 * /social-media — rebuilt 2026-12-06 to the same structure as /website-design,
 * /website-development, /seo, /marketing and /site-management (sections in
 * ./_components/hg.tsx); before that the Retell-style kit page of 2026-10-13.
 * Plans: data/social-plans.ts (WHMCS pids 29, 36, 37, 38). Copy: ./_content.tsx.
 */

const PATH = "/social-media";
const DESCRIPTION = `Social media management for small businesses: posts planned, designed, written and published for you, comments answered and monthly reports. From ${formatSocialPrice(socialFromPrice)}/mo.`;

export const metadata = pageMetadata({
  title: `Social Media Management | From ${formatSocialPrice(socialFromPrice)}/mo | Serverlys`,
  description: DESCRIPTION,
  path: PATH,
});

function socialServiceGraph() {
  return {
    ...serviceGraph({
      name: "Social media management for small businesses",
      serviceType: "Social media management",
      description: DESCRIPTION,
      path: PATH,
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Social media management plans",
      itemListElement: socialPlans.map((p) => ({
        "@type": "Offer",
        name: `${p.name} social media plan`,
        description: p.summary,
        url: socialOrderUrl(p),
        price: p.price.toFixed(2),
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price.toFixed(2),
          priceCurrency: "USD",
          unitCode: "MON",
        },
        itemOffered: {
          "@type": "Service",
          name: `${p.name} social media plan`,
          url: canonical(PATH),
        },
      })),
    },
  };
}

export default function SocialMediaPage() {
  const from = formatSocialPrice(socialFromPrice);
  return (
    <>
      <JsonLd data={socialServiceGraph()} />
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
            { id: "covered", label: "Platforms" },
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
      <StickyCta from={from} label="Social media management" price={`From ${from}/mo`} heroId="social-hero" />
    </>
  );
}
