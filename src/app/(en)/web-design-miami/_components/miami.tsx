import Link from "next/link";
import { cn } from "@/lib/utils";
import { industries, industryPath } from "@/data/industries";
import { BODY, H2, Wrap } from "@/app/(en)/website-design/_components/hg";
import { AREAS, LOCAL } from "../_content";

/**
 * Miami-only sections for /web-design-miami, in the /website-design visual
 * language (same H2, body colour, 24px cards on #f4f5ff, Wrap widths).
 */

const ICONS = [
  // speech bubbles (two languages)
  <path key="a" d="M4 5h11v8H9l-4 3v-3H4zM15 9h5v8h-1v3l-4-3h-4v-2" />,
  // map pin
  <path key="b" d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  // phone
  <path key="c" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
];

export function Local() {
  return (
    <section id="miami" aria-labelledby="miami-local-heading" className="scroll-mt-40 bg-white py-24 lg:py-32">
      <Wrap>
        <h2 id="miami-local-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          Built for how Miami does business
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          A website for a Miami business has to speak to a bilingual city and show up in local searches. Ours are designed for both.
        </p>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {LOCAL.map((c, i) => (
            <li key={c.title} className="rounded-[24px] bg-[#f4f5ff] p-8">
              <span className="grid size-12 place-items-center rounded-full bg-primary text-white">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[i]}
                </svg>
              </span>
              <h3 className="mt-6 text-[20px] font-bold text-[#18181a]">{c.title}</h3>
              <p className={cn("mt-3 text-[16px] leading-[1.6]", BODY)}>{c.body}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

export function Areas() {
  return (
    <section id="areas" aria-labelledby="miami-areas-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <div className="rounded-[24px] bg-[linear-gradient(135deg,#0b0b12_0%,#141a28_55%,#1d2f6b_100%)] p-8 text-white sm:p-12 lg:p-16">
          <h2 id="miami-areas-heading" className={cn(H2, "max-w-[720px] text-white!")}>
            Web design across Miami-Dade and Broward
          </h2>
          <p className="mt-5 max-w-[620px] text-[18px] text-white/75">
            We design websites for businesses all over South Florida, and we build your site’s service-area pages around the neighborhoods you actually work in.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
            {Object.entries(AREAS).map(([county, places]) => (
              <div key={county}>
                <h3 className="text-[14px] font-semibold tracking-[0.08em] text-[#b4c1ff] uppercase">{county} County</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {places.map((p) => (
                    <li key={p} className="rounded-full bg-white/[0.08] px-4 py-2 text-[15px] text-white ring-1 ring-white/10">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

const EXTRA = [
  { name: "Restaurants", href: "/restaurant-websites" },
  { name: "Cleaning companies", href: "/cleaning-company-websites" },
];

export function Trades() {
  const list = [...industries.map((i) => ({ name: i.en.name, href: industryPath(i.slug, "en") })), ...EXTRA];
  return (
    <section id="trades" aria-labelledby="miami-trades-heading" className="scroll-mt-40 bg-white pb-24 lg:pb-32">
      <Wrap>
        <h2 id="miami-trades-heading" className={cn(H2, "mx-auto max-w-[760px] text-center")}>
          Websites for Miami businesses in every trade
        </h2>
        <p className={cn("mx-auto mt-5 max-w-[640px] text-center text-[18px]", BODY)}>
          See what we build for your kind of business, from salons in Coral Gables to contractors in Doral.
        </p>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="flex h-full items-center justify-between gap-3 rounded-[16px] bg-[#f4f5ff] px-5 py-4 text-[16px] font-semibold text-[#18181a] transition-colors hover:bg-[#e6e9ff]"
              >
                {t.name}
                <span aria-hidden="true" className="text-primary">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
