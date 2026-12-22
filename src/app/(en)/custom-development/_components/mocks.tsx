import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Realistic product mockups for /custom-development (2026-12-22, second pass).
 *
 * Edgar: "I need to have real mockups, not empty." The first pass drew these
 * bands as abstract SVG (grey bars, monogram circles). These are coded UIs
 * filled with believable content and real stock photos from /public/mock
 * (see CREDITS.md there), the same approach as /website-development's mocks.
 *
 * The store, its products and its customers are FICTIONAL examples
 * (Fern & Fold), shown as what a project looks like — never presented as a
 * real client. No third-party logos are drawn.
 */

/* ── Shared chrome ──────────────────────────────────────────────────────── */

/** Dark stage behind a mock: faint grid + brand glow, matching the page. */
function Stage({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate h-full overflow-hidden [background-image:linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)] [background-size:32px_32px]",
        className,
      )}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_30%_100%,rgb(0_0_255/0.35),transparent_70%)]" />
      {children}
    </div>
  );
}

function Browser({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-12px_rgb(0_0_0/0.6)] ring-1 ring-black/10", className)}>
      <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#f1f3f4] px-3 py-2">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white px-2.5 py-1 text-[10px] text-[#5f6368]">🔒 {url}</span>
      </div>
      {children}
    </div>
  );
}

function Photo({ src, className, sizes = "160px", position = "center" }: { src: string; className?: string; sizes?: string; position?: string }) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <Image src={`/mock/${src}.jpg`} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
    </span>
  );
}

function Avatar({ letter, color }: { letter: string; color: string }) {
  return (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white" style={{ background: color }}>
      {letter}
    </span>
  );
}

/* ── 1. Custom WordPress plugin: the checkout field it adds ─────────────── */

