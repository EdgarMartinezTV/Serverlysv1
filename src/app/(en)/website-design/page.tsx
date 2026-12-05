import { Instrument_Serif } from "next/font/google";
import { JsonLd } from "@/components/ui/json-ld";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { designFromPrice, designOrderUrl, designPlans, formatDesignPrice } from "@/data/design-plans";
import { Faqs, Related } from "@/components/retell/kit";
import { FAQS, RELATED } from "./_content";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { BuildStage } from "./_components/build-stage";
import { BeforeAfter } from "./_components/before-after";
import { Anatomy } from "./_components/anatomy";
import { PlanFinder } from "./_components/plan-finder";
import { StickyCta } from "./_components/sticky-cta";
import {
  Eyebrow,
  FinalCta,
  Guarantee,
  Industries,
  MarketCost,
  PROMISE_CHIPS,
  Pricing,
  Process,
  SectionTitle,
  Wrap,
} from "./_components/sections";

const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], display: "swap" });

/**
 * /website-design — sales rebuild 2026-12-05 (was the Retell-style kit page of
 * 2026-10-13). Built from a market study of how DreamHost, GoDaddy, Bluehost,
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
  title: `Custom Website Design | From ${formatDesignPrice(designFromPrice)} | Serverlys`,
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
  const finderPlans = designPlans.map((p) => ({
    id: p.id,
    name: p.name,
    price: formatDesignPrice(p.price),
    subpages: p.subpages,
    href: designOrderUrl(p),
  }));
  return (
    <>
      <JsonLd data={designServiceGraph()} />
      <JsonLd
        data={faqGraph(
          FAQS.map((f) => ({ ...f, scopes: [PATH] })),
          PATH,
        )}
      />

      {/* ── Hero ── */}
      <section
        id="design-hero"
        aria-labelledby="design-hero-heading"
        className="relative overflow-hidden bg-[#040814] pt-14 pb-20 text-white lg:pt-20 lg:pb-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)] [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)] bg-[size:56px_56px]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-48 right-[-10%] h-[640px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgb(0_0_255/0.55),transparent)] blur-3xl" />
        <Wrap className="relative grid items-center gap-16 lg:grid-cols-[1.02fr_1fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-[13px] font-medium text-white/80 ring-1 ring-white/15">
              <span className="size-1.5 rounded-full bg-[#5f8bff]" />
              Custom website design for small businesses
            </p>
            <h1
              id="design-hero-heading"
              className="mt-6 font-display text-[44px] text-white leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-[60px] lg:text-[72px]"
            >
              Custom website design that{" "}
              <span className={`${serif.className} font-normal tracking-[-0.02em] text-[#94b4ff]`}>brings in the work.</span>
            </h1>
            <p className="mt-6 max-w-[540px] text-[18px] leading-[1.6] text-white/70">
              A site designed around the call, the booking or the quote that pays your bills. Custom homepage, built on WordPress,
              measured from launch day. One fixed price, published right here.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#plans"
                className="flex h-13 items-center justify-center rounded-lg bg-white px-7 text-[16px] font-semibold text-[#0b1530] transition-colors hover:bg-white/90"
              >
                See plans from {from}
              </a>
              <a
                href="#finder"
                className="flex h-13 items-center justify-center rounded-lg px-7 text-[16px] font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/10"
              >
                Find my plan in 3 clicks
              </a>
            </div>
            <ul className="mt-9 flex flex-col gap-2.5">
              {PROMISE_CHIPS.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-[14.5px] text-white/80">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#1f55ff]">
                    <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m3.5 8.5 3 3 6-7" />
                    </svg>
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <BuildStage />
        </Wrap>
      </section>

      {/* ── Why custom ── */}
      <section aria-labelledby="design-compare-heading" className="bg-white py-24 lg:py-32">
        <Wrap>
          <div className="mx-auto max-w-[820px] text-center">
            <Eyebrow>Why custom</Eyebrow>
            <SectionTitle id="design-compare-heading">A website should work like your best salesperson.</SectionTitle>
            <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[#5b6472]">
              Most small-business sites describe the company. Ours ask for the job: clear headline, the call button in reach, a quote
              form short enough to finish.
            </p>
          </div>
          <div className="mx-auto mt-14 max-w-[1000px]">
            <BeforeAfter />
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="design-anatomy-heading" className="bg-[#f4f5f8] py-24 lg:py-32">
        <Wrap>
          <div className="max-w-[760px]">
            <Eyebrow>What we design, on every plan</Eyebrow>
            <SectionTitle id="design-anatomy-heading">The anatomy of a page that brings in work.</SectionTitle>
          </div>
          <div className="mt-14">
            <Anatomy />
          </div>
        </Wrap>
      </section>

      <Process />

      {/* ── Plan finder ── */}
      <section
        id="finder"
        aria-labelledby="design-finder-heading"
        className="relative scroll-mt-20 overflow-hidden bg-[#0b1530] py-24 text-white lg:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-60 -left-40 h-[560px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(0_0_255/0.5),transparent)] blur-3xl" />
        <Wrap className="relative">
          <div className="max-w-[720px]">
            <Eyebrow dark>Not sure which plan?</Eyebrow>
            <h2 id="design-finder-heading" className="mt-4 font-display text-white text-[34px] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-[44px] lg:text-[54px]">
              Three questions. One honest recommendation.
            </h2>
          </div>
          <div className="mt-14">
            <PlanFinder plans={finderPlans} />
          </div>
        </Wrap>
      </section>

      <Pricing />
      <MarketCost />
      <Guarantee />
      <Industries />
      <Faqs id="design-faq-heading" items={FAQS} />
      <Related id="design-related-heading" items={RELATED} />
      <FinalCta />
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
      <StickyCta from={from} />
    </>
  );
}
