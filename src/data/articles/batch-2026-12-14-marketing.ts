/**
 * One article published 2026-12-14 (Marketing).
 *
 *   · email-marketing-for-small-business
 *                         "email marketing for small business", "how to start
 *                         email marketing", "email marketing for beginners",
 *                         "welcome email sequence", "CAN-SPAM requirements"
 *                         (all estimated, not verified volumes). The question
 *                         is the first H2 and is answered in its first two
 *                         sentences. Covers building a list with consent,
 *                         choosing a tool on neutral criteria (no tool named,
 *                         so no third-party prices to go stale), what to send
 *                         and how often, a three-email welcome sequence, the
 *                         law (CAN-SPAM, EU consent), deliverability and the
 *                         metrics that matter.
 *
 * Linked, not repeated:
 *   - email-security-spf-dkim-dmarc (how SPF/DKIM/DMARC work and the records)
 *   - why-are-my-emails-going-to-spam (spam troubleshooting)
 *   - setup-business-email (a mailbox at your own domain)
 *   - get-your-first-100-customers (where the first subscribers come from)
 *   - abandoned-cart-recovery (cart emails for stores)
 *
 * External facts, checked 2026-12-14:
 *   - FTC CAN-SPAM compliance guide: valid physical postal address (street,
 *     USPS-registered PO box or registered private mailbox); honor opt-outs
 *     within 10 business days; opt-out must work for at least 30 days after
 *     sending; no B2B exception; up to $53,088 per violating email.
 *   - Google email sender guidelines (support.google.com/a/answer/81126 and
 *     FAQ 14229414): all senders SPF or DKIM, spam rate below 0.3%; bulk
 *     senders (close to 5,000+ messages/day to personal Gmail accounts,
 *     status permanent) need SPF + DKIM + DMARC, alignment and one-click
 *     unsubscribe (RFC 8058); Google recommends processing unsubscribes
 *     within 48 hours.
 *   - Yahoo sender best practices: one-click unsubscribe, honor unsubscribes
 *     within 2 days, spam rate below 0.3%.
 *   - Apple Mail Privacy Protection downloads remote content privately in the
 *     background and hides the IP address (Apple Mail user guide / Apple
 *     legal privacy page), which inflates open rates.
 *   - EU: electronic direct marketing falls under ePrivacy rules with the GDPR
 *     definition of consent; a narrow existing-customer "soft opt-in" exists
 *     (Irish Data Protection Commission FAQ).
 *
 * Serverlys facts: none quoted beyond links. /business-email is a mailbox
 * product (webmail, IMAP, SMTP), so the article says to use it for replies
 * and one-to-one mail, not bulk sends. /marketing shows the SEO-powered
 * marketing plans, which include no email marketing, so no plan claims or
 * screenshot are used here.
 */
import type { Article } from "./types";

