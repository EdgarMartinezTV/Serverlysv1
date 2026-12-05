"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Before/after drag comparison (2026-12-05). The same roofing company twice:
 * a typical template site on the left, the same business designed around the
 * call and the quote on the right. Both are drawn in code for the page's demo
 * company; neither is a real client's site.
 *
 * Accessible: the handle is a native range input (arrow keys, screen readers
 * announce the percentage); dragging anywhere on the frame also works.
 */

const ORANGE = "#c2410c";

function Template() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#f3f1ec] font-serif text-[#3b3b3b]">
      <div className="flex items-center justify-between bg-[#2f3e4e] px-5 py-3 text-[11px] text-white/85">
        <span className="font-semibold">RIDGELINE ROOFING LLC</span>
        <span className="flex gap-3">
          <span>Home</span>
          <span>About Us</span>
          <span>Gallery</span>
          <span>Links</span>
        </span>
      </div>
      <div className="relative h-[38%] shrink-0 overflow-hidden">
        <Image src="/industries/roofing/photo-2.webp" alt="" fill sizes="700px" className="object-cover opacity-80 grayscale-[35%]" />
        <p className="absolute inset-0 grid place-items-center text-center text-[22px] text-white [text-shadow:0_2px_6px_rgb(0_0_0/0.6)]">
          Welcome to Our Website!
        </p>
      </div>
      <div className="flex-1 px-6 py-4 text-[11.5px] leading-relaxed">
        <p className="text-[15px] text-[#2f3e4e]">About Our Company</p>
        <p className="mt-1.5">
          Ridgeline Roofing LLC has been proudly serving our community. We are a family owned and operated business committed to
          quality, integrity and customer satisfaction. We offer a wide variety of services for residential and commercial customers.
          Please browse our website to learn more about what we do and feel free to contact us with any questions you may have.
        </p>
        <p className="mt-2 text-[#8b8b8b]">Click here to see our gallery &raquo;</p>
      </div>
      <div className="bg-[#2f3e4e] px-5 py-2 text-[9px] text-white/60">
        © Ridgeline Roofing LLC · Contact: info@ridgelineroofing.com · 555-014-2290
      </div>
    </div>
  );
}

function Converting() {
  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[#1c1917]">
      <div className="flex items-center justify-between px-5 py-3 text-[11px]">
        <span className="flex items-center gap-1.5 font-bold">
          <span className="grid size-4 place-items-center rounded-[4px]" style={{ background: ORANGE }}>
            <svg viewBox="0 0 16 16" className="size-2.5" fill="#fff"><path d="M8 2 1 8h2v6h4v-4h2v4h4V8h2Z" /></svg>
          </span>
          Ridgeline Roofing
        </span>
        <span className="flex items-center gap-3 text-[#57534e]">
          <span className="hidden sm:inline">Roof repair</span>
          <span className="hidden sm:inline">Replacement</span>
          <span className="rounded-full px-2.5 py-1 font-semibold text-white" style={{ background: ORANGE }}>
            Call (555) 014-2290
          </span>
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.2fr_1fr] gap-4 px-5 pb-4">
        <div className="relative overflow-hidden rounded-xl">
          <Image src="/industries/roofing/hero.webp" alt="" fill sizes="420px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-[9px] font-semibold tracking-[0.14em] text-[#fdba74] uppercase">Serving Springfield &amp; 12 nearby towns</p>
            <p className="mt-1 text-[21px] leading-[1.05] font-semibold tracking-[-0.02em]">Roof leaks fixed right, the first time.</p>
            <p className="mt-1.5 text-[10.5px] text-white/80">Free inspection and a written quote, usually within the week.</p>
          </div>
        </div>
        <div className="flex flex-col rounded-xl bg-[#faf7f5] p-3.5 ring-1 ring-black/[0.06]">
          <p className="text-[12.5px] font-semibold">Get a free quote</p>
          <p className="text-[9.5px] text-[#78716c]">Three fields. We call you back.</p>
          {["Your name", "Phone", "What’s going on with the roof?"].map((f) => (
            <span key={f} className="mt-2 rounded-md bg-white px-2.5 py-2 text-[10px] text-[#a8a29e] ring-1 ring-black/[0.08]">
              {f}
            </span>
          ))}
          <span className="mt-auto rounded-md py-2 text-center text-[11px] font-semibold text-white" style={{ background: ORANGE }}>
            Request my quote
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 border-t border-black/[0.06] px-5 py-2.5 text-[9.5px] font-semibold text-[#57534e]">
        <span>✓ Licensed &amp; insured</span>
        <span>✓ Written quotes</span>
        <span>✓ Photos of every job</span>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  const [pos, setPos] = useState(40);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromX = useCallback((clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  return (
    <div>
      <div
        ref={frame}
        className="relative aspect-[4/5] w-full touch-pan-y overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-40px_rgb(11_21_48/0.55)] ring-1 ring-black/[0.08] select-none sm:aspect-[16/10]"
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as Element).setPointerCapture?.(e.pointerId);
          fromX(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromX(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <div aria-hidden="true" className="absolute inset-0">
          <Converting />
        </div>
        <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Template />
        </div>

        <span aria-hidden="true" className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
          Typical template site
        </span>
        <span aria-hidden="true" className="absolute right-3 bottom-3 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white">
          Designed to bring in work
        </span>

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <span className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.15)]" />
          <span className="absolute top-1/2 left-0 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0b1530] shadow-[0_8px_24px_rgb(0_0_0/0.3)]">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare a template website with a website designed to bring in work"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className={cn("mt-3 text-center text-[13px] text-[#5b6472]")}>
        Drag to compare. Same business, same photos: one site describes the company, the other asks for the job.
      </p>
    </div>
  );
}
