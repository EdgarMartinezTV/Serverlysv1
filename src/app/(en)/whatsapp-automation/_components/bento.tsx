import { Grid, Headline } from "@/components/ref/kit";
import { BENTO } from "../_content";
import { AnswerMock, BookMock, CaptureMock, FollowMock } from "./mocks";
import { t as tx } from "@/i18n/t";

/** Bento band — same geometry as /automations (see that page for measurements). */
export function Bento() {
  const [answer, capture, book, follow] = BENTO.cards;

  return (
    <section
      id="what-it-does"
      aria-labelledby="wa-bento-heading"
      className="scroll-mt-32 bg-canvas-dark py-12 xl:py-12"
    >
      <Grid>
        <Headline
          id="wa-bento-heading"
          title={tx(BENTO.title)}
          tone="dark"
          className="mb-10 xl:mb-12"
        />

        <div className="grid gap-4 xl:grid-cols-[524fr_740fr]">
          <Card title={tx(answer.title)} body={tx(answer.body)} art={<AnswerMock />} />

          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card title={tx(capture.title)} body={tx(capture.body)} art={<CaptureMock />} />
              <Card title={tx(book.title)} body={tx(book.body)} art={<BookMock />} />
            </div>
            <Card title={tx(follow.title)} body={tx(follow.body)} art={<FollowMock />} />
          </div>
        </div>
      </Grid>
    </section>
  );
}

function Card({ title, body, art }: { title: string; body: string; art: React.ReactNode }) {
  return (
    /* `overflow-hidden` is what lets the art meet the card's rounded corners
       without each piece having to carry its own clip path. */
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-surface-dark">
      <div className="flex grow flex-col [&>*]:flex-1">{tx(art)}</div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-[20px] leading-7 font-semibold tracking-[-0.1px] text-fg-on-dark lg:text-[24px] lg:leading-8 lg:tracking-[-0.12px]">
          {tx(title)}
        </h3>
        <p className="text-body text-fg-on-dark-secondary">{tx(body)}</p>
      </div>
    </article>
  );
}
