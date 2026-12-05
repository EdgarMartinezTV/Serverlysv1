"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Hero showcase for /website-design (2026-12-05): one browser window that
 * walks through the three things a client actually sees from us, in order:
 *
 *   1. Wireframe  — the page plan, laid out around the call/quote action
 *   2. Design     — the approved custom homepage
 *   3. Live       — launched, with the enquiry the page was designed to get
 *
 * The client is the page's demo company (Ridgeline Roofing, also used by
 * ./mocks.tsx), labelled "Example design" on screen. The enquiry toast is an
 * illustration of what the page is FOR, not a result we claim.
 *
 * Decorative (aria-hidden): the hero copy carries the meaning. It cycles on a
 * timer, pauses on hover, and holds on the finished design under
 * prefers-reduced-motion. The H1 beside it stays the LCP element, so nothing
 * here delays first paint.
 */

const STAGES = [
  { key: "wire", label: "Wireframe", note: "Planned around one action: the call" },
  { key: "design", label: "Design", note: "Your custom homepage, approved by you" },
  { key: "live", label: "Live", note: "Launched, measured from day one" },
] as const;

type StageKey = (typeof STAGES)[number]["key"];

const ORANGE = "#c2410c";

function Bar({ className }: { className?: string }) {
  return <span className={cn("block rounded-full bg-[#dfe3ea]", className)} />;
}

function Wireframe() {
  return (
    <div className="grid h-full grid-cols-[1.15fr_1fr] gap-4 p-5">
      <div className="flex flex-col justify-center gap-2.5">
        <Bar className="h-2 w-16" />
        <Bar className="h-5 w-[92%] bg-[#c9cfd9]" />
        <Bar className="h-5 w-[70%] bg-[#c9cfd9]" />
        <Bar className="mt-1 h-2 w-[85%]" />
        <Bar className="h-2 w-[60%]" />
        <div className="mt-3 flex gap-2">
          <span className="flex h-8 w-28 items-center justify-center rounded-md border-2 border-dashed border-[#0000ff]/60 text-[9px] font-semibold tracking-wide text-[#0000ff] uppercase">
            Call button
          </span>
          <span className="h-8 w-20 rounded-md border-2 border-dashed border-[#c9cfd9]" />
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-lg border-2 border-dashed border-[#c9cfd9] p-3">
        <span className="text-[9px] font-semibold tracking-wide text-[#8a93a3] uppercase">Quote form · 3 fields</span>
        <Bar className="h-6 w-full rounded-md bg-[#eef1f5]" />
        <Bar className="h-6 w-full rounded-md bg-[#eef1f5]" />
        <Bar className="h-6 w-full rounded-md bg-[#eef1f5]" />
        <span className="mt-auto h-7 rounded-md border-2 border-dashed border-[#0000ff]/60" />
      </div>
      <div className="col-span-2 grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-1.5 rounded-lg border-2 border-dashed border-[#dfe3ea] p-2.5">
            <Bar className="h-8 w-full rounded-md bg-[#eef1f5]" />
            <Bar className="h-2 w-[70%]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Designed({ live }: { live: boolean }) {
  return (
    <div className="relative h-full overflow-hidden">
      <Image
        src="/industries/roofing/hero.webp"
        alt=""
        fill
        sizes="(min-width: 1024px) 560px, 92vw"
        className="object-cover object-[50%_40%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(18_12_8/0.92)_0%,rgb(18_12_8/0.7)_48%,rgb(18_12_8/0.15)_100%)]" />
      <div className="relative flex h-full flex-col p-5 text-white">
        <div className="flex items-center justify-between text-[10px]">
          <span className="flex items-center gap-1.5 font-bold tracking-tight">
            <span className="grid size-4 place-items-center rounded-[4px]" style={{ background: ORANGE }}>
              <svg viewBox="0 0 16 16" className="size-2.5" fill="#fff"><path d="M8 2 1 8h2v6h4v-4h2v4h4V8h2Z" /></svg>
            </span>
            Ridgeline Roofing
          </span>
          <span className="hidden gap-3 text-white/75 sm:flex">
            <span>Services</span>
            <span>Areas</span>
            <span>Reviews</span>
          </span>
          <span className="rounded-full px-2 py-1 font-semibold" style={{ background: ORANGE }}>
            (555) 014-2290
          </span>
        </div>
        <div className="mt-auto max-w-[62%] pb-1">
          <p className="text-[9px] font-semibold tracking-[0.14em] text-[#fdba74] uppercase">Roof repair · Same-week inspections</p>
          <p className="mt-1.5 text-[22px] leading-[1.05] font-semibold tracking-[-0.02em] sm:text-[26px]">
            Leaks fixed right, the first time.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-semibold">
            <span className="rounded-md px-3 py-2" style={{ background: ORANGE }}>
              Call for a free quote
            </span>
            <span className="rounded-md bg-white/15 px-3 py-2 ring-1 ring-white/30 backdrop-blur">Get a quote online</span>
          </div>
        </div>
      </div>
      {live && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 22 }}
          className="absolute top-12 right-3 w-[180px] rounded-xl bg-white p-2.5 text-[#0b1530] shadow-[0_18px_40px_-10px_rgb(0_0_0/0.5)]"
        >
          <p className="flex items-center gap-1.5 text-[9px] font-semibold text-emerald-600">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            New quote request
          </p>
          <p className="mt-1 text-[11px] leading-tight font-semibold">Roof leak over the kitchen</p>
          <p className="text-[9.5px] text-[#5b6472]">From the homepage form · just now</p>
        </motion.div>
      )}
    </div>
  );
}

