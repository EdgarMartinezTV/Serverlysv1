/**
 * Batch 3 of the 2026-12-13 article program: two new articles.
 *
 *   · small-business-website-examples   (Business)
 *                         "small business website examples", "best small
 *                         business websites", "small business website
 *                         inspiration", "local business website examples".
 *                         15 real, live websites of small and independent
 *                         businesses, each fetched on 2026-12-13; only what
 *                         was observed on the homepage is described. No
 *                         screenshots of third-party sites (copyright), no
 *                         claim that any is a Serverlys client, and nothing
 *                         the sites claim about themselves (awards, review
 *                         counts) is repeated as fact.
 *   · best-products-to-sell-online      (Ecommerce)
 *                         "best products to sell online", "what to sell
 *                         online", "products to sell online 2027". Built on a
 *                         validation method, not invented "trending" numbers.
 *                         The only market figures are the US Census Bureau
 *                         3Q 2026 e-commerce report (released 2026-11-19).
 *                         Category picks are labelled as our reasoning, not
 *                         forecasts. Regulation facts: CPSC Children's Product
 *                         Certificate, FDA MoCRA, Google Trends normalization.
 *
 * Serverlys facts: WooCommerce plan cards (public/blog/plans/woocommerce-plans
 * .webp, data/pricing.ts) and design plans (public/blog/plans/design-plans
 * .webp, data/design-plans.ts).
 */
import type { Article } from "./types";

