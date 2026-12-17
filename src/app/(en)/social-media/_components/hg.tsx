import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { OpenChat } from "@/components/assistant/open-chat";
import { billing } from "@/data/company";
import { formatSocialPrice, socialOrderUrl, socialPlans, type SocialPlan } from "@/data/social-plans";
import { FeatureIcon } from "@/components/ref/feature-icon";
import { BrandIcon, type BrandSlug } from "@/components/retell/brands";
import { Accordion, LineTabs, PanelTabs } from "../../website-design/_components/hg-client";
import { BODY, H2, Wrap } from "../../website-design/_components/hg";
import { Mini, type MiniCard } from "../../seo/_components/hg";
import { PROMISES, STEPS, USES } from "../_content";

/**
 * /social-media rebuilt 2026-12-06 to the same structure as /website-design,
 * /website-development, /seo, /marketing and /site-management
 * (hostinger.com/ecommerce sections, hostinger.com/vps-hosting hero).
 *
 * Plans: data/social-plans.ts (WHMCS pids 29, 36, 37, 38). Card rows are each
 * plan's own store lines, grouped by topic; the store does not say a tier
 * includes the one below it, so nothing here says "everything in X, plus".
 * The demo account in the art is Ember & Oak Coffee, as in ./mocks.tsx.
 */

const Check = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const CalendarIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

const HANDLE = "emberandoak.coffee";

/* ── 1. Hero ──────────────────────────────────────────────────────────── */

const HERO_CARDS = [
  { title: "A month planned ahead", body: "Your posts on a content calendar, from 8 a month on Starter to 25+ on Enterprise." },
  { title: "Designed and written for you", body: "Branded graphics and captions in your voice on every plan, video from Pro." },
  { title: "Comments answered", body: "Community engagement and comment monitoring from Growth, daily on Enterprise." },
] as const;