export function BuildStage() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(reduce ? 1 : 0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % STAGES.length), i === 2 ? 4200 : 2800);
    return () => window.clearTimeout(id);
  }, [i, paused, reduce]);

  const stage: StageKey = STAGES[i].key;

  return (
    <div
      aria-hidden="true"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* glow */}
      <div className="pointer-events-none absolute -inset-10 rounded-[48px] bg-[radial-gradient(closest-side,rgb(31_85_255/0.55),transparent)] blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl bg-white shadow-[0_40px_120px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10">
        <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#f6f7f9] px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="mx-auto flex min-w-0 max-w-[70%] flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-white px-3 py-1 text-[11px] text-[#5f6368] ring-1 ring-black/[0.06]">
            {stage === "live" && (
              <svg viewBox="0 0 16 16" className="size-3 shrink-0 text-emerald-600" fill="currentColor"><path d="M8 1a4 4 0 0 0-4 4v2H3v8h10V7h-1V5a4 4 0 0 0-4-4Zm-2 6V5a2 2 0 1 1 4 0v2Z" /></svg>
            )}
            {stage === "live" ? "ridgelineroofing.com" : "staging · ridgeline"}
          </span>
          <span className="w-[46px] text-right text-[10px] font-semibold text-[#8a93a3]">Example design</span>
        </div>

        <div className="relative aspect-[16/10.5]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={stage === "wire" ? "wire" : "site"}
              initial={{ opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(6px)" }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 bg-white"
            >
              {stage === "wire" ? <Wireframe /> : <Designed live={stage === "live"} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* stage rail */}
      <ol className="relative mt-5 grid grid-cols-3 gap-2">
        {STAGES.map((s, n) => (
          <li key={s.key}>
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setI(n)}
              className="w-full text-left"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-white/15">
                <motion.span
                  key={`${s.key}-${i}`}
                  className="block h-full rounded-full bg-white"
                  initial={{ width: n < i ? "100%" : "0%" }}
                  animate={{ width: n <= i ? "100%" : "0%" }}
                  transition={{ duration: n === i && !reduce ? (i === 2 ? 4.2 : 2.8) : 0, ease: "linear" }}
                />
              </span>
              <span className={cn("mt-2 block text-[12px] font-semibold", n === i ? "text-white" : "text-white/50")}>
                {String(n + 1).padStart(2, "0")} · {s.label}
              </span>
              <span className={cn("hidden text-[11px] leading-snug sm:block", n === i ? "text-white/70" : "text-white/35")}>{s.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
