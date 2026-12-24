import Image from "next/image";
import { Instrument_Serif } from "next/font/google";
import { cn } from "@/lib/utils";

/**
 * Design concepts marquee (2026-12-05 premium pass). Seven homepage
 * concepts in our style for the trades we sell to, each with its own brand,
 * palette, type and layout. They are CONCEPTS drawn in code around real
 * stock photos (public/industries, public/restaurant, public/cleaning
 * CREDITS.md) — the section says so in plain words. Swap in real client work,
 * with permission, when it can be shown.
 *
 * Two rows drift in opposite directions (CSS keyframes, transform only),
 * pause on hover, and stand still under prefers-reduced-motion.
 *
 * Perf (2026-12-24, mobile Lighthouse): this band was ~40% of the page's
 * HTML and much of its layout work. The rows use `content-visibility: auto`
 * with their measured height, so layout, paint and the drift are skipped
 * until the band nears the screen. Keep the three copies per row: one copy
 * of four cards (1,840px on sm+) is narrower than wide desktop screens, so
 * two copies would show a gap at the loop point.
 */

/* Below the fold only, so it is not preloaded: a preload here competed with
   the two site fonts the hero h1 (the LCP element) waits for. */
const serif = Instrument_Serif({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

type Concept = {
  brand: string;
  url: string;
  trade: string;
  img: string;
  layout: "split" | "full" | "center";
  bg: string;
  fg: string;
  accent: string;
  accentFg: string;
  serif?: boolean;
  kicker: string;
  headline: string;
  cta: string;
  nav: string[];
};

const ROW_A: Concept[] = [
  {
    brand: "Ridgeline Roofing",
    url: "ridgelineroofing.com",
    trade: "Roofing",
    img: "/industries/roofing/hero.webp",
    layout: "full",
    bg: "#1c1917",
    fg: "#fff",
    accent: "#c2410c",
    accentFg: "#fff",
    kicker: "Roof repair · Free inspections",
    headline: "Leaks fixed right, the first time.",
    cta: "Get a free quote",
    nav: ["Repair", "Replacement", "Areas"],
  },
  {
    brand: "Lumen Dental",
    url: "lumendental.com",
    trade: "Dental",
    img: "/industries/dental/hero.webp",
    layout: "split",
    bg: "#f2faf8",
    fg: "#0f3b36",
    accent: "#0f766e",
    accentFg: "#fff",
    kicker: "New patients welcome",
    headline: "Gentle dentistry for the whole family.",
    cta: "Book a visit",
    nav: ["Treatments", "Team", "Insurance"],
  },
  {
    brand: "Maison Atelier",
    url: "maisonatelier.salon",
    trade: "Salon",
    img: "/industries/salon/hero.webp",
    layout: "center",
    bg: "#0d0d0d",
    fg: "#f5efe6",
    accent: "#d4b483",
    accentFg: "#0d0d0d",
    serif: true,
    kicker: "Hair · Colour · Care",
    headline: "Your best hair, by appointment.",
    cta: "Reserve a chair",
    nav: ["Services", "Stylists", "Gallery"],
  },
  {
    brand: "Brasa Kitchen",
    url: "brasakitchen.com",
    trade: "Restaurant",
    img: "/restaurant/hero-chef.jpg",
    layout: "full",
    bg: "#140c08",
    fg: "#fff7ed",
    accent: "#ea580c",
    accentFg: "#fff",
    serif: true,
    kicker: "Wood-fired · Open late",
    headline: "Fire, smoke and a table for you.",
    cta: "Order online",
    nav: ["Menu", "Reserve", "Visit"],
  },
];

const ROW_B: Concept[] = [
  {
    brand: "Harbor & Pike",
    url: "harborpikelaw.com",
    trade: "Law firm",
    img: "/industries/lawyer/hero.webp",
    layout: "split",
    bg: "#0b1a2e",
    fg: "#f4efe4",
    accent: "#c8a96a",
    accentFg: "#0b1a2e",
    serif: true,
    kicker: "Injury & family law",
    headline: "Straight answers when it matters.",
    cta: "Free consultation",
    nav: ["Practice", "Results", "Contact"],
  },
  {
    brand: "Verde Grounds",
    url: "verdegrounds.co",
    trade: "Landscaping",
    img: "/industries/landscaping/hero.webp",
    layout: "center",
    bg: "#f3f6ee",
    fg: "#1f3a1a",
    accent: "#3f6212",
    accentFg: "#fff",
    kicker: "Design · Build · Maintain",
    headline: "Gardens people slow down for.",
    cta: "Plan my yard",
    nav: ["Services", "Projects", "Areas"],
  },
  {
    brand: "Clearpoint Clean",
    url: "clearpointclean.com",
    trade: "Cleaning",
    img: "/cleaning/kitchen-bright.jpg",
    layout: "split",
    bg: "#ffffff",
    fg: "#0c2340",
    accent: "#2563eb",
    accentFg: "#fff",
    kicker: "Homes · Offices · Move-outs",
    headline: "Come home to spotless.",
    cta: "Get an instant quote",
    nav: ["Services", "Pricing", "Reviews"],
  },
  {
    brand: "Volt & Co.",
    url: "voltandco.com",
    trade: "Electrician",
    img: "/industries/electrician/hero.webp",
    layout: "full",
    bg: "#0a0a0a",
    fg: "#fff",
    accent: "#facc15",
    accentFg: "#0a0a0a",
    kicker: "Licensed electricians · 24/7",
    headline: "Power back on, done safely.",
    cta: "Call an electrician",
    nav: ["Services", "Emergency", "About"],
  },
];

function Headline({ c, className }: { c: Concept; className?: string }) {
  return (
    <p
      className={cn(
        "leading-[1.02]",
        c.serif ? `${serif.className} tracking-[-0.01em]` : "font-display font-semibold tracking-[-0.035em]",
        className,
      )}
    >
      {c.headline}
    </p>
  );
}

function Nav({ c, light }: { c: Concept; light?: boolean }) {
  return (
    <div className="flex items-center justify-between text-[9px]" style={{ color: light ? "#fff" : c.fg }}>
      <span className={cn("font-bold tracking-tight", c.serif && `${serif.className} text-[12px] font-normal`)}>{c.brand}</span>
      <span className="flex items-center gap-3 opacity-75">
        {c.nav.map((n) => (
          <span key={n}>{n}</span>
        ))}
        <span className="rounded-full px-2.5 py-1 font-semibold opacity-100" style={{ background: c.accent, color: c.accentFg }}>
          {c.cta.split(" ")[0]}
        </span>
      </span>
    </div>
  );
}

function Screen({ c }: { c: Concept }) {
  if (c.layout === "full") {
    return (
      <div className="relative h-full">
        <Image src={c.img} alt="" fill sizes="440px" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0/0.85),rgb(0_0_0/0.35)_60%,transparent)]" />
        <div className="relative flex h-full flex-col p-4">
          <Nav c={c} light />
          <div className="mt-auto max-w-[70%] text-white">
            <p className="text-[8px] font-semibold tracking-[0.16em] uppercase" style={{ color: c.accent }}>{c.kicker}</p>
            <Headline c={c} className="mt-1.5 text-[23px]" />
            <span className="mt-3 inline-block rounded-md px-3 py-1.5 text-[9.5px] font-semibold" style={{ background: c.accent, color: c.accentFg }}>
              {c.cta}
            </span>
          </div>
        </div>
      </div>
    );
  }
  if (c.layout === "split") {
    return (
      <div className="flex h-full flex-col p-4" style={{ background: c.bg, color: c.fg }}>
        <Nav c={c} />
        <div className="mt-3 grid flex-1 grid-cols-[1fr_1.05fr] items-center gap-4">
          <div>
            <p className="text-[8px] font-semibold tracking-[0.16em] uppercase" style={{ color: c.accent }}>{c.kicker}</p>
            <Headline c={c} className="mt-1.5 text-[21px]" />
            <span className="mt-3 inline-block rounded-full px-3 py-1.5 text-[9.5px] font-semibold" style={{ background: c.accent, color: c.accentFg }}>
              {c.cta}
            </span>
          </div>
          <div className="relative h-full min-h-[120px] overflow-hidden rounded-xl">
            <Image src={c.img} alt="" fill sizes="220px" className="object-cover" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="relative flex h-full flex-col p-4" style={{ background: c.bg, color: c.fg }}>
      <Nav c={c} />
      <div className="mt-2 text-center">
        <p className="text-[8px] font-semibold tracking-[0.16em] uppercase" style={{ color: c.accent }}>{c.kicker}</p>
        <Headline c={c} className="mx-auto mt-1 max-w-[80%] text-[21px]" />
      </div>
      <div className="relative mt-3 flex-1 overflow-hidden rounded-xl">
        <Image src={c.img} alt="" fill sizes="440px" className="object-cover" />
        <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 rounded-full px-3 py-1.5 text-[9.5px] font-semibold whitespace-nowrap" style={{ background: c.accent, color: c.accentFg }}>
          {c.cta}
        </span>
      </div>
    </div>
  );
}

