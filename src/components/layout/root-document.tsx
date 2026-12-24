import type { Metadata, Viewport } from "next";
import { DM_Sans, Noto_Sans, JetBrains_Mono } from "next/font/google";
import { company } from "@/data/company";
import { publicEnv, verification } from "@/lib/env";
import { organizationGraph } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Analytics } from "@/components/analytics/analytics";
import { ConvoAIEmbed } from "@/components/assistant/convoai-embed";
import { WebMcp } from "@/components/agent/web-mcp";
import { announcement } from "@/data/navigation";
import { CONSENT_KEY } from "@/lib/consent";
import "@/app/globals.css";

/** Must match ANNOUNCEMENT_KEY in dismiss-announcement.tsx. */
const ANNOUNCEMENT_STORAGE_KEY = `serverlys.announcement.${announcement.version}`;

/**
 * Fonts are self-hosted by next/font — no network request to Google at runtime,
 * and `display: swap` with an adjusted fallback keeps CLS at zero.
 * Only the weights actually used are requested.
 */
/**
 * DM Sans carries HEADINGS AND UI; Noto Sans carries BODY COPY.
 *
 * Corrected 2026-09-19. The note here used to say the reference sets its whole
 * page in DM Sans. It does not — its stylesheet declares DM Sans for display
 * and UI and `Noto Sans` for running text, and the body face is the more
 * frequently declared of the two. Matching it is why paragraph text now reads
 * slightly larger at an unchanged `--text-body`.
 *
 * Headings stay at REGULAR weight rather than semibold, which is still most of
 * why the large type reads open rather than heavy — that part was right.
 *
 * Loaded as the VARIABLE face (no `weight` array), not static 400/500 cuts.
 * Both reasons are measured, not stylistic:
 *
 *  · 143 `font-semibold` utilities across 64 files ask for 600. With only
 *    400/500 loaded, every one of them was SYNTHETIC bold — the browser
 *    smearing the 500 cut — which is both heavier and wider than the real
 *    600 cut.
 *  · The static cuts also carry no `opsz` axis, so large headings rendered
 *    ~10% wider than the variable face does (548px vs 494px for "grows with
 *    you" at 80px). That is a lot of line-break drift at display sizes.
 *
 * One variable file per family also beats two static files on the critical
 * path, so the cost the old comment was avoiding does not exist.
 */
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  // Code and figures only, never above the fold, so it is fetched when a page
  // actually uses it instead of competing with the first paint on every page.
  preload: false,
});

export const rootMetadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} — ${company.tagline}`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  publisher: company.legalName,
  formatDetection: { telephone: false, address: false, email: false },
  /*
   * Search Console / Bing Webmaster ownership. Both tokens are absent by
   * default; `undefined` makes Next omit the tag entirely, which is what we
   * want — a verification meta with an empty content attribute reads as a
   * FAILED verification rather than an absent one. See lib/env.ts.
   */
  verification: {
    google: verification.google,
    other: verification.bing ? { "msvalidate.01": verification.bing } : undefined,
  },
};

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

/**
 * The document shell every root layout renders: <html>, <head> pre-paint
 * script, <body>, and the language-neutral site-wide components.
 *
 * Since 2026-12-24 there is no app/layout.tsx. The App Router's MULTIPLE ROOT
 * LAYOUTS — app/(en)/layout.tsx, app/es/layout.tsx, app/(funnel)/layout.tsx and
 * app/global-not-found.tsx — each render this with their own `lang`, so /es
 * pages ship `<html lang="es-US">` in the server HTML while every page stays
 * statically rendered (no headers()/cookies() needed to know the language).
 * Navigating between two root layouts (English <-> Spanish, site <-> funnel) is
 * a full page load, which is what a language switch did in practice anyway.
 *
 * Each root layout must also export `metadata = rootMetadata` and
 * `viewport = rootViewport` (directly or merged), since there is no shared
 * parent layout to inherit them from any more.
 */
export function RootDocument({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      /*
        Two pre-paint scripts mutate attributes on this element before React
        hydrates — `data-js` (scroll-reveal fail-safe) and `data-announcement`
        (dismissed state). The server markup cannot contain either without
        defeating their purpose, so the attributes legitimately differ at
        hydration. This suppresses the warning for THIS element's attributes
        only; children are still checked.
      */
      suppressHydrationWarning
      /*
        We set `scroll-behavior: smooth` in globals.css so in-page anchors —
        the FAQ topic index, an article's contents list — glide instead of
        jumping. Next 16 needs to be told that is deliberate: without this
        attribute it warns, and it also applies the smooth scroll to ROUTE
        TRANSITIONS, so navigating to a new page animates a scroll to the top
        instead of arriving there. This scopes the smoothness to anchors.
      */
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${notoSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- this IS the root layout's document, shared by every root layout. */}
      <head>
        {/*
          Runs before first paint so neither a dismissed announcement bar nor
          an already-answered cookie notice flashes. Kept tiny and self-contained.

          CSP: the policy in next.config.ts allows 'unsafe-inline' for script-src, so this needs no hash
          entry. That is not laziness — the App Router inlines the RSC payload as per-page, per-build
          <script> content that cannot be hashed, and the only alternative (a per-request nonce) requires
          middleware and forces every route to render dynamically, which would cost the static prerender
          this site's LCP depends on. If a nonce ever becomes compatible with prerendering, hash or nonce
          this block and drop 'unsafe-inline'.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.dataset.js="true";try{if(localStorage.getItem(${JSON.stringify(ANNOUNCEMENT_STORAGE_KEY)})==="dismissed"){document.documentElement.dataset.announcement="dismissed"}if(localStorage.getItem(${JSON.stringify(CONSENT_KEY)})){document.documentElement.dataset.consent="set"}}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-canvas">
        {/*
          * Language-specific chrome (skip link, cookie notice, ticker, header,
          * <main>, footer) lives in the language layouts since 2026-11-01:
          * app/(en)/layout.tsx and app/es/layout.tsx, via <SiteChrome>. This
          * shell keeps only what is the same in every language.
          */}
        {children}

        <JsonLd data={organizationGraph()} />
        {/* In-browser agent tools (WebMCP); renders nothing. */}
        <WebMcp />
          {/* Renders nothing. GTM / GA4 / Clarity load only after an analytics
              Accept, the Meta Pixel only after a marketing Accept; page views,
              events and WHMCS attribution start here. */}
          <Analytics config={publicEnv.analytics} />
          {/* ConvoAI, the site-wide assistant (loads after the page; see components/assistant). */}
          <ConvoAIEmbed />
      </body>
    </html>
  );
}
