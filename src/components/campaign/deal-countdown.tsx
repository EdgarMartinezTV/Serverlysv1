"use client";

import { useEffect, useState } from "react";
import { t as tx } from "@/i18n/t";

/**
 * Sale countdown (Hostinger-style "02h : 29m : 57s" under the hero price).
 *
 * ⚠ IT ONLY EVER COUNTS TO THE REAL END OF THE OFFER. `endsAt` is the last
 * valid day of the WHMCS promotion (data/pricing.ts BLACK_FRIDAY.ends, mirrored
 * from tblpromotions #8). There is no rolling / per-visitor / "resets at
 * midnight" mode, on purpose: a timer to a deadline that does not exist is a
 * fake-urgency claim (FTC), and the cart would keep honouring the price after
 * it hit zero. Callers render nothing while the offer has no end date.
 *
 * The deadline is the END of `endsAt` in store time (America/New_York,
 * 23:59:59). Server HTML carries "--" placeholders so the markup is identical
 * on server and client (no hydration mismatch); the digits fill in on mount.
 * At zero the whole block removes itself rather than sitting on 00:00:00.
 */
type Tone = "dark" | "light";

/** 23:59:59 America/New_York on `day` (YYYY-MM-DD), as epoch ms. EST/EDT resolved via Intl. */
export function endOfStoreDay(day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  const utcGuess = Date.UTC(y, m - 1, d, 23, 59, 59);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcGuess));
  const get = (k: string) => Number(parts.find((p) => p.type === k)?.value);
  const asNy = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return utcGuess + (utcGuess - asNy);
}

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function DealCountdown({
  endsAt,
  tone = "dark",
  label = "Sale ends in",
  variant = "boxes",
}: {
  endsAt: string;
  tone?: Tone;
  label?: string;
  /** "tiles" = hostinger.com homepage timer (2026-12-06): small translucent
   * digit tiles, ":" between, unit under each, no visible label (kept for
   * screen readers). Same real deadline as "boxes". */
  variant?: "boxes" | "tiles";
}) {
  const deadline = endOfStoreDay(endsAt);
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(deadline - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [deadline]);

  if (left !== null && left <= 0) return null;
  const t = left === null ? null : split(left);
  const units: [string, string][] = [
    ...(t && t.d > 0 ? ([[pad(t.d), tx("days")]] as [string, string][]) : []),
    [t ? pad(t.h) : "--", tx("hours")],
    [t ? pad(t.m) : "--", tx("minutes")],
    [t ? pad(t.s) : "--", tx("seconds")],
  ];
  const dark = tone === "dark";

  if (variant === "tiles") {
    return (
      <div role="timer" aria-live="off" className="flex justify-center">
        <span className="sr-only">{tx(label)}</span>
        <ol className="flex items-start gap-2">
          {units.map(([value, unit], i) => (
            <li key={unit} className="flex items-start gap-2">
              {i > 0 && (
                <span aria-hidden="true" className={`pt-1 font-display text-[20px] leading-7 font-semibold ${dark ? "text-white/75" : "text-fg-muted"}`}>
                  :
                </span>
              )}
              <span className="flex min-w-12 flex-col items-center gap-0.5">
                <span
                  className={`tabular rounded-xl px-1.5 py-1 text-center font-display text-[20px] leading-7 font-semibold ${
                    dark ? "bg-white/5 text-[#f8f9fa]" : "bg-fg/5 text-fg"
                  }`}
                >
                  {value}
                </span>
                <span className={`text-[12px] leading-4 ${dark ? "text-white/75" : "text-fg-muted"}`}>{unit}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2" role="timer" aria-live="off">
      <span className={`text-micro font-semibold uppercase tracking-[0.18em] ${dark ? "text-brand-200" : "text-primary"}`}>{tx(label)}</span>
      <ol className="flex items-start gap-1.5 sm:gap-2">
        {units.map(([value, unit], i) => (
          <li key={unit} className="flex items-start gap-1.5 sm:gap-2">
            {i > 0 && <span aria-hidden="true" className={`pt-2 text-h4 font-semibold ${dark ? "text-white/50" : "text-fg-muted"}`}>:</span>}
            <span className="flex flex-col items-center">
              <span
                className={`tabular min-w-[2.6ch] rounded-lg px-2.5 py-1.5 text-center font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.25rem)] font-semibold leading-none ${
                  dark ? "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur-sm" : "bg-fg text-white"
                }`}
              >
                {value}
              </span>
              <span className={`mt-1 text-micro ${dark ? "text-fg-on-dark-muted" : "text-fg-muted"}`}>{unit}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
