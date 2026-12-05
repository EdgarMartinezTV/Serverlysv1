/**
 * Icon for a plan feature line (2026-12-05, Edgar: "create the corresponding
 * icon to the plans features … match exactly what each one means", then
 * "ensure all plans are updated").
 *
 * Used by every plan card on the site: hosting (WHMCS lines, data/pricing.ts),
 * website design, SEO, marketing, social media, site management, business
 * solutions, AI agents, restaurant, cleaning, industry pages and business
 * email. The icon is chosen by what the line SAYS, not by its position, so a
 * reworded or reordered line keeps a correct picture. A line that matches
 * nothing keeps the plain check: a new line never gets a WRONG picture.
 *
 * Rules are ordered most-specific first; the first match wins. When adding a
 * plan line, run it through `featureIconName` and look at the result.
 *
 * 24×24 outline glyphs, 1.75 stroke, currentColor.
 */
export type FeatureIconName =
  | "sites" | "visits" | "ram" | "domain" | "storage" | "bandwidth" | "cloud"
  | "analytics" | "cpanel" | "wordpress" | "ssl" | "bolt" | "migrate" | "backup"
  | "chat" | "speed" | "updates" | "guarantee" | "pages" | "design" | "palette"
  | "blog" | "store" | "card" | "calendar" | "seo" | "server" | "manager"
  | "revisions" | "support" | "training" | "menu" | "qr" | "pin" | "phone"
  | "report" | "link" | "image" | "sitemap" | "target" | "split" | "meeting"
  | "share" | "hashtag" | "video" | "heart" | "megaphone" | "shield" | "bug"
  | "pulse" | "clock" | "mail" | "sms" | "star" | "crm" | "layout" | "code"
  | "key" | "tag" | "list" | "download" | "languages" | "bot" | "handoff"
  | "workflow" | "funnel" | "sparkle" | "users" | "doc" | "bag" | "check";

