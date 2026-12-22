import { SaleBar } from "@/components/campaign/sale-bar";
import { ProductHero } from "@/components/sections/product-hero";
import { ShowcaseSplit } from "@/components/sections/showcase-split";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { TextButtonBand } from "@/components/sections/text-button-band";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { ChatMock } from "@/components/product-ui/mocks";
import { ConvoChat } from "@/components/product-ui/live/convo-chat";
import { PanelCard, PricingPanel, INK, MUTED } from "@/components/retell/kit";
import { billing } from "@/data/company";
import { aiAgentPlans, convoEssentials, convoPro, formatAgentPrice } from "@/data/ai-agent-plans";
import { BLACK_FRIDAY, bfPrice, blackFridayActive } from "@/data/pricing";
import { canonical, pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";

/**
 * /ai-chatbot — the one page for ConvoAI, the website AI chatbot (2026-12-22).
 *
 * Before this, ConvoAI and CallFlow shared /ai-agents and the menu sent people
 * to convoai.cloud, so serverlys.com had no page of its own for "AI chatbot".
 * /ai-agents stays as the overview of both; this page goes deep on chat only,
 * and /ai-voice-agent does the same for CallFlow.
 *
 * Facts rules (same as /ai-agents): prices and tier contents come only from
 * data/ai-agent-plans.ts, which records its sources (WHMCS store and the live
 * convoai.cloud pages). No testimonials, ratings, customer counts or results.
 * The plan is never called "Free": Essentials is "$0, included with hosting".
 */

const PATH = "/ai-chatbot";
const BF_ON = blackFridayActive();
const PRO = formatAgentPrice(convoPro.monthly ?? 0);
const PRO_FIRST = formatAgentPrice(bfPrice(convoPro.monthly ?? 0));
const DESCRIPTION = `ConvoAI is an AI chatbot for your website: it answers visitors from your own content, captures leads and hands off to your team. ${formatAgentPrice(convoEssentials.monthly ?? 0)} with Serverlys hosting; Pro ${BF_ON ? `${PRO_FIRST} first month, then ${PRO}/month` : `${PRO}/month`}.`;

export const metadata = pageMetadata({
  title: "AI Chatbot for Your Website — ConvoAI | Serverlys",
  description: DESCRIPTION,
  path: PATH,
});

const CHAT_PLANS = aiAgentPlans.filter((p) => p.product === "ConvoAI");
const PLAN_ICON = { essentials: "layout", pro: "growth", enterprise: "building", callflow: "phone" } as const;

const FAQS = [
  {
    question: "What is an AI chatbot for a website?",
    answer:
      "It is the chat window on your site, answered by AI instead of waiting for a person. ConvoAI reads the content you give it and replies to visitors in the moment, day or night, then passes anything it should not handle to your team.",
  },
  {
    question: "How do I add ConvoAI to my website?",
    answer:
      "Copy one script tag from the ConvoAI dashboard and paste it into your site. It works on WordPress and any other website, and needs no coding. On Serverlys hosting, your ConvoAI account is created when your hosting goes live.",
  },
  {
    question: "How does the chatbot learn about my business?",
    answer:
      "You give it your content. On every plan you write quick answers for the questions you hear every day; on Pro you can also upload your documents to the knowledge base, and the agent answers from them.",
  },
  {
    question: "Will it make things up?",
    answer:
      "Hallucination prevention is built in. When the chatbot does not have the answer in your content, it says so and offers to connect the visitor with a person instead of inventing one.",
  },
  {
    question: "What is included with my hosting plan?",
    answer: `ConvoAI Essentials, at ${formatAgentPrice(convoEssentials.monthly ?? 0)}: one AI agent in the messenger on your website, 65 AI replies every 2 weeks, quick answers, built-in CRM contacts and instant human handoff. It has no expiry date.`,
  },
  {
    question: "When should I upgrade to ConvoAI Pro?",
    answer: `When the chat gets busy or you want more channels. Pro is ${PRO}/month or ${formatAgentPrice(convoPro.yearly ?? 0)}/year and adds unlimited AI replies, the same agent on WhatsApp and email, the knowledge base for your documents, appointment booking, a CRM pipeline and automation workflows.`,
  },
  {
    question: "Can I see and take over the conversations?",
    answer:
      "Yes. Every chat, WhatsApp and email conversation lands in one shared inbox. Your team can read them, reply, and pick up any conversation the chatbot hands over, with everything already said attached.",
  },
  {
    question: "Do I need Serverlys hosting to use ConvoAI?",
    answer: `No. ConvoAI works on any website. Essentials comes with Serverlys hosting at no extra cost; without our hosting, you can start on Pro at ${PRO}/month.`,
  },
].map((f) => ({ ...f, scopes: [PATH] }));

function chatServiceGraph() {
  const priced = CHAT_PLANS.filter((p) => p.monthly !== null);
  return {
    ...serviceGraph({ name: "ConvoAI AI chatbot for websites", serviceType: "AI chatbot", description: DESCRIPTION, path: PATH }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ConvoAI plans",
      itemListElement: priced.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.summary,
        price: (p.monthly ?? 0).toFixed(2),
        priceCurrency: "USD",
        priceSpecification: { "@type": "UnitPriceSpecification", price: (p.monthly ?? 0).toFixed(2), priceCurrency: "USD", unitCode: "MON" },
        itemOffered: { "@type": "Service", name: p.name, url: canonical(PATH) },
      })),
    },
  };
}

