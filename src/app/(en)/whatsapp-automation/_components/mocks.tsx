import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Mockups for /whatsapp-automation (2026-12-22, second pass: "the realest
 * possible").
 *
 * The phone is drawn as a real handset: titanium bezel, side buttons, status
 * bar with Dynamic Island, a messaging-app header with call icons, a doodle
 * wallpaper, tailed bubbles with read ticks, the "secure service from Meta"
 * notice that business chats on the Cloud API really show, and the composer
 * with its icons. The inbox is a full ConvoAI-style workspace in a browser
 * window, with real faces.
 *
 * Every business (Lumière Nail Studio, Vega Roofing, Casa Brava) and every
 * customer is FICTIONAL. Faces are stock models (/public/mock/avatar-*.jpg,
 * see CREDITS.md). No WhatsApp or Meta logo is drawn. Only real ConvoAI
 * features are shown (see _content.ts header).
 */

/* ── Shared chrome ──────────────────────────────────────────────────────── */

const SHADOW = "shadow-[0_40px_80px_-20px_rgb(0_0_30/0.8),0_12px_28px_-10px_rgb(0_0_30/0.55)]";
const FLOAT = "shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5";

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

/** A real face (stock model) in a circle. */
export function Face({ who, className, ring = false }: { who: string; className?: string; ring?: boolean }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden rounded-full bg-[#e5e7eb]", ring && "ring-2 ring-white", className ?? "size-8")}>
      <Image src={`/mock/avatar-${who}.jpg`} alt="" fill sizes="64px" className="object-cover" />
    </span>
  );
}

/** Fictional business logos, drawn as a business would upload them. */
export function BrandLogo({ kind, className }: { kind: "lumiere" | "vega" | "casa"; className?: string }) {
  if (kind === "lumiere")
    return (
      <span className={cn("flex shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_25%,#f9a8d4,#be185d_70%)] text-white", className ?? "size-8")}>
        <span className="font-serif text-[0.95em] leading-none italic">L</span>
      </span>
    );
  if (kind === "vega")
    return (
      <span className={cn("flex shrink-0 items-center justify-center rounded-full bg-[#0f2a5c] text-[#fbbf24]", className ?? "size-8")}>
        <svg viewBox="0 0 24 24" className="size-[58%]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12 12 5l9 7M6 10v8h12v-8" />
        </svg>
      </span>
    );
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-full bg-[#1f1410] text-[#fb923c]", className ?? "size-8")}>
      <span className="text-[0.62em] font-black tracking-tight">CB</span>
    </span>
  );
}

export function Tick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-3", className)} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 10.5 3 3 7-7" />
    </svg>
  );
}

/** Blue double read-receipt. */
function Read() {
  return (
    <svg viewBox="0 0 16 11" className="inline h-[9px] w-[14px] text-[#53bdeb]" fill="currentColor" aria-hidden="true">
      <path d="M11.07.65a.46.46 0 0 0-.65.08L5.5 6.98 3.2 4.8a.46.46 0 0 0-.65.02.46.46 0 0 0 .02.65l2.67 2.52a.46.46 0 0 0 .67-.05l5.24-6.64a.46.46 0 0 0-.08-.65Zm3.6 0a.46.46 0 0 0-.65.08L9.1 6.98l-.62-.59-.6.76.94.89a.46.46 0 0 0 .67-.05l5.24-6.64a.46.46 0 0 0-.08-.65Z" />
    </svg>
  );
}

export function Bot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5" />
    </svg>
  );
}

/** Small green chat glyph used as the "WhatsApp channel" marker (not the logo). */
export function ChannelDot({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center justify-center rounded-full bg-[#25d366] text-white ring-2 ring-white", className ?? "size-3.5")}>
      <svg viewBox="0 0 24 24" className="size-[62%]" fill="currentColor" aria-hidden="true">
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      </svg>
    </span>
  );
}

/* ── Phone ──────────────────────────────────────────────────────────────── */

/** Faint line doodles, like a messaging app's default wallpaper. */
const DOODLE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' fill='none' stroke='#000' stroke-opacity='0.055' stroke-width='1.3' stroke-linecap='round' stroke-linejoin='round'><path d='M14 18c4-6 12-6 14 0s-8 10-14 6'/><circle cx='70' cy='16' r='6'/><path d='M96 10l8 8m0-8-8 8'/><path d='M20 58h14v10H20zM23 58v-4h8v4'/><path d='M62 52c6 0 10 4 10 9s-4 9-10 9-10-4-10-9'/><path d='M98 50l6 12h-12z'/><path d='M12 96c6-4 10 4 16 0'/><path d='M56 92h18M65 83v18'/><circle cx='100' cy='98' r='3'/><path d='M92 92c4 2 12 2 16 0'/></svg>`,
)}")`;

