import { JsonLd } from "@/components/ui/json-ld";
import { faqGraph, pageMetadata, serviceGraph } from "@/lib/seo";
import { FAQS, FAQ_HEAD } from "./_content";
import { Banner } from "./_components/banner";
import { Booking } from "./_components/booking";
import { Bento } from "./_components/bento";
import { Examples } from "./_components/examples";
import { SplitFaq } from "./_components/faq";
import { Hero } from "./_components/hero";
import { Integrate } from "./_components/integrate";
import { MetaRules } from "./_components/meta-rules";
import { Plans } from "./_components/plans";
import { SubNav } from "./_components/subnav";
import { Tutorials } from "./_components/tutorials";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";
import { t as tx } from "@/i18n/t";

/**
 * WhatsApp CRM automation (2026-12-22). Third pass: laid out exactly like
 * hostinger.com/self-hosted-n8n (band map in _content.ts header).
 *
 * For businesses that run their sales on WhatsApp. Sells ConvoAI's AI
 * Employee on WhatsApp: answers 24/7, saves leads to the CRM, books, follows
 * up, hands over to a person. Built "like /automations" on Edgar's ask, from
 * the /custom-development copy (premium mockups + calendar-on-click). Claim
 * rules live in _content.ts.
 *
 * --- original /custom-development notes below ---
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

const PATH = "/whatsapp-automation";

const TITLE = "WhatsApp CRM Automation | AI Employee that answers 24/7 | Serverlys";
const DESCRIPTION =
  "Run your business on WhatsApp? ConvoAI's AI Employee answers every chat 24/7, saves and scores leads, books appointments and follows up, on the official WhatsApp API.";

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

export default function WhatsAppAutomationPage() {
  return (
    <div className="bg-canvas-dark [&_h1]:text-wrap [&_h2]:text-wrap [&_h3]:text-wrap [&_p]:text-wrap">
      <JsonLd
        data={serviceGraph({
          name: "WhatsApp CRM automation with ConvoAI",
          serviceType: "WhatsApp business automation",
          description: DESCRIPTION,
          path: PATH,
        })}
      />
      <JsonLd data={faqGraph(FAQ_TEXT, PATH)} />

      <Hero />
      {/* The rail sticks only while this wrapper is on screen, so it leaves before the footer. */}
      <div>
      <SubNav />
      <Plans />
      <Integrate />
      <Bento />
      <MetaRules />
      <Examples />
      <Tutorials />
      <Banner />
      <Booking />
      <SplitFaq
        id="faq"
        title={tx(FAQ_HEAD.title)}
        description={tx(FAQ_HEAD.description)}
        items={tx(FAQS)}
        more={FAQ_HEAD.more}
        ask={FAQ_HEAD.ask}
        askPrompt={FAQ_HEAD.askPrompt}
      />
      </div>
      <PageBreadcrumbs trail={tx(breadcrumbTrail(PATH))} />
    </div>
  );
}
