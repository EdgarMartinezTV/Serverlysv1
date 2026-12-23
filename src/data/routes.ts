import { tldCatalog } from "./tld-catalog";
import { industries, industryPath } from "./industries";
import { NAV_OVERRIDES, resolveNavTarget } from "./nav-target";
/**
 * Route registry — the single source of truth for what exists on this site.
 *
 * Feeds the sitemap, breadcrumb trails, and indexability decisions. Keeping
 * these in one place is the whole point: a sitemap maintained separately from
 * the navigation drifts, and a sitemap that disagrees with the site is worse
 * than none.
 *
 * ⚠ `built` is load-bearing. Only built routes enter the sitemap. The header
 * and footer link to pages that are not built yet (they carry demand signal and
 * ship soon), and those links 404 today — but ADVERTISING a 404 to Google is a
 * different and worse thing than a visitor finding one. Flip `built` to true in
 * the same commit that adds the page.
 */

export type RouteGroup = "marketing" | "commercial" | "legal" | "tool" | "internal";

export type RouteMeta = {
  path: string;
  /** Short label used in breadcrumb trails. */
  name: string;
  group: RouteGroup;
  /** Does a page component exist for this path today? */
  built: boolean;
  /** Excluded from the sitemap and marked noindex when false. */
  indexable: boolean;
  /**
   * A non-indexable page is also disallowed in robots.txt, unless this is
   * true. Set it on noindex pages that public pages link to: a crawler that
   * is blocked never reads the noindex, and the bare URL can still be indexed
   * from the links. Letting it crawl is how the noindex gets seen.
   */
  crawlable?: boolean;
  /**
   * Relative importance within THIS site (0–1). Google largely ignores it, but
   * it costs nothing and helps other crawlers prioritise.
   */
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  /** Ancestors, nearest last. Used to build breadcrumbs and their schema. */
  parents?: readonly string[];
  /**
   * Where to send someone while this page does not exist yet.
   *
   * Only set this when the destination genuinely serves the intent — the
   * homepage plans section really does list WordPress and ecommerce pricing,
   * so pointing there is useful rather than a fudge. Routes with no honest
   * interim destination get no link at all.
   */
  interim?: string;
  /**
   * hreflang alternates for a page published in more than one language, as
   * { "en-US": path, "es-US": path }. Emitted in the sitemap.
   */
  languages?: Readonly<Record<string, string>>;
};

