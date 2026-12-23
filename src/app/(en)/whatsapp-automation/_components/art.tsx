import { cn } from "@/lib/utils";
import { t as tx } from "@/i18n/t";
import type { SpecIconName } from "../_content";

/**
 * Art for /whatsapp-automation, third pass (2026-12-22): Edgar asked for the
 * page to look exactly like hostinger.com/self-hosted-n8n, so every band's
 * illustration is drawn in the reference's own language: dark panels on faint
 * grid paper, outlined workflow nodes, a glow behind the active part, a white
 * cursor on the thing being picked. Same subject matter as the reference's
 * art (a chat trigger feeding an agent, a template picker, a run list, a node
 * palette), redrawn around WhatsApp and the AI Employee.
 *
 * Colour follows the /automations rule (see its visuals.tsx header): glows in
 * brand-600, strokes in brand-500, never the lighter periwinkle steps, so it
 * reads Serverlys blue rather than the reference's purple.
 *
 * No third-party logos: tools are shown as plain line icons.
 * Everything is aria-hidden; the copy beside each piece says what it shows.
 */

/* ── Primitives ─────────────────────────────────────────────────────────── */

function GridPaper({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.16" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} className="text-ink-700" />
    </>
  );
}

function Cursor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y}l0 26 6-7.5 4.5 9 4-2-4.5-8.8 9.2-.7z`}
      className="fill-white stroke-ink-950"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  );
}

/** Line icons, drawn on a 24-unit box. */
const ICONS: Record<string, string> = {
  chat: "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  wa: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zM9 8.5c0 3.6 2.9 6.5 6.5 6.5l1.2-1.6-2-1-1 .9a5 5 0 0 1-2.6-2.6l.9-1-1-2z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3v3H8z",
  sheet: "M5 3h10l4 4v14H5zM15 3v4h4M8 11h8M8 14h8M8 17h8M11 11v6",
  crm: "M4 5h16v4H4zM4 11h10v4H4zM4 17h6v3H4z",
  store: "M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  bolt: "M13 3 5 13.5h6L10 21l8-10.5h-6z",
  pencil: "M15 4l5 5L9 20H4v-5zM13 6l5 5",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  star: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z",
  megaphone: "M3 10v4a1 1 0 0 0 1 1h3l8 5V4L7 9H4a1 1 0 0 0-1 1zM19 8a5 5 0 0 1 0 8",
  refresh: "M20 7v5h-5M4 17v-5h5M5.5 9a7 7 0 0 1 12.3-1.8L20 12M18.5 15a7 7 0 0 1-12.3 1.8L4 12",
  plus: "M12 5v14M5 12h14",
};

function Glyph({ name, x, y, size = 24, className }: { name: string; x: number; y: number; size?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 24})`}>
      <path d={ICONS[name]} fill="none" stroke="currentColor" strokeWidth={1.7 * (24 / size)} strokeLinecap="round" strokeLinejoin="round" className={className} />
    </g>
  );
}

