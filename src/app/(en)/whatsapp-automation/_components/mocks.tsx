import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Premium mockups for /whatsapp-automation (2026-12-22).
 *
 * Same bar as /custom-development (Edgar: "premium, not empty or basic"):
 * layered composites on a blue gradient stage: a phone with a WhatsApp-style
 * chat, the ConvoAI inbox/CRM behind or beside it, and floating cards with
 * real depth. Real stock photos from /public/mock (see CREDITS.md).
 *
 * Every business (Lumière Nail Studio, Vega Roofing, Casa Brava) and every
 * customer is a FICTIONAL example, never presented as a client. No WhatsApp
 * or Meta logo is drawn: the chat is styled as a messaging app, nothing more.
 * Features shown are only real ConvoAI ones (see _content.ts header).
 */

/* ── Shared chrome ──────────────────────────────────────────────────────── */

const SHADOW = "shadow-[0_30px_70px_-15px_rgb(0_0_30/0.75),0_8px_20px_-8px_rgb(0_0_30/0.5)]";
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

export function Tick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-3", className)} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 10.5 3 3 7-7" />
    </svg>
  );
}

/** Double read-receipt ticks. */
function Read() {
  return (
    <svg viewBox="0 0 18 11" className="inline size-[13px] text-[#53bdeb]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m1 6 3 3 6-7M7 8.5l.5.5 6-7" />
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

/* ── Phone + chat ───────────────────────────────────────────────────────── */

export type Msg = { from: "in" | "out"; text: React.ReactNode; time: string; extra?: React.ReactNode };

export function Phone({
  name,
  avatar,
  status = "AI Employee · online",
  children,
  className,
}: {
  name: string;
  avatar: { letter: string; color: string };
  status?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative rounded-[2.2rem] bg-[#0b0f1a] p-[7px] ring-1 ring-white/15", SHADOW, className)}>
      <div className="overflow-hidden rounded-[1.8rem] bg-[#efeae2]">
        {/* Header */}
        <div className="flex items-center gap-2 bg-[#0b6e5a] px-3 pt-4 pb-2.5 text-white">
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 opacity-90" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          <Avatar letter={avatar.letter} color={avatar.color} size="size-7" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[12px] font-semibold">{name}</p>
            <p className="truncate text-[9.5px] text-white/80">{status}</p>
          </div>
        </div>
        {/* Chat */}
        <div className="flex flex-col gap-1.5 px-2.5 py-3 [background-image:radial-gradient(rgb(0_0_0/0.035)_1px,transparent_1px)] [background-size:12px_12px]">
          {children}
        </div>
        {/* Composer */}
        <div className="flex items-center gap-2 bg-[#f0f2f5] px-2.5 py-2">
          <span className="flex-1 rounded-full bg-white px-3 py-1.5 text-[10px] text-[#8696a0]">Message</span>
          <span className="flex size-7 items-center justify-center rounded-full bg-[#0b6e5a] text-white">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
              <path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Bubble({ from, text, time, extra }: Msg) {
  const out = from === "out";
  return (
    <div className={cn("flex", out ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[84%] rounded-lg px-2 pt-1.5 pb-1 text-[10.5px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]",
          out ? "rounded-tr-sm bg-[#d9fdd3]" : "rounded-tl-sm bg-white",
        )}
      >
        <span>{text}</span>
        {extra}
        <span className="ml-2 inline-flex translate-y-0.5 items-center gap-0.5 float-right pl-1 text-[8.5px] text-[#667781]">
          {time}
          {out && <Read />}
        </span>
      </div>
    </div>
  );
}

function DayPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="mx-auto rounded-md bg-white/90 px-2 py-0.5 text-[8.5px] font-medium text-[#54656f] shadow-[0_1px_0.5px_rgb(0_0_0/0.1)]">
      {children}
    </span>
  );
}

/** Quick-reply buttons under a template / interactive message. */
function Buttons({ items }: { items: string[] }) {
  return (
    <span className="mt-1.5 -mx-2 -mb-1 block border-t border-black/[0.07]">
      {items.map((b) => (
        <span key={b} className="block border-b border-black/[0.05] py-1 text-center text-[10px] font-medium text-[#027eb5] last:border-b-0">
          {b}
        </span>
      ))}
    </span>
  );
}

/* ── 1. Answers every message ───────────────────────────────────────────── */

export function AnswerMock() {
  return (
    <Stage className="flex items-center justify-center px-5 py-8 sm:px-8">
      {/* Behind: the salon */}
      <div className={cn("absolute top-8 left-6 hidden w-[46%] overflow-hidden rounded-2xl bg-white sm:block", SHADOW)}>
        <Photo src="biz-salon" className="h-[150px]" sizes="260px" />
        <div className="p-3">
          <p className="text-[12px] font-semibold text-[#111827]">Lumière Nail Studio</p>
          <p className="text-[10px] text-[#6b7280]">Closed now · opens 9:00 AM</p>
          <div className="mt-2 flex gap-1.5">
            {["Gel", "Acrylic", "Pedicure"].map((t) => (
              <span key={t} className="rounded-full bg-[#f3f4f6] px-2 py-0.5 text-[9.5px] text-[#374151]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Phone name="Lumière Nail Studio" avatar={{ letter: "L", color: "#be185d" }} className="relative z-10 w-[260px] sm:ml-[38%]">
        <DayPill>Today</DayPill>
        <Bubble from="in" text="Hi! how much is a gel manicure? and do you have anything Saturday?" time="11:47 PM" />
        <Bubble from="out" text="Hi Maria! A gel manicure is $45 and takes about an hour 💅" time="11:47 PM" />
        <Bubble
          from="out"
          text="Saturday I have 10:00 AM or 1:30 PM. Want me to book one for you?"
          time="11:47 PM"
          extra={<Buttons items={["10:00 AM", "1:30 PM"]} />}
        />
        <Bubble from="in" text="10am please!" time="11:48 PM" />
      </Phone>

      {/* Floating: answered while closed */}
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
    <Stage className="flex flex-col justify-center gap-0 px-5 py-8">
      <div className="rounded-xl bg-white px-3 py-2 text-[10.5px] text-[#111b21] shadow-md sm:mr-10">
        <span className="text-[9px] font-semibold text-[#0b6e5a]">Daniel · WhatsApp</span>
        <p>Got a leak over the kitchen after the storm, I&apos;m in Coral Gables. Can someone come this week?</p>
      </div>
      <div className={cn("relative z-10 -mt-1 ml-auto w-[92%] rounded-2xl bg-white p-3.5", FLOAT)}>
        <div className="flex items-center gap-2.5">
          <Avatar letter="D" color="#0369a1" size="size-9" />
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-semibold text-[#111827]">Daniel Ortiz</p>
            <p className="text-[10px] text-[#6b7280]">New contact · saved by AI Employee</p>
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
  return (
    <Stage className="flex flex-col justify-center px-5 py-8">
      <div className={cn("rounded-2xl bg-white p-3.5", FLOAT)}>
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold text-[#111827]">Saturday, Jan 9</p>
          <span className="text-[9.5px] text-[#6b7280]">Agenda</span>
        </div>
        <div className="mt-2.5 flex flex-col gap-1.5">
          <div className="flex items-center gap-2 rounded-lg bg-[#f9fafb] px-2.5 py-1.5 text-[10px] text-[#6b7280]">
            <span className="w-12 shrink-0">9:00</span> Ana · Pedicure
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#0000ff] px-2.5 py-1.5 text-[10px] text-white shadow-[0_8px_20px_-8px_rgb(0_0_255/0.7)]">
            <span className="w-12 shrink-0 font-semibold">10:00</span>
            <span className="flex-1 font-semibold">Maria · Gel manicure</span>
            <Tick className="size-3" />
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#f9fafb] px-2.5 py-1.5 text-[10px] text-[#6b7280]">
            <span className="w-12 shrink-0">1:30</span> Open
          </div>
        </div>
      </div>
      <div className="relative z-10 -mt-2 mr-auto w-[88%] rounded-xl rounded-tl-sm bg-[#d9fdd3] px-2.5 py-2 text-[10.5px] leading-snug text-[#111b21] shadow-lg">
        <span className="block text-[9px] font-semibold text-[#0b6e5a]">Reminder · Friday 6:00 PM</span>
        See you tomorrow at 10:00 AM for your gel manicure, Maria! Reply 1 to confirm or 2 to reschedule.
      </div>
    </Stage>
  );
}

/* ── 4. Follow-ups and broadcasts ───────────────────────────────────────── */

export function FollowMock() {
  return (
    <Stage className="grid items-center gap-5 px-5 py-8 sm:grid-cols-[1fr_1.1fr] sm:px-8">
      {/* Campaign */}
      <div className={cn("rounded-2xl bg-white p-4", FLOAT)}>
        <p className="text-[9.5px] font-semibold tracking-wide text-[#6b7280] uppercase">Broadcast · scheduled</p>
        <p className="mt-1 text-[13px] font-semibold text-[#111827]">Weekend brunch is back</p>
        <dl className="mt-3 flex flex-col gap-2 text-[10.5px]">
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Segment</dt>
            <dd className="font-medium text-[#111827]">Past diners · 30 days</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Template</dt>
            <dd className="flex items-center gap-1 font-medium text-[#15803d]">
              <Tick /> Approved
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Opted out</dt>
            <dd className="font-medium text-[#111827]">Skipped</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#6b7280]">Sends</dt>
            <dd className="font-medium text-[#111827]">Fri 10:00 AM</dd>
          </div>
        </dl>
        <div className="mt-3 border-t border-black/[0.06] pt-3">
          <p className="text-[9.5px] font-semibold tracking-wide text-[#6b7280] uppercase">Follow-up</p>
          <p className="mt-1 text-[10.5px] text-[#111827]">Quote not answered → chase after 3 days</p>
        </div>
      </div>

      {/* What the customer sees */}
      <Phone name="Casa Brava" avatar={{ letter: "C", color: "#c2410c" }} status="Business account" className="mx-auto w-[240px]">
        <DayPill>Friday</DayPill>
        <Bubble
          from="out"
          time="10:00 AM"
          text={
            <>
              <Photo src="restaurant" className="-mx-1 mb-1.5 h-[96px] rounded-md" sizes="230px" />
              <b className="font-semibold">Weekend brunch is back 🍳</b>
              <br />
              Saturday and Sunday, 10 to 3. Want us to save you a table?
            </>
          }
          extra={<Buttons items={["Book a table", "See the menu"]} />}
        />
        <Bubble from="in" text="Book for 4 on Sunday 11:30!" time="10:04 AM" />
      </Phone>
    </Stage>
  );
}

/* ── Your CRM: inbox + contact ──────────────────────────────────────────── */

export function CrmMock({ className }: { className?: string }) {
  const chats = [
    { n: "Maria Lopez", m: "10am please!", c: "#be185d", tag: "Booked", tc: "bg-[#dcfce7] text-[#15803d]", active: true },
    { n: "Daniel Ortiz", m: "Can someone come this week?", c: "#0369a1", tag: "Hot", tc: "bg-[#fee2e2] text-[#b91c1c]" },
    { n: "Sam K.", m: "What's your return policy?", c: "#7c3aed", tag: "Answered", tc: "bg-[#eef2ff] text-[#3730a3]" },
    { n: "Priya R.", m: "Can I talk to a person?", c: "#ca8a04", tag: "Handoff", tc: "bg-[#fef3c7] text-[#a16207]" },
  ];
  const stages = [
    ["New", 12],
    ["Qualified", 7],
    ["Booked", 5],
    ["Won", 3],
  ] as const;
  return (
    <Stage className={cn("rounded-2xl px-4 py-8 sm:px-8", className)}>
      <div className={cn("overflow-hidden rounded-xl bg-white", SHADOW)}>
        <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#f8fafc] px-3 py-2">
          <span className="text-[11px] font-semibold text-[#111827]">Inbox · WhatsApp</span>
          <span className="flex items-center gap-1 text-[9.5px] text-[#15803d]">
            <span className="size-1.5 rounded-full bg-[#22c55e]" /> AI Employee on
          </span>
        </div>
        <div className="grid sm:grid-cols-[1fr_1fr]">
          <ul className="border-black/[0.06] sm:border-r">
            {chats.map((c) => (
              <li key={c.n} className={cn("flex items-center gap-2 border-b border-black/[0.04] px-3 py-2", c.active && "bg-[#eef2ff]")}>
                <Avatar letter={c.n[0]} color={c.c} size="size-7" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-[#111827]">{c.n}</p>
                  <p className="truncate text-[10px] text-[#6b7280]">{c.m}</p>
                </div>
                <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold", c.tc)}>{c.tag}</span>
              </li>
            ))}
          </ul>
          <div className="hidden p-3 sm:block">
            <div className="flex items-center gap-2">
              <Avatar letter="M" color="#be185d" size="size-9" />
              <div>
                <p className="text-[12px] font-semibold text-[#111827]">Maria Lopez</p>
                <p className="text-[9.5px] text-[#6b7280]">+1 305 ··· ·· 18 · since today</p>
              </div>
            </div>
            <dl className="mt-3 flex flex-col gap-1.5 text-[10px]">
              {[
                ["Service", "Gel manicure"],
                ["Booked", "Sat 10:00 AM"],
                ["Lead score", "92"],
                ["Window", "Open · 22h left"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2">
                  <dt className="text-[#6b7280]">{k}</dt>
                  <dd className="font-medium text-[#111827]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Floating pipeline */}
      <div className={cn("relative z-10 -mt-3 ml-auto w-[94%] rounded-2xl bg-white p-3 sm:w-[78%]", FLOAT)}>
        <p className="text-[9.5px] font-semibold tracking-wide text-[#6b7280] uppercase">Pipeline</p>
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

/* ── Handoff ────────────────────────────────────────────────────────────── */

export function HandoffMock({ className }: { className?: string }) {
  return (
    <Stage className={cn("rounded-2xl px-5 py-8 sm:px-8", className)}>
      <div className={cn("overflow-hidden rounded-xl bg-white", SHADOW)}>
        <div className="flex items-center gap-2 border-b border-black/[0.06] px-3 py-2">
          <Avatar letter="P" color="#ca8a04" size="size-7" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[#111827]">Priya R.</p>
            <p className="text-[9.5px] text-[#6b7280]">WhatsApp · assigned to you</p>
          </div>
          <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[9.5px] font-semibold text-[#a16207]">Handed over</span>
        </div>
        <div className="flex flex-col gap-1.5 bg-[#efeae2] px-3 py-3">
          <Bubble from="in" text="My order arrived damaged, I want a refund and I'd rather talk to a person" time="3:12 PM" />
          <Bubble from="out" text="I'm sorry about that, Priya. I'm passing you to Lucia from our team now, she has your order details." time="3:12 PM" />
        </div>
        <div className="border-t border-black/[0.06] bg-[#fffbeb] px-3 py-2.5">
          <p className="flex items-center gap-1.5 text-[9.5px] font-semibold tracking-wide text-[#a16207] uppercase">
            <Bot className="size-3.5" /> Handoff summary
          </p>
          <p className="mt-1 text-[10.5px] leading-snug text-[#422006]">
            Order #1042 arrived damaged. Customer wants a refund and asked for a person. Photo of the box received.
          </p>
        </div>
      </div>
      <div className={cn("relative z-10 -mt-3 ml-auto flex w-fit items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5", FLOAT)}>
        <Avatar letter="L" color="#0f766e" size="size-8" />
        <span>
          <span className="block text-[11.5px] font-semibold text-[#111827]">Lucia joined the chat</span>
          <span className="block text-[9.5px] text-[#6b7280]">Full history attached</span>
        </span>
      </div>
    </Stage>
  );
}

/* ── Ads ────────────────────────────────────────────────────────────────── */

export function AdsMock({ className }: { className?: string }) {
  return (
    <Stage className={cn("flex min-h-[380px] items-center justify-center px-5 py-10 sm:px-10", className)}>
      {/* The ad */}
      <div className={cn("absolute top-8 left-5 w-[200px] overflow-hidden rounded-2xl bg-white sm:left-10 sm:w-[220px]", SHADOW)}>
        <div className="flex items-center gap-2 px-3 py-2">
          <Avatar letter="V" color="#1d4ed8" size="size-6" />
          <div className="leading-tight">
            <p className="text-[10.5px] font-semibold text-[#111827]">Vega Roofing</p>
            <p className="text-[8.5px] text-[#6b7280]">Sponsored</p>
          </div>
        </div>
        <Photo src="biz-contractors" className="h-[110px]" sizes="220px" />
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <p className="text-[10px] font-medium text-[#111827]">Free roof inspection</p>
          <span className="shrink-0 rounded-md bg-[#0b6e5a] px-2 py-1 text-[9px] font-semibold text-white">Send message</span>
        </div>
      </div>

      <Phone name="Vega Roofing" avatar={{ letter: "V", color: "#1d4ed8" }} className="relative z-10 mt-24 ml-auto w-[230px] sm:mt-10 sm:mr-4">
        <Bubble from="in" text="Hi, I saw your ad about the free inspection" time="11:02 PM" />
        <Bubble from="out" text="Hi! Happy to set that up. What's your address, and is the roof leaking right now?" time="11:02 PM" />
        <Bubble from="in" text="Kendall, small leak in the garage" time="11:03 PM" />
      </Phone>

      <div className={cn("absolute bottom-6 left-5 z-20 rounded-2xl bg-white px-3 py-2.5 sm:left-10", FLOAT)}>
        <span className="block text-[9px] font-semibold tracking-wide text-[#6b7280] uppercase">Source</span>
        <span className="block text-[11.5px] font-semibold text-[#111827]">Ad · Free roof inspection</span>
      </div>
    </Stage>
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