export function Hero({ from }: { from: string }) {
  return (
    <section id="social-hero" aria-labelledby="social-hero-heading" className="relative isolate overflow-hidden bg-black px-4 pt-14 pb-14 text-white md:px-10 xl:pt-[83px] xl:pb-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(38%_42%_at_0%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(38%_42%_at_100%_52%,rgb(0_0_255/0.55),transparent_70%),radial-gradient(60%_30%_at_50%_0%,rgb(0_0_255/0.18),transparent_70%)]" />

      <div className="mx-auto flex max-w-[1206px] flex-col items-center text-center">
        <h1 id="social-hero-heading" className="max-w-[800px] font-display text-[40px] leading-[48px] font-normal tracking-[-0.03em] text-white md:text-[56px] md:leading-[64px]">
          <span className="text-[#8c9eff]">Social media management</span>, done for you
        </h1>
        <p className="mt-6 max-w-[680px] text-[16px] leading-6 text-white/75">
          Show up every week without it eating your week. We plan, design, write and publish your posts, answer the comments, and report what it did.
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
          <CalendarIcon className="size-4" />
          Up to 5 platforms and 25+ posts a month
        </p>

        <ul className="mt-10 grid w-full gap-6 text-left md:grid-cols-3">
          {HERO_CARDS.map((c, i) => (
            <li key={c.title} className="overflow-hidden rounded-2xl bg-white/[0.05]">
              <div aria-hidden="true" className="relative h-[217px] overflow-hidden">
                {i === 0 ? <CalendarArt /> : i === 1 ? <PostArt /> : <ReplyArt />}
              </div>
              <div className="px-6 pb-6">
                <h2 className="font-display text-[20px] leading-7 font-normal text-white">{c.title}</h2>
                <p className="mt-2 text-[16px] leading-6 text-white/75">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14px] leading-6 text-white/75">
          {["Monthly service, stop when you like", "No bought followers", "Captions in your voice"].map((t) => (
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

/** Card 1: a week of the content calendar, real photos as the posts. */
function CalendarArt() {
  const days: { d: string; src?: string; net?: BrandSlug; state?: string }[] = [
    { d: "Mon", src: "/mock/social-post1.jpg", net: "instagram", state: "Posted" },
    { d: "Tue" },
    { d: "Wed", src: "/mock/social-post3.jpg", net: "facebook", state: "Posted" },
    { d: "Thu" },
    { d: "Fri", src: "/mock/social-post4.jpg", net: "instagram", state: "Scheduled" },
    { d: "Sat", src: "/mock/social-post2.jpg", net: "facebook", state: "Scheduled" },
  ];
  return (
    <div className="absolute inset-x-8 top-9">
      <div className={cn(PANEL, "p-4")}>
        <p className="flex items-center gap-2 text-[11px] font-semibold">
          <CalendarIcon className="size-3.5" />
          Content calendar
          <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[8px] text-white/60">This week</span>
        </p>
        <div className="mt-3 grid grid-cols-6 gap-1.5">
          {days.map((x) => (
            <div key={x.d} className="text-center">
              <p className="text-[8px] text-white/50">{x.d}</p>
              <div className="relative mt-1 aspect-square overflow-hidden rounded-md bg-white/[0.06]">
                {x.src && <Image src={x.src} alt="" fill sizes="48px" className="object-cover" />}
                {x.net && (
                  <span className="absolute right-0.5 bottom-0.5 grid size-3.5 place-items-center rounded-full bg-white">
                    <BrandIcon slug={x.net} className="size-2.5" />
                  </span>
                )}
              </div>
              {x.state && <p className={cn("mt-1 text-[7px]", x.state === "Posted" ? "text-[#4ade80]" : "text-[#8c9eff]")}>{x.state}</p>}
            </div>
          ))}
        </div>
      </div>
      <span className="absolute right-2 -bottom-7 flex items-center gap-1.5 rounded-[10px] bg-primary px-3 py-2.5 text-[11px] font-semibold shadow-[0_10px_30px_-8px_rgb(0_0_255/0.7)]">
        <Check className="size-4" />
        Next month planned
      </span>
    </div>
  );
}

/** Card 2: one post, designed and captioned, ready to publish. */
function PostArt() {
  return (
    <div className="absolute inset-x-10 top-6">
      <div className={cn(PANEL, "overflow-hidden")}>
        <p className="flex items-center gap-2 px-3 py-2 text-[10px] font-semibold">
          <BrandIcon slug="instagram" className="size-3.5" />
          {HANDLE}
        </p>
        <div className="relative h-[64px]">
          <Image src="/mock/social-latte.jpg" alt="" fill sizes="300px" className="object-cover object-[50%_40%]" />
        </div>
        <p className="px-3 py-2.5 text-[9px] leading-[1.5] text-white/75">
          Saturday mornings are for the oat latte. Open 7 to 3, see you there. <span className="text-[#8c9eff]">#localcoffee #weekendbrunch</span>
        </p>
      </div>
      <span className="absolute -bottom-4 right-0 flex items-center gap-2 rounded-[10px] bg-[#0b0b0d] py-2 pr-3 pl-3 text-[10px] ring-1 ring-primary">
        Scheduled · Sat 8:00 AM
      </span>
    </div>
  );
}

/** Card 3: a comment, answered. */
function ReplyArt() {
  return (
    <div className="absolute inset-x-10 top-10">
      <div className={cn(PANEL, "p-3.5")}>
        <p className="text-[9px] text-white/50">Comment · 2:14 PM</p>
        <p className="mt-1 text-[11px]">Do you have oat milk?</p>
      </div>
      <div className={cn(PANEL, "mt-3 ml-8 p-3.5")}>
        <p className="text-[9px] text-white/50">{HANDLE} · 2:31 PM</p>
        <p className="mt-1 text-[11px]">We do, and almond too. See you soon!</p>
      </div>
      <span className="absolute -bottom-6 left-0 flex items-center gap-1.5 rounded-[10px] bg-[#16a34a] px-3 py-2 text-[10px] font-semibold">
        <Check className="size-3.5" />
        Replied for you
      </span>
    </div>
  );
}

/* ── 3. Pricing ────────────────────────────────────────────────────────── */

/**
 * Each plan's own store lines, sorted into topics in their original order.
 * A line that matches no topic falls into the last group, so none is lost.
 */
const GROUPS: { title: string; test?: RegExp }[] = [
  { title: "Platforms and posting:", test: /platform|posts per month|hashtag|scheduling|profile/i },
  { title: "Content:", test: /graphics|caption|video|brand design/i },
  { title: "Engagement and growth:", test: /community|engagement|influencer|growth|competitor|paid ads|account monitoring/i },
  { title: "Strategy, reports and support:" },
];

function groupFeatures(features: readonly string[]) {
  const out = GROUPS.map((g) => ({ title: g.title, items: [] as string[] }));
  for (const f of features) {
    const n = GROUPS.findIndex((g) => g.test?.test(f));
    out[n === -1 ? GROUPS.length - 1 : n].items.push(f);
  }
  return out.filter((g) => g.items.length > 0);
}

function PlanCard({ p }: { p: SocialPlan }) {
  const featured = p.id === "enterprise";
  const highlight = p.id === "growth";
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[24px] p-6",
        featured ? "bg-[linear-gradient(180deg,#14143a_0%,#0b0b12_100%)] text-white" : "bg-white text-[#18181a]",
      )}
    >
      {featured && <span className="absolute -top-3 right-6 rounded-lg bg-[#8c9eff] px-2.5 py-1 text-[12px] font-bold text-[#0b0b12]">Dedicated account manager</span>}
      <h3 className={cn("mt-3 text-[20px] font-bold", featured ? "text-white" : "text-[#18181a]")}>{p.name}</h3>
      <p className={cn("mt-2 min-h-[84px] text-[14px] leading-[1.5]", featured ? "text-white/75" : BODY)}>{p.summary}</p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="font-display text-[34px] leading-[48px] font-bold tracking-[-0.02em] whitespace-nowrap tabular-nums">{formatSocialPrice(p.price)}</span>
        <span className={cn("text-[14px] font-semibold whitespace-nowrap", featured ? "text-white/80" : BODY)}>/mo</span>
      </p>
      <a
        href={socialOrderUrl(p)}
        className={cn(
          "mt-6 flex h-12 items-center justify-center rounded-[10px] text-[16px] font-bold transition-colors",
          featured || highlight ? "bg-primary text-white hover:bg-primary-hover" : "text-primary ring-1 ring-primary/40 hover:bg-primary/5",
        )}
      >
        Choose plan
      </a>
      <p className={cn("mt-4 text-[12.5px] leading-[1.5]", featured ? "text-white/70" : "text-[#6d7081]")}>
        {p.platforms} {p.platforms === 1 ? "platform" : "platforms"}, {p.posts} custom posts a month.{" "}
        <a href={billing.sales} className={cn("underline", featured ? "text-white" : "text-primary")}>
          Ask first
        </a>
      </p>
      <div className={cn("my-6 h-px", featured ? "bg-white/15" : "bg-black/[0.08]")} />
      <div className="flex flex-col gap-6">
        {groupFeatures(p.features).map((g) => (
          <div key={g.title}>
            <p className="text-[15px] font-bold">{g.title}</p>
            <ul className="mt-3 flex flex-col gap-3">
              {g.items.map((text) => (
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
    <section id="plans" aria-labelledby="social-plans-heading" className="scroll-mt-40 bg-[#eef1f8] pb-24 lg:pb-32">
      <Wrap>
        <h2 id="social-plans-heading" className={cn(H2, "mx-auto max-w-[760px] pt-10 text-center")}>
          Social media management plans and pricing
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[16px] text-[#36344d]">
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /></svg>
            Billed monthly, no long contract
          </li>
          <li className="flex items-center gap-2">
            <CalendarIcon />
            Next month planned ahead
          </li>
          <li className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 13a8 8 0 0 1 16 0" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /></svg>
            Real people, no bots
          </li>
        </ul>
        <div className="mx-auto mt-12 grid gap-4 rounded-[32px] bg-white p-3 shadow-[0_2px_24px_rgb(24_24_26/0.06)] md:grid-cols-2 xl:grid-cols-4">
          {socialPlans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-6 text-center text-[13px] text-[#36344d]">
          Monthly prices in USD, plus tax. Ad spend is paid to the platform directly.{" "}
          <Link href="/refund-policy" className="underline">
            Refund policy
          </Link>
          .
        </p>
      </Wrap>
    </section>
  );
}

/* ── 4. Platforms (icon arc) ───────────────────────────────────────────── */

// Only networks a plan covers, plus Meta and Google for Pro's ads setup.
const ARC: { slug?: BrandSlug; size: number; lift: number }[] = [
  { slug: "x", size: 100, lift: 36 },
  { slug: "linkedin", size: 120, lift: 76 },
  { slug: "instagram", size: 144, lift: 120 },
  { size: 176, lift: 150 },
  { slug: "facebook", size: 144, lift: 120 },
  { slug: "tiktok", size: 120, lift: 76 },
  { slug: "meta", size: 100, lift: 36 },
];

const COLS = [
  { title: "Planned", body: "A month of posts laid out on a content calendar, with your profiles optimized and hashtags researched." },
  { title: "Designed and written", body: "Branded graphics and professional captions on every plan, carousels from Growth, short-form video from Pro." },
  { title: "Posted and answered", body: "Scheduled and published for you, with comments monitored and answered from Growth up." },
  { title: "Measured", body: "A performance report every month, with strategy calls from Growth and ROI reporting on Enterprise." },
];

export function Channels() {
  return (
    <section id="covered" aria-labelledby="social-covered-heading" className="scroll-mt-40 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#eef1f8_100%)] pt-20 pb-24 lg:pb-32">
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
        <h2 id="social-covered-heading" className={cn(H2, "mt-8 text-center")}>
          Every platform your customers scroll, handled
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
    tab: "Plan",
    cards: [
      { title: "A month planned ahead", body: "Your posts on a content calendar, 8 a month on Starter up to 25+ on Enterprise.", chips: ["Content calendar", "Post ideas", "Ahead of the month"] },
      { title: "Profiles set up to convert", body: "Bio, links, highlights and contact buttons, so visitors know what to do next.", chips: ["Bio", "Links", "Contact buttons"] },
      { title: "Hashtags people follow", body: "Hashtag research on every plan; Enterprise adds trend optimization.", chips: ["#localcoffee", "#weekendbrunch", "Trends"] },
    ],
  },
  {
    tab: "Create",
    cards: [
      { title: "Branded graphics", body: "Designed posts on every plan, custom carousels from Growth, advanced graphics from Pro.", chips: ["Graphics", "Carousels", "Brand colors"] },
      { title: "Captions in your voice", body: "Professional caption writing on every plan, written like your business talks.", chips: ["Captions", "Calls to action", "Your voice"] },
      { title: "Short-form video", body: "Video content creation on Pro, plus Reels on Enterprise.", logos: ["instagram", "tiktok", "youtube"] },
    ],
  },
  {
    tab: "Engage",
    cards: [
      { title: "Comments answered", body: "Community engagement and comment monitoring from Growth up.", chips: ["Comments", "Questions", "Replies"] },
      { title: "Daily community management", body: "On Enterprise, engagement every day, plus influencer outreach and collaboration strategy.", chips: ["Daily", "Influencers", "Collaborations"] },
      { title: "Accounts watched", body: "Account monitoring on every plan, so nothing odd happens unnoticed.", logos: ["facebook", "instagram", "linkedin"] },
    ],
  },
  {
    tab: "Report",
    cards: [
      { title: "A monthly report", body: "Reach, followers and clicks on every plan, more detail from Growth.", chips: ["Reach", "Followers", "Clicks"] },
      { title: "Strategy calls", body: "Monthly on Growth, bi-weekly updates on Pro, weekly calls on Enterprise.", chips: ["Monthly", "Bi-weekly", "Weekly"] },
      { title: "Paid ads, set up right", body: "On Pro, paid ads set up on Meta or Google (setup only), with competitor analysis.", logos: ["meta", "google"] },
    ],
  },
];

export function Included() {
  return (
    <section id="included" aria-labelledby="social-included-heading" className="scroll-mt-40 bg-white py-24 lg:py-32">
      <Wrap>
        <h2 id="social-included-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          How your social media runs, month to month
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

/* ── 6. Dark band: what we handle (real stock photos) ──────────────────── */

export function Handles() {
  return (
    <section id="handles" aria-labelledby="social-handles-heading" className="scroll-mt-40 overflow-hidden bg-[#0b0b12] py-24 text-white lg:py-32">
      <Wrap>
        <h2 id="social-handles-heading" className={cn(H2, "mx-auto max-w-[720px] text-center text-white!")}>
          What your social media plan handles every month
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-center text-[18px] text-white/70">
          Most small businesses know they should post more and never have the time. We take the whole job.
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
    tab: "SEO",
    title: "Be found when they search, not only when they scroll",
    body: "Social reaches people who follow you. Search reaches people looking for you right now. Our SEO plans cover keyword research, local SEO, content and links every month.",
    link: { label: "See SEO plans", href: "/seo" },
    mock: "seo",
  },
  {
    tab: "Website",
    title: "Somewhere worth sending them",
    body: "Every post links somewhere. A website designed to turn that click into a call, a booking or an order makes every post work harder.",
    link: { label: "See website design", href: "/website-design" },
    mock: "site",
  },
  {
    tab: "Marketing",
    title: "Social as part of the whole plan",
    body: "Search, social and your website working together, measured in one place, from the same team.",
    link: { label: "See marketing", href: "/marketing" },
    mock: "mkt",
  },
] as const;

function MoreMock({ kind }: { kind: (typeof MORE)[number]["mock"] }) {
  if (kind === "site") {
    return (
      <div aria-hidden="true" className="w-full max-w-[380px] overflow-hidden rounded-2xl bg-white text-left text-[#18181a] shadow-xl">
        <div className="relative h-[150px]">
          <Image src="/mock/social-post4.jpg" alt="" fill sizes="380px" className="object-cover" />
        </div>
        <div className="flex items-center justify-between p-5">
          <div>
            <p className="text-[18px] font-semibold">Ember &amp; Oak Coffee</p>
            <p className="text-[13px] text-[#5b6472]">Open today 7 AM – 3 PM</p>
          </div>
          <span className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-white">Order</span>
        </div>
      </div>
    );
  }
  if (kind === "mkt") {
    return (
      <div aria-hidden="true" className="grid w-full max-w-[380px] grid-cols-2 gap-3">
        {[
          ["Search", "google"],
          ["Instagram", "instagram"],
          ["Facebook", "facebook"],
          ["Website", "googleanalytics"],
        ].map(([k, slug]) => (
          <div key={k} className="rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
            <BrandIcon slug={slug as BrandSlug} className="size-6" />
            <p className="mt-3 text-[16px] font-bold tracking-[-0.02em]">{k}</p>
          </div>
        ))}
        <p className="col-span-2 text-center text-[11px] text-white/60">One plan, one report</p>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="w-full max-w-[380px] rounded-2xl bg-white p-4 text-left text-[#18181a] shadow-xl">
      <div className="flex items-center gap-2 rounded-full bg-[#f2f3f6] px-4 py-2 text-[13px] text-[#36344d]">
        <BrandIcon slug="google" className="size-4" /> coffee shop near me
      </div>
      <div className="mt-4">
        <p className="text-[11px] text-[#5b6472]">emberandoak.coffee</p>
        <p className="text-[15px] font-medium text-[#1a0dab]">Ember &amp; Oak Coffee | Open 7 to 3</p>
        <p className="text-[12px] text-[#5b6472]">Espresso, oat lattes and weekend brunch. Order ahead online.</p>
      </div>
    </div>
  );
}

export function More() {
  return (
    <section id="more" aria-labelledby="social-more-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="social-more-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          Social works best with the rest of your marketing
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          SEO, your website and marketing from the same team that runs your social.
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
    <section aria-labelledby="social-team-heading" className="bg-white pb-24 lg:pb-32">
      <Wrap className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden="true" className="relative aspect-[5/5.2] overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#2b3d5c,#0b0b12)]">
          <Image src="/mock/social-food.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 92vw" className="object-cover opacity-60" />
          <div className="absolute top-8 right-8 left-8 flex items-center gap-3 rounded-full bg-white px-3 py-2.5 shadow-xl">
            <span className="grid size-9 place-items-center rounded-full bg-[#16a34a] text-white">
              <Check className="size-4" />
            </span>
            <span className="text-[17px] text-[#18181a]">Post published</span>
          </div>
          <div className="absolute right-10 bottom-0 left-10 overflow-hidden rounded-t-[24px] bg-white shadow-2xl">
            <div className="relative h-[200px]">
              <Image src="/mock/social-hero.jpg" alt="" fill sizes="460px" className="object-cover object-[50%_35%]" />
            </div>
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-[20px] font-semibold text-[#18181a]">Your feed</p>
                <p className="text-[14px] text-[#5b6472]">Next post scheduled · Fri</p>
              </div>
              <span className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-white">Report</span>
            </div>
          </div>
        </div>
        <div>
          <h2 id="social-team-heading" className={H2}>
            Social media that sounds like you, posted on schedule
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
    <section id="how" aria-labelledby="social-steps-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="social-steps-heading" className={cn(H2, "text-center")}>
          From a quiet feed to a planned month, in four steps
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
    <section id="faq" aria-labelledby="social-faq-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <h2 id="social-faq-heading" className={cn(H2, "text-center")}>
          Social media management FAQs
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          What business owners ask us before they hand over their social media.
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
    <section aria-labelledby="social-cta-heading" className="relative overflow-hidden bg-[linear-gradient(115deg,#0b0b12_0%,#141a28_45%,#4d6787_100%)] py-24 text-white lg:py-32">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
        <Image src="/mock/social-cta.jpg" alt="" fill sizes="55vw" className="object-cover object-[55%_35%]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10141f_0%,rgb(16_20_31/0.55)_35%,rgb(16_20_31/0.05)_100%)]" />
      </div>
      <Wrap className="relative">
        <h2
          id="social-cta-heading"
          className="max-w-[580px] font-display text-[48px] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[72px] sm:leading-[80px]"
        >
          Ready for a feed that runs itself?
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#plans" className="inline-flex h-12 items-center justify-center rounded-[10px] bg-white px-8 text-[16px] font-bold text-[#18181a] transition-colors hover:bg-[#eef1ff]">
            See social plans
          </a>
          <OpenChat className="inline-flex h-12 items-center justify-center rounded-[10px] px-6 text-[16px] font-bold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10">
            Chat with us
          </OpenChat>
        </div>
      </Wrap>
    </section>
  );
}
