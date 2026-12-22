"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { t as tx } from "@/i18n/t";

/**
 * Custom development hero visual (2026-12-22), animated in the same way as
 * the /automations hero: one `step` counter and a duration table drive the
 * whole loop, so the choreography reads in one place.
 *
 *   customer types a request → scope + quote ticks → plugin code is written
 *   line by line → checks run on staging (one fails, is fixed, passes) →
 *   released → "Live" card slides in → hold → reset.
 *
 * Reduced motion: renders the finished run and never ticks.
 */

const STEPS = [
  700, //  0 idle
  1300, // 1 customer typing
  900, //  2 request arrives
  900, //  3 scoped + quoted
  380, //  4 code line 1
  380, //  5 line 2
  380, //  6 line 3
  380, //  7 line 4
  380, //  8 line 5
  380, //  9 line 6
  380, // 10 line 7
  1200, // 11 checks running on staging
  800, // 12 checks pass
  900, // 13 releasing
  700, // 14 live card in
  2800, // 15 hold (done)
];
const DONE = 15;
const FIRST_LINE_STEP = 4;

const REQUEST = "Can you add a delivery date picker to our checkout?";

/** Code lines, as [indent, colour class, text]. */
const CODE: [number, string, string][] = [
  [0, "text-white/45", "/* Plugin Name: Delivery Date Picker */"],
  [0, "text-brand-400", "add_action( 'woocommerce_after_order_notes', function ( $c ) {"],
  [1, "text-white", "woocommerce_form_field( 'delivery_date', ["],
  [2, "text-success-fill", "'type' => 'date', 'required' => true,"],
  [2, "text-success-fill", "'label' => __( 'Delivery date' ),"],
  [1, "text-white", "], $c->get_value( 'delivery_date' ) );"],
  [0, "text-brand-400", "} );"],
];

const PIPELINE = ["Scope", "Build", "Test", "Live"] as const;

function useTimeline() {
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    const t = setTimeout(sync, 0);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setStep(step >= STEPS.length - 1 ? 0 : step + 1), STEPS[step]);
    return () => clearTimeout(t);
  }, [step, reduced]);

  return reduced ? DONE : step;
}