function StatusBar({ time }: { time: string }) {
  return (
    <div className="relative flex h-[30px] items-center justify-between bg-[#f6f6f6] px-6 text-[11px] font-semibold text-black">
      <span className="tabular-nums">{time}</span>
      <span className="absolute top-[6px] left-1/2 h-[20px] w-[76px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1">
        <svg viewBox="0 0 18 12" className="h-[8px] w-[13px]" fill="currentColor" aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[8px] w-[11px]" fill="currentColor" aria-hidden="true">
          <path d="M8 2.5c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .7C5.2.7 2.7 1.8.8 3.6L2 4.9a8.5 8.5 0 0 1 6-2.4Zm0 3.6c1.4 0 2.6.5 3.5 1.4l1.2-1.3A6.7 6.7 0 0 0 8 4.3c-1.8 0-3.5.7-4.7 1.9l1.2 1.3c.9-.9 2.1-1.4 3.5-1.4Zm0 3.6c-.6 0-1.1.2-1.4.6L8 11.8l1.4-1.5c-.3-.4-.8-.6-1.4-.6Z" />
        </svg>
        <span className="relative flex h-[10px] w-[21px] items-center rounded-[3px] border border-black/40 p-[1.5px]">
          <span className="h-full w-[78%] rounded-[1.5px] bg-black" />
          <span className="absolute -right-[3px] h-[4px] w-[1.5px] rounded-r bg-black/40" />
        </span>
      </span>
    </div>
  );
}

export function Phone({
  logo,
  name,
  status = "Business account",
  time = "11:48",
  unread = 3,
  children,
  className,
  verifiedNotice = true,
}: {
  logo: React.ReactNode;
  name: string;
  status?: string;
  time?: string;
  unread?: number;
  children: React.ReactNode;
  className?: string;
  verifiedNotice?: boolean;
}) {
  return (
    <div className={cn("relative rounded-[2.9rem] bg-[linear-gradient(145deg,#4b4f57,#1d1f23_45%,#3a3d44)] p-[3px]", SHADOW, className)}>
      {/* Side buttons */}
      <span className="absolute top-[88px] -left-[2px] h-[22px] w-[3px] rounded-l bg-[#3a3d44]" />
      <span className="absolute top-[124px] -left-[2px] h-[40px] w-[3px] rounded-l bg-[#3a3d44]" />
      <span className="absolute top-[172px] -left-[2px] h-[40px] w-[3px] rounded-l bg-[#3a3d44]" />
      <span className="absolute top-[140px] -right-[2px] h-[62px] w-[3px] rounded-r bg-[#3a3d44]" />
      <div className="rounded-[2.75rem] bg-black p-[6px]">
        <div className="overflow-hidden rounded-[2.35rem] bg-[#efeae2]">
          <StatusBar time={time} />
          {/* App header */}
          <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#f6f6f6] px-2.5 pt-1 pb-2 text-black">
            <span className="flex items-center text-[#0a7cff]">
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              {unread > 0 && <span className="-ml-0.5 text-[12px]">{unread}</span>}
            </span>
            {logo}
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[12px] font-semibold">{name}</p>
              <p className="truncate text-[9.5px] text-[#667781]">{status}</p>
            </div>
            <span className="flex items-center gap-3.5 pr-1 text-[#0a7cff]">
              <svg viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
                <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
              </svg>
              <svg viewBox="0 0 24 24" className="size-[16px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 3.5h3.5l1.7 4.3-2.2 1.5a11 11 0 0 0 6.7 6.7l1.5-2.2 4.3 1.7V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
              </svg>
            </span>
          </div>
          {/* Chat */}
          <div className="flex flex-col gap-[5px] px-2.5 pt-2.5 pb-3" style={{ backgroundImage: DOODLE, backgroundSize: "120px 120px" }}>
            {verifiedNotice && (
              <span className="mx-auto mb-1 max-w-[92%] rounded-lg bg-[#fff6c5] px-2.5 py-1.5 text-center text-[8.5px] leading-snug text-[#54656f] shadow-[0_1px_0.5px_rgb(0_0_0/0.08)]">
                <svg viewBox="0 0 24 24" className="mr-0.5 inline size-[9px] -translate-y-px" fill="currentColor" aria-hidden="true">
                  <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z" />
                </svg>
                This business uses a secure service from Meta to manage this chat. Tap to learn more.
              </span>
            )}
            {children}
          </div>
          {/* Composer */}
          <div className="flex items-center gap-2 bg-[#f6f6f6] px-2.5 pt-1.5 pb-1 text-[#0a7cff]">
            <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="flex flex-1 items-center justify-end rounded-full bg-white px-2 py-[5px] ring-1 ring-black/[0.08]">
              <svg viewBox="0 0 24 24" className="size-[13px] text-[#8696a0]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="5" />
                <path d="M9 14.5s1 1.5 3 1.5 3-1.5 3-1.5M9.5 10h.01M14.5 10h.01" />
              </svg>
            </span>
            <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 8h3l2-2.5h6L17 8h3v11H4z" />
              <circle cx="12" cy="13" r="3.2" />
            </svg>
            <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
            </svg>
          </div>
          <div className="flex h-[16px] items-start justify-center bg-[#f6f6f6]">
            <span className="mt-[5px] h-[4px] w-[34%] rounded-full bg-black" />
          </div>
        </div>
      </div>
    </div>
  );
}

export type Msg = {
  from: "in" | "out";
  text: React.ReactNode;
  time: string;
  extra?: React.ReactNode;
  tail?: boolean;
};

