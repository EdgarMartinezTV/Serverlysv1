import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { OpenChat } from "@/components/assistant/open-chat";
import { billing } from "@/data/company";
import { careOrderUrl, carePlans, formatCarePrice, type CarePlan } from "@/data/care-plans";
import { FeatureIcon } from "@/components/ref/feature-icon";
import { BrandIcon, type BrandSlug } from "@/components/retell/brands";
import { Accordion, LineTabs, PanelTabs } from "../../website-design/_components/hg-client";
import { BODY, H2, Wrap } from "../../website-design/_components/hg";
import { Mini, type MiniCard } from "../../seo/_components/hg";
import { PROMISES, STEPS, USES } from "../_content";

/**
 * /site-management rebuilt 2026-12-06 to the same structure as
 * /website-design, /website-development, /seo and /marketing
 * (hostinger.com/ecommerce sections, hostinger.com/vps-hosting hero).
 *
 * Plans: data/care-plans.ts (WHMCS ServerCare, pids 17–19). Card rows are the
 * store's own feature lines, grouped; the store does not say a tier includes
 * the one below it, so nothing here says "everything in X, plus".
 */

const Check = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const Backup = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5" />
    <path d="M3.5 4v4.5H8M12 7.5V12l3 2" />
  </svg>
);

/* ── 1. Hero ──────────────────────────────────────────────────────────── */

const HERO_CARDS = [
  { title: "Updated on a schedule", body: "WordPress, plugins and theme kept current: monthly, bi-weekly or weekly by plan." },
  { title: "Watched around the clock", body: "24/7 uptime monitoring and malware scans, so you hear about problems from us first." },
  { title: "Changes without logging in", body: "Send us new hours, prices or a team member: 1 to 4 hours of content updates a month." },
] as const;

