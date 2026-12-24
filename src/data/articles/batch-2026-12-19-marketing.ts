/**
 * One article published 2026-12-19 (Marketing).
 *
 *   · how-to-get-more-google-reviews
 *                         "how to get more google reviews", "google review
 *                         link", "how to ask customers for reviews", "review
 *                         request text template", "google review QR code",
 *                         "is review gating allowed", "FTC fake review rule"
 *                         (all estimated, volumes not verified). The question
 *                         is the first H2 and is answered in its first two
 *                         sentences. Covers getting the review link and QR
 *                         code from Google Business Profile, when and where to
 *                         ask (text and email templates written for this
 *                         article, counter QR, receipts, website), replying to
 *                         every review including negative ones, reporting
 *                         reviews that break policy, what Google prohibits,
 *                         what the 2024 FTC rule covers, and showing reviews
 *                         on your own website.
 *
 * Linked, not repeated:
 *   - local-seo-guide (how local ranking works, profile setup, NAP, citations;
 *     it already summarises the review rules in one section)
 *   - get-your-first-100-customers (where the first customers come from)
 *   - get-leads-without-angi-or-homeadvisor (reviews as one owned lead channel)
 *   - how-to-rank-on-google (organic ranking beyond the map pack)
 *   - email-marketing-for-small-business (follow-up email, consent)
 *
 * External facts, checked 2026-12-19:
 *   - Google Business Profile Help, "Create a Google link or QR code to
 *     request reviews" (support.google.com/business/answer/16816815): go to
 *     your Business Profile, select Read Reviews, then Get more reviews; Copy
 *     the link or right-click the QR code and Save image as. Review QR codes
 *     "can only be generated on a computer browser, not on mobile devices."
 *     Requests can be shared by email, WhatsApp or Facebook post.
 *   - "Tips to get more Google reviews" (support.google.com/business/answer/
 *     3474122 and 7035772): customers must be signed in to a Google Account
 *     to leave a review (can use a non-Gmail address); offering free or
 *     discounted goods or services in exchange for reviews, review changes or
 *     removal of negative reviews is "strictly prohibited"; don't send the
 *     same thank-you to everyone; never share a reviewer's private
 *     information or engage in personal attacks; respond in a timely manner;
 *     flag reviews that violate policy.
 *   - "Read & reply to reviews" (support.google.com/business/answer/3474050):
 *     Read reviews > Reply icon > Reply; business must be verified to reply;
 *     replies are checked against policy (usually up to 10 minutes,
 *     occasionally up to 30 days); reply shows as from the business; the
 *     reviewer is notified and can still change the review; replies can be
 *     edited or deleted.
 *   - "Report inappropriate reviews" (support.google.com/business/answer/
 *     4596773): Read reviews > Report > reason > Send report, or the Reviews
 *     Management Tool; only policy-violating reviews are removed; one-time
 *     appeal if a report is rejected.
 *   - Google Maps user-contributed content policy (support.google.com/
 *     contributionpolicy/answer/7400114): fake engagement includes reviews
 *     "paid for, directly or in kind" and offering "incentives – such as
 *     payment, discounts, free goods and/or services"; conflict of interest
 *     "may include current or former employment"; merchants must not
 *     "Discourage or prohibit negative reviews, or selectively solicit
 *     positive reviews from customers"; "merchants should not require or
 *     pressure users to leave ratings or write reviews while on the premises";
 *     staff must not be told to solicit a certain number of reviews or
 *     reviews with specific content; no posting on a competitor's listing.
 *   - FTC press release 2024-08-14 and FTC "Consumer Reviews and Testimonials
 *     Rule: Questions and Answers": rule (16 CFR Part 465) in effect since
 *     October 21, 2024; bans fake/false reviews incl. AI-generated, buying
 *     reviews conditioned on a particular sentiment, undisclosed insider
 *     reviews (officers, managers, employees, agents), company-controlled
 *     "independent" review sites, review suppression by unfounded legal
 *     threats, intimidation or false accusations, and claiming displayed
 *     reviews represent all or most reviews when negative ones were
 *     suppressed; fake social media indicators; courts can impose civil
 *     penalties for knowing violations. The Q&A says the rule itself does not
 *     specifically ban selective solicitation or sentiment-neutral incentives,
 *     but either can still violate the FTC Act (undisclosed incentives,
 *     non-representative reviews). No dollar penalty quoted, since the Q&A
 *     gives none and the inflation-adjusted figure changes yearly.
 *   - Google Search review snippet guidelines (developers.google.com/search/
 *     docs/appearance/structured-data/review-snippet): LocalBusiness and
 *     Organization pages are ineligible for star review rich results when the
 *     business controls the reviews about itself, including via an embedded
 *     third-party widget; don't aggregate reviews from other websites.
 *
 * Serverlys facts: /marketing (src/app/(en)/marketing/_content.tsx) says
 * local SEO and Google Business Profile optimization come with every
 * marketing plan. No plan details or prices quoted, so no screenshot.
 * /website-design route exists in src/app/(en).
 *
 * No price quoted / no competitor disparaged / no invented stats.
 */
