"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * "Anatomy of a page that brings in work" (2026-12-05). A phone stays pinned
 * while the six design decisions scroll past; the part of the phone each one
 * describes lights up. Every item is something we design on every plan — no
 * statistic, no result claim.
 *
 * Without JS (or before hydration) the list is plain readable text and the
 * phone shows the finished page; the highlight is progressive enhancement.
 */

export const ANATOMY = [
  {
    key: "headline",
    title: "A headline that says what you do, and where",
    body: "Visitors decide in seconds whether they are in the right place. The first line names the job and the area, in the words your customers search with.",
  },
  {
    key: "call",
    title: "The call button in thumb reach",
    body: "Most visitors arrive on a phone. Tap-to-call sits at the top of every page and follows the thumb, so calling you is one tap from anywhere.",
  },
  {
    key: "form",
    title: "A quote form short enough to finish",
    body: "Name, phone, what they need. Every extra field loses people, so we ask only what you need to call them back.",
  },
  {
    key: "proof",
    title: "Proof where doubts appear",
    body: "Your licences, guarantees, real reviews and job photos placed right beside the ask, not buried on an About page.",
  },
  {
    key: "services",
    title: "One page per service and area",
    body: "Each service and town gets its own page, so Google can match it to the search and the visitor lands on exactly what they wanted.",
  },
  {
    key: "speed",
    title: "Fast on a phone signal",
    body: "Compressed images, lean code and good hosting. A page that loads fast keeps the visitor you paid to bring in.",
  },
] as const;

type Key = (typeof ANATOMY)[number]["key"];

const ORANGE = "#c2410c";

function Zone({ on, children, className }: { on: boolean | null; children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-lg transition-all duration-500",
        on === true && "z-10 scale-[1.03] ring-2 ring-[#1f55ff] ring-offset-2 ring-offset-white",
        on === false && "opacity-[0.55]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Phone({ active }: { active: Key | null }) {
  const on = (k: Key) => (active === null ? null : active === k);
  return (
    <div aria-hidden="true" className="relative mx-auto w-[290px] rounded-[44px] bg-[#0b1530] p-3 shadow-[0_50px_100px_-30px_rgb(11_21_48/0.6)]">
      <div className="absolute top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-[#0b1530]" />
      <div className="relative flex h-[590px] flex-col gap-2.5 overflow-hidden rounded-[34px] bg-white px-3 pt-8 pb-3 text-[#1c1917]">
        <div className="flex items-center justify-between px-1 text-[10px]">
          <span className="flex items-center gap-1 font-bold">
            <span className="size-3 rounded-[3px]" style={{ background: ORANGE }} /> Ridgeline
          </span>
          <Zone on={on("call")} className="rounded-full">
            <span className="flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold text-white" style={{ background: ORANGE }}>
              <svg viewBox="0 0 24 24" className="size-3" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z" /></svg>
              Call now
            </span>
          </Zone>
        </div>

        <Zone on={on("headline")}>
          <div className="relative h-[150px] overflow-hidden rounded-lg">
            <Image src="/industries/roofing/hero.webp" alt="" fill sizes="270px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/10" />
            <div className="absolute bottom-0 p-3 text-white">
              <p className="text-[8px] font-semibold tracking-[0.12em] text-[#fdba74] uppercase">Springfield roofers</p>
              <p className="text-[17px] leading-[1.05] font-semibold">Roof leaks fixed right, the first time.</p>
            </div>
          </div>
        </Zone>

        <Zone on={on("form")}>
          <div className="rounded-lg bg-[#faf7f5] p-2.5 ring-1 ring-black/[0.06]">
            <p className="text-[11px] font-semibold">Free quote in 3 fields</p>
            <div className="mt-1.5 grid gap-1.5">
              {["Name", "Phone", "What’s going on?"].map((f) => (
                <span key={f} className="rounded bg-white px-2 py-1.5 text-[9px] text-[#a8a29e] ring-1 ring-black/[0.08]">{f}</span>
              ))}
              <span className="rounded py-1.5 text-center text-[10px] font-semibold text-white" style={{ background: ORANGE }}>Request my quote</span>
            </div>
          </div>
        </Zone>

        <Zone on={on("proof")}>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[8.5px] font-semibold">
            {["Licensed & insured", "Written quotes", "Job photos"].map((t) => (
              <span key={t} className="rounded-md bg-[#f0f5ff] px-1 py-2 text-[#0b1530]">{t}</span>
            ))}
          </div>
        </Zone>

        <Zone on={on("services")}>
          <div className="grid grid-cols-2 gap-1.5">
            {["Roof repair", "Replacement", "Gutters", "Springfield", "Oak Park", "Riverside"].map((t, n) => (
              <span key={t} className={cn("flex items-center justify-between rounded-md px-2 py-1.5 text-[9px] font-medium ring-1 ring-black/[0.07]", n > 2 && "text-[#57534e]")}>
                {t}
                <span className="text-[#a8a29e]">›</span>
              </span>
            ))}
          </div>
        </Zone>

        <Zone on={on("speed")} className="mt-auto">
          <div className="flex items-center justify-between rounded-lg bg-[#ecfdf5] px-2.5 py-2 text-[9.5px] font-semibold text-emerald-700">
            <span>Page speed</span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-16 overflow-hidden rounded-full bg-emerald-100">
                <span className="block h-full w-[92%] rounded-full bg-emerald-500" />
              </span>
              Fast
            </span>
          </div>
        </Zone>
      </div>
    </div>
  );
}

export function Anatomy() {
  const [active, setActive] = useState<Key | null>(null);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.key as Key);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-310px)]">
          <Phone active={active} />
        </div>
      </div>
      <div className="lg:hidden">
        <Phone active={null} />
      </div>
      <ol className="flex flex-col lg:py-[18vh]">
        {ANATOMY.map((a, n) => (
          <li
            key={a.key}
            data-key={a.key}
            ref={(el) => {
              refs.current[n] = el;
            }}
            className={cn(
              "border-l-2 py-7 pl-6 transition-colors duration-500 lg:py-12",
              active === a.key ? "border-primary" : "border-[#e3e6ec]",
            )}
          >
            <p className={cn("text-[13px] font-semibold tabular-nums transition-colors", active === a.key ? "text-primary" : "text-[#8a93a3]")}>
              {String(n + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-[22px] leading-tight font-semibold tracking-[-0.015em] text-[#0b1530] sm:text-[26px]">{a.title}</h3>
            <p className="mt-3 max-w-[460px] text-[16px] leading-[1.6] text-[#5b6472]">{a.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