const R: [RegExp, FeatureIconName][] = [
  /* ── hosting specs + WHMCS lines ─────────────────────────────────────── */
  [/^(\d+|unlimited)\s+(websites?|stores?|sites?)$/i, "sites"],
  [/monthly visits|visitors/i, "visits"],
  [/\bRAM\b|\b\d+ ?GB memory\b/i, "ram"],
  [/^Unmetered Bandwidth|bandwidth/i, "bandwidth"],
  [/cloudflare|railgun/i, "cloud"],
  [/cpanel|control panel/i, "cpanel"],
  [/WP Install|WordPress installed|WooCommerce installed/i, "wordpress"],
  [/LiteSpeed Caching/i, "bolt"],
  [/migrat|moved for you|moved with/i, "migrate"],
  [/^(auto|automatic)\b.*updates/i, "updates"],
  [/^hosting\b|hosting (included|SSL)/i, "server"],
  [/google analytics|analytics setup|^analytics and reports$/i, "analytics"],
  [/google maps/i, "pin"],
  [/SSL|TLS|certificate/i, "ssl"],
  [/LiteSpeed (Website|WordPress|Store) Cache|store-aware cache/i, "speed"],
  [/money-back|guarantee|satisfaction/i, "guarantee"],

  /* ── people and support ─────────────────────────────────────────────── */
  [/project manager|account manager|SEO manager/i, "manager"],
  [/human handoff|warm transfer|transfer to a person/i, "handoff"],
  [/support|help desk|real people|real humans/i, "support"],
  [/training session/i, "training"],
  [/updates? a month|updates handled|changes handled/i, "updates"],
  [/\breports?\b|reporting/i, "report"],
  [/strategy (call|meeting)|strategy meetings|strategy calls|strategy & analytics|strategy call/i, "meeting"],

  /* ── AI / chat / voice ──────────────────────────────────────────────── */
  [/^\d+ AI agents?$|^Unlimited AI agents|AI agent in|AI assistant|ConvoAI assistant/i, "bot"],
  [/inbound calls|calls? on your|phone number|voice/i, "phone"],
  [/recording|transcripts?/i, "doc"],
  [/post-call analysis/i, "analytics"],
  [/AI replies|auto-replies|unlimited conversations|quick answers|answers menu/i, "chat"],
  [/routing/i, "split"],
  [/hallucination/i, "shield"],
  [/fine-tuning|custom AI training|AI chat trained|trained on/i, "sparkle"],
  [/knowledge base/i, "list"],
  [/A\/B/i, "split"],
  [/ads attribution|paid ads|ads setup/i, "megaphone"],
  [/booking|appointment|agenda|reservation|reserve button|opentable|resy|tock/i, "calendar"],
  [/reviews?\b/i, "star"],
  [/multi-location SEO|on-page SEO/i, "seo"],
  [/whatsapp|channels/i, "chat"],
  [/SMS/i, "sms"],
  [/language|English (and|\+|or) Spanish|Spanish|bilingual/i, "languages"],
  [/webhook|REST API|API\b|integrations?$|custom integrations/i, "code"],
  [/SSO|SAML/i, "key"],
  [/white.?label/i, "tag"],
  [/audit logs|enterprise security/i, "shield"],
  [/export/i, "download"],
  [/SLA|GDPR|DPA/i, "guarantee"],
  [/CRM|contacts|lead tracking|lead scoring/i, "crm"],
  [/workflow|automation/i, "workflow"],
  [/funnel|catalog/i, "funnel"],
  [/templates/i, "layout"],
  [/ads attribution|paid ads|ads setup/i, "megaphone"],
  [/chat|ConvoAI|messenger/i, "chat"],

  /* ── bookings, payments, store ─────────────────────────────────────── */
  [/booking|appointment|agenda|reservation|reserve button/i, "calendar"],
  [/payments?\b|stripe|paypal/i, "card"],
  [/online store|woocommerce|e-?commerce|cart|online ordering|order button|pickup|delivery|doordash|uber eats|toast|square|clover/i, "bag"],
  [/catering|private-event/i, "calendar"],
  [/quote request|quote estimator|request form|contact forms?|click-to-call|tap-to-call/i, "phone"],

  /* ── restaurant ─────────────────────────────────────────────────────── */
  [/QR code/i, "qr"],
  [/address at your own domain|email accounts?|email storage|IMAP|webmail|Outlook/i, "mail"],
  [/^(?!.*on-page).*(schema|structured data)/i, "code"],
  [/menu|dietary|allergen/i, "menu"],
  [/locations?\b|google maps|address|directions/i, "pin"],

  /* ── SEO / marketing ────────────────────────────────────────────────── */
  [/up to \d+ pages|\bsubpages\b/i, "pages"],
  [/custom (design|homepage)|professional design|design around/i, "design"],
  [/on-page|multi-location SEO/i, "seo"],
  [/\bblog\b|blog posts?/i, "blog"],
  [/google (business )?profile/i, "pin"],
  [/influencer/i, "megaphone"],
  [/backlink|link building|links?\b(?! check)|outreach|guest posts/i, "link"],
  [/broken-link/i, "link"],
  [/keyword/i, "seo"],
  [/competitor|market analysis/i, "target"],
  [/sitemap|robots/i, "sitemap"],
  [/image optimization|alt tags/i, "image"],
  [/conversion|CRO|landing page/i, "funnel"],
  [/schema|structured/i, "code"],
  [/performance|\bROI\b/i, "report"],
  [/\bSEO\b|\bsearch/i, "seo"],

  /* ── social media ───────────────────────────────────────────────────── */
  [/platforms?/i, "share"],
  [/video|reels/i, "video"],
  [/hashtag/i, "hashtag"],
  [/caption/i, "doc"],
  [/scheduling|publishing/i, "calendar"],
  [/engagement|community|comment monitoring/i, "heart"],
  [/influencer/i, "megaphone"],
  [/posts? (per|a|every) month|custom posts|blog posts?|blog post/i, "blog"],
  [/graphics|brand design|carousel|covers/i, "palette"],
  [/profile optimization|account monitoring/i, "users"],
  [/growth|scaling/i, "analytics"],
  [/reviews?\b/i, "star"],
  [/notifications/i, "sms"],

  /* ── site management / security ─────────────────────────────────────── */
  [/malware|scans?\b/i, "bug"],
  [/security|firewall/i, "shield"],
  [/uptime|monitoring|integrity/i, "pulse"],
  [/content updates|hours? of content|updates a month|update[s]? handled|changes handled/i, "clock"],
  [/improvements/i, "updates"],

  /* ── website design ─────────────────────────────────────────────────── */
  [/\bpages?\b/i, "pages"],
  [/custom (design|homepage|website)|website built|professional design|design around/i, "design"],
  [/style guide|logo|brand kit|branding/i, "palette"],
  [/WordPress/i, "wordpress"],
  [/blog|content strategy|legal guides/i, "blog"],
  [/revisions?/i, "revisions"],
  [/mobile/i, "phone"],

  /* ── email ──────────────────────────────────────────────────────────── */
  [/email accounts?|mailbox|email at your own domain|address at your own domain|email\b|IMAP|POP3|SMTP|webmail|Outlook|Apple Mail/i, "mail"],
  [/iPhone|Android/i, "phone"],
  [/upgrade/i, "analytics"],

  /* ── generic hosting words (last, so service lines claim them first) ── */
  [/domain/i, "domain"],
  [/storage|NVMe|SSD/i, "storage"],
  [/analytics/i, "analytics"],
  [/SSL|TLS|certificate|encrypted/i, "ssl"],
  [/migrat|moved/i, "migrate"],
  [/backups?/i, "backup"],
  [/hosting/i, "server"],
  [/speed|core web vitals|fast/i, "speed"],
  [/update/i, "updates"],
  [/cancel anytime/i, "check"],
];

