import { Grid, Headline } from "@/components/ref/kit";
import { BENTO } from "../_content";
import { BookArt, FollowArt, LeadsArt, SkillsArt } from "./art";
import { t as tx } from "@/i18n/t";

/** Bento — the reference's "No-code automation" grid, same proportions (524 / 740). */
export function Bento() {
  const [answer, capture, book, follow] = BENTO.cards;

  return (
    <section id="what-it-does" aria-labelledby="wa-bento-heading" className="scroll-mt-32 bg-canvas-dark py-12 xl:py-12">
      <Grid>
        <Headline id="wa-bento-heading" title={tx(BENTO.title)} tone="dark" className="mb-10 xl:mb-12" />

        <div className="grid gap-4 xl:grid-cols-[524fr_740fr]">
          <Card title={tx(answer.title)} body={tx(answer.body)} art={<SkillsArt />} />

          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card title={tx(capture.title)} body={tx(capture.body)} art={<LeadsArt />} />
              <Card title={tx(book.title)} body={tx(book.body)} art={<BookArt />} />
            </div>
            <Card title={tx(follow.title)} body={tx(follow.body)} art={<FollowArt />} />
          </div>
        </div>
      </Grid>
    </section>
  );
}

function Card({ title, body, art }: { title: string; body: string; art: React.ReactNode }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-surface-dark">
      <div className="grow">{art}</div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-[20px] leading-7 font-semibold tracking-[-0.1px] text-fg-on-dark lg:text-[24px] lg:leading-8 lg:tracking-[-0.12px]">{title}</h3>
        <p className="text-body text-fg-on-dark-secondary">{body}</p>
      </div>
    </article>
  );
}
