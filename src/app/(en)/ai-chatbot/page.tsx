import { SaleBar } from "@/components/campaign/sale-bar";
import { ProductHero } from "@/components/sections/product-hero";
import { ShowcaseSplit } from "@/components/sections/showcase-split";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { TextButtonBand } from "@/components/sections/text-button-band";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { AutomationMock, ChatMock } from "@/components/product-ui/mocks";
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
  {
    question: "Which languages does the chatbot speak?",
    answer:
      "ConvoAI detects the visitor’s language and replies in it, across more than 30 languages, with nothing to configure. That matters most for a business whose customers do not all write in the same language as its website.",
  },
  {
    question: "Does the chatbot tell visitors it is AI?",
    answer:
      "Yes. It introduces itself as an assistant. Pretending to be a person damages trust the first time someone notices, and in several places it is not permitted, so ConvoAI does not do it.",
  },
  {
    question: "Can it book appointments in the chat?",
    answer:
      "From ConvoAI Pro, yes. Pro includes a smart agenda with automated appointment booking, so a visitor who asks about availability can finish the conversation with a booked time instead of a promise to call back. On Essentials, the chatbot captures the request and the contact for your team.",
  },
  {
    question: "Can it answer on WhatsApp too?",
    answer:
      "From ConvoAI Pro. The same agent answers your WhatsApp Business number and your email channel, and every conversation lands in the same inbox. WhatsApp needs a verified Meta Business account and a number connected through Meta’s official Cloud API; a number on the regular WhatsApp Business app has to be migrated first.",
  },
  {
    question: "Can it connect to my other tools?",
    answer:
      "ConvoAI Pro includes automation workflows, a REST API and webhooks that work with Zapier, Make and n8n, so a new lead or booking can reach the tools you already use. If you would rather not build that yourself, Serverlys builds and runs automations and custom integrations for you.",
  },
  {
    question: "What happens to my visitors’ data?",
    answer:
      "Your knowledge base and conversation data are kept separate and used only to power your own agent. Customer data is encrypted in transit and at rest, and it is not sold or shared. Your conversations are not used to train shared or general-purpose models. You can delete a contact’s data on request and export your data in standard formats; a Data Processing Agreement is available on Enterprise.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No. ConvoAI has no contracts or commitments, and you can request cancellation from your Serverlys client area at any time. ConvoAI Essentials has no expiry date.",
  },
  {
    question: "What should the chatbot never be used for?",
    answer:
      "It is not an emergency line and it should not give medical, legal, financial or other regulated advice. It is built for the routine: answering common questions, capturing details, booking and handing the rest to a person. Anything where a confident wrong answer would be harmful belongs with your team.",
  },
  {
    question: "Is the AI chatbot the same as the AI voice agent?",
    answer:
      "No. ConvoAI is the chatbot for your website, WhatsApp and email. CallFlow is the AI voice agent that answers your business phone line. They are separate products; many businesses start with the chat that comes with their hosting and add the phone later.",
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
        id="how-it-works"
        eyebrow="How it works"
        title="How the chatbot handles a conversation, step by step"
        lede="Every conversation follows the same path, whether it starts at lunchtime or at three in the morning. Here is what happens between the visitor’s first message and the moment your team sees it."
        surface="subtle"
        columns={3}
        items={[
          { label: "1. A visitor opens the chat", detail: "The messenger sits on every page of your site. The visitor types a question in their own words, not into a menu of buttons.", icon: "layout" },
          { label: "2. It replies in their language", detail: "ConvoAI detects the language the visitor writes in and answers in it, across more than 30 languages, with nothing for you to configure.", icon: "globe" },
          { label: "3. It answers from your content", detail: "The reply comes from the quick answers you wrote and, on Pro, the documents in your knowledge base, so it talks about your business rather than in general.", icon: "sparkles" },
          { label: "4. It admits what it does not know", detail: "Hallucination prevention is built in. When the answer is not in your content, the chatbot says so and offers a person instead of guessing.", icon: "shield" },
          { label: "5. It saves who they are", detail: "When the conversation turns into an enquiry, a booking or an order, the visitor’s name, contact and need are saved to the built-in CRM contacts.", icon: "book" },
          { label: "6. It routes the rest to your team", detail: "Smart AI routing sends each conversation where it belongs, and instant human handoff passes it to your shared inbox with everything already said attached.", icon: "lifebuoy" },
        ]}
      />

      <FeatureGrid
        id="setup"
        eyebrow="Setup"
        title="On your website in an afternoon"
        lede="No developer and no code. The chatbot is useful from the first answer you write, and gets better as you add more."
        surface="light"
        columns={4}
        items={[
          { label: "1. Paste the script", detail: "One tag from the ConvoAI dashboard, on WordPress or any other site.", icon: "layout" },
          { label: "2. Write quick answers", detail: "Hours, prices, delivery, booking: the questions you answer every day.", icon: "chat" },
          { label: "3. Add your documents", detail: "On Pro, upload menus, price lists and policies to the knowledge base.", icon: "book" },
          { label: "4. Set the limits", detail: "Choose what it should never answer alone, and the message it gives first.", icon: "lifebuoy" },
        ]}
      />

      <FeatureGrid
        id="answers"
        eyebrow="What it answers"
        title="The questions it takes off your hands"
        lede="Most website questions are the same dozen, asked again every day. Those are the ones the chatbot answers on its own, as long as the answer is in the content you gave it."
        surface="subtle"
        columns={3}
        items={[
          { label: "Hours and location", detail: "When you are open, where you are and how to reach you: the questions visitors ask before anything else.", icon: "compass" },
          { label: "Prices and services", detail: "What you offer and what it costs, in the words you wrote, so the answer matches your price list.", icon: "chart" },
          { label: "Delivery and returns", detail: "Delivery areas, shipping times and your returns policy, answered the same way every time.", icon: "cart" },
          { label: "Availability and booking", detail: "Whether a slot is free and, on Pro, booking it in the conversation through the smart agenda.", icon: "book" },
          { label: "Policies and documents", detail: "On Pro, answers from the menus, price lists and policies you upload to the knowledge base.", icon: "shield" },
          { label: "Products", detail: "On Pro, showing products from your catalog and guiding the visitor through a conversation funnel.", icon: "sparkles" },
        ]}
      />

      <ShowcaseSplit
        id="handoff"
        eyebrow="What it hands off"
        title="What it passes to a person"
        body="A chatbot that tries to answer everything is worse than none. You decide what ConvoAI should never handle alone: refunds, complaints, anything unusual. When a conversation reaches one of those, or a question your content does not answer, the chatbot tells the visitor, gives the message you wrote, and passes the conversation to your team in the shared inbox with the history attached. Your team answers the actual question instead of asking it again."
        points={[
          { label: "Your limits", detail: "You choose the topics it never answers alone.", icon: "lifebuoy" },
          { label: "Your fallback message", detail: "What the visitor reads before a person takes over.", icon: "chat" },
          { label: "One shared inbox", detail: "Chat, WhatsApp and email conversations in one place for your team.", icon: "mail" },
        ]}
        visual={<ChatMock />}
        side="left"
        surface="light"
      />

      <FeatureGrid
        id="features"
        eyebrow="What it does"
        title="More than a chat window"
        lede="Every feature below is listed on the live ConvoAI plans. The plan column says where each one starts."
        surface="subtle"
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

      <FeatureGrid
        id="use-cases"
        eyebrow="Use cases"
        title="What a website chatbot does for different businesses"
        lede="The questions change from one trade to the next. The job does not: answer the routine in the chat, capture the enquiry, and pass the rest to you."
        surface="light"
        columns={3}
        items={[
          { label: "Restaurants and cafés", detail: "Visitors checking the menu, opening hours, dietary options or delivery areas get an answer on the spot, and on Pro can book a table in the chat.", icon: "cart" },
          { label: "Online shops", detail: "Delivery times, returns and stock questions answered before the visitor leaves the product page; on Pro, products shown from your catalog in the chat.", icon: "cart" },
          { label: "Clinics and practices", detail: "Opening times, directions and what to bring answered in the chat, appointment requests captured, and anything clinical passed to your front desk.", icon: "shield" },
          { label: "Trades and home services", detail: "The enquiry that arrives in the evening, captured with what needs doing and where, so you can quote in the morning instead of losing it.", icon: "wrench" },
          { label: "Salons and studios", detail: "Prices, services and availability answered without anyone picking up the phone, then a booking through Pro’s smart agenda.", icon: "sparkles" },
          { label: "Agencies and consultants", detail: "Enquiries qualified in the chat (what they need, timing, budget) and ranked with lead scoring and tags in the Pro CRM pipeline.", icon: "compass" },
        ]}
      />

      <FeatureGrid
        id="compare"
        eyebrow="Compared"
        title="How an AI chatbot differs from a live chat widget, a contact form or an FAQ page"
        lede="Each of these has a place, and ConvoAI works alongside your team rather than instead of it. The difference is what happens when a visitor asks a question and nobody is free."
        surface="subtle"
        columns={2}
        items={[
          { label: "A live chat widget", detail: "Live chat is answered by people, so it is only as fast as whoever is online. ConvoAI answers immediately from your content, and when a person is needed it hands the conversation to your team in the same shared inbox.", icon: "chat" },
          { label: "A contact form", detail: "A form takes the message and the visitor waits for a reply. The chatbot answers the question now and still saves the name, contact and need to your CRM contacts for follow-up.", icon: "mail" },
          { label: "An FAQ page", detail: "An FAQ page asks the visitor to find the answer and read it in your words and your language. The chatbot answers the question as they asked it, in the language they wrote it in.", icon: "book" },
          { label: "A menu of buttons", detail: "A scripted bot only follows the paths someone drew in advance. ConvoAI reads the visitor’s own words, answers from what you wrote, and says so when the answer is not there.", icon: "compass" },
        ]}
      />

      <ShowcaseSplit
        id="after-the-chat"
        eyebrow="After the chat"
        title="What happens after the conversation ends"
        body="A captured lead is only useful if it reaches the right place. On Pro, ConvoAI’s automation workflows, REST API and webhooks for Zapier, Make and n8n send a new contact or booking to the tools you already use. When the job is bigger than a webhook, such as a CRM that has to stay in step or a workflow across several systems, Serverlys builds and runs the automation for you, and takes on custom development for integrations that do not exist yet."
        points={[
          { label: "CRM pipeline", detail: "Lead scoring and tags on Pro.", icon: "chart" },
          { label: "Webhooks and API", detail: "Zapier, Make and n8n on Pro.", icon: "bolt" },
          { label: "Analytics and reports", detail: "What visitors ask and how conversations end, on Pro.", icon: "book" },
        ]}
        cta={{ label: "See automations", href: "/automations" }}
        visual={<AutomationMock />}
        side="right"
        surface="dark"
      />

      <FeatureGrid
        id="data"
        eyebrow="Your data"
        title="What happens to your visitors’ conversations"
        lede="The chatbot handles what your customers tell you, so where that goes matters. This is what the ConvoAI terms and plans say."
        surface="subtle"
        columns={3}
        items={[
          { label: "Yours to own", detail: "You own the conversations and the content you give the agent. Serverlys holds them to run the service for you.", icon: "book" },
          { label: "Not used to train shared models", detail: "Your conversations and content are not used to train shared or general-purpose models, ours or a vendor’s.", icon: "shield" },
          { label: "Kept to your account", detail: "Your knowledge base and conversation data are kept separate and used only to power your own agent.", icon: "lifebuoy" },
          { label: "Encrypted", detail: "Customer data is encrypted in transit and at rest, and it is not sold or shared.", icon: "shield" },
          { label: "Export and delete", detail: "Export your data in standard formats, and delete a contact’s data on request.", icon: "mail" },
          { label: "DPA on Enterprise", detail: "A Data Processing Agreement, SLA guarantee and audit logs come with ConvoAI Enterprise.", icon: "server" },
        ]}
      />

      <FeatureGrid
        id="which-plan"
        eyebrow="Choosing a plan"
        title="Essentials, Pro or Enterprise?"
        lede="Start with the plan that matches how busy your chat is today and which channels your customers use."
        surface="light"
        columns={4}
        items={[
          { label: "Essentials", detail: `${formatAgentPrice(convoEssentials.monthly ?? 0)} with Serverlys hosting. One agent on your website, 65 AI replies every 2 weeks, for a site that gets a few questions a day.`, icon: "layout" },
          { label: "Pro", detail: `${PRO}/month. Unlimited AI replies, WhatsApp and email, your documents in the knowledge base, booking and the CRM pipeline, for a business that runs on conversations.`, icon: "bolt" },
          { label: "Enterprise", detail: "Custom pricing. Unlimited agents for several locations or brands, full white label, SSO and a dedicated account manager.", icon: "compass" },
          { label: "Not on Serverlys hosting?", detail: `ConvoAI works on any website. Without our hosting, start on Pro at ${PRO}/month.`, icon: "globe" },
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
        id="whatsapp"
        eyebrow="Selling on WhatsApp"
        title="Most of your sales happen on WhatsApp?"
        body="ConvoAI Pro puts the same agent on your WhatsApp Business number. If WhatsApp is where your customers buy, our WhatsApp automation service sets it up and trains it for you on Meta’s official API."
        cta={{ label: "See WhatsApp automation", href: "/whatsapp-automation" }}
        surface="light"
      />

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