export function featureIconName(text: string): FeatureIconName {
  const t = text.replace(/\s*\*$/, "").trim();
  for (const [re, name] of R) if (re.test(t)) return name;
  return "check";
}

const P = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const DOT = { fill: "currentColor", stroke: "none" };

function Glyph({ name }: { name: FeatureIconName }) {
  switch (name) {
    case "sites": // browser window
      return (<><rect x="3" y="4.5" width="18" height="15" rx="2.5" {...P} /><path d="M3 9h18" {...P} /><path d="M6 6.75h.01M8.5 6.75h.01" {...P} strokeWidth={2.2} /></>);
    case "visits": // people
    case "users":
      return (<><circle cx="9" cy="8" r="3.25" {...P} /><path d="M3 19.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" {...P} /><path d="M15.5 4.9a3.25 3.25 0 0 1 0 6.2M17.5 14.3c2 .6 3.5 2.5 3.5 5.2" {...P} /></>);
    case "ram": // memory module
      return (<><rect x="2.5" y="7" width="19" height="9" rx="1.5" {...P} /><path d="M6.5 10v3M10 10v3M14 10v3M17.5 10v3M5 16v2.5M9 16v2.5M15 16v2.5M19 16v2.5" {...P} /></>);
    case "domain": // globe
      return (<><circle cx="12" cy="12" r="9" {...P} /><path d="M3 12h18M12 3c2.5 2.6 3.75 5.6 3.75 9S14.5 18.4 12 21c-2.5-2.6-3.75-5.6-3.75-9S9.5 5.6 12 3Z" {...P} /></>);
    case "storage": // drive
      return (<><rect x="3" y="5" width="18" height="6" rx="1.5" {...P} /><rect x="3" y="13" width="18" height="6" rx="1.5" {...P} /><path d="M7 8h.01M7 16h.01" {...P} strokeWidth={2.4} /></>);
    case "server": // hosting server
      return (<><rect x="4" y="3.5" width="16" height="7" rx="1.5" {...P} /><rect x="4" y="13.5" width="16" height="7" rx="1.5" {...P} /><path d="M8 7h.01M8 17h.01M12 7h4M12 17h4" {...P} /></>);
    case "bandwidth": // up/down transfer
      return <path d="M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4" {...P} />;
    case "cloud":
      return <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.4 9.6 4.5 4.5 0 0 0 7 18.5Z" {...P} />;
    case "analytics": // bar chart
      return <path d="M4 20h16M7 16.5v-4M12 16.5V7M17 16.5v-7" {...P} strokeWidth={2.2} />;
    case "report": // document with chart
      return (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" {...P} /><path d="M14 3v5h5M9 17v-2.5M12 17v-5M15 17v-3.5" {...P} /></>);
    case "cpanel": // sliders
      return (<><path d="M5 4v4M5 12v8M12 4v10M12 18v2M19 4v2M19 10v10" {...P} /><circle cx="5" cy="10" r="2" {...P} /><circle cx="12" cy="16" r="2" {...P} /><circle cx="19" cy="8" r="2" {...P} /></>);
    case "wordpress": // "W" in a circle
      return (<><circle cx="12" cy="12" r="9" {...P} /><path d="M6.5 9l3 7.5L12 10.5l2.5 6L17.5 9" {...P} /></>);
    case "ssl": // padlock
      return (<><rect x="4.5" y="10.5" width="15" height="10" rx="2" {...P} /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5" {...P} /></>);
    case "key":
      return (<><circle cx="8" cy="15" r="4" {...P} /><path d="m11 12 8.5-8.5M16.5 6.5l2 2M14.5 8.5l2 2" {...P} /></>);
    case "bolt":
      return <path d="M13 2.75 5 13.25h6.25L10.5 21.25 19 10.5h-6.5L13 2.75Z" {...P} />;
    case "migrate":
      return <path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5" {...P} />;
    case "backup": // restore clock
      return (<><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5" {...P} /><path d="M3.5 4v4.5H8M12 7.5V12l3 2" {...P} /></>);
    case "chat": // AI chat bubble
      return (<><path d="M20.5 11.5c0 4.1-3.8 7.5-8.5 7.5-1.2 0-2.3-.2-3.4-.6L4 20l1.3-3.6C4.2 15 3.5 13.3 3.5 11.5 3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5Z" {...P} /><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" {...P} strokeWidth={2.4} /></>);
    case "sms": // phone message
      return (<><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-5 4V5.5Z" {...P} /><path d="M8 9h8M8 12h5" {...P} /></>);
    case "bot": // AI agent
      return (<><rect x="4.5" y="8" width="15" height="11" rx="3" {...P} /><path d="M12 8V4.5M10.5 4.5h3M2.5 12.5v2.5M21.5 12.5v2.5" {...P} /><path d="M9.25 13h.01M14.75 13h.01" {...P} strokeWidth={2.6} /><path d="M10 16.25h4" {...P} /></>);
    case "sparkle": // custom AI training
      return (<><path d="M12 3.5l1.9 5 5.1 1.9-5.1 1.9-1.9 5-1.9-5L5 10.4l5.1-1.9L12 3.5Z" {...P} /><path d="M18.5 16v4M16.5 18h4" {...P} /></>);
    case "speed": // speedometer
      return (<><path d="M4.2 17.5A8.5 8.5 0 1 1 19.8 17.5" {...P} /><path d="M12 14.5 16 9.5" {...P} /><circle cx="12" cy="14.5" r="1.4" {...DOT} /></>);
    case "updates": // refresh
      return <path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1M18.5 3v4.5H14M5.5 21v-4.5H10" {...P} />;
    case "guarantee": // shield + check
      return <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.1 7.5 9.5 4.3-1.4 7.5-4.9 7.5-9.5V6L12 3Zm-3.25 9.25 2.25 2.25 4.25-4.75" {...P} />;
    case "shield":
      return <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.1 7.5 9.5 4.3-1.4 7.5-4.9 7.5-9.5V6L12 3Z" {...P} />;
    case "bug": // malware scan
      return (<><rect x="7.5" y="8" width="9" height="12" rx="4.5" {...P} /><path d="M9.5 8a2.5 2.5 0 0 1 5 0M12 12v8M4 13h3.5M16.5 13H20M5 8.5l2.75 1.75M19 8.5l-2.75 1.75M5 18.5l2.75-1.75M19 18.5l-2.75-1.75" {...P} /></>);
    case "pulse": // uptime monitoring
      return <path d="M3 12h4l2.5-6 5 12 2.5-6h4" {...P} />;
    case "pages": // stacked pages
      return (<><path d="M8 7V5a2 2 0 0 1 2-2h7l3 3v11a2 2 0 0 1-2 2h-2" {...P} /><rect x="4" y="7" width="12" height="14" rx="2" {...P} /><path d="M7.5 12h5M7.5 15.5h5" {...P} /></>);
    case "doc":
      return (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" {...P} /><path d="M14 3v5h5M9 13h6M9 16.5h4" {...P} /></>);
    case "design": // pen nib
      return (<><path d="M12 19.5 5 12l3-7.5h8L19 12l-7 7.5Z" {...P} /><path d="M12 19.5V11" {...P} /><circle cx="12" cy="10" r="1.5" {...P} /></>);
    case "palette":
      return (<><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.9 1.4-1.9-.5-1.2.2-2.6 1.6-2.6h1.6a3.9 3.9 0 0 0 3.9-3.9C20.5 7 16.7 3.5 12 3.5Z" {...P} /><circle cx="7.75" cy="11" r="1.1" {...DOT} /><circle cx="10.5" cy="7.5" r="1.1" {...DOT} /><circle cx="15" cy="7.75" r="1.1" {...DOT} /></>);
    case "blog": // writing
      return (<><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" {...P} /><path d="M13.5 6.5l4 4" {...P} /></>);
    case "store":
    case "bag": // shopping bag
      return (<><path d="M5 8h14l-1 12.5H6L5 8Z" {...P} /><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" {...P} /></>);
    case "card": // payment card
      return (<><rect x="3" y="5.5" width="18" height="13" rx="2" {...P} /><path d="M3 10h18M7 15h3" {...P} /></>);
    case "calendar":
      return (<><rect x="3.5" y="5" width="17" height="15.5" rx="2" {...P} /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" {...P} /></>);
    case "seo": // magnifier
      return (<><circle cx="11" cy="11" r="6.5" {...P} /><path d="m20 20-4.4-4.4" {...P} /></>);
    case "manager": // person with badge
      return (<><circle cx="10" cy="8" r="3.5" {...P} /><path d="M3.5 20c0-3.6 2.9-6 6.5-6 1.2 0 2.3.3 3.2.7" {...P} /><path d="m17.5 14 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4 1.2-2.4Z" {...P} strokeWidth={1.4} /></>);
    case "handoff": // person + arrow
      return (<><circle cx="9" cy="8" r="3.5" {...P} /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 9h6M19.5 6.5 22 9l-2.5 2.5" {...P} /></>);
    case "revisions": // edit + loop
      return (<><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4" {...P} /><path d="M9 15.5h1.5l4-4-1.5-1.5-4 4v1.5Z" {...P} /></>);
    case "support": // headset
      return (<><path d="M4 14v-2a8 8 0 0 1 16 0v2" {...P} /><rect x="3" y="13" width="4" height="6" rx="1.5" {...P} /><rect x="17" y="13" width="4" height="6" rx="1.5" {...P} /><path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2" {...P} /></>);
    case "training": // graduation cap
      return (<><path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z" {...P} /><path d="M6.5 11.5v4c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-4M21.5 9.5V15" {...P} /></>);
    case "meeting": // video call
      return (<><rect x="2.5" y="6.5" width="13" height="11" rx="2" {...P} /><path d="m15.5 10.5 6-3.5v10l-6-3.5" {...P} /></>);
    case "menu": // menu card
      return (<><rect x="5" y="3" width="14" height="18" rx="2" {...P} /><path d="M9 7.5h6M8.5 11h7M8.5 14h7M8.5 17h4" {...P} /></>);
    case "qr":
      return (<><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" {...P} /><rect x="14" y="3.5" width="6.5" height="6.5" rx="1" {...P} /><rect x="3.5" y="14" width="6.5" height="6.5" rx="1" {...P} /><path d="M14 14h2.5v2.5M20.5 14v.01M14 20.5h.01M17.25 17.25v3.25h3.25V17.5" {...P} /></>);
    case "pin": // location
      return (<><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" {...P} /><circle cx="12" cy="10" r="2.4" {...P} /></>);
    case "phone": // smartphone
      return (<><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" {...P} /><path d="M11 18.5h2" {...P} /></>);
    case "link":
      return <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" {...P} />;
    case "image":
      return (<><rect x="3.5" y="4.5" width="17" height="15" rx="2" {...P} /><circle cx="9" cy="9.5" r="1.6" {...P} /><path d="m20.5 16-4.5-4.5L6 19.5" {...P} /></>);
    case "sitemap":
      return (<><rect x="9" y="3" width="6" height="4.5" rx="1" {...P} /><rect x="3" y="16.5" width="6" height="4.5" rx="1" {...P} /><rect x="15" y="16.5" width="6" height="4.5" rx="1" {...P} /><path d="M12 7.5V12M6 16.5V12h12v4.5" {...P} /></>);
    case "target":
      return (<><circle cx="12" cy="12" r="8.5" {...P} /><circle cx="12" cy="12" r="4.75" {...P} /><circle cx="12" cy="12" r="1.2" {...DOT} /></>);
    case "split": // A/B, routing
      return <path d="M4 12h5l4-6h7M13 18l-4-6M16.5 3 20 6l-3.5 3M16.5 15 20 18l-3.5 3M13 18h7" {...P} />;
    case "share": // social platforms
      return (<><circle cx="18" cy="5.5" r="2.5" {...P} /><circle cx="6" cy="12" r="2.5" {...P} /><circle cx="18" cy="18.5" r="2.5" {...P} /><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1" {...P} /></>);
    case "hashtag":
      return <path d="M5 9h15M4 15h15M10 3.5 8 20.5M16 3.5l-2 17" {...P} />;
    case "video":
      return (<><rect x="3" y="4.5" width="18" height="15" rx="2.5" {...P} /><path d="M10 9v6l5-3-5-3Z" {...P} /></>);
    case "heart": // engagement
      return <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" {...P} />;
    case "megaphone":
      return (<><path d="M3.5 10v4a1 1 0 0 0 1 1H7l7 4.5v-15L7 9H4.5a1 1 0 0 0-1 1Z" {...P} /><path d="M7 15l1.5 5M18 9a4 4 0 0 1 0 6" {...P} /></>);
    case "clock":
      return (<><circle cx="12" cy="12" r="8.5" {...P} /><path d="M12 7.5V12l3 2" {...P} /></>);
    case "mail":
      return (<><rect x="3" y="5" width="18" height="14" rx="2" {...P} /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" {...P} /></>);
    case "star":
      return <path d="m12 3.5 2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.8l-5.3 2.7 1-5.8-4.2-4.1 5.9-.8L12 3.5Z" {...P} />;
    case "crm": // contact card
      return (<><rect x="3" y="4.5" width="18" height="15" rx="2" {...P} /><circle cx="9" cy="11" r="2.25" {...P} /><path d="M5.5 16.5c.6-1.6 2-2.5 3.5-2.5s2.9.9 3.5 2.5M15 10h3M15 13.5h3" {...P} /></>);
    case "layout": // templates / landing page
      return (<><rect x="3.5" y="3.5" width="17" height="17" rx="2" {...P} /><path d="M3.5 9h17M9.5 9v11.5" {...P} /></>);
    case "code":
      return <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" {...P} />;
    case "tag":
      return (<><path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1l8 8a1.4 1.4 0 0 1 0 2l-7.1 7.1a1.4 1.4 0 0 1-2 0l-8-8Z" {...P} /><circle cx="8" cy="8" r="1.4" {...DOT} /></>);
    case "list": // knowledge base
      return (<><path d="M4.5 5.5A1.5 1.5 0 0 1 6 4h12.5v14H6a1.5 1.5 0 0 0-1.5 1.5v-14Z" {...P} /><path d="M4.5 19.5A1.5 1.5 0 0 0 6 21h12.5v-3M8.5 8h6M8.5 11.5h6" {...P} /></>);
    case "download":
      return <path d="M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5M4 16.5v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" {...P} />;
    case "languages": // "A" + translation
      return (<><path d="M3 5.5h9M7.5 3.5v2M10 5.5c-.8 3.4-3 6-6 7.5M5.5 8.5c1 2 2.7 3.6 4.5 4.5" {...P} /><path d="m12.5 20.5 4-9.5 4 9.5M14 17h5" {...P} /></>);
    case "workflow": // automation nodes
      return (<><rect x="3" y="3.5" width="6" height="6" rx="1.5" {...P} /><rect x="15" y="14.5" width="6" height="6" rx="1.5" {...P} /><path d="M9 6.5h4.5a2.5 2.5 0 0 1 2.5 2.5v5.5M14 12.5l2 2 2-2" {...P} /></>);
    case "funnel":
      return <path d="M3.5 4.5h17l-6.5 8v6l-4 2v-8l-6.5-8Z" {...P} />;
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
