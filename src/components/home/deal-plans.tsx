import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { DealPlansTabs } from "@/components/home/deal-plans-tabs";
import { BLACK_FRIDAY, blackFridayActive, formatPrice, orderUrl, planGroups, quote, type Plan, type PlanGroup, type TermKey } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { t as tx, tc } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Homepage deal cards — the reference's sales grammar (2026-12-05, Edgar:
 * "implement exactly the same way they are selling"): the plans come straight
 * after the hero, priced on the LONGEST term, with the regular rate struck
 * through, a "% off" badge, the bonus line, "Today you pay … for N months" and
 * the renewal right on the card, and "Choose plan" opening checkout on that
 * same term.
 *
 * ⚠ THE LONGEST TERM IS 36 MONTHS. The reference sells 48; WHMCS has no
 * 48-month billing cycle (monthly … triennially), so 36 is the real maximum.
 *
 * ⚠ THE "% OFF" IS AGAINST PAYING MONTHLY, exactly how the reference measures
 * its own: the sale price per month on 36 months vs the plan's own monthly
 * price (both real WHMCS prices; quote() does the WHMCS rounding). It is NOT
 * the 37% promo figure, which is applied inside the sale price already.
 *
 * ⚠ FREE DOMAIN IS REAL: tblproducts freedomain=once, terms annually /
 * biennially / triennially, TLDs .com .net .org .info on all 12 hosting
 * products (read from the live DB 2026-12-05). First year only.
 *
 * Owns id="plans" on the homepage — the hero, the ticker and the closing CTA
 * all point at it.
 */
const TERM: TermKey = "triennially";
const FREE_TLDS = ".com, .net, .org or .info";

function dealPct(plan: Plan): number {
  const q = quote(plan, TERM);
  const perMonth = q.bf?.perMonth ?? q.perMonth;
  return Math.round((1 - perMonth / q.monthlyRate) * 100);
}

/** Highest saving on the page, for the hero/section badge ("up to 61% off"). */
export const MAX_DEAL_PCT = Math.max(...planGroups.flatMap((g) => g.plans.map(dealPct)));

