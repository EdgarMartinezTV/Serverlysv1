import { Grid } from "@/components/ref/kit";
import { BOOKING_EMBED_URL, BOOKING_URL } from "@/data/company";
import { BOOKING } from "../_content";
import { t as tx } from "@/i18n/t";

/**
 * Book the mapping call (2026-12-22). Edgar's Google Calendar appointment
 * schedule, embedded so a visitor picks a time without leaving the page. Every
 * "Book the mapping call" button on /automations points here (#book). Before
 * this, they opened a WHMCS sales ticket, and tickets are clients-only, so a
 * new visitor hit a login wall.
 *
 * The iframe needs frame-src https://calendar.google.com, set for this path
 * only in next.config.ts. The plain link under it is the fallback for anyone
 * whose browser blocks third-party frames.
 */
export function Booking() {
  return (
    <section id="book" aria-labelledby="n8n-book-heading" className="scroll-mt-24 bg-canvas-dark py-16 lg:py-24">
      <Grid>
        <div className="mx-auto max-w-[760px] text-center">
          <h2 id="n8n-book-heading" className="display-lg text-fg-on-dark">
            {tx(BOOKING.title)}
          </h2>
          <p className="mt-4 text-body-lg text-fg-on-dark-muted">{tx(BOOKING.lede)}</p>
        </div>
        <div className="mx-auto mt-10 max-w-[980px] overflow-hidden rounded-2xl bg-white ring-1 ring-white/10">
          <iframe
            src={BOOKING_EMBED_URL}
            title={tx(BOOKING.frameTitle)}
            loading="lazy"
            className="block h-[720px] w-full border-0 md:h-[680px]"
          />
        </div>
        <p className="mt-5 text-center text-body text-fg-on-dark-muted">
          {tx(BOOKING.fallbackPrefix)}{" "}
          <a href={BOOKING_URL} target="_blank" rel="noopener" className="font-semibold text-primary-on-dark underline underline-offset-2">
            {tx(BOOKING.fallbackLink)}
          </a>
        </p>
      </Grid>
    </section>
  );
}
