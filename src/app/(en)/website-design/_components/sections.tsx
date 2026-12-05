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
import { Arrow, Bezel, FadeUp, Pill, Tag } from "./ui";

/**
 * /website-design selling sections, 2026-12-05 rebuild + premium pass.
 * Strategy notes from the market study (DreamHost, GoDaddy, Bluehost,
 * Network Solutions, Wix, Squarespace, Hibu, Scorpion, WebFX):
 *
 *  - Almost nobody publishes design prices; we do, with a buy button per plan
 *    AND a "talk to us first" route beside it (most buyers want both).
 *  - Price anchoring: Signature is the high anchor, Plus the highlighted pick,
 *    and an independent, CITED market-cost strip frames all four.
 *  - Risk reversal: the guarantee is the refund policy's real wording
 *    (/refund-policy: full refund until the first design draft). None of the
 *    pages studied offers a money-back promise on design; this is our edge.
 *  - No reviews, client counts or results: we have none verified to show
 *    (scripts/check-reviews.mjs). The showcase is labelled as concepts.
 *
 * Visual language (premium pass): double-bezel enclosures (./ui Bezel), pill
 * CTAs with a nested arrow, micro pill eyebrows, heavy blur fade-ups, py-28+
 * sections, near-black #040814 / soft #f4f5f8 rhythm.
 */

export const INK = "text-[#0b1530]";
export const MUTED = "text-[#5b6472]";

export function Eyebrow({ children, className, dark = false }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <Tag dark={dark} className={className}>
      {children}
    </Tag>
  );
}

