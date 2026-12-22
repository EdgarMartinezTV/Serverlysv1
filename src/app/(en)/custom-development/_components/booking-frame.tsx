"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The calendar stays hidden until the visitor asks for it (Edgar,
 * 2026-12-22): every "Book…" button on the page links to #book, and clicking
 * one — or the button here — reveals the Google Calendar embed. A visit that
 * lands on /custom-development#book opens it straight away.
 *
 * The iframe is not even mounted while closed, so the calendar's ~1 MB of
 * Google scripts only loads for people who want to book.
 */
export function BookingFrame({
  src,
  frameTitle,
  openLabel,
  fallbackUrl,
  fallbackPrefix,
  fallbackLink,
}: {
  src: string;
  frameTitle: string;
  openLabel: string;
  fallbackUrl: string;
  fallbackPrefix: string;
  fallbackLink: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#book") setOpen(true);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (a && a.getAttribute("href")?.endsWith("#book")) setOpen(true);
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

  if (!open) {
    return (
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded="false"
          aria-controls="cd-booking-calendar"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-10 text-body font-semibold text-white transition-colors duration-fast hover:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="5" width="16" height="15" rx="2" />
            <path d="M4 10h16M9 3v4M15 3v4" />
          </svg>
          {openLabel}
        </button>
      </div>
    );
  }

  return (
    <>
    <div
      id="cd-booking-calendar"
      className={cn(
        "mx-auto mt-10 max-w-[980px] overflow-hidden rounded-2xl bg-white ring-1 ring-white/10",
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
