"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * "Which plan fits?" — three questions, one recommendation (2026-12-05).
 * The rule is the plans' own scope, nothing more:
 *   store / payments / bookings, or a new logo  → Signature (the only plan that includes them)
 *   otherwise by page count                     → Starter ≤5, Plus ≤10, Pro ≤15, Signature >15
 * Plans and URLs come in as props from data/design-plans.ts.
 */

export type FinderPlan = {
  id: "starter" | "plus" | "pro" | "signature";
  name: string;
  price: string;
  subpages: number;
  href: string;
};

type Answers = { pages?: number; sell?: boolean; brand?: boolean };

const PAGE_OPTIONS = [
  { label: "Up to 5", hint: "Home, about, a few services, contact", value: 5 },
  { label: "6 to 10", hint: "More services or a few service areas", value: 10 },
  { label: "11 to 15", hint: "Lots of services, areas or content", value: 15 },
  { label: "More than 15", hint: "A large site, or many locations", value: 30 },
] as const;

function pick(a: Required<Answers>): FinderPlan["id"] {
  if (a.sell || a.brand || a.pages > 15) return "signature";
  if (a.pages <= 5) return "starter";
  if (a.pages <= 10) return "plus";
  return "pro";
}

function reason(id: FinderPlan["id"], a: Required<Answers>): string {
  if (id === "signature") {
    const why = [
      a.sell && "an online store, payments or bookings",
      a.brand && "a logo and brand kit",
      a.pages > 15 && "more than 15 pages",
    ].filter(Boolean) as string[];
    return `You need ${why.join(" and ")}. Signature is the plan that includes ${why.length > 1 ? "them" : "it"}, plus 12 months of hosting and a dedicated project manager.`;
  }
  const n = { starter: 5, plus: 10, pro: 15 }[id];
  return `Up to ${n} subpages plus your custom homepage covers what you described, with room for a blog. If you grow later, extra pages are priced in writing first.`;
}

function Choice({
  selected,
  onClick,
  title,
  hint,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "flex min-h-16 w-full flex-col items-start justify-center rounded-2xl px-5 py-3.5 duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] text-left ring-1 transition-all",
        selected
          ? "bg-white text-[#0b1530] ring-white"
          : "bg-white/[0.06] text-white ring-white/15 hover:bg-white/[0.1] hover:ring-white/30",
      )}
    >
      <span className="text-[15px] font-semibold">{title}</span>
      {hint && <span className={cn("text-[12.5px]", selected ? "text-[#5b6472]" : "text-white/55")}>{hint}</span>}
    </button>
  );
}

export function PlanFinder({ plans }: { plans: readonly FinderPlan[] }) {
  const [a, setA] = useState<Answers>({});
  const done = a.pages !== undefined && a.sell !== undefined && a.brand !== undefined;
  const id = done ? pick(a as Required<Answers>) : null;
  const plan = plans.find((p) => p.id === id);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <div className="flex flex-col gap-8">
        <fieldset>
          <legend className="text-[13px] font-semibold tracking-[0.08em] text-white/50 uppercase">1 · How many pages besides the homepage?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {PAGE_OPTIONS.map((o) => (
              <Choice key={o.value} selected={a.pages === o.value} onClick={() => setA({ ...a, pages: o.value })} title={o.label} hint={o.hint} />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-[13px] font-semibold tracking-[0.08em] text-white/50 uppercase">2 · Do you need to sell, take payments or bookings online?</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Choice selected={a.sell === true} onClick={() => setA({ ...a, sell: true })} title="Yes" hint="Store, payments or bookings" />
            <Choice selected={a.sell === false} onClick={() => setA({ ...a, sell: false })} title="No" hint="Calls and quote requests" />
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-[13px] font-semibold tracking-[0.08em] text-white/50 uppercase">3 · Do you need a new logo and brand?</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Choice selected={a.brand === true} onClick={() => setA({ ...a, brand: true })} title="Yes" hint="Logo and brand kit" />
            <Choice selected={a.brand === false} onClick={() => setA({ ...a, brand: false })} title="No" hint="I have a logo already" />
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="lg:sticky lg:top-24 lg:self-start">
        <AnimatePresence mode="wait" initial={false}>
          {plan && done ? (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="overflow-hidden rounded-[30px] bg-white p-8 ring-[6px] ring-white/[0.08] text-[#0b1530] shadow-[0_30px_80px_-20px_rgb(0_0_255/0.55)]"
            >
              <p className="text-[13px] font-semibold text-primary">Your best fit</p>
              <p className="mt-2 text-[34px] leading-none font-semibold tracking-[-0.03em]">{plan.name}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-[13px] font-semibold text-[#5b6472]">Starting at</span>
                <span className="text-[28px] font-semibold tracking-[-0.02em] tabular-nums">{plan.price}</span>
                <span className="text-[13px] text-[#5b6472]">one-time</span>
              </p>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#2b3442]">{reason(plan.id, a as Required<Answers>)}</p>
              <a
                href={plan.href}
                className="mt-7 flex h-13 items-center justify-center rounded-full bg-primary text-[15px] font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Start with {plan.name}
              </a>
              <a href="#plans" className="mt-3 block text-center text-[14px] font-semibold text-primary hover:underline">
                Compare all four plans
              </a>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[320px] flex-col items-center justify-center rounded-[22px] border border-dashed border-white/20 p-8 text-center"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-white/[0.08] text-white">
                <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </span>
              <p className="mt-5 text-[18px] font-semibold text-white">Answer three questions</p>
              <p className="mt-2 max-w-[280px] text-[14px] leading-relaxed text-white/60">
                We will point you to the plan that covers it, and tell you why. {Object.keys(a).length}/3 answered.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
