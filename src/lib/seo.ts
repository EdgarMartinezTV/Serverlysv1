import type { Metadata } from "next";
import { AUTHOR_PERSON, company } from "@/data/company";
import { ogCards, ogKeyFor } from "@/data/og-cards";
import type { Faq } from "@/data/faqs";
import { socialLinks } from "@/data/navigation";
import { publicEnv } from "@/lib/env";
import { ES_PATHS, esPath } from "@/i18n/paths";

/**
 * SEO / structured data.
 *
 * POSITIONING (decided 2026-09-08): global brand, no local targeting. Do not
 * reintroduce city keywords, areaServed, or Miami-specific titles.
 *
 * ENTITY RULES — these are hard constraints, not preferences:
 *   - ONE canonical Organization node at #organization. Every publisher /
 *     provider / author field references it by @id rather than repeating an
 *     anonymous {"@type":"Organization"} stub. Duplicate anonymous nodes
 *     actively prevent Google resolving a site name or knowledge panel.
 *   - NO physical address, geo, openingHours, priceRange, or LocalBusiness
 *     typing. It is a plain Organization.
 *   - NO foundingDate or founder on the Organization node. Articles and
 *     tutorials name their author as a Person (AUTHOR_PERSON below): Edgar
 *     Martinez, founder of Serverlys — stated on the site and on his own
 *     LinkedIn profile. The publisher stays the Organization.
 */

const ORG_ID = `${company.url}/#organization`;
const SITE_ID = `${company.url}/#website`;
const LOGO_ID = `${company.url}/#logo`;

/** The blog/tutorial author (data in data/company.ts). Re-exported for pages. */
export { AUTHOR_PERSON };
const PERSON_ID = `${company.url}${AUTHOR_PERSON.path}#person`;

/** Compact Person reference for author fields (full node lives on the author page). */
function authorRef() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: AUTHOR_PERSON.name,
    url: canonical(AUTHOR_PERSON.path),
    sameAs: [AUTHOR_PERSON.linkedin],
  };
}

/** ProfilePage + Person graph for the author page. */
export function personGraph(description: string) {
  const url = canonical(AUTHOR_PERSON.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: `${AUTHOR_PERSON.name} — ${AUTHOR_PERSON.jobTitle}`,
        inLanguage: "en",
        isPartOf: { "@id": SITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: AUTHOR_PERSON.name,
        url,
        jobTitle: AUTHOR_PERSON.jobTitle,
        description,
        worksFor: { "@id": ORG_ID },
        sameAs: [AUTHOR_PERSON.linkedin],
      },
    ],
  };
}

export function canonical(path: string): string {
  return path === "/" ? company.url : `${company.url}${path}`;
}

/** Absolute URL of a page's 1200x630 social card, falling back to the site card. */
export function ogImageFor(path: string): string {
  return canonical(ogCards[path] ? `/og/${ogKeyFor(path)}` : "/opengraph-image");
}

/**
 * Fits a description into a SERP snippet (≤158 chars) for <meta description>
 * and og/twitter only — never use it on visible text. Cuts at the last
 * sentence end that fits, else at the last word boundary plus "…". Text that
 * already fits is returned unchanged.
 */
export function clampMeta(text: string, max = 158): string {
  const t = text.trim();
  if (t.length <= max) return t;
  const head = t.slice(0, max);
  const sentence = Math.max(head.lastIndexOf(". "), head.lastIndexOf("? "), head.lastIndexOf("! "));
  if (sentence >= 80) return head.slice(0, sentence + 1);
  if (/[.?!]$/.test(head) && head.length >= 80) return head;
  const word = head.slice(0, max - 1).replace(/[\s,;:—–-]+\S*$/, "");
  return `${word.replace(/[\s,;:—–-]+$/, "")}…`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Set false for thin or duplicate pages. Defaults to indexable. */
  index?: boolean;
};

/**
 * Builds page metadata with a canonical URL and OG/Twitter cards.
 * `title` is used verbatim — the template in the root layout is bypassed so
 * each page controls its full SERP title.
 */
