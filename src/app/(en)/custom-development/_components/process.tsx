import { CtaButton, Grid, Headline } from "@/components/ref/kit";
import { PROCESS } from "../_content";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/** Process band — same geometry as /automations (see that page for measurements). */
export function Process() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="cd-process-heading"
      className="scroll-mt-32 bg-canvas-dark py-12 xl:py-12"
    >
      <Grid>
        <Headline
          id="cd-process-heading"
          title={tx(PROCESS.title)}
          description={tx(PROCESS.description)}
          tone="dark"
          className="mb-10 xl:mb-12"
        />

        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PROCESS.steps.map((step) => (
            <li key={step.key} className="flex h-full flex-col rounded-3xl bg-surface-dark p-6">
              {/* The step number is decorative — the list is already ordered,
                  so announcing "01" as content would just repeat it. */}
              <span
                aria-hidden
                className="text-[14px] leading-5 font-semibold tracking-[0.08em] text-brand-400"
              >
                {tx(step.n)}
              </span>
              <h3 className="mt-3 text-[20px] leading-7 font-semibold tracking-[-0.1px] text-fg-on-dark">
                {tx(step.title)}
              </h3>
              <p className="mt-2 text-body text-fg-on-dark-secondary">{tx(step.body)}</p>
            </li>
          ))}
        </ol>


        <div className="mt-10 flex justify-center">
          <CtaButton href={lh("#book")} tone="on-dark">
            {tx(PROCESS.cta)}
          </CtaButton>
        </div>
      </Grid>
    </section>
  );
}

