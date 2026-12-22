import Link from "next/link";
import { ArrowUpRight, Grid, Headline } from "@/components/ref/kit";
import { TUTORIALS } from "../_content";
import { RelatedPhoto } from "./mocks";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/** Tutorials band — same geometry as /automations (see that page for measurements). */
export function Tutorials() {
  return (
    <section aria-labelledby="cd-tutorials-heading" className="bg-canvas-dark py-12 xl:py-12">
      <Grid>
        <Headline
          id="cd-tutorials-heading"
          title={tx(TUTORIALS.title)}
          tone="dark"
          className="mb-10 xl:mb-12"
        />

        <ul className="grid gap-6 md:grid-cols-3">
          {TUTORIALS.cards.map((card) => (
            <li key={card.key}>
              <Link href={lh(card.href)} className="group flex flex-col gap-4">
                <RelatedPhoto
                  kind={card.key}
                  className="overflow-hidden rounded-lg ring-1 ring-line-on-dark transition-transform duration-fast group-hover:-translate-y-0.5"
                />
                <h3 className="text-center text-[18px] leading-[26px] font-semibold tracking-[-0.09px] text-fg-on-dark group-hover:underline">
                  {tx(card.title)}
                </h3>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link
            href={lh(TUTORIALS.ctaHref)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-12 text-body font-semibold text-white transition-colors duration-fast hover:bg-brand-500"
          >
            {tx(TUTORIALS.cta)}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Grid>
    </section>
  );
}
