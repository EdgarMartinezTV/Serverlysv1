import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { OpenChat } from "@/components/assistant/open-chat";
import { billing } from "@/data/company";
import { FeatureIcon } from "@/components/ref/feature-icon";
import { BrandIcon, type BrandSlug } from "@/components/retell/brands";
import { Accordion, LineTabs, PanelTabs } from "../../website-design/_components/hg-client";
import { BODY, H2, Wrap } from "../../website-design/_components/hg";
import { EXPERT, PLANS } from "../_copy";
import { STEPS, USES } from "../_content";

/**
 * /website-development rebuilt 2026-12-06 to the same structure as
 * /website-design (Edgar: "exactly the same"), which follows
 * hostinger.com/ecommerce with a hostinger.com/vps-hosting hero:
 *
 *   black hero with blue glows + three product-art cards → sticky pill nav →
 *   rate cards on a white panel (dark featured card) → tool arc + 4 columns →
 *   line tabs + dark cards → dark band (what we build, real stock photos) →
 *   gradient panel with pill tabs → image + accordion → 4 steps → FAQ →
 *   dark final CTA.
 *
 * Rates are Edgar's own published card (./_copy.ts PLANS, WHMCS pids 47–50).
 * No turnaround promise, no reviews (none exist; scripts/check-reviews.mjs).
 * Shared layout pieces (Wrap, H2, tabs, accordion) come from the design page.
 */

const Check = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const Doc = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);

/* ── Rates (from the published card) ───────────────────────────────────── */

const [HOURS, RETAINER] = PLANS.cards;
const HOURLY = Number(HOURS.rows[0].price.slice(1));

type Rate = {
  id: string;
  name: string;
  hours: number | null; // hours a month; null = pay as you go
  rate: number;
  off: string | null;
  href: string;
};

const RETAINER_PIDS = [48, 49, 50] as const;

const RATES: Rate[] = [
  { id: "hours", name: HOURS.name, hours: null, rate: HOURLY, off: null, href: billing.webDevHourly },
  ...RETAINER.rows.map((r, n) => {
    const hours = Number.parseInt(r.label, 10);
    return {
      id: `retainer-${hours}`,
      name: `Retainer · ${hours} ${hours === 1 ? "hour" : "hours"}`,
      hours,
      rate: Number(r.price.slice(1)),
      off: r.off,
      href: billing.webDevHourly.replace(/pid=\d+/, `pid=${RETAINER_PIDS[n]}`),
    };
  }),
];

export const LOWEST_RATE = `$${Math.min(...RATES.map((r) => r.rate))}`;

/* ── 1. Hero ─────────────────────────────────────────────────────────────
 * Same layout as /website-design: black band with blue side glows, centred
 * h1 with a coloured lead, price row, white button, guarantee line, three
 * dark cards whose top is product art.
 */

const HERO_CARDS = [
  { title: "A written scope and a price", body: "Tell us the outcome. You get the work spelled out and a fixed price, or a range, before anything starts." },
  { title: "Built on a staged copy", body: "Your live site keeps running untouched. You click through the real thing and approve it." },
  { title: "Deployed on servers we run", body: "The team that writes it also hosts it, with backups, SSL and patching already handled." },
] as const;

