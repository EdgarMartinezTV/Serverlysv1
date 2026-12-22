import { ProductHero } from "@/components/sections/product-hero";
import { ShowcaseSplit } from "@/components/sections/showcase-split";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { TextButtonBand } from "@/components/sections/text-button-band";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { CallFlowConsole } from "@/components/product-ui/live/callflow-console";
import { billing } from "@/data/company";
import { pageMetadata, faqGraph, serviceGraph } from "@/lib/seo";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbTrail } from "@/data/routes";

/**
 * /ai-voice-agent — the one page for CallFlow, the AI voice agent / AI
 * receptionist (2026-12-22). Until now CallFlow only had a section on
 * /ai-agents and a menu link to callflow.serverlys.com.
 *
 * Facts rules: features only as data/ai-agent-plans.ts lists them (sourced
 * from the live callflow.serverlys.com page). CallFlow publishes NO price — it
 * is usage-based and quoted — so this page never shows a figure and the
 * Service schema carries no Offer. No testimonials, call volumes or results.
 */

const PATH = "/ai-voice-agent";
const DESCRIPTION =
  "CallFlow is an AI voice agent for your business phone: it answers calls, books appointments into your calendar, transfers to your team and sends an SMS follow-up. Usage-based pricing, quoted for your setup.";

export const metadata = pageMetadata({
  title: "AI Voice Agent & AI Receptionist for Business Calls — CallFlow | Serverlys",
  description: DESCRIPTION,
  path: PATH,
});

const FAQS = [
  {
    question: "What is an AI voice agent?",
    answer:
      "A voice agent answers your business phone the way a receptionist would. CallFlow picks up, understands what the caller needs, answers routine questions from your knowledge base, books appointments and transfers the call to a person when it needs one.",
  },
  {
    question: "Can I keep my current business number?",
    answer:
      "Yes. You forward your existing number to CallFlow, so customers keep calling the number they already have. If you prefer, you can take a new number instead.",
  },
  {
    question: "How does CallFlow book appointments?",
    answer:
      "It checks your calendar while the caller is on the line and books the slot in real time. It syncs with Google Calendar, Outlook and Cal.com.",
  },
  {
    question: "What happens when a caller needs a person?",
    answer:
      "CallFlow makes a warm transfer: it passes the caller to someone on your team along with what the call is about, so they do not have to explain it again.",
  },
  {
    question: "What do I get after each call?",
    answer:
      "A recording, a searchable transcript and a post-call analysis, plus an SMS follow-up sent to the caller. Nothing said on the call is lost.",
  },
  {
    question: "Does it speak Spanish and other languages?",
    answer: "Yes. CallFlow supports multiple languages and detects the caller’s language automatically.",
  },
  {
    question: "How much does CallFlow cost?",
    answer:
      "Pricing is usage-based and quoted for your setup, because it depends on how many calls you get and what the agent needs to do. Tell us about your business and we send you a quote.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Setup is three steps: your business details, then the voice, call routing and calendar, then forwarding your number. Tell us about your business and we help you get it set up.",
  },
].map((f) => ({ ...f, scopes: [PATH] }));

