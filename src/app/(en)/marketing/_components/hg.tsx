import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { company } from "@/data/company";
import { BrandIcon, type BrandSlug } from "@/components/retell/brands";
import { Accordion, LineTabs, PanelTabs } from "../../website-design/_components/hg-client";
import { BODY, H2, Wrap } from "../../website-design/_components/hg";
import { MapArt, Mini, ReportArt, SerpArt, type MiniCard } from "../../seo/_components/hg";
import { PROMISES, STEPS, USES } from "../_content";

/**
 * /marketing rebuilt 2026-12-06 to the same structure as /website-design,
 * /website-development and /seo (hostinger.com/ecommerce sections,
 * hostinger.com/vps-hosting hero). Marketing is SOLD AS THE SEO PLANS, so the
 * pricing panel is the /seo one (seo/_components/hg.tsx Pricing). Email
 * campaigns and paid ads are in no plan, so this page does not offer them.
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
  { title: "More calls from nearby", body: "Local SEO and your Google Business Profile, so the people near you find you first." },
  { title: "Found when they search", body: "Pages and content built around what your customers type into Google." },
  { title: "Judged on customers", body: "A monthly report tied to calls, bookings and orders, not vanity charts." },
] as const;

export function Hero({ from }: { from: string }) {
  return (
    <section id="mkt-hero" aria-labelledby="mkt-hero-heading" className="relative isolate overflow-hidden bg-black px-4 pt-14 pb-14 text-white md:px-10 xl:pt-[83px] xl:pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(38%_42%_at_0%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(38%_42%_at_100%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(60%_30%_at_50%_0%,rgb(0_0_255/0.18),transparent_70%)]" />

      <div className="mx-auto flex max-w-[1206px] flex-col items-center text-center">
        <h1 id="mkt-hero-heading" className="max-w-[780px] font-display text-[40px] leading-[48px] font-normal tracking-[-0.03em] text-white md:text-[56px] md:leading-[64px]">
          <span className="text-[#8c9eff]">Marketing</span> judged on customers, not clicks
        </h1>
        <p className="mt-6 max-w-[680px] text-[16px] leading-6 text-white/75">
          Get found by the people already searching for what you sell. Local SEO, content and links that bring in calls and orders, with a monthly report that shows what it earned.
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
          White-hat only: nothing that risks a Google penalty
        </p>

        <ul className="mt-10 grid w-full gap-6 text-left md:grid-cols-3">
          {HERO_CARDS.map((c, i) => (
            <li key={c.title} className="overflow-hidden rounded-2xl bg-white/[0.05]">
              <div aria-hidden="true" className="relative h-[217px] overflow-hidden">
                {i === 0 ? <MapArt /> : i === 1 ? <SerpArt /> : <ReportArt />}
              </div>
              <div className="px-6 pb-6">
                <h2 className="font-display text-[20px] leading-7 font-normal text-white">{c.title}</h2>
                <p className="mt-2 text-[16px] leading-6 text-white/75">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14px] leading-6 text-white/75">
          {["Search first, where buyers are", "Reports in plain English", "Marketing, website and hosting by one team"].map((t) => (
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

/* ── 4. Where customers find you (icon arc) ────────────────────────────── */

const ARC: { slug?: BrandSlug; size: number; lift: number }[] = [
  { slug: "tripadvisor", size: 80, lift: 0 },
  { slug: "yelp", size: 100, lift: 36 },
  { slug: "googlemaps", size: 120, lift: 76 },
  { slug: "google", size: 144, lift: 120 },
  { size: 176, lift: 150 },
  { slug: "googleanalytics", size: 144, lift: 120 },
  { slug: "googlesearchconsole", size: 120, lift: 76 },
  { slug: "googletagmanager", size: 100, lift: 36 },
  { slug: "wordpress", size: 80, lift: 0 },
];

const COLS = [
  { title: "Calls from nearby", body: "The map pack decides who gets the call. Local SEO and your Business Profile on every plan, from one location to many." },
  { title: "Content that compounds", body: "An ad stops the day the budget does. A post that ranks keeps working: one a month on Growth, up to four on Elite." },
  { title: "Pages that convert", body: "On Elite: landing page optimization, a conversion audit and A/B tests on calls to action and titles." },
  { title: "Reports on what it earned", body: "Where you rank and what moved, every month. Growth adds keyword tracking, Elite an ROI summary." },
];