/** Reciprocal hreflang set for a page published in English and Spanish. */
export function languagesFor(path: string) {
  return { "en-US": canonical(path), "es-US": canonical(esPath(path)), "x-default": canonical(path) };
}

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: PageMetaInput): Metadata {
  const url = canonical(path);

  // Every page declares openGraph explicitly, which suppresses Next's
  // file-based opengraph-image for that route. So the card is resolved here,
  // from the registry, and a page with no registered card falls back to the
  // site card rather than shipping with none.
  const images = [{ url: ogImageFor(path), width: 1200, height: 630, alt: title }];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, ...(ES_PATHS.has(path) ? { languages: languagesFor(path) } : {}) },
    // A deployment that may not be indexed (staging — see lib/env.ts) says so
    // on every page as well as in robots.txt, so a stray inbound link cannot
    // get a staging URL into the index.
    robots:
      index && publicEnv.allowIndexing
        ? {
            index: true,
            follow: true,
            googleBot: { "max-image-preview": "large", "max-snippet": -1 },
          }
        : { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: company.name,
      title,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

/** The canonical Organization + WebSite graph. Rendered once, in the root layout. */
/**
 * The services the offer catalogue advertises. Each `path` is a real, indexable
 * page that sells the thing — a catalogue entry pointing at a page that does
 * not sell it is a misrepresentation, not an optimisation.
 */
const SERVICES = [
  { name: "Web hosting", path: "/hosting" },
  { name: "WordPress hosting", path: "/wordpress-hosting" },
  { name: "Ecommerce hosting", path: "/ecommerce-hosting" },
  { name: "Domain registration", path: "/domain-name" },
  // Sister products on their own sites — the page that sells them is there.
  { name: "AI chatbot", url: "https://convoai.cloud/" },
  { name: "AI voice agent", url: "https://callflow.serverlys.com/" },
  { name: "Web development", path: "/website-development" },
  { name: "Business automations", path: "/automations" },
] as const;

/**
 * Third-party company profiles that are about THIS Serverlys (serverlys.com,
 * its plans/description), verified by loading each page on 2026-12-24.
 * Not in the footer (no icons for them), so listed here for sameAs only.
 * Checked and NOT present at that date: Capterra (404), AlternativeTo.
 */
const COMPANY_PROFILES = [
  "https://www.linkedin.com/company/serverlys",
  "https://www.youtube.com/@serverlys",
  "https://www.crunchbase.com/organization/serverlys",
  "https://www.trustpilot.com/review/serverlys.com",
  "https://www.g2.com/products/serverlys/reviews",
  "https://www.getapp.com/all-software/a/serverlys/",
] as const;

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: company.name,
        legalName: company.legalName,
        url: company.url,
        description: company.description,
        logo: { "@id": LOGO_ID },
        image: { "@id": LOGO_ID },
        email: company.email,
        /*
         * Country only, on purpose. Serverlys is a US company so this is a verified fact; a street address is NOT published
         * (global brand, no storefront, no local targeting — see the SEO entity
         * decision). Agents and AI-readiness checks read a missing `address` as
         * an incomplete business node.
         */
        address: { "@type": "PostalAddress", addressCountry: "US" },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: company.email,
            availableLanguage: ["en"],
          },
        ],
        /*
         * The profiles this company actually controls, read from the same list
         * the footer renders so the two can never drift apart.
         *
         * `sameAs` is the primary entity-disambiguation signal: it is how a
         * search engine confirms that the Serverlys on this domain, the
         * Serverlys on X and the Serverlys on Instagram are ONE entity rather
         * than three unrelated strings. Without it the Organization node is an
         * unverifiable assertion about a name, which is why a site can carry
         * perfect Organization markup and still never resolve to a knowledge
         * panel. Only add profiles that genuinely belong to the company.
         */
        sameAs: [...socialLinks.map((link) => link.href), ...COMPANY_PROFILES],
        /*
         * What Serverlys sells, enumerated.
         *
         * The Organization described who this company is and never said what it
         * does, so a model summarising the brand had to infer the service list
         * from prose. This is the structured answer to that question — the same
         * thing behind a "Core Services" breakdown in an AI Overview.
         *
         * Every entry MUST point at a page that visibly sells that service, and
         * the names deliberately use the CATEGORY term customers search rather
         * than the internal product name — "AI chatbot", not "chat agent".
         */
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${company.name} services`,
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              url: "url" in service ? service.url : canonical(service.path),
              provider: { "@id": ORG_ID },
            },
          })),
        },
      },
      {
        /*
         * The logo Google may show beside the brand. SQUARE, on WHITE, PNG:
         * search surfaces crop to a square and render on white, and the wide
         * 1653x409 lockup (`logo.webp`) became an unreadable sliver there.
         * This is the official mark cropped out of that lockup — not redrawn.
         * Stable URL: do not rename it, Google caches logos for months.
         */
        "@type": "ImageObject",
        "@id": LOGO_ID,
        url: `${company.url}/brand/logo-square.png`,
        contentUrl: `${company.url}/brand/logo-square.png`,
        width: 512,
        height: 512,
        caption: company.name,
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        // `url` must be the homepage with a trailing slash for Google's site-name
        // system to match it to the domain root.
        url: `${company.url}/`,
        name: company.name,
        alternateName: [`${company.name} Hosting`, company.domain],
        inLanguage: "en",
        description: company.description,
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/**
 * FAQPage graph. Only emit on pages that visibly render these same Q&As.
 *
 * `path` keys the @id to the page. It used to be a fixed `/#faq`, so thirty
 * pages each declared different content under ONE node id, and a crawler
 * merging the graph by @id sees those as a single contradictory FAQPage.
 */