export function Hero() {
  return (
    <section id="dev-hero" aria-labelledby="dev-hero-heading" className="relative isolate overflow-hidden bg-black px-4 pt-14 pb-14 text-white md:px-10 xl:pt-[83px] xl:pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(38%_42%_at_0%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(38%_42%_at_100%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(60%_30%_at_50%_0%,rgb(0_0_255/0.18),transparent_70%)]" />

      <div className="mx-auto flex max-w-[1206px] flex-col items-center text-center">
        <h1 id="dev-hero-heading" className="max-w-[780px] font-display text-[40px] leading-[48px] font-normal tracking-[-0.03em] text-white md:text-[56px] md:leading-[64px]">
          <span className="text-[#8c9eff]">Custom web development</span> built around how you work
        </h1>
        <p className="mt-6 max-w-[680px] text-[16px] leading-6 text-white/75">
          Features, bookings, payments and integrations that never come in a box. Scoped in writing, built on a staged copy and run on our own servers.
        </p>
        <p className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[16px] leading-6">
          From
          <span className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-[18px] font-semibold tabular-nums">{LOWEST_RATE}/hr</span>
          <span className="text-white/75">on retainer · ${HOURLY}/hr pay as you go</span>
        </p>
        <a
          href="#plans"
          className="mt-8 flex h-12 w-full items-center justify-center rounded-[10px] bg-white px-14 text-[16px] font-semibold text-[#18181a] transition-colors hover:bg-[#eef1ff] sm:w-auto"
        >
          See rates
        </a>
        <p className="mt-4 flex items-center gap-2 text-[14px] leading-5 text-white/75">
          <Doc className="size-4" />
          Nothing starts until you approve a written scope
        </p>

        <ul className="mt-10 grid w-full gap-6 text-left md:grid-cols-3">
          {HERO_CARDS.map((c, i) => (
            <li key={c.title} className="overflow-hidden rounded-2xl bg-white/[0.05]">
              <div aria-hidden="true" className="relative h-[217px] overflow-hidden">
                {i === 0 ? <ScopeArt /> : i === 1 ? <StagingArt /> : <DeployArt />}
              </div>
              <div className="px-6 pb-6">
                <h2 className="font-display text-[20px] leading-7 font-normal text-white">{c.title}</h2>
                <p className="mt-2 text-[16px] leading-6 text-white/75">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14px] leading-6 text-white/75">
          {["One named contact for the project", "WordPress, WooCommerce or custom", "Hosting and support by the same team"].map((t) => (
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

/** Card 1: a written scope with its price. */
function ScopeArt() {
  const rows = [
    ["Online booking with deposits", "6 h"],
    ["Stripe checkout", "3 h"],
    ["Calendar sync", "2 h"],
  ];
  return (
    <div className="absolute inset-x-10 top-10">
      <div className={cn(PANEL, "p-4")}>
        <p className="flex items-center justify-between text-[11px] font-semibold">
          Project scope
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[8px] text-white/70">v1 · for review</span>
        </p>
        {rows.map(([a, b], i) => (
          <div key={a} className="mt-3 flex items-center justify-between text-[9px] text-white/60" style={{ opacity: 1 - i * 0.15 }}>
            <span>{a}</span>
            <span className="tabular-nums">{b}</span>
          </div>
        ))}
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] font-semibold">
          <span>Fixed price</span>
          <span className="tabular-nums">Agreed before work</span>
        </div>
      </div>
      <span className="absolute -top-4 -right-3 flex items-center gap-1.5 rounded-[10px] bg-primary px-3 py-2.5 text-[11px] font-semibold shadow-[0_10px_30px_-8px_rgb(0_0_255/0.7)]">
        <Check className="size-4" />
        Approve scope
      </span>
    </div>
  );
}

/** Card 2: the staged copy next to the untouched live site. */
function StagingArt() {
  return (
    <div className="absolute inset-x-8 top-9">
      <div className={cn(PANEL, "overflow-hidden")}>
        <div className="flex items-center gap-1 px-3 py-2">
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="ml-3 rounded bg-white/10 px-2 py-0.5 text-[8px] text-white/60">staging.yourbusiness.com</span>
        </div>
        <div className="grid grid-cols-[1fr_88px] gap-3 px-3.5 pb-3.5">
          <div>
            <p className="text-[12px] font-semibold">Book an appointment</p>
            <div className="mt-2 grid grid-cols-5 gap-1">
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className={cn("h-4 rounded-[3px] text-center text-[7px] leading-4", n === 6 ? "bg-primary text-white" : "bg-white/10 text-white/50")}>
                  {n + 8}
                </span>
              ))}
            </div>
            <span className="mt-2.5 block w-max rounded bg-primary px-2 py-1 text-[7px] font-semibold">Pay $25 deposit</span>
          </div>
          <div className="rounded-md bg-white/[0.06] p-2 text-[7px] text-white/60">
            <p className="font-semibold text-white/80">Your note</p>
            <p className="mt-1">Can Sundays be closed?</p>
          </div>
        </div>
      </div>
      <span className="absolute -bottom-4 left-2 flex items-center gap-1.5 rounded-lg bg-[#0b0b0d] px-2.5 py-1.5 text-[10px] font-semibold ring-1 ring-white/15">
        <span className="size-1.5 rounded-full bg-[#4ade80]" />
        Live site: untouched
      </span>
    </div>
  );
}

/** Card 3: the deploy onto our own servers. */
function DeployArt() {
  const log = [
    ["Backup taken", "ok"],
    ["Changes deployed", "ok"],
    ["SSL and caching checked", "ok"],
  ];
  return (
    <div className="absolute inset-x-10 top-11">
      <div className={cn(PANEL, "p-4 font-mono")}>
        <p className="text-[10px] text-white/50">$ deploy --approved</p>
        {log.map(([a]) => (
          <p key={a} className="mt-2 flex items-center gap-2 text-[10px] text-white/80">
            <Check className="size-3.5 text-[#4ade80]" />
            {a}
          </p>
        ))}
      </div>
      <span className="absolute right-0 -bottom-6 flex items-center gap-2 rounded-[10px] bg-[#0b0b0d] py-2 pr-2 pl-3 text-[10px] ring-1 ring-primary">
        Live on Serverlys
        <span className="grid size-5 place-items-center rounded-md bg-primary">
          <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"><path d="m6 4 4 4-4 4" /></svg>
        </span>
      </span>
    </div>
  );
}

/* ── 3. Rates ───────────────────────────────────────────────────────────── */

const BEST_FOR: Record<string, string> = {
  hours: "A fix or a single feature: work with a clear finish line.",
  "retainer-1": "A site that needs small changes every month.",
  "retainer-3": "A site that is actively worked on, month after month.",
  "retainer-5": "Ongoing builds and new features at the lowest rate.",
};

type Group = { title: string; rows: { text: string; on: boolean }[] };

function groups(r: Rate): Group[] {
  const retainer = r.hours !== null;
  return [
    {
      title: "Billing:",
      rows: retainer
        ? [
            { text: `${r.hours} ${r.hours === 1 ? "hour" : "hours"} of development a month`, on: true },
            { text: "Billed monthly", on: true },
            { text: `Extra hours at $${HOURLY}/hr when you need them`, on: true },
          ]
        : [
            { text: "Buy as many hours as the job needs", on: true },
            { text: "Paid once at checkout, no subscription", on: true },
            { text: `Extra hours at $${HOURLY}/hr when you need them`, on: true },
          ],
    },
    {
      title: "Every project:",
      rows: [
        { text: "Written scope before work starts", on: true },
        { text: "Built on a staged copy", on: true },
        { text: "You approve before it goes live", on: true },
        { text: "One named contact", on: true },
      ],
    },
    {
      title: "Ongoing:",
      rows: [
        { text: "Development time reserved every month", on: retainer },
        { text: `Lower hourly rate than $${HOURLY}`, on: retainer },
      ],
    },
  ];
}

function RateCard({ r }: { r: Rate }) {
  const featured = r.id === "retainer-5";
  const retainer = r.hours !== null;
  const monthly = retainer ? r.rate * (r.hours as number) : null;
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[24px] p-6",
        featured ? "bg-[linear-gradient(180deg,#14143a_0%,#0b0b12_100%)] text-white" : "bg-white text-[#18181a]",
      )}
    >
      {(r.off || featured) && (
        <span className={cn("absolute -top-3 right-6 rounded-lg px-2.5 py-1 text-[12px] font-bold", featured ? "bg-[#8c9eff] text-[#0b0b12]" : "bg-primary text-white")}>
          {featured ? `Lowest rate · ${r.off} off` : `${r.off} off`}
        </span>
      )}
      <h3 className={cn("mt-3 text-[20px] font-bold", featured ? "text-white" : "text-[#18181a]")}>{r.name}</h3>
      <p className={cn("mt-2 min-h-[48px] text-[14px] leading-[1.5]", featured ? "text-white/75" : BODY)}>{BEST_FOR[r.id]}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="font-display text-[40px] leading-[48px] font-bold tracking-[-0.02em] whitespace-nowrap tabular-nums">${r.rate}</span>
        <span className={cn("text-[14px] font-semibold whitespace-nowrap", featured ? "text-white/80" : BODY)}>/hr</span>
      </p>
      <a
        href={r.href}
        className={cn(
          "mt-6 flex h-12 items-center justify-center rounded-[10px] text-[16px] font-bold transition-colors",
          featured ? "bg-primary text-white hover:bg-primary-hover" : "text-primary ring-1 ring-primary/40 hover:bg-primary/5",
        )}
      >
        {retainer ? "Choose retainer" : "Book hours"}
      </a>
      <p className={cn("mt-4 text-[12.5px] leading-[1.5]", featured ? "text-white/70" : "text-[#6d7081]")}>
        {retainer
          ? `You pay $${monthly} a month for ${r.hours} ${r.hours === 1 ? "hour" : "hours"} of development.`
          : `You pay $${r.rate} for each hour you book, at checkout.`}{" "}
        <a href={billing.sales} className={cn("underline", featured ? "text-white" : "text-primary")}>
          Ask first
        </a>
      </p>
      <div className={cn("my-6 h-px", featured ? "bg-white/15" : "bg-black/[0.08]")} />
      <div className="flex flex-col gap-6">
        {groups(r).map((g) => (
          <div key={g.title}>
            <p className="text-[15px] font-bold">{g.title}</p>
            <ul className="mt-3 flex flex-col gap-3">
              {g.rows.map((row) => (
                <li key={row.text} className={cn("flex items-start gap-2.5 text-[15px] leading-5", !row.on && (featured ? "text-white/45" : "text-[#6d7081]"))}>
                  {row.on ? (
                    <FeatureIcon text={row.text} className={cn("size-5 shrink-0", featured ? "text-[#8c9eff]" : "text-[#00b090]")} />
                  ) : (
                    <span aria-hidden="true" className="mt-[9px] mr-2 h-px w-3 shrink-0 bg-current" />
                  )}
                  <span>
                    {row.text}
                    {!row.on && <span className="sr-only"> (not included)</span>}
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
    <section id="plans" aria-labelledby="dev-plans-heading" className="scroll-mt-40 bg-[#eef1f8] pb-24 lg:pb-32">
      <Wrap>
        <h2 id="dev-plans-heading" className={cn(H2, "mx-auto max-w-[680px] pt-10 text-center")}>
          By the hour, or a lower rate every month
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[16px] text-[#36344d]">
          <li className="flex items-center gap-2">
            <Doc />
            Scoped in writing before work starts
          </li>
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.75" /></svg>
            You see it before your customers do
          </li>
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 13a8 8 0 0 1 16 0" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /></svg>
            Support from the team that built it
          </li>
        </ul>
        <div className="mt-12 grid gap-4 rounded-[32px] bg-white p-3 shadow-[0_2px_24px_rgb(24_24_26/0.06)] md:grid-cols-2 xl:-mx-12 xl:grid-cols-4">
          {RATES.map((r) => (
            <RateCard key={r.id} r={r} />
          ))}
        </div>
        <p className="mt-6 text-center text-[13px] text-[#36344d]">
          {PLANS.footnote} Prices in USD, plus tax.{" "}
          <Link href="/refund-policy" className="underline">
            Refund policy
          </Link>
          .
        </p>
      </Wrap>
    </section>
  );
}

/* ── 4. Tools arc ───────────────────────────────────────────────────────── */

const ARC: { slug?: BrandSlug; size: number; lift: number }[] = [
  { slug: "php", size: 80, lift: 0 },
  { slug: "stripe", size: 100, lift: 36 },
  { slug: "woocommerce", size: 120, lift: 76 },
  { slug: "wordpress", size: 144, lift: 120 },
  { size: 176, lift: 150 },
  { slug: "googlecalendar", size: 144, lift: 120 },
  { slug: "hubspot", size: 120, lift: 76 },
  { slug: "zapier", size: 100, lift: 36 },
  { slug: "react", size: 80, lift: 0 },
];

const BUILD_COLS = [
  { title: "Custom features", body: "Customer portals, logged-in areas and the feature a plugin cannot cover, built around how your business actually works." },
  { title: "Bookings and payments", body: "Scheduling that follows your rules, and checkout, deposits and subscriptions that match how you sell." },
  { title: "Integrations", body: "Your site talking to your calendar, CRM, email list and payment provider, with data moved out of spreadsheets." },
  { title: "Speed and rescue", body: "A slow site made fast on a phone, or a build someone walked away from picked up and finished." },
];

export function Channels() {
  return (
    <section id="build" aria-labelledby="dev-build-heading" className="scroll-mt-40 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#eef1f8_100%)] pt-20 pb-24 lg:pb-32">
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
        <h2 id="dev-build-heading" className={cn(H2, "mt-8 text-center")}>
          Built on the tools your business already uses
        </h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {BUILD_COLS.map((c) => (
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

/* ── 5. Line tabs + dark cards ──────────────────────────────────────────── */

type MiniCard = { title: string; body: string; chips?: string[]; logos?: BrandSlug[] };

const STAGES: { tab: string; cards: MiniCard[] }[] = [
  {
    tab: "Scope",
    cards: [
      { title: "One person who owns the answer", body: "A named contact for the whole project, not a queue of tickets.", chips: ["Named contact", "Your goals", "Decisions noted"] },
      { title: "A written scope", body: "Every line of work spelled out, so you can see what the price buys.", chips: ["Written scope", "Page list", "Integrations"] },
      { title: "A fixed price, or an honest range", body: "With the specific things that would move it. You agree both first.", chips: ["Fixed price", "Range", "Approved"] },
      { title: "A timeline with the scope", body: "And if something threatens it, you hear when we find out.", chips: ["Timeline", "Updates", "No surprises"] },
    ],
  },
  {
    tab: "Build",
    cards: [
      { title: "On a staged copy", body: "Your live site keeps running, untouched, the whole time.", chips: ["Staging site", "Live site safe", "Backups"] },
      { title: "WordPress and WooCommerce", body: "The most common builds, edited by you after launch.", logos: ["wordpress", "woocommerce", "php", "mysql"] },
      { title: "Custom applications", body: "When an off-the-shelf platform is the wrong tool for the job.", logos: ["react", "nextdotjs", "nodedotjs", "javascript"] },
      { title: "Connected tools", body: "Payments, calendars, CRM and email marketing wired in.", logos: ["stripe", "paypal", "googlecalendar", "mailchimp"] },
    ],
  },
  {
    tab: "Launch",
    cards: [
      { title: "You approve, we deploy", body: "Click through the real thing first. Nothing goes live without your yes.", chips: ["Reviewed", "Approved", "Deployed"] },
      { title: "On servers we run", body: "No second company to coordinate with when something breaks.", chips: ["Hosting", "Free SSL", "Daily backups"] },
      { title: "Fast on a phone", body: "Images and queries tuned so pages load quickly on mobile.", logos: ["pagespeedinsights", "lighthouse"] },
      { title: "Changes later", body: "A retainer keeps time reserved for the next feature, whenever you want it.", chips: ["Monthly hours", "Lower rate", "Same team"] },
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
    <section id="included" aria-labelledby="dev-included-heading" className="scroll-mt-40 bg-white py-24 lg:py-32">
      <Wrap>
        <h2 id="dev-included-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          How a project runs with Serverlys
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

/* ── 6. Dark band: what we get asked to build (real stock photos) ──────── */

export function Work() {
  return (
    <section id="work" aria-labelledby="dev-work-heading" className="scroll-mt-40 overflow-hidden bg-[#0b0b12] py-24 text-white lg:py-32">
      <Wrap>
        <h2 id="dev-work-heading" className={cn(H2, "mx-auto max-w-[720px] text-center text-white!")}>
          What we get asked to build
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-center text-[18px] text-white/70">
          Some of it is a full build. A lot of it is the one thing standing between a site and the job it is supposed to do.
        </p>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map((u, n) => (
            <li key={u.title} className={cn("overflow-hidden rounded-[24px] bg-white/[0.05] ring-1 ring-white/10", n === 0 && "lg:col-span-2")}>
              <div className={cn("relative", "h-[200px]")}>
                <Image src={u.src} alt={u.alt} fill sizes={n === 0 ? "(min-width: 1024px) 760px, (min-width: 640px) 46vw, 92vw" : "(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"} className="object-cover" style={{ objectPosition: u.position }} />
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

/* ── 7. Gradient panel with pill tabs ───────────────────────────────────── */

const AFTER = [
  {
    tab: "Hosting",
    title: "It runs where it was built",
    body: "Backups, certificates, patching and scaling are already handled, because the servers are ours. A build that breaks in month four is not finished.",
    link: { label: "See cloud hosting", href: "/cloud-hosting" },
    mock: "server",
  },
  {
    tab: "Retainer",
    title: "Time reserved for the next change",
    body: `A monthly retainer keeps development hours on standby, from $${RETAINER.rows[RETAINER.rows.length - 1].price.slice(1)}/hr. Start it after launch rather than deciding now.`,
    link: { label: "See retainer rates", href: "#plans" },
    mock: "queue",
  },
  {
    tab: "Care",
    title: "Kept updated and watched",
    body: "Pair the build with site management for updates, security scans and uptime monitoring, from the same team that wrote the code.",
    link: { label: "See site management", href: "/site-management" },
    mock: "care",
  },
] as const;

function AfterMock({ kind }: { kind: (typeof AFTER)[number]["mock"] }) {
  if (kind === "server") {
    return (
      <div aria-hidden="true" className="grid w-full max-w-[380px] grid-cols-2 gap-3">
        {[
          ["Daily backup", "Done"],
          ["SSL certificate", "Valid"],
          ["PHP", "Patched"],
          ["Uptime check", "Online"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
            <p className="text-[12px] text-[#5b6472]">{k}</p>
            <p className="mt-1 flex items-center gap-1.5 text-[18px] font-bold tracking-[-0.02em]">
              <span className="size-2 rounded-full bg-[#16a34a]" />
              {v}
            </p>
          </div>
        ))}
        <p className="col-span-2 text-center text-[11px] text-white/60">Illustrative status</p>
      </div>
    );
  }
  if (kind === "queue") {
    return (
      <div aria-hidden="true" className="w-full max-w-[380px] rounded-2xl bg-white p-5 text-left text-[#18181a] shadow-xl">
        <p className="flex items-center justify-between text-[13px] font-semibold">
          This month
          <span className="text-[12px] font-normal text-[#5b6472]">3 h retainer</span>
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eef1f8]">
          <span className="block h-full w-2/3 rounded-full bg-primary" />
        </div>
        {[
          ["Add a gift card option", "Done"],
          ["New service-area page", "In review"],
          ["Holiday hours banner", "Queued"],
        ].map(([t, s]) => (
          <p key={t} className="mt-4 flex items-center justify-between text-[14px]">
            {t}
            <span className="rounded-full bg-[#f4f5ff] px-2 py-0.5 text-[11px] font-semibold text-primary">{s}</span>
          </p>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="flex w-full max-w-[380px] flex-col gap-3">
      {[
        ["WordPress core updated", "Tested on staging first"],
        ["Security scan", "No issues found"],
        ["Plugins updated", "7 of 7"],
      ].map(([t, s]) => (
        <div key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
          <Check className="size-5 text-[#16a34a]" />
          <div>
            <p className="text-[14px] font-semibold">{t}</p>
            <p className="text-[12px] text-[#5b6472]">{s}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function After() {
  return (
    <section id="after" aria-labelledby="dev-after-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="dev-after-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          It has to survive after launch
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          Hosting, monthly development time and site care from the same team, so nothing gets lost at the boundary.
        </p>
        <div className="mt-12 rounded-[24px] bg-[linear-gradient(120deg,#2b3d5c_0%,#1b2438_45%,#0b0b12_100%)] p-6 text-white sm:p-10 lg:p-12">
          <PanelTabs
            tabs={AFTER.map((g) => g.tab)}
            panels={AFTER.map((g) => (
              <div key={g.tab} className="mt-10 grid min-h-[300px] items-center gap-10 lg:grid-cols-2">
                <div>
                  <h3 className="max-w-[420px] font-display text-[32px] leading-[40px] font-normal tracking-[-0.02em] text-white">{g.title}</h3>
                  <p className="mt-4 max-w-[440px] text-[16px] leading-[1.6] text-white/85">{g.body}</p>
                  <Link href={g.link.href} className="mt-6 inline-flex text-[16px] font-bold text-[#b4c1ff] hover:text-white">
                    {g.link.label} →
                  </Link>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <AfterMock kind={g.mock} />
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
    <section aria-labelledby="dev-team-heading" className="bg-white pb-24 lg:pb-32">
      <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden="true" className="relative aspect-[5/5.2] overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#2b3d5c,#0b0b12)]">
          <Image src="/mock/webdev-code.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover opacity-60" />
          <div className="absolute top-8 right-8 left-8 flex items-center gap-3 rounded-full bg-white px-3 py-2.5 shadow-xl">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
              <Doc className="size-4" />
            </span>
            <span className="text-[17px] text-[#18181a]">Scope v1 approved</span>
          </div>
          <div className="absolute right-10 bottom-0 left-10 overflow-hidden rounded-t-[24px] bg-white shadow-2xl">
            <div className="relative h-[200px]">
              <Image src="/mock/webdev-store.jpg" alt="" fill sizes="460px" className="object-cover object-[50%_40%]" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-[20px] font-semibold text-[#18181a]">Online orders</p>
                <p className="text-[14px] text-[#5b6472]">Staged · waiting for your yes</p>
              </div>
              <span className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-white">Approve</span>
            </div>
          </div>
        </div>
        <div>
          <h2 id="dev-team-heading" className={H2}>
            {EXPERT.title}
          </h2>
          <div className="mt-8">
            <Accordion items={EXPERT.blocks.map((b) => ({ title: b.title, body: b.body }))} />
          </div>
          <a href={billing.sales} className="mt-10 inline-flex h-12 items-center justify-center rounded-[10px] bg-primary px-8 text-[16px] font-bold text-white transition-colors hover:bg-primary-hover">
            Start a project
          </a>
        </div>
      </Wrap>
    </section>
  );
}

/* ── 9. Steps ───────────────────────────────────────────────────────────── */

export function Steps() {
  return (
    <section id="how" aria-labelledby="dev-steps-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="dev-steps-heading" className={cn(H2, "text-center")}>
          From your idea to a live feature in four steps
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
          <a href={billing.sales} className="inline-flex h-12 items-center justify-center rounded-[10px] bg-primary px-8 text-[16px] font-bold text-white transition-colors hover:bg-primary-hover">
            Get a scope and a price
          </a>
        </div>
      </Wrap>
    </section>
  );
}

/* ── 10. FAQ ────────────────────────────────────────────────────────────── */

export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <section id="faq" aria-labelledby="dev-faq-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <h2 id="dev-faq-heading" className={cn(H2, "text-center")}>
          Web development FAQs
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          What business owners ask us before they hire a developer.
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
    <section aria-labelledby="dev-cta-heading" className="relative overflow-hidden bg-[linear-gradient(115deg,#0b0b12_0%,#141a28_45%,#4d6787_100%)] py-24 text-white lg:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
        <Image src="/mock/webdev-cta.jpg" alt="" fill sizes="55vw" className="object-cover object-[60%_40%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10141f_0%,rgb(16_20_31/0.55)_35%,rgb(16_20_31/0.05)_100%)]" />
      </div>
      <Wrap className="relative">
        <h2
          id="dev-cta-heading"
          className="max-w-[560px] font-display text-[48px] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[72px] sm:leading-[80px]"
        >
          Tell us what it has to do.
        </h2>
        <p className="mt-6 max-w-[480px] text-[18px] leading-[1.6] text-white/80">
          Describe the outcome, not the feature list. We come back with what it takes, what it costs and how long it runs.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={billing.sales} className="inline-flex h-12 items-center justify-center rounded-[10px] bg-white px-8 text-[16px] font-bold text-[#18181a] transition-colors hover:bg-[#eef1ff]">
            Get a scope and a price
          </a>
          <OpenChat className="inline-flex h-12 items-center justify-center rounded-[10px] px-6 text-[16px] font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10">
            Chat with us
          </OpenChat>
        </div>
      </Wrap>
    </section>
  );
}