export default function AiVoiceAgentPage() {
  return (
    <>
      <JsonLd
        data={serviceGraph({ name: "CallFlow AI voice agent for business phone calls", serviceType: "AI voice agent", description: DESCRIPTION, path: PATH })}
      />
      <JsonLd data={faqGraph(FAQS, PATH)} />

      <ProductHero
        eyebrow="CallFlow · AI voice agent"
        title="An AI receptionist that answers every call"
        lede="A missed call is usually a customer who called someone else. CallFlow answers your business line, handles the routine questions, books appointments into your calendar and transfers to your team when a person is needed."
        breadcrumb={[{ name: "Home", href: "/" }, { name: "AI agents", href: "/ai-agents" }, { name: "AI voice agent" }]}
        specs={[
          { label: "Number", value: "Keep yours" },
          { label: "Booking", value: "Live calendar" },
          { label: "Transfer", value: "Warm, to a person" },
          { label: "Pricing", value: "Quoted" },
        ]}
        primary={{ label: "Get a quote", href: billing.sales }}
        secondary={{ label: "See CallFlow", href: "https://callflow.serverlys.com/" }}
        visual={
          <div className="flex justify-center">
            <CallFlowConsole />
          </div>
        }
      />

      <FeatureGrid
        id="on-the-call"
        eyebrow="On the call"
        title="What happens when a customer calls"
        lede="The same four steps a good receptionist follows, on every call, including the ones at 7 a.m. and on Sundays."
        surface="light"
        columns={4}
        items={[
          { label: "1. Answers", detail: "Picks up on your number, introduces itself as your assistant, in the caller’s language.", icon: "phone" },
          { label: "2. Understands", detail: "Works out what the caller needs and answers routine questions from your knowledge base.", icon: "compass" },
          { label: "3. Acts", detail: "Books the appointment into your calendar while the caller is still on the line.", icon: "book" },
          { label: "4. Hands over", detail: "Transfers to your team with the context, or takes a message for a callback.", icon: "lifebuoy" },
        ]}
      />

      <ShowcaseSplit
        id="booking"
        eyebrow="Booking"
        title="Appointments booked while they are on the phone"
        body="CallFlow checks your real availability and books the slot during the call, so the customer hangs up with a time instead of a promise to call back. It syncs in real time with the calendar you already use."
        points={[
          { label: "Calendar sync", detail: "Google Calendar, Outlook and Cal.com.", icon: "book" },
          { label: "Confirmed by text", detail: "An SMS follow-up goes out after the call.", icon: "chat" },
          { label: "Live availability", detail: "It books from your real calendar, in real time.", icon: "shield" },
        ]}
        visual={
          <div className="flex justify-center">
            <CallFlowConsole />
          </div>
        }
        side="left"
        surface="subtle"
      />

      <FeatureGrid
        id="after"
        eyebrow="After the call"
        title="Every call, on the record"
        lede="You do not have to be on the phone to know what was said."
        surface="light"
        columns={3}
        items={[
          { label: "Recording", detail: "Listen back to any call.", icon: "phone" },
          { label: "Searchable transcript", detail: "Find a call by what was said in it.", icon: "book" },
          { label: "Post-call analysis", detail: "What the caller wanted and how the call ended, summarised for you.", icon: "chart" },
        ]}
      />

      <FeatureGrid
        id="use-cases"
        eyebrow="Who it is for"
        title="Businesses where the phone pays the bills"
        lede="If you lose work every time a call goes to voicemail, a voice agent pays attention when you cannot."
        surface="subtle"
        columns={3}
        items={[
          { label: "Clinics and practices", detail: "New appointments booked into the calendar, directions and hours, and a warm transfer to the front desk for anything clinical.", icon: "shield" },
          { label: "Trades and home services", detail: "The call that comes in while you are on a roof or under a sink: what needs doing, where, and a booked visit.", icon: "wrench" },
          { label: "Restaurants", detail: "Hours, the menu and reservations answered while the kitchen is busy.", icon: "cart" },
          { label: "Salons and studios", detail: "Bookings and prices handled without stopping the appointment in the chair.", icon: "sparkles" },
          { label: "Law and professional offices", detail: "New enquiries captured with the details your team needs before calling back.", icon: "compass" },
          { label: "After hours, any business", detail: "Calls answered at night and on weekends, with a message and callback number for the morning.", icon: "lifebuoy" },
        ]}
      />

      <TextButtonBand
        id="quote"
        eyebrow="Pricing"
        title="Get a CallFlow quote"
        body="Tell us your business, how many calls you get and what the agent should do. We reply with a quote and help you set it up."
        cta={{ label: "Get a quote", href: billing.sales }}
        surface="subtle"
      />

      <TextButtonBand
        id="chat"
        eyebrow="Website chat too"
        title="Answer your website visitors as well"
        body="CallFlow answers the phone. ConvoAI is the AI chatbot for your website, WhatsApp and email, and it comes with Serverlys hosting."
        cta={{ label: "See the AI chatbot", href: "/ai-chatbot" }}
        surface="light"
      />

      <FaqSection items={FAQS} surface="subtle" title="AI voice agent FAQs" />
      <FinalCta />
      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
    </>
  );
}