function PlanCard({ group, plan }: { group: PlanGroup; plan: Plan }) {
  const q = quote(plan, TERM);
  const sale = q.bf;
  const perMonth = sale?.perMonth ?? q.perMonth;
  const today = sale?.today ?? q.today;
  const pct = dealPct(plan);
  const featured = plan.popular;
  /* EVERY line of the WHMCS product description (tblproducts.description,
     identical per group, read 2026-12-05): the three per-tier specs, then the
     group's shared list from data/pricing.ts in the store's own order and
     wording. Plus the free first-year domain, which WHMCS gives on this term
     (freedomain) but does not list in the description. */
  const features = [
    plan.specs.sites,
    plan.specs.visits,
    `${plan.specs.memory} RAM`,
    "Free domain for 1 year",
    ...plan.includes,
  ];

  return (
    <li className="flex">
      <article
        className={cn(
          "relative flex w-full flex-col rounded-2xl bg-surface p-6",
          featured ? "rounded-t-none ring-2 ring-primary shadow-e5" : "ring-1 ring-line",
        )}
      >
        {featured && (
          <span className="absolute inset-x-[-2px] bottom-full rounded-t-2xl bg-primary py-1.5 text-center text-micro font-semibold uppercase tracking-[0.12em] text-white">
            {tx("Most popular")}
          </span>
        )}
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-h4 font-semibold text-fg">{tx(plan.name)}</h3>
          <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-micro font-bold text-primary">
            {/* Short form for the badge row (ES "dto."), so long plan names stay on one line. */}
            {pct}% {tc("deal-badge", "off")}
          </span>
        </div>
        <p className="mt-1.5 min-h-10 text-small text-fg-secondary">{tx(plan.summary)}</p>

        <p className="mt-5 text-small text-fg-muted">
          <span className="sr-only">{tx("Regular monthly price ")}</span>
          <span className="line-through">{tx(formatPrice(q.monthlyRate))}</span>
        </p>
        <p className="flex items-baseline gap-1">
          <span className="tabular text-[44px] font-semibold leading-none tracking-[-0.03em] text-fg">{tx(formatPrice(perMonth))}</span>
          <span className="text-body text-fg-muted">{tx("/mo")}</span>
        </p>
        <p className="mt-2 text-small font-semibold text-success">{tx("+ Free domain for 1 year")}</p>

        <Button
          href={lh(orderUrl(group, plan, TERM))}
          variant={featured ? "primary" : "outline"}
          size="lg"
          className="mt-5 w-full"
        >
          {tx("Choose plan")}
        </Button>

        <p className="mt-3 text-micro text-fg-muted">
          {tx(`Today you pay ${formatPrice(today)} for 36 months. Renews at ${formatPrice(q.total)} for 36 months (${formatPrice(q.perMonth)}/mo).`)}
        </p>

        <ul className="mt-6 flex flex-col gap-2.5 border-t border-line pt-6">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-small text-fg">
              <span aria-hidden="true" className="icon-check mt-0.5 h-4 w-4 shrink-0 text-success-fill" />
              {tx(f)}
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

function Panel({ group }: { group: PlanGroup }) {
  return (
    <ul className="mt-8 grid gap-x-4 gap-y-12 pt-8 sm:grid-cols-2 xl:grid-cols-4">
      {group.plans.map((plan) => (
        <PlanCard key={plan.slug} group={group} plan={plan} />
      ))}
    </ul>
  );
}

export function DealPlans() {
  const sale = blackFridayActive();
  const starter = planGroups[0]?.plans[0];
  const firstMonth = starter ? quote(starter, "monthly") : null;
  return (
    <section id="plans" aria-labelledby="deal-plans-heading" className="scroll-mt-24 bg-canvas-secondary py-14 sm:py-20">
      <Container width="wide">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="deal-plans-heading" className="display-lg text-fg">
            {sale ? tx("Lock in your Christmas deal") : tx("Pick your plan")}
          </h2>
          <p className="mt-4 text-body-lg text-fg-secondary">{tx("For websites, stores and blogs.")}</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {["30-day money-back guarantee", "Free migration", ...(sale ? [`Up to ${MAX_DEAL_PCT}% off`] : [])].map((b) => (
              <li key={b} className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-micro font-semibold text-fg ring-1 ring-line">
                <span aria-hidden="true" className="icon-check h-3.5 w-3.5 text-success-fill" />
                {tx(b)}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <DealPlansTabs
            tabs={planGroups.map((g) => ({
              id: g.id,
              label: g.id === "cloud" ? "Cloud" : g.id === "wordpress" ? "WordPress" : "WooCommerce",
              panel: <Panel group={g} />,
            }))}
          />
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <Button href={lh("/pricing")} variant="text" size="md">{tx("View all features and terms")}</Button>
          <p className="max-w-3xl text-micro text-fg-muted">
            {tx("All prices shown are for a 36-month plan, paid upfront. The monthly rate is the total plan price divided by the number of months.")}{" "}
            {sale ? tx(`The Christmas Sale takes ${Math.round(BLACK_FRIDAY.pct * 100)}% off your first payment; renewals are at the regular price.`) : null}{" "}
            {tx(`Free domain: one ${FREE_TLDS} registration free for the first year with 12, 24 or 36-month plans, then the regular domain price.`)}{" "}
            {starter && firstMonth
              ? tx(`Prefer to pay monthly? ${starter.name} is ${formatPrice(firstMonth.bf?.today ?? firstMonth.today)} for the first month including setup, then ${formatPrice(firstMonth.total)}/mo.`)
              : null}
          </p>
        </div>
      </Container>
    </section>
  );
}
