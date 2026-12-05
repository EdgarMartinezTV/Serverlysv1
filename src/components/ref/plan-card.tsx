"use client";

import { cn } from "@/lib/utils";
import { dealPct, formatPrice, orderUrl, quote, type Plan, type PlanGroup } from "@/data/pricing";
import { FeatureIcon } from "./feature-icon";
import { useTerm } from "./term";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * The reference's plan card, shared by /ecommerce-hosting and /pricing.
 *
 * Measured shape: max 360px wide, 16px radius, a discount pill top-right, the
 * name, one line of description, the struck monthly price, the term's rate at
 * 32/40 semibold beside "/mo", a full-width CTA, the "today you pay" line, a
 * rule, then the feature list. The featured tier is inverted to the dark surface.
 *
 * Two rules are enforced here rather than left to callers: a discounted rate
 * never renders without the monthly price it discounts, and a setup fee is
 * printed because it is a real charge at checkout.
 */

/** The featured tier is inverted, as the reference inverts its first card. */
/**
 * 2026-10-03 card, after the reference's pricing page: saving pill in the
 * corner, standard rate struck through above the price, CTA, renewal line,
 * then the RESOURCES that differ per tier and the "Why this plan?" note.
 *
 * The 13-line store feature list is identical on every tier, so it is no
 * longer repeated inside each card: /pricing prints it once under the grid
 * (see `IncludedEverywhere`). Both numbers stay on every card, per the rule
 * in data/pricing.ts.
 */
/**
 * Cards in one row share their rows (CSS subgrid): the badge row, name, summary,
 * prices, CTA and everything after line up across the grid even when the
 * featured card's pills wrap to a second line. Callers put this on the <li>
 * wrapping each card; the card itself spans the same 12 rows.
 */
export const PLAN_CARD_ITEM = "row-span-12 grid grid-rows-subgrid gap-y-0";

/**
 * 2026-10-26: priced for the term picked in the nearest <TermSelect> (Hostinger's
 * /pricing). The saving is against paying monthly for the same months, the struck
 * figure is the monthly price, and the line under the button says what is charged
 * today and that the term renews at the same price — which is what WHMCS does.
 */
