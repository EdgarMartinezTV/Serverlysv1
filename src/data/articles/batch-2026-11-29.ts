/**
 * Two articles published 2026-11-29.
 *
 *   · year-end-website-checklist
 *                         "website checklist before new year", "update
 *                         copyright year website", "website maintenance
 *                         checklist", "holiday hours google". Timely: the
 *                         last month of 2026. Hub post: links out to the
 *                         PHP, backup, access, 2FA, spam and contact-form
 *                         posts instead of repeating them.
 *
 *   · fix-404-errors-broken-links
 *                         "how to fix 404 errors", "broken links checker",
 *                         "404 not found wordpress", "soft 404", "cpanel
 *                         redirects". Evergreen. No existing post covers
 *                         404s; htaccess-redirects covers the rule syntax and
 *                         is linked rather than repeated.
 *
 * Serverlys facts used are the ones on /daily-backups (daily backup of files,
 * databases and email, free restores) and /free-ssl. cPanel tool names
 * (Redirects, Error Pages, Errors) are stock cPanel. Google's position that
 * 404s do not hurt a site's ranking is from Search Central's documentation on
 * HTTP status codes. No invented stats, no named competitor, no price.
 */
import type { Article } from "./types";

export const batch20261129: readonly Article[] = [
  {
    slug: "year-end-website-checklist",
    title: "The year-end website checklist: 12 things to check before 2027",
    seoTitle: "Year-end website checklist: 12 things to check",
    description:
      "A one-afternoon checklist for the end of the year: renewals, backups, updates, old logins, forms, holiday hours and the small details visitors notice, so your website starts 2027 in good shape.",
    category: "Getting started",
    published: "2026-11-29",
    body: [
      {
        type: "p",
        text: "Most small business websites get built, launched and then left alone. That is fine for a while, but small things pile up: a plugin nobody updates, a contact form that quietly stopped sending, a footer that still says 2023. None of them is a crisis on its own. Together, they make a site look neglected and leave doors open that should be closed.",
      },
      {
        type: "p",
        text: "The quiet weeks at the end of the year are a good time to catch up. This checklist takes about an afternoon for a typical small site. You do not need to be technical: every step says where to click.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Check your **domain and hosting renewals**, take and download a **backup**, run your **updates**, remove **old logins**, turn on **two-factor authentication**, test your **contact form and email**, set your **holiday hours**, update the **copyright year**, and look for **broken links**. Then put a reminder in your calendar to do it again next December.",
      },
      { type: "h2", id: "renewals", text: "1. Check your domain and hosting renewal dates" },
      {
        type: "p",
        text: "A domain that expires takes your website **and your email** offline with it. It is the single most expensive thing to forget, and it is usually caused by something boring: an expired card on file, or a renewal notice that went to an old email address.",
      },
      {
        type: "ul",
        items: [
          "Log in to wherever you registered your domain and note the **expiry date**.",
          "Turn on **auto-renew** if it is off.",
          "Check that the **payment card on file** has not expired and will not expire before the renewal date.",
          "Make sure the **account email** is one you still read. Renewal and security notices go there.",
        ],
      },
      {
        type: "p",
        text: "Not sure where your domain is registered? Our guide to [finding where your domain is registered](/blog/where-is-my-domain-registered) shows how in two minutes, and [keeping control of your domain](/blog/keep-control-of-your-domain) covers why it should be in your own name.",
      },
      { type: "h2", id: "backup", text: "2. Take a backup and keep a copy yourself" },
      {
        type: "p",
        text: "Your host may already back your site up, and that is great. A copy you have downloaded and saved yourself is still worth having once a year: it does not depend on any one company, password or account.",
      },
      {
        type: "p",
        text: "In cPanel, a full backup includes your files, databases and email. Our [website backup tutorial](/blog/website-backup-tutorial) walks through it step by step. Save the file somewhere that is not your laptop alone: an external drive or a cloud storage folder.",
      },
      { type: "h2", id: "updates", text: "3. Run your updates, including PHP" },
      {
        type: "ol",
        items: [
          "Update **WordPress itself** (Dashboard → Updates), then **every plugin** and your **theme**.",
          "Delete plugins and themes you are not using. Old, inactive code is still code that can be attacked.",
          "Check your **PHP version**. PHP 8.2 stops getting security fixes on December 31, 2026. Our [PHP 8.2 end-of-life guide](/blog/php-8-2-end-of-life-update-php-version) shows how to check and switch.",
        ],
      },
      {
        type: "p",
        text: "Take the backup in step 2 **before** you run updates, not after. If an update breaks something, you want a copy from before it happened.",
      },
      { type: "h2", id: "old-logins", text: "4. Remove logins people no longer need" },
      {
        type: "p",
        text: "Over a year, access spreads: the freelancer who fixed a page in March, a former employee, a plugin company's support account. Each one is a password you do not control.",
      },
      {
        type: "ul",
        items: [
          "In WordPress, go to **Users → All Users**. Delete or downgrade anyone who no longer works with you. When WordPress asks what to do with their posts, assign them to your own account.",
          "Check your **hosting account**, **domain registrar**, **Google Search Console** and **Google Analytics** for extra users too.",
          "Change the passwords for any shared logins that ex-staff knew.",
        ],
      },
      {
        type: "p",
        text: "Our full list is in [who has access to your website](/blog/who-has-access-to-your-website).",
      },
      { type: "h2", id: "two-factor", text: "5. Turn on two-factor authentication" },
      {
        type: "p",
        text: "If you only do one security step this year, make it this one. Two-factor authentication means a stolen password alone is not enough to get in. Turn it on for your **email**, your **hosting and domain account**, and your **WordPress admin**. See our [two-factor authentication guide](/blog/two-factor-authentication).",
      },
      { type: "h2", id: "forms-and-email", text: "6. Test your contact form and your email" },
      {
        type: "p",
        text: "Contact forms break silently. The page still looks fine, the visitor sees \"Thank you\", and the message goes nowhere. You only find out when someone calls to ask why you never replied.",
      },
      {
        type: "ol",
        items: [
          "Fill in your own contact form from a phone, using a personal email address.",
          "Check that the message arrives, and that it is **not in spam**.",
          "Reply to it and check that your reply arrives too.",
        ],
      },
      {
        type: "p",
        text: "If either one lands in spam, [why your emails go to spam](/blog/why-are-my-emails-going-to-spam) explains the usual cause and the fix. For form setup, see our [contact form guide](/blog/contact-form-guide).",
      },
      { type: "h2", id: "holiday-hours", text: "7. Set your holiday hours everywhere" },
      {
        type: "p",
        text: "People search for \"open now\" more than ever over the holidays. If your hours are wrong, they turn up to a locked door, or go to a competitor who looked open.",
      },
      {
        type: "ul",
        items: [
          "On your **Google Business Profile**, add **special hours** for each day you close early or open late. These show in Google Search and Maps for those dates only, then your normal hours come back by themselves.",
          "Put a short, dated note on your **website**, for example \"Closed December 24–26, back December 27\", and remember to remove it afterwards.",
          "If you use an automatic reply or an [AI chat assistant](/ai-agents), update what it tells people about opening times.",
        ],
      },
      { type: "h2", id: "copyright-year", text: "8. Update the copyright year (or make it update itself)" },
      {
        type: "p",
        text: "\"© 2022\" at the bottom of a page is a small thing, but visitors notice it, and it makes them wonder whether the business is still running. In WordPress it usually lives in **Appearance → Customize → Footer** or **Appearance → Editor → Footer**, depending on your theme.",
      },
      {
        type: "p",
        text: "If your site is hand-coded in PHP, you can make it update itself every January 1 with one line in the footer file:",
      },
      { type: "code", lang: "php", code: "&copy; <?php echo date('Y'); ?> Your Business Name" },
      { type: "h2", id: "broken-links", text: "9. Look for broken links and missing pages" },
      {
        type: "p",
        text: "Pages get renamed, products are discontinued and links to other websites go stale. A visitor who clicks one gets a \"page not found\" error and usually leaves. Our guide to [finding and fixing 404 errors](/blog/fix-404-errors-broken-links) shows how to find them for free and what to do with each one.",
      },
      { type: "h2", id: "search-console", text: "10. Open Google Search Console" },
      {
        type: "p",
        text: "Search Console is free and it tells you what Google sees. Once a year, at least, open it and look at three things:",
      },
      {
        type: "ul",
        items: [
          "**Pages**: how many of your pages are indexed, and the reasons the others are not.",
          "**Performance**: which searches bring people to your site. It is the best source of ideas for what to write next year.",
          "**Security & Manual Actions**: both should say no issues detected.",
        ],
      },
      {
        type: "p",
        text: "If your site is missing from Google entirely, start with [why your website is not showing on Google](/blog/website-not-showing-on-google).",
      },
      { type: "h2", id: "content", text: "11. Read your own website like a stranger" },
      {
        type: "p",
        text: "Open your site on your phone and read it as if you had never heard of your business. Within a minute you will usually spot something out of date:",
      },
      {
        type: "ul",
        items: [
          "Prices, services or staff that have changed.",
          "A phone number, address or opening time that is wrong.",
          "A \"latest news\" section whose latest news is from two years ago. Update it or remove it.",
          "Photos of a shop front, team or product that no longer look like that.",
        ],
      },
      { type: "h2", id: "speed-and-ssl", text: "12. Check speed and the padlock" },
      {
        type: "p",
        text: "Run your home page through [PageSpeed Insights](https://pagespeed.web.dev/) and compare it with last year if you can. A site that was fast often gets slower over a year as images and plugins pile up. Our guide to [what a PageSpeed score means](/blog/google-pagespeed-score) helps you read the result.",
      },
      {
        type: "p",
        text: "While you are there, look at the address bar: you should see a padlock and `https://`. If any page shows **Not secure**, see [how to fix the \"not secure\" warning](/blog/website-not-secure-warning).",
      },
      { type: "h2", id: "serverlys", text: "How Serverlys helps with this list" },
      {
        type: "ul",
        items: [
          "**Daily backups on every plan.** Your files, databases and email are backed up every day, and restores are free, whether you do it yourself in cPanel or ask us.",
          "**Free SSL that renews itself**, so the padlock in step 12 stays put.",
          "**Help when something on the list goes wrong.** If an update breaks a page or a form stops sending, open a ticket from your client area and our support team will look at it with you.",
        ],
      },
      {
        type: "p",
        text: "If you would rather not do this list yourself every year, a regular [WordPress maintenance routine](/blog/wordpress-maintenance-routine) spreads it over the year in small pieces, or our [managed hosting](/managed-hosting) takes the technical parts off your hands.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "How long does this checklist take?" },
      {
        type: "p",
        text: "For a typical small business site, about two to three hours. The first time takes longest. If you repeat it every year, most steps take a few minutes because nothing much has changed.",
      },
      { type: "h3", text: "Does an old copyright year hurt my SEO?" },
      {
        type: "p",
        text: "Not directly. Search engines do not rank you lower for it. It matters because people notice it and trust the site a little less, which affects whether they call or buy.",
      },
      { type: "h3", text: "What if I only have half an hour?" },
      {
        type: "p",
        text: "Do the three steps that prevent the worst outcomes: check your **domain renewal and card** (step 1), take a **backup** (step 2) and turn on **two-factor authentication** (step 5). Do the rest in January.",
      },
    ],
  },
  {
    slug: "fix-404-errors-broken-links",
    title: "How to find and fix 404 errors and broken links on your website",
    seoTitle: "How to find and fix 404 errors and broken links",
    description:
      "A 404 error means a page could not be found. Here is how to find the broken links and missing pages on your site for free, which ones actually need fixing, and how to fix each one with a redirect or a better 404 page.",
    category: "Getting started",
    published: "2026-11-29",
    body: [
      {
        type: "p",
        text: "A **404 error** is what a website shows when someone asks for a page that is not there. The name comes from the code the server sends back: **404 Not Found**. Every website has some, and a few are perfectly normal. The ones worth fixing are the ones your own visitors keep running into.",
      },
      {
        type: "p",
        text: "This guide covers where 404s come from, how to find them without paying for a tool, and how to decide what to do with each one.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Find 404s in **Google Search Console → Pages → Not found (404)** and with a free link checker. If a page **moved**, add a **301 redirect** from the old address to the new one. If a link on your own site is **wrong**, edit the link. If a page is **gone for good** with no replacement, let it return 404 and make sure your 404 page helps people find what they wanted.",
      },
      { type: "h2", id: "where-404s-come-from", text: "Where 404 errors come from" },
      {
        type: "ul",
        items: [
          "**A page was renamed.** You changed `/our-services` to `/services`, and every old link, bookmark and Google result still points at the old address.",
          "**A page or product was deleted.** A discontinued product, an old event, a staff member who left.",
          "**A typo in a link**, on your own site or on someone else's that links to you.",
          "**A website move or redesign** where the new site uses different addresses from the old one. This is the big one: it can turn hundreds of pages into 404s overnight.",
          "**Links to other websites** that have since moved or closed. These are called broken *outbound* links. They do not show a 404 on your site, but your visitor still hits a dead end.",
        ],
      },
      { type: "h2", id: "are-404s-bad", text: "Are 404 errors bad for SEO?" },
      {
        type: "p",
        text: "Less than most people fear. Google says plainly that 404s are a normal part of the web and that having some does not hurt how the rest of your site ranks. A page that no longer exists **should** return 404.",
      },
      {
        type: "p",
        text: "The real cost is to people. A visitor who clicks a link and lands on an error usually leaves. And if the missing page was a popular one, with other websites linking to it, you lose whatever value those links were bringing. That is the case where a redirect really pays off.",
      },
      { type: "h2", id: "find-them", text: "How to find 404s and broken links for free" },
      { type: "h3", text: "Google Search Console" },
      {
        type: "ol",
        items: [
          "Open [Google Search Console](https://search.google.com/search-console) and pick your site.",
          "Go to **Indexing → Pages**.",
          "Under **Why pages aren't indexed**, click **Not found (404)**. You get a list of addresses Google tried that returned 404, and the date it last tried.",
          "Click any address, then **Inspect URL**, to see which page linked to it, when Google knows.",
        ],
      },
      {
        type: "p",
        text: "This list includes old addresses Google remembers, so do not panic if you see pages you deleted years ago. Focus on the ones you recognise as real pages people would want.",
      },
      { type: "h3", text: "A link checker" },
      {
        type: "p",
        text: "Search Console shows what Google found. A link checker shows the broken links **on your own pages**, including links to other websites. There are free online checkers and free browser extensions: you give them your home page address and they follow every link, then list the ones that fail. For larger sites, desktop crawlers such as Screaming Frog have a free version that is enough for most small business sites.",
      },
      { type: "h3", text: "Your hosting control panel" },
      {
        type: "p",
        text: "In cPanel, open **Metrics → Errors** to see the most recent errors your server logged, including missing files. It is handy for catching things like a missing image or stylesheet that makes a page look broken without showing a 404 to the visitor.",
      },
      { type: "h2", id: "decide", text: "What to do with each 404" },
      {
        type: "table",
        head: ["Situation", "What to do"],
        rows: [
          ["The page moved to a new address", "Add a 301 redirect from the old address to the new one."],
          ["A link on your site has a typo or points at an old address", "Edit the link so it goes straight to the right page."],
          ["The page is gone, but a close replacement exists", "Redirect to the replacement, for example an old product to its newer model."],
          ["The page is gone and nothing replaces it", "Leave it as a 404 (or 410 Gone). Remove any links to it from your own pages."],
          ["Someone else's site links to you with a typo", "Redirect the mistyped address to the right page, if it gets real visits."],
          ["A link from your site to another website is dead", "Update it to the new address, or remove it."],
        ],
      },
      {
        type: "callout",
        title: "Do not redirect every 404 to your home page",
        text: "It is tempting, but it confuses visitors (they asked for a page about pricing and got your home page) and Google treats it as a **soft 404**, an error dressed up as a normal page. Redirect only to a page that genuinely replaces the missing one.",
      },
      { type: "h2", id: "redirects", text: "How to add a 301 redirect" },
      {
        type: "p",
        text: "A **301 redirect** tells browsers and search engines that a page has moved for good. Visitors arrive at the new page automatically, and Google moves the old page's search value over to the new one.",
      },
      { type: "h3", text: "In cPanel" },
      {
        type: "ol",
        items: [
          "Log in to cPanel and open **Domains → Redirects**.",
          "Set **Type** to **Permanent (301)**.",
          "Choose your domain, then type the old path in the box after it, for example `our-services`.",
          "In **Redirects to**, type the full new address, for example `https://yourdomain.com/services`.",
          "Click **Add**, then open the old address in a private browser window to check it works.",
        ],
      },
      { type: "h3", text: "In WordPress" },
      {
        type: "p",
        text: "Many SEO plugins include a redirect manager, and the free **Redirection** plugin does just this job. Once it is installed, go to **Tools → Redirection**, enter the old address as the **Source URL** and the new one as the **Target URL**, and save. It also keeps a log of 404s visitors actually hit, which is a useful list of what to fix next.",
      },
      { type: "h3", text: "In .htaccess" },
      {
        type: "p",
        text: "If you are comfortable editing files, one line in the `.htaccess` file in your website's main folder does the same thing:",
      },
      { type: "code", lang: "apache", code: "Redirect 301 /our-services https://yourdomain.com/services" },
      {
        type: "p",
        text: "Our [.htaccess redirects guide](/blog/htaccess-redirects) covers whole-folder redirects, www to non-www and the mistakes to avoid. Take a copy of the file before you change it.",
      },
      { type: "h2", id: "404-page", text: "Make your 404 page useful" },
      {
        type: "p",
        text: "Some 404s will always happen, because people mistype addresses. A good 404 page turns a dead end into a detour. It should:",
      },
      {
        type: "ul",
        items: [
          "Say clearly, in plain words, that the page could not be found.",
          "Look like the rest of your site, with your normal menu and logo, so people know they are still in the right place.",
          "Offer a way forward: a search box, a link to the home page and links to your most popular pages.",
          "Include your phone number or contact link, for people who would rather just ask.",
          "Still return the real **404** code to browsers, even though it looks friendly. Your theme or website builder handles this for you.",
        ],
      },
      {
        type: "p",
        text: "WordPress themes include a 404 page you can usually edit in **Appearance → Editor → Templates → Page: 404**. For a hand-built site, cPanel's **Advanced → Error Pages** tool lets you write a custom page for 404 errors.",
      },
      { type: "h2", id: "prevent", text: "How to avoid creating new 404s" },
      {
        type: "ul",
        items: [
          "**Add the redirect at the same time as the change.** Whenever you rename or delete a page, set up the redirect before you forget the old address.",
          "**Keep a list of old addresses before a redesign or move.** Your sitemap or Search Console's Performance report is a good starting list. See [how to move a website without downtime](/blog/move-a-website-without-downtime).",
          "**Pick short, lasting addresses.** `/services` will still make sense in five years. `/services-2026-new` will not.",
          "**Check for broken links a few times a year**, as part of a [WordPress maintenance routine](/blog/wordpress-maintenance-routine) or the [year-end website checklist](/blog/year-end-website-checklist).",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Every Serverlys hosting plan includes cPanel, so the **Redirects**, **Error Pages** and **Errors** tools above are already in your account. When we [migrate a website](/migrations) for you, we copy it exactly as it is, so your page addresses stay the same and the move itself does not create new 404s. If you are stuck on a redirect that will not behave, open a ticket from your client area and our support team will take a look.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "How many 404 errors is too many?" },
      {
        type: "p",
        text: "There is no number. What matters is which pages they are. One 404 on a page that gets real visits or links is worth fixing. Hundreds of 404s for old addresses nobody visits can safely be left alone.",
      },
      { type: "h3", text: "What is the difference between a 404 and a 410?" },
      {
        type: "p",
        text: "A 404 says \"not found\". A 410 says \"gone, on purpose, and not coming back\". Google treats them almost the same. A 410 can make it drop the page from search results a little faster, but a 404 is fine for most small sites.",
      },
      { type: "h3", text: "What is a soft 404?" },
      {
        type: "p",
        text: "A page that tells the visitor something is missing, or has almost no content, but sends the server code for a normal page. Search Console lists these separately under **Soft 404**. The fix is either to put real content on the page, or to make it return a real 404.",
      },
      { type: "h3", text: "How long does it take Google to notice a redirect?" },
      {
        type: "p",
        text: "Visitors get the redirect straight away. Google picks it up the next time it visits the old address, which can be days or weeks. To speed it up, inspect the old address in Search Console and use **Request indexing** on the new one. Fixing broken links is part of the technical audit in every one of our [SEO plans](/seo).",
      },
    ],
  },
];
