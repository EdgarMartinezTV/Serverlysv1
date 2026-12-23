import { Check, Grid, Headline } from "@/components/ref/kit";
import { cn } from "@/lib/utils";
import { COMPARE, PLANS, PLANS_HEAD, PLAN_CARD } from "../_content";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Plans (2026-12-22, second pass: "attractive cards, with feature details so
 * everyone knows what they are getting").
 *
 * Three cards with grouped features and a "your part" line, then a full
 * line-by-line comparison table. Every plan runs on ConvoAI Pro at the real
 * price; the do-it-yourself card goes straight to the cart, the two
 * done-for-you cards open the booking calendar with the plan pre-selected
 * (data-plan, see booking-frame.tsx).
 */

const PLAN_ICONS: Record<string, React.ReactNode> = {
  diy: <path d="M14.5 6.5 17.5 3.5 20.5 6.5 17.5 9.5zM3.5 20.5l9-9M12.5 11.5l3-3" />,
  setup: <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z" />,
  automations: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
};

function Icon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PLAN_ICONS[id]}
    </svg>
  );
}

export function Plans() {
  return (
    <section id="plans" aria-labelledby="wa-plans-heading" className="scroll-mt-32 bg-canvas-dark py-14 xl:py-20">
      <Grid>
        <Headline
          id="wa-plans-heading"
          title={tx(PLANS_HEAD.title)}
          description={tx(PLANS_HEAD.description)}
          tone="dark"
          className="mb-12 xl:mb-16"
        />

        <ul className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((p) => {
            const featured = !!p.featured;
            const booking = p.href.startsWith("#");
            return (
              <li key={p.id} className={cn("relative flex", featured && "lg:-mt-4 lg:mb-[-16px]")}>
                {/* Glow behind the featured card */}
                {featured && <div aria-hidden="true" className="absolute -inset-px -z-0 rounded-[26px] bg-[linear-gradient(160deg,#3b5bff,#0000ff_45%,#7aa2ff)] opacity-90 blur-[1px]" />}
                <article
                  className={cn(
                    "relative flex w-full flex-col rounded-3xl p-6 xl:p-7",
                    featured ? "m-[2px] bg-[radial-gradient(120%_60%_at_50%_0%,#1a2c7a_0%,#0b1438_55%,#0a0f24_100%)]" : "bg-surface-dark ring-1 ring-white/10",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-xl",
                        featured ? "bg-white text-[#0000ff]" : "bg-white/10 text-white",
                      )}
                    >
                      <Icon id={p.id} />
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-micro font-semibold",
                        featured ? "bg-primary text-white" : "bg-white/10 text-fg-on-dark-secondary",
                      )}
                    >
                      {tx(p.tag)}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[24px] leading-8 font-semibold tracking-[-0.02em] text-white">{tx(p.name)}</h3>
                  <p className="mt-2 min-h-[48px] text-small text-fg-on-dark-secondary">
                    <b className="font-semibold text-white">{tx(PLAN_CARD.bestForLabel)}: </b>
                    {tx(p.bestFor)}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-[44px] leading-none font-semibold tracking-[-0.04em] text-white">{tx(p.price)}</span>
                    {p.pricePer && <span className="text-small font-medium text-fg-on-dark-secondary">{tx(p.pricePer)}</span>}
                  </div>
                  <p className="mt-2 text-micro text-fg-on-dark-muted">{tx(p.priceNote)}</p>

                  <a
                    href={booking ? lh(p.href) : p.href}
                    {...(booking ? { "data-plan": p.name } : {})}
                    className={cn(
                      "mt-6 flex h-12 items-center justify-center rounded-xl text-body font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      featured ? "bg-white text-[#0b1438] hover:bg-ink-100" : "bg-primary text-white hover:bg-brand-500",
                    )}
                  >
                    {tx(p.cta)}
                  </a>

                  <p className="mt-4 rounded-xl bg-white/[0.06] px-3.5 py-3 text-small text-fg-on-dark-secondary ring-1 ring-white/10">
                    <b className="font-semibold text-white">{tx(PLAN_CARD.youDoLabel)}: </b>
                    {tx(p.youDo)}
                  </p>

                  <div className="mt-6 flex flex-col gap-5 border-t border-white/10 pt-6">
                    {p.lead && <p className="text-small font-semibold text-white">{tx(p.lead)}</p>}
                    {p.groups.map((g) => (
                      <div key={g.title}>
                        <p className="text-micro font-semibold tracking-[0.08em] text-brand-400 uppercase">{tx(g.title)}</p>
                        <ul className="mt-2.5 flex flex-col gap-2.5">
                          {g.items.map((s) => (
                            <li key={s} className="flex items-start gap-2.5 text-small text-white">
                              <span className={cn("mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full", featured ? "bg-[#22c55e]" : "bg-[#22c55e]/20")}>
                                <Check className={cn("size-3", featured ? "text-white" : "text-success-fill")} />
                              </span>
                              {tx(s)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-center text-micro text-fg-on-dark-muted">{tx(PLAN_CARD.footnote)}</p>

        <Compare />
      </Grid>
    </section>
  );
}

function Cell({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <span className="mx-auto flex size-6 items-center justify-center rounded-full bg-[#22c55e]/20">
        <Check className="size-3.5 text-success-fill" />
        <span className="sr-only">{tx("Included")}</span>
      </span>
    );
  if (v === false)
    return (
      <span className="text-fg-on-dark-muted">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{tx("Not included")}</span>
      </span>
    );
  return <span className="text-small text-fg-on-dark-secondary">{tx(v)}</span>;
}

function Compare() {
  return (
    <div className="mt-16 xl:mt-20">
      <div className="text-center">
        <h3 className="text-[28px] leading-9 font-normal tracking-[-0.14px] text-fg-on-dark lg:text-[32px] lg:leading-10">{tx(COMPARE.title)}</h3>
        <p className="mt-2 text-body text-fg-on-dark-secondary">{tx(COMPARE.description)}</p>
      </div>

      <p className="mt-6 text-center text-micro text-fg-on-dark-muted md:hidden">{tx("Swipe the table sideways to see every plan")} →</p>
      <div className="mt-3 overflow-x-auto rounded-2xl ring-1 ring-white/10 md:mt-8">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="bg-surface-dark">
              <th scope="col" className="w-[34%] px-5 py-4 text-small font-semibold text-fg-on-dark-muted">
                <span className="sr-only">{tx("Feature")}</span>
              </th>
              {PLANS.map((p) => (
                <th key={p.id} scope="col" className={cn("px-4 py-4 text-center", p.featured && "bg-[#0a1a3e]")}>
                  <span className="block text-body font-semibold text-white">{tx(p.name)}</span>
                  <span className="mt-0.5 block text-micro font-normal text-fg-on-dark-muted">
                    {tx(p.price)}
                    {tx(p.pricePer ?? "")}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {COMPARE.sections.map((sec) => (
            <tbody key={sec.title}>
              <tr>
                <th colSpan={4} scope="colgroup" className="bg-white/[0.04] px-5 py-2.5 text-micro font-semibold tracking-[0.08em] text-brand-400 uppercase">
                  {tx(sec.title)}
                </th>
              </tr>
              {sec.rows.map((r) => (
                <tr key={r.label} className="border-t border-white/[0.06]">
                  <th scope="row" className="px-5 py-3 text-small font-normal text-fg-on-dark">
                    {tx(r.label)}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={cn("px-4 py-3 text-center", PLANS[i]?.featured && "bg-[#0a1a3e]/60")}>
                      <Cell v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}
