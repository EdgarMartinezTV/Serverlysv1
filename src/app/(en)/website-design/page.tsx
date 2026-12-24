import Link from "next/link";
import { JsonLd } from "@/components/ui/json-ld";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { designFromPrice, designPlans, formatDesignPrice } from "@/data/design-plans";
import { FAQS } from "./_content";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { StickyCta } from "./_components/sticky-cta";
import { Showcase } from "./_components/showcase";
import { SectionNav } from "./_components/hg-client";
import { Channels, Faq, FinalCta, Grow, H2, Hero, Included, OneTeam, Pricing, Steps, Wrap } from "./_components/hg";

/**
 * /website-design — rebuilt 2026-12-05 to the structure of hostinger.com/ecommerce
 * (Edgar: "exactly like this"; sections in ./_components/hg.tsx). Before that,
 * the same day: a sales rebuild (was the Retell-style kit page of 2026-10-13). Built from a market study of how DreamHost, GoDaddy, Bluehost,
 * Network Solutions, Wix, Squarespace, Hibu, Scorpion and WebFX sell design;
 * strategy notes live in ./_components/sections.tsx. Plans:
 * data/design-plans.ts. FAQ copy: ./_content.tsx.
 *
 * Order follows the buyer's questions: what is it (hero) → why custom
 * (before/after, anatomy) → how (process) → which plan (finder) → how much
 * (pricing, market cost) → what if it goes wrong (guarantee) → is it for me
 * (industries, FAQ) → do it (final CTA).
 *
 * The FAQ schema uses THIS page's questions, because `faqGraph` may only be
 * emitted for Q&As the page visibly renders.
 */

const PATH = "/website-design";
const DESCRIPTION = `Custom website design for small businesses: a custom homepage, WordPress build, style guide, SEO-friendly blog and analytics. From ${formatDesignPrice(designFromPrice)}.`;

export const metadata = pageMetadata({
  // Keyword first, ≤60 chars (53 at $1,399); price read from data/design-plans.
  title: `Small Business Website Design from ${formatDesignPrice(designFromPrice)} | Serverlys`,
  description: DESCRIPTION,
  path: PATH,
});

/** Service schema with the three plan prices as an OfferCatalog. */
function designServiceGraph() {
  return {
    ...serviceGraph({
      name: "Custom website design for small businesses",
      serviceType: "Website design",
      description: DESCRIPTION,
      path: PATH,
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website design plans",
      itemListElement: designPlans.map((p) => ({
        "@type": "Offer",
        name: `${p.name} website design`,
        description: p.summary,
        price: p.price.toFixed(2),
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: p.price.toFixed(2),
          priceCurrency: "USD",
        },
        itemOffered: {
          "@type": "Service",
          name: `${p.name} website design`,
          url: canonical(PATH),
        },
      })),
    },
  };
}

export default function WebsiteDesignPage() {
  const from = formatDesignPrice(designFromPrice);
  return (
    <>
      <JsonLd data={designServiceGraph()} />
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
            { id: "channels", label: "Channels" },
            { id: "included", label: "What’s included" },
            { id: "designs", label: "Designs" },
            { id: "how", label: "How it works" },
            { id: "faq", label: "FAQ" },
          ]}
        />
        <Pricing />
        <Channels />
        <Included />

        {/* Dark band — Hostinger shows customer stories here; we have none to
            show yet, so the band carries our design concepts (labelled). */}
        <section id="designs" aria-labelledby="design-showcase-heading" className="scroll-mt-40 overflow-hidden bg-[#0b0b12] py-24 text-white lg:py-32">
          <Wrap>
            <h2 id="design-showcase-heading" className={`${H2} mx-auto max-w-[720px] text-center text-white!`}>
              Designs for businesses like yours
            </h2>
            <p className="mx-auto mt-5 max-w-[620px] text-center text-[18px] text-white/70">
              Concept homepages in our style, one per trade. Yours is designed from scratch around your business.
            </p>
            <p className="mx-auto mt-3 max-w-[620px] text-center text-[16px] text-white/70">
              See what we build for{" "}
              <Link href="/restaurant-websites" className="text-white underline underline-offset-4 hover:text-[#8c9eff]">restaurants</Link>,{" "}
              <Link href="/cleaning-company-websites" className="text-white underline underline-offset-4 hover:text-[#8c9eff]">cleaning companies</Link>{" "}
              and{" "}
              <Link href="/website-design/industries" className="text-white underline underline-offset-4 hover:text-[#8c9eff]">every other industry</Link>.
            </p>
          </Wrap>
          <div className="mt-14">
            <Showcase />
          </div>
        </section>

        <div className="bg-white pt-24 lg:pt-32">
          <Grow />
          <OneTeam />
          <Steps />
          <Faq items={FAQS} />
        </div>
        <FinalCta />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
      <StickyCta from={from} />
    </>
  );
}
