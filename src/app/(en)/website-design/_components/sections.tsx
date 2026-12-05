import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { company, billing } from "@/data/company";
import {
  designFeatures,
  designOrderUrl,
  designPlans,
  formatDesignPrice,
  type DesignPlan,
} from "@/data/design-plans";
import { industries, industryPath } from "@/data/industries";
import { FeatureIcon } from "@/components/ref/feature-icon";
import { Reveal } from "@/components/animations/reveal";

/**
 * /website-design selling sections, 2026-12-05 rebuild. Strategy notes from
 * the market study (DreamHost, GoDaddy, Bluehost, Network Solutions, Wix,
 * Squarespace, Hibu, Scorpion, WebFX):
 *
 *  - Almost nobody publishes design prices; we do, with a buy button per plan
 *    AND a "talk to us first" route beside it (most buyers want both).
 *  - Price anchoring: Signature is the high anchor, Plus the highlighted pick,
 *    and an independent, CITED market-cost strip frames all four.
 *  - Risk reversal: the guarantee is the refund policy's real wording
 *    (/refund-policy: full refund until the first design draft). Nobody in
 *    the market offers a money-back promise on design; this is our edge.
 *  - No reviews, client counts or results: we have none verified to show
 *    (scripts/check-reviews.mjs). Add a portfolio when real sites can be shown.
 */

export const INK = "text-[#0b1530]";
export const MUTED = "text-[#5b6472]";

export function Eyebrow({ children, className, dark = false }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p className={cn("text-[13px] font-semibold tracking-[0.12em] uppercase", dark ? "text-[#94b4ff]" : "text-primary", className)}>{children}</p>
  );
}

