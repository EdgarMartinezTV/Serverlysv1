import { cn } from "@/lib/utils";
import { t as tx } from "@/i18n/t";

/**
 * Art and icons for /custom-development.
 *
 * Same visual language as /automations (dark panels, faint grid paper, brand-500
 * strokes, brand-600 glows), redrawn around custom development: plugin code, a
 * site fix, a CRM pipeline, tools wired together. Everything is decorative and
 * aria-hidden — each piece sits beside copy that already says what it shows.
 *
 * No third-party logos are drawn: platforms appear as two-letter monograms in
 * our own style, so nothing reads as an endorsement.
 */

/* ==========================================================================
   Shared primitives
   ======================================================================== */

function GridPaper({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.16" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} className="text-ink-700" />
    </>
  );
}

function Glow({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" className="text-brand-600" stopColor="currentColor" stopOpacity="0.48" />
        <stop offset="1" className="text-brand-600" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}

/* ==========================================================================
   Release log — what the quality band promises
   ======================================================================== */

/**
 * A project's release checklist. One check FAILED on staging and was fixed
 * before release — that row is the point: the promise is that problems are
 * caught before your live site, not that they never happen. Keep it.
 */
export function ReleaseLogArt({ className }: { className?: string }) {
  const rows = [
    { label: "Built on staging copy", state: "ok" },
    { label: "Checkout tested on desktop", state: "ok" },
    { label: "Checkout tested on mobile", state: "fail" },
    { label: "Mobile layout fixed, re-tested", state: "ok" },
    { label: "Backup of live site taken", state: "ok" },
    { label: "Released to live site", state: "ok" },
  ];

  return (
    <svg viewBox="0 0 600 420" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="cd-release-grid" />
      <rect x="24" y="28" width="552" height="364" rx="16" className="fill-surface-dark-elevated stroke-line-on-dark" strokeWidth="1.5" />

      <text x="52" y="72" className="fill-fg-on-dark text-[17px] font-semibold">{tx("Release · Delivery Date Picker")}</text>
      <rect x="456" y="54" width="94" height="26" rx="13" className="fill-success-fill/15" />
      <circle cx="476" cy="67" r="4" className="fill-success-fill" />
      <text x="488" y="72" className="fill-success-fill text-[13px] font-semibold">{tx("Live")}</text>

      <path d="M52 96h496" className="stroke-line-on-dark" strokeWidth="1" />

      {rows.map((r, i) => {
        const y = 130 + i * 42;
        const failed = r.state === "fail";
        return (
          <g key={r.label}>
            <circle cx="62" cy={y - 5} r="9" className={failed ? "fill-warning-fill/20" : "fill-success-fill/20"} />
            {failed ? (
              <path d={`M62 ${y - 10}v5M62 ${y - 1}h.01`} className="stroke-warning-fill" strokeWidth="2.2" strokeLinecap="round" />
            ) : (
              <path d={`M58 ${y - 5}l3 3 5-6`} className="fill-none stroke-success-fill" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            )}
            <text x="84" y={y} className="fill-fg-on-dark text-[14px]">
              {tx(r.label)}
            </text>
            <text x="548" textAnchor="end" y={y} className={failed ? "fill-warning-fill text-[13px]" : "fill-fg-on-dark-muted text-[13px]"}>
              {failed ? tx("caught on staging") : tx("passed")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ==========================================================================
   Request — the conversation that starts a project
   ======================================================================== */

export function RequestArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 614 543" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="cd-req-grid" />
      <Glow id="cd-req-glow" />
      <path d="M0 340l104-104h456v307H0z" fill="url(#cd-req-glow)" />
      <path d="M104 236h456M104 236L0 340" className="stroke-brand-500" strokeWidth="1.5" fill="none" />

      <rect x="96" y="74" width="420" height="466" rx="18" className="fill-surface-dark-active" />

      <g transform="translate(126 106)" className="stroke-fg-on-dark" fill="none" strokeWidth="1.8" strokeLinecap="round">
        <path d="M7 2 1 9l6 7M17 2l6 7-6 7" />
      </g>
      <text x="160" y="124" className="fill-fg-on-dark text-[22px] font-semibold">{tx("New project request")}</text>

      <rect x="126" y="166" width="42" height="42" rx="11" className="fill-surface-dark" />
      <g transform="translate(139 179)" className="stroke-fg-on-dark-secondary" fill="none" strokeWidth="1.6">
        <circle cx="8" cy="5" r="3.4" />
        <path d="M1.5 16c1-3.4 3.6-5 6.5-5s5.5 1.6 6.5 5" />
      </g>
      <text x="186" y="186" className="fill-fg-on-dark text-[15px]">{tx("Customers keep asking for delivery")}</text>
      <text x="186" y="210" className="fill-fg-on-dark text-[15px]">{tx("dates at checkout. Can you add it?")}</text>

      <rect x="126" y="244" width="42" height="42" rx="11" className="fill-brand-500" />
      <SGlyph x={139} y={257} />
      <text x="186" y="264" className="fill-fg-on-dark text-[15px]">{tx("Yes — a small custom plugin. It")}</text>
      <text x="186" y="290" className="fill-fg-on-dark text-[15px]">{tx("adds the date to checkout, the")}</text>
      <text x="186" y="316" className="fill-fg-on-dark text-[15px]">{tx("order and your emails.")}</text>

      <rect x="114" y="346" width="388" height="76" rx="12" className="fill-brand-600/35 stroke-brand-500" strokeWidth="1.3" />
      <rect x="126" y="363" width="42" height="42" rx="11" className="fill-brand-500" />
      <SGlyph x={139} y={376} />
      <text x="186" y="380" className="fill-fg-on-dark text-[15px] font-semibold">{tx("Scope + quote sent")}</text>
      <text x="186" y="402" className="fill-fg-on-dark-secondary text-[13px]">{tx("Staging link ready to try this week")}</text>

      <rect x="114" y="446" width="388" height="72" rx="12" className="fill-none stroke-line-on-dark" strokeWidth="1.4" />
      <text x="138" y="488" className="fill-fg-on-dark-muted text-[15px]">{tx("Describe what you need")}</text>
      <rect x="438" y="462" width="42" height="40" rx="10" className="fill-surface-dark" />
      <path d="M450 474l20 8-20 8 4-8z" className="fill-fg-on-dark-muted" />
    </svg>
  );
}

function SGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="stroke-white" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 1 1 8l5 7M12 1l5 7-5 7" />
    </g>
  );
}

/* ==========================================================================
   Icons
   ======================================================================== */

export function FeatureIcon({ kind, className }: { kind: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none">
      {kind === "chart" && (
        <g className="stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3.5h8l4 4v13H6z" />
          <path d="M14 3.5v4h4M9 12h6M9 16h6" />
        </g>
      )}
      {kind === "shield" && (
        <g className="stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s7-3.2 7-9V5.6L12 3 5 5.6V12c0 5.8 7 9 7 9z" />
          <path d="M9.2 12l2 2 3.6-4" />
        </g>
      )}
      {kind === "restore" && (
        <g className="stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="2.8" />
        </g>
      )}
    </svg>
  );
}
