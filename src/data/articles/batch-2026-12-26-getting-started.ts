/**
 * One article published 2026-12-26 (Getting started).
 *
 *   · create-a-qr-code-for-your-website
 *                         "how to create a QR code for a website", "make a QR
 *                         code for my website free", "do QR codes expire",
 *                         "static vs dynamic QR code", "QR code size for
 *                         printing" (estimated targets, volumes not verified).
 *                         Answered in the first two paragraphs. The angle that
 *                         sets it apart: a static code pointing at a short URL
 *                         on your own domain, redirected with a 302, gives the
 *                         "change it later" benefit without a subscription.
 *
 * Linked, not repeated:
 *   - how-to-get-more-google-reviews (review QR codes; only pointed to),
 *     tutorial redirect-a-domain-or-page (cPanel steps), htaccess-redirects,
 *     google-analytics-4-guide, how-to-spot-phishing-emails,
 *     mobile-speed-optimization, keep-control-of-your-domain,
 *     who-has-access-to-your-website.
 *
 * External facts (checked 2026-12-26):
 *   - Chrome desktop: More > Cast, save, and share > Create QR code >
 *     Download; Android: More > Share > QR Code; iPhone/iPad: Share > Create a
 *     QR Code: support.google.com/chrome/answer/10051760 (all three tabs).
 *   - Edge: right-click an empty part of the page, "Create QR code for this
 *     page", save as PNG: explore.microsoft.com/en-us/edge/features/
 *     qr-code-generator.
 *   - Shopify's free generator emails you the code, "the links won't expire":
 *     shopify.com/tools/qr-code-generator.
 *   - Adobe Express makes static codes; Canva static codes cannot be edited:
 *     read from the search index excerpts of adobe.com/express/feature/image/
 *     qr-code-generator and canva.com/help/create-and-manage-qr-codes (both
 *     pages refuse automated fetches, so they were not opened in full).
 *   - "If your subscription expires, all dynamic QR codes linked to your
 *     account will become inactive": docs.the-qrcode-generator.com article
 *     13009388. Named as one example, not as a criticism.
 *   - Four-module margin on all sides: qrcode.com/en/howto/code.html. Print as
 *     large as the area allows, 4+ dots per module: /en/howto/cell.html.
 *     Error correction, Level M (15%) most used, higher levels make the code
 *     bigger: /en/about/error_correction.html. "Basically, please print out
 *     your QR Codes with black on a white background", no licence needed to
 *     use QR Codes: /en/faq.html. (DENSO WAVE, the inventor.)
 *   - 10:1 distance-to-width is a vendor rule of thumb, not a standard:
 *     bitly.com/blog/minimum-size-for-qr-code. Labelled as such.
 *   - UTM: always use source, medium and campaign; values are case sensitive;
 *     Acquisition > Traffic acquisition: support.google.com/analytics/answer/
 *     10917952. "Unassigned" when no channel rule matches; no rule lists "qr":
 *     support.google.com/analytics/answer/9756891.
 *   - FTC: scammers cover legitimate codes (parking meters), send codes by
 *     text or email, inspect the URL: consumer.ftc.gov 2023/12 alert; codes in
 *     unexpected packages: consumer.ftc.gov 2026/08 alert.
 *
 * Serverlys facts: cPanel Redirects from src/data/tutorials/domains.ts. Routes
 * used exist in src/app/(en). No prices or plans quoted. bellwoodbakery.example
 * is fictional.
 */
import type { Article } from "./types";

