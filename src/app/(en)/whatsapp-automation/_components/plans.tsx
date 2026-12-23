import { Check, Grid, Headline } from "@/components/ref/kit";
import { cn } from "@/lib/utils";
import { INCLUDED, PLANS, PLANS_HEAD } from "../_content";
import { SpecIcon } from "./art";
import { CompareToggle } from "./compare";
import { PoweredByConvoAI } from "./powered-by";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Plans — the reference's "Choose a plan for n8n" band, card for card: badge
 * top-right, name, one-line description, struck-through regular price, big
 * price, outlined button (filled on the featured card, which also sits on a
 * lighter panel), the small print under the button, a rule, four spec lines
 * with icons and a bold lead. Then "Included in every plan" between two
 * rules, with dotted-underline items that explain themselves on hover/focus.
 *
 * Prices are real: ConvoAI Pro from data/ai-agent-plans.ts and the Christmas
 * Sale from data/pricing.ts. The cards that need a call open the booking
 * calendar with the plan pre-selected (data-plan, see booking-frame.tsx).
 */
export function Plans() {
  return (
    <section id="plans" aria-labelledby="wa-plans-heading" className="scroll-mt-32 bg-canvas-dark py-14 xl:py-20">
      <Grid>
        <Headline id="wa-plans-heading" title={tx(PLANS_HEAD.title)} tone="dark" className="mb-5" />
        <div className="mb-10 flex justify-center xl:mb-12">
          <PoweredByConvoAI />
        </div>

        <ul className="grid gap-4 lg:grid-cols-3">
          {PLANS.map((p) => {
            const featured = !!p.featured;
            const booking = p.href.startsWith("#");
            return (
              <li key={p.id}>
                <article
                  className={cn(
                    "flex h-full flex-col rounded-2xl p-5",
                    featured ? "bg-[linear-gradient(160deg,#2c2d33_0%,#1c1d22_60%)] ring-1 ring-white/10" : "bg-surface-dark",
                  )}
                >
                  <div className="flex justify-end">
                    <span className="rounded-md bg-primary/25 px-2 py-0.5 text-[12px] leading-5 font-semibold text-brand-400">{tx(p.badge)}</span>
                  </div>
                  <h3 className="mt-1 text-[18px] leading-[26px] font-semibold text-fg-on-dark">{tx(p.name)}</h3>
                  <p className="mt-1 min-h-10 text-small text-fg-on-dark-secondary">{tx(p.description)}</p>

                  <p className="mt-5 h-5 text-small text-fg-on-dark-muted line-through">{p.was ? tx(p.was) : ""}</p>
                  <p className="flex items-baseline gap-0.5 text-fg-on-dark">
                    <span className="text-[32px] leading-10 font-bold tracking-[-0.02em]">{tx(p.price)}</span>
                    {p.per && <span className="text-[16px] leading-6">{tx(p.per)}</span>}
                  </p>

                  <a
                    href={booking ? lh(p.href) : p.href}
                    {...(booking ? { "data-plan": p.name } : {})}
                    className={cn(
                      "mt-6 flex h-12 items-center justify-center rounded-lg text-body font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      featured ? "bg-primary text-white hover:bg-brand-500" : "text-fg-on-dark ring-1 ring-inset ring-white/70 hover:bg-white/10",
                    )}
                  >
                    {tx(p.cta)}
                  </a>
                  <p className="mt-3 text-[12px] leading-[18px] text-fg-on-dark-secondary">{tx(p.note)}</p>

                  <ul className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
                    {p.specs.map((s) => (
                      <li key={s.strong + s.rest} className="flex items-center gap-2.5 text-small text-fg-on-dark">
                        <SpecIcon name={s.icon} className="size-4 shrink-0 text-fg-on-dark-secondary" />
                        <span>
                          <b className="font-semibold">{tx(s.strong)}</b>
                          {tx(s.rest)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>

        {/* Included in every plan */}
        <div className="mx-auto mt-10 max-w-[936px]">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-white/10" />
            <h3 className="text-small text-fg-on-dark-secondary">{tx(INCLUDED.title)}</h3>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <ul className="grid gap-x-10 gap-y-3 py-7 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.items.map((it) => (
              <li key={it.label} className="group relative flex items-center gap-2 text-small text-fg-on-dark">
                <Check className="size-4 shrink-0 text-success-fill" />
                <span
                  tabIndex={0}
                  className="cursor-help underline decoration-white/50 decoration-dashed underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-describedby={`wa-tip-${it.label.replace(/\W+/g, "-")}`}
                >
                  {tx(it.label)}
                </span>
                <span
                  id={`wa-tip-${it.label.replace(/\W+/g, "-")}`}
                  role="tooltip"
                  className="pointer-events-none absolute bottom-full left-6 z-20 mb-2 w-64 rounded-lg bg-white px-3 py-2 text-[12px] leading-[18px] text-ink-950 opacity-0 shadow-xl transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
                >
                  {tx(it.tip)}
                </span>
              </li>
            ))}
          </ul>
          <div className="h-px bg-white/10" />
          <p className="mt-6 text-center text-small text-fg-on-dark-secondary">{tx(INCLUDED.footnote)}</p>
        </div>

        <CompareToggle />
      </Grid>
    </section>
  );
}