export function SectionTitle({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "mt-4 font-display text-[34px] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-[44px] lg:text-[54px]",
        INK,
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Wrap({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>;
}

/* ── Guarantee strip (hero) ─────────────────────────────────────────────── */

export const PROMISE_CHIPS = [
  "Full refund until your first design draft",
  "Fixed price, agreed in writing",
  "You approve the design before we build",
] as const;

/* ── Pricing ────────────────────────────────────────────────────────────── */

const BEST_FOR: Record<DesignPlan["id"], string> = {
  starter: "New and smaller businesses with a handful of services.",
  plus: "Growing businesses with more services or service areas to show.",
  pro: "Content-heavy sites with many services, areas or products.",
  signature: "Businesses that want to sell, take payments or bookings, with a brand to match.",
};

/** Pages delivered = custom homepage + subpages. Pure arithmetic on the starting price. */
const perPage = (p: DesignPlan) => formatDesignPrice(Math.round(p.price / (p.subpages + 1)));

function PlanCard({ p }: { p: DesignPlan }) {
  const blue = p.id === "plus";
  const dark = p.id === "signature";
  const on = blue || dark;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[22px] p-7",
        blue && "bg-primary text-white shadow-[0_30px_70px_-25px_rgb(0_0_255/0.7)] xl:-my-4 xl:py-11",
        dark &&
          "bg-[radial-gradient(120%_60%_at_50%_0%,rgb(0_0_255/0.5)_0%,transparent_60%),linear-gradient(180deg,#0b1530_0%,#040814_100%)] text-white shadow-[0_30px_70px_-25px_rgb(4_8_20/0.7)]",
        !on && "bg-white ring-1 ring-black/[0.07]",
      )}
    >
      {p.badge && (
        <span
          className={cn(
            "absolute top-6 right-6 rounded-full px-2.5 py-1 text-[11px] font-semibold",
            blue ? "bg-white text-primary" : "bg-white/15 text-white ring-1 ring-white/25",
          )}
        >
          {p.badge}
        </span>
      )}
      <h3 className={cn("text-[24px] font-semibold tracking-[-0.02em]", on ? "text-white" : INK)}>{p.name}</h3>
      <p className={cn("mt-2 min-h-[44px] text-[14px] leading-[1.55]", on ? "text-white/75" : MUTED)}>{BEST_FOR[p.id]}</p>

      <div className="mt-6">
        <p className={cn("text-[12.5px] font-semibold", on ? "text-white/70" : MUTED)}>Starting at</p>
        <p className={cn("mt-1 text-[44px] leading-none font-semibold tracking-[-0.04em] tabular-nums", on ? "text-white" : INK)}>
          {formatDesignPrice(p.price)}
        </p>
        <p className={cn("mt-2 text-[13px]", on ? "text-white/70" : MUTED)}>
          One-time · {p.subpages + 1} pages · from {perPage(p)} a page
        </p>
      </div>

      <a
        href={designOrderUrl(p)}
        className={cn(
          "mt-6 flex h-12 items-center justify-center rounded-lg text-[15px] font-semibold transition-colors",
          blue && "bg-white text-primary hover:bg-white/90",
          dark && "bg-white text-[#0b1530] hover:bg-white/90",
          !on && "bg-[#0b1530] text-white hover:bg-[#16224a]",
        )}
      >
        Start with {p.name}
      </a>
      <a
        href={billing.sales}
        className={cn("mt-2.5 text-center text-[13px] font-semibold hover:underline", on ? "text-white/80" : "text-primary")}
      >
        Ask a question first
      </a>

      <p className={cn("mt-7 border-t pt-6 text-[13px] font-semibold", on ? "border-white/15 text-white" : "border-black/[0.07]", !on && INK)}>
        {p.features ? "Everything, done for you" : "What you get"}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {designFeatures(p).map((f) => (
          <li key={f} className={cn("flex items-start gap-3 text-[14px] leading-5", on ? "text-white" : "text-[#2b3442]")}>
            <FeatureIcon text={f} className={cn("size-5 shrink-0", on ? "text-white" : "text-primary")} />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Pricing() {
  return (
    <section id="plans" aria-labelledby="design-plans-heading" className="scroll-mt-20 bg-[#f4f5f8] py-24 lg:py-32">
      <Wrap>
        <div className="mx-auto max-w-[820px] text-center">
          <Eyebrow>Plans and pricing</Eyebrow>
          <SectionTitle id="design-plans-heading">One price, agreed up front. No hourly meter running.</SectionTitle>
          <p className={cn("mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.6]", MUTED)}>
            Most design firms will not tell you a price until after a sales call. Ours are right here, and your final price is fixed in a
            written scope before any work starts.
          </p>
        </div>
        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:items-start">
          {designPlans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-[920px] flex-col items-center gap-4 rounded-2xl bg-white px-6 py-5 ring-1 ring-black/[0.06] sm:flex-row sm:justify-between">
          <p className="flex items-center gap-3 text-[15px] font-semibold text-[#0b1530]">
            <GuaranteeSeal className="size-10 shrink-0" />
            Full refund if you cancel before your first design draft.
          </p>
          <Link href="/refund-policy" className="shrink-0 text-[14px] font-semibold text-primary hover:underline">
            Read the refund policy
          </Link>
        </div>
        <p className={cn("mt-6 text-center text-[13px]", MUTED)}>
          Starting prices, one-time, plus tax. Pages = your custom homepage plus your plan&rsquo;s subpages. Hosting is separate except on
          Signature, which includes 12 months.
        </p>
      </Wrap>
    </section>
  );
}

/* ── Market cost comparison (cited) ─────────────────────────────────────── */

const MARKET = [
  {
    who: "DIY website builder",
    range: "$10–$30 a month",
    low: 0,
    high: 4,
    note: "Cheapest, but you design, write and build it yourself.",
    source: { name: "Website Builder Expert, 2025", href: "https://www.websitebuilderexpert.com/websites/how-much-should-a-website-cost/" },
  },
  {
    who: "Freelance web designer",
    range: "$500–$5,000+",
    low: 3,
    high: 33,
    note: "Wide range. Hosting, support and SEO usually sit with someone else.",
    source: { name: "WP Engine, 2026", href: "https://wpengine.com/blog/how-much-does-a-small-business-website-cost-in-2026/" },
  },
  {
    who: "Web design agency",
    range: "$5,000–$15,000+",
    low: 33,
    high: 100,
    note: "Full service, usually quoted only after discovery calls.",
    source: { name: "WP Engine, 2026", href: "https://wpengine.com/blog/how-much-does-a-small-business-website-cost-in-2026/" },
  },
] as const;

export function MarketCost() {
  const from = formatDesignPrice(designPlans[0].price);
  const to = formatDesignPrice(designPlans[2].price);
  const lowPct = (designPlans[0].price / 15000) * 100;
  const highPct = (designPlans[2].price / 15000) * 100;
  return (
    <section aria-labelledby="design-market-heading" className="bg-white py-24 lg:py-32">
      <Wrap>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Eyebrow>What a website costs</Eyebrow>
            <SectionTitle id="design-market-heading">Agency-grade design, without the agency invoice.</SectionTitle>
            <p className={cn("mt-5 text-[17px] leading-[1.6]", MUTED)}>
              Independent 2025–2026 pricing guides put a small-business site anywhere from a builder subscription to five figures. Our
              custom plans sit at the freelancer end of that range, with design, build and hosting under one team.
            </p>
            <p className={cn("mt-6 text-[12.5px] leading-relaxed", MUTED)}>
              Ranges as published by the sources linked beside each row. They are typical market prices, not quotes from named
              competitors.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {MARKET.map((m, i) => (
              <Reveal key={m.who} delay={i * 90} className="rounded-2xl bg-[#f4f5f8] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className={cn("text-[16px] font-semibold", INK)}>{m.who}</p>
                  <p className={cn("text-[20px] font-semibold tracking-[-0.02em] tabular-nums", INK)}>{m.range}</p>
                </div>
                <div className="relative mt-3 h-2.5 rounded-full bg-[#e3e6ec]">
                  <span
                    className="absolute inset-y-0 rounded-full bg-[#9aa3b2]"
                    style={{ left: `${m.low}%`, width: `${Math.max(3, m.high - m.low)}%` }}
                  />
                </div>
                <p className={cn("mt-3 text-[14px]", MUTED)}>
                  {m.note}{" "}
                  <a href={m.source.href} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline decoration-[#c4cad4] underline-offset-2 hover:text-primary">
                    Source: {m.source.name}
                  </a>
                </p>
              </Reveal>
            ))}
            <Reveal delay={300} className="rounded-2xl bg-[#0b1530] p-5 text-white shadow-[0_24px_60px_-24px_rgb(0_0_255/0.6)]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-[16px] font-semibold">Serverlys custom design</p>
                <p className="text-[20px] font-semibold tracking-[-0.02em] tabular-nums">
                  {from}–{to}
                </p>
              </div>
              <div className="relative mt-3 h-2.5 rounded-full bg-white/10">
                <span className="absolute inset-y-0 rounded-full bg-[#5f8bff]" style={{ left: `${lowPct}%`, width: `${highPct - lowPct}%` }} />
              </div>
              <p className="mt-3 text-[14px] text-white/70">
                Custom design, WordPress build, style guide, blog and analytics. One fixed price, refundable until your first draft.
                Signature ({formatDesignPrice(designPlans[3].price)}) adds a store, bookings, brand kit and a year of hosting.
              </p>
            </Reveal>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

/* ── Guarantee ──────────────────────────────────────────────────────────── */

export function GuaranteeSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path
        d="M32 3l6.2 4.6 7.7-.3 2.6 7.3 6.4 4.3-2.2 7.4 2.2 7.4-6.4 4.3-2.6 7.3-7.7-.3L32 61l-6.2-4.6-7.7.3-2.6-7.3-6.4-4.3 2.2-7.4-2.2-7.4 6.4-4.3 2.6-7.3 7.7.3Z"
        fill="var(--color-primary)"
      />
      <circle cx="32" cy="32" r="17" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
      <path d="m24.5 32.5 5 5 10-11" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PROMISES = [
  {
    title: "Full refund until your first draft",
    body: "Cancel before we deliver your first design draft and we refund the whole package. Most design firms never put that in writing.",
  },
  {
    title: "A fixed price, in writing",
    body: "Your plan, page list and price are agreed in a written scope before work starts. If something would change the price, you hear it first.",
  },
  {
    title: "Nothing is built until you say yes",
    body: "Your homepage and style guide come first. The rest of the site is built only on the design you approved.",
  },
  {
    title: "Everything we deliver is yours",
    body: "Designs, content and the WordPress site itself belong to you. We never hold work you have paid for hostage.",
  },
] as const;

export function Guarantee() {
  return (
    <section aria-labelledby="design-guarantee-heading" className="relative overflow-hidden bg-[#040814] py-24 text-white lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_0_255/0.45),transparent)] blur-2xl" />
      <Wrap className="relative">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <GuaranteeSeal className="size-20" />
            <h2 id="design-guarantee-heading" className="mt-8 font-display text-white text-[36px] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-[48px] lg:text-[56px]">
              You take no risk until you have seen the design.
            </h2>
            <p className="mt-6 max-w-[480px] text-[17px] leading-[1.6] text-white/70">
              Hiring a designer usually means paying first and hoping. We flipped it: the money is refundable until you have a first
              draft of your own site in front of you.
            </p>
            <Link href="/refund-policy" className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#94b4ff] hover:text-white">
              The exact terms, in our refund policy
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3l5 5-5 5" /></svg>
            </Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {PROMISES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80} className="rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/10">
                <span className="grid size-9 place-items-center rounded-lg bg-primary text-[14px] font-semibold tabular-nums">{i + 1}</span>
                <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.01em] text-white">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-white/65">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

/* ── Process ────────────────────────────────────────────────────────────── */

const PROCESS = [
  {
    title: "Pick a plan, or ask first",
    body: "Order online at the plan's starting price, or send us your questions before you commit. Either way, nothing starts without a scope.",
  },
  {
    title: "Approve a written scope",
    body: "Your page list, what each page has to do, and a fixed price in writing. Anything extra is priced here, never after.",
  },
  {
    title: "See your design first",
    body: "Your custom homepage and web style guide arrive first. Until this first draft, you can still cancel for a full refund.",
  },
  {
    title: "We build the rest",
    body: "Every subpage is built on WordPress on the design you approved, mobile-first and tuned for speed.",
  },
  {
    title: "Launch, measured",
    body: "Analytics go live with the site, so from day one you can see visits, calls and quote requests.",
  },
] as const;

export function Process() {
  return (
    <section aria-labelledby="design-process-heading" className="bg-white py-24 lg:py-32">
      <Wrap>
        <div className="max-w-[760px]">
          <Eyebrow>How it works</Eyebrow>
          <SectionTitle id="design-process-heading">From blank page to bringing in work, in five steps.</SectionTitle>
        </div>
        <ol className="relative mt-16 grid gap-6 md:grid-cols-5 md:gap-4">
          <span aria-hidden="true" className="absolute top-5 right-[18%] left-5 hidden h-px bg-gradient-to-r from-primary via-[#94b4ff] to-[#e3e6ec] md:block" />
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="relative flex gap-5 md:flex-col md:gap-0">
              <span
                className={cn(
                  "relative z-10 grid size-10 shrink-0 place-items-center rounded-full text-[15px] font-semibold tabular-nums",
                  i === 2 ? "bg-primary text-white ring-8 ring-[#e0eaff]" : "bg-[#0b1530] text-white ring-8 ring-white",
                )}
              >
                {i + 1}
              </span>
              <div className="md:mt-6">
                <h3 className={cn("text-[18px] font-semibold tracking-[-0.01em]", INK)}>{s.title}</h3>
                <p className={cn("mt-2 text-[14.5px] leading-[1.6]", MUTED)}>{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

/* ── Industries ─────────────────────────────────────────────────────────── */

const TRADES = ["roofing", "contractor", "landscaping", "electrician", "salon", "dental", "lawyer", "therapist", "handyman", "chiropractic"] as const;

export function Industries() {
  const list = TRADES.map((s) => industries.find((i) => i.slug === s)).filter((i) => i !== undefined);
  const cards = [
    { href: "/restaurant-websites", name: "Restaurants", img: "/restaurant/hero-chef.jpg" },
    { href: "/cleaning-company-websites", name: "Cleaning companies", img: "/cleaning/kitchen-bright.jpg" },
    ...list.map((i) => ({ href: industryPath(i.slug, "en"), name: i.en.name, img: `/industries/${i.slug}/hero.webp` })),
  ];
  return (
    <section aria-labelledby="design-industries-heading" className="bg-[#f4f5f8] py-24 lg:py-32">
      <Wrap>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <Eyebrow>Built for your trade</Eyebrow>
            <SectionTitle id="design-industries-heading">Designed around how your customers actually buy.</SectionTitle>
          </div>
          <Link href="/website-design/industries" className="shrink-0 text-[15px] font-semibold text-primary hover:underline">
            See every industry
          </Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {cards.map((c, i) => (
            <li key={c.href} className={cn(i === 0 && "col-span-2 row-span-2 md:col-span-1 lg:col-span-2")}>
              <Link
                href={c.href}
                className="group relative flex h-full min-h-[180px] overflow-hidden rounded-2xl bg-[#0b1530] lg:min-h-[200px]"
              >
                <Image
                  src={c.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="relative mt-auto flex w-full items-end justify-between gap-2 p-4 text-white">
                  <span className={cn("font-semibold leading-tight", i === 0 ? "text-[22px]" : "text-[15px]")}>{c.name}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-[#0b1530]">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12 12 4M6 4h6v6" /></svg>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ── Final CTA ──────────────────────────────────────────────────────────── */

export function FinalCta() {
  const from = formatDesignPrice(designPlans[0].price);
  return (
    <section aria-labelledby="design-cta-heading" className="relative overflow-hidden bg-[#040814] py-24 text-white lg:py-32">
      <Image src="/mock/design-cta.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_40%] opacity-30" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_100%,rgb(0_0_255/0.45),transparent),linear-gradient(180deg,#040814_0%,rgb(4_8_20/0.6)_50%,#040814_100%)]" />
      <Wrap className="relative text-center">
        <h2 id="design-cta-heading" className="mx-auto max-w-[900px] font-display text-white text-[40px] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-[56px] lg:text-[72px]">
          Your next customer is already searching.
        </h2>
        <p className="mx-auto mt-6 max-w-[560px] text-[18px] leading-[1.6] text-white/70">
          Give them a site that answers in seconds and asks for the job. Custom design from {from}, refundable until your first draft.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#plans" className="flex h-13 min-w-[220px] items-center justify-center rounded-lg bg-white px-7 text-[16px] font-semibold text-[#0b1530] transition-colors hover:bg-white/90">
            Choose your plan
          </a>
          <a
            href={company.phoneHref}
            className="flex h-13 min-w-[220px] items-center justify-center gap-2 rounded-lg px-7 text-[16px] font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z" /></svg>
            Call {company.phone}
          </a>
        </div>
      </Wrap>
    </section>
  );
}
