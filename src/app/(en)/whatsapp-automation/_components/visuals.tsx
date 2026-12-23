
/**
 * Icons for /whatsapp-automation (copied from /custom-development).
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
