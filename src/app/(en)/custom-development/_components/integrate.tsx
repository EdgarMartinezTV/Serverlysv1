import { Check, CtaButton, Grid } from "@/components/ref/kit";
import { INTEGRATE } from "../_content";
import { IntegrateArt } from "./visuals";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/** Integrate band — same geometry as /automations (see that page for measurements). */
export function Integrate() {
  return (
    <section
      id="platforms"
      aria-labelledby="cd-integrate-heading"
      className="scroll-mt-32 bg-canvas-dark py-12 xl:py-12"
    >
      <Grid>
        <div className="grid gap-10 xl:grid-cols-2 xl:items-center xl:gap-x-20">
          <div className="flex flex-col">
            <h2
              id="cd-integrate-heading"
              className="text-[36px] leading-[44px] font-normal tracking-[-0.18px] text-fg-on-dark"
            >
              {tx(INTEGRATE.title)}
            </h2>

            <p className="mt-4 text-body text-fg-on-dark-secondary">{tx(INTEGRATE.body)}</p>

            {/* Chips wrap rather than sitting in a grid: the reference fits
                three on one line at 1440 and one on the next, which is what a
                flex wrap does for free at every width in between. */}
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-3">
              {INTEGRATE.chips.map((chip) => (
                <li
                  key={chip}
                  className="flex items-center gap-2 text-[14px] leading-5 text-fg-on-dark-secondary"
                >
                  <Check className="size-5 shrink-0 text-success-fill" />
                  {tx(chip)}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <CtaButton href={lh("#book")} tone="on-dark">
                {tx(INTEGRATE.cta)}
              </CtaButton>
            </div>
          </div>

          <IntegrateArt className="rounded-2xl" />
        </div>
      </Grid>
    </section>
  );
}
