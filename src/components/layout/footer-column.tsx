"use client";

import { useId, useState, type ReactNode } from "react";

/**
 * One footer column. Hostinger's footer (2026-12-05 reference): on phones every
 * column is a full-width row with the uppercase title and a "+" that opens it;
 * from `lg` up the columns are always open, side by side.
 *
 * The links are server-rendered children and stay in the DOM when the column is
 * closed (`max-lg:hidden`), so crawlers and the desktop layout always see them.
 */
export function FooterColumn({ heading, children }: { heading: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="min-w-0 border-b border-line/70 lg:border-0">
      <h2 className="text-body font-semibold uppercase leading-6 text-fg">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between py-3.5 text-left uppercase lg:pointer-events-none lg:py-0"
        >
          {heading}
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`size-5 transition-transform duration-200 lg:hidden ${open ? "rotate-45" : ""}`}
          >
            <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </h2>
      <div id={id} className={`${open ? "" : "max-lg:hidden"} pb-4 lg:pb-0`}>
        {children}
      </div>
    </div>
  );
}