export function PlanCard({
  plan,
  group,
  why,
  cta,
  surface = "light",
}: {
  plan: Plan;
  group: PlanGroup;
  why?: string;
  cta: string;
  /** "dark" = the card sits on a black page (/migrations): every card is dark, the featured one stays the brand gradient. */
  surface?: "light" | "dark";
}) {
  const featured = Boolean(plan.popular);
  const dark = featured || surface === "dark";
  const { term } = useTerm();
  const q = quote(plan, term);
  const bf = q.bf;
  /* 2026-12-05, the reference's card grammar (same as the homepage deal cards):
     ONE "% off" figure, measured against the plan's no-commitment monthly
     price, which is the figure struck through above the price. While the sale
     runs the big price is the sale price, so the % includes the 37% promo. */
  const pct = dealPct(plan, q.key);
  const pill = featured ? (pct ? `Most popular · ${pct}% off` : "Most popular") : pct ? `${pct}% off` : "No commitment";
  const struck = q.monthlyRate;
  const showStruck = pct > 0;
  const big = bf ? bf.perMonth : q.perMonth;

  /* EVERY line of the WHMCS product description (tblproducts.description):
     the three per-tier specs, then the group's shared list in the store's own
     order, plus the free first-year domain on the terms WHMCS gives it. */
  const features = [
    plan.specs.sites,
    plan.specs.visits,
    `${plan.specs.memory} RAM`,
    ...(q.freeDomain ? ["Free domain for 1 year"] : []),
    ...plan.includes,
  ];

  return (
    <div
      data-convoai-target={`${group.id}-${plan.tier}`}
      className={cn(
        "relative row-span-12 grid grid-rows-subgrid gap-y-0 overflow-hidden rounded-2xl p-6",
        surface === "dark"
          ? featured
            ? "bg-[#2a2a2e] ring-1 ring-white/20"
            : "bg-[#18181a] ring-1 ring-white/10"
          : featured
            ? "bg-[linear-gradient(180deg,var(--color-brand-950)_0%,#040a1c_100%)] shadow-e5"
            : "bg-canvas ring-1 ring-line",
      )}
    >
      {featured && surface !== "dark" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(80%_100%_at_50%_0%,rgb(0_0_255/0.5)_0%,transparent_70%)]"
        />
      )}

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        {/* Every hosting order gets ConvoAI Essentials (WHMCS hook convoai_hosting_bundle.php). */}
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-micro font-semibold",
            dark ? "bg-success-fill text-white" : "bg-success-soft text-success",
          )}
        >
          <span aria-hidden="true">✦</span>{tx(" New: ConvoAI AI chat included")}</span>
        <span
          className={cn(
            "rounded-md px-2 py-0.5 text-micro font-semibold",
            dark ? "bg-white/15 text-white" : "bg-brand-50 text-primary",
          )}
        >
          {tx(pill)}
        </span>
      </div>
      <h3 className={cn("relative mt-2 text-[20px] leading-7 font-semibold tracking-[-0.01em]", dark ? "text-white" : "text-fg")}>
        {tx(plan.name)}
      </h3>
      <p className={cn("relative mt-1.5 min-h-10 text-small", dark ? "text-fg-on-dark-secondary" : "text-fg-secondary")}>
        {tx(plan.summary)}
      </p>

      {/* Struck monthly price; kept (invisible) on the monthly term so rows stay aligned. */}
      <p
        className={cn("relative mt-5 text-small line-through", dark ? "text-fg-on-dark-muted" : "text-fg-muted", !showStruck && "invisible")}
        aria-hidden={!showStruck}
      >
        <span className="sr-only">{bf ? tx("Regular price ") : tx("Monthly price ")}</span>
        {tx(formatPrice(struck))}
      </p>
      <p className="relative flex items-baseline gap-1">
        <span className={cn("tabular text-[40px] leading-none font-semibold tracking-[-0.03em]", dark ? "text-white" : "text-fg")}>
          {tx(formatPrice(big))}
        </span>
        <span className={cn("text-body", dark ? "text-fg-on-dark-secondary" : "text-fg-secondary")}>{tx("/mo")}</span>
      </p>
      {/* The bonus line under the price, where the reference puts "+3 months free". */}
      <p
        className={cn(
          "relative mt-2 text-small font-semibold",
          q.freeDomain ? (dark ? "text-primary-on-dark" : "text-success") : dark ? "text-fg-on-dark-muted" : "text-fg-muted",
        )}
      >
        {q.freeDomain ? tx("+ Free domain for 1 year") : tx("Free domain on 12 months or longer")}
      </p>

      <a
        href={lh(orderUrl(group, plan, q.key))}
        className={cn(
          "relative mt-6 flex h-12 w-full items-center justify-center rounded-md text-body font-semibold transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2",
          featured
            ? "bg-primary text-white hover:bg-primary-hover focus-visible:outline-white"
            : dark
              ? "text-white ring-1 ring-inset ring-white/70 hover:bg-white/10 focus-visible:outline-white"
              : "text-primary ring-1 ring-inset ring-primary hover:bg-primary-soft focus-visible:outline-primary",
        )}
      >
        {tx(cta)}
      </a>

      <p className={cn("relative mt-3 text-micro", dark ? "text-fg-on-dark-muted" : "text-fg-muted")}>
        {bf
          ? q.months === 1
            ? tx(`Christmas Sale: today you pay ${formatPrice(bf.today)}${bf.setup ? `, including a ${formatPrice(bf.setup)} setup fee` : ""} (regular ${formatPrice(q.today)}). Renews at ${formatPrice(q.total)}/mo.`)
            : tx(`Christmas Sale: today you pay ${formatPrice(bf.today)} for ${q.months} months (regular ${formatPrice(q.today)}). Renews at ${formatPrice(q.total)}.`)
          : q.months === 1
            ? tx(`Today you pay ${formatPrice(q.today)}${q.setup ? `, including a one-off ${formatPrice(q.setup)} setup fee` : ""}. Renews at ${formatPrice(q.total)}/mo. Cancel anytime.`)
            : tx(`Today you pay ${formatPrice(q.today)} for ${q.months} months. Renews at the same price. Cancel anytime.`)}
      </p>

      <span aria-hidden className={cn("relative my-6 block h-px", dark ? "bg-white/12" : "bg-line")} />

      <p className={cn("relative text-small font-semibold", dark ? "text-white" : "text-fg")}>{tx("What's included")}</p>
      <ul className="relative mt-3 flex flex-col gap-2.5">
        {features.map((f) => (
          <li key={f} className={cn("flex items-start gap-2.5 text-small leading-5", dark ? "text-white" : "text-fg")}>
            <FeatureIcon text={f} className={cn("size-5 shrink-0", dark ? "text-primary-on-dark" : "text-success-fill")} />
            <span className="flex-1">{tx(f)}</span>
          </li>
        ))}
      </ul>


      {why && (
        <div className="relative self-end pt-6">
          <div className={cn("rounded-xl p-4", dark ? "bg-white/[0.07]" : "bg-canvas-secondary")}>
            <p className={cn("text-small font-semibold", dark ? "text-primary-on-dark" : "text-primary")}>{tx("Why this plan?")}</p>
            <p className={cn("mt-1 text-small", dark ? "text-white" : "text-fg")}>{tx(why)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
