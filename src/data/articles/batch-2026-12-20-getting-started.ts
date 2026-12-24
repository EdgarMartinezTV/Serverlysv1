/**
 * One article published 2026-12-20 (Getting started).
 *
 *   · holiday-hours-website-google
 *                         "holiday hours google", "how to add holiday hours
 *                         to google", "google business profile special
 *                         hours", "holiday hours sign", "closed for the
 *                         holidays message", "holiday hours website banner",
 *                         "openinghoursspecification holiday" (estimated
 *                         targets, volumes not verified). The question is the
 *                         first H2 and is answered in its first two
 *                         sentences. Timely: Christmas Day 2026 and New
 *                         Year's Day 2027 both fall on a Friday, so many
 *                         small businesses run two short weeks in a row.
 *                         Covers: Google Business Profile special hours vs
 *                         temporarily closed, a profile update post, Apple
 *                         Business, other listings, the website banner and
 *                         contact page, schema.org markup with validFrom /
 *                         validThrough, email auto-reply, website chat,
 *                         social posts, what to say when closed for days,
 *                         and putting everything back afterwards.
 *
 * Linked, not repeated:
 *   - year-end-website-checklist (its section 7 is the three-bullet version
 *     of this article; this is the full how-to),
 *   - local-seo-guide (Business Profile basics, NAP consistency),
 *   - how-to-get-more-google-reviews (what to do with the quiet week),
 *   - pages-every-small-business-website-needs (contact page),
 *   - add-a-chatbot-to-your-website, setup-business-email,
 *   - tutorial set-up-an-autoresponder (the cPanel screens step by step).
 *
 * External facts (checked 2026-12-20):
 *   - Christmas Day 2026 = Friday Dec 25; New Year's Day 2027 = Friday Jan 1:
 *     opm.gov/policy-data-oversight/pay-leave/federal-holidays/
 *   - GBP special hours: Edit profile -> Hours (Business information ->
 *     Hours), Edit next to Special hours, accept a suggested date or add one,
 *     Closed box or enter hours, Save; requires "Open with main hours"; a set
 *     can't exceed 24 hours (split past midnight); Google suggests confirming
 *     hours for official holidays even if unchanged; up to 6 days closed:
 *     support.google.com/business/answer/6303076
 *   - More hours (senior, delivery, takeout hours), confirmation message /
 *     post may appear after hours change: support.google.com/business/answer/15300403
 *   - Temporarily closed for more than 7 days / off-season / indefinitely,
 *     special hours for 7 days or less; steps; "For broad queries,
 *     temporarily-closed businesses can rank after open businesses":
 *     support.google.com/business/answer/15300196 ; reopen:
 *     support.google.com/business/answer/15300571
 *     (The two Google pages say "up to 6 days" and "7 days or less"; the
 *     article says "up to about a week" and "more than a week".)
 *   - GBP posts: Updates / Offers / Events, Posts -> Add post, can schedule,
 *     archived after six months unless a date range is set:
 *     support.google.com/business/answer/7342169
 *   - Apple Business (formerly Apple Business Connect): temporary hours incl.
 *     holiday open / holiday closed hours, place card hours should match the
 *     official website: support.apple.com/guide/business/configure-location-attributes-abcbdc543423/web
 *   - schema.org OpeningHoursSpecification validFrom / validThrough, Place
 *     specialOpeningHoursSpecification: schema.org/OpeningHoursSpecification
 *   - Closed all day = opens and closes "00:00" with validFrom/validThrough;
 *     no guarantee structured data shows: developers.google.com/search/docs/appearance/structured-data/local-business
 *   NOT used (not verifiable on a primary source): Bing Places steps and its
 *   "hours may vary" banner, any Google "holiday hours reminder" email, how
 *   long Google takes to show changes.
 *
 * Serverlys facts and where they come from:
 *   - cPanel Autoresponders with start/stop dates: src/data/tutorials/email.ts
 *     (set-up-an-autoresponder, products /business-email).
 *   - Business email with webmail / IMAP / phone apps: src/app/(en)/business-email/page.tsx.
 *   - ConvoAI Essentials (website chat) included with every hosting plan;
 *     you give the agent your content: src/data/faqs.ts.
 *   - Support = email + ConvoAI chat via /support; no phone number.
 * No price quoted, no competitor named, no invented stats.
 */
import type { Article } from "./types";

