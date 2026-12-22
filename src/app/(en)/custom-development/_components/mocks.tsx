import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Premium product mockups for /custom-development (2026-12-22, third pass).
 *
 * Edgar, after seeing pass two in his own Chrome: "I need premium mockups, not
 * empty or basic." So every mock here is a layered composite — a large, light
 * product screen with real stock photos (/public/mock, see CREDITS.md), one or
 * two floating cards over it with real depth, on a blue gradient stage —
 * instead of a small UI sitting in a big dark box.
 *
 * The store (Fern & Fold), the bakery (Hearth) and every customer are
 * FICTIONAL examples of what a project looks like, never presented as real
 * clients. No third-party logos are drawn. Prices shown inside a quote use
 * the real $129/h rate.
 */

/* ── Shared chrome ──────────────────────────────────────────────────────── */

const SHADOW = "shadow-[0_30px_70px_-15px_rgb(0_0_30/0.75),0_8px_20px_-8px_rgb(0_0_30/0.5)]";
const FLOAT = "shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5";

/** Blue gradient stage with soft light and a faint grid. */
export function Stage({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className={cn("relative isolate h-full overflow-hidden", className)}>
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(120%_100%_at_70%_0%,#2448ff_0%,#0d1f8f_38%,#071030_78%)]" />
      <div className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(80%_70%_at_50%_30%,black,transparent)]" />
      <div className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-[#5b8cff]/30 blur-3xl" />
      {children}
    </div>
  );
}

export function Browser({
  url,
  children,
  className,
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white ring-1 ring-black/10", SHADOW, className)}>
      <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#f3f4f6] px-3 py-2">
        <span className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[10.5px] text-[#5f6368] ring-1 ring-black/[0.05]">
          <svg viewBox="0 0 24 24" className="size-3 shrink-0 text-[#188038]" fill="currentColor" aria-hidden="true">
            <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z" />
          </svg>
          <span className="truncate">{url}</span>
        </span>
      </div>
      {children}
    </div>
  );
}

export function Photo({
  src,
  className,
  sizes = "200px",
  position = "center",
  eager = false,
}: {
  src: string;
  className?: string;
  sizes?: string;
  position?: string;
  eager?: boolean;
}) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <Image
        src={`/mock/${src}.jpg`}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: position }}
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
      />
    </span>
  );
}

export function Avatar({ letter, color, size = "size-7" }: { letter: string; color: string; size?: string }) {
  return (
    <span
      className={cn("flex shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white ring-2 ring-white", size)}
      style={{ background: color }}
    >
      {letter}
    </span>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-3", className)} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 10.5 3 3 7-7" />
    </svg>
  );
}

function CalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </svg>
  );
}

/* ── 1. Custom WordPress plugin ─────────────────────────────────────────── */

