import { JsonLd } from "@/components/ui/json-ld";
import { Faqs } from "@/components/ref/faqs";
import { faqGraph, pageMetadata, serviceGraph } from "@/lib/seo";
import { FAQS, FAQ_HEAD } from "./_content";
import { Banner } from "./_components/banner";
import { Booking } from "./_components/booking";
import { Bento } from "./_components/bento";
import { Hero } from "./_components/hero";
import { Integrate } from "./_components/integrate";
import { Process } from "./_components/process";
import { Plans } from "./_components/plans";
import { Reliability } from "./_components/reliability";
import { SubNav } from "./_components/subnav";
import { Triggers } from "./_components/triggers";
import { Tutorials } from "./_components/tutorials";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { t as tx } from "@/i18n/t";

/**
 * Custom development (2026-12-22).
 *
 * The request page for custom work — WordPress plugins, changes to an existing
 * site, CRM setup and integrations. Built "just like /automations" on Edgar's
 * ask: same dark page, same bands in the same order, same booking embed. Only
 * the copy (_content.ts) and the drawn art (_components/visuals.tsx,
 * hero-canvas.tsx) are new. Layout notes and the brand-on-dark rules live in
 * the /automations page header; they apply here unchanged.
 *
 * /website-development sells hours straight into the cart; this page sells a
 * scoped project. The FAQ links across rather than duplicating the rate card.
 */

const PATH = "/custom-development";

const TITLE = "Custom development | WordPress plugins, website & CRM work | Serverlys";
const DESCRIPTION =
  "Request custom work: WordPress plugins built for your business, changes and fixes on your website, CRM setup and integrations. Scoped on a free call, quoted in writing.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const FAQ_TEXT = FAQS.map((f) => ({
  question: f.q,
  answer: f.a
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.runs.map((r) => r.text).join("")))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim(),
  scopes: [PATH],
}));

export default function CustomDevelopmentPage() {
  return (
    <div className="bg-canvas-dark [&_h1]:text-wrap [&_h2]:text-wrap [&_h3]:text-wrap [&_p]:text-wrap">
      <JsonLd
        data={serviceGraph({
          name: "Custom WordPress and CRM development",
          serviceType: "Custom software development",
          description: DESCRIPTION,
          path: PATH,
        })}
      />
      <JsonLd data={faqGraph(FAQ_TEXT, PATH)} />

      <Hero />
      <SubNav />
      <Plans />
      <Process />
      <Bento />
      <Integrate />
      <Reliability />
      <Triggers />
      <Tutorials />
      <Banner />
      <Booking />
      <Faqs
        id="faq"
        idPrefix="cd"
        tone="dark"
        size="lg"
        title={tx(FAQ_HEAD.title)}
        description={tx(FAQ_HEAD.description)}
        items={tx(FAQS)}
      />
      <PageBreadcrumbs trail={tx(breadcrumbTrail(PATH))} />
    </div>
  );
}
