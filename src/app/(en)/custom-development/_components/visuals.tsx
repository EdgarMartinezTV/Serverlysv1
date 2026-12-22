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

function Cursor({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y}l0 26 6-7.5 4.5 9 4-2-4.5-8.8 9.2-.7z`}
      className="fill-white stroke-ink-950"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  );
}

/** Window chrome: a panel with three dots and a title. */
function Window({
  x,
  y,
  w,
  h,
  title,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  accent?: boolean;
}) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="14"
        className={cn("fill-surface-dark", accent ? "stroke-brand-500" : "stroke-line-on-dark")}
        strokeWidth="1.5"
      />
      <path d={`M${x} ${y + 40}h${w}`} className="stroke-line-on-dark" strokeWidth="1" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 20 + i * 14} cy={y + 20} r="4" className="fill-surface-dark-active" />
      ))}
      <text x={x + 70} y={y + 25} className="fill-fg-on-dark-secondary text-[13px] font-semibold">
        {tx(title)}
      </text>
    </>
  );
}

/* ==========================================================================
   Platforms band — the tools a project usually touches
   ======================================================================== */

const PLATFORMS = [
  ["Wp", "WordPress"],
  ["Wc", "WooCommerce"],
  ["Cr", "Your CRM"],
  ["St", "Stripe"],
  ["Em", "Email"],
  ["Api", "Any API"],
] as const;

export function IntegrateArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 435" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="cd-int-grid" />

      {/* Your site at the top, connected down to everything else. */}
      <rect x="150" y="36" width="300" height="80" rx="16" className="fill-surface-dark stroke-success-fill" strokeWidth="1.6" />
      <g transform="translate(178 60)" className="stroke-white" fill="none" strokeWidth="1.6">
        <rect x="0" y="0" width="32" height="32" rx="7" />
        <path d="M0 10h32M7 5h.01M12 5h.01" strokeLinecap="round" />
      </g>
      <text x="226" y="74" className="fill-fg-on-dark text-[18px] font-semibold">{tx("Your website")}</text>
      <text x="226" y="96" className="fill-fg-on-dark-muted text-[13px]">{tx("+ custom plugin")}</text>

      <path d="M300 116v60M60 176h480" className="stroke-success-fill" strokeWidth="1.6" fill="none" />
      {PLATFORMS.map((_, i) => (
        <path key={i} d={`M${60 + i * 96} 176v84`} className={i === 2 ? "stroke-success-fill" : "stroke-line-on-dark"} strokeWidth="1.5" />
      ))}

      {PLATFORMS.map(([mono, name], i) => {
        const cx = 60 + i * 96;
        const active = i === 2;
        return (
          <g key={name}>
            <circle
              cx={cx}
              cy={300}
              r="40"
              className={cn(active ? "fill-white stroke-brand-500" : "fill-surface-dark stroke-line-on-dark")}
              strokeWidth={active ? 3 : 1.5}
            />
            <text x={cx} y={308} textAnchor="middle" className={cn("text-[20px] font-bold", active ? "fill-brand-600" : "fill-fg-on-dark")}>
              {tx(mono)}
            </text>
            <text x={cx} y={366} textAnchor="middle" className={cn("text-[14px]", active ? "fill-fg-on-dark font-semibold" : "fill-fg-on-dark-muted")}>
              {tx(name)}
            </text>
          </g>
        );
      })}
      <Cursor x={268} y={318} />
    </svg>
  );
}

/* ==========================================================================
   Bento art
   ======================================================================== */

/** Custom plugin: a plugin header in a code editor, then the plugin "Active" in wp-admin. */
export function PluginArt({ className }: { className?: string }) {
  const code: [number, string, string][] = [
    [0, "fill-fg-on-dark-muted", "<?php"],
    [0, "fill-fg-on-dark-muted", "/**"],
    [0, "fill-fg-on-dark-muted", " * Plugin Name: Delivery Date Picker"],
    [0, "fill-fg-on-dark-muted", " * Description: Built for your store"],
    [0, "fill-fg-on-dark-muted", " */"],
    [0, "fill-brand-400", "add_action( 'woocommerce_after_order_notes',"],
    [1, "fill-fg-on-dark", "'ddp_render_field' );"],
    [0, "fill-brand-400", "function ddp_render_field( $checkout ) {"],
    [1, "fill-fg-on-dark", "woocommerce_form_field( 'delivery_date',"],
    [2, "fill-success-fill", "[ 'type' => 'date', 'required' => true ] );"],
    [0, "fill-brand-400", "}"],
  ];
  return (
    <svg viewBox="0 0 524 737" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="cd-plugin-grid" />
      <Glow id="cd-plugin-glow" />
      <path d="M0 300l70-70h454v507H0z" fill="url(#cd-plugin-glow)" />

      <Window x={28} y={40} w={468} h={380} title="delivery-date-picker.php" accent />
      {code.map(([indent, cls, line], i) => (
        <g key={i}>
          <text x="50" y={110 + i * 26} className="fill-fg-on-dark-muted text-[12px]">
            {tx(i + 1)}
          </text>
          <text x={80 + indent * 18} y={110 + i * 26} className={cn("font-mono text-[13px]", cls)}>
            {tx(line)}
          </text>
        </g>
      ))}

      {/* wp-admin plugin row */}
      <rect x="90" y="470" width="406" height="210" rx="16" className="fill-surface-dark/80 stroke-line-on-dark" strokeWidth="1.5" />
      <text x="118" y="512" className="fill-fg-on-dark text-[17px] font-semibold">{tx("Plugins")}</text>
      <path d="M90 530h406" className="stroke-line-on-dark" strokeWidth="1" />
      {[
        ["Delivery Date Picker", true],
        ["Contact form", false],
        ["SEO toolkit", false],
      ].map(([name, mine], i) => {
        const y = 568 + i * 40;
        return (
          <g key={String(name)}>
            <path d={`M108 ${y - 14}v20`} className={mine ? "stroke-brand-500" : "stroke-line-on-dark"} strokeWidth="3" />
            <text x="122" y={y + 1} className={cn("text-[15px]", mine ? "fill-fg-on-dark font-semibold" : "fill-fg-on-dark-muted")}>
              {tx(String(name))}
            </text>
            <rect x="384" y={y - 15} width="88" height="24" rx="12" className={mine ? "fill-success-fill/20" : "fill-surface-dark-active"} />
            <text x="428" y={y + 2} textAnchor="middle" className={cn("text-[12px] font-semibold", mine ? "fill-success-fill" : "fill-fg-on-dark-muted")}>
              {tx("Active")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Website fix: a phone layout before and after. */
export function SiteFixArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 362 290" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="cd-fix-grid" />
      {/* Before: overflowing, broken. */}
      <rect x="44" y="34" width="120" height="226" rx="18" className="fill-surface-dark stroke-line-on-dark" strokeWidth="1.5" />
      <rect x="58" y="60" width="132" height="20" rx="4" className="fill-warning-fill/40" />
      <rect x="58" y="92" width="70" height="8" rx="4" className="fill-surface-dark-active" />
      <rect x="58" y="108" width="118" height="8" rx="4" className="fill-surface-dark-active" />
      <rect x="66" y="132" width="76" height="60" rx="6" className="fill-surface-dark-active" transform="rotate(-6 104 162)" />
      <rect x="58" y="210" width="92" height="26" rx="6" className="fill-none stroke-warning-fill" strokeDasharray="4 4" strokeWidth="1.5" />
      <text x="104" y="280" textAnchor="middle" className="fill-warning-fill text-[12px] font-semibold">{tx("Before")}</text>

      <path d="M176 147h18M188 141l6 6-6 6" className="fill-none stroke-fg-on-dark-muted" strokeWidth="1.8" strokeLinecap="round" />

      {/* After: tidy. */}
      <rect x="206" y="34" width="120" height="226" rx="18" className="fill-surface-dark stroke-brand-500" strokeWidth="1.5" />
      <rect x="220" y="60" width="92" height="20" rx="4" className="fill-brand-500/40" />
      <rect x="220" y="92" width="70" height="8" rx="4" className="fill-surface-dark-active" />
      <rect x="220" y="108" width="92" height="8" rx="4" className="fill-surface-dark-active" />
      <rect x="220" y="128" width="92" height="64" rx="6" className="fill-surface-dark-active" />
      <rect x="220" y="208" width="92" height="28" rx="6" className="fill-primary" />
      <text x="266" y="227" textAnchor="middle" className="fill-white text-[11px] font-semibold">{tx("Send")}</text>
      <text x="266" y="280" textAnchor="middle" className="fill-success-fill text-[12px] font-semibold">{tx("After")}</text>
    </svg>
  );
}

/** CRM: a pipeline board with a website lead arriving. */
export function CrmArt({ className }: { className?: string }) {
  const cols = [
    ["New lead", 3],
    ["Quoted", 2],
    ["Won", 1],
  ] as const;
  return (
    <svg viewBox="0 0 362 290" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="cd-crm-grid" />
      <rect x="22" y="30" width="318" height="240" rx="14" className="fill-surface-dark stroke-line-on-dark" strokeWidth="1.5" />
      <text x="40" y="58" className="fill-fg-on-dark text-[14px] font-semibold">{tx("Sales pipeline")}</text>
      {cols.map(([name, n], c) => {
        const x = 38 + c * 100;
        return (
          <g key={name}>
            <text x={x} y="88" className="fill-fg-on-dark-muted text-[11px] font-semibold">
              {tx(name)}
            </text>
            {Array.from({ length: n }).map((_, i) => {
              const first = c === 0 && i === 0;
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={100 + i * 50}
                    width="88"
                    height="40"
                    rx="8"
                    className={first ? "fill-brand-600/35 stroke-brand-500" : "fill-surface-dark-active"}
                    strokeWidth="1.3"
                  />
                  <rect x={x + 10} y={112 + i * 50} width={first ? 50 : 40} height="6" rx="3" className={first ? "fill-white" : "fill-fg-on-dark-muted/50"} />
                  <rect x={x + 10} y={124 + i * 50} width="60" height="5" rx="2.5" className="fill-fg-on-dark-muted/30" />
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x="38" y="246" width="128" height="18" rx="9" className="fill-success-fill/20" />
      <text x="102" y="259" textAnchor="middle" className="fill-success-fill text-[10px] font-semibold">{tx("From website form")}</text>
    </svg>
  );
}

/** Integrations: four tools wired through one connection. */
export function IntegrationsArt({ className }: { className?: string }) {
  const tools = ["Website", "Store", "CRM", "Payments", "Email"];
  return (
    <svg viewBox="0 0 740 253" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <GridPaper id="cd-intg-grid" />
      <Glow id="cd-intg-glow" />
      <path d="M140 253l60-60h540v60z" fill="url(#cd-intg-glow)" />
      <path d="M200 193h540" className="stroke-brand-500" strokeWidth="1.5" />

      <path d="M90 103H650" className="stroke-success-fill" strokeWidth="1.6" strokeDasharray="6 6" />
      {tools.map((name, i) => {
        const x = 40 + i * 140;
        const hub = i === 2;
        return (
          <g key={name}>
            <rect
              x={x}
              y="58"
              width="110"
              height="90"
              rx="14"
              className={cn("fill-surface-dark", hub ? "stroke-brand-500" : "stroke-line-on-dark")}
              strokeWidth={hub ? 2 : 1.5}
            />
            <circle cx={x + 55} cy="92" r="14" className={hub ? "fill-primary" : "fill-surface-dark-active"} />
            <path
              d={`M${x + 49} 92l4 4 8-8`}
              className={hub ? "stroke-white" : "stroke-success-fill"}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x={x + 55} y="132" textAnchor="middle" className="fill-fg-on-dark-secondary text-[13px] font-semibold">
              {tx(name)}
            </text>
          </g>
        );
      })}
      <text x="40" y="228" className="fill-fg-on-dark-muted text-[13px]">{tx("Synced automatically · no copy and paste")}</text>
    </svg>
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
   Related cards — thumbnails for the three linked services
   ======================================================================== */

export function RelatedArt({ kind, className }: { kind: string; className?: string }) {
  return (
    <svg viewBox="0 0 358 201" role="presentation" aria-hidden className={cn("h-auto w-full", className)}>
      <rect width="358" height="201" className="fill-brand-950" />
      <GridPaper id={`cd-rel-${kind}`} />

      {kind === "hours" && (
        <>
          <circle cx="96" cy="100" r="54" className="fill-none stroke-brand-500" strokeWidth="3" />
          <path d="M96 64v36l24 16" className="fill-none stroke-fg-on-dark" strokeWidth="3" strokeLinecap="round" />
          <text x="176" y="92" className="fill-fg-on-dark text-[22px] font-semibold">{tx("Development")}</text>
          <rect x="176" y="106" width="96" height="32" rx="4" className="fill-primary" />
          <text x="186" y="129" className="fill-white text-[20px] font-semibold">{tx("hours")}</text>
        </>
      )}

      {kind === "automations" && (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={36 + i * 104} y="72" width="78" height="56" rx="10" className={i === 1 ? "fill-primary" : "fill-surface-dark stroke-line-on-dark"} strokeWidth="1.4" />
              {i < 2 && <path d={`M${114 + i * 104} 100h26`} className="stroke-success-fill" strokeWidth="2" />}
            </g>
          ))}
          <text x="36" y="164" className="fill-fg-on-dark text-[20px] font-semibold">{tx("Automations")}</text>
        </>
      )}

      {kind === "hosting" && (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="50" y={44 + i * 40} width="130" height="30" rx="6" className="fill-surface-dark stroke-line-on-dark" strokeWidth="1.4" />
              <circle cx="66" cy={59 + i * 40} r="4" className="fill-success-fill" />
              <rect x="80" y={56 + i * 40} width="70" height="6" rx="3" className="fill-surface-dark-active" />
            </g>
          ))}
          <text x="204" y="94" className="fill-fg-on-dark text-[22px] font-semibold">{tx("WordPress")}</text>
          <rect x="204" y="106" width="96" height="32" rx="4" className="fill-primary" />
          <text x="214" y="129" className="fill-white text-[20px] font-semibold">{tx("hosting")}</text>
        </>
      )}
    </svg>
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