export function PluginMock() {
  const days = [
    ["Wed", "7"],
    ["Thu", "8"],
    ["Fri", "9"],
    ["Sat", "10"],
  ];
  return (
    <Stage className="flex flex-col justify-center px-5 py-8 sm:px-8">
      {/* Product page */}
      <Browser url="fernandfold.shop/product/botanical-face-oil">
        <div className="bg-[#faf7f2] text-[#2d2a26]">
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="text-[12px] font-bold tracking-[0.22em] uppercase">Fern &amp; Fold</span>
            <span className="flex items-center gap-3 text-[10.5px] text-[#7a7268]">
              <span>Shop</span>
              <span>Journal</span>
              <span className="rounded-full bg-[#2d2a26] px-2 py-0.5 text-white">Cart 2</span>
            </span>
          </div>
          <Photo src="serum" className="mx-4 h-[210px] rounded-xl" sizes="460px" position="center 40%" />
          <div className="px-4 pt-3.5 pb-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-[#9a8f80] uppercase">Skin care</p>
                <p className="text-[17px] leading-tight font-semibold">Botanical Face Oil</p>
              </div>
              <p className="text-[17px] font-semibold">$38</p>
            </div>

            <div className="relative mt-3.5 rounded-xl bg-white p-3 ring-2 ring-[#0000ff] shadow-[0_10px_30px_-10px_rgb(0_0_255/0.45)]">
              <span className="absolute -top-2.5 left-3 rounded-full bg-[#0000ff] px-2 py-0.5 text-[9.5px] font-semibold text-white">
                Your custom plugin
              </span>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold">
                <CalIcon className="size-3.5 text-[#0000ff]" /> Choose a delivery day
              </p>
              <div className="mt-2 grid grid-cols-4 gap-1.5 text-center">
                {days.map(([d, n], i) => (
                  <span
                    key={n}
                    className={cn(
                      "rounded-lg py-1.5 leading-tight",
                      i === 2 ? "bg-[#2d2a26] text-white" : "bg-[#faf7f2] ring-1 ring-black/[0.07]",
                    )}
                  >
                    <span className="block text-[9px] opacity-70">{d}</span>
                    <span className="block text-[13px] font-semibold">{n}</span>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[9.5px] text-[#7a7268]">Order by 2 pm for next-day · free over $50</p>
            </div>

            <span className="mt-3.5 block rounded-lg bg-[#2d2a26] py-2.5 text-center text-[12px] font-semibold text-white">
              Add to cart · arrives Fri 9
            </span>
          </div>
        </div>
      </Browser>

      {/* Floating: plugin active in wp-admin */}
      <div className={cn("relative z-10 -mt-4 ml-auto w-[90%] rounded-2xl bg-white p-3.5 sm:mr-[-12px] sm:w-[300px]", FLOAT)}>
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b5bff] to-[#0000ff] text-white shadow-md">
            <CalIcon className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-semibold text-[#111827]">Delivery Date Picker</p>
            <p className="truncate text-[10.5px] text-[#6b7280]">v1.2.0 · built for Fern &amp; Fold</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[10px] font-semibold text-[#15803d]">
            <Check /> Active
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-black/[0.06] pt-3 text-center">
          {[
            ["312", "orders dated"],
            ["0", "errors"],
            ["1.2.0", "latest"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="text-[14px] font-semibold text-[#111827]">{v}</p>
              <p className="text-[9.5px] text-[#6b7280]">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ── 2. Website changes and fixes ───────────────────────────────────────── */

function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[28px] border-[6px] border-[#111] bg-white", SHADOW, className)}>
      <span className="absolute top-1.5 left-1/2 z-10 h-[14px] w-14 -translate-x-1/2 rounded-full bg-[#111]" />
      {children}
    </div>
  );
}

export function SiteFixMock() {
  return (
    <Stage className="flex min-h-[330px] items-center px-4 pt-7 pb-6">
      <div className="relative mx-auto flex max-w-[330px] items-end justify-center">
        {/* Before — behind, tilted, broken */}
        <Phone className="absolute top-3 left-0 h-[270px] w-[140px] -rotate-6 opacity-95">
          <div className="pt-6 text-[#3b2a1a]">
            <div className="flex items-center justify-between px-2.5">
              <span className="text-[8px] font-bold tracking-[0.14em] uppercase">Hearth</span>
              <span className="text-[7px] whitespace-nowrap text-[#6d5d4b]">Breads Cakes Visit Order Contact</span>
            </div>
            <Photo src="site-bakery" className="mt-2 ml-4 h-[90px] w-[170px]" sizes="170px" />
            <p className="mt-1.5 w-[170px] px-2.5 text-[12px] leading-tight font-semibold">Fresh sourdough every mo</p>
            <div className="mx-2.5 mt-3 rounded-md border-2 border-dashed border-[#ef4444] bg-[#fef2f2] py-3 text-center text-[8px] font-semibold text-[#dc2626]">
              ⚠ Form failed to load
            </div>
          </div>
          <span className="absolute right-2 bottom-2 rounded-full bg-[#ef4444] px-2 py-0.5 text-[9px] font-bold text-white">Before</span>
        </Phone>

        {/* After — front, polished */}
        <Phone className="relative z-10 ml-[120px] h-[290px] w-[150px] rotate-3">
          <div className="text-[#3b2a1a]">
            <Photo src="site-bakery" className="h-[120px]" sizes="150px" />
            <div className="px-2.5 pt-2">
              <p className="text-[8px] font-bold tracking-[0.16em] text-[#9a7b5b] uppercase">Hearth Bakery</p>
              <p className="text-[12.5px] leading-tight font-semibold">Fresh sourdough, every morning</p>
              <p className="mt-0.5 text-[8px] text-[#6d5d4b]">Coral Gables · open 7am–3pm</p>
              <span className="mt-2 block rounded-md bg-[#3b2a1a] py-1.5 text-center text-[9px] font-semibold text-white">Order online</span>
              <div className="mt-2 space-y-1">
                <div className="rounded border border-black/10 px-1.5 py-1 text-[7.5px] text-[#9ca3af]">Your name</div>
                <div className="rounded border border-black/10 px-1.5 py-1 text-[7.5px] text-[#9ca3af]">Phone</div>
              </div>
            </div>
          </div>
        </Phone>

        {/* Floating result */}
        <div className={cn("absolute -right-1 bottom-2 z-20 rounded-xl bg-white px-3 py-2", FLOAT)}>
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#15803d]">
            <span className="flex size-4 items-center justify-center rounded-full bg-[#22c55e] text-white">
              <Check className="size-2.5" />
            </span>
            Fixed &amp; live
          </p>
          <p className="text-[9.5px] text-[#6b7280]">Mobile score 41 → 96</p>
        </div>
      </div>
    </Stage>
  );
}

/* ── 3. CRM customisation ───────────────────────────────────────────────── */

export function CrmMock() {
  const cols: { name: string; dot: string; cards: [string, string, string, string][] }[] = [
    { name: "New", dot: "#3b82f6", cards: [["J", "#0d9488", "James Carter", "$2,500"]] },
    { name: "Quoted", dot: "#f59e0b", cards: [["A", "#ea580c", "Ana Ruiz", "$1,800"]] },
    { name: "Won", dot: "#22c55e", cards: [["D", "#2563eb", "David Kim", "$940"]] },
  ];
  return (
    <Stage className="flex min-h-[330px] flex-col justify-center px-4 py-6">
      {/* Board */}
      <div className={cn("rounded-xl bg-white p-2.5", SHADOW)}>
        <div className="flex items-center justify-between px-1 pb-2">
          <span className="text-[11.5px] font-semibold text-[#111827]">Sales pipeline</span>
          <span className="text-[10px] font-semibold text-[#15803d]">$5,890 open</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#f3f4f6] p-1.5">
          {cols.map((c) => (
            <div key={c.name} className="min-w-0">
              <p className="flex items-center gap-1 px-0.5 pb-1 text-[9px] font-semibold text-[#4b5563] uppercase">
                <span className="size-1.5 rounded-full" style={{ background: c.dot }} />
                {c.name}
              </p>
              {c.cards.map(([l, color, name, v]) => (
                <div key={name} className="rounded-md bg-white p-1.5 shadow-sm">
                  <div className="flex items-center gap-1">
                    <Avatar letter={l} color={color} size="size-5" />
                    <span className="truncate text-[9px] font-semibold text-[#111827]">{name}</span>
                  </div>
                  <p className="mt-1 text-[9px] font-semibold text-[#4b5563]">{v}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Floating: the new website lead, opened */}
      <div className={cn("relative z-10 mx-3 -mt-3 rounded-2xl bg-white p-3", FLOAT)}>
        <div className="flex items-center gap-2.5">
          <Avatar letter="M" color="#7c3aed" size="size-9" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-semibold text-[#111827]">Maria Lopez</p>
            <p className="truncate text-[10px] text-[#6b7280]">Wedding cake · 120 guests</p>
          </div>
          <span className="rounded-full bg-[#dbeafe] px-2 py-0.5 text-[9.5px] font-semibold text-[#1d4ed8]">Just now</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[9px]">
          {[
            ["Source", "Website form"],
            ["Event", "Sat, Mar 14"],
            ["Value", "$650"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-[#f9fafb] px-2 py-1.5 ring-1 ring-black/[0.04]">
              <p className="text-[#6b7280]">{k}</p>
              <p className="truncate font-semibold text-[#111827]">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[9.5px] text-[#15803d]">
          <Check className="size-2.5" /> Follow-up task created for tomorrow 9:00
        </p>
      </div>
    </Stage>
  );
}

/* ── 4. Integrations ────────────────────────────────────────────────────── */

export function IntegrationsMock() {
  const results: { title: string; detail: string; color: string; icon: React.ReactNode }[] = [
    {
      title: "Customer added to CRM",
      detail: "Maria Lopez · repeat buyer",
      color: "#7c3aed",
      icon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" />,
    },
    {
      title: "Invoice in accounting",
      detail: "INV-2291 · $76.00 · paid",
      color: "#16a34a",
      icon: <path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21V3Zm3 5h4m-4 4h4" />,
    },
    {
      title: "Confirmation emailed",
      detail: "Arrives Fri 9 · tracking",
      color: "#2563eb",
      icon: <path d="M4 6h16v12H4V6Zm0 0 8 7 8-7" />,
    },
  ];
  return (
    <Stage className="flex min-h-[300px] items-center px-5 py-7 md:px-8">
      <div className="relative flex w-full flex-col items-stretch gap-4 md:flex-row md:items-center md:gap-0">
        {/* Order */}
        <div className={cn("relative z-10 w-full shrink-0 overflow-hidden rounded-2xl bg-white md:w-[240px]", SHADOW)}>
          <div className="flex items-center gap-3 p-3">
            <Photo src="bottle" className="size-16 shrink-0 rounded-xl" sizes="64px" />
            <div className="min-w-0">
            <p className="flex items-center justify-between text-[10px] font-semibold tracking-[0.06em] text-[#6b7280] uppercase">
              New order <span className="font-normal normal-case">09:41</span>
            </p>
            <p className="mt-0.5 text-[14px] font-semibold text-[#111827]">#1048 · $76.00</p>
            <p className="truncate text-[10.5px] text-[#6b7280]">Maria Lopez · Rose body wash ×2</p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-black/[0.06] px-3 py-2 text-[10px]">
            <span className="flex items-center gap-1 font-semibold text-[#15803d]">
              <span className="size-1.5 rounded-full bg-[#22c55e]" /> Paid · card
            </span>
            <span className="text-[#6b7280]">Ships Fri 9</span>
          </div>
        </div>

        {/* Connector */}
        <div className="relative hidden h-px w-12 shrink-0 bg-gradient-to-r from-white/80 to-[#34d399] md:block">
          <span className="absolute -top-1 right-0 size-2 rounded-full bg-[#34d399] shadow-[0_0_12px_#34d399]" />
        </div>

        {/* Results */}
        <div className="grid flex-1 gap-2.5 sm:grid-cols-3">
          {results.map((r, i) => (
            <div key={r.title} className={cn("rounded-2xl bg-white p-3.5", FLOAT)}>
              <span className="flex size-8 items-center justify-center rounded-xl text-white shadow-md" style={{ background: r.color }}>
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {r.icon}
                </svg>
              </span>
              <p className="mt-2.5 text-[12px] leading-tight font-semibold text-[#111827]">{r.title}</p>
              <p className="mt-0.5 text-[10px] text-[#6b7280]">{r.detail}</p>
              <p className="mt-2 flex items-center gap-1 text-[9.5px] font-semibold text-[#15803d]">
                <Check className="size-2.5" /> synced in {i + 1}s
              </p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ── 5. Platforms band: CRM sync settings inside WordPress admin ────────── */

export function PlatformMock({ className }: { className?: string }) {
  const map: [string, string][] = [
    ["Billing name", "Contact name"],
    ["Billing email", "Email"],
    ["Order total", "Deal value"],
    ["Delivery date", "Custom · Delivery"],
  ];
  return (
    <div aria-hidden="true" className={cn("relative min-w-0 rounded-2xl", className)}>
      <Stage className="rounded-2xl px-5 pt-8 pb-14 sm:px-8">
        <Browser url="fernandfold.shop/wp-admin/admin.php?page=crm-sync">
          <div className="flex text-[#1d2327]">
            <div className="hidden w-[124px] shrink-0 bg-[#1d2327] py-3 text-[10.5px] text-[#c3c4c7] sm:block">
              {["Dashboard", "Orders", "Products", "Customers", "CRM Sync", "Settings"].map((item) => (
                <p key={item} className={cn("px-3 py-1.5", item === "CRM Sync" && "bg-[#0000ff] font-semibold text-white")}>
                  {item}
                </p>
              ))}
            </div>
            <div className="min-w-0 flex-1 bg-[#f0f0f1] p-4">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold">CRM Sync</p>
                <span className="rounded-md bg-[#0000ff] px-2.5 py-1 text-[10px] font-semibold text-white">Save changes</span>
              </div>
              <div className="mt-3 rounded-lg bg-white ring-1 ring-black/[0.06]">
                <p className="grid grid-cols-2 border-b border-black/[0.06] px-3 py-2 text-[9.5px] font-semibold tracking-[0.06em] text-[#646970] uppercase">
                  <span>Store field</span>
                  <span>CRM field</span>
                </p>
                {map.map(([a, b]) => (
                  <p key={a} className="grid grid-cols-2 border-b border-black/[0.04] px-3 py-2 text-[11px] last:border-0">
                    <span>{a}</span>
                    <span className="flex items-center gap-1.5">
                      <span className="text-[#00a32a]">→</span>
                      {b}
                    </span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Browser>

        {/* Floating: connection status */}
        <div className={cn("absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 sm:left-auto sm:w-[290px]", FLOAT)}>
          <span className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#dcfce7] text-[#15803d]">
            <svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 15l6-6M10 6l1-1a4 4 0 0 1 6 6l-1 1M14 18l-1 1a4 4 0 0 1-6-6l1-1" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-[#22c55e] ring-2 ring-white" />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[#111827]">Connected · syncing live</p>
            <p className="truncate text-[10px] text-[#6b7280]">148 orders this week · 0 errors</p>
          </div>
        </div>
      </Stage>
    </div>
  );
}

/* ── 6. Quality band: staging copy + release checklist ──────────────────── */

/**
 * One check FAILED on staging and was fixed before release. That row is the
 * point: the promise is that problems are caught before your live site, not
 * that they never happen. Keep it.
 */
export function ReleaseMock({ className }: { className?: string }) {
  const rows: [string, "ok" | "caught"][] = [
    ["Checkout · desktop", "ok"],
    ["Checkout · mobile", "caught"],
    ["Mobile fix re-tested", "ok"],
    ["Backup of live site", "ok"],
    ["Released to live", "ok"],
  ];
  return (
    <div aria-hidden="true" className={cn("relative min-w-0", className)}>
      <Stage className="rounded-2xl px-5 pt-7 pb-8 sm:px-8">
        <Browser url="staging.fernandfold.shop/checkout" className="sm:mr-16">
          <div className="flex items-center justify-between bg-[#fbbf24] px-3 py-1 text-[10px] font-semibold text-[#422006]">
            <span>STAGING · customers can’t see this</span>
            <span>Build #15</span>
          </div>
          <div className="grid grid-cols-[1fr_1.15fr] gap-3 bg-[#faf7f2] p-3.5 text-[#2d2a26]">
            <Photo src="serum" className="h-[150px] rounded-lg" sizes="200px" />
            <div>
              <p className="text-[13px] font-semibold">Checkout</p>
              <div className="mt-2 space-y-1.5">
                {["Maria Lopez", "maria@example.com"].map((v) => (
                  <div key={v} className="rounded-md bg-white px-2 py-1.5 text-[10px] ring-1 ring-black/[0.08]">
                    {v}
                  </div>
                ))}
                <div className="flex items-center justify-between rounded-md bg-white px-2 py-1.5 text-[10px] ring-2 ring-[#0000ff]">
                  Delivery: Fri 9 <CalIcon className="size-3 text-[#0000ff]" />
                </div>
              </div>
              <span className="mt-2.5 block rounded-md bg-[#2d2a26] py-1.5 text-center text-[10.5px] font-semibold text-white">Place order</span>
            </div>
          </div>
        </Browser>

        <div className={cn("relative z-10 -mt-10 ml-auto w-[88%] rounded-2xl bg-white p-3.5 sm:w-[280px]", FLOAT)}>
          <p className="flex items-center justify-between text-[11.5px] font-semibold text-[#111827]">
            Release checklist
            <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[9.5px] text-[#15803d]">
              <span className="size-1.5 rounded-full bg-[#22c55e]" /> Live
            </span>
          </p>
          <div className="mt-2 space-y-1.5">
            {rows.map(([label, s]) => (
              <p key={label} className="flex items-center gap-2 text-[10.5px] text-[#374151]">
                <span
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-full text-white",
                    s === "caught" ? "bg-[#f59e0b]" : "bg-[#22c55e]",
                  )}
                >
                  {s === "caught" ? <span className="text-[9px] font-bold">!</span> : <Check className="size-2.5" />}
                </span>
                <span className="flex-1">{label}</span>
                {s === "caught" && <span className="text-[9.5px] font-semibold text-[#b45309]">caught on staging</span>}
              </p>
            ))}
          </div>
        </div>
      </Stage>
    </div>
  );
}

/* ── 7. Request band: the request and the scoped reply ──────────────────── */

export function RequestMock({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative min-w-0", className)}>
      <Stage className="px-5 pt-8 pb-8 sm:px-10 xl:pt-12 xl:pb-12">
        {/* The request */}
        <div className={cn("rounded-2xl bg-white p-4", SHADOW)}>
          <div className="flex items-center gap-2.5">
            <Avatar letter="S" color="#b45309" size="size-9" />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-[#111827]">Sofia · Fern &amp; Fold</p>
              <p className="text-[10px] text-[#6b7280]">New project request · 09:03</p>
            </div>
          </div>
          <p className="mt-3 text-[12.5px] leading-snug text-[#1f2937]">
            Customers keep emailing to ask when their order will arrive. Can they pick a delivery day at checkout instead?
          </p>
          <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-[#f9fafb] p-2 ring-1 ring-black/[0.05]">
            <Photo src="checkout" className="h-12 w-16 shrink-0 rounded-lg" sizes="64px" />
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-semibold text-[#111827]">checkout-today.png</p>
              <p className="text-[9.5px] text-[#6b7280]">Screenshot · 240 KB</p>
            </div>
          </div>
        </div>

        {/* The reply: scope + quote */}
        <div className={cn("relative z-10 mt-[-10px] ml-6 rounded-2xl bg-white p-4 ring-2 ring-[#0000ff] sm:ml-14", FLOAT)}>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#0000ff] text-white">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 5 2 12l6 7M16 5l6 7-6 7" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-[#111827]">Scope &amp; quote · Q-214</p>
              <p className="text-[10px] text-[#6b7280]">Serverlys · sent after your call</p>
            </div>
            <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[9.5px] font-semibold text-[#92400e]">Awaiting OK</span>
          </div>
          <div className="mt-3 space-y-1.5 text-[11px] text-[#374151]">
            {[
              ["Delivery-day picker at checkout", "4 h"],
              ["Date shown on orders + emails", "1.5 h"],
              ["Staging, testing and release", "1.5 h"],
            ].map(([l, h]) => (
              <p key={l} className="flex justify-between gap-3">
                <span className="truncate">{l}</span>
                <span className="font-semibold text-[#111827]">{h}</span>
              </p>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between border-t border-black/[0.06] pt-2.5">
            <span className="text-[11px] text-[#6b7280]">Fixed quote · 7 h</span>
            <span className="text-[15px] font-semibold text-[#111827]">$903</span>
          </div>
        </div>
      </Stage>
    </div>
  );
}

/* ── 8. Related cards: real photos ──────────────────────────────────────── */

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
      <Image src={`/mock/${r.src}.jpg`} alt="" fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#202124] shadow">{r.tag}</span>
    </div>
  );
}
