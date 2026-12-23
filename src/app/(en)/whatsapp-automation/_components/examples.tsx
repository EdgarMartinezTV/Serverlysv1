import { Grid, Headline } from "@/components/ref/kit";
import { EXAMPLES } from "../_content";
import { Face } from "./mocks";
import { t as tx } from "@/i18n/t";

/**
 * Example chats, in the reference's review-carousel shape (a row of dark
 * cards running off both edges, faded). ⚠ These are labelled use cases (EXAMPLES) of
 * messages an AI Employee handles, never reviews: the "Use case" tag on every
 * card is load-bearing honesty. Faces are stock models (CREDITS.md).
 */
export function Examples() {
  return (
    <section aria-labelledby="wa-examples-heading" className="overflow-hidden bg-canvas-dark py-12 xl:py-16">
      <Grid>
        <Headline id="wa-examples-heading" title={tx(EXAMPLES.title)} tone="dark" className="mb-10 xl:mb-12" />
      </Grid>
      <div className="relative">
        <ul className="flex snap-x gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:px-10 xl:-ml-[120px] xl:px-0 [&::-webkit-scrollbar]:hidden">
          {EXAMPLES.items.map((e) => (
            <li key={e.who} className="w-[300px] shrink-0 snap-start md:w-[375px]">
              <article className="flex h-full flex-col rounded-2xl bg-surface-dark p-5">
                <div className="flex items-center gap-3">
                  <Face who={e.who} className="size-10" />
                  <p className="flex-1 text-small font-semibold text-fg-on-dark">{tx(e.name)}</p>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-fg-on-dark-secondary">{tx(EXAMPLES.tag)}</span>
                </div>
                <p className="mt-5 text-body text-fg-on-dark">&ldquo;{tx(e.text)}&rdquo;</p>
                <p className="mt-auto flex items-center gap-2 pt-5 text-small text-success-fill">
                  <svg viewBox="0 0 20 20" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 10.5 3 3 7-7" />
                  </svg>
                  {tx(e.outcome)}
                </p>
              </article>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-32 bg-gradient-to-r from-canvas-dark to-transparent xl:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-32 bg-gradient-to-l from-canvas-dark to-transparent xl:block" />
      </div>
    </section>
  );
}
