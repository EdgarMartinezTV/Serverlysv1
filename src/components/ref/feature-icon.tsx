/**
 * Icon for a hosting plan feature line (2026-12-05, Edgar: "create the
 * corresponding icon to the plans features … match exactly what each one
 * means"). The lines come from WHMCS product descriptions (data/pricing.ts),
 * so the icon is chosen by what the line SAYS, not by its position. A line
 * that matches nothing keeps the plain check, so a new WHMCS line never gets a
 * wrong picture.
 *
 * 24×24 outline glyphs, 1.75 stroke, currentColor.
 */
type Name =
  | "sites"
  | "visits"
  | "ram"
  | "domain"
  | "storage"
  | "bandwidth"
  | "cloud"
  | "analytics"
  | "cpanel"
  | "wordpress"
  | "ssl"
  | "bolt"
  | "migrate"
  | "backup"
  | "chat"
  | "speed"
  | "updates"
  | "guarantee"
  | "check";

/** Order matters: the first rule that matches wins. */
const RULES: [RegExp, Name][] = [
  [/visits|visitors/i, "visits"],
  [/\bRAM\b|memory/i, "ram"],
  [/domain/i, "domain"],
  [/storage|NVMe|SSD|disk/i, "storage"],
  [/bandwidth|transfer/i, "bandwidth"],
  [/cloudflare|railgun|CDN/i, "cloud"],
  [/analytics/i, "analytics"],
  [/cpanel|control panel/i, "cpanel"],
  [/WP Install|WordPress install/i, "wordpress"],
  [/SSL|certificate/i, "ssl"],
  [/LiteSpeed Caching/i, "bolt"],
  [/migrat/i, "migrate"],
  [/backup/i, "backup"],
  [/chat|ConvoAI/i, "chat"],
  [/cache/i, "speed"],
  [/update/i, "updates"],
  [/money-back|guarantee|refund/i, "guarantee"],
];

export function featureIconName(text: string): Name {
  // Spec lines like "1 website" / "Unlimited websites": checked before the
  // per-feature rules so "Website Migration" etc. fall through to their own.
  if (/^(\d+|unlimited)\s+(websites?|stores?|sites?)$/i.test(text.trim())) return "sites";
  for (const [re, name] of RULES) if (re.test(text)) return name;
  return "check";
}

const P = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Glyph({ name }: { name: Name }) {
  switch (name) {
    case "sites": // browser window
      return (
        <>
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" {...P} />
          <path d="M3 9h18" {...P} />
          <path d="M6 6.75h.01M8.5 6.75h.01" {...P} strokeWidth={2.2} />
        </>
      );
    case "visits": // people
      return (
        <>
          <circle cx="9" cy="8" r="3.25" {...P} />
          <path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" {...P} />
          <path d="M15.5 4.9a3.25 3.25 0 0 1 0 6.2M17.5 14.3c2 .6 3.5 2.5 3.5 5.2" {...P} />
        </>
      );
    case "ram": // memory module
      return (
        <>
          <rect x="2.5" y="7" width="19" height="9" rx="1.5" {...P} />
          <path d="M6.5 10v3M10 10v3M14 10v3M17.5 10v3M5 16v2.5M9 16v2.5M15 16v2.5M19 16v2.5" {...P} />
        </>
      );
    case "domain": // globe
      return (
        <>
          <circle cx="12" cy="12" r="9" {...P} />
          <path d="M3 12h18M12 3c2.5 2.6 3.75 5.6 3.75 9S14.5 18.4 12 21c-2.5-2.6-3.75-5.6-3.75-9S9.5 5.6 12 3Z" {...P} />
        </>
      );
    case "storage": // drive
      return (
        <>
          <rect x="3" y="5" width="18" height="6" rx="1.5" {...P} />
          <rect x="3" y="13" width="18" height="6" rx="1.5" {...P} />
          <path d="M7 8h.01M7 16h.01" {...P} strokeWidth={2.4} />
        </>
      );
    case "bandwidth": // up/down transfer
      return <path d="M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4" {...P} />;
    case "cloud": // CDN cloud
      return <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.4 9.6 4.5 4.5 0 0 0 7 18.5Z" {...P} />;
    case "analytics": // bar chart
      return <path d="M4 20h16M7 16.5v-4M12 16.5V7M17 16.5v-7" {...P} strokeWidth={2.2} />;
    case "cpanel": // control panel sliders
      return (
        <>
          <path d="M5 4v4M5 12v8M12 4v10M12 18v2M19 4v2M19 10v10" {...P} />
          <circle cx="5" cy="10" r="2" {...P} />
          <circle cx="12" cy="16" r="2" {...P} />
          <circle cx="19" cy="8" r="2" {...P} />
        </>
      );
    case "wordpress": // WordPress "W" in a circle
      return (
        <>
          <circle cx="12" cy="12" r="9" {...P} />
          <path d="M6.5 9l3 7.5L12 10.5l2.5 6L17.5 9" {...P} />
        </>
      );
    case "ssl": // padlock
      return (
        <>
          <rect x="4.5" y="10.5" width="15" height="10" rx="2" {...P} />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5" {...P} />
        </>
      );
    case "bolt": // LiteSpeed caching
      return <path d="M13 2.75 5 13.25h6.25L10.5 21.25 19 10.5h-6.5L13 2.75Z" {...P} />;
    case "migrate": // move between servers
      return <path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5" {...P} />;
    case "backup": // restore point
      return (
        <>
          <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5" {...P} />
          <path d="M3.5 4v4.5H8M12 7.5V12l3 2" {...P} />
        </>
      );
    case "chat": // AI chat bubble
      return (
        <>
          <path d="M20.5 11.5c0 4.1-3.8 7.5-8.5 7.5-1.2 0-2.3-.2-3.4-.6L4 20l1.3-3.6C4.2 15 3.5 13.3 3.5 11.5 3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5Z" {...P} />
          <path d="M12 8.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor" stroke="none" />
        </>
      );
    case "speed": // speedometer (page cache)
      return (
        <>
          <path d="M4.2 17.5A8.5 8.5 0 1 1 19.8 17.5" {...P} />
          <path d="M12 14.5 16 9.5" {...P} />
          <circle cx="12" cy="14.5" r="1.4" fill="currentColor" stroke="none" />
        </>
      );
    case "updates": // automatic refresh
      return <path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1M18.5 3v4.5H14M5.5 21v-4.5H10" {...P} />;
    case "guarantee": // shield with check
      return <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.1 7.5 9.5 4.3-1.4 7.5-4.9 7.5-9.5V6L12 3Zm-3.25 9.25 2.25 2.25 4.25-4.75" {...P} />;
    default:
      return <path d="M5 12.5l4.5 4.5 9.5-10" {...P} />;
  }
}

export function FeatureIcon({ text, className }: { text: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <Glyph name={featureIconName(text)} />
    </svg>
  );
}