export function faqGraph(items: readonly Faq[], path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": path === "/" ? `${company.url}/#faq` : `${canonical(path)}#faq`,
    isPartOf: { "@id": SITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/**
 * Product + offer graph for a hosting product page.
 *
 * `AggregateOffer` with lowPrice/highPrice is the honest shape here: the page
 * lists several tiers, so a single `Offer` would misstate what is available.
 *
 * Deliberately NO `aggregateRating` and NO `review`: no genuine ratings exist,
 * and fabricating them is both dishonest and a documented cause of manual
 * action. Add them only when real, collected reviews exist.
 */
export function productGraph({
  name,
  description,
  path,
  lowPrice,
  highPrice,
  offerCount,
  currency = "USD",
  category = "Web Hosting",
}: {
  name: string;
  description: string;
  path: string;
  lowPrice: number;
  highPrice: number;
  /**
   * How many tiers the offer actually covers. Was hardcoded to 4, which is a
   * claim about the catalogue made in a file that cannot see it — the pricing
   * band renders `cloud.plans` whole and promises a fifth tier would appear
   * automatically, and this would have gone on saying 4. Pass it from the same
   * array the page renders.
   */
  offerCount: number;
  currency?: string;
  /** Schema.org product category. Domains are not "Web Hosting". */
  category?: string;
}) {
  const url = canonical(path);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    description,
    url,
    brand: { "@id": ORG_ID },
    category,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: currency,
      lowPrice: lowPrice.toFixed(2),
      highPrice: highPrice.toFixed(2),
      offerCount,
      availability: "https://schema.org/InStock",
      url,
      seller: { "@id": ORG_ID },
    },
  };
}

/**
 * CollectionPage + ItemList for an archive page.
 *
 * WHY ItemList AND NOT just CollectionPage. CollectionPage alone says "this
 * page is a collection" and stops there — it names no members, so it adds
 * nothing a crawler could not already see. The ItemList is the part that
 * carries information: it states, in order, which articles this hub covers,
 * which is exactly the relationship that makes a category read as a topic
 * cluster rather than a pagination artifact.
 *
 * `url` on each ListItem rather than a nested Article node: the article's own
 * page already emits its full Article graph, and repeating a partial copy here
 * creates a second, thinner node competing to describe the same URL.
 */
