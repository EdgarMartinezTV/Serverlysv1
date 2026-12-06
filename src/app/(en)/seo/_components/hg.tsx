import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { company } from "@/data/company";
import { formatSeoPrice, seoOrderUrl, seoPlans, type SeoPlan } from "@/data/seo-plans";
import { FeatureIcon } from "@/components/ref/feature-icon";
import { BrandIcon, type BrandSlug } from "@/components/retell/brands";
import { Accordion, LineTabs, PanelTabs } from "../../website-design/_components/hg-client";
import { BODY, H2, Wrap } from "../../website-design/_components/hg";
import { PROMISES, STEPS, USES } from "../_content";

/**
 * /seo rebuilt 2026-12-06 to the same structure as /website-design and
 * /website-development (Edgar: "do the same"), which follow
 * hostinger.com/ecommerce with a hostinger.com/vps-hosting hero.
 *
 * Plans and their contents come from data/seo-plans.ts (the WHMCS store);
 * each card row maps 1:1 to a line the cart sells (see seoCompare). No
 * ranking guarantees, no reviews (none exist; scripts/check-reviews.mjs).
 */

const Check = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const Shield = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

/* ── 1. Hero ──────────────────────────────────────────────────────────── */

const HERO_CARDS = [
  { title: "Found on Google search", body: "Pages, titles and content built around the searches your customers already make." },
  { title: "In the map pack", body: "Your Google Business Profile and local listings optimized, so nearby customers see you first." },
  { title: "A report every month", body: "Where you rank, what moved and what comes next, in plain English." },
] as const;

