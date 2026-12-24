/**
 * One article published 2026-12-24 (Marketing).
 *
 *   · google-business-profile-setup
 *                         "google business profile setup", "how to set up
 *                         google business profile", "how to create a google
 *                         business profile", "google business profile
 *                         verification", "video verification google business",
 *                         "service area business hide address", "optimize
 *                         google business profile", "google business profile
 *                         suspended" (estimated targets, volumes not
 *                         verified). The question is the first H2 and is
 *                         answered in its first two sentences. Step-by-step:
 *                         eligibility and business type (storefront,
 *                         service-area, hybrid), creating or claiming a
 *                         profile and requesting ownership, verification
 *                         methods incl. the video recording checklist, name,
 *                         categories, address vs service area, hours,
 *                         services, description, photos and video, website
 *                         link with UTM tags, posts, reviews, what was
 *                         retired (chat, Q&A API), the suspension triggers
 *                         and the appeal rules, and an upkeep routine.
 *
 * Linked, not repeated:
 *   - local-seo-guide (how local ranking works, NAP consistency, citations,
 *     the FTC review rule)
 *   - how-to-get-more-google-reviews (review link, templates, replies,
 *     reporting, review rules)
 *   - holiday-hours-website-google (special hours and temporarily closed,
 *     step by step)
 *   - website-not-showing-on-google, how-to-rank-on-google (the website side)
 *   - google-analytics-4-guide (reading the traffic the UTM link produces)
 *   - website-photos-with-your-phone, pages-every-small-business-website-needs,
 *     add-a-chatbot-to-your-website, get-recommended-by-chatgpt-and-ai-search,
 *     get-your-first-100-customers
 *
 * External facts (checked 2026-12-24):
 *   - Guidelines for representing your business
 *     (support.google.com/business/answer/3038177): eligibility (physical
 *     location customers visit or travel to customers); rented mailing
 *     address you don't operate from isn't eligible; P.O. boxes / remote
 *     mailboxes not acceptable; co-working office needs clear signage and
 *     staff during business hours; service-area businesses can't list a
 *     "virtual" office unless staffed during business hours; name must
 *     reflect real-world name, "Including unnecessary information in your
 *     business name isn't permitted" and "could result in the suspension";
 *     permanent fixed signage at a shown address; service-area businesses
 *     "should hide your business address"; hybrid can show both; about 2
 *     hours driving time; one service-area profile without a storefront;
 *     categories: as few as possible, "IS a" not "HAS a", not as keywords;
 *     phone: local, under direct control, no premium numbers; website must
 *     represent the location, no URLs that redirect or "refer" to landing
 *     pages; appointment-only businesses shouldn't provide hours.
 *   - Add or claim (support.google.com/business/answer/2911778):
 *     business.google.com/add, "Add your business to Google", claim an
 *     unverified profile via Maps > Claim this business > Manage now.
 *   - Request ownership (support.google.com/business/answer/4566671): owner
 *     "has 3 days to respond"; claim may be possible if no response, "isn't
 *     always available"; service-area businesses without a storefront use a
 *     support contact form.
 *   - Verify (support.google.com/business/answer/7107242): phone or text,
 *     email, live video call, mail (postcard), video recording; Google
 *     decides which methods you see; reviews take up to 5 business days;
 *     live video call only during business hours, at the business.
 *   - Video verification (support.google.com/business/answer/14271705):
 *     recorded and uploaded from a mobile device through the profile,
 *     captured live, unedited, continuous, at least 30 seconds; steps Get
 *     verified > Business video > Next > Start recording > Upload video;
 *     what to show for storefront vs service-area businesses; exclude
 *     bank/tax/ID numbers and other people's faces; Review issues to retry.
 *   - Service area (support.google.com/business/answer/9157481): Edit
 *     profile > Location > Service area; up to 20 areas; no radius; about 2
 *     hours; edits up to 48 hours to appear.
 *   - Edit profile (support.google.com/business/answer/3039617): description
 *     under 750 characters, no URLs or HTML, not promotions/prices; opening
 *     date month and year; attributes factual vs subjective; services editor
 *     limited availability; menu editor food and drink only.
 *   - Photos (support.google.com/business/answer/6103862): JPG or PNG, 10 KB
 *     to 5 MB, recommended 720x720, minimum 250x250, in focus, well lit, no
 *     significant alterations or excessive filters; logo, cover, business
 *     photos; video up to 30 seconds, 75 MB, 720p.
 *   - Posts (support.google.com/business/answer/7342169): Updates, Offers,
 *     Events; Posts > Add post; schedule and repeat; posts older than 6
 *     months archived unless a date range is set; phone numbers in the post
 *     description may get it rejected.
 *   - Chat retired (support.google.com/business/answer/14919062): chat and
 *     call history unavailable as of July 31, 2024; customers can't request
 *     quotes; eligible accounts can offer text messages or WhatsApp.
 *   - Q&A API (developers.google.com/my-business/content/sunset-dates):
 *     My Business Q&A API discontinued November 3, 2025. Third-party reports
 *     that Q&A has been removed from profiles entirely were NOT used as fact
 *     (no Google help page found confirming it); the article says it may not
 *     appear on your profile and not to rely on it.
 *   - Suspensions (support.google.com/business/answer/4569145): appeals tool,
 *     evidence documents, "Appeals can only be submitted once", "Do not
 *     create a new Business Profile for the same business".
 *   - GA4 UTM (support.google.com/analytics/answer/10917952): always use
 *     utm_source, utm_medium, utm_campaign; case sensitive; Campaign URL
 *     Builder; Traffic acquisition report.
 *   - GA4 default channel group (support.google.com/analytics/answer/9756891):
 *     Organic Search includes "Medium exactly matches organic".
 *
 * Serverlys facts and where they come from:
 *   - Local SEO and Google Business Profile optimization on every marketing
 *     plan: src/app/(en)/marketing/_content.tsx.
 *   - ConvoAI Essentials website chat with every hosting plan:
 *     src/data/faqs.ts.
 *   - /website-design and /marketing routes exist in src/app/(en).
 *
 * No price quoted / no competitor disparaged / no invented stats.
 */
