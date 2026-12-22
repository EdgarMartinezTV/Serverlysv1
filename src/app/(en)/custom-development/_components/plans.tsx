import { Check, Grid, Headline } from "@/components/ref/kit";
import { INCLUDED, PLANS, PLANS_HEAD, PLAN_CARD } from "../_content";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Plans, in the /automations plan-card format. No prices: custom work is
 * quoted in writing after the scoping call (real rates live in the FAQ).
 */

export function Plans() {
  return (
    <section id="plans" aria-labelledby="cd-plans-heading" className="scroll-mt-32 bg-canvas-dark py-14 xl:py-20">
      <Grid>
        <Headline
          id="cd-plans-heading"
          title={tx(PLANS_HEAD.title)}
          description={tx(PLANS_HEAD.description)}
          tone="dark"
          className="mb-12 xl:mb-14"
        />

        <ul className="grid items-end gap-4 md:grid-cols-3">
          {PLANS.map((p) => {
            const featured = "featured" in p && p.featured;
            return (
              <li key={p.name} className="relative">
                {featured && (
                  <div className="rounded-t-2xl bg-primary py-2 text-center text-small font-semibold text-white">{tx(PLAN_CARD.featuredRibbon)}</div>
                )}
                <article
                  className={`flex flex-col p-6 ${
                    featured ? "rounded-b-2xl bg-[#0a1a3e] ring-2 ring-primary" : "rounded-2xl bg-surface-dark ring-1 ring-white/10"
                  }`}
                >
                  <h3 className="text-[20px] leading-7 font-semibold tracking-[-0.01em] text-white">{tx(p.name)}</h3>
                  <p className="mt-1.5 min-h-10 text-small text-fg-on-dark-secondary">{tx(p.summary)}</p>

                  <p className="mt-5 text-[30px] leading-none font-semibold tracking-[-0.03em] text-white">{tx(PLAN_CARD.price)}</p>
                  <p className="mt-1.5 text-micro text-fg-on-dark-muted">{tx(PLAN_CARD.priceNote)}</p>

                  <a
                    href={lh("#book")}
                    data-plan={p.name}
                    className={`mt-6 flex h-12 items-center justify-center rounded-md text-body font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      featured ? "bg-white text-fg hover:bg-ink-100" : "text-white ring-1 ring-inset ring-white/50 hover:bg-white/10"
                    }`}
                  >{tx(PLAN_CARD.cta)}</a>
                  <p className="mt-3 text-micro text-fg-on-dark-muted">{tx(PLAN_CARD.footnote)}</p>

                  <ul className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6">
                    {p.specs.map((s) => (
                      <li key={s} className="flex items-center gap-2.5 text-small text-white">
                        <Check className="size-4 shrink-0 text-success-fill" />
                        {tx(s)}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>

        {/* Every project includes. */}
        <div className="mt-4 rounded-2xl bg-surface-dark px-3 py-8 xl:px-12">
          <h3 className="text-center text-[20px] leading-7 font-semibold tracking-[-0.01em] text-fg-on-dark lg:text-[24px] lg:leading-8">
            {tx(INCLUDED.titleBefore)}
            <b className="font-semibold text-brand-400">{tx(INCLUDED.titleAccent)}</b>
            {tx(INCLUDED.titleAfter)}
          </h3>
          <div className="mt-8 flex flex-col items-center gap-8 xl:flex-row xl:items-start xl:justify-center xl:gap-x-24">
            {INCLUDED.columns.map((column, i) => (
              <ul key={i} className="flex flex-col gap-3">
                {column.map((item) => (
                  <li key={item.label} className="flex items-center gap-2 text-small text-fg-on-dark">
                    <Check className="size-5 shrink-0 text-success-fill" />
                    <span>{tx(item.label)}</span>
                    {item.addon && <span className="shrink-0 text-micro font-semibold text-brand-400">{tx(INCLUDED.addonLabel)}</span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Grid>
    </section>
  );
}