export function Hero({ from }: { from: string }) {
  return (
    <section id="care-hero" aria-labelledby="care-hero-heading" className="relative isolate overflow-hidden bg-black px-4 pt-14 pb-14 text-white md:px-10 xl:pt-[83px] xl:pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(38%_42%_at_0%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(38%_42%_at_100%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(60%_30%_at_50%_0%,rgb(0_0_255/0.18),transparent_70%)]" />

      <div className="mx-auto flex max-w-[1206px] flex-col items-center text-center">
        <h1 id="care-hero-heading" className="max-w-[800px] font-display text-[40px] leading-[48px] font-normal tracking-[-0.03em] text-white md:text-[56px] md:leading-[64px]">
          <span className="text-[#8c9eff]">Website maintenance</span>, so you never have to think about it
        </h1>
        <p className="mt-6 max-w-[680px] text-[16px] leading-6 text-white/75">
          Plugins go out of date, forms quietly stop sending, and a year passes. ServerCare is someone whose job is noticing: backups, updates, security, speed and changes, handled.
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
          <Backup className="size-4" />
          Daily backups on every plan, from day one
        </p>

        <ul className="mt-10 grid w-full gap-6 text-left md:grid-cols-3">
          {HERO_CARDS.map((c, i) => (
            <li key={c.title} className="overflow-hidden rounded-2xl bg-white/[0.05]">
              <div aria-hidden="true" className="relative h-[217px] overflow-hidden">
                {i === 0 ? <UpdatesArt /> : i === 1 ? <UptimeArt /> : <ChangeArt />}
              </div>
              <div className="px-6 pb-6">
                <h2 className="font-display text-[20px] leading-7 font-normal text-white">{c.title}</h2>
                <p className="mt-2 text-[16px] leading-6 text-white/75">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14px] leading-6 text-white/75">
          {["Monthly service, stop when you like", "Told when something happens", "Hosting and care by the same team"].map((t) => (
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

/** Card 1: this week's updates, each backed up first. */
function UpdatesArt() {
  const rows = [
    ["WordPress core", "Updated"],
    ["Contact form plugin", "Updated"],
    ["Theme", "Held for review"],
  ];
  return (
    <div className="absolute inset-x-10 top-10">
      <div className={cn(PANEL, "p-4")}>
        <p className="flex items-center gap-2 text-[11px] font-semibold">
          <BrandIcon slug="wordpress" className="size-3.5" />
          Updates
          <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[8px] text-white/60">Backup taken first</span>
        </p>
        {rows.map(([a, b], i) => (
          <div key={a} className="mt-3 flex items-center justify-between text-[9px] text-white/60" style={{ opacity: 1 - i * 0.15 }}>
            <span>{a}</span>
            <span className={cn("rounded-full px-2 py-0.5 text-[8px]", i < 2 ? "bg-[#16a34a]/25 text-[#4ade80]" : "bg-[#f59e0b]/20 text-[#fbbf24]")}>{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Card 2: uptime and the last scan. */
function UptimeArt() {
  return (
    <div className="absolute inset-x-8 top-9">
      <div className={cn(PANEL, "p-4")}>
        <p className="flex items-center justify-between text-[11px] font-semibold">
          yourbusiness.com
          <span className="flex items-center gap-1.5 text-[9px] text-[#4ade80]">
            <span className="size-1.5 rounded-full bg-[#4ade80]" />
            Online
          </span>
        </p>
        <div className="mt-3 flex gap-[3px]">
          {Array.from({ length: 30 }, (_, n) => (
            <span key={n} className={cn("h-6 flex-1 rounded-[2px]", n === 17 ? "bg-[#fbbf24]" : "bg-[#16a34a]/70")} />
          ))}
        </div>
        <p className="mt-2 text-[8px] text-white/50">Last 30 days · illustrative</p>
      </div>
      <span className="absolute right-2 -bottom-7 flex items-center gap-1.5 rounded-[10px] bg-primary px-3 py-2.5 text-[11px] font-semibold shadow-[0_10px_30px_-8px_rgb(0_0_255/0.7)]">
        <Check className="size-4" />
        Malware scan: clean
      </span>
    </div>
  );
}

/** Card 3: a change request, done. */
function ChangeArt() {
  return (
    <div className="absolute inset-x-10 top-10">
      <div className={cn(PANEL, "p-3.5")}>
        <p className="text-[9px] text-white/50">You · 9:12 AM</p>
        <p className="mt-1 text-[11px]">Can you change our Saturday hours to 9–2?</p>
      </div>
      <div className={cn(PANEL, "mt-3 ml-8 p-3.5")}>
        <p className="text-[9px] text-white/50">Serverlys · 10:40 AM</p>
        <p className="mt-1 text-[11px]">Done, live on the site and your contact page.</p>
      </div>
      <span className="absolute -bottom-6 left-0 flex items-center gap-2 rounded-[10px] bg-[#0b0b0d] py-2 pr-3 pl-3 text-[10px] ring-1 ring-primary">
        Content hours used: 15 min
      </span>
    </div>
  );
}

/* ── 3. Pricing ────────────────────────────────────────────────────────── */

/** The store's 11 feature lines, grouped by index (same order in every plan). */
const GROUPS: { title: string; idx: number[] }[] = [
  { title: "Protect:", idx: [0, 1, 8] },
  { title: "Maintain:", idx: [2, 4, 9] },
  { title: "Improve:", idx: [3, 6, 7] },
  { title: "Support and reports:", idx: [5, 10] },
];

function PlanCard({ p }: { p: CarePlan }) {
  const featured = p.id === "premium";
  const highlight = p.id === "plus";
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[24px] p-6",
        featured ? "bg-[linear-gradient(180deg,#14143a_0%,#0b0b12_100%)] text-white" : "bg-white text-[#18181a]",
      )}
    >
      {featured && <span className="absolute -top-3 right-6 rounded-lg bg-[#8c9eff] px-2.5 py-1 text-[12px] font-bold text-[#0b0b12]">Priority phone support</span>}
      <h3 className={cn("mt-3 text-[20px] font-bold", featured ? "text-white" : "text-[#18181a]")}>{p.name}</h3>
      <p className={cn("mt-2 min-h-[64px] text-[14px] leading-[1.5]", featured ? "text-white/75" : BODY)}>{p.summary}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="font-display text-[36px] leading-[48px] font-bold tracking-[-0.02em] whitespace-nowrap tabular-nums">{formatCarePrice(p.price)}</span>
        <span className={cn("text-[14px] font-semibold whitespace-nowrap", featured ? "text-white/80" : BODY)}>/mo</span>
      </p>
      <a
        href={careOrderUrl(p)}
        className={cn(
          "mt-6 flex h-12 items-center justify-center rounded-[10px] text-[16px] font-bold transition-colors",
          featured || highlight ? "bg-primary text-white hover:bg-primary-hover" : "text-primary ring-1 ring-primary/40 hover:bg-primary/5",
        )}
      >
        Choose plan
      </a>
      <p className={cn("mt-4 text-[12.5px] leading-[1.5]", featured ? "text-white/70" : "text-[#6d7081]")}>
        {p.cadence} care, {p.hours} {p.hours === 1 ? "hour" : "hours"} of content updates a month.{" "}
        <a href={billing.sales} className={cn("underline", featured ? "text-white" : "text-primary")}>
          Ask first
        </a>
      </p>
      <div className={cn("my-6 h-px", featured ? "bg-white/15" : "bg-black/[0.08]")} />
      <div className="flex flex-col gap-6">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <p className="text-[15px] font-bold">{g.title}</p>
            <ul className="mt-3 flex flex-col gap-3">
              {g.idx.map((i) => p.features[i]).filter(Boolean).map((text) => (
                <li key={text} className="flex items-start gap-2.5 text-[15px] leading-5">
                  <FeatureIcon text={text} className={cn("size-5 shrink-0", featured ? "text-[#8c9eff]" : "text-[#00b090]")} />
                  <span>{text}</span>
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
    <section id="plans" aria-labelledby="care-plans-heading" className="scroll-mt-40 bg-[#eef1f8] pb-24 lg:pb-32">
      <Wrap>
        <h2 id="care-plans-heading" className={cn(H2, "mx-auto max-w-[680px] pt-10 text-center")}>
          Website maintenance plans and pricing
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[16px] text-[#36344d]">
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /></svg>
            Billed monthly, no long contract
          </li>
          <li className="flex items-center gap-2">
            <Backup />
            Daily backups on every plan
          </li>
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 13a8 8 0 0 1 16 0" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /></svg>
            Support from the team that hosts it
          </li>
        </ul>
        <div className="mx-auto mt-12 grid max-w-[1120px] gap-4 rounded-[32px] bg-white p-3 shadow-[0_2px_24px_rgb(24_24_26/0.06)] md:grid-cols-3">
          {carePlans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-6 text-center text-[13px] text-[#36344d]">
          Monthly prices in USD, plus tax. Bigger work, like a redesign or a new feature, is quoted separately.{" "}
          <Link href="/refund-policy" className="underline">
            Refund policy
          </Link>
          .
        </p>
      </Wrap>
    </section>
  );
}

/* ── 4. What it runs on (icon arc) ─────────────────────────────────────── */

const ARC: { slug?: BrandSlug; size: number; lift: number }[] = [
  { slug: "mysql", size: 80, lift: 0 },
  { slug: "php", size: 100, lift: 36 },
  { slug: "woocommerce", size: 120, lift: 76 },
  { slug: "wordpress", size: 144, lift: 120 },
  { size: 176, lift: 150 },
  { slug: "cpanel", size: 144, lift: 120 },
  { slug: "googlesearchconsole", size: 120, lift: 76 },
  { slug: "pagespeedinsights", size: 100, lift: 36 },
  { slug: "googleanalytics", size: 80, lift: 0 },
];

const COLS = [
  { title: "Backed up", body: "Daily backups on every plan, so a bad update or a bad day is a restore, not a rebuild." },
  { title: "Kept current", body: "WordPress, plugins and theme updated monthly, bi-weekly or weekly, with risky updates checked first." },
  { title: "Kept safe", body: "Security monitoring and malware scans on every plan; Premium adds automatic malware removal." },
  { title: "Kept fast and visible", body: "Speed optimization and broken-link checks on every plan, SEO audits on your plan’s schedule." },
];

export function Channels() {
  return (
    <section id="covered" aria-labelledby="care-covered-heading" className="scroll-mt-40 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#eef1f8_100%)] pt-20 pb-24 lg:pb-32">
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
        <h2 id="care-covered-heading" className={cn(H2, "mt-8 text-center")}>
          Everything your site runs on, looked after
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
    tab: "Update",
    cards: [
      { title: "Core, plugins and theme", body: "Kept current monthly, bi-weekly or weekly by plan.", logos: ["wordpress", "woocommerce", "php"] },
      { title: "Backed up first", body: "Daily backups on every plan, so any update can be rolled back.", chips: ["Daily backups", "Restore point", "Rollback"] },
      { title: "Held when it is risky", body: "An update that changes how something works is checked before it goes on.", chips: ["Checked first", "Staging copy", "Then applied"] },
    ],
  },
  {
    tab: "Watch",
    cards: [
      { title: "24/7 uptime monitoring", body: "Email alerts on Essential, instant alerts on Plus, alerts on Premium.", chips: ["Uptime monitoring", "Alerts", "Online"] },
      { title: "Malware scans", body: "Monthly, bi-weekly, or weekly with automatic removal on Premium.", chips: ["Malware scans", "Security", "Clean"] },
      { title: "Broken-link checks", body: "On the same schedule, so visitors and Google don’t hit dead ends.", chips: ["Broken-link checks", "Redirects", "No dead ends"] },
    ],
  },
  {
    tab: "Change",
    cards: [
      { title: "Content updates included", body: "1, 2 or 4 hours a month for the small changes a site always needs.", chips: ["Opening hours", "Prices", "Team page"] },
      { title: "Ask the way you like", body: "Email on Essential, email and chat on Plus, plus phone on Premium.", chips: ["Email support", "Chat", "Phone"] },
      { title: "Bigger work, quoted", body: "A redesign or a new feature is a project our web development team quotes separately.", chips: ["Written scope", "Fixed price", "Staged copy"] },
    ],
  },
  {
    tab: "Report",
    cards: [
      { title: "Performance reports", body: "Monthly, bi-weekly, or weekly with in-depth analytics on Premium.", logos: ["googleanalytics", "pagespeedinsights"] },
      { title: "SEO audits", body: "Quarterly, bi-monthly, or monthly with recommendations.", logos: ["googlesearchconsole", "lighthouse"] },
      { title: "Speed kept in check", body: "Speed optimization on every plan, with CDN setup on Premium.", chips: ["Speed", "Images", "CDN setup"] },
    ],
  },
];

export function Included() {
  return (
    <section id="included" aria-labelledby="care-included-heading" className="scroll-mt-40 bg-white py-24 lg:py-32">
      <Wrap>
        <h2 id="care-included-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          How ServerCare looks after your site
        </h2>
        <div className="mt-10">
          <LineTabs
            tabs={STAGES.map((s) => s.tab)}
            panels={STAGES.map((s) => (
              <div key={s.tab} className="mx-auto grid max-w-[1000px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

/* ── 6. Dark band: what ServerCare handles (real stock photos) ─────────── */

export function Handles() {
  return (
    <section id="handles" aria-labelledby="care-handles-heading" className="scroll-mt-40 overflow-hidden bg-[#0b0b12] py-24 text-white lg:py-32">
      <Wrap>
        <h2 id="care-handles-heading" className={cn(H2, "mx-auto max-w-[720px] text-center text-white!")}>
          What ServerCare handles, so you don’t have to
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-center text-[18px] text-white/70">
          The quiet work that keeps a business website safe, fast and up to date while you run the business.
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
    tab: "Managed hosting",
    title: "Hosting runs the server",
    body: "Managed hosting keeps the machine underneath patched and secure. ServerCare looks after what you built on top of it. Most people who want one eventually want both.",
    link: { label: "See managed hosting", href: "/managed-hosting" },
    mock: "server",
  },
  {
    tab: "New features",
    title: "When the change is bigger than an hour",
    body: "A redesign or a new feature is a project. Our web development team scopes it in writing and builds it on a staged copy, by the hour or on a retainer.",
    link: { label: "See web development", href: "/website-development" },
    mock: "dev",
  },
  {
    tab: "SEO",
    title: "From kept visible to climbing",
    body: "ServerCare's SEO audits keep the site healthy. Our SEO plans go further, with keyword research, local SEO, content and links every month.",
    link: { label: "See SEO plans", href: "/seo" },
    mock: "seo",
  },
] as const;

function MoreMock({ kind }: { kind: (typeof MORE)[number]["mock"] }) {
  if (kind === "server") {
    return (
      <div aria-hidden="true" className="grid w-full max-w-[380px] grid-cols-2 gap-3">
        {[
          ["Server", "Patched"],
          ["Firewall", "Active"],
          ["Site", "Updated"],
          ["Backup", "Today"],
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
  if (kind === "dev") {
    return (
      <div aria-hidden="true" className="w-full max-w-[380px] rounded-2xl bg-white p-5 text-left text-[#18181a] shadow-xl">
        <p className="text-[13px] font-semibold">Project scope</p>
        {[
          ["Online booking page", "Scoped"],
          ["Deposit at checkout", "Scoped"],
          ["Staged for your review", "Next"],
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
    <div aria-hidden="true" className="w-full max-w-[380px] rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
      <div className="flex items-center gap-2 rounded-full bg-[#f2f3f6] px-4 py-2 text-[13px] text-[#36344d]">
        <BrandIcon slug="google" className="size-4" /> dentist near me
      </div>
      <div className="mt-4">
        <p className="text-[11px] text-[#5b6472]">yourpractice.com</p>
        <p className="text-[15px] font-medium text-[#1a0dab]">Family dentist | Your Practice</p>
        <p className="text-[12px] text-[#5b6472]">New patients welcome. Book online or call.</p>
      </div>
    </div>
  );
}

export function More() {
  return (
    <section id="more" aria-labelledby="care-more-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="care-more-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          A website is not finished when it launches
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          Hosting, new features and SEO from the same team that looks after your site.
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
    <section aria-labelledby="care-team-heading" className="bg-white pb-24 lg:pb-32">
      <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden="true" className="relative aspect-[5/5.2] overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#2b3d5c,#0b0b12)]">
          <Image src="/mock/care-typing.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover opacity-60" />
          <div className="absolute top-8 right-8 left-8 flex items-center gap-3 rounded-full bg-white px-3 py-2.5 shadow-xl">
            <span className="grid size-9 place-items-center rounded-full bg-[#16a34a] text-white">
              <Check className="size-4" />
            </span>
            <span className="text-[17px] text-[#18181a]">All updates applied</span>
          </div>
          <div className="absolute right-10 bottom-0 left-10 overflow-hidden rounded-t-[24px] bg-white shadow-2xl">
            <div className="relative h-[200px]">
              <Image src="/mock/care-hero.jpg" alt="" fill sizes="460px" className="object-cover object-[50%_35%]" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-[20px] font-semibold text-[#18181a]">Your website</p>
                <p className="text-[14px] text-[#5b6472]">Backed up today · Online</p>
              </div>
              <span className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-white">Report</span>
            </div>
          </div>
        </div>
        <div>
          <h2 id="care-team-heading" className={H2}>
            Hosting runs the server. ServerCare runs the site.
          </h2>
          <div className="mt-8">
            <Accordion items={PROMISES.map((p) => ({ title: p.title, body: p.body }))} />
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
    <section id="how" aria-labelledby="care-steps-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="care-steps-heading" className={cn(H2, "text-center")}>
          Your website, looked after in four steps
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
    <section id="faq" aria-labelledby="care-faq-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <h2 id="care-faq-heading" className={cn(H2, "text-center")}>
          Website maintenance FAQs
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          What business owners ask us before they hand over their website.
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
    <section aria-labelledby="care-cta-heading" className="relative overflow-hidden bg-[linear-gradient(115deg,#0b0b12_0%,#141a28_45%,#4d6787_100%)] py-24 text-white lg:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
        <Image src="/mock/care-cta.jpg" alt="" fill sizes="55vw" className="object-cover object-[55%_35%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10141f_0%,rgb(16_20_31/0.55)_35%,rgb(16_20_31/0.05)_100%)]" />
      </div>
      <Wrap className="relative">
        <h2
          id="care-cta-heading"
          className="max-w-[580px] font-display text-[48px] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[72px] sm:leading-[80px]"
        >
          Hand it over. Get back to work.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#plans" className="inline-flex h-12 items-center justify-center rounded-[10px] bg-white px-8 text-[16px] font-bold text-[#18181a] transition-colors hover:bg-[#eef1ff]">
            See ServerCare plans
          </a>
          <OpenChat className="inline-flex h-12 items-center justify-center rounded-[10px] px-6 text-[16px] font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10">
            Chat with us
          </OpenChat>
        </div>
      </Wrap>
    </section>
  );
}