export function HeroCanvas() {
  const step = useTimeline();

  const typing = step === 1;
  const requestShown = step >= 2;
  const lines = Math.max(0, Math.min(CODE.length, step - FIRST_LINE_STEP + 1));
  const writing = step >= FIRST_LINE_STEP && step < 11;
  const checking = step === 11;
  const checksDone = step >= 12;
  const releasing = step === 13;
  const live = step >= 14;

  /* Pipeline: how many stages are complete. */
  const stagesDone = live ? 4 : checksDone ? 3 : step >= 11 ? 2 : step >= 3 ? 1 : 0;

  const status = live
    ? { tone: "ok", text: "Live · backup taken first" }
    : releasing
      ? { tone: "run", text: "Releasing to live site…" }
      : checksDone
        ? { tone: "ok", text: "All checks passed on staging" }
        : checking
          ? { tone: "run", text: "Running checks on staging…" }
          : writing
            ? { tone: "run", text: "Building on staging copy…" }
            : { tone: "idle", text: step >= 3 ? "Scope approved" : "Waiting for a request" };

  const checks = [
    { label: "Checkout · desktop", ok: true },
    { label: "Checkout · mobile", ok: true, fixed: true },
    { label: "Order email", ok: true },
  ];

  return (
    <div aria-hidden="true" className="relative isolate px-0 py-6 sm:px-6 sm:pt-36 sm:pb-24">
      {/* Stage: blue light + angled slabs, as on the other heroes */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_55%_55%,rgb(0_0_255/0.45),transparent_70%)]" />
      <div className="absolute top-0 right-[6%] -z-10 hidden h-[34%] w-[42%] bg-primary/30 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] sm:block" />
      <div className="absolute bottom-0 left-[10%] -z-10 hidden h-[22%] w-[38%] bg-primary/25 [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)] sm:block" />

      {/* ── Editor window ─────────────────────────────────────────────── */}
      <div className="overflow-hidden rounded-2xl bg-[#0b1530] shadow-[0_30px_80px_rgb(0_0_40/0.6)] ring-1 ring-white/10">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="truncate text-small font-semibold text-white">{tx("delivery-date-picker.php")}</span>
          <span className="hidden rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-white/70 sm:inline">{tx("Fern & Fold Shop")}</span>
          <span className="ml-auto flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold text-white transition-colors duration-300",
                live ? "bg-success-fill/90" : "bg-white/10",
              )}
            >
              {live ? tx("Live") : tx("Staging")}
            </span>
          </span>
        </div>

        <div className="flex">
          {/* File tree */}
          <div className="hidden w-40 shrink-0 flex-col gap-1 border-r border-white/10 px-3 py-4 text-[11px] text-white/55 sm:flex">
            <span className="font-semibold text-white/80">{tx("delivery-date-picker/")}</span>
            <span className="rounded bg-primary/40 px-1.5 py-0.5 text-white">{tx("delivery-date-picker.php")}</span>
            <span className="px-1.5">{tx("assets/picker.js")}</span>
            <span className="px-1.5">{tx("assets/picker.css")}</span>
            <span className="px-1.5">{tx("README.md")}</span>
          </div>

          {/* Code */}
          <div className="relative min-w-0 flex-1 py-4">
            <div className="aspect-[640/300] w-full overflow-hidden font-mono text-[9px] leading-[1.9] sm:text-[11px]">
              {CODE.map(([indent, cls, line], i) => (
                <div
                  key={i}
                  className={cn("flex gap-3 whitespace-pre transition-opacity duration-200", i < lines ? "opacity-100" : "opacity-0")}
                >
                  <span className="w-6 shrink-0 text-right text-white/30">{i + 1}</span>
                  <span className={cls} style={{ paddingLeft: `${indent * 1.5}em` }}>
                    {tx(line)}
                  </span>
                  {writing && i === lines - 1 && <span className="-ml-2 inline-block w-[0.55em] animate-pulse bg-white/80" />}
                </div>
              ))}

              {/* Checks panel */}
              <div
                className={cn(
                  "mt-3 ml-9 mr-4 rounded-lg bg-white/5 px-3 py-2 font-sans ring-1 ring-white/10 transition-[opacity,transform] duration-300",
                  step >= 11 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                )}
              >
                {checks.map((c, i) => {
                  const pending = checking;
                  return (
                    <div key={c.label} className="flex items-center gap-2 text-[9px] text-white/80 sm:text-[11px]">
                      {pending ? (
                        <span
                          style={{ animationDelay: `${i * 120}ms` }}
                          className="size-2.5 animate-spin rounded-full border-2 border-white/30 [border-top-color:white]"
                        />
                      ) : (
                        <span className="text-success-fill">✓</span>
                      )}
                      <span>{tx(c.label)}</span>
                      {"fixed" in c && c.fixed && checksDone && (
                        <span className="ml-auto text-warning-fill">{tx("fixed, re-tested")}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Status footer */}
        <div className="flex items-center gap-3 border-t border-white/10 px-4 py-2 text-[10px] text-white/60 sm:text-[11px]">
          {status.tone === "run" ? (
            <span className="flex items-center gap-1.5 text-primary-on-dark">
              <span className="size-3 animate-spin rounded-full border-2 border-white/30 [border-top-color:white]" />
              {tx(status.text)}
            </span>
          ) : (
            <span className={cn("flex items-center gap-1.5", status.tone === "ok" ? "text-success-fill" : "text-white/60")}>
              <span className={cn("size-1.5 rounded-full", status.tone === "ok" ? "bg-success-fill" : "bg-white/40")} />
              {tx(status.text)}
            </span>
          )}
          <span className="ml-auto hidden sm:inline">{tx("WordPress · WooCommerce")}</span>
        </div>
      </div>

      {/* ── Floating: the request that starts it ───────────────────── */}
      <div className="absolute top-0 left-0 hidden w-64 rounded-2xl bg-white p-3.5 shadow-e5 sm:block">
        <p className="flex items-center gap-2 text-[11px] font-semibold text-fg">
          <span className="inline-flex size-6 items-center justify-center rounded-lg bg-primary text-white">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 5 2 12l6 7M16 5l6 7-6 7" />
            </svg>
          </span>
          {tx("New project request")}
          <span className="ml-auto text-[10px] font-normal text-fg-muted">09:03</span>
        </p>
        <div className="mt-2.5 min-h-[52px]">
          {typing && (
            <span className="inline-flex gap-1 rounded-xl rounded-tl-sm bg-canvas-secondary px-3 py-3">
              {[0, 150, 300].map((d) => (
                <span key={d} style={{ animationDelay: `${d}ms` }} className="size-1.5 animate-bounce rounded-full bg-fg-muted" />
              ))}
            </span>
          )}
          {requestShown && (
            <p className="rounded-xl rounded-tl-sm bg-canvas-secondary px-3 py-2 text-[12px] leading-snug text-fg motion-safe:animate-[ddIn_300ms_ease-out]">
              {tx(REQUEST)}
            </p>
          )}
        </div>
        <p className="mt-1.5 flex items-center justify-between text-[10px] text-fg-muted">
          <span className={cn("transition-opacity duration-300", step >= 3 ? "opacity-100" : "opacity-0")}>
            <span className="text-success">●</span>
            {tx(" Scope + quote sent")}
          </span>
          {tx("Store owner")}
        </p>
      </div>

      {/* ── Floating: the result, live ─────────────────────────────── */}
      <div
        className={cn(
          "absolute right-0 bottom-0 hidden w-72 rounded-2xl bg-white p-3.5 shadow-e5 transition-[opacity,transform] duration-500 ease-out sm:block",
          live ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        <p className="text-[10px] font-semibold text-primary">{tx("Live on your checkout")}</p>
        <p className="mt-1 text-[11px] font-semibold text-fg">{tx("Delivery date *")}</p>
        <div className="mt-1 flex items-center justify-between rounded-md px-2.5 py-1.5 text-[12px] text-fg ring-1 ring-line">
          {tx("Fri, Jan 9")}
          <svg viewBox="0 0 24 24" className="size-3.5 text-fg-muted" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="4" y="5" width="16" height="15" rx="2" />
            <path d="M4 10h16M9 3v4M15 3v4" />
          </svg>
        </div>
        <div className="mt-2 flex items-center gap-3 text-[10px]">
          {["Added to orders", "In order emails"].map((t, i) => (
            <span
              key={t}
              style={{ transitionDelay: live ? `${300 + i * 250}ms` : "0ms" }}
              className={cn("flex items-center gap-1 text-success transition-opacity duration-300", live ? "opacity-100" : "opacity-0")}
            >
              <span className="size-1.5 rounded-full bg-success-fill" />
              {tx(t)}
            </span>
          ))}
        </div>
      </div>

      {/* ── Floating: project progress ─────────────────────────────── */}
      <div className="absolute top-6 right-0 hidden items-center gap-2 rounded-2xl bg-[#0b1530]/95 px-4 py-3 shadow-e5 ring-1 ring-white/15 backdrop-blur md:flex">
        {PIPELINE.map((stage, i) => {
          const done = i < stagesDone;
          return (
            <span key={stage} className="flex items-center gap-2">
              <span className="flex flex-col items-center gap-1">
                <span
                  className={cn(
                    "inline-flex size-5 items-center justify-center rounded-full text-[9px] font-bold transition-colors duration-300",
                    done ? "bg-success-fill text-white" : "bg-white/10 text-white/50",
                  )}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className={cn("text-[9px]", done ? "text-white" : "text-white/50")}>{tx(stage)}</span>
              </span>
              {i < PIPELINE.length - 1 && <span className={cn("mb-3.5 h-px w-4", i < stagesDone - 1 ? "bg-success-fill" : "bg-white/20")} />}
            </span>
          );
        })}
      </div>
    </div>
  );
}
