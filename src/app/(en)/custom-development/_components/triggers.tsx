import { CtaButton, Grid } from "@/components/ref/kit";
import { TRIGGERS } from "../_content";
import { FeatureIcon } from "./visuals";
import { RequestMock } from "./mocks";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/** Triggers band — same geometry as /automations (see that page for measurements). */
export function Triggers() {
  return (
    <section aria-labelledby="cd-triggers-heading" className="bg-canvas-dark py-12 xl:py-12">
      <Grid>
        <div className="overflow-hidden rounded-2xl bg-surface-dark">
          <div className="grid items-center gap-10 xl:grid-cols-2 xl:gap-x-12">
            {/* The art bleeds to the panel's left and top edges but must not
                run into the feature row beneath it, hence the bottom inset. */}
            <RequestMock />

            <div className="flex flex-col px-6 pb-6 md:px-10 xl:py-12 xl:pr-20 xl:pl-0">
              <h2
                id="cd-triggers-heading"
                className="text-[28px] leading-9 font-normal tracking-[-0.14px] text-fg-on-dark lg:text-[32px] lg:leading-10 lg:tracking-[-0.16px]"
              >
                {tx(TRIGGERS.title)}
              </h2>
              <p className="mt-4 text-body text-fg-on-dark-secondary">{tx(TRIGGERS.body)}</p>
              <div className="mt-6">
                <CtaButton
                  href={lh(TRIGGERS.ctaHref)}
                  tone="on-dark"
                  className="h-10 px-6 text-[14px]"
                >
                  {tx(TRIGGERS.cta)}
                </CtaButton>
              </div>
            </div>
          </div>

          <ul className="grid gap-x-12 gap-y-6 px-6 pb-10 md:px-10 xl:grid-cols-3 xl:px-12 xl:pb-12">
            {TRIGGERS.features.map((f) => (
              <li key={f.title} className="flex flex-col gap-2">
                <FeatureIcon kind={f.icon} className="size-10 text-brand-500" />
                <p className="text-[20px] leading-7 tracking-[-0.1px] text-fg-on-dark">{tx(f.title)}</p>
                <p className="text-body text-fg-on-dark-secondary">{tx(f.body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </Grid>
    </section>
  );
}
