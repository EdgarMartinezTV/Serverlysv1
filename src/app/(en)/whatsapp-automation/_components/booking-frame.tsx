"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The calendar stays hidden until the visitor asks for it (Edgar,
 * 2026-12-22): every "Book…" button on the page links to #book, and clicking
 * one — or the button here — reveals the Google Calendar embed. A visit that
 * lands on /whatsapp-automation#book opens it straight away.
 *
 * The iframe is not even mounted while closed, so the calendar's ~1 MB of
 * Google scripts only loads for people who want to book.
 *
 * Plan carry-over (Edgar, 2026-12-22): each plan card's "Book the scoping
 * call" link carries data-plan; clicking it pre-selects that plan in the
 * picker above the calendar. Google's appointment page can't take prefilled
 * answers, so the choice lives here on the page.
 */
export function BookingFrame({
  src,
  frameTitle,
  openLabel,
  fallbackUrl,
  fallbackPrefix,
  fallbackLink,
  plans,
  planQuestion,
  planUnsure,
  planNote,
}: {
  src: string;
  frameTitle: string;
  openLabel: string;
  fallbackUrl: string;
  fallbackPrefix: string;
  fallbackLink: string;
  plans: { id: string; label: string }[];
  planQuestion: string;
  planUnsure: string;
  planNote: string;
}) {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<string>("");

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#book") setOpen(true);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (a && a.getAttribute("href")?.endsWith("#book")) {
        setOpen(true);
        const chosen = a.getAttribute("data-plan");
        if (chosen) setPlan(chosen);
      }
    };
    const t = setTimeout(fromHash, 0);
    window.addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const options = [...plans, { id: "unsure", label: planUnsure }];
  const picker = (
    <fieldset className="mx-auto mt-8 max-w-[760px] text-center">
      <legend className="mx-auto text-small font-semibold text-fg-on-dark">{planQuestion}</legend>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {options.map((o) => {
          const on = plan === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => setPlan(on ? "" : o.id)}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-small font-semibold transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                on ? "bg-primary text-white ring-1 ring-brand-500" : "text-fg-on-dark-secondary ring-1 ring-inset ring-white/20 hover:bg-white/10 hover:text-white",
              )}
            >
              {on && (
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
              )}
              {o.label}
            </button>
          );
        })}
      </div>
      {plan === "unsure" && <p className="mt-3 text-small text-fg-on-dark-muted">{planNote}</p>}
    </fieldset>
  );

  if (!open) {
    return (
      <>
      {picker}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded="false"
          aria-controls="wa-booking-calendar"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-10 text-body font-semibold text-white transition-colors duration-fast hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="5" width="16" height="15" rx="2" />
            <path d="M4 10h16M9 3v4M15 3v4" />
          </svg>
          {openLabel}
        </button>
      </div>
      </>
    );
  }

  return (
    <>
    {picker}
    <div
      id="wa-booking-calendar"
      className={cn(
        "mx-auto mt-8 max-w-[980px] overflow-hidden rounded-2xl bg-white ring-1 ring-white/10",
        "motion-safe:animate-[ddIn_400ms_ease-out]",
      )}
    >
      <iframe src={src} title={frameTitle} className="block h-[720px] w-full border-0 md:h-[680px]" />
    </div>
    <p className="mt-5 text-center text-body text-fg-on-dark-muted">
      {fallbackPrefix}{" "}
      <a href={fallbackUrl} target="_blank" rel="noopener" className="font-semibold text-primary-on-dark underline underline-offset-2">
        {fallbackLink}
      </a>
    </p>
    </>
  );
}
