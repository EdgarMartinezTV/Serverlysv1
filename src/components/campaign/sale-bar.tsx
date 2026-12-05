import { Grid } from "@/components/ref/kit";
import { DealCountdown } from "@/components/campaign/deal-countdown";
import { BLACK_FRIDAY, blackFridayActive, formatPrice, groupById, maxDealPct, quote } from "@/data/pricing";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Sale bar — the deal band the reference runs directly under the hero of every
 * product page (2026-12-05, Edgar: "there are pages that do not fully
 * implement the sale strategy"). One line of offer, one line of real terms,
 * the countdown (only when the promotion has a real end date) and Claim deal.
 *
 * Renders NOTHING outside the sale (blackFridayActive), so pages need no
 * cleanup when it ends.
 *
 * Presets use the real store figures (quote() / data/pricing.ts). Products
 * priced elsewhere (business email, ConvoAI) pass their own `title` / `sub`.
 */
type Preset = "hosting" | "domain";

const FREE_TLDS = ".com, .net, .org or .info";

function preset(kind: Preset) {
  const starter = groupById("cloud")?.plans.find((p) => p.tier === "starter");
  const q = starter ? quote(starter, "triennially") : null;
  const upTo = `${maxDealPct()}%`;
  if (kind === "domain")
    return {
      title: "Get your domain free for 1 year",
      sub: `A ${FREE_TLDS} is free for the first year with any 12, 24 or 36-month hosting plan, and hosting is up to ${upTo} off in the Christmas Sale.`,
      cta: "See hosting deals",
      href: "/pricing",
    };
  return {
    title: `Up to ${upTo} off hosting + free domain for 1 year`,
    sub: q?.bf
      ? `From ${formatPrice(q.bf.perMonth)}/mo on 36 months (${formatPrice(q.bf.today)} today), with free migration and a 30-day money-back guarantee.`
      : "Free migration and a 30-day money-back guarantee on every plan.",
    cta: "Claim deal",
    href: "/pricing",
  };
}

export function SaleBar({
  kind = "hosting",
  title,
  sub,
  cta,
  href,
}: {
  kind?: Preset;
  title?: string;
  sub?: string;
  cta?: string;
  href?: string;
}) {
  if (!blackFridayActive()) return null;
  const p = preset(kind);
  return (
    <section aria-label={tx("Christmas Sale")} className="relative isolate overflow-hidden bg-[#050d24] py-7 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(45%_120%_at_85%_50%,rgb(0_0_255/0.45)_0%,transparent_70%)]"
      />
      <Grid>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-[760px]">
            <span className="inline-flex rounded-full bg-error-fill px-3 py-1 text-micro font-semibold tracking-[0.08em] text-white uppercase">
              {tx("Christmas Sale")}
            </span>
            <p className="mt-3 font-display text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] leading-tight font-semibold tracking-[-0.02em]">
              {tx(title ?? p.title)}
            </p>
            <p className="mt-1.5 text-small text-white/75">{tx(sub ?? p.sub)}</p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:shrink-0">
            {BLACK_FRIDAY.ends && <DealCountdown endsAt={BLACK_FRIDAY.ends} />}
            <a
              href={lh(href ?? p.href)}
              className="inline-flex h-12 min-w-[170px] items-center justify-center rounded-md bg-white px-7 text-body font-semibold text-fg transition-colors hover:bg-canvas-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {tx(cta ?? p.cta)}
            </a>
          </div>
        </div>
      </Grid>
    </section>
  );
}