function Bot({ x, y, className = "stroke-white" }: { x: number; y: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y})`} className={className} fill="none" strokeWidth="1.7">
      <rect x="0" y="5" width="28" height="21" rx="6" />
      <path d="M14 0v5" />
      <circle cx="9" cy="15" r="1.7" className="fill-white stroke-none" />
      <circle cx="19" cy="15" r="1.7" className="fill-white stroke-none" />
    </g>
  );
}

/* ── Hero ───────────────────────────────────────────────────────────────── */

/**
 * Motion for the art, scoped by class so nothing else on the site picks it
 * up: dots travel along the connectors and the picked node breathes. Only
 * under prefers-reduced-motion: no-preference, and only transform/opacity/
 * dash offsets, so it costs nothing on the main thread.
 */
const FLOW_CSS = `
@keyframes wa-flow { to { stroke-dashoffset: -24; } }
@keyframes wa-pulse { 0%,100% { opacity: .15; transform: scale(1); } 50% { opacity: .5; transform: scale(1.06); } }
@keyframes wa-row { 0%,8% { opacity: 0; transform: translateY(6px); } 16%,92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: no-preference) {
  .wa-flow { stroke-dasharray: 4 8; animation: wa-flow .9s linear infinite; }
  .wa-pulse { transform-box: fill-box; transform-origin: center; animation: wa-pulse 2.4s ease-in-out infinite; }
  .wa-row { animation: wa-row 9s ease-out infinite both; }
}`;

function FlowStyle() {
  return <style>{FLOW_CSS}</style>;
}

/**
 * The reference's hero: a chat trigger → AI Agent → edit node row floating
 * over grid paper, then an angled glowing slab holding the product card.
 * Ours: WhatsApp chat → AI Employee → calendar (the booking), and the slab
 * holds the connected number's live activity: the same night-time booking
 * the bento tells, minute by minute. Everything fades out at the edges (a
 * radial mask), so there are no hard corners on the dark page.
 */
export function HeroArt({ className }: { className?: string }) {
  const rows: [string, string, string, boolean][] = [
    ["11:47 PM", "New chat from Maria", "chat", false],
    ["11:47 PM", "Answered: price and open slots", "bolt", false],
    ["11:48 PM", "Booked Saturday, 10:00 AM", "calendar", true],
  ];
  return (
    <svg viewBox="0 0 600 440" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <FlowStyle />
      <defs>
        <radialGradient id="wa-hero-glow" cx="55%" cy="45%" r="55%">
          <stop offset="0" className="text-brand-600" stopColor="currentColor" stopOpacity="0.6" />
          <stop offset="0.6" className="text-brand-600" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="1" className="text-brand-600" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wa-hero-slab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="text-brand-600" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="1" className="text-brand-600" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="wa-hero-fade" cx="52%" cy="45%" r="62%">
          <stop offset="0.55" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="wa-hero-mask">
          <rect width="600" height="440" fill="url(#wa-hero-fade)" />
        </mask>
      </defs>

      {/* Atmosphere: glow, grid and slab, all faded at the edges */}
      <g mask="url(#wa-hero-mask)">
        <rect width="600" height="440" fill="url(#wa-hero-glow)" />
        <GridPaper id="wa-hero-grid" />
        <path d="M20 440V250l64-56h500v246z" fill="url(#wa-hero-slab)" opacity="0.55" />
        <path d="M84 194h500" className="stroke-brand-500" strokeWidth="1.5" />
      </g>

      {/* Activity card on the slab */}
      <rect x="92" y="222" width="452" height="196" rx="16" className="fill-[#0b0f24] stroke-brand-500/80" strokeWidth="1.5" />
      <circle cx="124" cy="254" r="16" className="fill-[#25d366]/15 stroke-[#25d366]" strokeWidth="1.4" />
      <Glyph name="wa" x={115} y={245} size={18} className="stroke-[#25d366]" />
      <text x="150" y="250" className="fill-fg-on-dark text-[14px] font-semibold">
        {tx("WhatsApp Business")}
      </text>
      <circle cx="154" cy="265" r="3.5" className="fill-[#22c55e]" />
      <text x="163" y="269" className="fill-success-fill text-[12px]">
        {tx("Connected · answering 24/7")}
      </text>
      <rect x="392" y="240" width="134" height="28" rx="14" className="fill-white/[0.06] stroke-white/15" />
      <text x="459" y="258" textAnchor="middle" className="fill-fg-on-dark-secondary text-[11px] font-semibold">
        {tx("Official Cloud API")}
      </text>
      <path d="M110 284h416" className="stroke-white/10" />
      {rows.map(([time, text, icon, done], i) => (
        <g key={text} className="wa-row" style={{ animationDelay: `${i * 0.9}s` }}>
          <rect x="110" y={296 + i * 38} width="416" height="30" rx="9" className={done ? "fill-[#22c55e]/10" : "fill-white/[0.03]"} />
          <Glyph name={icon} x={120} y={302 + i * 38} size={18} className={done ? "stroke-success-fill" : "stroke-fg-on-dark-muted"} />
          <text x="148" y={316 + i * 38} className={cn("text-[13px]", done ? "fill-success-fill font-semibold" : "fill-fg-on-dark")}>
            {tx(text)}
          </text>
          <text x="514" y={316 + i * 38} textAnchor="end" className="fill-fg-on-dark-muted text-[11px] tabular-nums">
            {time}
          </text>
        </g>
      ))}

      {/* Node row */}
      <g className="text-fg-on-dark-muted">
        <Glyph name="bolt" x={30} y={88} size={20} />
      </g>
      <rect x="62" y="62" width="74" height="74" rx="16" className="fill-[#0b0f24] stroke-[#25d366]" strokeWidth="1.8" />
      <Glyph name="wa" x={83} y={83} size={32} className="stroke-[#25d366]" />
      <path d="M136 99h30" className="stroke-white/25" strokeWidth="1.6" />
      <path d="M136 99h30" className="wa-flow stroke-white" strokeWidth="1.8" />
      <rect x="166" y="60" width="212" height="78" rx="14" className="fill-[#0b0f24] stroke-white/70" strokeWidth="1.6" />
      <Bot x={192} y={84} />
      <text x="234" y="106" className="fill-fg-on-dark text-[19px] font-semibold">
        {tx("AI Employee")}
      </text>
      <path d="M378 99h22v-40h20" className="stroke-white/25" strokeWidth="1.6" fill="none" />
      <path d="M378 99h22v-40h20" className="wa-flow stroke-white" strokeWidth="1.8" fill="none" />
      <rect x="414" y="16" width="86" height="86" rx="18" className="wa-pulse fill-brand-600/40" />
      <rect x="420" y="22" width="74" height="74" rx="14" className="fill-[#0b0f24] stroke-brand-500" strokeWidth="2.4" />
      <Glyph name="calendar" x={441} y={43} size={32} className="stroke-white" />
      <Cursor x={480} y={80} />
      <path d="M272 138v84" className="stroke-brand-500/40" strokeWidth="1.6" />
      <path d="M272 138v84" className="wa-flow stroke-brand-500" strokeWidth="1.8" />
    </svg>
  );
}

/* ── Integrate ──────────────────────────────────────────────────────────── */

const TOOLS: [string, string][] = [
  ["calendar", "Calendar"],
  ["sheet", "Sheets"],
  ["crm", "CRM"],
  ["store", "Store"],
  ["card", "Payments"],
  ["mail", "Email"],
];

export function IntegrateArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <FlowStyle />
      <rect width="600" height="400" rx="16" className="fill-[#101014]" />
      <GridPaper id="wa-int-grid" />
      <g className="text-fg-on-dark-muted">
        <Glyph name="bolt" x={22} y={88} size={18} />
      </g>
      <rect x="50" y="60" width="80" height="76" rx="18" className="fill-surface-dark stroke-success-fill" strokeWidth="2" />
      <Glyph name="wa" x={74} y={82} size={32} className="stroke-white" />
      <path d="M130 98h40" className="stroke-success-fill" strokeWidth="2" />
      <rect x="170" y="60" width="210" height="76" rx="14" className="fill-surface-dark stroke-success-fill" strokeWidth="2" />
      <Bot x={196} y={83} />
      <text x="238" y="105" className="fill-fg-on-dark text-[19px] font-semibold">
        {tx("AI Employee")}
      </text>
      <path d="M380 98h44" className="stroke-line-on-dark" strokeWidth="1.6" />
      <rect x="424" y="72" width="52" height="52" rx="14" className="fill-none stroke-line-on-dark" strokeWidth="1.6" />
      <Glyph name="plus" x={438} y={86} className="stroke-fg-on-dark-muted" />
      <path d="M275 136v60a20 20 0 0 1-20 20h0a20 20 0 0 0-20 20v18" className="stroke-success-fill/40" strokeWidth="2" fill="none" />
      <path d="M275 136v60a20 20 0 0 1-20 20h0a20 20 0 0 0-20 20v18" className="wa-flow stroke-success-fill" strokeWidth="2.2" fill="none" />

      {TOOLS.map(([icon, name], i) => {
        const cx = 54 + i * 98;
        const on = i === 2;
        return (
          <g key={name}>
            <circle cx={cx} cy={290} r="38" className={on ? "fill-[#0b1230] stroke-brand-500" : "fill-surface-dark stroke-line-on-dark"} strokeWidth={on ? 3 : 1.5} />
            <Glyph name={icon} x={cx - 15} y={275} size={30} className={on ? "stroke-white" : "stroke-fg-on-dark-muted"} />
            <text x={cx} y={352} textAnchor="middle" className={cn("text-[13px]", on ? "fill-fg-on-dark font-semibold" : "fill-fg-on-dark-muted")}>
              {tx(name)}
            </text>
          </g>
        );
      })}
      <Cursor x={262} y={300} />
    </svg>
  );
}

/* ── Bento ──────────────────────────────────────────────────────────────── */

/** Tall card: the reference's template picker + agent flow. Ours: the AI Employee's skills, switched on. */
export function SkillsArt({ className }: { className?: string }) {
  const rows: [string, string, boolean][] = [
    ["chat", "Answer questions", true],
    ["calendar", "Book appointments", true],
    ["refresh", "Follow up leads", false],
  ];
  return (
    <svg viewBox="0 0 524 737" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="wa-skill-grid" />
      <defs>
        <linearGradient id="wa-skill-glow" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" className="text-brand-600" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="1" className="text-brand-600" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 300l70-70h454v507H0z" fill="url(#wa-skill-glow)" />
      <path d="M70 230h454" className="stroke-brand-500" strokeWidth="1.5" />

      {rows.map(([icon, label, on], i) => {
        const y = 56 + i * 104;
        const first = i === 0;
        return (
          <g key={label}>
            <rect x="32" y={y} width="460" height="80" rx="16" className={cn("fill-surface-dark", first ? "stroke-brand-500" : "stroke-line-on-dark")} strokeWidth={first ? 2 : 1.5} />
            <rect x="52" y={y + 18} width="44" height="44" rx="10" className={first ? "fill-white" : "fill-surface-dark-active"} />
            <Glyph name={icon} x={62} y={y + 28} className={first ? "stroke-brand-600" : "stroke-fg-on-dark-muted"} />
            <text x="116" y={y + 48} className="fill-fg-on-dark text-[21px] font-semibold">
              {tx(label)}
            </text>
            <rect x="388" y={y + 26} width="84" height="28" rx="14" className={on ? "fill-success-fill/20" : "fill-surface-dark-active"} />
            <text x="430" y={y + 45} textAnchor="middle" className={cn("text-[13px] font-semibold", on ? "fill-success-fill" : "fill-fg-on-dark-muted")}>
              {on ? tx("On") : tx("Ready")}
            </text>
          </g>
        );
      })}
      <Cursor x={452} y={92} />

      {/* The conversation it is handling, underneath */}
      <rect x="90" y="392" width="434" height="310" rx="16" className="fill-surface-dark/80 stroke-line-on-dark" strokeWidth="1.5" />
      <text x="118" y="430" className="fill-fg-on-dark-muted text-[13px] font-semibold">{tx("WhatsApp · Maria Lopez · 11:47 PM")}</text>
      <rect x="118" y="448" width="270" height="56" rx="14" className="fill-[#1f2c34]" />
      <text x="136" y="472" className="fill-fg-on-dark text-[14px]">{tx("How much is a gel manicure?")}</text>
      <text x="136" y="492" className="fill-fg-on-dark text-[14px]">{tx("Anything open Saturday?")}</text>
      <rect x="208" y="518" width="290" height="76" rx="14" className="fill-[#005c4b]" />
      <text x="226" y="544" className="fill-white text-[14px]">{tx("Hi Maria! It's $45, about an hour.")}</text>
      <text x="226" y="564" className="fill-white text-[14px]">{tx("Saturday I have 10:00 AM or")}</text>
      <text x="226" y="584" className="fill-white text-[14px]">{tx("1:30 PM. Want me to book one?")}</text>
      <rect x="118" y="610" width="120" height="40" rx="14" className="fill-[#1f2c34]" />
      <text x="138" y="636" className="fill-fg-on-dark text-[14px]">{tx("10am please!")}</text>
      <rect x="290" y="660" width="208" height="28" rx="14" className="fill-success-fill/20" />
      <text x="394" y="679" textAnchor="middle" className="fill-success-fill text-[13px] font-semibold">{tx("✓ Booked · Sat 10:00 AM")}</text>
    </svg>
  );
}

/** The reference's run list, as a list of leads saved tonight. */
export function LeadsArt({ className }: { className?: string }) {
  const rows: [string, string, string][] = [
    ["Maria Lopez", "Booked", "#2617"],
    ["Daniel Ortiz", "Hot lead", "#2616"],
    ["Jordan Tate", "Order", "#2615"],
    ["Nina Park", "Rescheduled", "#2614"],
    ["Sam Kelly", "Quote", "#2613"],
  ];
  return (
    <svg viewBox="0 0 362 290" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="wa-lead-grid" />
      <rect x="58" y="28" width="246" height="30" rx="12" className="fill-surface-dark-active/50" />
      <rect x="46" y="38" width="270" height="30" rx="12" className="fill-surface-dark-active/70" />
      <rect x="30" y="50" width="302" height="228" rx="14" className="fill-surface-dark stroke-line-on-dark" strokeWidth="1.5" />
      <text x="50" y="82" className="fill-fg-on-dark text-[14px] font-semibold">{tx("New leads")}</text>
      <text x="218" y="82" className="fill-success-fill text-[12px] font-semibold">{tx("Active")}</text>
      <rect x="268" y="68" width="38" height="20" rx="10" className="fill-success-fill" />
      <circle cx="297" cy="78" r="7" className="fill-white" />
      {rows.map(([name, stage, id], i) => (
        <g key={id} opacity={1 - i * 0.16}>
          <path d={`M50 ${104 + i * 32}v18`} className="stroke-success-fill" strokeWidth="2" />
          <text x="60" y={119 + i * 32} className="fill-fg-on-dark-secondary text-ui">{tx(name)}</text>
          <text x="172" y={119 + i * 32} className="fill-fg-on-dark-secondary text-ui">{tx(stage)}</text>
          <text x="268" y={119 + i * 32} className="fill-fg-on-dark-muted text-ui">{id}</text>
        </g>
      ))}
    </svg>
  );
}

/** The reference's stacked-node card, as tomorrow's bookings with reminders queued. */
export function BookArt({ className }: { className?: string }) {
  const rows: [string, string, boolean][] = [
    ["9:00", "Ana · Pedicure", false],
    ["10:00", "Maria · Manicure", true],
    ["11:30", "Grace · Acrylic fill", false],
  ];
  return (
    <svg viewBox="0 0 362 290" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="wa-book-grid" />
      {rows.map(([t, label, on], i) => (
        <g key={t}>
          <rect x="50" y={50 + i * 76} width="262" height="58" rx="14" className={on ? "fill-[#0b1230] stroke-brand-500" : "fill-surface-dark stroke-line-on-dark"} strokeWidth="1.5" />
          <Glyph name="calendar" x={68} y={67 + i * 76} className={on ? "stroke-white" : "stroke-fg-on-dark-muted"} />
          <text x="104" y={84 + i * 76} className={cn("text-[14px] font-semibold", on ? "fill-fg-on-dark" : "fill-fg-on-dark-secondary")}>{t}</text>
          <text x="150" y={84 + i * 76} className={cn("text-[13px]", on ? "fill-fg-on-dark" : "fill-fg-on-dark-muted")}>{tx(label)}</text>
          {on && <rect x="252" y={70 + i * 76} width="44" height="18" rx="9" className="fill-success-fill/25" />}
          {on && (
            <text x="274" y={83 + i * 76} textAnchor="middle" className="fill-success-fill text-[10px] font-semibold">
              {tx("Sent")}
            </text>
          )}
        </g>
      ))}
      <path d="M22 140h14M29 133v14M326 80h14M333 73v14M300 26h12M306 20v12" className="stroke-brand-500" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** The reference's node palette, as follow-up flows with one picked. */
export function FollowArt({ className }: { className?: string }) {
  const tiles: [string, string][] = [
    ["star", "Reviews"],
    ["bell", "Reminders"],
    ["megaphone", "Broadcasts"],
    ["refresh", "Win-back"],
  ];
  return (
    <svg viewBox="0 0 740 253" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="wa-follow-grid" />
      <defs>
        <linearGradient id="wa-follow-glow" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" className="text-brand-600" stopColor="currentColor" stopOpacity="0.5" />
          <stop offset="1" className="text-brand-600" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M140 253l60-60h540v60z" fill="url(#wa-follow-glow)" />
      <path d="M200 193h540" className="stroke-brand-500" strokeWidth="1.5" />
      <rect x="30" y="58" width="274" height="90" rx="14" className="fill-surface-dark stroke-brand-500" strokeWidth="1.8" />
      <Glyph name="refresh" x={56} y={89} size={28} className="stroke-brand-500" />
      <text x="104" y="110" className="fill-fg-on-dark text-[18px] font-semibold">
        {tx("Quote follow-up")}
      </text>
      <Cursor x={280} y={118} />
      {tiles.map(([icon, name], i) => (
        <g key={name}>
          <rect x={330 + i * 100} y="58" width="86" height="90" rx="14" className="fill-surface-dark stroke-line-on-dark" strokeWidth="1.5" />
          <Glyph name={icon} x={359 + i * 100} y={78} size={28} className="stroke-fg-on-dark-muted" />
          <text x={373 + i * 100} y={134} textAnchor="middle" className="fill-fg-on-dark-muted text-[13px]">
            {tx(name)}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── Spec icons for the plan cards ──────────────────────────────────────── */

const SPEC: Record<SpecIconName, string> = {
  bolt: ICONS.bolt,
  chat: ICONS.chat,
  funnel: "M4 5h16l-6 8v6l-4 2v-8z",
  calendar: ICONS.calendar,
  plug: "M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0zM12 17v4",
  brain: "M12 4a3 3 0 0 0-3 3 3 3 0 0 0-3 3 3 3 0 0 0 1 5 3 3 0 0 0 5 3zM12 4a3 3 0 0 1 3 3 3 3 0 0 1 3 3 3 3 0 0 1-1 5 3 3 0 0 1-5 3z",
  doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l2.5 2.5L16 9.5",
  refresh: ICONS.refresh,
  star: ICONS.star,
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20v-1a6 6 0 0 1 12 0v1M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 3 5v1",
  building: "M4 21V5l8-2v18M12 8h8v13M8 8h.01M8 12h.01M8 16h.01M16 12h.01M16 16h.01M2 21h20",
  brand: "M4 4h9l7 7-9 9-7-7zM8.5 8.5h.01",
  shield: "M12 21s7-3.2 7-9V5.6L12 3 5 5.6V12c0 5.8 7 9 7 9zM9.2 12l2 2 3.6-4",
};

export function SpecIcon({ name, className }: { name: SpecIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={SPEC[name]} />
    </svg>
  );
}
