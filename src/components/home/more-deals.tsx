import Link from "next/link";
import { Container } from "@/components/ui/container";
import { BLACK_FRIDAY, bfPrice, blackFridayActive, formatPrice } from "@/data/pricing";
import { billing } from "@/data/company";
import { MAX_DEAL_PCT } from "@/components/home/deal-plans";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * "Explore more deals" — the reference's row of four promo cards under its
 * plans (all offers · domains · AI app · VPS). Ours are the products the
 * Christmas Sale actually covers.
 *
 * ⚠ Every figure is a real store price:
 *   · ConvoAI Pro $49/mo (data/ai-agent-plans.ts, WHMCS pid 39, in promo #8)
 *   · Email Essentials $5.95/mo (app/(en)/business-email, WHMCS "Email
 *     Solutions", in promo #8)
 *   · Domain: NOT discounted by the promo — the card sells the free first-year
 *     domain that yearly hosting plans include (tblproducts.freedomain).
 * Sale prices come from bfPrice() (WHMCS rounding) and are first-month only.
 */
const CONVOAI_PRO = 49;
const EMAIL_FROM = 5.95;
/** One-time email setup fee (also in the 37% promo). */
const EMAIL_SETUP = 2.95;

export function MoreDeals() {
  const sale = blackFridayActive();
  const pct = `${Math.round(BLACK_FRIDAY.pct * 100)}%`;
  const cards = [
    {
      kicker: sale ? "All offers" : "All plans",
      title: sale ? `Up to ${MAX_DEAL_PCT}% off hosting` : "Every hosting plan",
      body: "Cloud, WordPress and WooCommerce hosting with free migration and a 30-day money-back guarantee.",
      price: null as null | { was: string; now: string; unit: string },
      cta: "See all plans",
      href: "/pricing",
    },
    {
      kicker: "Domains",
      title: "Get your domain free for a year",
      body: "A .com, .net, .org or .info is free for the first year with any 12, 24 or 36-month hosting plan.",
      price: null,
      cta: "Search a domain",
      href: "/register-domain",
    },
    {
      kicker: "ConvoAI Pro",
      title: "An AI agent that answers 24/7",
      body: "Website chat, WhatsApp and email answered by an AI trained on your business, with hand-off to your team.",
      price: { was: formatPrice(CONVOAI_PRO), now: formatPrice(sale ? bfPrice(CONVOAI_PRO) : CONVOAI_PRO), unit: sale ? "/first month" : "/mo" },
      cta: sale ? "Claim deal" : "See ConvoAI Pro",
      href: sale ? billing.order("convoai", "convoai-pro") : "/ai-agents",
    },
    {
      kicker: "Business email",
      title: "Email at your own domain",
      body: `Webmail, IMAP and secure SMTP that work on your phone, in Outlook and in Apple Mail. Plus a one-time ${formatPrice(sale ? bfPrice(EMAIL_SETUP) : EMAIL_SETUP)} setup fee.`,
      price: { was: formatPrice(EMAIL_FROM), now: formatPrice(sale ? bfPrice(EMAIL_FROM) : EMAIL_FROM), unit: sale ? "/first month" : "/mo" },
      cta: sale ? "Claim deal" : "See email plans",
      href: "/business-email",
    },
  ];

  return (
    <section aria-labelledby="more-deals-heading" className="bg-canvas py-14 sm:py-20">
      <Container width="wide">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="more-deals-heading" className="display-md text-fg">{sale ? tx("More Christmas Sale deals") : tx("More ways to get online")}</h2>
            <p className="mt-3 text-body-lg text-fg-secondary">
              {sale ? tx(`${pct} off your first payment on hosting, business email and ConvoAI Pro.`) : tx("Domains, email and AI, all in one account.")}
            </p>
          </div>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c, i) => (
            <li key={c.kicker} className="flex">
              <Link
                href={lh(c.href)}
                className={`group flex w-full flex-col rounded-2xl p-6 transition-shadow duration-fast hover:shadow-e3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  i === 0 ? "bg-[linear-gradient(160deg,var(--color-brand-700),var(--color-brand-950))] text-white" : "bg-surface ring-1 ring-line"
                }`}
              >
                <span className={`w-fit rounded-full px-2.5 py-1 text-micro font-semibold ${i === 0 ? "bg-white/15 text-white" : "bg-brand-50 text-primary"}`}>{tx(c.kicker)}</span>
                <span className={`mt-5 block text-body-lg font-semibold ${i === 0 ? "text-white" : "text-fg"}`}>{tx(c.title)}</span>
                <span className={`mt-2 block flex-1 text-small ${i === 0 ? "text-fg-on-dark-secondary" : "text-fg-secondary"}`}>{tx(c.body)}</span>
                {c.price && (
                  <span className="mt-5 flex items-baseline gap-2">
                    {sale && <span className="text-small text-fg-muted line-through">{tx(c.price.was)}</span>}
                    <span className="tabular text-h3 font-semibold text-fg">{tx(c.price.now)}</span>
                    <span className="text-small text-fg-muted">{tx(c.price.unit)}</span>
                  </span>
                )}
                <span className={`mt-5 inline-flex items-center gap-1.5 text-small font-semibold ${i === 0 ? "text-white" : "text-primary"}`}>
                  {tx(c.cta)}
                  <span aria-hidden="true" className="transition-transform duration-fast group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
