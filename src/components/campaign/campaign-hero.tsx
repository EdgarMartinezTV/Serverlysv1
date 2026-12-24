import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CampaignDecor } from "@/components/campaign/campaign-decor";
import { HeroSnow } from "@/components/campaign/hero-snow";
import { MAX_DEAL_PCT } from "@/components/home/deal-plans";
import type { ActiveCampaign } from "@/campaigns/types";
import { groupById, formatPrice, quote, type Plan } from "@/data/pricing";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/**
 * Seasonal campaign hero — renders whatever campaigns/index.ts says is active
 * (2026-12-04: the Christmas Sale). Layout, prices, terms and checkout path
 * are the ones the Black Friday / Christmas Sale hero used
 * (components/home/black-friday-hero.tsx); the season's look comes entirely
 * from the campaign file: theme, ground, decorations, effect, copy, CTA.
 *
 * ⚠ THE OFFER IS THE REAL ONE: figures come from quote() (WHMCS rounding) for
 * the WHMCS promotion the campaign points at (campaigns/offers.ts). Regular
 * price and renewal sit right under the headline price.
 *
 * ⚠ SEO + LCP: every word here is server-rendered. The snowfall is a client
 * island loaded after the load event; the headline (the LCP element) never
 * waits for it, and the canvases are absolutely positioned (zero CLS).
 *
 * STACKING (inside this section's own stacking context, back → front)
 *   ground · grid · overhead light · CSS mist (no-WebGL fallback) ·
 *   BACK snow canvas (distant flakes, WebGL mist, middle flakes) ·
 *   decorations (client-drawn) · content · FRONT snow canvas (pointer-events: none)
 */

const STARTER = groupById("cloud")?.plans.find((p) => p.tier === "starter") as Plan;
const LONG = quote(STARTER, "triennially");
const HERO_ID = "campaign-hero";

