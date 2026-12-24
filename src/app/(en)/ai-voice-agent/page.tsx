import { ProductHero } from "@/components/sections/product-hero";
import { ShowcaseSplit } from "@/components/sections/showcase-split";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { TextButtonBand } from "@/components/sections/text-button-band";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/ui/json-ld";
import { CallFlowConsole } from "@/components/product-ui/live/callflow-console";
import { CallMock } from "@/components/product-ui/mocks";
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
  title: "AI Voice Agent & AI Receptionist — CallFlow | Serverlys",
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
  {
    question: "Will callers know they are talking to an AI?",
    answer:
      "Yes. CallFlow introduces itself as your assistant. Pretending to be a person damages trust the first time a caller notices, and in several places it is not permitted.",
  },
  {
    question: "What happens to calls outside opening hours?",
    answer:
      "They are answered. The caller gets the information they asked for, can book an appointment into your calendar, and anything that needs a person is captured as a message with a callback number for the morning.",
  },
  {
    question: "Where does CallFlow get its answers?",
    answer:
      "From a knowledge base built from your documents: your services, prices, hours, policies and the questions you hear every day. It answers routine questions from that material and transfers the call when a question needs a person.",
  },
  {
    question: "What does a caller hear when CallFlow answers?",
    answer:
      "CallFlow picks up on your number and introduces itself as your assistant, in the caller’s language, in the voice you chose during setup. If you have turned recording on, the announcement you configured tells the caller before anything is captured. Then it asks what they need.",
  },
  {
    question: "Can CallFlow handle emergency calls?",
    answer:
      "No. CallFlow is not an emergency line and cannot summon help. If your callers may be in distress, your announcement and call routing must send them to an emergency number or a person, immediately. It should also never be set up to give medical, legal or financial advice.",
  },
  {
    question: "Is it legal to record the calls?",
    answer:
      "Recording a call is regulated by state law. Some states allow it with one party’s consent; others, Florida among them, require the consent of everyone on the call, and transcripts count as recordings. You decide whether calls are recorded, and CallFlow provides a configurable announcement to tell callers at the start. This is not legal advice: if you are unsure, take advice before you turn recording on.",
  },
  {
    question: "Who owns the recordings and transcripts?",
    answer:
      "You do. You own the conversations, transcripts, recordings and the content you use to configure the agent. Serverlys holds them to run the service for you, does not use them to train shared or general-purpose models, and you can export them or ask for them to be deleted.",
  },
  {
    question: "Can CallFlow make outbound sales calls?",
    answer:
      "CallFlow is built to answer your inbound calls. Unsolicited outbound calling is not permitted under the Serverlys AI services terms: a voice agent that dials strangers is a robocall, however it is described.",
  },
  {
    question: "How is CallFlow different from ConvoAI?",
    answer:
      "CallFlow answers your business phone line. ConvoAI is the AI chatbot for your website, WhatsApp and email, and ConvoAI Essentials comes with every Serverlys hosting plan. They are separate products, and you can use either one or both.",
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

      <FeatureGrid
        id="handles"
        eyebrow="What it handles"
        title="What the AI receptionist handles on its own"
        lede="Most calls to a small business are routine: the same questions, a booking, a message for someone who is busy. Those are the calls CallFlow takes off your hands."
        surface="subtle"
        columns={3}
        items={[
          { label: "Hours and directions", detail: "When you are open and how to find you, answered without anyone stopping what they are doing.", icon: "compass" },
          { label: "Services and prices", detail: "What you offer and what it costs, from the knowledge base built from your documents.", icon: "chart" },
          { label: "New appointments", detail: "A real slot booked into Google Calendar, Outlook or Cal.com while the caller is on the line.", icon: "book" },
          { label: "New enquiries", detail: "Who called, what they need and how to reach them, captured so your team can call back prepared.", icon: "chat" },
          { label: "Calls in several languages", detail: "Multi-language support with automatic detection, so the caller is answered in the language they speak.", icon: "globe" },
          { label: "Follow-up by text", detail: "An SMS follow-up goes to the caller after the call, so the details are in writing.", icon: "mail" },
        ]}
      />

      <ShowcaseSplit
        id="handover"
        eyebrow="What it hands over"
        title="When the call goes to a person"
        body="A voice agent should know where its job ends. When a caller needs a person, such as a complaint, a decision only you can make, or a question the knowledge base does not answer, CallFlow makes a warm transfer to someone on your team and passes along what the call is about, so the caller does not repeat themselves. When nobody can take the call, it takes a message with a callback number. And it is never an emergency line: your routing must send a caller in distress to an emergency number or a person straight away."
        points={[
          { label: "Warm transfer", detail: "To a person on your team, with the context.", icon: "lifebuoy" },
          { label: "Message and callback", detail: "When nobody is free, nothing is lost.", icon: "phone" },
          { label: "Your routing rules", detail: "You set who gets which calls during setup.", icon: "compass" },
        ]}
        visual={<CallMock />}
        side="right"
        surface="light"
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
        id="setup"
        eyebrow="Setup"
        title="How to set up CallFlow"
        lede="Three steps, and you keep your number. Tell us about your business and we help you through them."
        surface="subtle"
        columns={4}
        items={[
          { label: "1. Your business details", detail: "What you do, your hours, your services and prices, and the documents the knowledge base is built from.", icon: "book" },
          { label: "2. Voice, routing and calendar", detail: "Choose how the agent sounds, who gets which calls, and connect Google Calendar, Outlook or Cal.com.", icon: "compass" },
          { label: "3. Forward your number", detail: "Forward your existing business line to CallFlow, or take a new number if you prefer.", icon: "phone" },
          { label: "Before you start", detail: "Have ready your price list and policies, the calendar you book from, and the names of the people calls should go to.", icon: "lifebuoy" },
        ]}
      />

      <FeatureGrid
        id="compare"
        eyebrow="Compared"
        title="How a voice agent differs from voicemail, a phone menu or an answering service"
        lede="Each has its place. The question is what the caller gets in the first minute, and what you have afterwards."
        surface="light"
        columns={2}
        items={[
          { label: "Voicemail", detail: "Voicemail records a message and the caller waits for you to call back. CallFlow answers the question, books the appointment during the call, and still captures a message when a person is needed.", icon: "phone" },
          { label: "A phone menu", detail: "A press-1-for menu sends callers down paths drawn in advance. CallFlow understands what the caller says in their own words and acts on it.", icon: "compass" },
          { label: "An answering service or call center", detail: "People taking calls for you is the right choice for some businesses. CallFlow handles the routine calls itself, books into your own calendar, and transfers the rest to your team with the context.", icon: "lifebuoy" },
          { label: "Taking every call yourself", detail: "You stay the person customers reach for anything that matters. CallFlow takes the routine calls, so you can finish the job in front of you.", icon: "wrench" },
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
          { label: "Auto repair and car services", detail: "Opening hours, the services you offer and a booked drop-off time, handled while your hands are under a car.", icon: "wrench" },
          { label: "Property and rental offices", detail: "Viewing requests and general questions answered, with the caller’s details passed to the right person on your team.", icon: "compass" },
          { label: "Pet care and grooming", detail: "Prices, services and the next free slot booked into your calendar without stopping the appointment you are in.", icon: "sparkles" },
        ]}
      />

      <ShowcaseSplit
        id="recording"
        eyebrow="Recording and data"
        title="Call recording, consent and your data"
        body="Recording a phone call is regulated by state law, and the states do not agree: some allow it with one party’s consent, others, Florida among them, require everyone on the call to consent, and transcripts count as recordings. With CallFlow you decide whether calls are recorded, and a configurable announcement tells callers at the start, before anything is captured. You own the recordings, transcripts and the content you configure the agent with; Serverlys holds them to run the service, does not use them to train shared or general-purpose models, and you can export them or ask for them to be deleted."
        points={[
          { label: "Your decision", detail: "You choose whether calls are recorded.", icon: "shield" },
          { label: "Announcement at the start", detail: "Callers are told before anything is captured.", icon: "phone" },
          { label: "Yours to own", detail: "Recordings and transcripts stay yours.", icon: "book" },
        ]}
        cta={{ label: "Read the AI services terms", href: "/ai-services-terms" }}
        visual={<CallMock />}
        side="left"
        surface="light"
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