export function Bubble({ from, text, time, extra, tail = true }: Msg) {
  const out = from === "out";
  return (
    <div className={cn("relative flex", out ? "justify-end pr-1.5" : "justify-start pl-1.5")}>
      <div
        className={cn(
          "relative max-w-[82%] rounded-[9px] px-[7px] pt-[5px] pb-[3px] text-[10.5px] leading-[1.38] text-[#111b21] shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]",
          out ? "bg-[#d9fdd3]" : "bg-white",
          tail && (out ? "rounded-tr-none" : "rounded-tl-none"),
        )}
      >
        {tail && (
          <svg
            viewBox="0 0 8 13"
            className={cn("absolute top-0 h-[13px] w-[8px]", out ? "-right-[7px] text-[#d9fdd3]" : "-left-[7px] -scale-x-100 text-white")}
            aria-hidden="true"
          >
            <path fill="currentColor" d="M0 0h5.2C7.5 0 8.4 2.6 6.8 4.2L0 11z" />
          </svg>
        )}
        <span>{text}</span>
        <span className="float-right ml-2 inline-flex translate-y-[3px] items-center gap-[3px] pl-1 text-[8.5px] text-[#667781]">
          {time}
          {out && <Read />}
        </span>
        {extra}
      </div>
    </div>
  );
}

export function DayPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="mx-auto my-0.5 rounded-md bg-white/95 px-2 py-[3px] text-[8.5px] font-medium text-[#54656f] shadow-[0_1px_0.5px_rgb(0_0_0/0.1)]">
      {children}
    </span>
  );
}

/** Interactive reply buttons, attached under a business message. */
export function Buttons({ items }: { items: { label: string; icon?: "reply" | "link" }[] }) {
  return (
    <span className="-mx-[7px] mt-1.5 -mb-[3px] block clear-both border-t border-black/[0.08]">
      {items.map((b) => (
        <span key={b.label} className="flex items-center justify-center gap-1 border-b border-black/[0.06] py-[5px] text-[10px] font-medium text-[#027eb5] last:border-b-0">
          {b.icon === "link" ? (
            <svg viewBox="0 0 24 24" className="size-[10px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-[10px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 5 5v6" />
            </svg>
          )}
          {b.label}
        </span>
      ))}
    </span>
  );
}

/** "typing…" bubble. */
export function Typing() {
  return (
    <div className="flex justify-start pl-1.5">
      <span className="flex items-center gap-[3px] rounded-[9px] rounded-tl-none bg-white px-2.5 py-2 shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[5px] rounded-full bg-[#8696a0]" style={{ opacity: 0.45 + i * 0.2 }} />
        ))}
      </span>
    </div>
  );
}

/* ── Browser ────────────────────────────────────────────────────────────── */