import type { Article } from "./types";

export const batch20261224Marketing: readonly Article[] = [
  {
    slug: "google-business-profile-setup",
    title: "How to set up a Google Business Profile, step by step",
    seoTitle: "Google Business Profile Setup: Step-by-Step Guide",
    description:
      "Create or claim your Google Business Profile, get verified, fill in every section the right way and avoid the mistakes that get profiles suspended.",
    category: "Marketing",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "When someone near you searches for what you do, Google often answers with a map and three businesses before it shows a single website. Those listings come from Google Business Profile, a free tool that controls your name, hours, phone number, photos and reviews on Google Search and Maps.",
      },
      {
        type: "p",
        text: "Setting one up takes an afternoon. Setting it up correctly takes the same afternoon plus knowing a handful of rules, because Google's guidelines are strict and a few common shortcuts (a keyword in the name, a virtual office address) can get a profile suspended. This guide walks through every step in order and links to Google's own help pages so you can check the current wording.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Go to business.google.com/add, enter your real business name, pick one accurate primary category, and choose whether customers visit you, you visit them, or both. Verify with whatever method Google offers (often a short video recorded on your phone). Then fill in hours, services, a plain description, real photos and your website link with UTM tags. Hide your address if you work from home or go to customers. Never add keywords to the name, never use a mailbox or unstaffed virtual office, and keep the profile updated.",
      },
      { type: "h2", id: "how-to-set-up", text: "How do you set up a Google Business Profile?" },
      {
        type: "p",
        text: "You set up a Google Business Profile by adding (or claiming) your business at business.google.com/add, verifying that you run it, and then completing every section: name, category, location or service area, hours, services, description, photos and website. It's free, and the whole process is done from your Google Account in Search or the Google Maps app.",
      },
      {
        type: "ol",
        items: [
          "**Check that you're eligible** and decide which type of business you are.",
          "**Create a new profile or claim the existing one,** because Google may already have a listing for you.",
          "**Verify** with the method Google offers you.",
          "**Get the core details right:** name, categories, address or service area, phone.",
          "**Fill in the rest:** hours, services, description, attributes.",
          "**Add photos and a short video.**",
          "**Link your website** with tracking so you can see what the profile sends you.",
          "**Keep it alive** with posts, review replies and regular checks.",
        ],
      },
      {
        type: "p",
        text: "If you want the bigger picture first, how Google decides which businesses show up locally, our [local SEO guide](/blog/local-seo-guide) covers the ranking factors, NAP consistency and directory listings. This article is the hands-on setup.",
      },
      { type: "h2", id: "eligibility-and-business-type", text: "Before you start: eligibility and business type" },
      {
        type: "p",
        text: "Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) say a business qualifies if it has a physical location customers can visit, or if it travels to customers where they are. Purely online businesses with no face-to-face contact don't qualify. The guidelines also rule out a few things people try:",
      },
      {
        type: "ul",
        items: [
          "**A rented mailing address you don't work from.** Google says a location like that isn't eligible.",
          "**P.O. boxes and remote mailboxes.** Not acceptable as a business address.",
          "**Co-working desks** unless your office there has clear signage and is staffed by your people during business hours.",
          "**A virtual office for a service-area business,** unless it's staffed during business hours.",
        ],
      },
      {
        type: "p",
        text: "Next, decide which of three types you are, because it changes what you enter during setup:",
      },
      {
        type: "table",
        head: ["Type", "Examples", "What the profile shows"],
        rows: [
          ["Storefront", "Shop, restaurant, salon, clinic, office clients visit", "Your exact address, with permanent signage at that address"],
          ["Service-area business", "Plumber, cleaner, mobile groomer, contractor, home tutor", "No address; a list of cities, ZIP codes or areas you serve"],
          ["Hybrid", "A bakery that also delivers, an auto shop with mobile repairs", "Your address plus a service area"],
        ],
      },
      {
        type: "p",
        text: "If you go to your customers and don't receive them where you work, Google says you should hide your address. That's also how a home-based business stays on the map without publishing a home address. A service-area business without a storefront gets one profile, not one per city.",
      },
      { type: "h2", id: "create-or-claim", text: "Step 1: create your profile or claim the existing one" },
      {
        type: "p",
        text: "There may already be an unverified profile for your business, which is why Google's help pages cover claiming one. Search for your business name on Google Maps before you create anything; a second profile for the same business is a duplicate you'll have to clean up later.",
      },
      { type: "h3", text: "If there's no profile yet" },
      {
        type: "p",
        text: "Google's help page on [adding or claiming your Business Profile](https://support.google.com/business/answer/2911778) gives the route: go to business.google.com/add, choose **Add your business to Google**, and follow the prompts. The on-screen prompts walk you through your business details: expect to enter your name, a category, whether customers can visit you or you travel to them, and how to reach you. Sign in with a Google Account the business will keep; using a shared business account rather than an employee's personal one saves trouble when people leave.",
      },
      { type: "h3", text: "If a profile exists but nobody manages it" },
      {
        type: "p",
        text: "Open the listing in Google Maps on a computer and select **Claim this business**, then **Manage now**. On a phone, open the profile, tap **About**, then **Claim this business**. You'll then go through verification.",
      },
      { type: "h3", text: "If someone else already manages it" },
      {
        type: "p",
        text: "This happens when a former employee, an old agency or a previous owner set it up. Google's page on [requesting ownership](https://support.google.com/business/answer/4566671) explains the process: start at business.google.com/add, find your business, and when Google says someone else may manage it, request access and fill in the form. The current owner has 3 days to respond. If they don't, you may be able to claim the profile from the confirmation email, though Google notes that option isn't always available. Service-area businesses without a storefront use a support contact form instead.",
      },
      { type: "h2", id: "verify", text: "Step 2: verify your business" },
      {
        type: "p",
        text: "Verification proves to Google that you actually run the business. Until it's done, you can't fully manage the profile, reply to reviews or count on your edits showing. According to Google's [verification help page](https://support.google.com/business/answer/7107242), the possible methods are:",
      },
      {
        type: "table",
        head: ["Method", "What happens"],
        rows: [
          ["Video recording", "You record a short continuous video on your phone showing your location, your business and that you manage it."],
          ["Live video call", "A Google support agent checks the same things with you live, during your business hours, while you're at the business."],
          ["Phone or text", "Google sends a code to the business phone number."],
          ["Email", "Google sends a code to an email address."],
          ["Mail", "Google mails a postcard with a code to the business address."],
        ],
      },
      {
        type: "p",
        text: "You don't get to pick. Google decides which methods you see based on your business type, location and other factors, and you can't change them. Reviews can take up to 5 business days. Many new profiles are offered video recording, so it's worth knowing what Google wants before you press record.",
      },
      { type: "h3", text: "How video verification works" },
      {
        type: "p",
        text: "Google's page on [verifying with a video](https://support.google.com/business/answer/14271705) says the video must be recorded and uploaded from a phone or tablet through your Business Profile, captured live (no pre-recorded clips), unedited, continuous and at least 30 seconds long. The steps:",
      },
      {
        type: "ol",
        items: [
          "Open your Business Profile on your phone and tap **Get verified**. Enter your phone number if asked.",
          "Tap **Business video**, then **Next**, and read the requirements. Allow camera, microphone and location access if prompted.",
          "Tap **Next**, then **Start recording**, and record in one take.",
          "Review the clip. Tap **Try again** if you missed something, or **Upload video**.",
        ],
      },
      {
        type: "p",
        text: "Plan the shot before you start. Google lists three things the video should show, and they differ by business type:",
      },
      {
        type: "table",
        head: ["Show", "Storefront or hybrid", "Service-area business"],
        rows: [
          ["Where you are", "Street signs, building number or neighboring businesses", "Street signs or landmarks near your business address"],
          ["That the business exists", "Your business name on permanent signage, matching the profile name", "Tools, equipment, products or branded clothing"],
          ["That you manage it", "Something only staff can do, such as opening the register or using the point-of-sale system", "Performing a service, unlocking a branded van, or a permit, invoice or utility bill in the business name"],
        ],
      },
      {
        type: "p",
        text: "Leave out bank, tax and ID numbers, private information and other people's faces. If Google rejects the video, select **Review issues** in your profile and record a new one that includes everything from the first video plus whatever was missing.",
      },
      {
        type: "callout",
        title: "Your name has to match what the camera sees",
        text: "Verification is where a keyword-stuffed name usually falls apart. If your profile says \"Rivera Plumbing Emergency Plumber Downtown\" but the van, the invoice and the sign say \"Rivera Plumbing\", the evidence doesn't match. Enter the real name from the start.",
      },
      { type: "h2", id: "name-category-location", text: "Step 3: name, categories, address and phone" },
      {
        type: "p",
        text: "These four fields matter most, both for who sees you and for staying within the rules.",
      },
      { type: "h3", text: "Business name" },
      {
        type: "p",
        text: "Use the name customers see on your sign, website, invoices and stationery, nothing more. Google's guidelines say including unnecessary information in the name isn't permitted and could result in suspension. That means no taglines, service descriptions, city names, phone numbers, hours or website addresses. If special characters or legal terms (like \"LLC\") are part of the name, Google may ask for real-world proof that you consistently use them.",
      },
      { type: "h3", text: "Categories" },
      {
        type: "p",
        text: "Your primary category tells Google what you are, and it's one of the most important choices on the profile. Google advises using as few categories as possible, as specific as possible, and choosing ones that complete the sentence \"this business IS a\" rather than \"this business HAS a\". A hair salon that sells shampoo is a hair salon, not a beauty supply store. Add secondary categories only for things that are genuinely a core part of the business, and don't use categories as keywords. If you can't find an exact match, pick the closest more general one.",
      },
      { type: "h3", text: "Address or service area" },
      {
        type: "p",
        text: "Storefronts enter the exact address where customers come, and Google expects permanent signage there. Service-area businesses remove the address from public view and set a service area instead. Google's page on [service areas](https://support.google.com/business/answer/9157481) explains the steps (**Edit profile → Location**, then **Edit** next to Service area) and the limits:",
      },
      {
        type: "ul",
        items: [
          "**Up to 20 service areas,** based on cities, ZIP codes or other named areas.",
          "**No radius.** You can't set it as a distance around your base.",
          "**About two hours' drive.** Google says the overall area shouldn't extend farther than about two hours of driving time from where you're based, though some businesses may justify more.",
          "**Be specific.** List the places you actually serve, not the whole state.",
        ],
      },
      { type: "h3", text: "Phone number" },
      {
        type: "p",
        text: "Use a number that reaches this business directly and that you control. Google prefers a local number over a central call-center line and doesn't accept premium-rate numbers. Use the same number on your website so the two match.",
      },
      { type: "h2", id: "hours-services-description", text: "Step 4: hours, services, description and attributes" },
      {
        type: "p",
        text: "Edits are made from your profile in Search (**Edit profile**) or in the Google Maps app (**Business → Edit profile**), signed in with the account that manages it. Google's page on [editing your profile](https://support.google.com/business/answer/3039617) notes that changes are reviewed before they go live.",
      },
      { type: "h3", text: "Hours" },
      {
        type: "p",
        text: "Enter the hours customers can actually reach you or walk in. Google's guidelines say some businesses shouldn't list hours at all, including those that operate only by appointment. Add special hours for holidays and short closures, and use \"temporarily closed\" for longer breaks. We cover both step by step in [how to post holiday hours on your website and Google](/blog/holiday-hours-website-google).",
      },
      { type: "h3", text: "Services and products" },
      {
        type: "p",
        text: "If the services editor is available for your category, list each service you offer in plain words, with a short description. Write the names the way customers search (\"water heater replacement\", not \"thermal solutions\"). Google says the services editor has limited availability, and the menu editor is only for food and drink businesses, so don't worry if you don't see one of them. Only list prices if you'll keep them current.",
      },
      { type: "h3", text: "Description" },
      {
        type: "p",
        text: "You get up to 750 characters. Google says to leave out URLs and HTML and to focus on the business rather than promotions, prices or sales. A simple formula works: what you do, who you do it for, where, and what makes you different, in that order. Put the most useful sentence first.",
      },
      {
        type: "code",
        lang: "text",
        code: "Rivera Plumbing is a family-run plumbing company serving homes and small\nbusinesses in Orange County since 2014. We repair leaks, unclog drains,\nreplace water heaters and handle bathroom and kitchen plumbing for\nremodels. Our licensed plumbers give a written quote before any work\nstarts, arrive in marked vans and clean up when the job is done. We work\nin English and Spanish.",
      },
      {
        type: "p",
        text: "That example (for a fictional company) is under 400 characters, mentions the area and services naturally once each, and makes no claims the business can't back up. Avoid stuffing it with city names and keywords; it reads badly and doesn't help.",
      },
      { type: "h3", text: "Attributes and opening date" },
      {
        type: "p",
        text: "Attributes are the small facts customers filter by: wheelchair accessible entrance, Wi-Fi, outdoor seating, online appointments, languages spoken and so on. Google lets you edit the factual ones; subjective ones come from customer feedback. Fill in everything that applies. If you're opening soon, you can add the month and year you open; Google shows it from 90 days before that date.",
      },
      { type: "h2", id: "photos-and-video", text: "Step 5: photos and a short video" },
      {
        type: "p",
        text: "Photos are what people look at when they compare three businesses in the map. Google's [photo guidelines](https://support.google.com/business/answer/6103862) ask for JPG or PNG files between 10 KB and 5 MB, with a recommended size of 720 by 720 pixels (250 by 250 minimum), in focus, well lit and without significant alterations or heavy filters. Videos can be up to 30 seconds, up to 75 MB, at 720p or higher.",
      },
      {
        type: "ul",
        items: [
          "**Logo:** a square version that reads well small.",
          "**Cover photo:** the one image that best represents you. Google may replace a low-quality cover with a customer's photo, so make it a good one.",
          "**Exterior:** what the front looks like, so people recognize it when they arrive. For service-area businesses, your van or crew on a job works instead.",
          "**Interior and products:** the space, the shelves, the dishes, the finished work.",
          "**Team:** real people, with their permission.",
          "**Before and after:** for trades and cleaning, the clearest proof of what you do.",
        ],
      },
      {
        type: "p",
        text: "Use your own photos, not stock images; they show what customers will actually get. A recent phone is enough. Our guide to [taking website photos with your phone](/blog/website-photos-with-your-phone) covers light, framing and editing, and the same photos work on your profile. Add a few new ones every month or two so the profile looks current.",
      },
      { type: "h2", id: "website-link-utm", text: "Step 6: link your website, with UTM tags" },
      {
        type: "p",
        text: "Many people tap through to your website before they call or visit, so the link matters twice: it has to go somewhere useful, and you want to know how many people it sends. Google's guidelines say the website should represent your business location, and you shouldn't use links that redirect or \"refer\" people to landing pages. Point it straight at your own homepage, or the location page if you have several.",
      },
      {
        type: "p",
        text: "Without tags, visits from your profile usually blend into ordinary Google traffic in Analytics. Adding UTM parameters separates them. Google Analytics' help page on [UTM parameters](https://support.google.com/analytics/answer/10917952) says to always include utm_source, utm_medium and utm_campaign, and points to its Campaign URL Builder. For example:",
      },
      {
        type: "code",
        lang: "text",
        code: "https://riveraplumbing.example.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp-listing",
      },
      {
        type: "ul",
        items: [
          "**Keep utm_medium as organic.** In GA4's [default channel groups](https://support.google.com/analytics/answer/9756891), a medium of exactly \"organic\" counts as Organic Search, so your profile traffic stays in the right channel while the campaign name tells it apart.",
          "**Use lowercase and be consistent.** UTM values are case sensitive, so \"GBP-listing\" and \"gbp-listing\" show up as two campaigns.",
          "**Tag the other links too,** such as the appointment link, with a different campaign name (for example gbp-booking).",
        ],
      },
      {
        type: "p",
        text: "You'll find these visits under **Reports → Acquisition → Traffic acquisition** in GA4, by switching the table to Session campaign. If Analytics is new to you, our [Google Analytics 4 guide](/blog/google-analytics-4-guide) explains the reports. And make sure the page you link to loads fast on a phone and shows the same name, phone and hours as the profile; if your site isn't appearing on Google at all, start with [why your website isn't showing on Google](/blog/website-not-showing-on-google).",
      },
      { type: "h2", id: "posts-reviews-messaging", text: "Step 7: posts, reviews and how customers contact you" },
      { type: "h3", text: "Posts" },
      {
        type: "p",
        text: "Business Profile [posts](https://support.google.com/business/answer/7342169) come in three types: updates, offers and events. Create one from your profile with **Posts → Add post**. You can schedule posts and set them to repeat weekly or monthly. Two details from Google's help page: posts older than six months are archived unless they have a date range, and posts with a phone number in the description may be rejected, so leave the number to your profile's call button. A short post every couple of weeks (a finished project, a seasonal tip, a schedule change) shows people the business is active.",
      },
      { type: "h3", text: "Reviews" },
      {
        type: "p",
        text: "Reviews are the part of the profile customers trust most, and they need a routine: get your review link, ask every customer, reply to every review. Our guide on [how to get more Google reviews](/blog/how-to-get-more-google-reviews) has the steps, message templates, reply examples and the rules Google and the FTC enforce, so we won't repeat them here. The one rule to remember now: never offer anything in exchange for a review.",
      },
      { type: "h3", text: "Chat and Q&A: what changed" },
      {
        type: "p",
        text: "Older guides tell you to turn on messaging and seed your Q&A section. Both have changed. Google [ended Business Profile chat](https://support.google.com/business/answer/14919062) on July 31, 2024, along with call history and quote requests through the profile; Google suggests showing your phone number, and some eligible accounts can let customers reach them by text message or [WhatsApp](/whatsapp-automation). Google also [discontinued the Q&A API](https://developers.google.com/my-business/content/sunset-dates) used by management tools on November 3, 2025, and the questions-and-answers section may not appear on your profile at all.",
      },
      {
        type: "p",
        text: "The practical answer is to put your common questions on your own website, in an FAQ or on your service pages, where you control the answers and Google can read them. A chat window on your site catches the questions people would have asked on Google; see [how to add a chatbot to your website](/blog/add-a-chatbot-to-your-website). Clear, consistent facts on your site and profile also help AI assistants describe you correctly, which we cover in [getting recommended by ChatGPT and AI search](/blog/get-recommended-by-chatgpt-and-ai-search).",
      },
      { type: "h2", id: "suspension", text: "Mistakes that get profiles suspended" },
      {
        type: "p",
        text: "Google [may suspend profiles](https://support.google.com/business/answer/4569145) that don't follow its guidelines. A suspended profile drops out of the map, which for many local businesses means the phone goes quiet. These are the common causes, all from Google's [guidelines](https://support.google.com/business/answer/3038177):",
      },
      {
        type: "table",
        head: ["Mistake", "Why it's a problem"],
        rows: [
          ["Keywords in the business name", "\"Unnecessary information\" in the name isn't permitted and can lead to suspension. Use your real-world name only."],
          ["Virtual office or rented mailbox address", "An address you don't operate from isn't eligible; P.O. boxes and remote mailboxes aren't acceptable."],
          ["Showing a home address as a service-area business", "Service-area businesses should hide the address and list the areas they serve."],
          ["Several profiles for one business", "A business without a storefront gets one service-area profile, not one per city."],
          ["Categories used as keywords", "Categories should say what the business is, not list everything it offers."],
          ["A tracking or redirect domain as the website", "The link should go to a site that represents your business, not a page that redirects or refers elsewhere."],
          ["A phone number you don't control", "The number must connect to your business and be under your direct control; premium numbers aren't allowed."],
        ],
      },
      {
        type: "p",
        text: "If it happens anyway, don't panic and don't start over. Google says not to create a new profile for the same business. Use the Business Profile appeals tool, select the profile and the decision, and attach evidence such as a business license, registration, tax certificate or utility bill whose name and address match the profile. Fix whatever broke the rules before you appeal, because Google says an appeal can only be submitted once (an additional review may be possible with new evidence).",
      },
      {
        type: "quote",
        text: "A profile that tells the plain truth about your business is slower to \"optimize\" and much harder to lose.",
      },
      { type: "h2", id: "upkeep-routine", text: "Keeping your profile up to date" },
      {
        type: "p",
        text: "A profile isn't something you finish. Google, customers and other people can suggest edits, and hours or services drift out of date. A light routine keeps it accurate:",
      },
      {
        type: "table",
        head: ["How often", "What to do"],
        rows: [
          ["Every week", "Reply to new reviews. Check for suggested edits to your name, hours or address and correct anything wrong."],
          ["Every two weeks", "Publish a short post: recent work, a tip, an event or a schedule change."],
          ["Every month", "Add a few new photos. Check your website traffic from the gbp-listing campaign in GA4."],
          ["Before holidays", "Set special hours, or mark the business temporarily closed for longer breaks."],
          ["When anything changes", "Update phone, hours, services or address on the profile and your website the same day."],
        ],
      },
      {
        type: "p",
        text: "Your profile and your website work as a pair. The profile gets you seen in the map; the website convinces people and appears in regular results. For the website side of ranking, see [how to rank on Google](/blog/how-to-rank-on-google), and make sure your site has the [pages every small business website needs](/blog/pages-every-small-business-website-needs), especially a contact page with the same details as your profile.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is a Google Business Profile free?" },
      {
        type: "p",
        text: "Yes. Creating, verifying and managing a profile costs nothing. Be cautious with anyone who calls claiming to be from Google and asking for payment to keep your listing active.",
      },
      { type: "h3", text: "Can I have a profile if I work from home?" },
      {
        type: "p",
        text: "Yes, if you meet customers in person, usually by going to them. Set it up as a service-area business, hide your address and list the areas you serve. If customers come to your home office, you can show the address, but Google expects signage there.",
      },
      { type: "h3", text: "Why can't I choose postcard or phone verification?" },
      {
        type: "p",
        text: "Google decides which verification methods each business sees, and you can't change them. If you're offered only video, plan the recording with the checklist above. If a video is rejected, Google tells you what was missing so you can record again.",
      },
      { type: "h3", text: "Can I put my city or main service in the business name?" },
      {
        type: "p",
        text: "Only if it's genuinely part of your legal and real-world name, on your sign and documents. Adding it just for search is against Google's guidelines and a common reason for suspension.",
      },
      { type: "h3", text: "How long until my profile shows up?" },
      {
        type: "p",
        text: "Verification reviews can take up to 5 business days, and Google says approved edits such as a service area change can take up to 48 hours to appear. Where you rank once you're live depends on relevance, distance and prominence, which our local SEO guide explains.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Today: search for your business on Google Maps, claim or create the profile and start verification. This week: fill in every section, add ten real photos and link your website with UTM tags. Then build the review habit with [how to get more Google reviews](/blog/how-to-get-more-google-reviews) and read the [local SEO guide](/blog/local-seo-guide) for listings beyond Google. If you're just getting started, [how to get your first 100 customers](/blog/get-your-first-100-customers) shows where the profile fits in.",
      },
      {
        type: "p",
        text: "Need a website for the profile to point to? Our [website design](/website-design) team builds sites with clear service and contact pages. Would you rather hand off the profile itself? Local SEO and Google Business Profile optimization come with every one of our [marketing plans](/marketing).",
      },
    ],
  },
];
