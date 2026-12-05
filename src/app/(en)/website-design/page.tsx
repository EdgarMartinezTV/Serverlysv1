import Image from "next/image";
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
import { Showcase } from "./_components/showcase";
import { Bezel, Pill, Tag } from "./_components/ui";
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

/** Film grain on the dark bands: static SVG noise, no animation, no repaint. */
function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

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
        className="relative overflow-hidden bg-[#040814] pt-14 pb-24 text-white lg:pt-20 lg:pb-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(70%_60%_at_60%_30%,#000,transparent)] bg-[size:64px_64px]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-56 right-[-12%] h-[720px] w-[920px] rounded-full bg-[radial-gradient(closest-side,rgb(0_0_255/0.6),transparent)] blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[-30%] left-[-15%] h-[520px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248/0.16),transparent)] blur-3xl" />
        <Grain />
        <Wrap className="relative grid items-center gap-20 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <Tag dark>Custom website design · Small business</Tag>
            <h1
              id="design-hero-heading"
              className="mt-8 font-display text-[46px] leading-[0.95] font-semibold tracking-[-0.05em] text-balance text-white sm:text-[64px] lg:text-[80px]"
            >
              Custom website design that{" "}
              <span className={`${serif.className} font-normal tracking-[-0.025em] text-[#a9bfff]`}>brings in the work.</span>
            </h1>
            <p className="mt-8 max-w-[520px] text-[18px] leading-[1.65] text-white/65">
              A site designed around the call, the booking or the quote that pays your bills. Custom homepage, built on WordPress,
              measured from launch day. One fixed price, published right here.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Pill href="#plans" tone="white" size="lg">
                See plans from {from}
              </Pill>
              <Pill href="#finder" tone="ghost-dark" size="lg">
                Find my plan in 3 clicks
              </Pill>
            </div>
            <ul className="mt-12 grid gap-3 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-5">
              {PROMISE_CHIPS.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-white/70">
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#7fa0ff]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 1.5 2.5 4v4c0 3.2 2.3 5.6 5.5 6.5 3.2-.9 5.5-3.3 5.5-6.5V4Z" />
                    <path d="m5.5 8 1.8 1.8L10.8 6" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:pl-6">
            {/* depth cascade: style-guide card behind-left, phone in front-right (md+ only) */}
            <div
              aria-hidden="true"
              className="absolute -top-10 -left-6 z-0 hidden w-[200px] -rotate-[4deg] rounded-[22px] bg-white/[0.05] p-1.5 ring-1 ring-white/10 md:block lg:-left-10"
            >
              <div className="rounded-[17px] bg-white p-3.5 shadow-[inset_0_1px_1px_#fff]">
                <p className="text-[8px] font-semibold tracking-[0.16em] text-primary uppercase">Style guide · v1</p>
                <div className="mt-2 grid grid-cols-4 gap-1">
                  {["#c2410c", "#1c1917", "#fdba74", "#f5f5f4"].map((c) => (
                    <span key={c} className="h-7 rounded-md ring-1 ring-black/5" style={{ background: c }} />
                  ))}
                </div>
                <p className="mt-2.5 font-display text-[20px] leading-none font-semibold tracking-[-0.03em] text-[#1c1917]">Aa</p>
                <p className="mt-1 text-[8.5px] text-[#78716c]">DM Sans · Semibold</p>
              </div>
            </div>
            <div className="relative z-10 rounded-[30px] bg-white/[0.05] p-2 ring-1 ring-white/10 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)]">
              <BuildStage />
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-4 -bottom-28 z-20 hidden w-[150px] rotate-[5deg] rounded-[30px] bg-[#0b1530] p-1.5 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/15 md:block lg:-right-8"
            >
              <div className="overflow-hidden rounded-[25px] bg-white">
                <div className="relative h-[150px]">
                  <Image src="/industries/roofing/photo-1.webp" alt="" fill sizes="150px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <p className="absolute bottom-2 left-2.5 right-2 text-[11px] leading-tight font-semibold text-white">Roof leaks fixed right.</p>
                </div>
                <div className="space-y-1.5 p-2.5">
                  <span className="block rounded-md bg-[#c2410c] py-1.5 text-center text-[9px] font-semibold text-white">Call now</span>
                  <span className="block rounded-md py-1.5 text-center text-[9px] font-semibold text-[#1c1917] ring-1 ring-black/10">Free quote</span>
                </div>
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ── Design concepts ── */}
      <section aria-labelledby="design-showcase-heading" className="relative overflow-hidden bg-[#040814] pb-28 text-white lg:pb-36">
        <Grain />
        <Wrap className="relative">
          <div className="flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-16 md:flex-row md:items-end">
            <div className="max-w-[680px]">
              <Tag dark>Design concepts</Tag>
              <h2 id="design-showcase-heading" className="mt-6 font-display text-[34px] leading-[1.02] font-semibold tracking-[-0.045em] text-white sm:text-[48px]">
                Every trade gets its own look. Never a template.
              </h2>
            </div>
            <p className="max-w-[340px] text-[14.5px] leading-relaxed text-white/50">
              Concept homepages in our style, one per trade, so you can see the range. Your site is designed from scratch around your
              business.
            </p>
          </div>
        </Wrap>
        <div className="relative mt-14">
          <Showcase />
        </div>
      </section>

      {/* ── Why custom ── */}
      <section aria-labelledby="design-compare-heading" className="bg-white py-28 lg:py-40">
        <Wrap>
          <div className="mx-auto max-w-[860px] text-center">
            <Eyebrow>Why custom</Eyebrow>
            <SectionTitle id="design-compare-heading">A website should work like your best salesperson.</SectionTitle>
            <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[#5b6472]">
              Most small-business sites describe the company. Ours ask for the job: clear headline, the call button in reach, a quote
              form short enough to finish.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-[1040px]">
            <Bezel radius={36} coreClassName="p-2 sm:p-3">
              <BeforeAfter />
            </Bezel>
          </div>
        </Wrap>
      </section>

      <section aria-labelledby="design-anatomy-heading" className="bg-[#f4f5f8] py-28 lg:py-40">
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
        className="relative scroll-mt-20 overflow-hidden bg-[#040814] py-28 text-white lg:py-40"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-60 -left-40 h-[560px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(0_0_255/0.5),transparent)] blur-3xl" />
        <Wrap className="relative">
          <div className="max-w-[720px]">
            <Eyebrow dark>Not sure which plan?</Eyebrow>
            <h2 id="design-finder-heading" className="mt-6 font-display text-[38px] leading-[1.02] font-semibold tracking-[-0.045em] text-white sm:text-[52px] lg:text-[64px]">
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
