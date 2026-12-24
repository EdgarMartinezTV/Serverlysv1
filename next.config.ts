import type { NextConfig } from "next";
import { analyticsCspSources, resolveAnalytics } from "./src/lib/analytics/config";

/**
 * Serverlys — Next.js configuration.
 *
 * Deploy target is a Node runtime on Easypanel (Docker), so `standalone`
 * output is required: it emits a self-contained server bundle with only the
 * production dependencies, which keeps the image small and the boot fast.
 *
 * NOTE — /billing is NOT served by this app. WHMCS runs on the existing cPanel
 * host and owns the entire checkout path. Easypanel's reverse proxy must route
 * /billing/* to that host before DNS cuts over, or checkout 404s. See DEPLOY.md.
 */
const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,

  // The site has multiple root layouts ((en) / es / (funnel), so /es serves
  // <html lang="es-US"> statically) and no app/layout.tsx; unmatched URLs get
  // app/global-not-found.tsx. See components/layout/root-document.tsx.
  experimental: {
    globalNotFound: true,
  },

  images: {
    // AVIF first, WebP fallback — meaningful bytes saved on the hero and
    // product imagery, which is where this site's LCP lives.
    formats: ["image/avif", "image/webp"],
    // Only widths we actually render, so we don't generate dead variants.
    deviceSizes: [375, 430, 640, 768, 834, 1024, 1280, 1440, 1920],
    imageSizes: [16, 24, 32, 48, 64, 96, 128, 256, 384],
    // Optimized variants of /public images. Next 16's default is 4h, which
    // re-encodes the same AVIF all day; these sources change only on deploy.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  /**
   * Permanent redirects.
   *
   * Two groups, and the distinction matters:
   *
   *   1. LEGACY URLS from the previous serverlys.com. These have inbound links
   *      and search history. Dropping them would throw away that equity and
   *      404 real visitors, so each one points at its closest successor.
   *   2. ALIASES for names used in briefs and campaigns that are not the
   *      canonical route, so only one URL is indexable per page.
   *
   * All 308 (permanent). If a destination is ever renamed, the redirect must
   * be updated in the same commit — a redirect chain is a ranking cost.
   */
  async redirects() {
    return [
      /*
       * Renamed route. /wp-migrations was the canonical path until the page
       * was renamed "Migrations" — the old name described only WordPress,
       * while the page has always moved any site. It is redirected rather
       * than dropped because it was already built, indexable and linked from
       * the nav, so real URLs point at it.
       */
      { source: "/wp-migrations", destination: "/migrations", permanent: true },

      // Legacy paths from the previous site.
      { source: "/store-hosting", destination: "/ecommerce-hosting", permanent: true },
      // Search Console showed clicks on /mailer (not a page on this or the old
      // site, likely left by the 2026 compromise); nearest real intent is email.
      { source: "/mailer", destination: "/business-email", permanent: true },
      // GSC 2026-11-09: /partners/ is a 404 from the previous site still being
      // crawled. No partner programme exists, so it goes to the company page.
      { source: "/partners", destination: "/about", permanent: true },
      // Search Console still reports /email as a 404 from the previous site.
      { source: "/email", destination: "/business-email", permanent: true },
      { source: "/web-design", destination: "/website-design", permanent: true },
      // /custom-development was redirected to /website-development until
      // 2026-12-22; it is now its own page (custom plugin / site / CRM requests).
      { source: "/seo-marketing", destination: "/seo", permanent: true },
      {
        source: "/socialmedia-management",
        destination: "/social-media",
        permanent: true,
      },
      { source: "/web-hosting", destination: "/hosting", permanent: true },
      { source: "/domains", destination: "/domain-name", permanent: true },

      // Aliases. ChatRep is the campaign name; ConvoAI is the product name
      // used by the live application at convoai.cloud, which is where it now goes.
      { source: "/chatrep", destination: "https://convoai.cloud/", permanent: true },
      { source: "/n8n-automations", destination: "/automations", permanent: true },
      {
        source: "/domain-name-search",
        destination: "/domain-name",
        permanent: true,
      },
      { source: "/domain-search", destination: "/domain-name", permanent: true },
      /*
       * 2026-12-22: /register-domain merged into /domain-name. The two pages
       * sold the same service with ~75% the same text and competed in search;
       * one page per service now.
       */
      { source: "/register-domain", destination: "/domain-name", permanent: true },
      { source: "/es/register-domain", destination: "/es/domain-name", permanent: true },
      { source: "/ai", destination: "/ai-agents", permanent: true },
      /*
       * 2026-12-24: /ai-chatbot and /ai-voice-agent (added 2026-12-22) were
       * removed at Edgar's request; /ai-agents covers both agents and links
       * to the product sites (convoai.cloud, callflow.serverlys.com).
       */
      { source: "/ai-chatbot", destination: "/ai-agents", permanent: true },
      { source: "/ai-voice-agent", destination: "/ai-agents", permanent: true },
      { source: "/es/ai-chatbot", destination: "/es/ai-agents", permanent: true },
      { source: "/es/ai-voice-agent", destination: "/es/ai-agents", permanent: true },
      /*
       * 2026-12-24: no city/location pages (owner rule, one page per service).
       * /web-design-miami was the only one; its service is /website-design.
       */
      { source: "/web-design-miami", destination: "/website-design", permanent: true },
      /*
       * The industry template lives at /website-design/<industry>, but cleaning
       * and restaurants have their own dedicated pages, so those two slugs 404'd.
       */
      { source: "/website-design/cleaning", destination: "/cleaning-company-websites", permanent: true },
      { source: "/website-design/restaurant", destination: "/restaurant-websites", permanent: true },
      { source: "/es/website-design/cleaning", destination: "/es/cleaning-company-websites", permanent: true },
      { source: "/es/website-design/restaurant", destination: "/es/restaurant-websites", permanent: true },
      { source: "/help", destination: "/support", permanent: true },
      /*
       * /contact-us pointed at /contact, and /contact was deleted. A permanent
       * redirect into a 404 is worse than no redirect: the crawler follows it,
       * finds nothing, and the equity on the old URL is discarded rather than
       * passed on. /support is where contacting Serverlys actually happens.
       */
      { source: "/contact-us", destination: "/support", permanent: true },
      { source: "/contact", destination: "/support", permanent: true },

      /*
       * Live pages on the current serverlys.com that this rebuild does not
       * reproduce. They are indexed TODAY, so without these the cutover turns
       * real search results into 404s.
       *
       *   /features            → the hosting page carries the same feature set.
       *   /callflow + children → the voice product, now its own site.
       *   /case-studies,
       *   /success-stories     → deliberately NOT rebuilt: the originals were
       *                          invented results ("300% traffic growth") and
       *                          this site does not publish unverified claims.
       *                          /our-process is the honest successor — it is
       *                          the page that answers "how do you work".
       */
      { source: "/features", destination: "/hosting", permanent: true },
      { source: "/callflow", destination: "https://callflow.serverlys.com/", permanent: true },
      { source: "/callflow/:slug", destination: "https://callflow.serverlys.com/", permanent: true },
      /*
       * ConvoAI and CallFlow are their own sites (2026-10-05). Their pages
       * here were removed; these keep every old link and search result
       * landing on the product rather than a 404.
       */
      { source: "/convoai", destination: "https://convoai.cloud/", permanent: true },
      { source: "/callflow-ai", destination: "https://callflow.serverlys.com/", permanent: true },
      { source: "/case-studies", destination: "/our-process", permanent: true },
      { source: "/success-stories", destination: "/our-process", permanent: true },
      /*
       * Old static-site URLs still requested in the proxy logs (2026-11-18).
       * /Copy/* and /Backup/* were asset folders of that site — no successor.
       */
      { source: "/terms-conditions", destination: "/terms-of-service", permanent: true },
      { source: "/terms", destination: "/terms-of-service", permanent: true },
      { source: "/cloudhosting.html", destination: "/cloud-hosting", permanent: true },
      { source: "/Copy/pro-services.html", destination: "/website-design", permanent: true },
    ];
  },

  /** /bio = Edgar's static link-in-bio page in public/bio (see headers below). */
  async rewrites() {
    return [{ source: "/bio", destination: "/bio/index.html" }];
  },

  async headers() {
    const isDev = process.env.NODE_ENV !== "production";
    /*
     * Analytics origins (GTM, GA4, Clarity) enter the CSP only for the vendors
     * this build actually loads — the same resolution the layout uses, so a
     * tag is never blocked and the policy never opens for one that is absent.
     * See lib/analytics/config.ts. ⚠ A tag added INSIDE GTM that loads from a
     * new origin (an ad pixel, a chat widget) will be blocked until its origin
     * is added there — check the console after publishing a GTM change.
     */
    const ext = analyticsCspSources(resolveAnalytics(process.env));
    const more = (list: string[]) => (list.length ? ` ${list.join(" ")}` : "");
    /*
     * The ConvoAI messenger (components/assistant/convoai-embed.tsx): its script, its API calls,
     * and the avatars / attachments it shows all come from one origin (convoai.cloud by default).
     */
    const convoai = (() => {
      try {
        return new URL(process.env.NEXT_PUBLIC_CONVOAI_WIDGET_SRC?.trim() || "https://convoai.cloud/widget/convoai-widget.js").origin;
      } catch {
        return "https://convoai.cloud";
      }
    })();
    /*
     * /public files are NOT content-hashed, so they cannot be `immutable` like
     * /_next/static. They were served `max-age=0` — revalidated on every page
     * view. A day fresh plus a week stale-while-revalidate means a replaced
     * logo still propagates within a day, without a round trip per visit.
     */
    const publicAssetCache = {
      key: "Cache-Control",
      value: "public, max-age=86400, stale-while-revalidate=604800",
    };
    /*
     * The policy is built by csp() so /bio (Edgar's static link-in-bio page,
     * public/bio) can reuse it with ONE change: its "Book a free demo" button
     * embeds his Google Calendar booking page, so it needs frame-src for
     * calendar.google.com. Every other page keeps frame-src 'none'.
     */
    const csp = (frameSrc: string) =>
      [
        "default-src 'self'",
        /*
         * 'unsafe-eval' is DEVELOPMENT ONLY. React's dev build uses
         * eval() for debugging features (reconstructing callstacks across
         * environments) and Turbopack's HMR uses it too, so without this
         * the dev server throws on every page and `test:home`'s console
         * assertion fails. React never uses eval() in production — the
         * production bundle was verified to raise zero CSP violations —
         * so the shipped policy must not carry it.
         */
        `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${convoai}${more(ext.script)}`,
        // Tailwind and next/font emit inline <style>; no external sheets.
        `style-src 'self' 'unsafe-inline'${more(ext.style)}`,
        // data: for inlined SVG/blur placeholders, blob: for canvas work.
        `img-src 'self' data: blob: ${convoai}${more(ext.img)}`,
        `font-src 'self' data:${more(ext.font)}`,
        `connect-src 'self' ${convoai}${more(ext.connect)}`,
        "object-src 'none'",
        "base-uri 'self'",
        /*
         * In production WHMCS is served on this same origin, so 'self'
         * covers the plain GET forms that hand off to the cart (/start).
         * In development the page is on localhost and WHMCS is not, so
         * the billing origin is allowed there only.
         */
        `form-action 'self'${isDev ? ` ${new URL(process.env.NEXT_PUBLIC_BILLING_ORIGIN ?? "https://serverlys.com").origin}` : ""}`,
        "frame-ancestors 'self'",
        `frame-src ${frameSrc}`,
        /*
         * upgrade-insecure-requests — PRODUCTION ONLY.
         *
         * This directive rewrites every SUBRESOURCE request to https,
         * while leaving the top-level navigation alone. Chrome and
         * Firefox treat http://localhost as a potentially-trustworthy
         * origin and skip the upgrade; Safari/WebKit applies it
         * literally. The result in Safari on `next dev` is that the
         * document loads over http and then every stylesheet, font,
         * script and image is fetched over https against a server with
         * no TLS — "A TLS error caused the secure connection to fail"
         * for all of them. The page renders as unstyled HTML, which
         * looks like a catastrophic CSS bug rather than a header.
         *
         * It is pure upside in production (every asset is same-origin
         * over https already) and pure breakage in development, so it is
         * gated rather than dropped.
         */
        ...(isDev ? [] : ["upgrade-insecure-requests"]),
      ].join("; ");
    return [
      /*
       * Agent discovery (RFC 8288 Link header) on the homepage: where the
       * machine-readable versions of this site live — the llms.txt index, the
       * Markdown rendering of the page (served on Accept: text/markdown, see
       * src/proxy.ts) and the MCP server card. Registered relation types only.
       */
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="describedby"; type="text/markdown"',
              '</>; rel="alternate"; type="text/markdown"',
              '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
            ].join(", "),
          },
        ],
      },
      /*
       * Open Graph cards (/og/<page>) are PNGs for link previews, but Google
       * crawls them as URLs and lists them as "Crawled - currently not
       * indexed" (GSC 2026-11-09). noindex keeps them out of the index report
       * without blocking the social crawlers that render previews.
       */
      { source: "/og/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      /*
       * The Easypanel service hostname (webhosting-serverlys.rf90qw.easypanel.host)
       * serves a full copy of the site straight from Traefik. Canonicals already
       * point at serverlys.com, but the mirror was still "index, follow" (SEO
       * audit 2026-12-13). Production is unaffected: the edge proxy forwards
       * Host: serverlys.com to this app.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.easypanel\\.host" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      { source: "/brand/:path*", headers: [publicAssetCache] },
      { source: "/mock/:path*", headers: [publicAssetCache] },
      { source: "/Hosting-images/:path*", headers: [publicAssetCache] },
      { source: "/industries/:path*", headers: [publicAssetCache] },
      {
        source:
          "/:file(favicon\\.ico|favicon\\.svg|favicon-96x96\\.png|icon\\.png|apple-icon\\.png|apple-touch-icon\\.png)",
        headers: [publicAssetCache],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          /*
           * HSTS — PRODUCTION ONLY, and the guard is not cosmetic.
           *
           * `next dev` serves plain HTTP on localhost. Chrome and Firefox both
           * special-case localhost and ignore an HSTS header from it; Safari
           * does not. It records the policy and force-upgrades
           * http://localhost:3000 to https:// for the full max-age — two years
           * — and because the dev server has no TLS, every request then fails
           * with "A TLS error caused the secure connection to fail". The page
           * loads with no CSS at all.
           *
           * `includeSubDomains` makes it worse: the policy is keyed on the host
           * `localhost`, so it poisons EVERY localhost port, taking every other
           * local project down with it. Clearing it means wiping Safari's HSTS
           * store by hand.
           *
           * Sending HSTS over a non-secure transport is meaningless anyway — a
           * UA that respects the spec ignores it — so nothing is lost by
           * gating it here, and a working Safari is gained.
           */
          ...(isDev
            ? []
            : [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
              ]),
          {
            /*
             * Content-Security-Policy.
             *
             * ⚠ `script-src` carries 'unsafe-inline' DELIBERATELY, and that is
             * a trade, not an oversight. The App Router inlines the RSC payload
             * as `self.__next_f.push(...)` in <script> tags whose contents
             * differ per page and per build, so they cannot be hashed. The only
             * alternative is a per-request nonce, which requires middleware and
             * forces every route to render dynamically — this site is fully
             * prerendered and measures LCP 176–532ms because of it. Trading
             * that for a directive that XSS in a React app largely routes
             * around anyway is a bad deal. Revisit if a nonce ever becomes
             * compatible with static prerendering.
             *
             * The directives below cost nothing and are the ones that actually
             * stop things:
             *   object-src 'none'     — no Flash/applet/plugin execution
             *   base-uri 'self'       — blocks <base> injection, which silently
             *                           repoints every relative URL on the page
             *   form-action 'self'    — an injected <form> cannot post a
             *                           visitor's input to another origin
             *   frame-ancestors       — clickjacking; the real replacement for
             *                           X-Frame-Options, which is kept above
             *                           only for ancient browsers
             *
             * connect-src is 'self' plus the ConvoAI messenger's API origin. Fonts are self-hosted by next/font, so no external
             * font origin is needed. Analytics vendors add theirs via `ext`.
             */
            key: "Content-Security-Policy",
            value: csp("'none'"),
          },
          {
            // Opt out of Chrome's cross-origin preload cache leaking timing.
            key: "X-DNS-Prefetch-Control",
            value: "off",
          },
        ],
      },
      /*
       * Edgar's link-in-bio page (public/bio/index.html, served at /bio by the
       * rewrite below). Placed last so its CSP replaces the global one: same
       * policy plus the Google Calendar booking iframe.
       */
      {
        source: "/bio",
        headers: [
          { key: "Content-Security-Policy", value: csp("https://calendar.google.com") },
          // A ~10-word link-in-bio page: thin content, so out of the index; its
          // links are still followed (2026-12-24 SEO pass).
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      },
      /* /automations embeds the same booking page in its #book band (2026-12-22). */
      {
        source: "/automations",
        headers: [{ key: "Content-Security-Policy", value: csp("https://calendar.google.com") }],
      },
      {
        source: "/es/automations",
        headers: [{ key: "Content-Security-Policy", value: csp("https://calendar.google.com") }],
      },
      /* /custom-development has the same #book band (2026-12-22). */
      {
        source: "/custom-development",
        headers: [{ key: "Content-Security-Policy", value: csp("https://calendar.google.com") }],
      },
      /* /whatsapp-automation has the same #book band (2026-12-22). */
      {
        source: "/whatsapp-automation",
        headers: [{ key: "Content-Security-Policy", value: csp("https://calendar.google.com") }],
      },
      { source: "/bio/assets/:path*", headers: [publicAssetCache] },
      { source: "/bio/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
