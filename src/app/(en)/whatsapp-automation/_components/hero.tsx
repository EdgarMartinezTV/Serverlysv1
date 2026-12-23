import { Check, CtaButton, Grid, ShieldCheck } from "@/components/ref/kit";
import { HERO } from "../_content";
import { HeroArt } from "./art";
import { PoweredByConvoAI } from "./powered-by";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/** Hero band — same geometry as /automations (see that page for measurements). */
export function Hero() {
  return (
    <section aria-labelledby="wa-hero-heading" className="relative isolate overflow-hidden bg-canvas-dark pt-9 pb-14 md:pb-16 xl:pb-20">
      <Grid>
        <div className="flex flex-col items-stretch gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-x-20">
          <div className="xl:w-[580px] xl:shrink-0">
            <p className="mb-2 text-[18px] leading-[26px] font-semibold tracking-[-0.09px] text-fg-on-dark lg:text-[20px] lg:leading-7 lg:tracking-[-0.1px]">
              {tx(HERO.eyebrowPrefix)}
              <span className="text-primary-on-dark">{tx(HERO.eyebrowAccent)}</span>
              {tx(HERO.eyebrowSuffix)}
            </p>

            <h1
              id="wa-hero-heading"
              className="display-lg mb-6 text-fg-on-dark"
            >
              {tx(HERO.title)}
            </h1>

            <ul className="mb-[22px] flex flex-col gap-2">
              {HERO.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-body text-fg-on-dark">
                  <Check className="size-5 shrink-0 text-success-fill" />
                  <span>{tx(b)}</span>
                </li>
              ))}
            </ul>

            <CtaButton href={lh("#plans")} tone="on-dark" className="w-full xl:w-auto">
              {tx(HERO.cta)}
            </CtaButton>

            <p className="mt-3 flex items-center gap-2 text-body text-fg-on-dark">
              <ShieldCheck className="size-5 shrink-0" />
              {tx(HERO.guarantee)}
            </p>
            <PoweredByConvoAI className="mt-4" />
          </div>

          {/*
           * Inline SVG rather than <Image>: the reference's hero file is
           * Hostinger's, so this is redrawn (see visuals.tsx). Being inline it
           * is also part of the document, which means no LCP image request to
           * prioritise and no layout shift to reserve against.
           */}
          <div className="xl:max-w-[700px] xl:flex-1">
            <HeroArt />
          </div>
        </div>
      </Grid>
    </section>
  );
}
