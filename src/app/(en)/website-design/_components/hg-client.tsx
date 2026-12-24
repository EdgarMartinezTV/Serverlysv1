"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Interactive pieces of the /website-design page in the hostinger.com/ecommerce
 * structure (2026-12-05): the sticky pill section nav, the tab switchers and
 * the accordion. Content arrives as props/children from server components.
 */

/* ── Sticky pill nav: highlights the section on screen ──────────────────── */

export function SectionNav({ items }: { items: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-[76px] z-30 flex justify-center px-4 py-4 max-md:hidden">
      <ul className="flex gap-1 rounded-full bg-white p-1.5 shadow-[0_8px_30px_-8px_rgb(24_24_26/0.18)] ring-1 ring-black/[0.06]">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className={cn(
                "block rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors",
                active === i.id ? "bg-[#18181a] text-white" : "text-[#18181a] hover:bg-black/[0.05]",
              )}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ── Tab panel swap ──────────────────────────────────────────────────────
 * Same choreography the tabs had with motion/react's
 * <AnimatePresence mode="wait" initial={false}>: the old panel fades and
 * rises out (0.3s), then the new one fades and rises in (0.3s); no animation
 * on first paint. Done with CSS keyframes and one timer so this page no
 * longer ships the motion library (2026-12-24 mobile TBT pass).
 */

const SWAP_MS = 300;
const SWAP_EASE = "cubic-bezier(0.32,0.72,0,1)";
const SWAP_CSS = `@keyframes hg-in-12{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@keyframes hg-out-8{from{opacity:1;transform:none}to{opacity:0;transform:translateY(-8px)}}@keyframes hg-in-10{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes hg-out-6{from{opacity:1;transform:none}to{opacity:0;transform:translateY(-6px)}}.hg-in-12{animation:hg-in-12 ${SWAP_MS}ms ${SWAP_EASE}}.hg-out-8{animation:hg-out-8 ${SWAP_MS}ms ${SWAP_EASE} forwards}.hg-in-10{animation:hg-in-10 ${SWAP_MS}ms ${SWAP_EASE}}.hg-out-6{animation:hg-out-6 ${SWAP_MS}ms ${SWAP_EASE} forwards}@media (prefers-reduced-motion:reduce){.hg-in-12,.hg-out-8,.hg-in-10,.hg-out-6{animation:none}}`;

function useTabSwap() {
  const [selected, setSelected] = useState(0);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const select = (n: number) => {
    if (n === selected) return;
    setSelected(n);
    setPhase("out");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setShown(n);
      setPhase("in");
    }, SWAP_MS);
  };

  return { selected, shown, phase, select };
}

/* ── Underlined text tabs (product-type tabs) ───────────────────────────── */

export function LineTabs({
  tabs,
  panels,
}: {
  tabs: readonly string[];
  panels: readonly React.ReactNode[];
}) {
  const { selected: i, shown, phase, select } = useTabSwap();
  return (
    <div>
      <style>{SWAP_CSS}</style>
      <div role="tablist" className="mx-auto flex w-max max-w-full gap-6 overflow-x-auto border-b border-black/[0.08] px-2">
        {tabs.map((t, n) => (
          <button
            key={t}
            role="tab"
            aria-selected={i === n}
            onClick={() => select(n)}
            className={cn(
              "-mb-px shrink-0 border-b-2 pb-3 text-[15px] font-semibold whitespace-nowrap transition-colors",
              i === n ? "border-primary text-primary" : "border-transparent text-[#36344d] hover:text-[#18181a]",
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-10">
        <div key={shown} role="tabpanel" className={phase === "out" ? "hg-out-8" : phase === "in" ? "hg-in-12" : undefined}>
          {panels[shown]}
        </div>
      </div>
    </div>
  );
}

/* ── Pill tabs inside the dark panel ────────────────────────────────────── */

export function PanelTabs({
  tabs,
  panels,
}: {
  tabs: readonly string[];
  panels: readonly React.ReactNode[];
}) {
  const { selected: i, shown, phase, select } = useTabSwap();
  return (
    <div>
      <style>{SWAP_CSS}</style>
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((t, n) => (
          <button
            key={t}
            role="tab"
            aria-selected={i === n}
            onClick={() => select(n)}
            className={cn(
              "rounded-full px-4 py-2 text-[14px] font-semibold transition-colors",
              i === n ? "bg-[#18181a] text-white" : "bg-white/15 text-white/90 hover:bg-white/25",
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div key={shown} role="tabpanel" className={phase === "out" ? "hg-out-6" : phase === "in" ? "hg-in-10" : undefined}>
        {panels[shown]}
      </div>
    </div>
  );
}

/* ── Accordion (one open at a time) ─────────────────────────────────────── */

export function Accordion({
  items,
  size = "lg",
}: {
  items: readonly { title: string; body: React.ReactNode }[];
  size?: "lg" | "md";
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-black/[0.08] border-b border-black/[0.08]">
      {items.map((it, n) => {
        const on = open === n;
        return (
          <li key={it.title}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : n)}
                className={cn(
                  "flex w-full items-center justify-between gap-6 text-left text-[#18181a]",
                  size === "lg" ? "py-5 text-[20px]" : "py-5 text-[17px]",
                )}
              >
                {it.title}
                <span aria-hidden="true" className="relative size-4 shrink-0">
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-current" />
                  <span className={cn("absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300", on && "scale-y-0")} />
                </span>
              </button>
            </h3>
            <div className={cn("grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <div className="pb-5 text-[16px] leading-[1.6] text-[#36344d]">{it.body}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
