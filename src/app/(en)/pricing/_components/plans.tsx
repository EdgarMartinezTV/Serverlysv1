"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { billing } from "@/data/company";
import { groupById } from "@/data/pricing";
import type { Tld } from "@/data/tlds";
import { Check, Grid } from "@/components/ref/kit";
import { PLAN_CARD_ITEM, PlanCard } from "@/components/ref/plan-card";
import { TermProvider, TermSelect } from "@/components/ref/term";
import { NavIcon } from "@/components/navigation/nav-icons";
import { BANDS, CTA, INCLUDES_LABEL, TABS, TERM_NOTE, WHY } from "../_content";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * The reference's category pills plus the plan band they switch.
 *
 * Measured: pills 40px tall at 40px radius, 14px/20 semibold, 10px/16px
 * padding, the active one inverted to near-black on near-white; two centred
 * rows inside the dark hero. The plan band below is #f5f5f6 with 48px of
 * padding, and the controls sit on a 1280 grid — left-aligned toggle, right
 * aligned term control.
 *
 * The pills are real tabs (`role="tablist"`, arrow keys, `aria-selected`)
 * rather than styled buttons, because they switch the panel beneath them and
 * a screen reader needs to know that.
 *
 * The term select (2026-10-26, Hostinger's /pricing) re-prices every card in
 * the panel; the terms are the ones WHMCS sells. See data/pricing.ts.
 */
/** `tlds`: featured TLDs with live WHMCS prices (lib/domains/pricing). */
export function Plans({ tlds }: { tlds: readonly Tld[] }) {
  const [active, setActive] = useState<string>(TABS[0].id);
  const band = BANDS[active];

  function onKey(e: React.KeyboardEvent, i: number) {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = TABS[(i + d + TABS.length) % TABS.length];
    setActive(next.id);
    document.getElementById(`price-tab-${next.id}`)?.focus();
  }

  return (
    <>
      {/* ── pills, still on the dark band, so they carry their own Grid ── */}
      <Grid>
        <div
          role="tablist"
          aria-label={tx("Product category")}
          className="mt-10 pb-12 flex flex-wrap items-center justify-center gap-3"
        >
          {TABS.map((t, i) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                id={`price-tab-${t.id}`}
                role="tab"
                aria-selected={on}
                aria-controls="price-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] leading-5 font-semibold transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                  on ? "bg-white text-fg" : "bg-primary/35 text-white ring-1 ring-inset ring-white/10 hover:bg-primary/55",
                )}
              >
                <NavIcon name={t.icon} className="h-4 w-4 shrink-0" />
                {tx(t.label)}
              </button>
            );
          })}
        </div>
      </Grid>

      {/* ── the panel: full-bleed, which is why it is not inside a Grid ── */}
      <section
        id="price-panel"
        role="tabpanel"
        aria-labelledby={`price-tab-${active}`}
        className="bg-canvas-secondary py-14 lg:py-20"
      >
        <Grid>
          <h2 className="display-lg text-fg">
            {tx(band.title)}
          </h2>

          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-small text-fg-secondary">
            <span className="text-fg">{tx(INCLUDES_LABEL)}</span>
            {band.includes.map((inc) => (
              <span key={inc} className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-success-fill" />
                {tx(inc)}
              </span>
            ))}
          </p>

          {active === "domains" ? (
            <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {tlds.map((t) => (
                <li
                  key={t.tld}
                  className="flex flex-col rounded-2xl bg-canvas p-6 ring-1 ring-line"
                >
                  <p className="text-[24px] leading-8 font-semibold tracking-[-0.12px] text-fg">
                    {tx(t.tld)}
                  </p>
                  <p className="mt-2 flex-1 text-body text-fg-secondary">
                    {tx(t.note) ?? tx("A general-purpose extension.")}
                  </p>
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="text-[24px] leading-8 font-semibold text-fg">
                      ${tx(t.price.toFixed(2))}
                    </span>
                    <span className="text-[14px] leading-5 text-fg-secondary">{tx("/1st yr")}</span>
                  </p>
                  <a
                    href={lh(billing.registerDomain)}
                    className="mt-4 flex h-12 items-center justify-center rounded-md border border-primary text-[16px] font-semibold text-primary transition-colors duration-fast hover:bg-primary-soft"
                  >{tx("Check availability")}</a>
                </li>
              ))}
            </ul>
          ) : (
            <TermProvider>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[14px] leading-5 text-fg-muted">{tx(TERM_NOTE)}</p>
                <TermSelect />
              </div>
              <PlanGrid group={active} />
              <div className="mt-10 flex flex-col items-center gap-4 text-center">
                <p className="text-micro text-fg-muted">{tx("Prices are per month for the term you pick, paid upfront. Every term renews at the same price.")}</p>
                <a
                  href={lh("#compare-heading")}
                  className="inline-flex h-12 items-center rounded-md px-8 text-body font-semibold text-primary ring-1 ring-inset ring-primary transition-colors duration-fast hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >{tx("Compare plans")}</a>
              </div>
            </TermProvider>
          )}
        </Grid>
      </section>
    </>
  );
}

function PlanGrid({ group }: { group: string }) {
  const g = groupById(group);
  if (!g) return null;
  return (
    <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {g.plans.map((plan) => (
        <li key={plan.tier} className={PLAN_CARD_ITEM}>
          <PlanCard plan={plan} group={g} why={tx(WHY[plan.tier])} cta={tx(CTA)} />
        </li>
      ))}
    </ul>
  );
}

