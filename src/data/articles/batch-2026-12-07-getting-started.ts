/**
 * One article published 2026-12-07 (Getting started).
 *
 *   · pages-every-small-business-website-needs
 *                         "what pages does a small business website need",
 *                         "essential website pages". The question is the
 *                         first H2 and is answered in its first two
 *                         sentences (reel method). why-your-business-needs-
 *                         a-website (the "why") and build-website-from-
 *                         scratch (the "how") are linked, not repeated: this
 *                         one is the page-by-page plan in between.
 *                         contact-form-guide, gdpr-website-compliance,
 *                         website-accessibility-checklist and local-seo-guide
 *                         are linked for the detail behind each page.
 *
 * No invented stats, no competitor, no price, no legal advice beyond
 * "consider a lawyer".
 */
import type { Article } from "./types";

export const batch20261207GettingStarted: readonly Article[] = [
  {
    slug: "pages-every-small-business-website-needs",
    title: "The pages every small business website needs (and what to put on each)",
    seoTitle: "Pages every small business website needs",
    description:
      "Most small business websites need a home page, service pages, about, contact, reviews, FAQ and a privacy policy. Here is what goes on each page, why it matters, and which extras are worth adding.",
    category: "Getting started",
    published: "2026-12-07",
    body: [
      {
        type: "p",
        text: "When you sit down to plan a website, the first question is usually not about colors or fonts. It is much simpler: which pages do I actually need? Too few and visitors cannot find the answer they came for. Too many and you spend months writing pages nobody reads, while the site never launches.",
      },
      {
        type: "p",
        text: "This guide lists the pages almost every small business website needs, what to put on each one and why it is there. Then it covers the nice-to-have pages worth adding once the basics are live, so you can launch with a small, complete site and grow it from there.",
      },
      {
        type: "h2",
        id: "what-pages-does-a-small-business-website-need",
        text: "What pages does a small business website need?",
      },
      {
        type: "p",
        text: "Most small business websites need seven core pages: a home page, a page for your services or products, an about page, a contact page, a reviews or testimonials page, an FAQ page and a privacy policy. If you sell online or take bookings and payments, add terms and conditions too.",
      },
      {
        type: "p",
        text: "That is enough to answer the questions every visitor has: what do you do, can I trust you, how much is it roughly, and how do I get in touch? Extra pages such as a blog, online booking, location pages or a careers page are worth adding later, when you have a reason for each one.",
      },
      {
        type: "callout",
        title: "The starter site map",
        text: "Home · Services (one page per main service) · About · Reviews · FAQ · Contact · Privacy policy · Terms (if you sell online). Put your phone number, email and a clear button such as \"Book now\" or \"Get a quote\" on every page, usually in the header and footer.",
      },
      { type: "h2", id: "essential-pages", text: "The essential pages, one by one" },
      { type: "h3", text: "1. Home page" },
      {
        type: "p",
        text: "Your home page is the front door. Many visitors land here first, and they decide in a few seconds whether they are in the right place. Its job is not to say everything; it is to say the right things quickly and point people to the next step.",
      },
      {
        type: "ul",
        items: [
          "**A plain headline** that says what you do and where, such as \"Family dentist in Coral Gables\" rather than a slogan.",
          "**One main button** for the action you want most: call, book, request a quote or shop.",
          "**A short list of your main services or products**, each linking to its own page.",
          "**Proof** you are real and good at what you do: a few reviews, real photos of your work or team, and any licenses or memberships.",
          "**Your contact details and hours**, or your service area if you go to customers.",
        ],
      },
      { type: "h3", text: "2. Services or products pages" },
      {
        type: "p",
        text: "This is where people decide whether to buy. If you offer several different services, give each one its own page instead of listing them all in one paragraph. A separate page lets you explain the service properly, answer its specific questions, and gives Google a clear page to show when someone searches for exactly that service. They're also the pages any good [SEO service](/seo) will work on first, so it pays to get them right from the start.",
      },
      {
        type: "p",
        text: "On each service page, say what is included, who it is for, how the process works, roughly what it costs or what affects the price, and how to get started. Add photos of real jobs where you can. End with the same clear button as your home page. If you sell products, the same idea applies: clear photos, a description, the price, delivery or pickup details and a way to buy or ask.",
      },
      { type: "h3", text: "3. About page" },
      {
        type: "p",
        text: "People buy from people. The about page is often one of the most visited pages on a small business site, because customers want to know who they are dealing with before they let someone into their home or hand over their business.",
      },
      {
        type: "p",
        text: "Tell your story briefly: who you are, why you started, how long you have been doing this and what you care about. Add real photos of the owner and team, and mention licenses, insurance, certifications or memberships that matter in your trade. Keep it about the customer too: what does your experience mean for them?",
      },
      { type: "h3", text: "4. Contact page" },
      {
        type: "p",
        text: "Make getting in touch as easy as possible. A contact page should give people several ways to reach you, so they can pick the one they prefer:",
      },
      {
        type: "ul",
        items: [
          "Phone number, as a tap-to-call link on phones.",
          "A business email address on your own domain, such as hello@yourbusiness.com.",
          "A short contact form: name, email or phone, and a message is usually enough. Our [contact form guide](/blog/contact-form-guide) shows how to add one to WordPress and keep spam out.",
          "Your address with a map if customers visit you, or your service area if you go to them.",
          "Opening hours, including holidays, and how quickly you usually reply.",
        ],
      },
      {
        type: "p",
        text: "After you publish it, send yourself a test message from the form. A form that quietly fails is one of the most common reasons small businesses miss leads.",
      },
      { type: "h3", text: "5. Reviews or testimonials page" },
      {
        type: "p",
        text: "New customers trust other customers more than they trust you. A page that collects genuine reviews, ideally with the customer's first name, the service and a photo of the job, does a lot of selling for you. You can also show your rating from your Google Business Profile and link to it so people can read more.",
      },
      {
        type: "p",
        text: "Only use real reviews, with the customer's permission, and never write your own. Fake reviews damage trust when they are spotted, and in many places they can break consumer protection rules. Our [local SEO guide](/blog/local-seo-guide) explains how to ask happy customers for reviews.",
      },
      { type: "h3", text: "6. FAQ page" },
      {
        type: "p",
        text: "Write down the questions you hear on the phone every week and answer them on one page: prices or price ranges, areas you serve, how long a job takes, what to bring, payment methods, cancellations and guarantees. Each answer saves you a call and helps a customer decide faster.",
      },
      {
        type: "p",
        text: "Keep each answer short and direct, starting with the answer itself. Clear question-and-answer text is also easy for search engines and AI assistants to read and quote, which helps people find you.",
      },
      { type: "h3", text: "7. Privacy policy" },
      {
        type: "p",
        text: "If your website collects any personal information, and a contact form, a newsletter sign-up or analytics all do, you need a privacy policy. It explains what you collect, why, who you share it with and how people can contact you about their data. Link to it in your footer and next to every form.",
      },
      {
        type: "p",
        text: "The rules depend on where you and your customers are. Our [GDPR website compliance guide](/blog/gdpr-website-compliance) covers what a privacy policy usually includes, and you can see how a real one is laid out on our own [privacy policy](/privacy-policy). Generators and templates are a starting point, not a finished document; if you handle sensitive information, consider asking a lawyer to review yours.",
      },
      { type: "h3", text: "8. Terms and conditions (if you sell online)" },
      {
        type: "p",
        text: "If customers can buy, book or pay on your website, add a terms page. It sets out how orders, payments, cancellations, refunds, delivery and deposits work. Clear terms prevent arguments, because both sides agreed to the same rules before the sale. Many shops also keep a separate refund or returns policy page and link to it from checkout. As with the privacy policy, consider a lawyer if your terms are complex.",
      },
      { type: "h2", id: "every-page", text: "What should appear on every page" },
      {
        type: "p",
        text: "Some things belong on every page, not just one, because visitors often arrive on an inner page from Google and never see your home page:",
      },
      {
        type: "ul",
        items: [
          "**A header** with your logo, simple menu and your main button.",
          "**Your phone number** where it is easy to find and tap.",
          "**A footer** with your address or service area, hours, email, social links, and links to the privacy policy and terms.",
          "**A secure padlock**: an SSL certificate so the browser shows HTTPS rather than a \"Not secure\" warning. See [SSL certificates explained](/blog/ssl-certificate-explained).",
          "**A design that works on phones**, with text that is easy to read and buttons big enough to tap.",
          "**Accessibility basics** such as image descriptions and good color contrast. Our [accessibility checklist](/blog/website-accessibility-checklist) walks through them.",
        ],
      },
      { type: "h2", id: "nice-to-have-pages", text: "Nice-to-have pages worth adding later" },
      {
        type: "p",
        text: "Once the essentials are live, these pages can bring in more customers. Add them when you have a real use for them, not just to make the menu look bigger.",
      },
      {
        type: "table",
        head: ["Page", "What goes on it", "Worth adding when"],
        rows: [
          ["Blog or news", "Helpful articles that answer customer questions, project write-ups, seasonal tips", "You can publish something useful regularly, even once a month"],
          ["Online booking", "A calendar where customers pick a service, date and time, with confirmation by email", "You work by appointment and spend a lot of time scheduling by phone"],
          ["Location or area pages", "One page per city or neighborhood you serve, with local photos, jobs and directions", "You serve several distinct areas or have more than one location"],
          ["Careers", "Open positions, what it is like to work with you, and how to apply", "You hire regularly or want a steady stream of applicants"],
          ["Gallery or portfolio", "Before-and-after photos and finished projects, grouped by service", "Your work is visual: trades, salons, design, events, food"],
          ["Pricing", "Packages, starting prices or what affects the price", "Your prices are fairly standard and you want fewer \"how much?\" calls"],
        ],
      },
      {
        type: "p",
        text: "Location pages deserve a warning: each one should be genuinely different, with real local details. Copying the same page and only changing the city name does not help customers and is unlikely to help your rankings. The [local SEO guide](/blog/local-seo-guide) explains how to do them properly.",
      },
      { type: "h2", id: "mistakes", text: "Common mistakes when planning your pages" },
      {
        type: "ul",
        items: [
          "**Putting every service on one page.** Separate pages are easier to read and easier to find on Google.",
          "**Hiding the phone number** inside the contact page only.",
          "**Placeholder text left in**, such as \"Lorem ipsum\" or \"Coming soon\" pages linked from the menu.",
          "**Stock photos only.** Real photos of your team and work build far more trust.",
          "**No clear next step.** Every page should end with a button or a way to get in touch.",
          "**Copying another business's privacy policy or terms.** They describe their business, not yours.",
          "**Waiting until every page is perfect.** Launch the essentials, then improve. Our guide to [your first week after launching a website](/blog/first-week-after-launching-a-website) covers what to check next.",
        ],
      },
      { type: "h2", id: "planning", text: "A simple way to plan your site" },
      {
        type: "ol",
        items: [
          "Write down the five questions customers ask you most. Each one should be answered somewhere on the site.",
          "List your main services or products. Each important one becomes its own page.",
          "Gather real photos: you, your team, your premises and your work.",
          "Collect three to five genuine reviews you have permission to use.",
          "Write the text for each essential page in a simple document before anyone starts designing.",
          "Decide on your one main action, such as call, book or request a quote, and use it on every page.",
        ],
      },
      {
        type: "p",
        text: "If you are still deciding whether a website is worth it at all, read [why your business needs a website](/blog/why-your-business-needs-a-website). If you are ready to build it yourself, our step-by-step guide to [building a website from scratch](/blog/build-website-from-scratch) takes you from domain to launch.",
      },
      { type: "h2", id: "serverlys", text: "Building your business website with Serverlys" },
      {
        type: "p",
        text: "If you would rather not build it yourself, our [website design](/website-design) team can plan and build these pages for you. If you want to do it yourself, Serverlys [web hosting](/hosting) runs on cPanel and includes [free SSL](/free-ssl) for the padlock and [daily backups](/daily-backups) so a mistake is easy to undo. Add [business email](/business-email) on your own domain so your contact page shows an address like hello@yourbusiness.com, and if you get stuck, [our support team](/support) is there to help.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How many pages should a small business website have?" },
      {
        type: "p",
        text: "There is no ideal number. Most small businesses can launch with the seven or eight essential pages in this guide, plus one page for each main service. It is better to have a few complete, useful pages than many thin ones.",
      },
      { type: "h3", text: "Can I put everything on one page?" },
      {
        type: "p",
        text: "A one-page site can work for a very simple business or a short-term project. For most businesses, separate pages for each service, plus about, contact and FAQ, are easier for visitors to use and give Google more to match against what people search for.",
      },
      { type: "h3", text: "Do I really need a privacy policy?" },
      {
        type: "p",
        text: "If your website collects any personal information, including through a contact form, newsletter sign-up or analytics, you should have one. The exact rules depend on where you and your visitors are, so consider asking a lawyer if you are unsure what yours must include.",
      },
      { type: "h3", text: "Should I show prices on my website?" },
      {
        type: "p",
        text: "If you can, yes, even as a starting price or a range. Visitors often leave when they cannot get any idea of cost. If every job is different, explain what affects the price and make it easy to request a quote.",
      },
      { type: "h3", text: "Do I need a blog?" },
      {
        type: "p",
        text: "Not to launch. A blog helps when you can regularly publish useful answers to customer questions, which can bring in search traffic over time. If you will not keep it updated, leave it out; an abandoned blog with one old post looks worse than no blog.",
      },
    ],
  },
];