export const batch20261213B3: readonly Article[] = [
  {
    slug: "small-business-website-examples",
    title: "15 Best Small Business Website Examples for Inspiration",
    seoTitle: "15 Small Business Website Examples to Learn From",
    description:
      "Fifteen real small business websites, from a Texas barbecue spot to a London dentist, with what each does well and the lesson you can copy for your own site.",
    category: "Business",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Most \"website inspiration\" lists are full of tech startups and agency portfolios with budgets no bakery or plumber will ever have. That is not much help when you run a small business and need a site that gets the phone ringing, the table booked or the order placed.",
      },
      {
        type: "p",
        text: "So we went looking for the opposite: 15 real, live websites of small and independent businesses across very different industries, from a barbecue restaurant and a florist to a window cleaner and a family dentist. We visited every one of them on December 13, 2026, and for each we describe what it does well and the specific lesson you can copy. No screenshots, just links, so you can open each one and see it for yourself.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "The best small business websites are not the flashiest. They answer the visitor's first question in seconds (what is this, where is it, how do I buy or book), repeat one clear call to action, show real photos of real work, and put practical details like hours, address, service area and policies where people expect them. Pick two or three patterns below that fit your business and copy those, rather than copying any one site whole.",
      },
      {
        type: "p",
        text: "A note on fairness: none of these businesses is a Serverlys client, none of them asked to be included, and we have no connection to any of them. Websites change often, so what we describe is what we saw on the day we visited. Where a site makes claims about itself, such as awards or review ratings, we mention that the claim is shown, not that we verified it.",
      },
      { type: "h2", id: "how-we-chose", text: "How we chose these examples" },
      {
        type: "p",
        text: "Every site on this list had to be live and loading normally when we checked, belong to a small or independent business rather than a national chain, and do at least one thing exceptionally well that a small business can realistically copy. We deliberately spread the list across food, home services, health, retail, hospitality and venues, because a good restaurant website and a good plumber website solve different problems.",
      },
      {
        type: "p",
        text: "We judged each homepage on the things that turn a visitor into a customer:",
      },
      {
        type: "ul",
        items: [
          "**The first screen:** does it say what the business is and what to do next?",
          "**The call to action (CTA):** is there one obvious next step, and is it repeated?",
          "**Trust:** real photos, history, reviews, team, licenses or policies.",
          "**Practical information:** hours, address, service area, prices or how to get a quote.",
          "**Selling or booking:** can you order, reserve or book without phoning?",
        ],
      },
      { type: "h2", id: "food-and-drink", text: "Food and drink websites" },
      { type: "h3", text: "1. Franklin Barbecue (Austin, Texas)" },
      {
        type: "p",
        text: "[franklinbbq.com](https://franklinbbq.com/) is a lesson in answering the question every first-time visitor has: when are you open, and can I skip the line? The homepage shows the address, phone number and hours (Tuesday to Sunday, 11 a.m. until sold out) right on the page, along with holiday closures. An \"Order in Advance\" button sits in the header and the menus, and the navigation separates visiting the restaurant from shipping products nationwide, private events and gift cards. Even small practical details make it in, like a note to bring a chair for the wait.",
      },
      {
        type: "p",
        text: "**Copy this:** put your hours, address and the single most useful action (here, preordering) on the homepage, not three clicks deep. If your business has a quirk, such as selling out or a line, explain it plainly so visitors arrive prepared. If you run a restaurant, our [restaurant websites](/restaurant-websites) include a digital menu on every plan and online ordering integrations from the Growth plan up.",
      },
      { type: "h3", text: "2. Tartine Bakery (San Francisco)" },
      {
        type: "p",
        text: "[tartinebakery.com](https://tartinebakery.com/) handles several ways to buy without confusing anyone. A banner points to holiday preorders, and the homepage offers clearly labelled paths: order nationwide, preorder cakes and tarts for pickup at the bakery's Guerrero Street address, order a special-occasion cake (with the seven-day lead time stated), or buy a gift card. The navigation groups locations by region, so a visitor in Los Angeles is not hunting through Bay Area addresses.",
      },
      {
        type: "p",
        text: "**Copy this:** if you sell in more than one way (pickup, delivery, shipping, custom orders), give each its own clearly worded button and state the rules, like lead times and pickup location, in the button or right beside it.",
      },
      { type: "h3", text: "3. Russ & Daughters (New York City)" },
      {
        type: "p",
        text: "[russanddaughters.com](https://russanddaughters.com/) leads with a section titled \"Ways to Order\" that lays out three routes in plain language: call the shop in advance for courier or pickup (with the phone number written out), order online from the Brooklyn location, or use nationwide shipping. Its history does the trust work: \"Bagels & lox since 1914\" sits in the navigation, next to links for press, hours and locations, and gift packages.",
      },
      {
        type: "p",
        text: "**Copy this:** if your business has history, make it a headline, not a buried About paragraph. And if some customers still prefer to phone, show the number as text so it can be tapped on a phone.",
      },
      { type: "h3", text: "4. Onyx Coffee Lab (Northwest Arkansas)" },
      {
        type: "p",
        text: "[onyxcoffeelab.com](https://onyxcoffeelab.com/) shows how a small roaster can present products with real depth. A featured coffee comes with its origin and tasting notes, a producer spotlight tells the story behind it, and subscriptions get their own \"Subscribe & Save\" section. The site serves several audiences at once, home brewers, cafe visitors, wholesale buyers and people wanting barista classes, and gives each a top-level menu item rather than mixing them together. The homepage also displays the awards and press the company has received.",
      },
      {
        type: "p",
        text: "**Copy this:** describe products the way an expert would talk about them in person (origin, taste, who it suits). If repeat purchases matter to you, make the subscription option a section of its own, not a checkbox on the product page. Our guide to [writing product descriptions that sell](/blog/write-product-descriptions-that-sell) shows how.",
      },
      { type: "h3", text: "5. Tree House Brewing Company (Massachusetts)" },
      {
        type: "p",
        text: "[treehousebrew.com](https://treehousebrew.com/) is built around the question \"which location, and what can I get there today?\" Each location has its own section with hours, amenities (such as Wi-Fi and food trucks), a draft list and a to-go ordering button named for that location, like \"Charlton - Purchase To Go\". Visitor policies, covering dogs, children, food and smoking, are spelled out per location, which heads off a lot of questions at the door.",
      },
      {
        type: "p",
        text: "**Copy this:** if you have more than one location, give each its own block or page with its own hours, rules and ordering link. Naming the button after the location removes any doubt about where the order goes.",
      },
      { type: "h2", id: "home-and-local-services", text: "Home and local service websites" },
      { type: "h3", text: "6. Reliant Plumbing (Texas)" },
      {
        type: "p",
        text: "[reliantplumbing.com](https://reliantplumbing.com/) is a textbook emergency-service homepage. The headline says exactly what it is (24-hour plumbing), and two buttons sit right under it: \"Call Now\" and \"Book Online\". Both actions repeat throughout the page. A row of icons covers the questions a worried homeowner has, licensed and insured, same-day service, financing, satisfaction guarantee, and the page lists the cities it serves, its service categories as clear cards and the founder's name and story. The footer shows a license number.",
      },
      {
        type: "p",
        text: "**Copy this:** for urgent services, offer both a phone call and online booking in the first screen, and answer the trust questions (licensed? insured? how soon?) before the visitor has to ask. List your service area by town name so both people and search engines know where you work. Our [local SEO guide](/blog/local-seo-guide) explains why that matters.",
      },
      { type: "h3", text: "7. Highlands Landscaping (Denver, Colorado)" },
      {
        type: "p",
        text: "[highlandslandscaping.com](https://www.highlandslandscaping.com/) sells high-ticket outdoor projects, so the site leans on proof. A large gallery of finished patios, fire pits and gardens fills the homepage, many photos labelled with the neighbourhood, and client reviews mention staff by role. One call to action, \"Schedule a Free Estimate\", repeats from top to bottom, and a \"Prepare for your estimate\" page helps people get ready for the visit. Service areas are listed by town, and the page states the company has been locally owned since 2011.",
      },
      {
        type: "p",
        text: "**Copy this:** if customers buy based on how your work looks, let photos of real jobs do most of the talking, and keep one CTA. A short page explaining what happens at the first appointment lowers the nerves around booking. If you need better photos, our guide to [taking website photos with your phone](/blog/website-photos-with-your-phone) helps.",
      },
      { type: "h3", text: "8. Vanguard Window Cleaning (Lincoln, Nebraska)" },
      {
        type: "p",
        text: "[vanguardwindowcleaning.com](https://vanguardwindowcleaning.com/) shows a small service company adapting its homepage to the season. In December the headline was about holiday lighting, with a \"Now Booking November & December Installs\" banner, while window and gutter cleaning stayed one click away in service cards. The phone number appears as a tappable link throughout, and on mobile there are sticky \"Call\" and \"Free Quote\" buttons. It explains the holiday package as one price with everything included, states its satisfaction promise and licensing, and tells the founder's story.",
      },
      {
        type: "p",
        text: "**Copy this:** let your homepage hero follow the season or your busiest service, and keep everything else reachable. Sticky call and quote buttons on mobile are one of the cheapest conversion wins a service business can make. If you run a cleaning company, our [cleaning company websites](/cleaning-company-websites) page shows how we approach this layout.",
      },
      { type: "h2", id: "health-and-personal-care", text: "Health and personal care websites" },
      { type: "h3", text: "9. The Grove Dental Care (London)" },
      {
        type: "p",
        text: "[thegrovedentalcare.com](https://thegrovedentalcare.com/) answers the big question for anyone looking for a dentist right in its hero: it says it is an NHS and private dentist in Palmers Green, and a banner states that it is accepting new patients. \"Book Online\" repeats across the page, next to \"Call Us\", \"Our fees\" and \"Get directions\". Every dentist and the hygienist gets a photo and biography, treatments each have their own page, and the address, phone and opening hours are on the homepage.",
      },
      {
        type: "p",
        text: "**Copy this:** if you are taking new customers, say so at the top. People choosing a health provider want to see who will treat them, so photos and short bios of your team are worth more than stock images. Give each main service its own page.",
      },
      { type: "h3", text: "10. Fellow Barber (New York, Los Angeles, San Francisco)" },
      {
        type: "p",
        text: "[fellowbarber.com](https://www.fellowbarber.com/) puts booking first: a \"Book Now\" button appears in the header, and the \"Book\" menu splits by city so each visitor goes straight to their own shop's calendar. The same site sells the company's own grooming products with clear prices and a free-shipping threshold, and press logos sit under the products. A careers banner doubles as recruitment, which is a real problem for many service businesses.",
      },
      {
        type: "p",
        text: "**Copy this:** if appointments are your business, the booking button belongs in the header on every page. If you sell retail products too, the website can carry them without a separate store, and if hiring is hard, a careers link on the homepage costs nothing.",
      },
      { type: "h2", id: "shops-and-makers", text: "Shops and makers" },
      { type: "h3", text: "11. Shakespeare and Company (Paris)" },
      {
        type: "p",
        text: "[shakespeareandcompany.com](https://www.shakespeareandcompany.com/) is an independent bookstore whose website feels like a visit to the shop. Staff picks, bestsellers and a books-of-the-year list sit alongside upcoming events, podcast episodes and a history section that tells the shop's story since 1951. Service promises appear as simple icons (secure payments, worldwide shipping, click and collect, gift wrapping), and the address and opening hours for both the bookshop and the cafe are on the homepage. It is also honest about limits: a notice says books listed online are not necessarily in stock.",
      },
      {
        type: "p",
        text: "**Copy this:** a small shop competes with giant retailers on personality and curation, so show the human choices (staff picks, events, your story). And be upfront about stock and processing times. Clear expectations prevent more complaints than any refund policy.",
      },
      { type: "h3", text: "12. Fox Fodder Flowers (New York City)" },
      {
        type: "p",
        text: "[foxfodderflowers.com](https://www.foxfodderflowers.com/) mixes a shop with a portfolio. The opening line explains the whole business in one sentence, a floral design studio and flower shop offering delivery, subscription, events and installations, and then each part gets its own image card with a short, characterful line and a button: arrangements, events, same-day delivery, classes and a journal. Arrangements show prices, and a past-events gallery proves the bigger work. The studio address, phone and email are in the footer, next to shipping and refund policies.",
      },
      {
        type: "p",
        text: "**Copy this:** if you do both everyday sales and bigger custom projects, sell the first online with prices and show the second as a portfolio with an inquiry button. One plain sentence that lists everything you offer helps visitors, and search engines, understand you instantly.",
      },
      { type: "h3", text: "13. Heath Ceramics (California)" },
      {
        type: "p",
        text: "[heathceramics.com](https://www.heathceramics.com/) is a maker that turns its workshop into a reason to buy. Alongside product cards with prices, the homepage invites visitors to book factory tours and workshops, lists its showrooms with addresses, and tells a \"From 1948 to Today\" story about its craftspeople. A shipping banner gave the last order date for Christmas delivery when we visited, a small detail that saves a lot of customer emails in December.",
      },
      {
        type: "p",
        text: "**Copy this:** if you make what you sell, show how it is made, and if people can visit, let them book it online. Seasonal cut-off dates in a banner are an easy, high-value addition during holidays.",
      },
      { type: "h2", id: "hospitality-and-venues", text: "Hospitality and venue websites" },
      { type: "h3", text: "14. Hotel Trundle (Columbia, South Carolina)" },
      {
        type: "p",
        text: "[hoteltrundle.com](https://www.hoteltrundle.com/) sells the neighbourhood as much as the rooms. Beside \"Book Now\" and \"View Rooms\", the homepage has a section about the city, a gallery of local photos, and the history of the three old buildings the hotel occupies. It names the local bakery and florist whose products go into an in-room package, shows guest reviews from TripAdvisor under a playful heading, and lists the address, phone, check-in and check-out times.",
      },
      {
        type: "p",
        text: "**Copy this:** a small hotel, B&B or venue cannot beat big brands on points programs, so sell the place and the story. Naming local partners is good for trust and good for the community, and practical details like check-in times belong on the page, not only in the confirmation email.",
      },
      { type: "h3", text: "15. Brooklyn Grange (New York City)" },
      {
        type: "p",
        text: "[brooklyngrangefarm.com](https://www.brooklyngrangefarm.com/) has a hard job: a rooftop farm that also builds green roofs, hosts private events and runs a vegetable share. The site solves it with routing. The navigation groups everything by what the visitor wants (\"Hire Our Landscape Experts\", \"Gather In Our Spaces\", \"Learn About Us\"), and three cards near the top send each audience to its own destination: hire the team, host an event or join the CSA. Directions, accessibility and press each have their own link.",
      },
      {
        type: "p",
        text: "**Copy this:** if very different customers come to your site, name your menu items after what they want to do, not after your internal departments, and give each audience its own clear path from the homepage.",
      },
      { type: "h2", id: "patterns-to-copy", text: "Patterns to copy: what the best examples have in common" },
      {
        type: "p",
        text: "Put the 15 side by side and the same handful of patterns keeps showing up. You do not need all of them; pick the ones that match how your customers buy.",
      },
      {
        type: "table",
        head: ["Pattern", "What it looks like", "Seen on", "Best for"],
        rows: [
          ["One clear, repeated CTA", "The same button (\"Schedule a Free Estimate\", \"Book Online\") at the top, middle and bottom", "Highlands Landscaping, The Grove Dental Care, Reliant Plumbing", "Service businesses that sell by appointment or quote"],
          ["Call and book side by side", "\"Call Now\" next to \"Book Online\", tappable phone number", "Reliant Plumbing, Vanguard Window Cleaning", "Urgent or local services"],
          ["Practical info on the homepage", "Hours, address, phone, holiday closures", "Franklin Barbecue, Shakespeare and Company, The Grove Dental Care", "Anyone with a physical location"],
          ["A labelled path for each way to buy", "Separate buttons for pickup, delivery, shipping, custom orders", "Tartine Bakery, Russ & Daughters", "Food businesses and shops"],
          ["Per-location blocks", "Each location with its own hours, rules and order link", "Tree House Brewing, Fellow Barber", "Multi-location businesses"],
          ["Real work as proof", "Project galleries, past events, team photos and bios", "Highlands Landscaping, Fox Fodder Flowers, The Grove Dental Care", "Visual trades, events, health care"],
          ["History and story as trust", "Founding year in the navigation or headline", "Russ & Daughters, Heath Ceramics, Shakespeare and Company", "Established businesses"],
          ["Audience routing", "Menu items named after visitor goals", "Brooklyn Grange, Onyx Coffee Lab", "Businesses with several customer types"],
          ["Seasonal hero and banners", "Holiday services, order cut-off dates", "Vanguard Window Cleaning, Heath Ceramics, Tartine Bakery", "Seasonal demand"],
          ["Honest expectations", "Stock notices, lead times, visitor policies", "Shakespeare and Company, Tartine Bakery, Tree House Brewing", "Shops, made-to-order and venues"],
        ],
      },
      { type: "h2", id: "apply-to-your-site", text: "How to apply these lessons to your own website" },
      {
        type: "p",
        text: "Inspiration is only useful if it changes your site. Here is a simple way to turn this list into a plan in an afternoon:",
      },
      {
        type: "ol",
        items: [
          "**Write down the one action you want most visitors to take.** Call, book, request a quote, order or visit. That becomes your main CTA, and it should appear in the header and the first screen.",
          "**List the five questions customers ask you most.** Hours, prices, area, lead times, parking. Each one should be answered on the homepage or one click away. Our list of [pages every small business website needs](/blog/pages-every-small-business-website-needs) covers the rest.",
          "**Choose two or three patterns from the table** that match how your customers buy. A dentist needs team bios and booking; a bakery needs ordering paths and hours.",
          "**Replace stock photos with real ones** of your work, your team and your place.",
          "**Check it on your phone.** Every example above works on a small screen, and most of your visitors will arrive on one. If the call button is not easy to tap with a thumb, fix that first.",
          "**Measure what happens.** Set up [Google Analytics](/blog/google-analytics-4-guide) and watch whether more people click your CTA after the changes. Our [conversion rate guide](/blog/conversion-rate-optimization) explains what to test next.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes when copying a website you like" },
      {
        type: "ul",
        items: [
          "**Copying the look, not the logic.** A beautiful layout built for a ceramics brand will not help a plumber. Copy the pattern that solves your customer's problem.",
          "**Copying content or images.** Text, photos and designs are protected by copyright. Learn from the structure; write your own words and use your own photos.",
          "**Too many calls to action.** Six equal buttons is the same as none. Pick a main action and make everything else secondary.",
          "**Hiding the basics.** Hours, address, service area and contact details buried on a Contact page cost you customers who will not dig.",
          "**Building for a desktop screen.** Designs that look great on a large monitor often fall apart on a phone. Review every page on mobile before launch.",
          "**Forgetting the boring pages.** Shipping, refund and privacy policies (all the shops above link them) are part of looking trustworthy.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What makes a good small business website?" },
      {
        type: "p",
        text: "A good small business website tells visitors within a few seconds what the business does and where, gives one clear next step such as calling, booking or ordering, shows real proof like photos of work, reviews or history, and makes practical details easy to find, including hours, location, service area and prices or how to get a quote. It also loads quickly and works well on a phone.",
      },
      { type: "h3", text: "How many pages does a small business website need?" },
      {
        type: "p",
        text: "Most small businesses do well with a homepage, one page per main service or product category, an about page, a contact page and the legal pages such as privacy and, for shops, shipping and refunds. A simple site of five to ten pages is enough for many local businesses, and you can add more as you grow.",
      },
      { type: "h3", text: "Can I copy the design of a website I like?" },
      {
        type: "p",
        text: "You can learn from its structure, such as where the call to action sits, how the menu is organised or how services are presented, because layout ideas like these are common across the web. You should not copy its text, photos, logo or distinctive artwork, which are protected by copyright and trademark law. Use the pattern, then fill it with your own words and images.",
      },
      { type: "h3", text: "Should a small business website show prices?" },
      {
        type: "p",
        text: "Show prices where you can, because visitors use them to decide whether to contact you at all. Shops and restaurants should always show them. Service businesses whose jobs vary can show starting prices or typical ranges, or explain how quotes work, as several of the service examples above do with free estimates.",
      },
      { type: "h3", text: "How much does a website like these cost?" },
      {
        type: "p",
        text: "It depends on the number of pages, whether you need online ordering or booking, and whether you build it yourself or hire a designer. A simple site you build yourself can cost little more than a domain and hosting, while a custom-designed site is usually a one-time project fee plus ongoing hosting. Our [website cost guide](/blog/website-cost-guide) breaks down each part.",
      },
      { type: "h2", id: "get-your-site-built", text: "Want a website that works like these?" },
      {
        type: "p",
        text: "Every example on this list started with the same decisions: what the visitor needs, what the one next step is, and which proof will make them trust you. If you would rather have that done for you, the Serverlys [website design](/website-design) team builds custom WordPress sites for small businesses, with a written scope agreed before work starts. You can see how we approach different trades on our [industry website pages](/website-design/industries), and if you are still deciding whether it is worth it, read [why every small business needs a website](/blog/why-your-business-needs-a-website).",
      },
      {
        type: "image",
        src: "/blog/plans/design-plans.webp",
        alt: "Serverlys website design plans: Starter from $1,399, Plus from $1,899, Pro from $2,699 and Signature from $5,295.95, all one-time prices, with design, build and launch features listed for each plan.",
        w: 1408,
        h: 1654,
        caption:
          "Serverlys website design plans as shown on [serverlys.com/website-design](/website-design), December 2026. Prices in USD; check the page for current pricing.",
        href: "/website-design",
      },
      {
        type: "p",
        text: "All four plans are one-time prices with WordPress implementation, an SEO-friendly blog and analytics setup; the Signature plan adds an online store, payments and bookings, a custom logo and brand kit, and 12 months of hosting. Hosting is separate on the other plans. Have a question first? Use the chat on the [website design](/website-design) page and we will point you to the right plan.",
      },
    ],
  },
  {
    slug: "best-products-to-sell-online",
    title: "Best Products to Sell Online in 2027",
    seoTitle: "Best Products to Sell Online in 2027 (and How to Pick)",
    description:
      "How to pick products to sell online in 2027: test demand, margins, shipping and rules, plus product categories worth a look and the ones to avoid.",
    category: "Ecommerce",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Search for \"best products to sell online\" and you will find long lists of \"trending\" items, usually with no source for the trend. By the time a product shows up on one of those lists, thousands of other sellers have read the same list. That is not a business plan.",
      },
      {
        type: "p",
        text: "This guide takes a different approach. First, what the real data says about online shopping. Then a repeatable method for testing any product idea for demand, margin, shipping cost and legal risk before you spend money on stock. Finally, the product categories we think are worth a serious look in 2027, with the reasoning behind each, clearly marked as our view rather than a forecast.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "The best product to sell online is one people already search for, that you can sell at a healthy margin after shipping, fees and returns, that is light and hard to break, that is not heavily regulated, and that you know more about than the average seller. Consumables, niche hobby supplies, digital products, personalised goods and B2B supplies for a trade you know tend to pass those tests. Validate demand with Google Trends and marketplace research, and pre-sell or test small before buying inventory.",
      },
      { type: "h2", id: "what-the-data-says", text: "What the data says about selling online" },
      {
        type: "p",
        text: "The most reliable public numbers on online sales in the United States come from the US Census Bureau's [quarterly e-commerce report](https://www.census.gov/retail/ecommerce.html). Its latest release, published on November 19, 2026, estimated US retail e-commerce sales for the third quarter of 2026 at **$347.3 billion** (seasonally adjusted), which was **17.9% of total retail sales**. That figure was up 1.6% from the second quarter and up 10.4% from the third quarter of 2025.",
      },
      {
        type: "p",
        text: "In plain terms: online shopping is large and still growing faster than retail as a whole, but more than four out of five retail dollars are still spent offline. There is room for new stores, and also plenty of competition. What the Census report does not tell you is which individual products are rising. Anyone claiming to know the exact \"hottest products of 2027\" is guessing, so the rest of this guide focuses on how to find good products yourself.",
      },
      { type: "h2", id: "how-to-judge-a-product", text: "How to judge a product idea: 7 tests" },
      {
        type: "p",
        text: "Run every idea through these seven tests before you order a single unit. A product that fails one badly, for example a large, fragile item with thin margins, is rarely worth it however popular it looks.",
      },
      { type: "h3", text: "1. Is there steady demand?" },
      {
        type: "p",
        text: "Start with [Google Trends](https://trends.google.com/trends/). Type the product and a couple of alternative names, set the range to five years and look at the shape of the line. A steady or slowly rising line suggests lasting demand; a sharp spike that collapses is a fad; a regular wave is seasonal. Keep in mind how Google Trends works: according to [Google's own explanation](https://support.google.com/trends/answer/4365533?hl=en), the numbers are relative interest scaled from 0 to 100, not actual search counts. Use it to compare ideas and spot direction, not to estimate sales.",
      },
      { type: "h3", text: "2. Can you compete?" },
      {
        type: "p",
        text: "Search the product on the big marketplaces and on Google Shopping. Look at how many sellers there are, how similar their listings look, the price range, and what reviews complain about. Complaints are gold: \"runs small\", \"broke after a week\" or \"instructions were useless\" are gaps you could fill. If every listing is the same generic item at a rock-bottom price, you will be competing on price alone, which a small store rarely wins.",
      },
      { type: "h3", text: "3. Is the margin big enough?" },
      {
        type: "p",
        text: "Work out your profit per order before you get excited. Include the product cost, packaging, shipping, payment processing fees, any platform or marketplace fees, an allowance for returns and the cost of getting the sale (ads or promotions). Here is a worked example with made-up but realistic-looking numbers:",
      },
      {
        type: "table",
        head: ["Line", "Example (illustrative only)"],
        rows: [
          ["Selling price", "$40.00"],
          ["Product cost (landed, including freight to you)", "−$12.00"],
          ["Packaging", "−$1.50"],
          ["Shipping you pay", "−$7.00"],
          ["Card processing (2.9% + $0.30)", "−$1.46"],
          ["Returns allowance (say 5% of price)", "−$2.00"],
          ["Marketing cost per order", "−$8.00"],
          ["**Profit per order**", "**$8.04 (about 20%)**"],
        ],
      },
      {
        type: "p",
        text: "Notice how a $40 product with a \"cheap\" $12 cost ends up making about $8. Many new sellers only subtract the product cost and think they make $28. The 2.9% + $0.30 processing rate in the example is the standard online card rate published by [Stripe](https://stripe.com/pricing) as of December 2026; your own processor and platform fees may differ.",
      },
      { type: "h3", text: "4. What does it cost to ship?" },
      {
        type: "p",
        text: "Small, light, sturdy products are the easiest to sell online. Major carriers price many parcels by size as well as weight (known as dimensional weight), so a big, light box can cost as much to ship as a heavy one. Before committing, weigh and measure a sample in its packaging and get real quotes from carriers, for example with the [USPS business prices](https://www.usps.com/business/prices.htm). Fragile items add breakage, extra packaging and returns. Batteries, liquids, aerosols and perishable goods often come with special shipping rules.",
      },
      { type: "h3", text: "5. Is it regulated?" },
      {
        type: "p",
        text: "Some product types come with legal obligations that can be expensive or slow to meet. Two common examples in the US:",
      },
      {
        type: "ul",
        items: [
          "**Children's products.** Products designed mainly for children 12 and under generally need a Children's Product Certificate based on testing by a CPSC-accepted third-party laboratory, according to the [Consumer Product Safety Commission](https://www.cpsc.gov/Business--Manufacturing/Testing-Certification/Childrens-Product-Certificate). Toys, kids' clothing and baby products all fall into this area.",
          "**Cosmetics and skincare.** Under the Modernization of Cosmetics Regulation Act (MoCRA), the [FDA](https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra) requires facility registration, product listing, serious adverse event reporting and records of safety substantiation, with exemptions for certain small businesses that do not cover every product type.",
        ],
      },
      {
        type: "p",
        text: "Food, supplements, pet food, alcohol, anything making health claims and anything with a plug or battery each have their own rules, and many vary by state or country. This is not legal advice: if your idea touches any of these, read the relevant agency's guidance or speak to a professional before you buy stock.",
      },
      { type: "h3", text: "6. Will people buy it again?" },
      {
        type: "p",
        text: "Getting a customer is the expensive part. A product people reorder, such as coffee, refills, pet treats or craft supplies, lets you earn from the same customer many times through email and subscriptions. One-off purchases can still work, but you need a higher margin to cover finding a new buyer every time.",
      },
      { type: "h3", text: "7. Do you have an edge?" },
      {
        type: "p",
        text: "The most underrated test. Do you know the hobby, the trade or the community better than other sellers? Can you make it, source it locally, personalise it or explain it better? An edge is what lets a small store charge a fair price instead of racing to the bottom, and it is what makes your product descriptions and content genuinely useful.",
      },
      { type: "h2", id: "categories-worth-considering", text: "Product categories worth considering in 2027" },
      {
        type: "p",
        text: "These categories tend to pass most of the seven tests for a small online store. To be clear: this section is our reasoning about which kinds of products suit small sellers, not a prediction backed by sales data. Use it as a starting point, then run your specific idea through the tests above.",
      },
      { type: "h3", text: "Consumables and refills" },
      {
        type: "p",
        text: "Specialty coffee and tea, cleaning refills, candle and soap-making supplies, pet treats and similar products are used up and bought again. They suit subscriptions and email marketing, and they are often light. Watch the regulation test: food and pet food have labelling and safety rules, and anything applied to skin may count as a cosmetic.",
      },
      { type: "h3", text: "Niche hobby and craft supplies" },
      {
        type: "p",
        text: "Hobbyists such as knitters, model makers, anglers, home brewers, gardeners and bird keepers spend steadily, search for specific items and value expert advice. A store run by someone who actually does the hobby can win on curation and helpful content even against big retailers. Most supplies are small and light.",
      },
      { type: "h3", text: "Digital products" },
      {
        type: "p",
        text: "Templates, printables, presets, patterns, guides and online courses have no shipping cost, no inventory and very high margins. The trade-off is competition and copying, so they work best when built on real expertise, for example a bookkeeper selling spreadsheet templates for tradespeople. They pair well with a physical product store as an add-on.",
      },
      { type: "h3", text: "Personalised and made-to-order goods" },
      {
        type: "p",
        text: "Engraved, embroidered, printed or custom-sized items are hard to compare on price, because no two are identical. Print-on-demand services let you start without stock, though margins are thinner and you depend on the supplier's quality and shipping times. If you make things yourself, made-to-order keeps inventory risk low.",
      },
      { type: "h3", text: "Local, handmade and small-batch products" },
      {
        type: "p",
        text: "Products with a clear origin story, made by you or by local makers, give shoppers a reason to buy from you rather than a giant marketplace. Your website is where that story lives. Food products made at home may fall under state cottage food laws, which vary widely, so check your state's rules first.",
      },
      { type: "h3", text: "Supplies for a trade you know" },
      {
        type: "p",
        text: "Business-to-business is often overlooked by first-time sellers. If you have worked as a hairdresser, mechanic, cleaner or chef, you know which tools and supplies professionals reorder and where they struggle to buy them. Trade buyers order in larger quantities and come back reliably.",
      },
      { type: "h3", text: "Secondhand, refurbished and vintage" },
      {
        type: "p",
        text: "Resale lets you start small and source as you go, and each item is unique, which limits direct price competition. It takes time to photograph and list every piece, and electronics need honest testing and descriptions. Clear condition grading and a fair return policy matter more here than anywhere.",
      },
      { type: "h2", id: "products-to-avoid", text: "Products to think twice about" },
      {
        type: "table",
        head: ["Product type", "Why it is risky for a new store"],
        rows: [
          ["Large, heavy or bulky items (furniture, gym equipment)", "Shipping costs and damage eat the margin; returns are expensive"],
          ["Fragile goods (glass, ceramics) without a packaging plan", "Breakage and replacement costs"],
          ["Children's toys and baby products", "Third-party testing and certification required before sale"],
          ["Supplements, CBD and products with health claims", "Heavy regulation, advertising restrictions, payment processor limits"],
          ["Electronics with lithium batteries", "Special shipping rules, safety certification and higher return rates"],
          ["Knock-offs or anything using another brand's name or logo", "Trademark and counterfeit problems; marketplaces remove listings"],
          ["Clothing and shoes with complex sizing", "High return rates unless you have excellent size guidance"],
          ["Fads from a viral video", "Demand can disappear before your stock arrives"],
        ],
      },
      { type: "h2", id: "validate-before-buying", text: "How to validate a product before you buy inventory" },
      {
        type: "p",
        text: "Research reduces risk, but only real customers prove demand. Try one or more of these cheap tests before ordering in bulk:",
      },
      {
        type: "ol",
        items: [
          "**Order samples** from two or three suppliers and check quality, packaging and true landed cost.",
          "**Pre-sell.** Put the product on a simple page with photos and a clear delivery date, and take preorders or a waiting list. Be honest about shipping dates: in the US, the FTC's [Mail, Internet, or Telephone Order Merchandise Rule](https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule) requires you to ship within the time you state, or within 30 days if you state none.",
          "**Run a small ad test** to the product page with a fixed budget and see how many people add to cart or join the list.",
          "**Sell a small batch** first, read every piece of feedback, then reorder.",
          "**Ask people who would buy it.** Hobby forums, local groups and existing customers will tell you what they would pay and what is missing.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes when choosing what to sell" },
      {
        type: "ul",
        items: [
          "**Picking from a \"trending products\" list** without checking demand yourself.",
          "**Calculating margin on product cost alone** and forgetting shipping, fees, returns and marketing.",
          "**Ordering large quantities first** to get a lower unit price, then being stuck with stock nobody wants.",
          "**Ignoring regulation** until a marketplace removes your listings or a customer complains.",
          "**Choosing a product you have no interest in.** You will write about it, photograph it and answer questions about it every day.",
          "**Competing only on price** against sellers with far bigger volumes.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What is the most profitable thing to sell online?" },
      {
        type: "p",
        text: "There is no single most profitable product. Digital products usually have the highest margins because there is nothing to ship or stock, while physical products are most profitable when they are light, sturdy, bought repeatedly and sold to a niche that values expertise. Profit depends on your price after shipping, fees, returns and marketing, so calculate it for your own idea.",
      },
      { type: "h3", text: "How do I know if a product will sell?" },
      {
        type: "p",
        text: "Check that people already search for it with Google Trends, study the competition and reviews on marketplaces, and then test with real buyers by pre-selling, running a small ad test or selling a small batch. Interest in research is a good sign, but only paid orders prove demand.",
      },
      { type: "h3", text: "Should I sell on a marketplace or my own website?" },
      {
        type: "p",
        text: "Many sellers do both. Marketplaces bring existing shoppers but charge fees and control the customer relationship, while your own website costs less per sale, lets you build an email list and keeps your brand in front of buyers. Starting on a marketplace to test demand and then building your own store is a common path.",
      },
      { type: "h3", text: "Can I sell products without holding inventory?" },
      {
        type: "p",
        text: "Yes. Dropshipping and print-on-demand suppliers ship orders directly to customers, and digital products need no stock at all. The trade-off is lower margins and less control over quality and shipping times, so test the supplier carefully by ordering samples before you list their products.",
      },
      { type: "h3", text: "Do I need a business license to sell online?" },
      {
        type: "p",
        text: "Often yes, depending on your state, city and what you sell, and you may need to collect sales tax. The SBA's guide to [licenses and permits](https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits) is a good starting point, and our [online store setup guide](/blog/online-store-setup-guide) covers business basics step by step.",
      },
      { type: "h2", id: "next-steps", text: "Next steps: from product idea to online store" },
      {
        type: "p",
        text: "Once a product passes the tests, the next job is a store that sells it well. Our step-by-step guide on [how to start an online store](/blog/online-store-setup-guide) walks through the business basics, platform choice, payments and shipping, and [Shopify vs. WooCommerce](/blog/woocommerce-vs-shopify) helps you pick a platform. When your listings are ready, read [how to write product descriptions that sell](/blog/write-product-descriptions-that-sell) and run through the [online store pre-launch checklist](/blog/online-store-pre-launch-checklist). If you are still choosing what kind of business to start, see our list of [profitable business ideas](/blog/profitable-business-ideas).",
      },
      {
        type: "p",
        text: "If you choose WooCommerce, Serverlys [WooCommerce hosting](/ecommerce-hosting) gives you a store-ready WordPress install with free SSL, daily backups, LiteSpeed caching and a free domain for the first year on 12-month or longer plans, plus a 30-day money-back guarantee.",
      },
      {
        type: "image",
        src: "/blog/plans/woocommerce-plans.webp",
        alt: "Serverlys managed WooCommerce plans: WooCommerce Starter $4.95/mo, Growth $8.95/mo, Pro $14.95/mo and Enterprise $20.95/mo on a 36-month plan, each listing websites, monthly visits, RAM, free domain, NVMe storage, free SSL, daily backups and ConvoAI website chat.",
        w: 1408,
        h: 2099,
        caption:
          "Serverlys WooCommerce plans as shown on [serverlys.com/ecommerce-hosting](/ecommerce-hosting), December 2026. Prices in USD; check the page for current pricing.",
        href: "/ecommerce-hosting",
      },
    ],
  },
];