export function collectionGraph({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: ReadonlyArray<{ name: string; path: string }>;
}) {
  const url = canonical(path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name,
    description,
    url,
    isPartOf: { "@id": SITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: canonical(item.path),
      })),
    },
  };
}

/** Breadcrumbs. Pass the trail excluding the current page's own trailing slash. */
export function breadcrumbGraph(trail: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}

/**
 * Article graph for a blog post.
 *
 * `author` is Edgar Martinez (the visible byline links to his author page).
 * `publisher` points at the Organization @id emitted once by the root layout,
 * so the whole site resolves to a single Organization node.
 */
export function articleGraph({
  headline,
  description,
  path,
  published,
  modified,
  image,
  section,
}: {
  headline: string;
  description: string;
  path: string;
  published: string;
  /** Only when the article was genuinely revised; never build time. */
  modified?: string;
  /**
   * Absolute URLs of the article's images: its OG card, plus the cover photo
   * when it has one. Google picks among several for article rich results.
   */
  image?: readonly string[];
  section: string;
}) {
  const url = canonical(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    articleSection: section,
    datePublished: published,
    dateModified: modified ?? published,
    ...(image?.length ? { image: [...image] } : {}),
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: authorRef(),
    publisher: { "@id": ORG_ID },
  };
}

/**
 * HowTo graph for one tutorial page.
 *
 * Every string here must be text the page renders visibly: `name` is the h1,
 * `description` the lede, each step's `name`/`text` its heading and paragraph.
 * Each step's `url` is the in-page anchor the page gives that step, so the two
 * cannot point at different things.
 *
 * Google stopped showing HowTo rich results in 2023; the type is still the
 * accurate schema.org description of a procedure page and other consumers
 * (answer engines included) read it. `totalTime` is the page's stated
 * estimate, never a measured value.
 */
export function howToGraph({
  name,
  description,
  path,
  minutes,
  steps,
  published,
  image,
}: {
  name: string;
  description: string;
  path: string;
  minutes: number;
  /** ISO first-published date (data/tutorials). */
  published?: string;
  /** Absolute URL of the page's social card / lead image. */
  image?: string;
  steps: ReadonlyArray<{ name: string; text: string; anchor: string; image?: string }>;
}) {
  const url = canonical(path);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name,
    description,
    url,
    totalTime: `PT${minutes}M`,
    ...(published ? { datePublished: published } : {}),
    ...(image ? { image } : {}),
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: authorRef(),
    publisher: { "@id": ORG_ID },
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
      url: `${url}#${s.anchor}`,
      ...(s.image ? { image: canonical(s.image) } : {}),
    })),
  };
}

/**
 * Service graph for a page that sells a service rather than a plan.
 *
 * WHY THIS EXISTS SEPARATELY FROM `productGraph`. `productGraph` describes a
 * thing with tiers and a price range — a hosting plan. Most of what Serverlys
 * sells is not that: website design, SEO, automations and the AI agents are
 * scoped and quoted. Typing them as `Product` with no `offers` produces an
 * invalid node; typing them as `Service` with an `@id`-linked provider is what
 * actually resolves them to the Serverlys entity.
 *
 * That resolution is the whole point for answer engines. "Who builds AI phone
 * agents for small businesses" is matched against the SERVICE, and the answer
 * names the PROVIDER — so the provider must be the one canonical Organization
 * node, not an anonymous stub that resolves to nothing.
 *
 * DELIBERATELY ABSENT, all for reasons recorded at the top of this file:
 *   · `areaServed` — the positioning is global brand, no local targeting.
 *   · `offers` / `priceRange` — prices are quoted, not published, on these
 *     pages. An empty or invented Offer is worse than none.
 *   · `aggregateRating` / `review` — no genuine ratings exist.
 */
export function serviceGraph({
  name,
  serviceType,
  description,
  path,
}: {
  /** The service as a customer would name it. */
  name: string;
  /** The category. Free text in schema.org; keep it a plain noun phrase. */
  serviceType: string;
  description: string;
  path: string;
}) {
  const url = canonical(path);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    mainEntityOfPage: url,
  };
}