import type { Article } from "./types";

export const batch20261219Marketing: readonly Article[] = [
  {
    slug: "how-to-get-more-google-reviews",
    title: "How to get more Google reviews (without breaking the rules)",
    seoTitle: "How to Get More Google Reviews (Within the Rules)",
    description:
      "Get your Google review link and QR code, ask at the right moment with ready-to-use templates, reply to every review and avoid what Google and the FTC ban.",
    category: "Marketing",
    published: "2026-12-19",
    body: [
      {
        type: "p",
        text: "When someone searches for a plumber, a dentist or a bakery nearby, the reviews on your Google Business Profile are often the first thing they read about you. Most happy customers never leave one on their own, not because they don't want to help, but because nobody asked and finding the review form takes effort.",
      },
      {
        type: "p",
        text: "This guide shows you how to fix that with a simple routine: get your direct review link, ask every customer at the right moment, make it easy wherever they meet you, and reply to what they write. It also covers the rules, because a few common tactics (discounts for reviews, asking only happy customers, staff reviews) can get reviews removed and, in the U.S., break federal law.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Copy your review link from your Business Profile (Read reviews, then Get more reviews), and send it to every customer by text or email right after the job. Add a QR code at the counter and on receipts, and a \"Review us on Google\" link on your website. Reply to every review, good and bad, calmly and without private details. Never offer anything in exchange for a review, never ask only the customers you think are happy, and never post reviews yourself or through staff, friends or paid services.",
      },
      { type: "h2", id: "how-to-get-more-reviews", text: "How do you get more Google reviews?" },
      {
        type: "p",
        text: "You get more Google reviews by asking every customer, soon after you've served them, with a direct link that opens the review form. That one habit, repeated for every job and every sale, does more than any tool or trick.",
      },
      {
        type: "p",
        text: "The rest of this guide is about making that habit easy to keep:",
      },
      {
        type: "ol",
        items: [
          "**Get your review link and QR code** from your Business Profile.",
          "**Ask at the right moment,** with a short text or email you send to everyone.",
          "**Put the link where customers already look:** counter, receipts, invoices, website, email signature.",
          "**Reply to every review** so future customers see you listen.",
          "**Stay inside the rules** so the reviews you earn stay up.",
        ],
      },
      {
        type: "p",
        text: "If you haven't claimed and verified your profile yet, start with our [local SEO guide](/blog/local-seo-guide), which covers setup, categories and why reviews matter for local ranking. You need a verified profile before you can reply to reviews.",
      },
      { type: "h2", id: "get-your-review-link", text: "Step 1: get your Google review link and QR code" },
      {
        type: "p",
        text: "Google gives every Business Profile a link that takes customers straight to the review form, and a QR code for the same link. According to Google's help page on [creating a review link or QR code](https://support.google.com/business/answer/16816815), the steps on a computer are:",
      },
      {
        type: "ol",
        items: [
          "Sign in with the Google Account that manages your profile and open your Business Profile (searching Google for `my business` brings it up).",
          "Select **Read reviews**.",
          "Select **Get more reviews**.",
          "Select **Copy** to copy the review link, or right-click the QR code and choose **Save image as** to download it.",
        ],
      },
      {
        type: "p",
        text: "Google notes that review QR codes can only be generated in a computer browser, not on a phone, so do this step at a desk once and save both the link and the image somewhere you'll find them. Menu names change from time to time; if yours look different, the help page above has the current wording.",
      },
      {
        type: "callout",
        title: "Tip: a short link on your own domain",
        text: "The link Google gives you is long and means nothing to customers. If you have a website, you can create a redirect such as `yourbusiness.com/review` that forwards to it. It's easier to say out loud, looks trustworthy in a text message, and if Google ever changes the link you only update the redirect, not every printed card. Use that short link in your QR code too.",
      },
      {
        type: "p",
        text: "One thing customers need to know: they must be signed in to a Google Account to leave a review. Google's [review tips](https://support.google.com/business/answer/3474122) point out that the account doesn't have to be Gmail; people can create one with any email address.",
      },
      { type: "h2", id: "when-and-how-to-ask", text: "Step 2: ask at the right moment" },
      {
        type: "p",
        text: "The best time to ask is right after you've delivered what you promised: the job is finished, the order has arrived, the appointment went well. The experience is fresh, the customer is still thinking about you, and writing two sentences takes a minute. A week later, most people have moved on.",
      },
      {
        type: "ul",
        items: [
          "**Service businesses:** send the request the same day the job is done, ideally within a few hours.",
          "**Stores and restaurants:** a QR code at the counter or on the receipt, plus an email after online orders arrive.",
          "**Appointments (clinics, salons, studios):** a text or email the same afternoon.",
          "**Long projects:** ask at handover, when the result is in front of the client, not halfway through.",
        ],
      },
      {
        type: "p",
        text: "Ask **every** customer, not just the ones who seemed delighted. That isn't only good manners: Google's policy forbids selectively asking for positive reviews, which is covered in the rules section below. Send one polite reminder a few days later if they haven't reviewed, then stop.",
      },
      { type: "h3", text: "Text message template" },
      {
        type: "code",
        lang: "text",
        code: "Hi Maria, thanks for choosing Brightside Plumbing today!\nIf you have a minute, would you share how it went on Google?\nIt really helps other people in the area find us.\nbrightside.example.com/review\nThanks, Luis",
      },
      { type: "h3", text: "Email template" },
      {
        type: "code",
        lang: "text",
        code: "Subject: How did we do today?\n\nHi Maria,\n\nThank you for having us out to fix your water heater today.\nWe hope everything is running smoothly.\n\nWould you take a minute to share your experience on Google?\nHonest feedback, good or bad, helps us improve and helps your\nneighbors decide who to call.\n\nLeave a review: brightside.example.com/review\n\nIf anything isn't right, just reply to this email and we'll\nsort it out.\n\nLuis\nBrightside Plumbing",
      },
      {
        type: "p",
        text: "Notice what these templates do and don't say. They ask for an honest review, not a five-star one. They don't promise anything in return. And they offer a way to raise a problem directly without making it a condition or a replacement for the review link, so everyone gets the same link whatever their experience.",
      },
      { type: "h3", text: "Asking in person" },
      {
        type: "p",
        text: "A friendly sentence at the end of a visit works well: \"If you were happy with today, a Google review would really help us. There's a code on your receipt.\" Then leave it there. Google's policy says businesses shouldn't require or pressure people to write reviews while they're on the premises, so don't hand over a tablet and wait, or make it part of checkout.",
      },
      { type: "h2", id: "where-to-put-your-link", text: "Step 3: put the link where customers already look" },
      {
        type: "p",
        text: "A personal ask brings the most reviews, but every extra place the link appears catches people you didn't get to ask.",
      },
      {
        type: "table",
        head: ["Where", "How"],
        rows: [
          ["Counter or reception", "A small printed card or stand with the QR code and one line: \"Tell us how we did on Google.\""],
          ["Receipts and invoices", "A footer line with your short review link and the QR code. Works for paper and PDF invoices."],
          ["Thank-you and order emails", "One line and a link near the end, after the information the customer actually needs."],
          ["Your website", "A \"Review us on Google\" link on your contact page, footer or order-confirmation page."],
          ["Email signature", "A small text link under your name, for businesses that email customers a lot."],
          ["Business cards and leave-behinds", "The QR code on the back, for trades that leave paperwork after a visit."],
          ["Chat and messaging", "Send the link at the end of a resolved support chat or [WhatsApp conversation](/whatsapp-automation)."],
        ],
      },
      {
        type: "p",
        text: "If you also send newsletters, a review link in your welcome email fits naturally; our guide to [email marketing for small business](/blog/email-marketing-for-small-business) covers that sequence and the consent rules.",
      },
      { type: "h2", id: "reply-to-every-review", text: "Step 4: reply to every review, including the bad ones" },
      {
        type: "p",
        text: "Replies are read by the reviewer and by everyone deciding whether to hire you. Google's help page on [reading and replying to reviews](https://support.google.com/business/answer/3474050) gives the steps: open your Business Profile, select **Read reviews**, choose the reply icon next to a review, type your reply and select **Reply**. Your business must be verified. Google checks replies against its policies before they appear, usually within minutes, and the reviewer gets a notification. You can edit or delete a reply later the same way.",
      },
      { type: "h3", text: "Replying to positive reviews" },
      {
        type: "p",
        text: "Keep it short, personal and specific. Google itself suggests not sending the same thank-you to everyone. Mention what they mentioned, and skip sales pitches and keyword stuffing.",
      },
      {
        type: "quote",
        text: "Thank you, Maria! Glad the new water heater is running well and that the quote was clear. Call us any time.",
      },
      { type: "h3", text: "Replying to negative reviews" },
      {
        type: "p",
        text: "A calm, useful reply to a critical review often does more for your reputation than another five stars. Future customers aren't looking for a perfect record; they want to see how you handle problems.",
      },
      {
        type: "ol",
        items: [
          "**Wait until you're calm,** but reply within a day or two. Google recommends responding in a timely manner.",
          "**Thank them and acknowledge the problem** without arguing about details in public.",
          "**Apologize where it's deserved** and say what you've changed, if anything.",
          "**Offer to continue privately,** with an email address, so you can fix it.",
          "**Never share private information** about the customer or their job, and never make it personal. Google's tips say this explicitly.",
        ],
      },
      {
        type: "quote",
        text: "Sorry about the wait, Dan, and thanks for telling us. A one-hour delay isn't okay; we now text customers when the technician is on the way. If there's anything else we can do, email us at hello@brightside.example.com.",
      },
      {
        type: "p",
        text: "Never offer a refund or discount in exchange for changing or removing a review. Google treats that as a prohibited incentive. Fix the problem because it's the right thing to do; if the customer then chooses to update their review, that's their decision.",
      },
      { type: "h3", text: "Reviews that break Google's rules" },
      {
        type: "p",
        text: "If a review is spam, off-topic, hateful, from someone who was never a customer or posted by a competitor, you can report it. Google's help page on [reporting inappropriate reviews](https://support.google.com/business/answer/4596773) explains how: select **Read reviews**, choose **Report** next to the review, pick the reason and send the report, or use the Reviews Management Tool to track its status. Only reviews that violate policy are removed, not ones that are simply negative, and you get one appeal if a report is rejected. Reply politely in the meantime; a reply is visible straight away, a removal may take time.",
      },
      { type: "h2", id: "what-google-does-not-allow", text: "What Google doesn't allow" },
      {
        type: "p",
        text: "These rules come from Google's [Maps user-contributed content policy](https://support.google.com/contributionpolicy/answer/7400114) and its review tips. Breaking them can get reviews removed and can lead to restrictions on your profile.",
      },
      {
        type: "table",
        head: ["Not allowed", "What it looks like in practice"],
        rows: [
          ["Incentives", "Discounts, free items, gift cards, raffle entries or payment in exchange for a review, or for changing or removing a negative one. Google calls this \"strictly prohibited\"."],
          ["Review gating (selective solicitation)", "Asking only customers you expect to be happy, or a \"Were you happy? Yes, go to Google; No, tell us privately\" flow that keeps unhappy customers away from the review form."],
          ["Discouraging negative reviews", "Asking customers not to post negative reviews, or making it harder for them than for happy ones."],
          ["Conflict of interest", "Reviews from current or former employees, owners, family members, or about competitors."],
          ["Fake reviews", "Reviews from people who weren't customers, bought reviews, review exchanges with other businesses, or reviews you write yourself."],
          ["Pressure on the premises", "Requiring or pressuring customers to write a review while they're at your business."],
          ["Staff quotas or scripts", "Telling staff to collect a certain number of reviews, or to ask for reviews that say specific things."],
        ],
      },
      {
        type: "p",
        text: "Staff can, and should, ask customers for reviews. The problem is quotas and scripted content, plus staff writing reviews themselves.",
      },
      { type: "h2", id: "ftc-fake-review-rule", text: "The U.S. FTC rule on fake reviews" },
      {
        type: "p",
        text: "In the United States, fake reviews are also a legal issue. The Federal Trade Commission's [Rule on the Use of Consumer Reviews and Testimonials](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials) was announced in August 2024 and took effect on October 21, 2024. It lets the FTC seek civil penalties against businesses that knowingly break it. In plain terms, it bans:",
      },
      {
        type: "ul",
        items: [
          "**Fake or false reviews and testimonials,** including ones from people who don't exist or never used the business, and AI-generated reviews. Writing, buying, selling or sharing them is covered when you knew or should have known they were fake.",
          "**Buying reviews with a particular sentiment:** any payment or reward conditioned, openly or implicitly, on a positive (or a competitor's negative) review.",
          "**Undisclosed insider reviews:** reviews by officers, managers, employees or agents that don't clearly disclose the connection.",
          "**Fake \"independent\" review sites** that the business actually controls.",
          "**Review suppression:** unfounded legal threats, intimidation or false accusations to stop or remove negative reviews, or claiming the reviews you show are all or most of your reviews when negative ones were held back.",
          "**Fake social media indicators,** such as bought followers or views used to look more influential.",
        ],
      },
      {
        type: "p",
        text: "The FTC's [questions and answers on the rule](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) adds two useful points. The rule itself doesn't specifically ban asking only happy customers, or offering a reward that isn't tied to a positive review, but either can still be deceptive under the broader FTC Act, for example if an incentive isn't disclosed or the reviews you show aren't representative. And Google's own policy is stricter: on Google, both are prohibited regardless. The simple rule that satisfies both: ask everyone, offer nothing, post nothing yourself.",
      },
      {
        type: "callout",
        title: "This isn't legal advice",
        text: "This section summarizes the FTC's published rule and guidance as of December 2026. If you run a review or referral program with rewards, or operate outside the U.S., check the current rules where you do business or talk to a lawyer.",
      },
      { type: "h2", id: "show-reviews-on-your-website", text: "Showing your reviews on your website" },
      {
        type: "p",
        text: "Reviews build trust on your own site too, especially on service, pricing and contact pages where people are deciding. A few honest ways to do it:",
      },
      {
        type: "ul",
        items: [
          "**Quote a few real reviews word for word,** with the reviewer's first name or initial, the date and \"Google review\" as the source. Don't edit the wording to sound better.",
          "**Link to your full profile** (\"Read all our reviews on Google\") so visitors can check for themselves. That link does more for credibility than any badge.",
          "**Keep it representative.** The FTC warns that showing non-representative reviews can be deceptive, and its rule bans claiming your displayed reviews are all or most of them when negative ones were suppressed.",
          "**Place reviews near decisions:** next to the booking button, on the quote form, under each service.",
          "**If you use a review widget,** pick one that follows Google's terms, shows the source and doesn't slow your page; check its effect on loading speed.",
        ],
      },
      {
        type: "p",
        text: "One technical note: adding review star markup (structured data) to your own pages won't get you stars in Google's search results. Google's [review snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) say pages about a local business or organization are ineligible for star results when the business controls the reviews about itself, including through an embedded third-party widget, and that you shouldn't aggregate reviews from other websites. Show reviews for people, not for search snippets.",
      },
      {
        type: "p",
        text: "If your site doesn't have a good place for reviews yet, our [website design](/website-design) team builds service pages with room for real reviews and a clear booking path.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How many Google reviews do I need?" },
      {
        type: "p",
        text: "There's no magic number Google publishes. What helps is a steady flow of recent, genuine reviews, because people notice when the newest review is a year old. Aim to ask every customer and keep asking; the total takes care of itself.",
      },
      { type: "h3", text: "Can I offer a discount or a prize draw for reviews?" },
      {
        type: "p",
        text: "Not for Google reviews. Google prohibits offering discounts, free goods or services, payment or any other incentive in exchange for a review, even if you don't ask for a positive one. Thank customers for their business instead, and keep any loyalty rewards completely separate from reviews.",
      },
      { type: "h3", text: "Can I ask happy customers first and send unhappy ones to a feedback form?" },
      {
        type: "p",
        text: "No. Filtering customers before deciding who gets the Google link is review gating, which Google's policy forbids. You can offer a private way to raise a problem, but every customer must get the same review link whatever their answer.",
      },
      { type: "h3", text: "Can my employees or family leave reviews?" },
      {
        type: "p",
        text: "Not on your Google profile. Google treats current and former employees and family as a conflict of interest, and the FTC rule bans undisclosed insider reviews. They can ask customers for reviews; they shouldn't write them.",
      },
      { type: "h3", text: "Can I get a negative review removed?" },
      {
        type: "p",
        text: "Only if it breaks Google's policies (spam, fake, off-topic, offensive, conflict of interest). Report it from your profile or the Reviews Management Tool. A review that's simply critical stays up, so reply calmly and fix the problem; never threaten the reviewer or offer something in exchange for removing it.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Copy your review link today, set up a short redirect if you have a website, and save the text template in your phone. Then send it to every customer from this week on. Reviews are one piece of being found locally; for the rest, see our [local SEO guide](/blog/local-seo-guide) and [how to rank on Google](/blog/how-to-rank-on-google). If you're still building your customer base, start with [getting your first 100 customers](/blog/get-your-first-100-customers), and if you depend on lead marketplaces, read [how to get leads without Angi or HomeAdvisor](/blog/get-leads-without-angi-or-homeadvisor).",
      },
      {
        type: "p",
        text: "Would you rather have help? Our [marketing plans](/marketing) include local SEO and Google Business Profile optimization on every plan.",
      },
    ],
  },
];
