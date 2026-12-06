import { JsonLd } from "@/components/ui/json-ld";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { SectionNav } from "../website-design/_components/hg-client";
import { StickyCta } from "../website-design/_components/sticky-cta";
import { FAQS, PLANS } from "./_copy";
import { After, Channels, Faq, FinalCta, Hero, Included, LOWEST_RATE, OneTeam, Pricing, Steps, Work } from "./_components/hg";

/**
 * /website-development — rebuilt 2026-12-06 to the same structure as
 * /website-design (hostinger.com/ecommerce sections, hostinger.com/vps-hosting
 * hero); sections in ./_components/hg.tsx. Before that: the Retell-style kit
 * page of 2026-10-13 (git history).
 *
 * Rates, commitments and FAQs are unchanged from ./_copy.ts — Edgar's own
 * published rates, no turnaround promise, no invented reviews.
 *
 * ⚠ The FAQ schema uses THIS page's questions: `faqGraph` may only be emitted
 * on a page that visibly renders the same Q&As.
 */

const PATH = "/website-development";
const DESCRIPTION =
  "Custom web development for small businesses: features, bookings, payments and integrations, scoped in writing first. $129/hr, or from $99/hr on retainer.";

export const metadata = pageMetadata({
  title: "Custom Web Development Services | Serverlys",
  description: DESCRIPTION,
  path: PATH,
});

/** Service schema with the published rates as an OfferCatalog. */
function devServiceGraph() {
  const [hours, retainer] = PLANS.cards;
  const offers = [
    { name: hours.name, price: hours.rows[0].price },
    ...retainer.rows.map((r) => ({ name: `${retainer.name}, ${r.label.replace(" •", "").toLowerCase()} a month`, price: r.price })),
  ];
  return {
    ...serviceGraph({
      name: "Custom web development",
      serviceType: "Web application development",
      description: DESCRIPTION,
      path: PATH,
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web development rates",
      itemListElement: offers.map((o) => ({
        "@type": "Offer",
        name: o.name,
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: Number(o.price.slice(1)).toFixed(2),
          priceCurrency: "USD",
          unitText: "hour",
        },
        itemOffered: { "@type": "Service", name: "Custom web development", url: canonical(PATH) },
      })),
    },
  };
}

export default function WebsiteDevelopmentPage() {
  const faqs = FAQS.items.map((f) => ({ question: f.q, answer: f.a }));
  return (
    <>
      <JsonLd data={devServiceGraph()} />
      <JsonLd
        data={faqGraph(
          faqs.map((f) => ({ ...f, scopes: [PATH] })),
          PATH,
        )}
      />

      <Hero />

      <div className="relative bg-[#eef1f8]">
        <SectionNav
          items={[
            { id: "plans", label: "Rates" },
            { id: "build", label: "What we build" },
            { id: "included", label: "How it runs" },
            { id: "work", label: "Projects" },
            { id: "how", label: "How it works" },
            { id: "faq", label: "FAQ" },
          ]}
        />
        <Pricing />
        <Channels />
        <Included />
        <Work />
        <div className="bg-white pt-24 lg:pt-32">
          <After />
          <OneTeam />
          <Steps />
          <Faq items={faqs} />
        </div>
        <FinalCta />
      </div>
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
      <StickyCta from={LOWEST_RATE} label="Custom web development" price={`From ${LOWEST_RATE}/hr on retainer`} cta="See rates" heroId="dev-hero" />
    </>
  );
}