export const batch20261220GettingStarted: readonly Article[] = [
  {
    slug: "holiday-hours-website-google",
    title: "Holiday hours: how to post them on your website and Google so nobody finds a locked door",
    seoTitle: "How to post holiday hours on your website and Google",
    description:
      "Set holiday hours on Google Business Profile, your website, email and chat before Christmas and New Year's, then switch everything back without missing a spot.",
    category: "Getting started",
    published: "2026-12-20",
    body: [
      {
        type: "p",
        text: "This year both big holidays land on a Friday. According to the [federal holiday calendar](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/), Christmas Day is **Friday, December 25, 2026** and New Year's Day is **Friday, January 1, 2027**. That means Christmas Eve and New Year's Eve are both Thursdays, and a lot of small businesses will close early, close for a long weekend, or close for the whole week in between.",
      },
      {
        type: "p",
        text: "Your customers will not know any of that unless you tell them, in every place they look. The usual failure is not that the owner forgot. It is that the hours were changed in one place, say a sign on the door, while Google, the website and the email auto-reply still said \"open\". This guide covers each place, in the order that matters, with the exact words to use and a reminder to switch it all back.",
      },
      {
        type: "h2",
        id: "how-to-post-holiday-hours",
        text: "How do you post holiday hours so customers actually see them?",
      },
      {
        type: "p",
        text: "Set **special hours** on your Google Business Profile for each day that is different, then put the same dates in a banner on your website, on your contact page, in your email auto-reply and in your chat assistant. Use exact dates, not \"over the holidays\", and say when you are back.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "1) Google Business Profile: add special hours for December 24, 25, 31 and January 1, plus any other days you change. 2) Closed more than a week? Use \"Temporarily closed\" instead. 3) Website: a dated banner on every page and the same dates on the contact page. 4) Email: an auto-reply with a stop date. 5) Chat: tell your assistant the new hours. 6) Social: one post now, one reminder the day before. 7) Put a date in your calendar to check that everything went back to normal.",
      },
      {
        type: "h2",
        id: "decide-your-hours",
        text: "Step 1: write your holiday hours down once",
      },
      {
        type: "p",
        text: "Before you touch any settings, write one short list of every day that is different. Copy and paste from it everywhere, so Google, your website and your email never disagree. A typical list looks like this:",
      },
      {
        type: "table",
        head: ["Date", "Day", "Example hours"],
        rows: [
          ["December 24", "Thursday", "9:00 a.m. to 1:00 p.m."],
          ["December 25", "Friday", "Closed"],
          ["December 26", "Saturday", "Closed (or normal hours)"],
          ["December 31", "Thursday", "9:00 a.m. to 3:00 p.m."],
          ["January 1", "Friday", "Closed"],
          ["January 2", "Saturday", "Normal hours"],
        ],
      },
      {
        type: "p",
        text: "Two tips. Include days that are **not** changing if customers might wonder, such as the Saturday after Christmas. And if you take bookings or ship orders, add the last day you can take them, for example \"Last orders before Christmas: December 21\".",
      },
      {
        type: "h2",
        id: "google-business-profile",
        text: "Step 2: set special hours on your Google Business Profile",
      },
      {
        type: "p",
        text: "When someone searches \"bakery near me\" or your business name, your Business Profile is usually the first place they see hours, in Search and in Maps. Google calls the holiday setting **special hours**. It changes the hours for the dates you choose only, and your regular weekly hours stay as they are. Google's help page on [how to set special hours](https://support.google.com/business/answer/6303076) gives these steps:",
      },
      {
        type: "ol",
        items: [
          "Go to your Business Profile. The quickest way is to search for your business name on Google while signed in to the account that manages it.",
          "Select **Edit profile**, then **Hours**. (In some views this is **Business information → Hours**.)",
          "Next to **Special hours**, select **Edit**.",
          "Pick a date. Google often suggests upcoming holidays, so you can confirm one of those or add your own date.",
          "If you are closed all day, leave **Closed** ticked. If you are open, untick it and enter the hours.",
          "Repeat for each date on your list, then select **Save**.",
        ],
      },
      {
        type: "p",
        text: "Three details from Google's help pages that trip people up:",
      },
      {
        type: "ul",
        items: [
          "**Special hours only show if your main hours are on.** Google says your business hours must be set to **Open with main hours** for special hours to appear. If your profile has no regular hours at all, fill them in first ([edit your business hours](https://support.google.com/business/answer/15300403)).",
          "**Confirm holidays even if nothing changes.** Google suggests confirming your hours for official holidays even when they match your regular hours, because it tells customers your listing is accurate. If you are open normally on New Year's Eve, say so.",
          "**One set of special hours can't run past 24 hours.** If you are open late, for example a New Year's Eve party until 2 a.m., split it into two entries: one that ends at midnight and one that starts at midnight the next day.",
        ],
      },
      {
        type: "p",
        text: "If you offer separate services on separate schedules, such as delivery, takeout or senior hours, Google also has **More hours**. Check those too, because a delivery window that still says \"open\" on Christmas Day is the same problem as a wrong front door.",
      },
      {
        type: "h3",
        text: "Closed for more than a week? Use \"Temporarily closed\" instead",
      },
      {
        type: "p",
        text: "Special hours are meant for short changes. Google says to use them when you are closed for up to about a week, and to [mark the business as temporarily closed](https://support.google.com/business/answer/15300196) when you are closed for more than a week, for the off-season or indefinitely. The steps are the same screen: **Edit profile → Hours**, then **Edit** next to Hours and choose **Temporarily closed**.",
      },
      {
        type: "p",
        text: "Be aware of the trade-off. Google notes that for broad searches, temporarily closed businesses can rank after open ones. That is fine for a two-week winter break, but it is one more reason to [mark the business as open again](https://support.google.com/business/answer/15300571) the day you come back, not a week later.",
      },
      {
        type: "h3",
        text: "Add a short update post",
      },
      {
        type: "p",
        text: "Business Profile also lets you publish [posts](https://support.google.com/business/answer/7342169): updates, offers and events that show on Search and Maps. A one-line update such as \"Closed December 25 and January 1. Open short hours December 24 and 31\" is a friendly backup for people who scroll past the hours. You can schedule it, so write it now and have it go live a few days before the holiday.",
      },
      {
        type: "p",
        text: "For more on keeping the profile in shape all year, see our [local SEO guide](/blog/local-seo-guide). And if your hours go quiet between the holidays, it is a good week to work on [getting more Google reviews](/blog/how-to-get-more-google-reviews) from your regular customers.",
      },
      {
        type: "h2",
        id: "other-listings",
        text: "Step 3: update Apple Maps and your other listings",
      },
      {
        type: "p",
        text: "iPhone users often check Apple Maps instead of Google. If you have claimed your place card in **Apple Business** (the tool used to be called Apple Business Connect), Apple's guide on [location attributes](https://support.apple.com/guide/business/configure-location-attributes-abcbdc543423/web) explains that **temporary hours** cover holidays and other closures, with options for holiday open hours and holiday closed hours. Apple also says the hours on your place card should match the hours on your official website, which is one more reason to keep a single list.",
      },
      {
        type: "p",
        text: "Then go down the list of anywhere else your hours appear: Bing Places, Yelp, your Facebook and Instagram pages, booking apps, delivery apps and industry directories. You do not need every one of them, just the ones where customers actually find you. If you are not sure which those are, ask the next few customers how they found you.",
      },
      {
        type: "h2",
        id: "website-banner",
        text: "Step 4: put a dated banner on your website",
      },
      {
        type: "p",
        text: "A slim notice across the top of every page is the clearest way to tell website visitors. Keep it to one line, with real dates and the day you reopen. Good examples:",
      },
      {
        type: "ul",
        items: [
          "\"Holiday hours: open 9 to 1 on Dec 24 and 9 to 3 on Dec 31. Closed Dec 25 and Jan 1.\"",
          "\"We're closed Dec 24 to Jan 1 and back Saturday, Jan 2. Online orders placed now ship Jan 4.\"",
          "\"Open as usual over the holidays, except Christmas Day and New Year's Day.\"",
        ],
      },
      {
        type: "p",
        text: "Avoid \"closed for the holidays\" with no dates: customers do not know which holidays you mean, and in mid-January nobody can tell whether the notice is old. On WordPress, most themes have a notice or announcement bar in **Appearance → Customize**, and many page builders have one too. Otherwise a single line of text in the site header works.",
      },
      {
        type: "h3",
        text: "Also update your contact page and footer",
      },
      {
        type: "p",
        text: "Your contact page is where people go to check hours, so it must say the same thing as the banner. Add the holiday dates right under your regular hours rather than replacing them. Check your footer, your \"Book now\" page and any page that says \"we reply within 24 hours\" as well. If your site is missing a proper contact page altogether, our list of [pages every small business website needs](/blog/pages-every-small-business-website-needs) shows what it should include.",
      },
      {
        type: "h3",
        text: "Optional: holiday hours in your structured data",
      },
      {
        type: "p",
        text: "If your website already has LocalBusiness structured data (code that describes your business to search engines), you can add the holiday dates to it. The [schema.org definition](https://schema.org/OpeningHoursSpecification) gives each set of hours a **validFrom** and **validThrough** date, and Google's [local business documentation](https://developers.google.com/search/docs/appearance/structured-data/local-business) says that to show a business is closed all day, you set both `opens` and `closes` to `00:00`. Added next to your regular hours, it looks like this:",
      },
      {
        type: "code",
        lang: "json",
        code: "\"openingHoursSpecification\": [\n  {\n    \"@type\": \"OpeningHoursSpecification\",\n    \"dayOfWeek\": [\"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\"],\n    \"opens\": \"09:00\",\n    \"closes\": \"17:00\"\n  },\n  {\n    \"@type\": \"OpeningHoursSpecification\",\n    \"opens\": \"09:00\",\n    \"closes\": \"13:00\",\n    \"validFrom\": \"2026-12-24\",\n    \"validThrough\": \"2026-12-24\"\n  },\n  {\n    \"@type\": \"OpeningHoursSpecification\",\n    \"opens\": \"00:00\",\n    \"closes\": \"00:00\",\n    \"validFrom\": \"2026-12-25\",\n    \"validThrough\": \"2026-12-26\"\n  }\n]",
      },
      {
        type: "p",
        text: "Treat this as a nice extra, not the main job. Google says it does not guarantee that structured data features show up in results, and the hours you control directly are the ones in your Business Profile. If your site has no structured data today, skip this part: the banner and contact page matter far more.",
      },
      {
        type: "h2",
        id: "email-auto-reply",
        text: "Step 5: set an email auto-reply with a stop date",
      },
      {
        type: "p",
        text: "If you will not be answering email, an automatic reply tells people their message arrived and when they will hear back. The most important setting is the **stop date**, so the reply switches itself off and nobody gets \"we're away\" in February. Keep it short and public-safe, because it goes to everyone who writes, including strangers:",
      },
      {
        type: "code",
        lang: "text",
        code: "Subject: Closed for the holidays until Saturday, January 2\n\nHello,\n\nThanks for your message. We are closed December 25 and January 1,\nand open short hours on December 24 and 31 (9 a.m. to 1 p.m.).\nWe will reply by Monday, January 4.\n\nFor orders, you can still shop at yourbusiness.com.\n\nHappy holidays,\nThe team at Your Business",
      },
      {
        type: "p",
        text: "If your email is hosted with Serverlys, our tutorial on [setting up an automatic reply](/tutorials/set-up-an-autoresponder) walks through the **Autoresponders** screen in cPanel, including start and stop dates and how to test it. Gmail, Outlook and most other email services have an equivalent \"vacation responder\" or \"automatic replies\" setting. Set it on every address customers write to, not just yours: info@, orders@ and bookings@ are easy to forget. Still using a free address for the business? Here is [how to set up business email](/blog/setup-business-email) at your own domain.",
      },
      {
        type: "h2",
        id: "website-chat",
        text: "Step 6: tell your chat assistant the new hours",
      },
      {
        type: "p",
        text: "If your website has a chat window, people will ask it \"are you open tomorrow?\" more over the holidays than any other week. A live chat that nobody answers for four days is worse than no chat, so either set an away message with your holiday dates, or make sure an AI assistant knows them.",
      },
      {
        type: "p",
        text: "AI assistants answer from the content you give them, so they only know your holiday hours once you add them. Add the same list from Step 1, plus the reopening date and what happens to orders or bookings in the meantime. Then test it yourself with the questions customers really ask: \"Are you open on the 26th?\", \"Will my order arrive before New Year's?\", \"When can I book?\". Every Serverlys hosting plan includes ConvoAI Essentials, an [AI assistant for your website chat](/ai-agents), and our guide to [adding a chatbot to your website](/blog/add-a-chatbot-to-your-website) covers the setup.",
      },
      {
        type: "h2",
        id: "social-posts",
        text: "Step 7: post it on social media, twice",
      },
      {
        type: "p",
        text: "One post about a week before, and a short reminder the day before you close, catches most followers without being annoying. Use the same wording as your website banner and pin the first post to the top of your profile if the platform allows it. Update your profile's listed hours too, if it has them: Facebook pages and some booking apps show hours separately from your posts. If someone else runs your accounts, such as a [social media management](/social-media) service, send them the same wording.",
      },
      {
        type: "h2",
        id: "closed-for-days",
        text: "What to say if you are closed for several days",
      },
      {
        type: "p",
        text: "A longer closure raises more questions than \"are you open?\". Answer them before people have to ask:",
      },
      {
        type: "ul",
        items: [
          "**When you reopen**, with the day of the week: \"back Monday, January 4\" is clearer than \"back January 4\".",
          "**What still works**: \"The online shop stays open\", \"You can still book online\", \"Gift cards available on our website\".",
          "**What happens to orders and messages**: \"Orders placed after December 22 ship January 4\", \"We'll answer all messages by January 5\".",
          "**Who to contact in a real emergency**, if that applies to your business (for example a property manager or an on-call technician). Leave it out if not: an emergency contact invites non-emergencies.",
        ],
      },
      {
        type: "quote",
        text: "Closed December 24 to January 3. Our online shop stays open and orders ship Monday, January 4. We'll answer every message by January 5. Happy holidays!",
      },
      {
        type: "p",
        text: "Paste the same message into your banner, auto-reply, chat and Business Profile post. One message, said the same way everywhere, is what makes customers trust it.",
      },
      {
        type: "h2",
        id: "switch-back",
        text: "Step 8: switch everything back afterwards",
      },
      {
        type: "p",
        text: "Google's special hours expire on their own once the date passes, and an email auto-reply with a stop date turns itself off. Almost everything else stays exactly where you left it. Put a reminder in your calendar for the morning you reopen and go through this list:",
      },
      {
        type: "table",
        head: ["Place", "Switches back by itself?", "What to do"],
        rows: [
          ["Google Business Profile special hours", "Yes, after each date", "Nothing, but check your regular hours look right"],
          ["Google \"Temporarily closed\"", "No", "Mark the business as open again"],
          ["Apple Business temporary hours", "Covers the dates you set", "Check the place card preview"],
          ["Website banner", "No", "Remove it, or replace it with a \"we're back\" note"],
          ["Contact page and footer", "No", "Remove the holiday dates"],
          ["Structured data", "Dates expire, code stays", "Remove the old entries before next year"],
          ["Email auto-reply", "Yes, if you set a stop date", "Test with a quick email from another address"],
          ["Chat assistant", "No", "Remove the holiday hours from its content"],
          ["Social profiles, other listings", "Usually no", "Unpin the post, reset any listed hours"],
        ],
      },
      {
        type: "p",
        text: "While you are at it, save your list from Step 1 somewhere you will find it in November. Next year you only need to change the dates. And if you want to tidy the rest of the website before January, our [year-end website checklist](/blog/year-end-website-checklist) covers renewals, backups, updates and the other small jobs.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How far in advance should I set holiday hours on Google?" },
      {
        type: "p",
        text: "As soon as you know them. Special hours only apply on the dates you choose, so there is no harm in setting them weeks ahead, and people plan holiday shopping and appointments early. Google's help pages do not give a time for changes to appear, so do not leave it to the day before.",
      },
      { type: "h3", text: "Will changing my hours on Google hurt my ranking?" },
      {
        type: "p",
        text: "Special hours are a normal part of a Business Profile and Google actively suggests confirming them for holidays. The setting Google does say can affect broad searches is \"Temporarily closed\", which is why you should only use it for closures longer than a week and switch it off when you reopen.",
      },
      { type: "h3", text: "Do I need a website banner if my hours are on Google?" },
      {
        type: "p",
        text: "Yes. Plenty of customers go straight to your website, a saved bookmark or a link in an email, and never see your Google listing. The banner takes five minutes and covers everyone who skips Google.",
      },
      { type: "h3", text: "What if I'm open normal hours over the holidays?" },
      {
        type: "p",
        text: "Say that too. \"Open as usual over the holidays, except Christmas Day and New Year's Day\" is useful information, and confirming normal hours on holidays in your Business Profile tells customers your listing is up to date.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "Write your list of holiday dates today, set special hours on Google, and put the banner on your website. Then do the auto-reply, the chat assistant and the social posts, and put the reopening-day check in your calendar. Need a hand with the website side, from the banner to an auto-reply on your business email? [Contact Serverlys support](/support) by email or chat.",
      },
    ],
  },
];
