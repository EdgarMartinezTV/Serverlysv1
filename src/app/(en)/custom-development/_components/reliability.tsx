import { CtaButton, Grid } from "@/components/ref/kit";
import { RELIABILITY } from "../_content";
import { ReleaseLogArt } from "./visuals";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/** Reliability band — same geometry as /automations (see that page for measurements). */
export function Reliability() {
  return (
    <section aria-labelledby="cd-reliability-heading" className="bg-canvas-dark py-12 xl:py-12">
      <Grid>
        <div className="overflow-hidden rounded-2xl bg-surface-dark">
          <div className="grid items-center gap-10 p-6 md:p-10 xl:grid-cols-2 xl:gap-x-20 xl:py-12 xl:pr-0 xl:pl-12">
            <div className="flex flex-col">
              <h2
                id="cd-reliability-heading"
                className="text-[36px] leading-[44px] font-normal tracking-[-0.18px] text-fg-on-dark"
              >
                {tx(RELIABILITY.title)}
              </h2>
              <p className="mt-4 text-body text-fg-on-dark-secondary">
                {tx(RELIABILITY.body)}
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {RELIABILITY.points.map((p) => (
                  <li key={p.label} className="text-body text-fg-on-dark-secondary">
                    <b className="font-semibold text-fg-on-dark">{tx(p.label)}</b> — {tx(p.detail)}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <CtaButton href={lh("#book")} tone="on-dark">
                  {tx(RELIABILITY.cta)}
                </CtaButton>
              </div>
            </div>

            <ReleaseLogArt className="xl:pr-12" />
          </div>
        </div>
      </Grid>
    </section>
  );
}
