"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { META } from "../_content";
import { RuleIcon } from "./rule-icon";
import { t as tx } from "@/i18n/t";

/**
 * "Every rule a business owner should know" (Edgar 2026-12-23: the 15-card
 * grid was "too basic"). Drawn as a product surface instead:
 *
 *  · left, a Meta compliance checklist like a dashboard panel: status chip,
 *    full progress bar, the 15 rules grouped in four sections, each ticked;
 *  · right (lg+), a sticky detail panel for the picked rule: rule number,
 *    group, big icon, what Meta requires, how we handle it, the official
 *    source, previous / next.
 *
 * Below lg the right panel is dropped and each row opens in place, as an
 * accordion. Every rule's copy is in the DOM (hidden rows use `hidden`), so
 * nothing is lost to crawlers or find-in-page.
 */

/** Rule order as the groups list them, so prev/next walks the checklist. */
const ORDER: number[] = META.groups.flatMap((g) => [...g.rules]);
const groupOf = (i: number) => META.groups.find((g) => (g.rules as readonly number[]).includes(i))!;
const pad = (n: number) => String(n).padStart(2, "0");

export function RulesExplorer() {
  const [sel, setSel] = useState<number>(ORDER[0]);
  const pos = ORDER.indexOf(sel);
  const step = (d: number) => setSel(ORDER[(pos + d + ORDER.length) % ORDER.length]);

  return (
    <div className="mt-20">
      <div className="mx-auto max-w-[720px] text-center">
        <h3 className="text-[28px] leading-9 font-normal tracking-[-0.14px] text-fg-on-dark lg:text-[40px] lg:leading-[48px]">{tx(META.rulesTitle)}</h3>
        <p className="mt-4 text-body text-fg-on-dark-secondary">{tx(META.rulesLede)}</p>
      </div>

      <div className="mt-10 grid items-start gap-4 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        {/* ── Checklist panel ─────────────────────────────────────────── */}
        <div className="overflow-hidden rounded-2xl bg-[#121318] ring-1 ring-white/10">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-white">
              <RuleIcon kind="shield" className="size-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-small font-semibold text-fg-on-dark">{tx(META.checklistTitle)}</p>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full rounded-full bg-[linear-gradient(90deg,#16a34a,#22c55e)]" />
              </div>
            </div>
            <span className="rounded-full bg-[#22c55e]/15 px-2.5 py-1 text-[12px] leading-4 font-semibold whitespace-nowrap text-success-fill">{tx(META.checklistStatus)}</span>
          </div>

          <div className="p-2">
            {META.groups.map((g) => (
              <div key={g.title} className="py-1.5">
                <p className="px-3 pt-2 pb-1.5 text-[11px] leading-4 font-semibold tracking-[0.1em] text-fg-on-dark-muted uppercase">{tx(g.title)}</p>
                <ul>
                  {g.rules.map((i) => {
                    const r = META.rules[i];
                    const on = i === sel;
                    return (
                      <li key={r.title}>
                        <button
                          type="button"
                          aria-expanded={on}
                          aria-controls={`wa-rule-${i}`}
                          onClick={() => setSel(i)}
                          className={cn(
                            "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white",
                            on ? "bg-primary/20 ring-1 ring-inset ring-brand-500" : "hover:bg-white/[0.05]",
                          )}
                        >
                          <span className={cn("w-5 shrink-0 text-[12px] font-semibold tabular-nums", on ? "text-brand-400" : "text-fg-on-dark-muted")}>{pad(ORDER.indexOf(i) + 1)}</span>
                          <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", on ? "bg-primary text-white" : "bg-white/[0.06] text-fg-on-dark-secondary")}>
                            <RuleIcon kind={r.icon} className="size-4" />
                          </span>
                          <span className={cn("min-w-0 flex-1 text-small", on ? "font-semibold text-white" : "text-fg-on-dark")}>{tx(r.title)}</span>
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#22c55e]/15 text-success-fill">
                            <svg viewBox="0 0 20 20" className="size-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="m5 10.5 3 3 7-7" />
                            </svg>
                            <span className="sr-only">{tx("Handled")}</span>
                          </span>
                        </button>

                        {/* Mobile: the rule opens in place */}
                        <div id={`wa-rule-${i}`} hidden={!on} className="px-3 pt-2 pb-4 lg:hidden">
                          <Detail i={i} compact />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Detail panel (lg+) ──────────────────────────────────────── */}
        <div className="sticky top-36 hidden lg:block">
          <div className="rounded-[18px] bg-[linear-gradient(140deg,rgb(47_107_255/0.7),rgb(255_255_255/0.08)_40%,rgb(34_197_94/0.35))] p-px">
            <div className="relative overflow-hidden rounded-[17px] bg-[#0d0e13] p-10">
              {/* grid paper + glow, like the rest of the page's art */}
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(70%_60%_at_85%_0%,black,transparent)]" />
              <div aria-hidden="true" className="absolute -top-24 -right-16 size-80 rounded-full bg-primary/30 blur-3xl" />
              <span aria-hidden="true" className="absolute top-4 right-8 text-[140px] leading-none font-bold tracking-[-0.04em] text-white/[0.04] tabular-nums">
                {pad(pos + 1)}
              </span>

              <div className="relative" aria-live="polite">
                <div className="flex items-center gap-3">
                  <span className="text-small font-semibold text-brand-400">
                    {tx(META.ruleWord)} {pad(pos + 1)} / {ORDER.length}
                  </span>
                  <span className="h-4 w-px bg-white/15" />
                  <span className="text-small text-fg-on-dark-secondary">{tx(groupOf(sel).title)}</span>
                </div>
                <Detail i={sel} />

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <a
                    href={META.links[META.ruleSource[sel]].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-small text-fg-on-dark-secondary transition-colors hover:text-white"
                  >
                    <span>
                      {tx(META.sourceLabel)}: <span className="text-fg-on-dark underline decoration-white/30 underline-offset-4">{tx(META.links[META.ruleSource[sel]].label)}</span>
                    </span>
                    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-brand-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                    </svg>
                    <span className="sr-only"> ({tx("opens in a new tab")})</span>
                  </a>
                  <div className="flex gap-2">
                    <StepButton label={tx(META.prevLabel)} onClick={() => step(-1)} d="m15 6-6 6 6 6" />
                    <StepButton label={tx(META.nextLabel)} onClick={() => step(1)} d="m9 6 6 6-6 6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({ i, compact }: { i: number; compact?: boolean }) {
  const r = META.rules[i];
  return (
    <div className={compact ? "" : "mt-6"}>
      {!compact && (
        <div className="flex items-center gap-5">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#2f6bff,#0000ff)] text-white shadow-[0_12px_40px_-8px_rgb(0_0_255/0.7)]">
            <RuleIcon kind={r.icon} className="size-7" />
          </span>
          <h4 className="text-[30px] leading-[38px] font-normal tracking-[-0.02em] text-white xl:text-[36px] xl:leading-[44px]">{tx(r.title)}</h4>
        </div>
      )}

      <div className={cn("grid gap-3", compact ? "" : "mt-8 xl:grid-cols-2 xl:gap-4")}>
        <div className={cn("rounded-xl bg-white/[0.04] ring-1 ring-white/10", compact ? "p-4" : "p-6")}>
          <p className="flex items-center gap-2 text-[11px] leading-4 font-semibold tracking-[0.1em] text-fg-on-dark-muted uppercase">
            <RuleIcon kind="doc" className="size-3.5" />
            {tx(META.meansLabel)}
          </p>
          <p className={cn("mt-3 text-fg-on-dark-secondary", compact ? "text-small" : "text-body")}>{tx(r.means)}</p>
        </div>
        <div className={cn("rounded-xl bg-[#22c55e]/[0.07] ring-1 ring-[#22c55e]/25", compact ? "p-4" : "p-6")}>
          <p className="flex items-center gap-2 text-[11px] leading-4 font-semibold tracking-[0.1em] text-success-fill uppercase">
            <RuleIcon kind="check" className="size-3.5" />
            {tx(META.weDoLabel)}
          </p>
          <p className={cn("mt-3 text-fg-on-dark", compact ? "text-small" : "text-body")}>{tx(r.weDo)}</p>
        </div>
      </div>
    </div>
  );
}

function StepButton({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-10 items-center justify-center rounded-full text-fg-on-dark ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  );
}