export const routes: readonly RouteMeta[] = [
  // ── Built ────────────────────────────────────────────────────────────────
  {
    path: "/",
    name: "Home",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 1.0,
    changeFrequency: "weekly",
  },

  // Hosting.
  {
    path: "/hosting",
    name: "Hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  {
    path: "/cloud-hosting",
    name: "Cloud hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/daily-backups",
    name: "Daily backups",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/free-ssl",
    name: "Free SSL certificate",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/wordpress-hosting",
    name: "WordPress hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/ecommerce-hosting",
    name: "Ecommerce hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/", "/hosting"],
  },

  // Domains.
  {
    path: "/domain-name",
    name: "Domain names",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  {
    // Search results for one name (?domain=…): a tool view, not a landing
    // page — every URL is a different query, so it is kept out of the index.
    path: "/domain-name-results",
    name: "Domain search results",
    group: "commercial",
    built: true,
    indexable: false,
    priority: 0.1,
    changeFrequency: "weekly",
    parents: ["/", "/domain-name"],
  },

  // AI products.
  {
    path: "/business-email",
    name: "Business email",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/ai-agents",
    name: "AI agents",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  // One page per AI service (2026-12-22); /ai-agents stays the overview.
  {
    path: "/ai-chatbot",
    name: "AI chatbot",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/", "/ai-agents"],
  },
  {
    path: "/ai-voice-agent",
    name: "AI voice agent",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/", "/ai-agents"],
  },
  {
    path: "/automations",
    name: "Automations",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "weekly",
    parents: ["/", "/ai-agents"],
  },

  // Services.
  {
    path: "/website-design",
    name: "Website design",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/web-design-miami",
    name: "Miami web design",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/", "/website-design"],
  },
  {
    path: "/restaurant-websites",
    name: "Restaurant websites",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
    languages: { "en-US": "/restaurant-websites", "es-US": "/es/restaurant-websites" },
  },
  {
    path: "/es/restaurant-websites",
    name: "Sitios web para restaurantes",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
    languages: { "en-US": "/restaurant-websites", "es-US": "/es/restaurant-websites" },
  },
  {
    path: "/cleaning-company-websites",
    name: "Cleaning company websites",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
    languages: { "en-US": "/cleaning-company-websites", "es-US": "/es/cleaning-company-websites" },
  },
  {
    path: "/es/cleaning-company-websites",
    name: "Sitios web para empresas de limpieza",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
    languages: { "en-US": "/cleaning-company-websites", "es-US": "/es/cleaning-company-websites" },
  },
  // Brisa Clean Co. is fictional: built, never indexed, but crawlable so the
  // noindex is seen (public pages link to it).
  {
    path: "/cleaning-company-websites/demo",
    name: "Live demo",
    group: "commercial",
    built: true,
    indexable: false,
    crawlable: true,
    priority: 0.3,
    changeFrequency: "monthly",
    parents: ["/", "/cleaning-company-websites"],
  },
  // English-only guides under the restaurant page. No `languages`: there is no
  // Spanish twin, and hreflang must only point at pages that exist.
  {
    path: "/restaurant-websites/online-ordering",
    name: "Online ordering",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/", "/restaurant-websites"],
  },
  {
    path: "/restaurant-websites/reservations",
    name: "Reservations",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/", "/restaurant-websites"],
  },
  {
    path: "/restaurant-websites/cost",
    name: "Cost guide",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/", "/restaurant-websites"],
  },
  // The Lumbre demo describes a fictional restaurant: built, never indexed.
  {
    path: "/restaurant-websites/demo",
    name: "Live demo",
    group: "commercial",
    built: true,
    indexable: false,
    crawlable: true,
    priority: 0.3,
    changeFrequency: "monthly",
    parents: ["/", "/restaurant-websites"],
  },
  {
    path: "/es/restaurant-websites/demo",
    name: "Demo en vivo",
    group: "commercial",
    built: true,
    indexable: false,
    crawlable: true,
    priority: 0.3,
    changeFrequency: "monthly",
    parents: ["/", "/es/restaurant-websites"],
  },
  {
    path: "/whatsapp-automation",
    name: "WhatsApp CRM automation",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/custom-development",
    name: "Custom development",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/website-development",
    name: "Website development",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/seo",
    name: "SEO",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.8,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/marketing",
    name: "Marketing",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/social-media",
    name: "Social media",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/business-solutions",
    name: "Business solutions",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
  },

  // Company and resources.
  {
    path: "/pricing",
    name: "Pricing",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.9,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  {
    path: "/about",
    name: "About",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/resources",
    name: "Resources",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  {
    path: "/blog",
    name: "Blog",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  {
    path: "/faq",
    name: "FAQ",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/support",
    name: "Support",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
  },

  // Internal tooling — must never be indexed.
  {
    path: "/design-system",
    name: "Design system",
    group: "internal",
    built: true,
    indexable: false,
    priority: 0,
    changeFrequency: "monthly",
  },

  // ── Not built yet ────────────────────────────────────────────────────────
  // Linked from the navigation or the footer, deliberately absent from the
  // sitemap. Each one either carries an honest interim destination or renders
  // as plain text — see resolveNavTarget below.
  {
    path: "/startup-hosting",
    name: "Startup hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/managed-hosting",
    name: "Managed hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/shared-hosting",
    name: "Shared hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/vps-hosting",
    name: "VPS hosting",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/dedicated-servers",
    name: "Dedicated servers",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/transfer-domain",
    name: "Transfer a domain",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/", "/domain-name"],
  },
  {
    path: "/start",
    name: "Start your website",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.7,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/whois-lookup",
    name: "WHOIS lookup",
    group: "tool",
    built: true,
    indexable: true,
    priority: 0.4,
    changeFrequency: "monthly",
    parents: ["/", "/domain-name"],
  },
  {
    path: "/dns-propagation-checker",
    name: "DNS propagation checker",
    group: "tool",
    built: true,
    indexable: true,
    priority: 0.4,
    changeFrequency: "monthly",
    parents: ["/", "/domain-name"],
  },
  {
    path: "/migrations",
    name: "Migrations",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/site-management",
    name: "Site management",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/our-process",
    name: "Our process",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.4,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/tutorials",
    name: "Tutorials",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.4,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  {
    path: "/hosting-alternatives",
    name: "Hosting alternatives",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.4,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/web-hosting-renewal-prices",
    name: "Web hosting renewal prices",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/", "/pricing"],
  },
  {
    path: "/hostinger-alternative",
    name: "Hostinger alternative",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/bluehost-alternative",
    name: "Bluehost alternative",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/godaddy-alternative",
    name: "GoDaddy alternative",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/siteground-alternative",
    name: "SiteGround alternative",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/namecheap-alternative",
    name: "Namecheap alternative",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/", "/hosting"],
  },
  {
    path: "/wix-alternative",
    name: "Wix alternative",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/", "/website-design"],
  },
  {
    path: "/squarespace-alternative",
    name: "Squarespace alternative",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/", "/website-design"],
  },
  {
    path: "/sitemap",
    name: "Sitemap",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "weekly",
    parents: ["/"],
  },
  {
    path: "/ai-tools",
    name: "AI tools",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.4,
    changeFrequency: "monthly",
    parents: ["/"],
  },

  // Legal. Real documents, not yet written — never given an interim.
  {
    path: "/acceptable-use-policy",
    name: "Acceptable use policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/dmca-policy",
    name: "Copyright and DMCA policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/cookie-policy",
    name: "Cookie policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/data-processing-agreement",
    name: "Data processing agreement",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/domain-registration-agreement",
    name: "Domain registration agreement",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/law-enforcement-requests",
    name: "Law enforcement and legal requests",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/snaply",
    name: "Snaply",
    group: "marketing",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/"],
  },
  {
    path: "/snaply/privacy",
    name: "Snaply privacy policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.2,
    changeFrequency: "yearly",
    parents: ["/", "/snaply"],
  },
  {
    path: "/privacy-policy",
    name: "Privacy policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/terms-of-service",
    name: "Terms of service",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/refund-policy",
    name: "Refund policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/legal-information",
    name: "Legal information",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/report-abuse",
    name: "Report abuse",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/accessibility",
    name: "Accessibility",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },

  /* Added 2026-09-19. Coverage gap closed against a registrar-grade document
     set, limited to documents that are TRUE OF THIS BUSINESS — no affiliate,
     referral or reseller agreement, because those programmes do not exist, and
     none of the registrar-only policies (NPRD, expired-registration recovery,
     change of registrant), because that obligation sits with the registrar of
     record. See the note on /domain-registration-agreement. */
  {
    path: "/information-security-policy",
    name: "Information security policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/responsible-disclosure-policy",
    name: "Responsible disclosure policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/abuse-handling-policy",
    name: "Abuse handling policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/ai-services-terms",
    name: "AI services terms",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  {
    path: "/customer-service-policy",
    name: "Customer service policy",
    group: "legal",
    built: true,
    indexable: true,
    priority: 0.3,
    changeFrequency: "yearly",
    parents: ["/"],
  },
  // Domain extensions: the index plus one page per extension the store sells,
  // generated from data/tld-catalog.ts (hostinger.com does the same at /tld/<ext>).
  {
    path: "/tld",
    name: "Domain extensions",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/", "/domain-name"],
  },
  ...tldCatalog.map(
    (t): RouteMeta => ({
      path: `/tld/${t.slug}`,
      name: `.${t.slug} domains`,
      group: "commercial",
      built: true,
      indexable: true,
      priority: 0.5,
      changeFrequency: "monthly",
      parents: ["/", "/domain-name", "/tld"],
    }),
  ),
  // Industry website pages, English and Spanish, generated from data/industries
  // (hostinger.com's /website-builder/<niche> set, built as done-for-you design).
  {
    path: "/website-design/industries",
    name: "Industries",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.6,
    changeFrequency: "monthly",
    parents: ["/", "/website-design"],
    languages: { "en-US": "/website-design/industries", "es-US": "/es/website-design/industries" },
  },
  {
    path: "/es/website-design/industries",
    name: "Sectores",
    group: "commercial",
    built: true,
    indexable: true,
    priority: 0.5,
    changeFrequency: "monthly",
    parents: ["/"],
    languages: { "en-US": "/website-design/industries", "es-US": "/es/website-design/industries" },
  },
  ...industries.flatMap((i): RouteMeta[] => {
    const languages = { "en-US": industryPath(i.slug, "en"), "es-US": industryPath(i.slug, "es") };
    return [
      {
        path: industryPath(i.slug, "en"),
        name: i.en.name,
        group: "commercial",
        built: true,
        indexable: true,
        priority: 0.6,
        changeFrequency: "monthly",
        parents: ["/", "/website-design", "/website-design/industries"],
        languages,
      },
      {
        path: industryPath(i.slug, "es"),
        name: i.es.name,
        group: "commercial",
        built: true,
        indexable: true,
        priority: 0.5,
        changeFrequency: "monthly",
        parents: ["/", "/es/website-design/industries"],
        languages,
      },
    ];
  }),
];

const byPath = new Map(routes.map((r) => [r.path, r]));

export function routeFor(path: string): RouteMeta | undefined {
  return byPath.get(path);
}

/** Routes that exist AND may be indexed — the sitemap's source. */
export function sitemapRoutes(): readonly RouteMeta[] {
  return routes.filter((r) => r.built && r.indexable);
}

/** Paths linked in navigation that have no page yet. */
export function unbuiltRoutes(): readonly RouteMeta[] {
  return routes.filter((r) => !r.built);
}

/**
 * Breadcrumb trail for a path, derived from `parents`. Returns entries in
 * order, current page last.
 */
// Client-safe; see the file for why it is separate. Re-exported so server
// code can keep importing it from here.
export { resolveNavTarget };

// Keep nav-target.ts in sync with this registry. It runs wherever routes.ts is
// loaded (build, sitemap, every server render), so drift fails the build.
{
  const expected = Object.fromEntries(
    routes.filter((r) => !r.built).map((r) => [r.path, r.interim ?? null]),
  );
  const a = JSON.stringify(Object.entries(expected).sort());
  const b = JSON.stringify(Object.entries(NAV_OVERRIDES).sort());
  if (a !== b) {
    throw new Error(
      `data/nav-target.ts NAV_OVERRIDES is out of sync with data/routes.ts. Expected ${a}, got ${b}.`,
    );
  }
}

export function breadcrumbTrail(path: string): Array<{ name: string; path: string }> {
  const route = byPath.get(path);
  if (!route) return [];
  const trail = (route.parents ?? [])
    .map((p) => byPath.get(p))
    .filter((r): r is RouteMeta => Boolean(r))
    // Never build a trail through a page that does not exist — a breadcrumb
    // link to a 404 is worse than a shorter trail.
    .filter((r) => r.built)
    .map((r) => ({ name: r.name, path: r.path }));
  return [...trail, { name: route.name, path: route.path }];
}