export function CampaignHero({ campaign }: { campaign: ActiveCampaign }) {
  /* Headline % = the biggest saving on the deal cards (36-month sale price vs
     paying monthly), the way the reference headlines its own "up to 85%".
     The promo's own 37% is named in the fine print below. */
  const promoPct = `${Math.round(campaign.discountPct * 100)}%`;
  const pct = `${MAX_DEAL_PCT}%`;
  const cold = campaign.theme !== "classic";
  return (
    <section id={HERO_ID} className="relative isolate -mt-18 overflow-hidden bg-black" data-campaign={campaign.id} data-theme={campaign.theme}>
      <div aria-hidden="true" className={`absolute inset-0 -z-20 ${campaign.background}`} />
      <div aria-hidden="true" className={`absolute inset-0 -z-[19] bg-grid-dark ${cold ? "opacity-20" : "opacity-40"}`} />
      {cold && (
        <>
          {/* Overhead key light: cold haze the falling snow is lit by. */}
          <div aria-hidden="true" className="winter-keylight pointer-events-none absolute inset-0 -z-[18]" />
          {/* Static mist; hidden once the engine draws its moving mist. */}
          <div aria-hidden="true" className="winter-mist pointer-events-none absolute inset-x-0 bottom-0 -z-[17] h-[46%]" />
        </>
      )}

      {/* 2026-12-24: snow that lands on the baubles, gifts and ice % and
          builds up on them (replaces the WebGL snowfall). */}
      {campaign.effect.engine === "snow" && <HeroSnow />}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Drawn in the browser — see campaign-decor.tsx for why. */}
        <CampaignDecor decorations={campaign.decorations} />
      </div>

      <Container width="wide" className="relative pb-48 pt-36 sm:pb-60 sm:pt-44 lg:pb-52">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* 2026-12-11 (Edgar: "the hero section text exactly like theirs"):
              hostinger.com's hero is five things — sale title, "UP TO N% OFF",
              one line with the from-price, "Claim deal", the guarantee. The
              free-domain pill, second selling line, countdown and proof strip
              were removed to match.
              ⚠ SEO: the big sale title is a <p>, NOT the h1 (Edgar chose this
              2026-12-11). The h1 is the one-line sentence under the badge,
              which says what Serverlys sells. Never make the campaign name
              the h1. */}
          <p
            className={`font-display font-semibold leading-[0.95] tracking-[-0.05em] text-white ${cold ? "[text-shadow:0_2px_30px_rgb(95_139_255/0.35)]" : ""} ${
              campaign.name.length > 12 ? "text-[clamp(3.1rem,1.2rem+6.6vw,7.5rem)]" : "text-[clamp(3.5rem,1.6rem+7.4vw,8.25rem)]"
            }`}
          >
            {tx(campaign.name)}
          </p>

          {/* Sale badge: slab with the "UP TO" seal biting into its left
              edge. Cold themes: frosted crystal with a slow shimmer. Classic:
              the sale-red slab. */}
          <p className="relative mt-3 inline-flex items-center sm:mt-4">
            <span className="sr-only">{tx("Up to")} {tx(pct)}{tx(" OFF")}</span>
            <span
              aria-hidden="true"
              className="absolute -left-[0.7em] top-1/2 z-10 flex size-[clamp(4.25rem,2.6rem+4vw,6.5rem)] -translate-y-1/2 -rotate-[18deg] items-center justify-center text-[clamp(1rem,0.6rem+1vw,1.5rem)]"
            >
              <Seal cold={cold} />
              {/* "Up to" rather than the end date (Edgar, 2026-12-04). Narrow box so
                  "UP TO" stacks on two lines; Spanish "HASTA" stays on one. */}
              <span className={`relative max-w-[2.6em] text-center font-display font-bold uppercase leading-[0.9] tracking-[-0.02em] ${cold ? "text-brand-800" : "text-fg"}`}>{tx("Up to")}</span>
            </span>
            {cold ? (
              <span
                aria-hidden="true"
                className="ice-banner relative rounded-[clamp(0.75rem,0.4rem+0.8vw,1.25rem)] py-[0.06em] pl-[1.45em] pr-[0.3em] font-display text-[clamp(2.75rem,1.2rem+5.2vw,6rem)] font-bold leading-[1.05] tracking-[-0.04em] text-white sm:pl-[1.15em]"
              >
                <span className="ice-shimmer" />
                <span className="relative">{tx(pct)}{tx(" OFF")}</span>
              </span>
            ) : (
              <span
                aria-hidden="true"
                className="rounded-[clamp(0.75rem,0.4rem+0.8vw,1.25rem)] bg-error-fill py-[0.06em] pl-[1.45em] pr-[0.3em] font-display text-[clamp(2.75rem,1.2rem+5.2vw,6rem)] font-bold leading-[1.05] tracking-[-0.04em] text-white shadow-[0_18px_40px_-16px_rgb(231_58_71/0.7)] sm:pl-[1.15em]"
              >
                {tx(pct)}{tx(" OFF")}</span>
            )}
          </p>

          <h1 className="mt-7 max-w-[760px] text-balance text-[clamp(1.0625rem,0.95rem+0.45vw,1.375rem)] lg:max-w-none lg:[text-wrap:nowrap] font-medium leading-snug text-white sm:mt-9">
            {tx("Launch and grow your business with one AI-powered platform, from")}{" "}
            {tx(formatPrice(LONG.bf?.perMonth ?? LONG.perMonth))}{tx("/mo.*")}
          </h1>

          <div className="mt-8">
            <Button href={lh(campaign.cta.href)} variant="inverse" size="lg">{tx(campaign.cta.label)}</Button>
          </div>

          <p className="mt-6 flex items-center gap-2 text-body font-medium text-white">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
              <path d="M8 1.5 2.75 3.5v4c0 3.2 2.2 5.6 5.25 7 3.05-1.4 5.25-3.8 5.25-7v-4L8 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="m5.75 8.1 1.6 1.6 2.9-3.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>{tx("30-day money-back guarantee")}</p>

          <p className="mt-5 max-w-2xl text-micro text-fg-on-dark-muted">{tx(`*Starter Cloud on a 36-month plan: ${formatPrice(LONG.bf?.today ?? LONG.today)} today with ${promoPct} off your first payment. Renewal prices are on every plan below.`)}</p>
        </div>

      </Container>
    </section>
  );
}

/** 16-point scalloped seal. Cold: packed snow with a blue drop. Classic: white sticker. */
function Seal({ cold }: { cold: boolean }) {
  const points = 16;
  const d = Array.from({ length: points * 2 }, (_, i) => {
    const a = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 === 0 ? 50 : 44;
    return `${i === 0 ? "M" : "L"}${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" className={`absolute inset-0 h-full w-full ${cold ? "drop-shadow-[0_8px_16px_rgb(0_12_80/0.55)]" : "drop-shadow-[0_8px_14px_rgb(0_0_0/0.35)]"}`}>
      {cold && (
        <defs>
          <radialGradient id="campaign-seal" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.75" stopColor="#f1f5ff" />
            <stop offset="1" stopColor="#d3e0ff" />
          </radialGradient>
        </defs>
      )}
      <path d={`${d} Z`} fill={cold ? "url(#campaign-seal)" : "#fff"} strokeLinejoin="round" stroke="#fff" strokeWidth="5" />
    </svg>
  );
}
