import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { company, billing } from "@/data/company";
import { designOrderUrl, designPlans, formatDesignPrice, type DesignPlan } from "@/data/design-plans";
import { FeatureIcon } from "@/components/ref/feature-icon";
import { BrandIcon, type BrandSlug } from "@/components/retell/brands";
import { Accordion, LineTabs, PanelTabs } from "./hg-client";

/**
 * /website-design built to the structure and proportions of
 * hostinger.com/ecommerce (Edgar, 2026-12-05: "exactly like this"):
 *
 *   dark centred hero + product mockup fading to pale → sticky pill nav →
 *   pricing on a white panel (dark featured card, grouped features) →
 *   icon arc + 4 columns → line tabs + dark gradient cards → dark band
 *   (Hostinger: stories; ours: design concepts) → gradient panel with pill
 *   tabs → image + accordion → 4 numbered steps → FAQ → dark final CTA.
 *
 * Our brand, our copy, our real offer. Where Hostinger shows Trustpilot and
 * customer stories we show nothing invented: no reviews exist to show
 * (scripts/check-reviews.mjs). Type follows the reference: DM Sans at
 * weight 400 for display, tight tracking, #18181a ink, #36344d body.
 */

export const H2 = "font-display text-[36px] leading-[1.15] font-normal tracking-[-0.02em] text-[#18181a] sm:text-[48px] sm:leading-[56px]";
export const BODY = "text-[#36344d]";

