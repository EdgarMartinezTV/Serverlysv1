import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Small pieces of realistic UI still used on /whatsapp-automation after the
 * third pass (Hostinger layout): real stock faces (/public/mock/avatar-*.jpg,
 * CREDITS.md), the 24-hour window timeline, a template in review, a website
 * opt-in, and the related-guide photos. Every name is fictional.
 */

export function Face({ who, className, ring = false }: { who: string; className?: string; ring?: boolean }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden rounded-full bg-[#e5e7eb]", ring && "ring-2 ring-white", className ?? "size-8")}>
      <Image src={`/mock/avatar-${who}.jpg`} alt="" fill sizes="64px" className="object-cover" />
    </span>
  );
}

/** Fictional business logos, drawn as a business would upload them. */

export function Tick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-3", className)} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 10.5 3 3 7-7" />
    </svg>
  );
}

/** Blue double read-receipt. */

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