export const batch20261214Marketing: readonly Article[] = [
  {
    slug: "email-marketing-for-small-business",
    title: "Email marketing for small business: a beginner's guide",
    seoTitle: "Email Marketing for Small Business: Beginner's Guide",
    description:
      "How to start email marketing for a small business: build a list with consent, pick a tool, write a welcome sequence, follow CAN-SPAM and reach the inbox.",
    category: "Marketing",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "Social media platforms decide who sees your posts, and ad prices go up when competitors bid. Your email list is different: the people on it asked to hear from you, and you can reach every one of them whenever you have something worth saying. That's why email is still one of the most useful channels a small business can own.",
      },
      {
        type: "p",
        text: "This guide is for owners starting from zero. It covers how to collect subscribers properly, what to look for in an email tool, what to send and how often, a simple welcome sequence you can copy, the rules you must follow and how to make sure your emails land in the inbox, not the spam folder.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Collect addresses only from people who clearly agreed to get your emails, and send through a dedicated email marketing service, not your normal mailbox. Start with a three-email welcome sequence and one useful email a month or every two weeks. Every marketing email needs your physical postal address and a working unsubscribe link, and opt-outs must be honored within 10 business days under U.S. law (Gmail and Yahoo expect much faster). Authenticate your domain with SPF, DKIM and DMARC, and judge results by clicks, replies and sales, not open rates.",
      },
      { type: "h2", id: "how-to-start", text: "How do you start email marketing for a small business?" },
      {
        type: "p",
        text: "You start by adding a signup form to your website and giving people a clear reason to join, then you send a short welcome sequence and a regular email that helps your customers. Everything else, from tools to design, is secondary to those two things: a list of people who want your emails and messages worth opening.",
      },
      {
        type: "p",
        text: "In practice, the first week looks like this:",
      },
      {
        type: "ol",
        items: [
          "**Pick an email marketing service** using the criteria below and connect your own domain.",
          "**Add a signup form** to your website, with one sentence saying what people will get and how often.",
          "**Write three welcome emails** that send automatically when someone joins.",
          "**Set up SPF, DKIM and DMARC** for the domain you send from.",
          "**Plan your first regular email** and put the next three dates in your calendar.",
        ],
      },
      { type: "h2", id: "build-your-list", text: "Build your list with consent" },
      {
        type: "p",
        text: "A small list of people who asked to hear from you beats a big list of people who didn't. Bought or scraped lists produce spam complaints, which damage your ability to reach anyone, and in many countries they're illegal to email at all. Grow the list from real interactions instead.",
      },
      { type: "h3", text: "Signup forms" },
      {
        type: "ul",
        items: [
          "**Footer form on every page:** the baseline. Name optional, email required.",
          "**Inline form inside your most-read pages and blog posts:** people who just read something useful are the most likely to subscribe.",
          "**At checkout or booking:** an unticked box saying \"Send me tips and offers by email.\" Never pre-tick it.",
          "**In person:** a QR code at the counter or on invoices that opens the signup page.",
        ],
      },
      {
        type: "p",
        text: "Say what people are signing up for, right next to the button: \"One email a month with seasonal tips and first access to openings.\" Clear expectations keep complaints down later. Use **double opt-in** (a confirmation email with a link) if you can: it keeps typos and fake addresses off your list and gives you a record of consent.",
      },
      { type: "h3", text: "Lead magnets" },
      {
        type: "p",
        text: "A lead magnet is something useful you give in exchange for an email address. It works best when it solves a small, specific problem your customers already have: a one-page checklist (\"What to do before the cleaners arrive\"), a price guide, a short how-to video, a first-order discount or a seasonal reminder service. Keep it honest: if the offer is a checklist, the follow-up emails shouldn't be pure sales pitches.",
      },
      {
        type: "p",
        text: "If you don't have customers or traffic yet, the list grows slowly at first. Our guide to [getting your first 100 customers](/blog/get-your-first-100-customers) covers where those first people come from; ask each of them to join your list. Your social profiles are another source: put the signup link in your bio and mention it in posts now and then. If keeping those profiles active is the job you never get to, our [social media management](/social-media) plans handle the posting.",
      },
      { type: "h2", id: "choose-a-tool", text: "Choosing an email marketing tool" },
      {
        type: "p",
        text: "Don't send marketing email in bulk from the mailbox you use for everyday mail, whether that's a cPanel mailbox on your hosting or a business email plan. Those mailboxes are built for one-to-one conversation. They have hourly sending limits, they don't add unsubscribe headers or handle opt-outs, they can't tell you who clicked, and a spike of complaints from one newsletter can get your server or domain flagged, which then hurts your invoices and replies too. A dedicated email marketing service handles lists, unsubscribes, bounces and sending reputation for you.",
      },
      {
        type: "p",
        text: "Keep your [business email](/business-email) for replies: set it as the reply-to address so customers who answer your newsletter reach a real person. If you don't have an address at your own domain yet, [set one up first](/blog/setup-business-email).",
      },
      {
        type: "p",
        text: "There are many good services, and prices change often, so compare them on what matters to you rather than on a list of names:",
      },
      {
        type: "table",
        head: ["Criterion", "What to check"],
        rows: [
          ["Price as the list grows", "Most tools charge by number of contacts. Check the price at your size today and at three times that size."],
          ["Free plan limits", "Contact and send caps, and whether the tool's branding is added to your emails."],
          ["Sending from your domain", "You should be able to authenticate your own domain (DKIM, and ideally a custom return-path) rather than send as the tool's domain."],
          ["One-click unsubscribe", "It should add the List-Unsubscribe headers Gmail and Yahoo require, plus a visible unsubscribe link."],
          ["Automations", "At minimum a welcome sequence triggered by signup. Stores will want abandoned-cart and post-purchase emails too."],
          ["Forms and integrations", "Embeddable forms for your website, and a connection to your store, booking tool or CRM."],
          ["Reporting", "Clicks, unsubscribes, complaints and bounces per email, not just opens."],
          ["Data export", "You must be able to export your list and consent records if you leave."],
        ],
      },
      {
        type: "p",
        text: "For an online store, pick a tool that connects to your store platform so cart and purchase emails work. Our [abandoned cart recovery guide](/blog/abandoned-cart-recovery) explains that sequence in detail.",
      },
      { type: "h2", id: "what-to-send", text: "What to send and how often" },
      {
        type: "p",
        text: "Send what your customers would find useful even if they never bought again. A good rule of thumb is that most emails should help, and some should sell. Ideas that suit small businesses:",
      },
      {
        type: "ul",
        items: [
          "**Seasonal tips** tied to your trade: lawn care before spring, gutter checks before storms, skin care for winter.",
          "**Answers to questions customers ask you** on the phone or in reviews.",
          "**What's new:** a service, a product, opening hours, a new area you cover.",
          "**Offers with a real reason:** a slow-season discount, first access to booking slots.",
          "**Behind the scenes:** how you do the work, the people doing it, before-and-after photos.",
        ],
      },
      {
        type: "p",
        text: "Frequency matters less than consistency. Once a month is a sensible start for most service businesses; every two weeks or weekly suits stores with frequent new products. Whatever you choose, tell people at signup and stick to it. Long silences followed by a sudden burst of emails cause unsubscribes and spam complaints.",
      },
      { type: "h2", id: "welcome-sequence", text: "A simple welcome sequence (first 3 emails)" },
      {
        type: "p",
        text: "New subscribers are paying the most attention they ever will, so automate your first emails. Here's a three-email sequence you can adapt:",
      },
      {
        type: "table",
        head: ["Email", "When", "What it does"],
        rows: [
          ["1. Welcome + delivery", "Immediately", "Delivers the lead magnet or discount, says who you are in two sentences and repeats how often you'll email. Ask them to reply with one question; replies help inbox placement."],
          ["2. Your most useful help", "2 to 3 days later", "Your best tip, guide or answer to the most common customer question. No sales pitch, just one link to read more on your website."],
          ["3. The offer", "4 to 7 days later", "One clear next step: book, get a quote, shop the starter range. Include a reason to act now if you have a real one, and what happens after they click."],
        ],
      },
      {
        type: "p",
        text: "Keep each email short, with one main link. Write it like a note from a person, with your name in the sign-off, and send from an address at your own domain that someone actually reads.",
      },
      { type: "h2", id: "the-law", text: "The law: CAN-SPAM and consent rules" },
      {
        type: "p",
        text: "In the U.S., commercial email is covered by the CAN-SPAM Act. The FTC's [CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) sets out the requirements; the main ones for a small business are:",
      },
      {
        type: "ul",
        items: [
          "**No misleading header information or subject lines.** The From name, address and subject must be accurate.",
          "**Identify the message as an ad** where it is one.",
          "**Include a valid physical postal address:** a street address, a post office box registered with the USPS, or a private mailbox registered with a commercial mail receiving agency. If you work from home, a registered box keeps your home address private.",
          "**Give a clear way to opt out**, and keep it working for at least 30 days after you send.",
          "**Honor opt-outs within 10 business days**, and don't sell or pass on the addresses of people who opted out.",
          "**You're responsible for what others send for you.** Hiring an agency or a tool doesn't move the legal responsibility.",
        ],
      },
      {
        type: "p",
        text: "The FTC notes there's no exception for business-to-business email, and each violating email can bring a penalty of up to $53,088. Purely transactional messages, such as receipts and appointment confirmations, are exempt from most of the rules, but if they carry substantial promotional content they're treated as marketing.",
      },
      {
        type: "p",
        text: "If you have subscribers in the European Union (or the UK), the rules are stricter. Marketing email to individuals generally needs prior consent that is freely given, specific, informed and unambiguous, which rules out pre-ticked boxes, and people must be able to withdraw it easily. There's a narrow exception for marketing similar products to existing customers who were given a chance to opt out. The Irish Data Protection Commission's [FAQ on consent for electronic direct marketing](https://dataprotection.ie/en/dpc-guidance/faq-consent-electronic-direct-marketing) is a clear summary. If the EU is a real market for you, get advice for your situation; this guide isn't legal advice.",
      },
      { type: "h2", id: "deliverability", text: "Deliverability: getting into the inbox" },
      {
        type: "p",
        text: "Since February 2024, Gmail and Yahoo have enforced requirements for anyone sending to their users. Google's [email sender guidelines](https://support.google.com/a/answer/81126) say every sender needs SPF or DKIM and a spam rate below 0.3%. Bulk senders, meaning close to 5,000 or more messages a day to personal Gmail accounts, also need SPF, DKIM and DMARC, a From domain aligned with SPF or DKIM, and **one-click unsubscribe** for marketing messages. Once you hit that volume, Google treats you as a bulk sender permanently. [Yahoo's sender requirements](https://senders.yahooinc.com/best-practices/) are similar and ask for unsubscribes to be honored within 2 days.",
      },
      {
        type: "p",
        text: "A small list won't hit 5,000 a day, but meet the bulk-sender rules anyway: they're what a reputable service sets up for you, and they protect you as you grow. In practice:",
      },
      {
        type: "ul",
        items: [
          "**Authenticate your domain.** Add your email tool to your SPF record, publish its DKIM key and set a DMARC record. Our [SPF, DKIM and DMARC guide](/blog/email-security-spf-dkim-dmarc) explains each record.",
          "**Process unsubscribes immediately.** Your tool should do it automatically; Google recommends within 48 hours.",
          "**Watch your complaint rate.** Google suggests aiming below 0.1%. Complaints usually mean people don't remember signing up or are getting more than they expected.",
          "**Remove addresses that bounce** and, every few months, stop mailing people who haven't clicked or opened in a long time.",
          "**Write like a person.** Plain subject lines that match the content, a real reply-to address and a sensible ratio of text to images.",
        ],
      },
      {
        type: "p",
        text: "If emails still land in spam, our guide to [why emails go to spam](/blog/why-are-my-emails-going-to-spam) walks through the causes and fixes one by one.",
      },
      { type: "h2", id: "metrics", text: "Metrics that matter" },
      {
        type: "p",
        text: "Open rate used to be the headline number, but it's no longer reliable. Apple's [Mail Privacy Protection](https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/) downloads remote content, including tracking pixels, privately in the background, so emails received in Apple Mail with the feature on can register as opened even when nobody read them. Treat opens as a rough trend, not a fact.",
      },
      {
        type: "table",
        head: ["Metric", "What it tells you"],
        rows: [
          ["Click rate", "How many people found the email worth acting on. The most reliable engagement signal."],
          ["Replies", "Real conversation. Also a positive signal to mailbox providers."],
          ["Conversions", "Bookings, quotes or orders that came from the email. Tag links with UTM parameters so your analytics can attribute them."],
          ["Unsubscribe rate", "A rise after one email tells you that topic or frequency missed."],
          ["Spam complaint rate", "The number that most affects whether you reach the inbox. Keep it well under 0.1%."],
          ["Bounce rate", "High bounces mean bad addresses got onto the list; check your forms and use double opt-in."],
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Buying or importing a list** of people who never signed up for your emails.",
          "**Sending newsletters from your everyday mailbox** with everyone in To or CC, exposing every address and risking your domain.",
          "**No postal address or a broken unsubscribe link.** Both are CAN-SPAM requirements.",
          "**Only selling.** If every email is a discount, people learn to ignore them, or wait for the discount.",
          "**Disappearing for months**, then emailing everyone at once. Old lists generate bounces and complaints.",
          "**Judging success by opens.** Measure clicks, replies and sales.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How big does my list need to be before I start sending?" },
      {
        type: "p",
        text: "There's no minimum. Start emailing as soon as you have subscribers, even a few dozen, so they remember who you are and the habit is in place. A small list of interested customers can bring real bookings, and you'll learn what they respond to before the list grows.",
      },
      { type: "h3", text: "Can I email customers who bought from me but never subscribed?" },
      {
        type: "p",
        text: "Transactional emails about their order or appointment are fine. For marketing, U.S. law (CAN-SPAM) doesn't require prior consent but does require a postal address and a working opt-out, while EU rules generally require consent, with a narrow exception for existing customers. The safest approach everywhere is to ask: offer an unticked opt-in box at checkout or booking.",
      },
      { type: "h3", text: "Can I send marketing emails from my cPanel or business email account?" },
      {
        type: "p",
        text: "Not in bulk. Everyday mailboxes have sending limits, don't manage unsubscribes or one-click unsubscribe headers, and complaints from a mass send can damage the reputation of the server and domain your normal mail relies on. Use a dedicated email marketing service for newsletters and keep your mailbox for one-to-one conversation and replies.",
      },
      { type: "h3", text: "How often should a small business send marketing emails?" },
      {
        type: "p",
        text: "Once a month is a sensible starting point for most service businesses, and every one to two weeks suits stores with frequent new products. Consistency matters more than frequency: tell subscribers how often to expect you when they sign up, keep to it, and watch unsubscribes and complaints if you send more.",
      },
      { type: "h3", text: "Why are my open rates so high or so unpredictable?" },
      {
        type: "p",
        text: "Apple Mail Privacy Protection loads email content in the background, which can count an email as opened even if no one read it, and some security filters open links and images automatically. That inflates opens. Use click rate, replies and conversions as your main measures of success.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Email marketing works best when it sends people to a website that turns interest into bookings. Make sure every link lands on a clear page with a contact form or booking button, and that the domain you send from is authenticated. If you'd rather have help growing the traffic that feeds your list, our [marketing services](/marketing) cover SEO, content and local visibility for small businesses, and our [business email](/business-email) gives you a professional reply-to address at your own domain.",
      },
    ],
  },
];