export function Browser({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white ring-1 ring-black/10", SHADOW, className)}>
      <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#eef0f3] px-3 py-2">
        <span className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex w-[60%] min-w-0 items-center justify-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[10px] text-[#5f6368] ring-1 ring-black/[0.05]">
          <svg viewBox="0 0 24 24" className="size-3 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Z" />
          </svg>
          <span className="truncate">{url}</span>
        </span>
        <span className="w-[46px]" />
      </div>
      {children}
    </div>
  );
}

/* ── The ConvoAI inbox (used in the hero and the CRM band) ──────────────── */

type Row = { who: string; name: string; msg: string; time: string; tag?: [string, string]; unread?: number; ai?: boolean };

export const INBOX_ROWS: Row[] = [
  { who: "maria", name: "Maria Lopez", msg: "10am please!", time: "11:48 PM", tag: ["Booked", "bg-[#dcfce7] text-[#15803d]"], ai: true },
  { who: "daniel", name: "Daniel Ortiz", msg: "Can someone come this week?", time: "11:31 PM", tag: ["Hot lead", "bg-[#fee2e2] text-[#b91c1c]"], ai: true, unread: 1 },
  { who: "priya", name: "Priya Shah", msg: "I'd rather talk to a person", time: "10:52 PM", tag: ["Handoff", "bg-[#fef3c7] text-[#a16207]"], unread: 2 },
  { who: "sam", name: "Sam Kelly", msg: "Perfect, ordered 👍", time: "10:05 PM", tag: ["Won", "bg-[#e0e7ff] text-[#3730a3]"], ai: true },
  { who: "jordan", name: "Jordan Tate", msg: "Do you deliver to Doral?", time: "9:12 PM", ai: true },
  { who: "nina", name: "Nina Park", msg: "Thank you so much!", time: "8:40 PM", ai: true },
];

function RailIcon({ d, active }: { d: string; active?: boolean }) {
  return (
    <span className={cn("flex size-7 items-center justify-center rounded-lg", active ? "bg-white/15 text-white" : "text-white/55")}>
      <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </span>
  );
}

export function InboxApp({ active = 0, showThread = true, showContact = true, className }: { active?: number; showThread?: boolean; showContact?: boolean; className?: string }) {
  const sel = INBOX_ROWS[active] ?? INBOX_ROWS[0];
  return (
    <Browser url="convoai.cloud/app/inbox" className={className}>
      <div className="flex h-full bg-white text-[#111827]">
        {/* Rail */}
        <div className="flex w-[42px] shrink-0 flex-col items-center gap-2 bg-[#071330] py-2.5">
          <span className="mb-1 flex size-7 items-center justify-center rounded-lg bg-[#2f6bff] text-[11px] font-bold text-white">C</span>
          <RailIcon d="M4 5h16v11H8l-4 4z" active />
          <RailIcon d="M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
          <RailIcon d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
          <RailIcon d="M8 3v4M16 3v4M4 9h16M5 5h14v15H5z" />
          <RailIcon d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8 9.5 8z" />
        </div>

        {/* List */}
        <div className={cn("flex min-w-0 shrink-0 flex-col border-r border-black/[0.06]", showThread ? "flex-1 sm:w-[36%] sm:flex-none" : "flex-1")}>
          <div className="flex items-center justify-between px-3 pt-2.5">
            <span className="text-[12.5px] font-semibold">Inbox</span>
            <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#15803d]">
              <span className="size-1.5 rounded-full bg-[#22c55e]" /> AI Employee on
            </span>
          </div>
          <div className="mx-3 mt-2 flex items-center gap-1.5 rounded-md bg-[#f3f4f6] px-2 py-1 text-[9.5px] text-[#9ca3af]">
            <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6" />
              <path d="m20 20-4-4" />
            </svg>
            Search conversations
          </div>
          <div className="mt-2 flex gap-3 border-b border-black/[0.06] px-3 text-[9.5px] font-medium text-[#6b7280]">
            <span className="border-b-2 border-[#2f6bff] pb-1.5 text-[#111827]">All</span>
            <span>Mine</span>
            <span>Unassigned</span>
          </div>
          <ul>
            {INBOX_ROWS.map((r, i) => (
              <li key={r.who} className={cn("flex items-center gap-2 border-b border-black/[0.04] px-3 py-[7px] transition-colors duration-500", i === active && "bg-[#eef2ff]")}>
                <span className="relative">
                  <Face who={r.who} className="size-7" />
                  <ChannelDot className="absolute -right-0.5 -bottom-0.5 size-3" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-1">
                    <span className="truncate text-[10.5px] font-semibold">{r.name}</span>
                    <span className="shrink-0 text-[8.5px] text-[#9ca3af]">{r.time}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    {r.ai && <Bot className="size-2.5 shrink-0 text-[#2f6bff]" />}
                    <span className="truncate text-[9.5px] text-[#6b7280]">{r.msg}</span>
                    {r.unread ? (
                      <span className="ml-auto flex size-3.5 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-[8px] font-bold text-white">{r.unread}</span>
                    ) : null}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Thread */}
        {showThread && (
          <div className="hidden min-w-0 flex-1 flex-col sm:flex">
            <div className="flex items-center gap-2 border-b border-black/[0.06] px-3 py-2">
              <Face who={sel.who} className="size-6" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[10.5px] font-semibold">{sel.name}</span>
                <span className="block text-[8.5px] text-[#16a34a]">WhatsApp · window open · 23h left</span>
              </span>
              <span className="rounded-md bg-[#111827] px-2 py-1 text-[8.5px] font-semibold text-white">Take over</span>
            </div>
            <div className="flex flex-1 flex-col gap-1.5 bg-[#f8fafc] px-3 py-2.5">
              <span className="max-w-[80%] self-start rounded-xl rounded-tl-sm bg-white px-2 py-1.5 text-[9.5px] ring-1 ring-black/[0.05]">
                Hi! how much is a gel manicure? anything open Saturday?
              </span>
              <span className="max-w-[80%] self-end rounded-xl rounded-tr-sm bg-[#2f6bff] px-2 py-1.5 text-[9.5px] text-white">
                Hi Maria! Gel manicure is $45, about an hour. Saturday I have 10:00 AM or 1:30 PM.
              </span>
              <span className="flex items-center gap-1 self-end text-[8px] text-[#6b7280]">
                <Bot className="size-2.5 text-[#2f6bff]" /> AI Employee · from your price list
              </span>
              <span className="max-w-[80%] self-start rounded-xl rounded-tl-sm bg-white px-2 py-1.5 text-[9.5px] ring-1 ring-black/[0.05]">10am please!</span>
              <span className="mx-auto flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[8.5px] font-medium text-[#15803d]">
                <Tick className="size-2.5" /> Appointment booked · Sat 10:00 AM
              </span>
            </div>
            <div className="border-t border-black/[0.06] px-3 py-2">
              <div className="flex gap-3 text-[9px] font-medium text-[#6b7280]">
                <span className="text-[#111827]">Reply</span>
                <span>Note</span>
                <span>Template</span>
              </div>
              <div className="mt-1.5 rounded-md bg-[#f3f4f6] px-2 py-1.5 text-[9px] text-[#9ca3af]">Type a reply, or let the AI Employee answer…</div>
            </div>
          </div>
        )}

        {/* Contact */}
        {showContact && (
          <div className="hidden w-[30%] shrink-0 border-l border-black/[0.06] p-3 lg:block">
            <Face who={sel.who} className="mx-auto size-11" />
            <p className="mt-1.5 text-center text-[11px] font-semibold">{sel.name}</p>
            <p className="text-center text-[8.5px] text-[#6b7280]">+1 (305) 555-0148</p>
            <div className="mt-2.5 flex flex-wrap justify-center gap-1">
              {["gel-manicure", "new-client"].map((t) => (
                <span key={t} className="rounded bg-[#eef2ff] px-1 py-0.5 text-[8px] font-medium text-[#3730a3]">
                  #{t}
                </span>
              ))}
            </div>
            <dl className="mt-3 flex flex-col gap-1.5 border-t border-black/[0.06] pt-2.5 text-[9px]">
              {[
                ["Stage", "Booked"],
                ["Lead score", "92"],
                ["Source", "WhatsApp"],
                ["Opt-in", "Yes · 12/18"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-1">
                  <dt className="text-[#6b7280]">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </Browser>
  );
}

/* ── 1. Answers every message ───────────────────────────────────────────── */

export function AnswerMock() {
  return (
    <Stage className="flex items-center justify-center px-5 py-10 sm:px-8">
      {/* The salon, closed for the night */}
      <div className={cn("absolute top-8 left-6 hidden w-[44%] overflow-hidden rounded-2xl bg-white sm:block", SHADOW)}>
        <Photo src="biz-salon" className="h-[150px]" sizes="260px" />
        <div className="flex items-center gap-2 p-3">
          <BrandLogo kind="lumiere" className="size-8 text-[15px]" />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-[#111827]">Lumière Nail Studio</p>
            <p className="text-[10px] text-[#dc2626]">Closed · opens 9:00 AM</p>
          </div>
        </div>
      </div>

      <Phone logo={<BrandLogo kind="lumiere" className="size-[30px] text-[15px]" />} name="Lumière Nail Studio" time="11:48" className="relative z-10 w-[262px] sm:ml-[38%]">
        <DayPill>Today</DayPill>
        <Bubble from="in" text="Hi! how much is a gel manicure? and do you have anything Saturday?" time="11:47 PM" />
        <Bubble from="out" text="Hi Maria! A gel manicure is $45 and takes about an hour 💅" time="11:47 PM" />
        <Bubble
          from="out"
          tail={false}
          text="Saturday I have 10:00 AM or 1:30 PM. Want me to book one for you?"
          time="11:47 PM"
          extra={<Buttons items={[{ label: "10:00 AM" }, { label: "1:30 PM" }]} />}
        />
        <Bubble from="in" text="10am please!" time="11:48 PM" />
        <Typing />
      </Phone>

      <div className={cn("absolute right-4 bottom-6 z-20 flex items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 sm:right-6", FLOAT)}>
        <span className="flex size-8 items-center justify-center rounded-full bg-[#0000ff] text-white">
          <Bot className="size-4" />
        </span>
        <span>
          <span className="block text-[11.5px] font-semibold text-[#111827]">Answered at 11:47 PM</span>
          <span className="block text-[9.5px] text-[#6b7280]">While the studio was closed</span>
        </span>
      </div>
    </Stage>
  );
}

/* ── 2. Turns chats into leads ──────────────────────────────────────────── */

export function CaptureMock() {
  const rows: [string, string][] = [
    ["Need", "Roof leak repair"],
    ["Area", "Coral Gables"],
    ["Timing", "This week"],
    ["Source", "WhatsApp"],
  ];
  return (
    <Stage className="flex flex-col justify-center px-5 py-8">
      <div className="flex items-start gap-2 sm:mr-8">
        <Face who="daniel" className="size-8" ring />
        <div className="relative rounded-[10px] rounded-tl-none bg-white px-2.5 py-1.5 text-[10.5px] leading-snug text-[#111b21] shadow-lg">
          <span className="block text-[9px] font-semibold text-[#0b8a6a]">Daniel Ortiz</span>
          Got a leak over the kitchen after the storm, I&apos;m in Coral Gables. Can someone come this week?
          <span className="float-right mt-1 ml-2 text-[8.5px] text-[#667781]">11:31 PM</span>
        </div>
      </div>
      <div className={cn("relative z-10 mt-2 ml-auto w-[92%] rounded-2xl bg-white p-3.5", FLOAT)}>
        <div className="flex items-center gap-2.5">
          <span className="relative">
            <Face who="daniel" className="size-10" />
            <ChannelDot className="absolute -right-0.5 -bottom-0.5 size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-semibold text-[#111827]">Daniel Ortiz</p>
            <p className="flex items-center gap-1 text-[10px] text-[#6b7280]">
              <Bot className="size-3 text-[#2f6bff]" /> Saved by AI Employee · 11:31 PM
            </p>
          </div>
          <span className="rounded-full bg-[#fee2e2] px-2 py-0.5 text-[9.5px] font-semibold text-[#b91c1c]">Hot · 86</span>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-black/[0.06] pt-3">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[9px] tracking-wide text-[#9ca3af] uppercase">{k}</dt>
              <dd className="text-[11px] font-medium text-[#111827]">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["roof-repair", "urgent", "new-lead"].map((t) => (
            <span key={t} className="rounded-md bg-[#eef2ff] px-1.5 py-0.5 text-[9.5px] font-medium text-[#3730a3]">
              #{t}
            </span>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ── 3. Books and reminds ───────────────────────────────────────────────── */

export function BookMock() {
  const slots: [string, string | null, string | null][] = [
    ["9:00", "Ana · Pedicure", "ana"],
    ["10:00", "Maria · Gel manicure", "maria"],
    ["11:30", "Grace · Acrylic fill", "grace"],
    ["1:30", null, null],
  ];
  return (
    <Stage className="flex flex-col justify-center px-5 py-8">
      <div className={cn("rounded-2xl bg-white p-3.5", FLOAT)}>
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold text-[#111827]">Saturday, Jan 9</p>
          <span className="rounded-md bg-[#f3f4f6] px-1.5 py-0.5 text-[9px] text-[#6b7280]">Agenda</span>
        </div>
        <div className="mt-2.5 flex flex-col gap-1.5">
          {slots.map(([t, label, who]) => {
            const mine = who === "maria";
            return (
              <div
                key={t}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px]",
                  mine ? "bg-[#0000ff] text-white shadow-[0_8px_20px_-8px_rgb(0_0_255/0.7)]" : label ? "bg-[#f9fafb] text-[#374151]" : "border border-dashed border-black/15 text-[#9ca3af]",
                )}
              >
                <span className={cn("w-9 shrink-0 tabular-nums", mine && "font-semibold")}>{t}</span>
                {who ? <Face who={who} className="size-5" /> : null}
                <span className={cn("flex-1", mine && "font-semibold")}>{label ?? "Open"}</span>
                {mine && <Tick className="size-3" />}
              </div>
            );
          })}
        </div>
      </div>
      <div className="relative z-10 mt-2 mr-auto w-[90%] rounded-[10px] rounded-tr-none bg-[#d9fdd3] px-2.5 py-2 text-[10.5px] leading-snug text-[#111b21] shadow-lg">
        <span className="block text-[9px] font-semibold text-[#0b8a6a]">Reminder · template · Friday 6:00 PM</span>
        See you tomorrow at 10:00 AM for your gel manicure, Maria! 💅
        <span className="mt-1.5 grid grid-cols-2 gap-1 border-t border-black/[0.08] pt-1.5 text-center text-[10px] font-medium text-[#027eb5]">
          <span>Confirm</span>
          <span>Reschedule</span>
        </span>
      </div>
    </Stage>
  );
}

/* ── 4. Follow-ups and broadcasts ───────────────────────────────────────── */

export function FollowMock() {
  return (
    <Stage className="grid items-center gap-5 px-5 py-8 sm:grid-cols-[1fr_1.05fr] sm:px-8">
      <div className={cn("rounded-2xl bg-white p-4", FLOAT)}>
        <div className="flex items-center justify-between">
          <p className="text-[9.5px] font-semibold tracking-wide text-[#6b7280] uppercase">Broadcast</p>
          <span className="rounded-full bg-[#e0e7ff] px-2 py-0.5 text-[9px] font-semibold text-[#3730a3]">Scheduled</span>
        </div>
        <p className="mt-1 text-[13px] font-semibold text-[#111827]">Weekend brunch is back</p>
        <dl className="mt-3 flex flex-col gap-2 text-[10.5px]">
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Segment</dt>
            <dd className="font-medium text-[#111827]">Past diners · opted in</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Template</dt>
            <dd className="flex items-center gap-1 font-medium text-[#15803d]">
              <Tick /> Approved · Marketing
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Opted out</dt>
            <dd className="font-medium text-[#111827]">Skipped automatically</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Sends</dt>
            <dd className="font-medium text-[#111827]">Fri 10:00 AM</dd>
          </div>
        </dl>
        <div className="mt-3 flex items-center gap-1.5 border-t border-black/[0.06] pt-3">
          {["maria", "sam", "nina", "jordan", "mei"].map((w) => (
            <Face key={w} who={w} className="-ml-1.5 size-6 first:ml-0" ring />
          ))}
          <span className="ml-1 text-[10px] text-[#6b7280]">+ 1,204 contacts</span>
        </div>
      </div>

      <Phone logo={<BrandLogo kind="casa" className="size-[30px] text-[15px]" />} name="Casa Brava" time="10:04" unread={0} className="mx-auto w-[240px]" verifiedNotice={false}>
        <DayPill>Friday</DayPill>
        <Bubble
          from="out"
          time="10:00 AM"
          text={
            <>
              <Photo src="restaurant" className="-mx-[3px] mb-1.5 h-[100px] rounded-md" sizes="230px" />
              <b className="font-semibold">Weekend brunch is back 🍳</b>
              <br />
              Saturday and Sunday, 10 to 3. Want us to save you a table?
            </>
          }
          extra={<Buttons items={[{ label: "Book a table" }, { label: "See the menu", icon: "link" }, { label: "Stop promotions" }]} />}
        />
        <Bubble from="in" text="Book for 4 on Sunday 11:30!" time="10:04 AM" />
      </Phone>
    </Stage>
  );
}

/* ── Your CRM band ──────────────────────────────────────────────────────── */

export function CrmMock({ className }: { className?: string }) {
  const stages = [
    ["New", 12],
    ["Qualified", 7],
    ["Booked", 5],
    ["Won", 3],
  ] as const;
  return (
    <Stage className={cn("rounded-2xl px-4 py-8 sm:px-6", className)}>
      <InboxApp active={0} showContact={false} />
      <div className={cn("relative z-10 -mt-6 ml-auto w-[94%] rounded-2xl bg-white p-3 sm:w-[72%]", FLOAT)}>
        <div className="flex items-center justify-between">
          <p className="text-[9.5px] font-semibold tracking-wide text-[#6b7280] uppercase">Pipeline · this week</p>
          <span className="text-[9px] text-[#6b7280]">27 deals</span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {stages.map(([s, n], i) => (
            <div key={s} className={cn("rounded-lg px-2 py-1.5", i === 2 ? "bg-[#0000ff] text-white" : "bg-[#f3f4f6] text-[#111827]")}>
              <p className="text-[9px] opacity-75">{s}</p>
              <p className="text-[14px] leading-tight font-semibold">{n}</p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ── Handoff band ───────────────────────────────────────────────────────── */

export function HandoffMock({ className }: { className?: string }) {
  return (
    <Stage className={cn("rounded-2xl px-5 py-8 sm:px-8", className)}>
      <div className={cn("overflow-hidden rounded-xl bg-white", SHADOW)}>
        <div className="flex items-center gap-2 border-b border-black/[0.06] px-3 py-2">
          <span className="relative">
            <Face who="priya" className="size-8" />
            <ChannelDot className="absolute -right-0.5 -bottom-0.5 size-3" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[#111827]">Priya Shah</p>
            <p className="text-[9.5px] text-[#6b7280]">WhatsApp · assigned to Lucia</p>
          </div>
          <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[9.5px] font-semibold text-[#a16207]">Handed over</span>
        </div>
        <div className="flex flex-col gap-[5px] bg-[#efeae2] px-3 py-3" style={{ backgroundImage: DOODLE, backgroundSize: "120px 120px" }}>
          <Bubble from="in" text="My order arrived damaged. I want a refund and I'd rather talk to a person" time="10:52 PM" />
          <Bubble from="out" text="I'm so sorry, Priya. I'm passing you to Lucia from our team now, she already has your order details." time="10:52 PM" />
        </div>
        <div className="border-t border-black/[0.06] bg-[#fffbeb] px-3 py-2.5">
          <p className="flex items-center gap-1.5 text-[9.5px] font-semibold tracking-wide text-[#a16207] uppercase">
            <Bot className="size-3.5" /> Handoff summary for Lucia
          </p>
          <p className="mt-1 text-[10.5px] leading-snug text-[#422006]">
            Order #1042 arrived damaged. Customer wants a refund and asked for a person. Photo of the box received.
          </p>
        </div>
      </div>
      <div className={cn("relative z-10 -mt-3 ml-auto flex w-fit items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5", FLOAT)}>
        <Face who="lucia" className="size-8" />
        <span>
          <span className="block text-[11.5px] font-semibold text-[#111827]">Lucia joined the chat</span>
          <span className="block text-[9.5px] text-[#6b7280]">Full history attached</span>
        </span>
      </div>
    </Stage>
  );
}

/* ── Ads band ───────────────────────────────────────────────────────────── */

export function AdsMock({ className }: { className?: string }) {
  return (
    <Stage className={cn("flex min-h-[420px] items-center justify-center px-5 py-10 sm:px-10", className)}>
      {/* The ad, as it appears in a feed */}
      <div className={cn("absolute top-8 left-5 w-[210px] overflow-hidden rounded-2xl bg-white sm:left-10 sm:w-[230px]", SHADOW)}>
        <div className="flex items-center gap-2 px-3 py-2">
          <BrandLogo kind="vega" className="size-7" />
          <div className="leading-tight">
            <p className="text-[10.5px] font-semibold text-[#111827]">Vega Roofing</p>
            <p className="text-[8.5px] text-[#6b7280]">Sponsored · 🌐</p>
          </div>
        </div>
        <p className="px-3 pb-2 text-[9.5px] leading-snug text-[#111827]">Storm damage? Get a free roof inspection this week. Message us 👇</p>
        <Photo src="biz-contractors" className="h-[118px]" sizes="230px" />
        <div className="flex items-center justify-between gap-2 bg-[#f3f4f6] px-3 py-2">
          <div className="min-w-0 leading-tight">
            <p className="text-[8px] text-[#6b7280] uppercase">WhatsApp</p>
            <p className="truncate text-[10px] font-semibold text-[#111827]">Free roof inspection</p>
          </div>
          <span className="shrink-0 rounded-md bg-[#e4e6eb] px-2 py-1 text-[9px] font-semibold text-[#111827]">Send message</span>
        </div>
      </div>

      <Phone logo={<BrandLogo kind="vega" className="size-[30px]" />} name="Vega Roofing" time="23:03" className="relative z-10 mt-28 ml-auto w-[236px] sm:mt-8 sm:mr-2">
        <span className="mx-auto mb-0.5 flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[8.5px] text-[#54656f] shadow-[0_1px_0.5px_rgb(0_0_0/0.1)]">
          <Photo src="biz-contractors" className="size-5 rounded" sizes="20px" /> Started from an ad
        </span>
        <Bubble from="in" text="Hi, I saw your ad about the free inspection" time="11:02 PM" />
        <Bubble from="out" text="Hi! Happy to set that up 🙂 What's the address, and is it leaking right now?" time="11:02 PM" />
        <Bubble from="in" text="Kendall, small leak in the garage" time="11:03 PM" />
      </Phone>

      <div className={cn("absolute bottom-6 left-5 z-20 rounded-2xl bg-white px-3 py-2.5 sm:left-10", FLOAT)}>
        <span className="block text-[9px] font-semibold tracking-wide text-[#6b7280] uppercase">Lead source</span>
        <span className="block text-[11.5px] font-semibold text-[#111827]">Ad · Free roof inspection</span>
      </div>
    </Stage>
  );
}

/* ── Meta rules visuals ─────────────────────────────────────────────────── */

/** The 24-hour customer-service window, drawn as a timeline. */
export function WindowTimeline() {
  return (
    <div aria-hidden="true" className="rounded-2xl bg-white p-4 text-[#111827] sm:p-6">
      <div className="flex items-center gap-2">
        <Face who="maria" className="size-7" />
        <p className="text-[12px] font-semibold">Maria messages you · Tue 2:14 PM</p>
      </div>
      <div className="relative mt-5">
        <div className="flex h-3 overflow-hidden rounded-full">
          <span className="w-[62%] bg-[linear-gradient(90deg,#22c55e,#16a34a)]" />
          <span className="flex-1 bg-[repeating-linear-gradient(135deg,#e5e7eb_0_6px,#f3f4f6_6px_12px)]" />
        </div>
        <span className="absolute top-1/2 left-[62%] h-6 w-0.5 -translate-y-1/2 bg-[#111827]" />
        <div className="mt-2 flex justify-between gap-3 text-[10px] text-[#6b7280]">
          <span>Opens Tue 2:14 PM</span>
          <span className="text-right">Closes Wed 2:14 PM</span>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-[#f0fdf4] p-3 ring-1 ring-[#bbf7d0]">
          <p className="text-[11px] font-semibold text-[#15803d]">Inside the 24 hours</p>
          <p className="mt-1 text-[11px] leading-snug text-[#374151]">Your AI Employee and your team can reply freely: answers, photos, prices, booking links.</p>
        </div>
        <div className="rounded-xl bg-[#f9fafb] p-3 ring-1 ring-black/[0.06]">
          <p className="text-[11px] font-semibold text-[#374151]">After the 24 hours</p>
          <p className="mt-1 text-[11px] leading-snug text-[#374151]">Only a Meta-approved template can start the chat again. Each new message from Maria opens a fresh window.</p>
        </div>
      </div>
    </div>
  );
}

/** A template as it sits in review. */
export function TemplateCard() {
  return (
    <div aria-hidden="true" className="rounded-2xl bg-white p-4 text-[#111827]">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] font-semibold">appointment_reminder</p>
        <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[9.5px] font-semibold text-[#15803d]">
          <Tick /> Approved
        </span>
      </div>
      <p className="mt-1 text-[9.5px] text-[#6b7280]">Category: Utility · Language: English (US)</p>
      <div className="mt-3 rounded-[10px] rounded-tr-none bg-[#d9fdd3] px-2.5 py-2 text-[10.5px] leading-snug">
        Hi {"{{1}}"}, see you {"{{2}}"} at {"{{3}}"} for your {"{{4}}"}. Reply to confirm or reschedule.
      </div>
      <p className="mt-2 text-[9.5px] text-[#6b7280]">Variables filled in for each customer when it is sent.</p>
    </div>
  );
}

/** How an opt-in looks on a website form. */
export function OptInCard() {
  return (
    <div aria-hidden="true" className="rounded-2xl bg-white p-4 text-[#111827]">
      <p className="text-[11px] font-semibold">Book your appointment</p>
      <div className="mt-2 flex flex-col gap-1.5">
        <span className="rounded-md bg-[#f3f4f6] px-2 py-1.5 text-[10px] text-[#6b7280]">Maria Lopez</span>
        <span className="rounded-md bg-[#f3f4f6] px-2 py-1.5 text-[10px] text-[#6b7280]">+1 (305) 555-0148</span>
      </div>
      <label className="mt-2.5 flex items-start gap-2 text-[10px] leading-snug text-[#374151]">
        <span className="mt-px flex size-3.5 shrink-0 items-center justify-center rounded bg-[#0000ff] text-white">
          <Tick className="size-2.5" />
        </span>
        Yes, Lumière Nail Studio can message me on WhatsApp about my bookings and offers. I can reply STOP at any time.
      </label>
    </div>
  );
}

/* ── Related ────────────────────────────────────────────────────────────── */

const RELATED: Record<string, { src: string; tag: string }> = {
  chatbot: { src: "care-laptop", tag: "Website chat" },
  automations: { src: "biz-kitchen", tag: "Automations" },
  voice: { src: "care-tablet", tag: "Voice agent" },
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