export default function AiChatbotPage() {
  return (
    <>
      <JsonLd data={chatServiceGraph()} />
      <JsonLd data={faqGraph(FAQS, PATH)} />

      <ProductHero
        eyebrow="ConvoAI · website chat"
        title="An AI chatbot for your website"
        lede="Visitors ask the same questions at all hours. ConvoAI answers them in the chat on your site from the content you give it, records who they are and what they need, and passes the rest to your team."
        breadcrumb={[{ name: "Home", href: "/" }, { name: "AI agents", href: "/ai-agents" }, { name: "AI chatbot" }]}
        specs={[
          { label: "With hosting", value: formatAgentPrice(convoEssentials.monthly ?? 0) },
          { label: "Pro", value: `${PRO}/mo` },
          { label: "Languages", value: "30+" },
          { label: "Setup", value: "One script tag" },
        ]}
        primary={{ label: "See plans", href: "#plans" }}
        secondary={{ label: "Try ConvoAI", href: "https://convoai.cloud/" }}
        visual={<ChatMock />}
      />

      <SaleBar
        title={`ConvoAI Pro: ${Math.round(BLACK_FRIDAY.pct * 100)}% off your first month`}
        sub={`${PRO_FIRST} for the first month, then ${PRO}/month. Unlimited AI replies, plus WhatsApp and email.`}
        href={billing.order("convoai", "convoai-pro")}
      />

      <ShowcaseSplit
        id="demo"
        eyebrow="See it answer"
        title="A visitor asks. The chatbot answers, then books."
        body="This demo is scripted, but it follows the same path a real conversation takes: the question, the answer from your content, and the moment it turns into a booking or an order, with the contact saved for you."
        points={[
          { label: "Answers from your content", detail: "Quick answers on every plan; your documents on Pro.", icon: "sparkles" },
          { label: "Replies in their language", detail: "Detects the visitor’s language and answers in it, across more than 30.", icon: "globe" },
          { label: "Saves the lead", detail: "Name, contact and need land in the built-in CRM contacts.", icon: "book" },
        ]}
        visual={<ConvoChat />}
        side="right"
        surface="light"
        bleed
      />

      <FeatureGrid
        id="setup"
        eyebrow="Setup"
        title="On your website in an afternoon"
        lede="No developer and no code. The chatbot is useful from the first answer you write, and gets better as you add more."
        surface="subtle"
        columns={4}
        items={[
          { label: "1. Paste the script", detail: "One tag from the ConvoAI dashboard, on WordPress or any other site.", icon: "layout" },
          { label: "2. Write quick answers", detail: "Hours, prices, delivery, booking: the questions you answer every day.", icon: "chat" },
          { label: "3. Add your documents", detail: "On Pro, upload menus, price lists and policies to the knowledge base.", icon: "book" },
          { label: "4. Set the limits", detail: "Choose what it should never answer alone, and the message it gives first.", icon: "lifebuoy" },
        ]}
      />

      <FeatureGrid
        id="features"
        eyebrow="What it does"
        title="More than a chat window"
        lede="Every feature below is listed on the live ConvoAI plans. The plan column says where each one starts."
        surface="light"
        columns={3}
        items={[
          { label: "Hallucination prevention", detail: "When the answer is not in your content, it says so instead of guessing. Every plan.", icon: "shield" },
          { label: "Instant human handoff", detail: "Passes the conversation to your team with the history attached. Every plan.", icon: "lifebuoy" },
          { label: "Smart AI routing", detail: "Sends each conversation where it belongs. Every plan.", icon: "compass" },
          { label: "WhatsApp and email", detail: "The same agent on your WhatsApp Business number and email channel. From Pro.", icon: "mail" },
          { label: "Appointment booking", detail: "A smart agenda that books appointments inside the conversation. From Pro.", icon: "book" },
          { label: "CRM pipeline", detail: "Lead scoring and tags, so the best enquiries rise to the top. From Pro.", icon: "chart" },
          { label: "Product catalog", detail: "Show products and run conversation funnels in the chat. From Pro.", icon: "cart" },
          { label: "Automations and API", detail: "Workflows, REST API and webhooks for Zapier, Make and n8n. From Pro.", icon: "bolt" },
          { label: "Analytics and reports", detail: "See what visitors ask and how conversations end. From Pro.", icon: "chart" },
        ]}
      />

      <PricingPanel
        id="chatbot-plans-heading"
        title="ConvoAI plans and pricing"
        columns={3}
        footnote={
          <>
            Prices in USD, plus tax. No contracts.{" "}
            <a href={billing.sales} className="font-semibold text-primary hover:text-primary-hover">
              Ask the team
            </a>{" "}
            which plan fits.
          </>
        }
      >
        {CHAT_PLANS.map((p, i) => {
          const blue = p.id === "pro";
          const sale = p.id === "pro" && BF_ON && p.monthly !== null;
          return (
            <PanelCard
              key={p.id}
              delay={i * 80}
              blue={blue}
              icon={PLAN_ICON[p.id]}
              name={p.name}
              badge={p.id === "essentials" ? "With hosting" : undefined}
              summary={p.summary}
              price={
                <div>
                  <p className="flex items-baseline gap-1">
                    <span className={cn("tabular leading-none font-semibold tracking-[-0.03em]", p.monthly === null ? "text-[28px]" : "text-[40px]", blue ? "text-white" : INK)}>
                      {p.monthly === null ? "Custom" : formatAgentPrice(sale ? bfPrice(p.monthly) : p.monthly)}
                    </span>
                    {p.monthly !== null && <span className={blue ? "text-white/80" : MUTED}>/mo</span>}
                    {sale && (
                      <span className={cn("ml-2 text-body line-through", blue ? "text-white/60" : MUTED)}>
                        <span className="sr-only">Regular price </span>
                        {formatAgentPrice(p.monthly ?? 0)}
                      </span>
                    )}
                  </p>
                  <p className={cn("mt-2 text-[13px]", blue ? "text-white/80" : MUTED)}>
                    {sale ? `Christmas Sale: ${PRO_FIRST} for the first month, then ${PRO}/month.` : p.priceNote}
                  </p>
                </div>
              }
              cta={sale ? { label: "Claim Christmas Sale price", href: billing.order("convoai", "convoai-pro") } : p.cta}
              listTitle={p.listTitle}
              list={p.features}
            />
          );
        })}
      </PricingPanel>

      <TextButtonBand
        id="voice"
        eyebrow="Phone calls too"
        title="Want the phone answered as well?"
        body="ConvoAI handles chat, WhatsApp and email. For your business line, CallFlow is the AI voice agent that answers calls, books and transfers."
        cta={{ label: "See the AI voice agent", href: "/ai-voice-agent" }}
        surface="subtle"
      />

      <FaqSection items={FAQS} surface="light" title="AI chatbot FAQs" />
      <FinalCta />
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
    </>
  );
}