export function SectionTitle({
  id,
  children,
  className,
  dark = false,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "mt-6 font-display text-[38px] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-[52px] lg:text-[64px]",
        dark ? "text-white" : INK,
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Wrap({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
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

function PlanCard({ p, i }: { p: DesignPlan; i: number }) {
  const blue = p.id === "plus";
  const dark = p.id === "signature";
  const on = blue || dark;
  return (
    <FadeUp delay={i * 90} className={cn(blue && "xl:-mt-6")}>
      <div
        className={cn(
          "h-full rounded-[34px] p-1.5",
          blue && "bg-[#0000ff]/10 ring-1 ring-[#0000ff]/20",
          dark && "bg-[#0b1530]/10 ring-1 ring-[#0b1530]/15",
          !on && "bg-black/[0.03] ring-1 ring-black/[0.05]",
        )}
      >
        <article
          className={cn(
            "relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 lg:p-7",
            blue &&
              "bg-[radial-gradient(120%_70%_at_100%_0%,#3b6bff_0%,transparent_55%),linear-gradient(180deg,#0a1aff_0%,#0000d4_100%)] text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.25),0_40px_80px_-30px_rgb(0_0_255/0.6)]",
            dark &&
              "bg-[radial-gradient(120%_60%_at_50%_0%,rgb(0_0_255/0.5)_0%,transparent_60%),linear-gradient(180deg,#0b1530_0%,#040814_100%)] text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.12),0_40px_80px_-30px_rgb(4_8_20/0.7)]",
            !on && "bg-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.9),0_30px_60px_-34px_rgb(11_21_48/0.25)]",
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className={cn("text-[26px] font-semibold tracking-[-0.03em]", on ? "text-white" : INK)}>{p.name}</h3>
            {p.badge && (
              <span
                className={cn(
                  "mt-1 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase",
                  blue ? "bg-white text-primary" : "bg-white/10 text-white ring-1 ring-white/20",
                )}
              >
                {p.badge}
              </span>
            )}
          </div>
          <p className={cn("mt-2 min-h-[44px] text-[14px] leading-[1.55]", on ? "text-white/70" : MUTED)}>{BEST_FOR[p.id]}</p>

          <div className="mt-8">
            <p className={cn("text-[11px] font-semibold tracking-[0.16em] uppercase", on ? "text-white/60" : MUTED)}>Starting at</p>
            <p className={cn("mt-2 text-[48px] leading-none font-semibold tracking-[-0.05em] tabular-nums", on ? "text-white" : INK)}>
              {formatDesignPrice(p.price)}
            </p>
            <p className={cn("mt-3 text-[13px]", on ? "text-white/65" : MUTED)}>
              One-time · {p.subpages + 1} pages · from {perPage(p)} a page
            </p>
          </div>

          <Pill href={designOrderUrl(p)} tone={on ? "white" : "ink"} className="mt-8 w-full">
            Start with {p.name}
          </Pill>
          <a
            href={billing.sales}
            className={cn("mt-3 text-center text-[13px] font-semibold transition-colors", on ? "text-white/70 hover:text-white" : "text-primary hover:text-primary-hover")}
          >
            Ask a question first
          </a>

          <div className={cn("mt-8 h-px", on ? "bg-gradient-to-r from-white/0 via-white/20 to-white/0" : "bg-gradient-to-r from-black/0 via-black/10 to-black/0")} />
          <p className={cn("mt-7 text-[11px] font-semibold tracking-[0.16em] uppercase", on ? "text-white/60" : MUTED)}>
            {p.features ? "Everything, done for you" : "What you get"}
          </p>
          <ul className="mt-5 flex flex-col gap-3.5">
            {designFeatures(p).map((f) => (
              <li key={f} className={cn("flex items-start gap-3 text-[14px] leading-5", on ? "text-white/90" : "text-[#2b3442]")}>
                <FeatureIcon text={f} className={cn("size-5 shrink-0", on ? "text-white" : "text-primary")} />
                {f}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </FadeUp>
  );
}

export function Pricing() {
  return (
    <section id="plans" aria-labelledby="design-plans-heading" className="scroll-mt-20 bg-[#f4f5f8] py-28 lg:py-40">
      <Wrap>
        <div className="mx-auto max-w-[860px] text-center">
          <Eyebrow>Plans and pricing</Eyebrow>
          <SectionTitle id="design-plans-heading">One price, agreed up front. No hourly meter running.</SectionTitle>
          <p className={cn("mx-auto mt-6 max-w-[620px] text-[18px] leading-[1.6]", MUTED)}>
            Most design firms will not tell you a price until after a sales call. Ours are right here, and your final price is fixed in a
            written scope before any work starts.
          </p>
        </div>
        <div className="mt-20 grid gap-5 md:grid-cols-2 xl:grid-cols-4 xl:items-start xl:gap-4">
          {designPlans.map((p, i) => (
            <PlanCard key={p.id} p={p} i={i} />
          ))}
        </div>
        <FadeUp className="mx-auto mt-12 max-w-[940px]">
          <Bezel radius={999} coreClassName="flex flex-col items-center gap-4 px-6 py-4 sm:flex-row sm:justify-between sm:pl-4 sm:pr-3">
            <p className="flex items-center gap-3 text-[15px] font-semibold text-[#0b1530]">
              <GuaranteeSeal className="size-10 shrink-0" />
              Full refund if you cancel before your first design draft.
            </p>
            <Pill href="/refund-policy" tone="ghost-light" className="shrink-0">
              Read the refund policy
            </Pill>
          </Bezel>
        </FadeUp>
        <p className={cn("mt-8 text-center text-[13px]", MUTED)}>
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
    <section aria-labelledby="design-market-heading" className="bg-white py-28 lg:py-40">
      <Wrap>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>What a website costs</Eyebrow>
            <SectionTitle id="design-market-heading" className="lg:text-[56px]">
              Agency-grade design, without the agency invoice.
            </SectionTitle>
            <p className={cn("mt-6 text-[18px] leading-[1.6]", MUTED)}>
              Independent 2025–2026 pricing guides put a small-business site anywhere from a builder subscription to five figures. Our
              custom plans sit at the freelancer end of that range, with design, build and hosting under one team.
            </p>
            <p className={cn("mt-6 text-[12.5px] leading-relaxed", MUTED)}>
              Ranges as published by the sources linked on each row: typical market prices, not quotes from named competitors.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {MARKET.map((m, i) => (
              <FadeUp key={m.who} delay={i * 90}>
                <Bezel radius={30} coreClassName="p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className={cn("text-[16px] font-semibold", INK)}>{m.who}</p>
                    <p className={cn("text-[22px] font-semibold tracking-[-0.03em] tabular-nums", INK)}>{m.range}</p>
                  </div>
                  <div className="relative mt-4 h-2 rounded-full bg-[#eef0f4]">
                    <span className="absolute inset-y-0 rounded-full bg-[#b4bccb]" style={{ left: `${m.low}%`, width: `${Math.max(3, m.high - m.low)}%` }} />
                  </div>
                  <p className={cn("mt-4 text-[14px] leading-relaxed", MUTED)}>
                    {m.note}{" "}
                    <a href={m.source.href} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline decoration-[#c4cad4] underline-offset-2 hover:text-primary">
                      Source: {m.source.name}
                    </a>
                  </p>
                </Bezel>
              </FadeUp>
            ))}
            <FadeUp delay={300}>
              <Bezel tone="dark" radius={30} shell="bg-[#0000ff]/15 ring-1 ring-[#0000ff]/25" coreClassName="bg-[radial-gradient(90%_120%_at_100%_0%,rgb(0_0_255/0.45),transparent_60%)] p-6 text-white sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-[16px] font-semibold">Serverlys custom design</p>
                  <p className="text-[22px] font-semibold tracking-[-0.03em] tabular-nums">
                    {from}–{to}
                  </p>
                </div>
                <div className="relative mt-4 h-2 rounded-full bg-white/10">
                  <span className="absolute inset-y-0 rounded-full bg-[linear-gradient(90deg,#5f8bff,#94b4ff)] shadow-[0_0_16px_rgb(95_139_255/0.8)]" style={{ left: `${lowPct}%`, width: `${highPct - lowPct}%` }} />
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-white/70">
                  Custom design, WordPress build, style guide, blog and analytics. One fixed price, refundable until your first draft.
                  Signature ({formatDesignPrice(designPlans[3].price)}) adds a store, bookings, brand kit and a year of hosting.
                </p>
              </Bezel>
            </FadeUp>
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
    <section aria-labelledby="design-guarantee-heading" className="relative overflow-hidden bg-[#040814] py-28 text-white lg:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_0_255/0.4),transparent)] blur-2xl" />
      <Wrap className="relative">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
          <FadeUp>
            <span className="relative grid w-max">
              <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#1f55ff] opacity-50 blur-2xl" />
              <GuaranteeSeal className="relative size-24" />
            </span>
            <Tag dark className="mt-10 flex w-max">Our guarantee</Tag>
            <h2
              id="design-guarantee-heading"
              className="mt-6 font-display text-[40px] leading-[1.0] font-semibold tracking-[-0.045em] text-balance text-white sm:text-[54px] lg:text-[64px]"
            >
              You take no risk until you have seen the design.
            </h2>
            <p className="mt-7 max-w-[480px] text-[18px] leading-[1.6] text-white/65">
              Hiring a designer usually means paying first and hoping. We flipped it: the money is refundable until you have a first
              draft of your own site in front of you.
            </p>
            <Pill href="/refund-policy" tone="ghost-dark" className="mt-9">
              The exact terms
            </Pill>
          </FadeUp>
          <ul className="grid gap-4 sm:grid-cols-2">
            {PROMISES.map((p, i) => (
              <FadeUp as="li" key={p.title} delay={i * 90} className={cn(i % 2 === 1 && "sm:translate-y-10")}>
                <Bezel tone="dark" radius={30} coreClassName="p-7">
                  <span className="font-display text-[44px] leading-none font-semibold tracking-[-0.05em] text-white/15 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 text-[19px] leading-snug font-semibold tracking-[-0.015em] text-white">{p.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-white/60">{p.body}</p>
                </Bezel>
              </FadeUp>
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
    <section aria-labelledby="design-process-heading" className="bg-white py-28 lg:py-40">
      <Wrap>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-[780px]">
            <Eyebrow>How it works</Eyebrow>
            <SectionTitle id="design-process-heading">From blank page to bringing in work, in five steps.</SectionTitle>
          </div>
          <p className={cn("max-w-[300px] text-[15px] leading-relaxed lg:text-right", MUTED)}>
            The refund window stays open until step three, when your first design is in front of you.
          </p>
        </div>
        <ol className="mt-20 grid gap-4 md:grid-cols-5">
          {PROCESS.map((s, i) => (
            <FadeUp as="li" key={s.title} delay={i * 90} className="h-full">
              <Bezel
                radius={30}
                className="h-full"
                shell={i === 2 ? "bg-[#0000ff]/10 ring-1 ring-[#0000ff]/20" : undefined}
                coreClassName={cn("flex flex-col p-6", i === 2 && "bg-[linear-gradient(180deg,#0a1aff,#0000d4)] text-white")}
              >
                <span
                  className={cn(
                    "font-display text-[56px] leading-none font-semibold tracking-[-0.06em] tabular-nums",
                    i === 2 ? "text-white/30" : "text-[#0b1530]/10",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={cn("mt-10 text-[18px] leading-snug font-semibold tracking-[-0.015em]", i === 2 ? "text-white" : INK)}>{s.title}</h3>
                <p className={cn("mt-2.5 text-[14px] leading-[1.6]", i === 2 ? "text-white/75" : MUTED)}>{s.body}</p>
              </Bezel>
            </FadeUp>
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
    <section aria-labelledby="design-industries-heading" className="bg-[#f4f5f8] py-28 lg:py-40">
      <Wrap>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-[720px]">
            <Eyebrow>Built for your trade</Eyebrow>
            <SectionTitle id="design-industries-heading">Designed around how your customers actually buy.</SectionTitle>
          </div>
          <Pill href="/website-design/industries" tone="ghost-light" className="shrink-0 self-start md:self-auto">
            See every industry
          </Pill>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {cards.map((c, i) => (
            <FadeUp as="li" key={c.href} delay={(i % 5) * 60} className={cn(i === 0 && "col-span-2 row-span-2 md:col-span-1 lg:col-span-2")}>
              <Link href={c.href} className="group block h-full rounded-[28px] bg-black/[0.04] p-1.5 ring-1 ring-black/[0.05]">
                <span className="relative flex h-full min-h-[190px] overflow-hidden rounded-[22px] bg-[#0b1530] lg:min-h-[210px]">
                  <Image
                    src={c.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover opacity-85 transition-transform duration-[1200ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="relative mt-auto flex w-full items-end justify-between gap-2 p-4 text-white">
                    <span className={cn("leading-tight font-semibold tracking-[-0.01em]", i === 0 ? "text-[24px]" : "text-[15px]")}>{c.name}</span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#0b1530]">
                      <Arrow />
                    </span>
                  </span>
                </span>
              </Link>
            </FadeUp>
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
    <section aria-labelledby="design-cta-heading" className="relative overflow-hidden bg-[#040814] py-32 text-white lg:py-48">
      <Image src="/mock/design-cta.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_40%] opacity-25" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_100%,rgb(0_0_255/0.5),transparent),linear-gradient(180deg,#040814_0%,rgb(4_8_20/0.55)_50%,#040814_100%)]" />
      <Wrap className="relative text-center">
        <FadeUp>
          <Tag dark className="mx-auto flex w-max">Start this week</Tag>
          <h2
            id="design-cta-heading"
            className="mx-auto mt-7 max-w-[980px] font-display text-[44px] leading-[0.98] font-semibold tracking-[-0.05em] text-balance text-white sm:text-[64px] lg:text-[88px]"
          >
            Your next customer is already searching.
          </h2>
          <p className="mx-auto mt-8 max-w-[560px] text-[18px] leading-[1.6] text-white/65">
            Give them a site that answers in seconds and asks for the job. Custom design from {from}, refundable until your first draft.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Pill href="#plans" tone="white" size="lg">
              Choose your plan
            </Pill>
            <Pill
              href={company.phoneHref}
              tone="ghost-dark"
              size="lg"
              icon={
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z" />
                </svg>
              }
            >
              Call {company.phone}
            </Pill>
          </div>
        </FadeUp>
      </Wrap>
    </section>
  );
}