export const batch20261226GettingStarted: readonly Article[] = [
  {
    slug: "create-a-qr-code-for-your-website",
    title: "How to create a QR code for your website (free, and without it expiring)",
    seoTitle: "How to create a QR code for a website, free",
    description:
      "Make a free QR code for your website in Chrome or Edge, point it at a link you can change later, track visits in GA4, and print it so that it scans.",
    category: "Getting started",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "To create a QR code for a website, open the page in Chrome on a computer, click the three-dot menu, choose **Cast, save, and share**, then **Create QR code**, and click **Download**. It is free, there is nothing to sign up for, and the code does not expire, because the web address is stored in the pattern itself.",
      },
      {
        type: "p",
        text: "Before you print it, do one more thing: make the code point at a short address on your own domain, such as `yourdomain.com/menu`, and redirect that address to the real page. If the page ever moves, you change the redirect and every printed code keeps working.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Create a short address on your own domain. Redirect it to the page you want, with tracking tags on the destination. Make a free static QR code of the short address. Print it dark on white, with a clear margin, as large as the space allows. Scan a real printed proof with more than one phone before you order the full run.",
      },
      { type: "h2", id: "free-ways", text: "Free ways to make a QR code" },
      {
        type: "p",
        text: "You already have a QR code generator: your browser. These steps come from each maker's own help pages, checked in December 2026. Look for the closest match if your menus differ.",
      },
      { type: "h3", text: "Google Chrome" },
      {
        type: "ul",
        items: [
          "**Computer:** open the page, click **More** (three dots), then **Cast, save, and share**, then **Create QR code**. Click **Download** to save the image.",
          "**Android:** open the page, tap **More**, then **Share**, then **QR Code**, and follow the prompts to download it.",
          "**iPhone or iPad:** open the page, tap **Share** at the top, then **Create a QR Code**, then **Share** below the code to save or send it.",
        ],
      },
      {
        type: "p",
        text: "Google lists all three on its [Share tabs in Chrome](https://support.google.com/chrome/answer/10051760) help page.",
      },
      { type: "h3", text: "Microsoft Edge" },
      {
        type: "p",
        text: "Right-click an empty part of the page and choose **Create QR code for this page**. According to [Microsoft's guide](https://explore.microsoft.com/en-us/edge/features/qr-code-generator), you can download the result as a PNG image to email or print.",
      },
      { type: "h3", text: "Design tools and web generators" },
      {
        type: "p",
        text: "If you are already designing the flyer in [Canva](https://www.canva.com/help/create-and-manage-qr-codes/) or [Adobe Express](https://www.adobe.com/express/feature/image/qr-code-generator), both can add a QR code to the design. Shopify also has a [free generator](https://www.shopify.com/tools/qr-code-generator) that anyone can use; it emails you the code and says the links won't expire. Before you download from any generator, check whether the code is static or dynamic. That decides whether it can stop working.",
      },
      { type: "h2", id: "static-vs-dynamic", text: "Static vs dynamic QR codes, and why some stop working" },
      {
        type: "p",
        text: "A **static** code holds your web address directly. A phone reads it and goes straight there, with no other company in between. A **dynamic** code holds a short link that belongs to the generator company. The phone visits that company's server first, which looks up your destination and forwards the visitor.",
      },
      {
        type: "table",
        head: ["", "Static code", "Dynamic code", "Static code + your own redirect"],
        rows: [
          ["What is in the pattern", "Your page's address", "The generator's short link", "A short address on your domain"],
          ["Change the destination later", "Only by reprinting, or redirecting the old page", "Yes, in their dashboard", "Yes, in your hosting"],
          ["Scan statistics", "Through your own analytics", "In their dashboard", "Through your own analytics"],
          ["Ongoing cost", "None", "Often a subscription", "None beyond your domain and hosting"],
          ["Stops working if", "The page or domain goes away", "The account lapses or the service closes", "The redirect or domain goes away"],
        ],
      },
      {
        type: "p",
        text: "The forwarding step is also the trap. If the subscription or trial behind a dynamic code ends, the forwarding can end too, and everything you printed goes dead. One generator's [help center](https://docs.the-qrcode-generator.com/en/articles/13009388-what-happens-to-qr-codes-when-my-subscription-or-trial-expires-and-can-i-reactivate-them) says so directly: \"If your subscription expires, all dynamic QR codes linked to your account will become inactive.\" Policies differ, so read yours.",
      },
      {
        type: "p",
        text: "Dynamic codes are a fair choice for a large campaign with many codes. For a menu, a van or a shop window, you can get the main benefit yourself.",
      },
      {
        type: "callout",
        title: "How to tell which kind you have",
        text: "Scan the code and look at the address in the preview before you open it. If it shows your own domain, it is under your control. If it shows a short link on a domain you do not recognize, it is probably dynamic and depends on that company's account.",
      },
      { type: "h2", id: "own-redirect", text: "Use a link on your own domain so you can change it later" },
      {
        type: "p",
        text: "Say Bellwood Bakery wants a code on its tables that opens the menu. Today the menu is at `bellwoodbakery.example/food/winter-menu-2026`. Printing that address into a code would tie the tables to one page. Instead:",
      },
      {
        type: "ol",
        items: [
          "**Pick a short path** that is not already a page, such as `bellwoodbakery.example/table`. Short addresses also make a simpler pattern with larger squares, which is easier to scan.",
          "**Create a redirect** from that path to the real page. In cPanel this is the **Redirects** screen; our [redirect tutorial](/tutorials/redirect-a-domain-or-page) walks through every field. On WordPress, a redirect plugin does the same job.",
          "**Choose Temporary (302), not Permanent (301).** Browsers remember a 301, so some returning customers could keep landing on the old page after you change it.",
          "**Open the short address** in a private window and confirm you land on the right page, over `https://`.",
          "**Generate the QR code from the short address.** With a browser generator this needs care: opening the short address redirects you, so the browser would encode the final page. Paste the short address into a web generator that asks for a link instead, such as Shopify's.",
          "**Scan it and read the preview.** It should show the short address on your domain.",
        ],
      },
      {
        type: "p",
        text: "When the spring menu arrives, you edit one redirect and the table cards stay where they are. If you prefer to edit the rule by hand, see [how to create a redirect in .htaccess](/blog/htaccess-redirects). The arrangement lasts as long as you keep the domain, so leave auto-renew on and [keep the domain in your own account](/blog/keep-control-of-your-domain).",
      },
      { type: "h2", id: "track-scans", text: "Track visits from the code in Google Analytics" },
      {
        type: "p",
        text: "Someone who scans a code usually looks like a direct visitor unless you label the link. The labels are UTM parameters, added to the end of the address. Google's [guide to campaign URLs](https://support.google.com/analytics/answer/10917952) says to always use at least three: `utm_source`, `utm_medium` and `utm_campaign`.",
      },
      {
        type: "p",
        text: "With your own redirect, put the tags on the **destination**, not in the code. The pattern stays short, and you can rename a campaign without reprinting. The redirect target for the bakery's table cards would be:",
      },
      {
        type: "code",
        lang: "text",
        code: "https://bellwoodbakery.example/food/winter-menu-2026?utm_source=table_card&utm_medium=qr&utm_campaign=winter_menu",
      },
      {
        type: "ul",
        items: [
          "**Use lowercase everywhere.** Values are case sensitive, so `QR` and `qr` become two separate rows.",
          "**Give each placement its own short path and source:** `/table` for tables, `/window` for the front window, `/van` for the vehicle.",
          "**Read the results** in Google Analytics under Acquisition, then Traffic acquisition, using Session source/medium.",
          "**Expect the channel to say Unassigned.** Google's [default channel rules](https://support.google.com/analytics/answer/9756891) have no entry for `qr`, so go by source/medium rather than the channel name.",
        ],
      },
      {
        type: "p",
        text: "Analytics counts visits it can measure, not scans, so use the numbers to compare placements rather than as an exact total. If Analytics isn't installed yet, start with our [GA4 guide for beginners](/blog/google-analytics-4-guide).",
      },
      { type: "h2", id: "print-size-contrast", text: "Print it so it scans: size, contrast, margin and format" },
      {
        type: "p",
        text: "DENSO WAVE, the company that invented the QR code, publishes print guidance.",
      },
      { type: "h3", text: "Size" },
      {
        type: "p",
        text: "DENSO WAVE recommends printing codes [as large as possible](https://www.qrcode.com/en/howto/cell.html) within the space you have. For a starting figure, generator companies commonly suggest a [10-to-1 rule of thumb](https://bitly.com/blog/minimum-size-for-qr-code/): the code's width should be about a tenth of the scanning distance. It is a guide, not a standard, so go larger where light is poor.",
      },
      {
        type: "table",
        head: ["Where", "Typical scanning distance", "Starting width at 10 to 1"],
        rows: [
          ["Table card or receipt", "About 12 in (30 cm)", "1.2 in (3 cm)"],
          ["Counter sign", "About 24 in (60 cm)", "2.4 in (6 cm)"],
          ["Shop window", "About 40 in (1 m)", "4 in (10 cm)"],
          ["Wall poster", "About 80 in (2 m)", "8 in (20 cm)"],
        ],
      },
      { type: "h3", text: "Contrast" },
      {
        type: "p",
        text: "Black on white is the safe choice, and it is what DENSO WAVE's [FAQ](https://www.qrcode.com/en/faq.html) advises. If you want a brand color, use a very dark one for the squares on a plain, light background. Avoid pale squares, gradients, photos behind the code, and light squares on a dark background.",
      },
      { type: "h3", text: "The quiet zone" },
      {
        type: "p",
        text: "The blank margin around the code is part of the code. It should be [four modules wide on every side](https://www.qrcode.com/en/howto/code.html), where a module is one of the small squares. Make sure nobody crops it or runs text into it.",
      },
      { type: "h3", text: "Logos and error correction" },
      {
        type: "p",
        text: "QR codes carry spare data so they still read when dirty or damaged. There are [four levels](https://www.qrcode.com/en/about/error_correction.html); DENSO WAVE says Level M, about 15%, is the most used, and higher levels make the code larger. A logo in the middle uses up that safety margin. If you add one, keep it small, choose a high level, and test more carefully.",
      },
      { type: "h3", text: "File format" },
      {
        type: "ul",
        items: [
          "**SVG, EPS or PDF** for anything printed. These are vector formats that stay sharp at any size, so ask for one if the code goes on a sign or vehicle.",
          "**PNG** for screens, email and small prints. Download it at the size you need or larger, and do not stretch a small one.",
          "**Avoid JPG.** Its compression blurs the hard edges between squares.",
        ],
      },
      { type: "h2", id: "test-before-printing", text: "Test before you print the full run" },
      {
        type: "ol",
        items: [
          "**Print one proof** at final size on the final material. A code that works on your monitor can fail on glossy, curved or textured stock.",
          "**Scan it with at least one iPhone and one Android phone,** including an older one, using the normal camera app.",
          "**Stand where customers will stand,** in the light they will have. Check for glare on laminate and glass.",
          "**Turn off Wi-Fi** and open the page on mobile data. If it is slow, fix that first with our [mobile speed guide](/blog/mobile-speed-optimization).",
          "**Check the page does what the sign promised.** A code that says \"See the menu\" should open the menu, not the homepage.",
          "**Look in Google Analytics** for your test visits under the right source.",
        ],
      },
      { type: "h2", id: "where-to-put-it", text: "Where to put it, and what to say beside it" },
      {
        type: "p",
        text: "A QR code helps when someone is standing still with a phone in hand. Always say in a few words what they will get, and print the short address underneath for anyone who cannot or will not scan.",
      },
      {
        type: "ul",
        items: [
          "**Tables and counters:** \"See the menu\", \"Order ahead\", \"Join the list\".",
          "**Shop window:** \"Closed? Book online\", pointing to your booking or contact page.",
          "**Business cards and leave-behinds:** a page with your services and a contact button.",
          "**Packaging and invoices:** care guides, reordering, or a page to ask a question.",
          "**Parked vehicles and yard signs:** a quote request page. Never design one to be scanned from a moving car.",
        ],
      },
      {
        type: "p",
        text: "On your own website or in an email, use a normal button instead: the reader is already on the device. If the code is meant to collect reviews, Google makes one for you, and our guide on [getting more Google reviews](/blog/how-to-get-more-google-reviews) covers it with wording you can use.",
      },
      { type: "h2", id: "qr-code-scams", text: "QR code scams: protect your customers and yourself" },
      {
        type: "p",
        text: "People cannot read a QR code by eye, and scammers rely on that. The [FTC warns](https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information) that they cover real codes, for example on parking meters, with their own, and send codes by text or email with an urgent story. A [2026 FTC alert](https://consumer.ftc.gov/consumer-alerts/2026/08/unexpected-package-you-got-could-be-brushing-scam) describes codes tucked into packages nobody ordered. The code can lead to a fake page that collects passwords or card numbers.",
      },
      {
        type: "p",
        text: "**For the codes you display:**",
      },
      {
        type: "ul",
        items: [
          "Check public ones regularly for a sticker placed on top. Printing the code into the sign, rather than sticking it on, makes tampering easier to spot.",
          "Use your own domain and print it beside the code, so customers can compare it with the preview on their phone.",
          "Do not send people straight from a code to a page that demands a password or payment without context.",
        ],
      },
      {
        type: "p",
        text: "**For the codes you scan:** read the address before opening it, look for misspellings or swapped letters, and do not scan codes in unexpected messages or packages. If a message seems real, reach the company through a number or website you already know. [How to spot phishing emails](/blog/how-to-spot-phishing-emails) covers the other signs.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Do QR codes expire?" },
      {
        type: "p",
        text: "A static QR code has no expiry date. It works as long as the address inside it works. A dynamic code depends on the company that forwards it, so it can stop when a trial or subscription ends.",
      },
      { type: "h3", text: "Can I change where a QR code goes after printing it?" },
      {
        type: "p",
        text: "You cannot change the pattern, but you can change what the address does. If the code holds a short address on your own domain, edit the redirect and the printed code opens the new page.",
      },
      { type: "h3", text: "Is it really free to use a QR code for a business?" },
      {
        type: "p",
        text: "Yes. DENSO WAVE says no license is needed to use QR codes that follow the published standards, and browsers such as Chrome and Edge make them at no charge. What some companies charge for is dynamic forwarding, statistics and design features.",
      },
      { type: "h3", text: "Why won't my QR code scan?" },
      {
        type: "p",
        text: "The usual causes are a code that is too small, weak contrast, a cropped margin, a blurry stretched image, or glare. Print it larger in black on white with a clear border, and test again. If it scans but shows an error, the problem is the page or the redirect, not the code.",
      },
      { type: "h3", text: "Should a QR code go to my homepage?" },
      {
        type: "p",
        text: "Rarely. Send people to the page that matches the sign: the menu, the booking form or the product guide.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Pick one placement and one short address, set up the redirect, make the code and test a printed proof.",
      },
      {
        type: "p",
        text: "All of this depends on having a domain you control and a page that loads quickly on a phone. You can [search for a domain](/domain-name) if you do not have one yet, or see our [restaurant websites](/restaurant-websites) if a menu is what you need to share. If you host with Serverlys and get stuck on the redirect, [support](/support) can help by email or chat.",
      },
    ],
  },
];