export function Hero({ from }: { from: string }) {
  return (
    <section id="seo-hero" aria-labelledby="seo-hero-heading" className="relative isolate overflow-hidden bg-black px-4 pt-14 pb-14 text-white md:px-10 xl:pt-[83px] xl:pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(38%_42%_at_0%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(38%_42%_at_100%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(60%_30%_at_50%_0%,rgb(0_0_255/0.18),transparent_70%)]" />

      <div className="mx-auto flex max-w-[1206px] flex-col items-center text-center">
        <h1 id="seo-hero-heading" className="max-w-[760px] font-display text-[40px] leading-[48px] font-normal tracking-[-0.03em] text-white md:text-[56px] md:leading-[64px]">
          <span className="text-[#8c9eff]">SEO services</span> that get you found on Google
        </h1>
        <p className="mt-6 max-w-[680px] text-[16px] leading-6 text-white/75">
          We fix your site, optimize your Google Business Profile, publish content and build links, then report what it earned every month.
        </p>
        <p className="mt-6 flex items-center gap-3 text-[16px] leading-6">
          From
          <span className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-[18px] font-semibold tabular-nums">{from}/mo</span>
          <span className="text-white/75">billed monthly</span>
        </p>
        <a
          href="#plans"
          className="mt-8 flex h-12 w-full items-center justify-center rounded-[10px] bg-white px-14 text-[16px] font-semibold text-[#18181a] transition-colors hover:bg-[#eef1ff] sm:w-auto"
        >
          See plans
        </a>
        <p className="mt-4 flex items-center gap-2 text-[14px] leading-5 text-white/75">
          <Shield className="size-4" />
          White-hat only: no paid link schemes, nothing that risks a penalty
        </p>

        <ul className="mt-10 grid w-full gap-6 text-left md:grid-cols-3">
          {HERO_CARDS.map((c, i) => (
            <li key={c.title} className="overflow-hidden rounded-2xl bg-white/[0.05]">
              <div aria-hidden="true" className="relative h-[217px] overflow-hidden">
                {i === 0 ? <SerpArt /> : i === 1 ? <MapArt /> : <ReportArt />}
              </div>
              <div className="px-6 pb-6">
                <h2 className="font-display text-[20px] leading-7 font-normal text-white">{c.title}</h2>
                <p className="mt-2 text-[16px] leading-6 text-white/75">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14px] leading-6 text-white/75">
          {["No ranking guarantees, honest results", "Reports in plain English", "SEO, hosting and website by one team"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check className="size-4 text-[#4ade80]" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PANEL = "rounded-[10px] bg-[#1c1c20] ring-1 ring-white/10";

/** Card 1: a search results page with the client's site on it. */
export function SerpArt() {
  return (
    <div className="absolute inset-x-8 top-9">
      <div className={cn(PANEL, "p-3.5")}>
        <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[9px] text-white/75">
          <BrandIcon slug="google" className="size-3" /> plumber near me
        </div>
        {[
          ["harborplumbing.com", "Emergency plumber | Harbor Plumbing", true],
          ["example-directory.com", "Top 10 plumbers in your area", false],
        ].map(([u, t, ours]) => (
          <div key={u as string} className={cn("mt-2.5 rounded-md px-2 py-1.5", ours && "bg-primary/20 ring-1 ring-primary/60")}>
            <p className="text-[7px] text-white/50">{u}</p>
            <p className={cn("text-[10px] font-semibold", ours ? "text-[#b4c1ff]" : "text-white/70")}>{t}</p>
          </div>
        ))}
      </div>
      <span className="absolute -top-4 -right-2 rounded-lg bg-[#0b0b0d] px-2.5 py-1.5 text-[10px] font-semibold text-white ring-1 ring-primary">Example search</span>
    </div>
  );
}

/** Card 2: a map pack with the client's listing first. */
export function MapArt() {
  const rows = [
    ["Harbor Plumbing", "Open · Call"],
    ["Another plumber", "Open"],
    ["Third listing", "Closes 5 PM"],
  ];
  return (
    <div className="absolute inset-x-12 top-10">
      <div className={cn(PANEL, "overflow-hidden")}>
        <div className="relative h-[54px] bg-[linear-gradient(135deg,#1e293b,#0f172a)]">
          <svg viewBox="0 0 200 54" className="absolute inset-0 size-full opacity-30" fill="none" stroke="#8c9eff" strokeWidth="1"><path d="M0 40 60 20 120 34 200 10M30 0 50 54M140 0 120 54" /></svg>
          <span className="absolute top-3 left-[38%] grid size-5 place-items-center rounded-full bg-primary text-[9px] font-bold">1</span>
        </div>
        <div className="p-3">
          {rows.map(([a, b], i) => (
            <p key={a} className="mt-1.5 flex items-center justify-between text-[9px] text-white/60 first:mt-0" style={{ opacity: 1 - i * 0.25 }}>
              <span className={cn(i === 0 && "font-semibold text-white")}>{a}</span>
              <span>{b}</span>
            </p>
          ))}
        </div>
      </div>
      <span className="absolute -right-3 -bottom-5 flex items-center gap-1.5 rounded-[10px] bg-primary px-3 py-2.5 text-[11px] font-semibold shadow-[0_10px_30px_-8px_rgb(0_0_255/0.7)]">
        <BrandIcon slug="googlemaps" className="size-4" />
        Google Maps
      </span>
    </div>
  );
}

/** Card 3: the monthly report. */
export function ReportArt() {
  const bars = [30, 38, 34, 46, 52, 61, 70];
  return (
    <div className="absolute inset-x-10 top-10">
      <div className={cn(PANEL, "p-4")}>
        <p className="flex items-center justify-between text-[11px] font-semibold">
          Monthly SEO report
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[8px] text-white/60">Illustrative</span>
        </p>
        <div className="mt-3 flex h-[64px] items-end gap-1.5">
          {bars.map((h, n) => (
            <span key={n} className={cn("flex-1 rounded-t-[3px]", n === bars.length - 1 ? "bg-primary" : "bg-white/20")} style={{ height: `${h}px` }} />
          ))}
        </div>
        <p className="mt-2 text-[9px] text-white/55">Organic visits, last 7 months</p>
      </div>
    </div>
  );
}

/* ── 3. Pricing ────────────────────────────────────────────────────────── */

type Group = { title: string; rows: { text: string; on: boolean }[] };

function groups(p: SeoPlan): Group[] {
  const growth = p.id !== "starter";
  const elite = p.id === "elite";
  const kw = p.id === "starter" ? "Up to 10 target keywords" : p.id === "growth" ? "Up to 25 target keywords" : "Unlimited target keywords";
  const loc = p.id === "starter" ? "Local SEO for 1 location" : p.id === "growth" ? "Local SEO for up to 3 locations" : "Multi-location or e-commerce SEO";
  const posts = p.id === "elite" ? "Up to 4 blog posts a month" : "1 blog post a month";
  return [
    {
      title: "Search:",
      rows: [
        { text: kw, on: true },
        { text: "Google Business Profile optimization", on: true },
        { text: loc, on: true },
      ],
    },
    {
      title: "Content and links:",
      rows: [
        { text: posts, on: growth },
        { text: "Backlinks from local directories", on: true },
        { text: "Manual niche backlink outreach", on: growth },
        { text: "Guest posts and PR backlinks", on: elite },
      ],
    },
    {
      title: "Technical:",
      rows: [
        { text: "SEO audit and technical fixes", on: true },
        { text: "Core Web Vitals and speed optimization", on: growth },
        { text: "Full technical audit every 3 months", on: elite },
      ],
    },
    {
      title: "Reporting:",
      rows: [
        { text: "Monthly SEO report", on: true },
        { text: "Keyword rank tracking", on: growth },
        { text: "Dedicated SEO manager", on: elite },
      ],
    },
  ];
}

function PlanCard({ p }: { p: SeoPlan }) {
  const featured = p.id === "elite";
  const popular = !!p.popular;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[24px] p-6",
        featured ? "bg-[linear-gradient(180deg,#14143a_0%,#0b0b12_100%)] text-white" : "bg-white text-[#18181a]",
      )}
    >
      {(popular || featured) && (
        <span className={cn("absolute -top-3 right-6 rounded-lg px-2.5 py-1 text-[12px] font-bold", popular ? "bg-primary text-white" : "bg-[#8c9eff] text-[#0b0b12]")}>
          {popular ? "Most popular" : "Dedicated manager"}
        </span>
      )}
      <h3 className={cn("mt-3 text-[20px] font-bold", featured ? "text-white" : "text-[#18181a]")}>{p.name}</h3>
      <p className={cn("mt-2 min-h-[64px] text-[14px] leading-[1.5]", featured ? "text-white/75" : BODY)}>{p.summary}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="font-display text-[40px] leading-[48px] font-bold tracking-[-0.02em] whitespace-nowrap tabular-nums">{formatSeoPrice(p.price)}</span>
        <span className={cn("text-[14px] font-semibold whitespace-nowrap", featured ? "text-white/80" : BODY)}>/mo</span>
      </p>
      <a
        href={seoOrderUrl(p)}
        className={cn(
          "mt-6 flex h-12 items-center justify-center rounded-[10px] text-[16px] font-bold transition-colors",
          featured || popular ? "bg-primary text-white hover:bg-primary-hover" : "text-primary ring-1 ring-primary/40 hover:bg-primary/5",
        )}
      >
        Choose plan
      </a>
      <p className={cn("mt-4 text-[12.5px] leading-[1.5]", featured ? "text-white/70" : "text-[#6d7081]")}>
        You pay {formatSeoPrice(p.price)} a month.{p.id !== "starter" && ` Everything in ${p.id === "growth" ? "Starter" : "Growth"}, plus more.`}
      </p>
      <div className={cn("my-6 h-px", featured ? "bg-white/15" : "bg-black/[0.08]")} />
      <div className="flex flex-col gap-6">
        {groups(p).map((g) => (
          <div key={g.title}>
            <p className="text-[15px] font-bold">{g.title}</p>
            <ul className="mt-3 flex flex-col gap-3">
              {g.rows.map((r) => (
                <li key={r.text} className={cn("flex items-start gap-2.5 text-[15px] leading-5", !r.on && (featured ? "text-white/45" : "text-[#6d7081]"))}>
                  {r.on ? (
                    <FeatureIcon text={r.text} className={cn("size-5 shrink-0", featured ? "text-[#8c9eff]" : "text-[#00b090]")} />
                  ) : (
                    <span aria-hidden="true" className="mt-[9px] mr-2 h-px w-3 shrink-0 bg-current" />
                  )}
                  <span>
                    {r.text}
                    {!r.on && <span className="sr-only"> (not included)</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}

export function Pricing({ title = "SEO packages and pricing, billed monthly" }: { title?: string }) {
  return (
    <section id="plans" aria-labelledby="seo-plans-heading" className="scroll-mt-40 bg-[#eef1f8] pb-24 lg:pb-32">
      <Wrap>
        <h2 id="seo-plans-heading" className={cn(H2, "mx-auto max-w-[680px] pt-10 text-center")}>
          {title}
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[16px] text-[#36344d]">
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /></svg>
            Billed monthly
          </li>
          <li className="flex items-center gap-2">
            <Shield />
            White-hat only
          </li>
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 20h16M7 16.5v-4M12 16.5V7M17 16.5v-7" /></svg>
            A report every month
          </li>
        </ul>
        <div className="mx-auto mt-12 grid max-w-[1120px] gap-4 rounded-[32px] bg-white p-3 shadow-[0_2px_24px_rgb(24_24_26/0.06)] md:grid-cols-3">
          {seoPlans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-6 text-center text-[13px] text-[#36344d]">
          Monthly prices in USD, plus tax. Each plan includes everything in the one before it.{" "}
          <Link href="/refund-policy" className="underline">
            Refund policy
          </Link>
          .
        </p>
      </Wrap>
    </section>
  );
}

/* ── 4. Where customers search (icon arc) ──────────────────────────────── */

const ARC: { slug?: BrandSlug; size: number; lift: number }[] = [
  { slug: "tripadvisor", size: 80, lift: 0 },
  { slug: "yelp", size: 100, lift: 36 },
  { slug: "googlemaps", size: 120, lift: 76 },
  { slug: "google", size: 144, lift: 120 },
  { size: 176, lift: 150 },
  { slug: "googlesearchconsole", size: 144, lift: 120 },
  { slug: "googleanalytics", size: 120, lift: 76 },
  { slug: "wordpress", size: 100, lift: 36 },
  { slug: "pagespeedinsights", size: 80, lift: 0 },
];

const COLS = [
  { title: "Google search", body: "Keyword research, titles, headings and schema so your pages match the searches that end in a call or an order." },
  { title: "Google Maps", body: "Your Business Profile and local signals optimized: one location on Starter, three on Growth, multi-location on Elite." },
  { title: "Content that ranks", body: "Optimized blog posts every month on Growth and Elite, written around your keyword strategy and linked to the pages that sell." },
  { title: "Links that build trust", body: "Local directories on every plan, manual niche outreach on Growth, guest posts and PR backlinks on Elite." },
];

export function Channels() {
  return (
    <section id="channels" aria-labelledby="seo-channels-heading" className="scroll-mt-40 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#eef1f8_100%)] pt-20 pb-24 lg:pb-32">
      <div aria-hidden="true" className="relative mx-auto hidden h-[300px] max-w-[1280px] items-end justify-center gap-4 px-8 md:flex">
        <div className="absolute inset-x-0 top-10 mx-auto h-[420px] max-w-[1200px] rounded-[50%] bg-[radial-gradient(closest-side,rgb(140_158_255/0.25),transparent)]" />
        {ARC.map((a, n) => (
          <span
            key={n}
            className="relative grid shrink-0 place-items-center rounded-[28%] bg-white shadow-[0_18px_40px_-14px_rgb(24_24_26/0.25)] ring-1 ring-black/[0.04]"
            style={{ width: a.size * 0.9, height: a.size * 0.9, marginBottom: a.lift }}
          >
            {a.slug ? (
              <BrandIcon slug={a.slug} mono className="size-[46%] text-[#2f3542]" />
            ) : (
              <Image src="/brand/logo-mark-transparent.png" alt="" width={96} height={96} className="size-[56%] object-contain" />
            )}
          </span>
        ))}
      </div>
      <Wrap>
        <h2 id="seo-channels-heading" className={cn(H2, "mt-8 text-center")}>
          Get found everywhere your customers search
        </h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.title}>
              <h3 className="text-[20px] font-bold text-[#18181a]">{c.title}</h3>
              <p className={cn("mt-4 text-[16px] leading-[1.6]", BODY)}>{c.body}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ── 5. Line tabs + dark cards ─────────────────────────────────────────── */

export type MiniCard = { title: string; body: string; chips?: string[]; logos?: BrandSlug[] };

const STAGES: { tab: string; cards: MiniCard[] }[] = [
  {
    tab: "Audit",
    cards: [
      { title: "A full site audit", body: "Every page crawled for what Google can and can’t read.", chips: ["Broken links", "Missing titles", "Crawl errors"] },
      { title: "Keyword research", body: "The searches that end in a call or an order, for your area.", chips: ["Target keywords", "Search intent", "Local terms"] },
      { title: "Competitor analysis", body: "On Growth and Elite: the gaps worth taking from who ranks now.", chips: ["Competitor analysis", "Keyword gaps", "Link gaps"] },
      { title: "Measured from day one", body: "Search Console and analytics connected before anything changes.", logos: ["googlesearchconsole", "googleanalytics", "googletagmanager"] },
    ],
  },
  {
    tab: "Optimize",
    cards: [
      { title: "On-page SEO", body: "Titles, meta descriptions and headings fixed on the pages that sell.", chips: ["Titles", "Meta descriptions", "Headings"] },
      { title: "Google Business Profile", body: "Completed and optimized so you show up in the map pack.", logos: ["google", "googlemaps", "yelp"] },
      { title: "Technical fixes", body: "Sitemap, robots.txt, redirects and 404s cleaned up.", chips: ["Sitemap", "Redirects", "404s fixed"] },
      { title: "Faster pages", body: "Images compressed and, on Growth and Elite, Core Web Vitals tuned.", logos: ["pagespeedinsights", "lighthouse"] },
    ],
  },
  {
    tab: "Grow",
    cards: [
      { title: "Fresh content", body: "Optimized blog posts each month on Growth and Elite.", chips: ["Blog post", "Schema markup", "Internal links"] },
      { title: "White-hat links", body: "Directories, real outreach and real press. No paid link schemes.", chips: ["Local directories", "Niche outreach", "PR backlinks"] },
      { title: "Conversion tests", body: "On Elite: a CRO audit and A/B tests on titles and calls to action.", chips: ["CRO audit", "A/B tests", "Calls to action"] },
      { title: "Monthly reports", body: "What moved, what did not and what comes next, in plain English.", chips: ["Rankings", "Organic visits", "Next steps"] },
    ],
  },
];

export function Mini({ c }: { c: MiniCard }) {
  return (
    <div className="flex min-h-[320px] flex-col overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#0b0b12_0%,#1d2436_70%,#3c4d6b_100%)] p-6 text-white">
      <h3 className="text-[20px] font-bold text-white">{c.title}</h3>
      <p className="mt-3 text-[16px] leading-[1.5] text-white/80">{c.body}</p>
      <div aria-hidden="true" className="mt-auto pt-8">
        {c.chips && (
          <div className="flex flex-col items-center gap-2.5">
            {c.chips.map((t, n) => (
              <span
                key={t}
                className="flex w-[180px] items-center gap-2.5 rounded-lg bg-white/90 px-3 py-2 text-[13px] font-medium text-[#18181a] shadow-[0_8px_20px_-8px_rgb(0_0_0/0.5)]"
                style={{ transform: `translateX(${(n - 1) * 18}px)` }}
              >
                <FeatureIcon text={t} className="size-4 text-[#36344d]" />
                {t}
              </span>
            ))}
          </div>
        )}
        {c.logos && (
          <div className="flex flex-wrap justify-center gap-2.5">
            {c.logos.map((s) => (
              <span key={s} className="grid h-12 w-[68px] place-items-center rounded-lg bg-white shadow-[0_8px_20px_-8px_rgb(0_0_0/0.5)]">
                <BrandIcon slug={s} className="size-6" />
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Included() {
  return (
    <section id="included" aria-labelledby="seo-included-heading" className="scroll-mt-40 bg-white py-24 lg:py-32">
      <Wrap>
        <h2 id="seo-included-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          What happens every month on your plan
        </h2>
        <div className="mt-10">
          <LineTabs
            tabs={STAGES.map((s) => s.tab)}
            panels={STAGES.map((s) => (
              <div key={s.tab} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {s.cards.map((c) => (
                  <Mini key={c.title} c={c} />
                ))}
              </div>
            ))}
          />
        </div>
      </Wrap>
    </section>
  );
}

/* ── 6. Dark band: what the plan handles (real stock photos) ───────────── */

export function Handles() {
  return (
    <section id="handles" aria-labelledby="seo-handles-heading" className="scroll-mt-40 overflow-hidden bg-[#0b0b12] py-24 text-white lg:py-32">
      <Wrap>
        <h2 id="seo-handles-heading" className={cn(H2, "mx-auto max-w-[720px] text-center text-white!")}>
          What your SEO plan handles from month one
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-center text-[18px] text-white/70">
          The work that moves a small business up the results, done for you every month.
        </p>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map((u, n) => (
            <li key={u.title} className={cn("overflow-hidden rounded-[24px] bg-white/[0.05] ring-1 ring-white/10", n === 0 && "lg:col-span-2")}>
              <div className="relative h-[200px]">
                <Image
                  src={u.src}
                  alt={u.alt}
                  fill
                  sizes={n === 0 ? "(min-width: 1024px) 760px, (min-width: 640px) 46vw, 92vw" : "(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"}
                  className="object-cover"
                  style={{ objectPosition: u.position }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-[20px] font-bold text-white">{u.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-white/70">{u.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ── 7. Gradient panel with pill tabs ──────────────────────────────────── */

const MORE = [
  {
    tab: "Website",
    title: "A site built to convert the traffic",
    body: "Rankings only pay when the page turns a visit into a call. Our website design plans are built around that action, with an SEO-friendly blog included.",
    link: { label: "See website design", href: "/website-design" },
    mock: "site",
  },
  {
    tab: "AI chat",
    title: "Answer visitors while you work",
    body: "ConvoAI, an AI chat trained on your business, answers questions and takes enquiries day and night, so the traffic SEO brings in does not leave unanswered.",
    link: { label: "See AI agents", href: "/ai-agents" },
    mock: "chat",
  },
  {
    tab: "Fast hosting",
    title: "Speed Google can measure",
    body: "Page speed is part of how Google ranks. Our cloud hosting runs on NVMe storage with free SSL and daily backups, managed by the same team doing your SEO.",
    link: { label: "See cloud hosting", href: "/cloud-hosting" },
    mock: "speed",
  },
] as const;

function MoreMock({ kind }: { kind: (typeof MORE)[number]["mock"] }) {
  if (kind === "chat") {
    return (
      <div aria-hidden="true" className="relative flex flex-col items-end gap-3">
        <p className="max-w-[300px] rounded-xl bg-white px-4 py-3 text-[14px] text-[#18181a] shadow-lg">Can someone come look at a leak today?</p>
        <p className="mr-16 flex max-w-[300px] items-start gap-2 rounded-xl bg-white/85 px-4 py-3 text-[14px] text-[#18181a] shadow-lg">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-primary text-[10px] font-bold text-white">AI</span>
          Yes, we have a slot at 3 PM. Want me to book it? I just need your name and number.
        </p>
      </div>
    );
  }
  if (kind === "speed") {
    return (
      <div aria-hidden="true" className="grid w-full max-w-[380px] grid-cols-2 gap-3">
        {[
          ["Storage", "NVMe"],
          ["SSL", "Free"],
          ["Backups", "Daily"],
          ["Managed by", "Same team"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
            <p className="text-[12px] text-[#5b6472]">{k}</p>
            <p className="mt-1 text-[20px] font-bold tracking-[-0.02em]">{v}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="w-full max-w-[380px] overflow-hidden rounded-2xl bg-white text-left text-[#18181a] shadow-xl">
      <div className="relative h-[150px]">
        <Image src="/mock/seo-local.jpg" alt="" fill sizes="380px" className="object-cover object-[50%_35%]" />
      </div>
      <div className="flex items-center justify-between p-4">
        <div>
          <p className="text-[16px] font-semibold">Fresh cuts, no wait</p>
          <p className="text-[12px] text-[#5b6472]">Example homepage</p>
        </div>
        <span className="rounded-full bg-primary px-3 py-1.5 text-[12px] font-semibold text-white">Book now</span>
      </div>
    </div>
  );
}

export function More() {
  return (
    <section id="more" aria-labelledby="seo-more-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="seo-more-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          Turn more of that traffic into customers
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          Website, AI chat and hosting from the same team, so the visitors SEO brings in get answered.
        </p>
        <div className="mt-12 rounded-[24px] bg-[linear-gradient(120deg,#2b3d5c_0%,#1b2438_45%,#0b0b12_100%)] p-6 text-white sm:p-10 lg:p-12">
          <PanelTabs
            tabs={MORE.map((g) => g.tab)}
            panels={MORE.map((g) => (
              <div key={g.tab} className="mt-10 grid min-h-[300px] items-center gap-10 lg:grid-cols-2">
                <div>
                  <h3 className="max-w-[420px] font-display text-[32px] leading-[40px] font-normal tracking-[-0.02em] text-white">{g.title}</h3>
                  <p className="mt-4 max-w-[440px] text-[16px] leading-[1.6] text-white/85">{g.body}</p>
                  <Link href={g.link.href} className="mt-6 inline-flex text-[16px] font-bold text-[#b4c1ff] hover:text-white">
                    {g.link.label} →
                  </Link>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <MoreMock kind={g.mock} />
                </div>
              </div>
            ))}
          />
        </div>
      </Wrap>
    </section>
  );
}

/* ── 8. Image + accordion ──────────────────────────────────────────────── */

export function OneTeam() {
  return (
    <section aria-labelledby="seo-team-heading" className="bg-white pb-24 lg:pb-32">
      <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden="true" className="relative aspect-[5/5.2] overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#2b3d5c,#0b0b12)]">
          <Image src="/mock/seo-technical.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover opacity-60" />
          <div className="absolute top-8 right-8 left-8 flex items-center gap-3 rounded-full bg-white px-3 py-2.5 shadow-xl">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></svg>
            </span>
            <span className="text-[17px] text-[#18181a]">Restaurant near me</span>
          </div>
          <div className="absolute right-10 bottom-0 left-10 overflow-hidden rounded-t-[24px] bg-white shadow-2xl">
            <div className="relative h-[200px]">
              <Image src="/mock/seo-cta.jpg" alt="" fill sizes="460px" className="object-cover object-[70%_40%]" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-[20px] font-semibold text-[#18181a]">Your business</p>
                <p className="text-[14px] text-[#5b6472]">Open now · 0.4 mi</p>
              </div>
              <span className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-white">Call</span>
            </div>
          </div>
        </div>
        <div>
          <h2 id="seo-team-heading" className={H2}>
            SEO, hosting and your website, under one roof
          </h2>
          <div className="mt-8">
            <Accordion
              items={[
                {
                  title: "One team, no three-way handoff",
                  body: "Serverlys hosts websites, builds them and ranks them, so the team doing your SEO can fix the server, the code and the content itself.",
                },
                ...PROMISES.map((p) => ({ title: p.title, body: p.body })),
              ]}
            />
          </div>
          <a href="#plans" className="mt-10 inline-flex h-12 items-center justify-center rounded-[10px] bg-primary px-8 text-[16px] font-bold text-white transition-colors hover:bg-primary-hover">
            Get started
          </a>
        </div>
      </Wrap>
    </section>
  );
}

/* ── 9. Steps ──────────────────────────────────────────────────────────── */

export function Steps() {
  return (
    <section id="how" aria-labelledby="seo-steps-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="seo-steps-heading" className={cn(H2, "text-center")}>
          From audit to rankings in four steps
        </h2>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, n) => (
            <li key={s.title} className="rounded-[24px] bg-[#f4f5ff] p-6">
              <p className="text-[24px] font-bold text-primary">{String(n + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 text-[20px] font-bold text-[#18181a]">{s.title}</h3>
              <p className={cn("mt-4 text-[16px] leading-[1.6]", BODY)}>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex justify-center">
          <a href="#plans" className="inline-flex h-12 items-center justify-center rounded-[10px] bg-primary px-8 text-[16px] font-bold text-white transition-colors hover:bg-primary-hover">
            Choose your plan
          </a>
        </div>
      </Wrap>
    </section>
  );
}

/* ── 10. FAQ ───────────────────────────────────────────────────────────── */

export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <section id="faq" aria-labelledby="seo-faq-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <h2 id="seo-faq-heading" className={cn(H2, "text-center")}>
          SEO services FAQs
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          What business owners ask us before they hire an SEO team.
        </p>
        <div className="mt-10">
          <Accordion size="md" items={items.map((f) => ({ title: f.question, body: f.answer }))} />
        </div>
      </div>
    </section>
  );
}

/* ── 11. Final CTA ─────────────────────────────────────────────────────── */

export function FinalCta() {
  return (
    <section aria-labelledby="seo-cta-heading" className="relative overflow-hidden bg-[linear-gradient(115deg,#0b0b12_0%,#141a28_45%,#4d6787_100%)] py-24 text-white lg:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
        <Image src="/mock/seo-reports.jpg" alt="" fill sizes="55vw" className="object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10141f_0%,rgb(16_20_31/0.55)_35%,rgb(16_20_31/0.05)_100%)]" />
      </div>
      <Wrap className="relative">
        <h2
          id="seo-cta-heading"
          className="max-w-[560px] font-display text-[48px] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[72px] sm:leading-[80px]"
        >
          Your customers are already searching.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#plans" className="inline-flex h-12 items-center justify-center rounded-[10px] bg-white px-8 text-[16px] font-bold text-[#18181a] transition-colors hover:bg-[#eef1ff]">
            See SEO plans
          </a>
          <a href={company.phoneHref} className="inline-flex h-12 items-center justify-center rounded-[10px] px-6 text-[16px] font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10">
            Call {company.phone}
          </a>
        </div>
      </Wrap>
    </section>
  );
}