function Card({ c }: { c: Concept }) {
  return (
    <li className="w-[340px] shrink-0 sm:w-[440px]">
      <div className="rounded-[26px] bg-white/[0.05] p-1.5 ring-1 ring-white/[0.09]">
        <div className="overflow-hidden rounded-[20px] bg-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.2)]">
          <div className="flex items-center gap-2 border-b border-black/[0.05] bg-[#f6f7f9] px-3.5 py-2">
            <span className="flex gap-1">
              <span className="size-2 rounded-full bg-[#ff5f57]" />
              <span className="size-2 rounded-full bg-[#febc2e]" />
              <span className="size-2 rounded-full bg-[#28c840]" />
            </span>
            <span className="mx-auto truncate rounded bg-white px-2.5 py-0.5 text-[9.5px] text-[#5f6368] ring-1 ring-black/[0.05]">{c.url}</span>
          </div>
          <div className="aspect-[16/10]">
            <Screen c={c} />
          </div>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-between px-2 text-[12.5px] text-white/50">
        <span className="font-semibold text-white/80">{c.brand}</span>
        <span>{c.trade} · concept</span>
      </p>
    </li>
  );
}

function Row({ items, reverse }: { items: Concept[]; reverse?: boolean }) {
  const loop = [...items, ...items, ...items];
  return (
    <div className="group/row flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className={cn(
          "flex w-max gap-5 pr-5 group-hover/row:[animation-play-state:paused] motion-reduce:animate-none",
          reverse ? "animate-[wd-marquee-r_70s_linear_infinite]" : "animate-[wd-marquee_70s_linear_infinite]",
        )}
      >
        {loop.map((c, i) => (
          <Card key={`${c.brand}-${i}`} c={c} />
        ))}
      </ul>
    </div>
  );
}

export function Showcase() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-6 [content-visibility:auto] [contain-intrinsic-block-size:auto_582px] sm:[contain-intrinsic-block-size:auto_707px]"
    >
      <style>{`@keyframes wd-marquee{from{transform:translateX(0)}to{transform:translateX(-33.3333%)}}@keyframes wd-marquee-r{from{transform:translateX(-33.3333%)}to{transform:translateX(0)}}`}</style>
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </div>
  );
}