export function PluginMock() {
  const days = ["Mon 5", "Tue 6", "Wed 7", "Thu 8", "Fri 9", "Sat 10"];
  return (
    <Stage className="px-5 pt-6 pb-4 sm:px-8 sm:pt-8">
      <Browser url="fernandfold.shop/checkout">
        <div className="bg-[#faf7f2] text-[#2d2a26]">
          <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-2.5">
            <span className="text-[12px] font-bold tracking-[0.2em] uppercase">Fern &amp; Fold</span>
            <span className="text-[10px] text-[#7a7268]">Cart (2) · Checkout</span>
          </div>

          <div className="px-4 py-4">
            <p className="text-[15px] font-semibold">Checkout</p>

            {/* Order summary with real product photos */}
            <div className="mt-3 space-y-2 rounded-lg bg-white p-3 ring-1 ring-black/[0.06]">
              {[
                ["serum", "Botanical face oil", "30 ml", "$38.00"],
                ["bottle", "Rose body wash", "250 ml", "$24.00"],
              ].map(([img, name, size, price]) => (
                <div key={name} className="flex items-center gap-3">
                  <Photo src={img} className="size-11 rounded-md" sizes="44px" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-semibold">{name}</p>
                    <p className="text-[10px] text-[#7a7268]">{size} · Qty 1</p>
                  </div>
                  <span className="text-[11.5px] font-semibold">{price}</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-black/[0.06] pt-2 text-[11px]">
                <span className="text-[#7a7268]">Total</span>
                <span className="font-semibold">$62.00</span>
              </div>
            </div>

            {/* The field the plugin adds */}
            <div className="relative mt-4 rounded-lg bg-white p-3 ring-2 ring-[#0000ff]">
              <span className="absolute -top-2.5 right-3 rounded-full bg-[#0000ff] px-2 py-0.5 text-[9px] font-semibold text-white">
                Added by your plugin
              </span>
              <p className="text-[10px] font-semibold tracking-[0.08em] text-[#7a7268] uppercase">Delivery date *</p>
              <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[10.5px]">
                {days.map((d, i) => (
                  <span
                    key={d}
                    className={cn(
                      "rounded-md py-1.5",
                      i === 4 ? "bg-[#2d2a26] font-semibold text-white" : i < 2 ? "text-[#c4bcb1] line-through" : "bg-[#faf7f2] ring-1 ring-black/[0.08]",
                    )}
                  >
                    {d}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[9.5px] text-[#7a7268]">Next-day slots close at 2 pm · Sundays unavailable</p>
            </div>

            <span className="mt-4 block rounded-md bg-[#2d2a26] py-2 text-center text-[11.5px] font-semibold text-white">
              Place order · $62.00
            </span>
          </div>
        </div>
      </Browser>

      {/* wp-admin plugin row */}
      <div className="relative z-10 mx-auto -mt-6 w-[92%] rounded-xl bg-white p-3.5 shadow-[0_20px_40px_-10px_rgb(0_0_0/0.6)] ring-1 ring-black/10">
        <p className="text-[10px] font-semibold tracking-[0.08em] text-[#80868b] uppercase">Plugins · installed</p>
        <div className="mt-2 flex items-center gap-3 rounded-lg bg-[#f0f4ff] px-3 py-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#0000ff] text-white">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-[#202124]">Delivery Date Picker</p>
            <p className="truncate text-[10px] text-[#5f6368]">v1.2.0 · Built for Fern &amp; Fold</p>
          </div>
          <span className="rounded-full bg-[#e6f4ea] px-2 py-0.5 text-[10px] font-semibold text-[#137333]">Active</span>
        </div>
        <p className="mt-2 text-[10px] text-[#5f6368]">
          <span className="font-semibold text-[#137333]">●</span> 312 orders with a delivery date this month
        </p>
      </div>
    </Stage>
  );
}

/* ── 2. Website changes and fixes: the same page, before and after ──────── */

function PhoneFrame({ children, tone }: { children: React.ReactNode; tone: "bad" | "good" }) {
  return (
    <div
      className={cn(
        "relative h-[230px] w-[124px] shrink-0 overflow-hidden rounded-[22px] border-[5px] bg-white shadow-[0_18px_40px_-10px_rgb(0_0_0/0.7)]",
        tone === "bad" ? "border-[#3a3a3a]" : "border-[#1d1d1f]",
      )}
    >
      <span className="absolute top-1 left-1/2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/80" />
      {children}
    </div>
  );
}

export function SiteFixMock() {
  return (
    <Stage className="flex items-center justify-center gap-5 px-4 py-7">
      <div className="flex flex-col items-center gap-2">
        <PhoneFrame tone="bad">
          <div className="pt-4 text-[#3b2a1a]">
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-[8px] font-bold tracking-[0.15em] uppercase">Hearth Bakery</span>
              <span className="text-[7px] whitespace-nowrap">Breads Cakes Visit Order</span>
            </div>
            <Photo src="site-bakery" className="ml-3 h-[78px] w-[150px] rotate-2" sizes="150px" />
            <p className="mt-1 w-[150px] px-2 text-[11px] leading-tight font-semibold">Fresh sourdough every morn</p>
            <div className="mt-2 ml-14 w-[90px] rounded bg-[#3b2a1a] py-1 text-center text-[7.5px] text-white">Order onli</div>
            <div className="mx-2 mt-2 h-8 rounded border border-dashed border-[#d93025] text-center text-[7px] leading-8 text-[#d93025]">Form failed to load</div>
          </div>
        </PhoneFrame>
        <span className="rounded-full bg-[#fce8e6] px-2 py-0.5 text-[10px] font-semibold text-[#c5221f]">Before</span>
      </div>

      <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-white/60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>

      <div className="flex flex-col items-center gap-2">
        <PhoneFrame tone="good">
          <div className="pt-4 text-[#3b2a1a]">
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-[8px] font-bold tracking-[0.15em] uppercase">Hearth Bakery</span>
              <span className="text-[9px]">☰</span>
            </div>
            <Photo src="site-bakery" className="mx-2 h-[72px] rounded-md" sizes="120px" />
            <p className="mt-1.5 px-2 text-[10px] leading-tight font-semibold">Fresh sourdough every morning</p>
            <p className="px-2 text-[7px] text-[#6d5d4b]">Baked in Coral Gables since 2019</p>
            <div className="mx-2 mt-2 rounded bg-[#3b2a1a] py-1 text-center text-[7.5px] font-semibold text-white">Order online</div>
            <div className="mx-2 mt-1.5 space-y-1 rounded bg-[#fbf8f3] p-1.5">
              <div className="h-2.5 rounded-sm bg-white ring-1 ring-black/10" />
              <div className="h-2.5 rounded-sm bg-white ring-1 ring-black/10" />
            </div>
          </div>
        </PhoneFrame>
        <span className="rounded-full bg-[#e6f4ea] px-2 py-0.5 text-[10px] font-semibold text-[#137333]">After · live</span>
      </div>
    </Stage>
  );
}

/* ── 3. CRM customisation: a pipeline fed by the website ────────────────── */

export function CrmMock() {
  const cols: { name: string; total: string; cards: [string, string, string, string, boolean?][] }[] = [
    {
      name: "New lead",
      total: "$3,150",
      cards: [
        ["M", "#7b1fa2", "Maria Lopez", "Wedding cake · $650", true],
        ["J", "#00897b", "James Carter", "Catering · $2,500"],
      ],
    },
    { name: "Quoted", total: "$1,800", cards: [["A", "#e8710a", "Ana Ruiz", "Office order · $1,800"]] },
    { name: "Won", total: "$940", cards: [["D", "#1a73e8", "David Kim", "Birthday · $940"]] },
  ];
  return (
    <Stage className="px-4 py-6">
      <div className="overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-12px_rgb(0_0_0/0.6)] ring-1 ring-black/10">
        <div className="flex items-center justify-between border-b border-black/[0.06] px-3 py-2">
          <span className="text-[11px] font-semibold text-[#202124]">Deals · Sales pipeline</span>
          <span className="rounded-md bg-[#f1f3f4] px-1.5 py-0.5 text-[9px] text-[#5f6368]">This month</span>
        </div>
        <div className="grid grid-cols-3 gap-2 bg-[#f8f9fa] p-2">
          {cols.map((c) => (
            <div key={c.name} className="min-w-0">
              <p className="flex items-baseline justify-between px-0.5 text-[9px] font-semibold text-[#5f6368] uppercase">
                <span className="truncate">{c.name}</span>
                <span className="font-normal normal-case">{c.total}</span>
              </p>
              <div className="mt-1.5 space-y-1.5">
                {c.cards.map(([l, color, name, deal, fresh]) => (
                  <div key={name} className={cn("rounded-lg bg-white p-1.5 ring-1", fresh ? "ring-2 ring-[#0000ff]" : "ring-black/[0.06]")}>
                    <div className="flex items-center gap-1.5">
                      <Avatar letter={l} color={color} />
                      <span className="truncate text-[9.5px] font-semibold text-[#202124]">{name}</span>
                    </div>
                    <p className="mt-1 truncate text-[8.5px] text-[#5f6368]">{deal}</p>
                    {fresh && (
                      <span className="mt-1 inline-block rounded bg-[#e8f0fe] px-1 py-px text-[7.5px] font-semibold text-[#1967d2]">
                        From website · just now
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ── 4. Integrations: one order, synced everywhere ──────────────────────── */

export function IntegrationsMock() {
  const results: [string, string, string][] = [
    ["Customer added to CRM", "Maria Lopez · tagged “repeat buyer”", "#7b1fa2"],
    ["Invoice sent to accounting", "INV-2291 · $76.00 · paid", "#137333"],
    ["Confirmation emailed", "Delivery Fri 9 · tracking link", "#1a73e8"],
  ];
  return (
    <Stage className="flex flex-col items-stretch gap-4 px-5 py-6 md:flex-row md:items-center md:px-8">
      {/* The trigger: a real order */}
      <div className="w-full shrink-0 rounded-xl bg-white p-3 shadow-[0_20px_40px_-10px_rgb(0_0_0/0.6)] ring-1 ring-black/10 md:w-[230px]">
        <p className="flex items-center justify-between text-[10px] font-semibold text-[#5f6368] uppercase">
          New order <span className="font-normal normal-case">09:41</span>
        </p>
        <div className="mt-2 flex items-center gap-2.5">
          <Photo src="bottle" className="size-11 rounded-md" sizes="44px" />
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[#202124]">Order #1048</p>
            <p className="truncate text-[10px] text-[#5f6368]">Maria Lopez · 2 items · $76.00</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center md:flex-col">
        <svg viewBox="0 0 24 24" className="size-5 rotate-90 text-[#34d399] md:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>

      {/* What happens next, automatically */}
      <div className="grid flex-1 gap-2 sm:grid-cols-3">
        {results.map(([title, detail, color], i) => (
          <div key={title} className="rounded-xl bg-white p-3 shadow-[0_20px_40px_-10px_rgb(0_0_0/0.6)] ring-1 ring-black/10">
            <span className="flex size-6 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: color }}>
              ✓
            </span>
            <p className="mt-2 text-[11px] leading-tight font-semibold text-[#202124]">{title}</p>
            <p className="mt-0.5 text-[9.5px] text-[#5f6368]">{detail}</p>
            <p className="mt-1.5 text-[9px] text-[#80868b]">09:41 · +{i + 1}s</p>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* ── 5. Platforms band: a CRM connection inside WordPress admin ─────────── */

export function PlatformMock({ className }: { className?: string }) {
  const map: [string, string][] = [
    ["Billing name", "Contact name"],
    ["Billing email", "Email"],
    ["Order total", "Deal value"],
    ["Delivery date", "Custom field · Delivery"],
  ];
  return (
    <div aria-hidden="true" className={cn("relative min-w-0", className)}>
      <Browser url="fernandfold.shop/wp-admin/admin.php?page=crm-sync">
        <div className="flex text-[#1d2327]">
          <div className="hidden w-[120px] shrink-0 bg-[#1d2327] py-3 text-[10.5px] text-[#c3c4c7] sm:block">
            {["Dashboard", "Orders", "Products", "Customers", "CRM Sync", "Settings"].map((item) => (
              <p key={item} className={cn("px-3 py-1.5", item === "CRM Sync" && "bg-[#0000ff] font-semibold text-white")}>
                {item}
              </p>
            ))}
          </div>
          <div className="min-w-0 flex-1 bg-[#f0f0f1] p-4">
            <p className="text-[15px] font-semibold">CRM Sync</p>
            <div className="mt-3 flex items-center gap-3 rounded-lg bg-white p-3 ring-1 ring-black/[0.06]">
              <span className="size-2.5 rounded-full bg-[#00a32a]" />
              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] font-semibold">Connected to your CRM</p>
                <p className="truncate text-[10px] text-[#646970]">API key ••••••••3f9a · last sync 2 min ago</p>
              </div>
              <span className="rounded-md bg-[#f0f0f1] px-2 py-1 text-[10px] font-semibold">Sync now</span>
            </div>

            <div className="mt-3 rounded-lg bg-white ring-1 ring-black/[0.06]">
              <p className="grid grid-cols-2 border-b border-black/[0.06] px-3 py-2 text-[9.5px] font-semibold tracking-[0.06em] text-[#646970] uppercase">
                <span>Store field</span>
                <span>CRM field</span>
              </p>
              {map.map(([a, b]) => (
                <p key={a} className="grid grid-cols-2 border-b border-black/[0.04] px-3 py-2 text-[11px] last:border-0">
                  <span>{a}</span>
                  <span className="flex items-center gap-1.5 text-[#2c3338]">
                    <span className="text-[#00a32a]">→</span>
                    {b}
                  </span>
                </p>
              ))}
            </div>

            <p className="mt-3 text-[10.5px] text-[#646970]">
              <span className="font-semibold text-[#00a32a]">148 orders</span> synced this week · 0 errors
            </p>
          </div>
        </div>
      </Browser>
    </div>
  );
}

/* ── 6. Related cards: real photos ──────────────────────────────────────── */

const RELATED: Record<string, { src: string; tag: string }> = {
  hours: { src: "webdev-code", tag: "$129 / hour" },
  automations: { src: "webdev-store", tag: "Automations" },
  hosting: { src: "about-servers", tag: "WordPress hosting" },
};

export function RelatedPhoto({ kind, className }: { kind: string; className?: string }) {
  const r = RELATED[kind];
  if (!r) return null;
  return (
    <div aria-hidden="true" className={cn("relative aspect-[16/9]", className)}>
      <Image src={`/mock/${r.src}.jpg`} alt="" fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover" />
      <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#202124] shadow">{r.tag}</span>
    </div>
  );
}
