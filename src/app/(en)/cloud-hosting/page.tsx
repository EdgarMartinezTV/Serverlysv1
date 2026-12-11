import { breadcrumbTrail } from "@/data/routes";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { faqGraph, pageMetadata, productGraph } from "@/lib/seo";
import { groupById } from "@/data/pricing";
import { BANNER, FAQS, FAQ_HEAD } from "./_content";
import { Banner } from "./_components/banner";
import { Dashboard } from "./_components/dashboard";
import { Faqs } from "@/components/ref/faqs";
import { Hero } from "./_components/hero";
import { Pricing } from "./_components/pricing";
import { PillNav } from "@/components/sections/pill-nav";
import { Launch } from "./_components/launch";
import { Explainer } from "./_components/explainer";
import { Performance } from "./_components/performance";
import { Security } from "./_components/security";
import { Proof } from "./_components/proof";
import { t as tx } from "@/i18n/t";

/**
 * Cloud hosting.
 *
 * Built on hostinger.com/cloud-hosting's sections, order, grid and type
 * scale. The COPY is ours since 2026-12-05: sale wording while the Christmas
 * Sale runs, and only claims the WHMCS products back (see _content.ts).
 *
 * Removed from the reference on request: the hero's Trustpilot +
 * WordPress.org proof row, the reviews band's Trustpilot line, the connector
 * band, and the "Data centers worldwide" band. The dot-matrix region map that
 * band rendered went with it (_components/world-map.tsx) — it has no other
 * caller, so restoring the band means restoring that file too.
 *
 * Two things are ours rather than theirs, and both are noted where they occur:
 * the accent colour (Serverlys blue, not Hostinger purple) and the product
 * imagery (rebuilt in SVG in _components/visuals.tsx, since the originals are
 * Hostinger's files).
 */

const PATH = "/cloud-hosting";

const TITLE = "Managed NVMe Cloud Hosting, Free Migration | Serverlys";
const DESCRIPTION =
  "Managed cloud hosting on NVMe and LiteSpeed, with free migration, daily backups and the renewal price shown on every plan. 30-day money-back guarantee.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

/**
 * Offer range for the Product schema. Derived, not typed — a hardcoded pair
 * here would silently disagree with the slider the first time a rate moves.
 */
const CLOUD_RATES = (groupById("cloud")?.plans ?? []).map((p) => p.monthly);

/**
 * FAQPage needs plain-text answers, so the block structure the accordion
 * renders is flattened here rather than duplicated as a second copy of the
 * answers that could drift out of sync with the first.
 */
const FAQ_TEXT = FAQS.map((f) => ({
  question: f.q,
  answer: f.a
    .map((b) =>
      b.type === "ul" ? b.items.join(" ") : b.runs.map((r) => r.text).join(""),
    )
    .join(" ")
    .replace(/\s+/g, " ")
    .trim(),
  // `scopes` drives which pages a shared FAQ appears on. These answers live
  // with this page rather than in data/faqs.ts, so the scope is just this path.
  scopes: [PATH],
}));

const NAV = [
  { id: "pricing", label: "Pricing" },
  { id: "build", label: "Build" },
  { id: "performance", label: "Performance" },
  { id: "security", label: "Security" },
  { id: "ai-agent", label: "AI agent" },
  { id: "cloud-faq", label: "FAQ" },
] as const;

export default function CloudHostingPage() {
  return (
    /**
     * globals.css sets `text-wrap: balance` on every heading and `pretty` on
     * every paragraph. Both are good defaults and both break the match: the
     * reference wraps normally, so "WordPress tools, built / in" becomes
     * "WordPress / tools, built in" under balance. Reset for this page only.
     */
    <div className="[&_h1]:text-wrap [&_h2]:text-wrap [&_h3]:text-wrap [&_p]:text-wrap">
      <JsonLd
        data={productGraph({
          name: "Serverlys Cloud Hosting",
          description: DESCRIPTION,
          path: PATH,
          lowPrice: Math.min(...CLOUD_RATES),
          highPrice: Math.max(...CLOUD_RATES),
          offerCount: CLOUD_RATES.length,
        })}
      />
      <JsonLd data={faqGraph(FAQ_TEXT, "/cloud-hosting")} />

      <Hero />
      {/* The wrapper bounds the sticky on-page nav: it stops after the FAQ. */}
      <div>
        <PillNav items={tx(NAV)} />
        <Pricing />
        {/* 2026-12-11: reference order — plans, then what-is + shared/cloud/VPS. */}
        <Explainer />
        <Launch />
        <Performance />
        <Security />
        <Dashboard />
        <Proof />
        <Faqs
          idPrefix="cloud"
          id="cloud-faq"
          title={tx(FAQ_HEAD.title)}
          description={tx(FAQ_HEAD.description)}
          items={tx(FAQS)}
        />
      </div>
      <Banner title={BANNER.title} body={BANNER.description} cta={BANNER.cta} />
      <PageBreadcrumbs trail={tx(breadcrumbTrail(PATH))} />
    </div>
  );
}