export function Wrap({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-20", className)}>{children}</div>;
}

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

/* ── 1. Hero ────────────────────────────────────────────────────────────── */

const HERO_CHANNELS: BrandSlug[] = ["google", "googlemaps", "facebook", "instagram"];

export function Hero({ from }: { from: string }) {
  return (
    <section
      id="design-hero"
      aria-labelledby="design-hero-heading"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#0b0b12_0%,#0b0b12_38%,#1d2436_62%,#7b93b5_86%,#eef1f8_100%)] pt-14 text-white sm:pt-20"
    >
      <Wrap className="relative text-center">
        <h1
          id="design-hero-heading"
          className="mx-auto max-w-[900px] font-display text-[40px] leading-[1.12] font-normal tracking-[-0.025em] text-white sm:text-[56px] sm:leading-[64px]"
        >
          <span className="text-[#8c9eff]">Custom website design</span> that brings in the work
        </h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-[1.6] text-white/85 sm:text-[18px]">
          Designed around the call, the booking or the quote that pays your bills. Built on WordPress, measured from launch day.
        </p>
        <p className="mt-8 flex items-center justify-center gap-2 text-[17px] font-semibold">
          From
          <span className="rounded-lg bg-primary px-3 py-1.5 text-[18px] font-bold text-white">{from}</span>
          <span className="text-white/70">one-time</span>
        </p>
        <a
          href="#plans"
          className="mx-auto mt-7 flex h-12 w-full max-w-[184px] items-center justify-center rounded-[10px] bg-white text-[16px] font-bold text-[#18181a] transition-colors hover:bg-[#eef1ff]"
        >
          See plans
        </a>
        <p className="mt-5 flex items-center justify-center gap-2 text-[16px] font-semibold">
          <Shield className="text-white" />
          Full refund until your first design draft
        </p>
      </Wrap>

      {/* product mockup */}
      <div className="relative mx-auto mt-14 w-full max-w-[1120px] px-5 sm:px-8">
        <div className="relative mx-auto w-full max-w-[800px]">
          <div aria-hidden="true" className="overflow-hidden rounded-t-[14px] bg-white shadow-[0_-20px_80px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/20">
            <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#f6f7f9] px-4 py-2.5">
              <span className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="mx-auto flex items-center gap-1.5 rounded-md bg-white px-3 py-1 text-[11px] text-[#5f6368] ring-1 ring-black/[0.06]">
                <svg viewBox="0 0 16 16" className="size-3 text-emerald-600" fill="currentColor"><path d="M8 1a4 4 0 0 0-4 4v2H3v8h10V7h-1V5a4 4 0 0 0-4-4Zm-2 6V5a2 2 0 1 1 4 0v2Z" /></svg>
                ridgelineroofing.com
              </span>
              <span className="text-[10px] font-semibold text-[#8a93a3]">Example design</span>
            </div>
            <div className="relative aspect-[16/8.4]">
              <Image src="/industries/roofing/hero.webp" alt="" fill priority sizes="(min-width: 860px) 800px, 92vw" className="object-cover object-[50%_40%]" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(18_12_8/0.9)_0%,rgb(18_12_8/0.6)_50%,rgb(18_12_8/0.1)_100%)]" />
              <div className="relative flex h-full flex-col p-5 text-left text-white sm:p-7">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 font-bold">
                    <span className="grid size-5 place-items-center rounded-[5px] bg-[#c2410c]">
                      <svg viewBox="0 0 16 16" className="size-3" fill="#fff"><path d="M8 2 1 8h2v6h4v-4h2v4h4V8h2Z" /></svg>
                    </span>
                    Ridgeline Roofing
                  </span>
                  <span className="hidden gap-4 text-white/75 sm:flex">
                    <span>Roof repair</span>
                    <span>Replacement</span>
                    <span>Service areas</span>
                  </span>
                  <span className="rounded-full bg-[#c2410c] px-3 py-1.5 font-semibold">(555) 014-2290</span>
                </div>
                <div className="mt-auto max-w-[58%]">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-[#fdba74] uppercase">Roof repair · Free inspections</p>
                  <p className="mt-2 text-[24px] leading-[1.05] font-semibold tracking-[-0.02em] sm:text-[34px]">Leaks fixed right, the first time.</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span className="rounded-md bg-[#c2410c] px-3.5 py-2">Call for a free quote</span>
                    <span className="rounded-md bg-white/15 px-3.5 py-2 ring-1 ring-white/30">Get a quote online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* floating: enquiry card (left) */}
          <div aria-hidden="true" className="absolute top-28 -left-40 hidden w-[230px] rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-[0_24px_60px_-16px_rgb(0_0_0/0.45)] lg:block">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              New quote request
            </p>
            <p className="mt-1.5 text-[14px] font-semibold">Roof leak over the kitchen</p>
            <p className="text-[12px] text-[#5b6472]">From the homepage form</p>
            <div className="mt-3 flex gap-1.5">
              <span className="rounded-md bg-[#f2f3f6] px-2 py-1 text-[10.5px] font-semibold">Call back</span>
              <span className="rounded-md bg-[#f2f3f6] px-2 py-1 text-[10.5px] font-semibold">Send quote</span>
            </div>
          </div>

          {/* floating: channel tiles with connector (right) */}
          <div aria-hidden="true" className="absolute top-6 -right-28 hidden lg:block">
            <div className="grid grid-cols-2 gap-2.5">
              {HERO_CHANNELS.map((s, n) => (
                <span
                  key={s}
                  className={cn(
                    "grid size-[60px] place-items-center rounded-2xl bg-white/95 shadow-[0_12px_30px_-10px_rgb(0_0_0/0.5)] ring-1 ring-black/5",
                    n % 2 === 0 && "translate-y-6",
                  )}
                >
                  <BrandIcon slug={s} className="size-7" />
                </span>
              ))}
            </div>
            <svg viewBox="0 0 80 160" className="ml-10 h-40 w-20 text-white/70" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M40 0v120a20 20 0 0 1-20 20H0" />
            </svg>
          </div>

          {/* floating: phone (bottom right) */}
          <div aria-hidden="true" className="absolute right-[-16px] bottom-0 hidden w-[170px] rounded-t-[26px] bg-[#18181a] p-1.5 pb-0 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] sm:block">
            <div className="overflow-hidden rounded-t-[21px] bg-white">
              <div className="relative h-[140px]">
                <Image src="/industries/roofing/photo-1.webp" alt="" fill sizes="170px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <p className="absolute right-2.5 bottom-2 left-2.5 text-left text-[12px] leading-tight font-semibold text-white">Roof leaks fixed right.</p>
              </div>
              <div className="space-y-1.5 p-2.5 pb-4">
                <span className="block rounded-md bg-[#c2410c] py-1.5 text-center text-[10px] font-semibold text-white">Call now</span>
                <span className="block rounded-md py-1.5 text-center text-[10px] font-semibold text-[#18181a] ring-1 ring-black/10">Free quote</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom strip (Hostinger: Trustpilot line — we show plain facts) */}
      <div className="relative bg-[#eef1f8] py-8 text-[#18181a]">
        <ul className="mx-auto flex max-w-[900px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-[15px] font-semibold">
          {["Fixed price, agreed in writing", "You approve the design first", "Everything we deliver is yours"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check className="text-[#00b090]" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 3. Pricing ─────────────────────────────────────────────────────────── */

const BEST_FOR: Record<DesignPlan["id"], string> = {
  starter: "For a new or smaller business: a custom homepage and the core pages.",
  plus: "More services or service areas to show, and room for content.",
  pro: "Content-heavy sites with many services, areas or products.",
  signature: "Sell, take payments and bookings, with a brand and a year of hosting.",
};

type Group = { title: string; rows: { text: string; on: boolean }[] };

function groups(p: DesignPlan): Group[] {
  const sig = p.id === "signature";
  const pages = `${p.subpages} subpages`;
  return [
    {
      title: "Design:",
      rows: [
        { text: sig ? "100% custom design on every page" : "100% custom homepage", on: true },
        { text: "Web style guide", on: true },
        { text: "Custom logo and brand kit", on: sig },
        { text: sig ? "Unlimited revisions" : "Approve the design before the build", on: true },
      ],
    },
    {
      title: "Build:",
      rows: [
        { text: pages, on: true },
        { text: "WordPress implementation", on: true },
        { text: "Online store, payments and bookings", on: sig },
        { text: "SEO-friendly blog", on: true },
      ],
    },
    {
      title: "Launch and support:",
      rows: [
        { text: "Analytics setup", on: true },
        { text: "12 months of Business Cloud hosting", on: sig },
        { text: "ConvoAI AI chat trained on your business", on: sig },
        { text: "Dedicated project manager", on: sig },
      ],
    },
  ];
}

function PlanCard({ p }: { p: DesignPlan }) {
  const featured = p.id === "signature";
  const popular = p.id === "plus";
  const pages = p.subpages + 1;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[24px] p-6",
        featured ? "bg-[linear-gradient(180deg,#14143a_0%,#0b0b12_100%)] text-white" : "bg-white text-[#18181a]",
      )}
    >
      {p.badge && (
        <span
          className={cn(
            "absolute -top-3 right-6 rounded-lg px-2.5 py-1 text-[12px] font-bold",
            popular ? "bg-primary text-white" : "bg-[#8c9eff] text-[#0b0b12]",
          )}
        >
          {p.badge}
        </span>
      )}
      <h3 className={cn("mt-3 text-[20px] font-bold", featured ? "text-white" : "text-[#18181a]")}>{p.name}</h3>
      <p className={cn("mt-2 min-h-[48px] text-[14px] leading-[1.5]", featured ? "text-white/75" : BODY)}>{BEST_FOR[p.id]}</p>
      <p className="mt-6 flex items-baseline gap-1">
        <span className={cn("text-[14px] font-semibold", featured ? "text-white/80" : BODY)}>From</span>
      </p>
      <p className="flex items-baseline gap-1.5">
        <span className={cn("font-display leading-[48px] font-bold tracking-[-0.02em] whitespace-nowrap tabular-nums", Number.isInteger(p.price) ? "text-[40px]" : "text-[34px]")}>
          {formatDesignPrice(p.price)}
        </span>
        <span className={cn("text-[14px] font-semibold whitespace-nowrap", featured ? "text-white/80" : BODY)}>one-time</span>
      </p>
      <a
        href={designOrderUrl(p)}
        className={cn(
          "mt-6 flex h-12 items-center justify-center rounded-[10px] text-[16px] font-bold transition-colors",
          featured || popular ? "bg-primary text-white hover:bg-primary-hover" : "text-primary ring-1 ring-primary/40 hover:bg-primary/5",
        )}
      >
        Choose plan
      </a>
      <p className={cn("mt-4 text-[12.5px] leading-[1.5]", featured ? "text-white/70" : "text-[#6d7081]")}>
        You pay from {formatDesignPrice(p.price)} once, for {pages} designed pages. Fixed in a written scope before work starts.{" "}
        <a href={billing.sales} className={cn("underline", featured ? "text-white" : "text-primary")}>
          Ask first
        </a>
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
                    <span aria-hidden="true" className="mt-[9px] h-px w-3 shrink-0 bg-current mr-2" />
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

export function Pricing() {
  return (
    <section id="plans" aria-labelledby="design-plans-heading" className="scroll-mt-40 bg-[#eef1f8] pb-24 lg:pb-32">
      <Wrap>
        <h2 id="design-plans-heading" className={cn(H2, "mx-auto max-w-[620px] pt-10 text-center")}>
          Everything your website needs, in one price
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[16px] text-[#36344d]">
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /></svg>
            One-time price, no subscription
          </li>
          <li className="flex items-center gap-2">
            <Shield />
            Full refund until your first draft
          </li>
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 13a8 8 0 0 1 16 0" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /></svg>
            Support from the team that built it
          </li>
        </ul>
        <div className="mt-12 grid gap-4 rounded-[32px] bg-white p-3 shadow-[0_2px_24px_rgb(24_24_26/0.06)] md:grid-cols-2 xl:-mx-12 xl:grid-cols-4">
          {designPlans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-6 text-center text-[13px] text-[#36344d]">
          Starting prices, one-time, plus tax. Hosting is separate except on Signature.{" "}
          <Link href="/refund-policy" className="underline">
            Refund policy
          </Link>
          .
        </p>
      </Wrap>
    </section>
  );
}

/* ── 4. Channels arc ────────────────────────────────────────────────────── */

const ARC: { slug?: BrandSlug; size: number; lift: number }[] = [
  { slug: "yelp", size: 80, lift: 0 },
  { slug: "instagram", size: 100, lift: 36 },
  { slug: "facebook", size: 120, lift: 76 },
  { slug: "google", size: 144, lift: 120 },
  { size: 176, lift: 150 },
  { slug: "googlemaps", size: 144, lift: 120 },
  { slug: "wordpress", size: 120, lift: 76 },
  { slug: "whatsapp", size: 100, lift: 36 },
  { slug: "googleanalytics", size: 80, lift: 0 },
];

const CHANNEL_COLS = [
  { title: "Found on Google", body: "Clean structure, page titles and a blog built in, so the search engines can match your pages to the searches that bring in work." },
  { title: "Calls from mobile", body: "Tap-to-call in thumb reach on every page, because most of your visitors arrive on a phone, often in a hurry." },
  { title: "Quote and contact forms", body: "Short forms that people actually finish, sent straight to your inbox, so enquiries arrive while you work." },
  { title: "Bookings and payments", body: "On Signature: online booking or quote requests, a WooCommerce store and Stripe or PayPal payments, set up for you." },
];

export function Channels() {
  return (
    <section id="channels" aria-labelledby="design-channels-heading" className="scroll-mt-40 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#eef1f8_100%)] pt-20 pb-24 lg:pb-32">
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
        <h2 id="design-channels-heading" className={cn(H2, "mt-8 text-center")}>
          Built for where your customers find you
        </h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNEL_COLS.map((c, n) => (
            <div key={c.title}>
              {n === 3 && <span className="mb-3 inline-block rounded-md bg-[#dff7ef] px-2 py-1 text-[12px] font-bold text-[#008361]">Signature</span>}
              <h3 className="text-[20px] font-bold text-[#18181a]">{c.title}</h3>
              <p className={cn("mt-4 text-[16px] leading-[1.6]", BODY)}>{c.body}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* ── 5. Line tabs + dark cards ──────────────────────────────────────────── */

type MiniCard = { title: string; body: string; chips?: string[]; logos?: BrandSlug[] };

const STAGES: { tab: string; cards: MiniCard[] }[] = [
  {
    tab: "Design",
    cards: [
      { title: "A 100% custom homepage", body: "Designed from scratch around your business and the action that pays the bills.", chips: ["Custom homepage", "Call button", "Quote form"] },
      { title: "A web style guide", body: "Your colours, type and buttons recorded, so every page stays consistent.", chips: ["Web style guide", "Colours", "Typography"] },
      { title: "You approve it first", body: "Nothing is built until you have seen the design and said yes.", chips: ["Draft delivered", "Your feedback", "Approved"] },
      { title: "Mobile-first", body: "Designed for the phone in your customer’s hand, then scaled up.", chips: ["Phone", "Tablet", "Desktop"] },
    ],
  },
  {
    tab: "Build",
    cards: [
      { title: "Built on WordPress", body: "Edit text, photos and posts yourself, without calling anyone.", logos: ["wordpress", "woocommerce"] },
      { title: "5 to 30 subpages", body: "Services, areas, about, contact: your plan sets how many pages come built.", chips: ["Services", "Service areas", "Contact"] },
      { title: "An SEO-friendly blog", body: "Clean structure and titles, ready for the posts that bring in searches.", chips: ["SEO-friendly blog", "Page titles", "Sitemap"] },
      { title: "Connected tools", body: "Maps, calendars, payments and email marketing where your business needs them.", logos: ["googlemaps", "calendly", "stripe", "mailchimp"] },
    ],
  },
  {
    tab: "Launch",
    cards: [
      { title: "Analytics from day one", body: "See visits, calls and quote requests from the moment you launch.", logos: ["googleanalytics", "googletagmanager", "googlesearchconsole"] },
      { title: "Fast on a phone signal", body: "Compressed images and lean pages, tuned for speed before launch.", logos: ["pagespeedinsights", "lighthouse"] },
      { title: "Hosting your way", body: "Run it on our hosting or yours. Signature includes 12 months of Business Cloud.", chips: ["Business Cloud hosting", "Free SSL", "Daily backups"] },
      { title: "Yours to keep", body: "Designs, content and the WordPress site belong to you.", chips: ["Your designs", "Your content", "Your site"] },
    ],
  },
];

function Mini({ c }: { c: MiniCard }) {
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
    <section id="included" aria-labelledby="design-included-heading" className="scroll-mt-40 bg-white py-24 lg:py-32">
      <Wrap>
        <h2 id="design-included-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          One team for every step of your website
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

/* ── 7. Gradient panel with pill tabs ───────────────────────────────────── */

const GROW = [
  {
    tab: "ConvoAI chat",
    title: "Answer visitors while you are on the job",
    body: "Signature includes ConvoAI, an AI chat trained on your business that answers questions and takes enquiries day and night. On any other plan, add it whenever you want.",
    link: { label: "See AI agents", href: "/ai-agents" },
    mock: "chat",
  },
  {
    tab: "Get found",
    title: "Built to be found, then grown",
    body: "Every plan ships with an SEO-friendly blog and clean structure. Signature adds on-page SEO for every page, and our SEO plans pick up from launch.",
    link: { label: "See SEO plans", href: "/seo" },
    mock: "seo",
  },
  {
    tab: "Measure",
    title: "Know what your website brings in",
    body: "Analytics go live with the site on every plan, so you can see visits, calls and quote requests from day one, and which pages bring them.",
    link: { label: "See site management", href: "/site-management" },
    mock: "stats",
  },
] as const;

function GrowMock({ kind }: { kind: (typeof GROW)[number]["mock"] }) {
  if (kind === "chat") {
    return (
      <div aria-hidden="true" className="relative flex flex-col items-end gap-3">
        <p className="max-w-[300px] rounded-xl bg-white px-4 py-3 text-[14px] text-[#18181a] shadow-lg">Do you do roof inspections in Oak Park this week?</p>
        <p className="mr-16 flex max-w-[300px] items-start gap-2 rounded-xl bg-white/85 px-4 py-3 text-[14px] text-[#18181a] shadow-lg">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-primary text-[10px] font-bold text-white">AI</span>
          Yes, we cover Oak Park. Want me to book a free inspection? I just need your name and number.
        </p>
        <p className="max-w-[240px] rounded-xl bg-white px-4 py-3 text-[14px] text-[#18181a] shadow-lg">Sure, Thursday morning works.</p>
      </div>
    );
  }
  if (kind === "seo") {
    return (
      <div aria-hidden="true" className="w-full max-w-[380px] rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
        <div className="flex items-center gap-2 rounded-full bg-[#f2f3f6] px-4 py-2 text-[13px] text-[#36344d]">
          <BrandIcon slug="google" className="size-4" /> roof repair oak park
        </div>
        {["Roof repair in Oak Park | Ridgeline Roofing", "Emergency roof leak repair | Ridgeline"].map((t, n) => (
          <div key={t} className="mt-4">
            <p className="text-[11px] text-[#5b6472]">ridgelineroofing.com › {n ? "emergency" : "oak-park"}</p>
            <p className="text-[15px] font-medium text-[#1a0dab]">{t}</p>
            <p className="text-[12px] text-[#5b6472]">Free inspections and written quotes. Call or book online.</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="grid w-full max-w-[380px] grid-cols-2 gap-3">
      {[
        ["Visits", "1,248"],
        ["Calls", "64"],
        ["Quote requests", "37"],
        ["Top page", "Roof repair"],
      ].map(([k, v]) => (
        <div key={k} className="rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
          <p className="text-[12px] text-[#5b6472]">{k}</p>
          <p className="mt-1 text-[20px] font-bold tracking-[-0.02em]">{v}</p>
        </div>
      ))}
      <p className="col-span-2 text-center text-[11px] text-white/60">Illustrative dashboard</p>
    </div>
  );
}

export function Grow() {
  return (
    <section id="grow" aria-labelledby="design-grow-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="design-grow-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          Get more from your website after launch
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          AI chat, search and analytics that keep your site working for you once it is live.
        </p>
        <div className="mt-12 rounded-[24px] bg-[linear-gradient(120deg,#2b3d5c_0%,#1b2438_45%,#0b0b12_100%)] p-6 text-white sm:p-10 lg:p-12">
          <PanelTabs
            tabs={GROW.map((g) => g.tab)}
            panels={GROW.map((g) => (
              <div key={g.tab} className="mt-10 grid min-h-[300px] items-center gap-10 lg:grid-cols-2">
                <div>
                  <h3 className="max-w-[420px] font-display text-[32px] leading-[40px] font-normal tracking-[-0.02em] text-white">{g.title}</h3>
                  <p className="mt-4 max-w-[440px] text-[16px] leading-[1.6] text-white/85">{g.body}</p>
                  <Link href={g.link.href} className="mt-6 inline-flex text-[16px] font-bold text-[#b4c1ff] hover:text-white">
                    {g.link.label} →
                  </Link>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <GrowMock kind={g.mock} />
                </div>
              </div>
            ))}
          />
        </div>
      </Wrap>
    </section>
  );
}

/* ── 8. Image + accordion ───────────────────────────────────────────────── */

export function OneTeam() {
  return (
    <section aria-labelledby="design-team-heading" className="bg-white pb-24 lg:pb-32">
      <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden="true" className="relative aspect-[5/5.2] overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#2b3d5c,#0b0b12)]">
          <Image src="/mock/design-studio.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover opacity-60" />
          <div className="absolute top-8 right-8 left-8 flex items-center gap-3 rounded-full bg-white px-3 py-2.5 shadow-xl">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></svg>
            </span>
            <span className="text-[17px] text-[#18181a]">Roofer near me</span>
          </div>
          <div className="absolute right-10 bottom-0 left-10 overflow-hidden rounded-t-[24px] bg-white shadow-2xl">
            <div className="relative h-[200px]">
              <Image src="/industries/roofing/photo-3.webp" alt="" fill sizes="460px" className="object-cover" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-[20px] font-semibold text-[#18181a]">Ridgeline Roofing</p>
                <p className="text-[14px] text-[#5b6472]">Free inspections · Oak Park</p>
              </div>
              <span className="rounded-full bg-[#c2410c] px-4 py-2 text-[13px] font-semibold text-white">Call now</span>
            </div>
          </div>
        </div>
        <div>
          <h2 id="design-team-heading" className={H2}>
            One team from first sketch to launch day
          </h2>
          <div className="mt-8">
            <Accordion
              items={[
                { title: "Designed around your customers", body: "We start from the two or three actions that matter to your business, and design every page around them." },
                { title: "Built and hosted by the same people", body: "No hand-off from a designer to a developer to a host who never met. The team that designs it also builds it, and can host it." },
                { title: "Supported after launch", body: "For changes and new features, our web development team works by the hour or on a monthly retainer. Signature includes 30 days of post-launch support." },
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

/* ── 9. Steps ───────────────────────────────────────────────────────────── */

const STEPS = [
  { title: "Choose your plan", body: "Order online at the plan’s starting price, or ask us anything first." },
  { title: "Approve a written scope", body: "Your page list and a fixed price in writing, before any work starts." },
  { title: "Approve your design", body: "Your homepage and style guide come first. Refundable until this first draft." },
  { title: "Launch and grow", body: "We build the rest on WordPress, set up analytics and go live." },
];

export function Steps() {
  return (
    <section id="how" aria-labelledby="design-steps-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="design-steps-heading" className={cn(H2, "text-center")}>
          Your new website in four steps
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

/* ── 10. FAQ ────────────────────────────────────────────────────────────── */

export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <section id="faq" aria-labelledby="design-faq-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <h2 id="design-faq-heading" className={cn(H2, "text-center")}>
          Website design FAQs
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          Answers to what business owners ask us most before they hire a web designer.
        </p>
        <div className="mt-10">
          <Accordion size="md" items={items.map((f) => ({ title: f.question, body: f.answer }))} />
        </div>
      </div>
    </section>
  );
}

/* ── 11. Final CTA ──────────────────────────────────────────────────────── */

export function FinalCta() {
  return (
    <section aria-labelledby="design-cta-heading" className="relative overflow-hidden bg-[linear-gradient(115deg,#0b0b12_0%,#141a28_45%,#4d6787_100%)] py-24 text-white lg:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
        <Image src="/mock/design-call.jpg" alt="" fill sizes="55vw" className="object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10141f_0%,rgb(16_20_31/0.55)_35%,rgb(16_20_31/0.05)_100%)]" />
      </div>
      <Wrap className="relative">
        <h2
          id="design-cta-heading"
          className="max-w-[560px] font-display text-[48px] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[72px] sm:leading-[80px]"
        >
          Your next customer is already searching.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#plans" className="inline-flex h-12 items-center justify-center rounded-[10px] bg-white px-8 text-[16px] font-bold text-[#18181a] transition-colors hover:bg-[#eef1ff]">
            Start your website
          </a>
          <a href={company.phoneHref} className="inline-flex h-12 items-center justify-center rounded-[10px] px-6 text-[16px] font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10">
            Call {company.phone}
          </a>
        </div>
      </Wrap>
    </section>
  );
}