export function Channels() {
  return (
    <section id="channels" aria-labelledby="mkt-channels-heading" className="scroll-mt-40 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#eef1f8_100%)] pt-20 pb-24 lg:pb-32">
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
        <h2 id="mkt-channels-heading" className={cn(H2, "mt-8 text-center")}>
          Search first, because that is where buyers are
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

const STAGES: { tab: string; cards: MiniCard[] }[] = [
  {
    tab: "Get found",
    cards: [
      { title: "Local SEO and Maps", body: "Your business in the map pack for nearby searches.", logos: ["google", "googlemaps", "yelp"] },
      { title: "Google Business Profile", body: "Hours, photos, services and categories that match how people search.", chips: ["Business hours", "Photos", "Categories"] },
      { title: "Keyword research", body: "10 on Starter, 25 on Growth, unlimited on Elite: searches that end in a sale.", chips: ["Target keywords", "Search intent", "Local terms"] },
      { title: "On-page SEO", body: "Titles, descriptions and headings fixed on the pages that sell.", chips: ["Titles", "Meta descriptions", "Headings"] },
    ],
  },
  {
    tab: "Win attention",
    cards: [
      { title: "Monthly content", body: "Optimized blog posts: one a month on Growth, up to four on Elite.", chips: ["Blog post", "Schema markup", "Internal links"] },
      { title: "Links that build trust", body: "Local directories, niche outreach, guest posts and PR. White-hat only.", chips: ["Local directories", "Niche outreach", "PR backlinks"] },
      { title: "Landing pages", body: "On Elite: the pages that sell your services, optimized to convert.", chips: ["Landing page", "Call to action", "Contact form"] },
      { title: "Conversion testing", body: "On Elite: a CRO audit plus A/B tests, keeping what wins.", chips: ["CRO audit", "A/B tests", "Winning version"] },
    ],
  },
  {
    tab: "Measure",
    cards: [
      { title: "A monthly report", body: "Where you rank, what moved and what comes next, on every plan.", chips: ["Rankings", "Organic visits", "Next steps"] },
      { title: "Keyword tracking", body: "On Growth and Elite, every target keyword tracked month to month.", logos: ["googlesearchconsole", "googleanalytics"] },
      { title: "ROI summary", body: "On Elite, a white-labeled report that ties the work to what it returned.", chips: ["ROI summary", "Calls", "Orders"] },
      { title: "A dedicated manager", body: "On Elite, one person who owns your account, with optional strategy meetings.", chips: ["Dedicated SEO manager", "Strategy meetings", "One contact"] },
    ],
  },
];

export function Included() {
  return (
    <section id="included" aria-labelledby="mkt-included-heading" className="scroll-mt-40 bg-white py-24 lg:py-32">
      <Wrap>
        <h2 id="mkt-included-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          How your marketing works, month to month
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

/* ── 6. Dark band: what the plan does (real stock photos) ──────────────── */

export function Results() {
  return (
    <section id="results" aria-labelledby="mkt-results-heading" className="scroll-mt-40 overflow-hidden bg-[#0b0b12] py-24 text-white lg:py-32">
      <Wrap>
        <h2 id="mkt-results-heading" className={cn(H2, "mx-auto max-w-[720px] text-center text-white!")}>
          What your marketing plan does from month one
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-center text-[18px] text-white/70">
          Fewer channels, done properly: the work that brings small businesses new customers from search.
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
    tab: "Social media",
    title: "Social, run as its own service",
    body: "Search comes first, but if you want your social accounts handled too, we plan, design, write and publish your posts and answer comments, as a separate monthly plan.",
    link: { label: "See social media plans", href: "/social-media" },
    mock: "social",
  },
  {
    tab: "Website",
    title: "A site that turns visits into customers",
    body: "Marketing brings people to the page; the page has to do the rest. Our website design plans are built around the call, booking or quote that pays your bills.",
    link: { label: "See website design", href: "/website-design" },
    mock: "site",
  },
  {
    tab: "AI chat",
    title: "Answer every visitor, day and night",
    body: "ConvoAI, an AI chat trained on your business, answers questions and takes enquiries while you work, so the traffic you paid for does not leave unanswered.",
    link: { label: "See AI agents", href: "/ai-agents" },
    mock: "chat",
  },
] as const;

function MoreMock({ kind }: { kind: (typeof MORE)[number]["mock"] }) {
  if (kind === "social") {
    return (
      <div aria-hidden="true" className="w-full max-w-[340px] overflow-hidden rounded-2xl bg-white text-left text-[#18181a] shadow-xl">
        <div className="flex items-center gap-2 p-3">
          <span className="grid size-8 place-items-center rounded-full bg-[#f4f5ff]">
            <BrandIcon slug="instagram" className="size-4" />
          </span>
          <p className="text-[13px] font-semibold">yourbakery</p>
        </div>
        <div className="relative h-[170px]">
          <Image src="/mock/mkt-bakery.jpg" alt="" fill sizes="340px" className="object-cover object-[50%_40%]" />
        </div>
        <p className="p-3 text-[13px]">Fresh sourdough out of the oven at 7. See you tomorrow!</p>
      </div>
    );
  }
  if (kind === "chat") {
    return (
      <div aria-hidden="true" className="relative flex flex-col items-end gap-3">
        <p className="max-w-[300px] rounded-xl bg-white px-4 py-3 text-[14px] text-[#18181a] shadow-lg">Do you take custom cake orders for Saturday?</p>
        <p className="mr-16 flex max-w-[300px] items-start gap-2 rounded-xl bg-white/85 px-4 py-3 text-[14px] text-[#18181a] shadow-lg">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-primary text-[10px] font-bold text-white">AI</span>
          We do! Tell me the size and flavour and I will pass the order to the team.
        </p>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="w-full max-w-[380px] overflow-hidden rounded-2xl bg-white text-left text-[#18181a] shadow-xl">
      <div className="relative h-[150px]">
        <Image src="/mock/mkt-garden.jpg" alt="" fill sizes="380px" className="object-cover object-[50%_40%]" />
      </div>
      <div className="flex items-center justify-between p-4">
        <div>
          <p className="text-[16px] font-semibold">Plants that thrive here</p>
          <p className="text-[12px] text-[#5b6472]">Example homepage</p>
        </div>
        <span className="rounded-full bg-primary px-3 py-1.5 text-[12px] font-semibold text-white">Visit us</span>
      </div>
    </div>
  );
}

export function More() {
  return (
    <section id="more" aria-labelledby="mkt-more-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="mkt-more-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          Add the rest when you are ready
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          Social media, your website and AI chat from the same team, each as its own service.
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
    <section aria-labelledby="mkt-team-heading" className="bg-white pb-24 lg:pb-32">
      <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden="true" className="relative aspect-[5/5.2] overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#2b3d5c,#0b0b12)]">
          <Image src="/mock/mkt-bikes.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover opacity-60" />
          <div className="absolute top-8 right-8 left-8 flex items-center gap-3 rounded-full bg-white px-3 py-2.5 shadow-xl">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></svg>
            </span>
            <span className="text-[17px] text-[#18181a]">Bakery near me</span>
          </div>
          <div className="absolute right-10 bottom-0 left-10 overflow-hidden rounded-t-[24px] bg-white shadow-2xl">
            <div className="relative h-[200px]">
              <Image src="/mock/mkt-bakery.jpg" alt="" fill sizes="460px" className="object-cover object-[50%_40%]" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-[20px] font-semibold text-[#18181a]">Your business</p>
                <p className="text-[14px] text-[#5b6472]">Open now · 0.3 mi</p>
              </div>
              <span className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-white">Call</span>
            </div>
          </div>
        </div>
        <div>
          <h2 id="mkt-team-heading" className={H2}>
            What you can hold us to
          </h2>
          <div className="mt-8">
            <Accordion
              items={[
                ...PROMISES.map((p) => ({ title: p.title, body: p.body })),
                {
                  title: "Marketing, website and hosting by one team",
                  body: "Serverlys hosts websites, builds them and markets them, so the team doing your marketing can fix the server, the code and the content itself.",
                },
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
    <section id="how" aria-labelledby="mkt-steps-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="mkt-steps-heading" className={cn(H2, "text-center")}>
          More customers in four steps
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
    <section id="faq" aria-labelledby="mkt-faq-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <h2 id="mkt-faq-heading" className={cn(H2, "text-center")}>
          Marketing FAQs
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          What business owners ask us before they hire a marketing team.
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
    <section aria-labelledby="mkt-cta-heading" className="relative overflow-hidden bg-[linear-gradient(115deg,#0b0b12_0%,#141a28_45%,#4d6787_100%)] py-24 text-white lg:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
        <Image src="/mock/mkt-cta.jpg" alt="" fill sizes="55vw" className="object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10141f_0%,rgb(16_20_31/0.55)_35%,rgb(16_20_31/0.05)_100%)]" />
      </div>
      <Wrap className="relative">
        <h2
          id="mkt-cta-heading"
          className="max-w-[560px] font-display text-[48px] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[72px] sm:leading-[80px]"
        >
          Be the business they find first.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#plans" className="inline-flex h-12 items-center justify-center rounded-[10px] bg-white px-8 text-[16px] font-bold text-[#18181a] transition-colors hover:bg-[#eef1ff]">
            See marketing plans
          </a>
          <a href={company.phoneHref} className="inline-flex h-12 items-center justify-center rounded-[10px] px-6 text-[16px] font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10">
            Call {company.phone}
          </a>
        </div>
      </Wrap>
    </section>
  );
}
