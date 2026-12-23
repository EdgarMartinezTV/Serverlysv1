"use client";

import { useState } from "react";
import { Check } from "@/components/ref/kit";
import { cn } from "@/lib/utils";
import { COMPARE, INCLUDED, PLANS } from "../_content";
import { t as tx } from "@/i18n/t";

/**
 * "Compare all features": the full line-by-line table, folded away under the
 * plan cards so the band keeps the reference's shape while every detail is
 * still one click away (Edgar asked for "features details so everyone knows
 * what they are getting").
 */
export function CompareToggle() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-8">
      <div className="flex justify-center">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="wa-compare"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-12 items-center gap-2 rounded-lg px-6 text-body font-semibold text-fg-on-dark ring-1 ring-inset ring-white/70 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {open ? tx(INCLUDED.compareHide) : tx(INCLUDED.compareLabel)}
          <svg viewBox="0 0 24 24" className={cn("size-4 transition-transform", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {open && (
        <div id="wa-compare" className="mt-8 overflow-x-auto rounded-2xl ring-1 ring-white/10">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="bg-surface-dark">
                <th scope="col" className="w-[32%] px-5 py-4">
                  <span className="sr-only">{tx("Feature")}</span>
                </th>
                {PLANS.map((p) => (
                  <th key={p.id} scope="col" className={cn("px-3 py-4 text-center", p.featured && "bg-white/[0.06]")}>
                    <span className="block text-small font-semibold text-fg-on-dark">{tx(p.name)}</span>
                    <span className="mt-0.5 block text-micro font-normal text-fg-on-dark-muted">
                      {tx(p.price)}
                      {tx(p.per ?? "")}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            {COMPARE.sections.map((sec) => (
              <tbody key={sec.title}>
                <tr>
                  <th colSpan={PLANS.length + 1} scope="colgroup" className="bg-white/[0.03] px-5 py-2.5 text-micro font-semibold tracking-[0.08em] text-brand-400 uppercase">
                    {tx(sec.title)}
                  </th>
                </tr>
                {sec.rows.map((r) => (
                  <tr key={r.label} className="border-t border-white/[0.06]">
                    <th scope="row" className="px-5 py-3 text-small font-normal text-fg-on-dark">
                      {tx(r.label)}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className={cn("px-3 py-3 text-center", PLANS[i]?.featured && "bg-white/[0.04]")}>
                        {v === true ? (
                          <span className="inline-flex">
                            <Check className="size-4 text-success-fill" />
                            <span className="sr-only">{tx("Included")}</span>
                          </span>
                        ) : v === false ? (
                          <span className="text-fg-on-dark-muted">
                            <span aria-hidden="true">—</span>
                            <span className="sr-only">{tx("Not included")}</span>
                          </span>
                        ) : (
                          <span className="text-small text-fg-on-dark-secondary">{tx(v)}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      )}
    </div>
  );
}
