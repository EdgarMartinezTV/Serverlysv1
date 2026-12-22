import { Grid } from "@/components/ref/kit";
import { BOOKING_EMBED_URL, BOOKING_URL } from "@/data/company";
import { BOOKING, PLANS } from "../_content";
import { t as tx } from "@/i18n/t";
import { BookingFrame } from "./booking-frame";

/** Booking band. The calendar itself is hidden until asked for — see booking-frame.tsx. */
export function Booking() {
  return (
    <section id="book" aria-labelledby="cd-book-heading" className="scroll-mt-24 bg-canvas-dark py-16 lg:py-24">
      <Grid>
        <div className="mx-auto max-w-[760px] text-center">
          <h2 id="cd-book-heading" className="display-lg text-fg-on-dark">
            {tx(BOOKING.title)}
          </h2>
          <p className="mt-4 text-body-lg text-fg-on-dark-muted">{tx(BOOKING.lede)}</p>
        </div>
        <BookingFrame src={BOOKING_EMBED_URL} frameTitle={tx(BOOKING.frameTitle)} openLabel={tx(BOOKING.openLabel)}
          fallbackUrl={BOOKING_URL}
          fallbackPrefix={tx(BOOKING.fallbackPrefix)}
          fallbackLink={tx(BOOKING.fallbackLink)}
          plans={PLANS.map((p) => ({ id: p.name, label: tx(p.name) }))}
          planQuestion={tx(BOOKING.planQuestion)}
          planUnsure={tx(BOOKING.planUnsure)}
          planNote={tx(BOOKING.planNote)}
        />
      </Grid>
    </section>
  );
}
