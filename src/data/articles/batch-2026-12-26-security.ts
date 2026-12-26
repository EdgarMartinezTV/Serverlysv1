/**
 * One article published 2026-12-26 (Security).
 *
 *   · stop-contact-form-spam
 *                         "how to stop contact form spam", "contact form
 *                         spam", "stop spam from website contact form",
 *                         "honeypot vs captcha", "Turnstile vs reCAPTCHA"
 *                         (estimated targets, volumes not verified). Answers
 *                         in the first two paragraphs, then layered fixes in
 *                         order of effort, WordPress steps, header injection,
 *                         deliverability, accessibility/privacy, what not to
 *                         do. Defensive only: no bypass detail.
 *
 * Linked, not repeated:
 *   - contact-form-guide (installing WPForms/CF7, building the form, mail
 *     delivery setup), stop-spam-with-spam-filters (tutorial: inbox filter),
 *     email-security-spf-dkim-dmarc, why-are-my-emails-going-to-spam,
 *     web-application-firewall, block-an-ip-address (tutorial),
 *     update-wordpress-plugins-safely, website-accessibility-checklist,
 *     gdpr-website-compliance.
 *
 * External facts (checked 2026-12-26):
 *   - Turnstile: developers.cloudflare.com/turnstile/ (no Cloudflare CDN
 *     needed, WCAG 2.2 AA, managed / non-interactive / invisible);
 *     /turnstile/plans/ (free: up to 20 widgets, 10 hostnames per widget);
 *     /turnstile/get-started/server-side-validation/ (Siteverify mandatory,
 *     300 s, single use).
 *   - reCAPTCHA: docs.cloud.google.com/recaptcha/docs/compare-tiers (10,000
 *     free assessments a month per organization; $8 flat to 100,000);
 *     docs.cloud.google.com/recaptcha/docs/faq (Google is data processor
 *     since 2026-04-02; review privacy disclosures);
 *     developers.google.com/recaptcha/docs/v3 (score, no interaction).
 *   - hCaptcha: hcaptcha.com/pricing (free Basic; Pro $99/mo billed annually
 *     or $139 monthly), hcaptcha.com/accessibility.
 *   - W3C "Inaccessibility of CAPTCHA": w3.org/TR/turingtest/ — "if a
 *     honeypot suffices, use a honeypot"; non-interactive preferred, with a
 *     personal-data caveat.
 *   - OWASP Input Validation Cheat Sheet: validate on the server even when
 *     the browser checks the same fields.
 *   - PHP manual, mail(): additional_headers must be sanitized.
 *   - WPForms: wpforms.com/docs/how-to-prevent-spam-in-wpforms/ and
 *     /docs/setting-up-cloudflare-turnstile/ (labels, 2-second minimum time
 *     default, integrations included in Lite).
 *   - Contact Form 7 6.2.6 plugin source (plugins.svn.wordpress.org/
 *     contact-form-7/trunk/modules): turnstile, recaptcha, akismet and
 *     disallowed-list modules; the latter uses WordPress' "Disallowed Comment
 *     Keys". contactform7.com returned 403, so its docs were not read.
 *   - Akismet: akismet.com/pricing (personal plan is for non-commercial sites).
 *   - Google sender guidelines: support.google.com/mail/answer/81126 (spam
 *     rate under 0.3%, From domain aligned with SPF or DKIM).
 *
 * No plan or price of ours quoted. The code sample is illustrative.
 */
import type { Article } from "./types";

export const batch20261226Security: readonly Article[] = [
  {
    slug: "stop-contact-form-spam",
    title: "How to stop contact form spam without annoying real customers",
    seoTitle: "How to stop contact form spam: 7 fixes in order",
    description:
      "Stop contact form spam in layers: honeypots, time checks, Turnstile or reCAPTCHA, server validation and rate limits, with exact WordPress steps.",
    category: "Security",
    published: "2026-12-26",
    body: [
      {
        type: "p",
        text: "To stop contact form spam, add protection in layers. Start with a hidden honeypot field and a minimum time to submit, which real visitors never notice. If junk still gets through, add a low-friction check such as Cloudflare Turnstile, reCAPTCHA or hCaptcha, and make sure your server verifies it. Then limit repeat submissions and filter messages full of links.",
      },
      {
        type: "p",
        text: "On WordPress, much of this is a matter of switching on settings your form plugin already has. Work in order of effort, and stop once the problem is under control.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Turn on the invisible checks first. Add one challenge service, not three. Validate everything on the server. Send suspected spam to a folder rather than deleting it, never email a copy to an unverified address, and test the form yourself after each change.",
      },
      { type: "h2", id: "why-bots-target-contact-forms", text: "Why bots target contact forms" },
      {
        type: "p",
        text: "Automated scripts crawl the web looking for anything that accepts text, and a small bakery's form looks the same to them as a large company's. They are usually after one of these:",
      },
      {
        type: "ul",
        items: [
          "**Reaching your inbox.** Sales pitches, fake invoices and phishing links arrive in an email your own website sent, so they look more trustworthy.",
          "**Publishing links.** The script may not know whether your form is a comment box that puts links on a page.",
          "**Using your site to email others.** If the form sends a confirmation to whatever address is typed in, a bot can make you email strangers.",
        ],
      },
      { type: "h2", id: "layered-fixes", text: "Seven fixes, in order of effort" },
      {
        type: "table",
        head: ["Layer", "Stops", "Visitor notices?", "Effort"],
        rows: [
          ["1. Honeypot", "Simple bots that fill in every field", "No", "Low"],
          ["2. Time check", "Scripts that submit instantly", "Rarely", "Low"],
          ["3. Challenge service", "More capable automation", "Sometimes", "Low to medium"],
          ["4. Server-side validation", "Requests that skip your page", "No", "Medium"],
          ["5. Rate limiting", "Floods and repeats", "Rarely", "Medium"],
          ["6. Content filters", "Known phrases, repeat pitches", "Only if misjudged", "Low, needs tuning"],
          ["7. Link rules", "Link-stuffed messages", "Only if misjudged", "Low"],
        ],
      },
      { type: "h3", text: "1. Honeypot field" },
      {
        type: "p",
        text: "A honeypot is an extra field people cannot see. Bots that fill in everything fill it in too, and the server rejects the message. In its paper on CAPTCHA accessibility, the W3C advises that [\"if a honeypot suffices, use a honeypot\"](https://www.w3.org/TR/turingtest/) until attacks show you need more. On a custom form, take the field out of the keyboard order, hide it from screen readers, turn autocomplete off, and label it \"Leave this blank\" in case someone does reach it.",
      },
      { type: "h3", text: "2. Minimum time to submit" },
      {
        type: "p",
        text: "People take several seconds to write a message; a script may take none. Reject anything sent within two or three seconds of the form loading, with a polite \"please try again\". Keep the limit low, because autofill makes real people fast. Custom forms have one trap: if the page is cached, a load time printed into the HTML will be old for everyone, so set it when the form is loaded or first used.",
      },
      { type: "h3", text: "3. Turnstile, reCAPTCHA or hCaptcha" },
      {
        type: "p",
        text: "These services judge whether a visitor looks automated and give your form a token to verify. Pick one. The facts below come from each provider's own pages, checked on December 26, 2026:",
      },
      {
        type: "table",
        head: ["Service", "What visitors see", "Free use", "Worth knowing"],
        rows: [
          ["[Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/)", "Often nothing, or a checkbox; no puzzles", "[Up to 20 widgets](https://developers.cloudflare.com/turnstile/plans/), 10 hostnames each", "Your site does not have to use Cloudflare's network; stated as WCAG 2.2 AA compliant"],
          ["[Google reCAPTCHA](https://docs.cloud.google.com/recaptcha/docs/compare-tiers)", "A score in the background (v3), or a checkbox or challenge (v2)", "10,000 assessments a month per organization, across all its sites", "With v3 you choose what to do with a low score"],
          ["[hCaptcha](https://www.hcaptcha.com/pricing)", "A checkbox, and possibly a visual challenge", "Free Basic plan", "Offers [accessibility alternatives](https://www.hcaptcha.com/accessibility)"],
        ],
      },
      {
        type: "p",
        text: "For a typical small business form, Turnstile in its recommended Managed mode is a sensible first choice, because it shows no puzzles and does not require moving your site. If reCAPTCHA already works for you, there is no need to switch.",
      },
      {
        type: "callout",
        title: "The widget alone does not protect you",
        text: "Your server must confirm the token with the provider before accepting the message. Cloudflare's [validation guide](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) calls this step mandatory, and notes that tokens expire after five minutes and are intended for single use. Established form plugins handle it for you; on a custom form, check.",
      },
      { type: "h3", text: "4. Server-side validation" },
      {
        type: "p",
        text: "Checks in the browser help honest visitors fix typos, but a bot can send data straight to your form's address without opening the page. The [OWASP input validation guidance](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) is to validate on the server even when the browser checks the same fields. For a contact form that means:",
      },
      {
        type: "ul",
        items: [
          "Required fields are present, and each has a sensible maximum length.",
          "The email address has a valid format (which does not prove that it exists).",
          "Dropdown values are ones you actually offer.",
          "Single-line fields such as name, email and subject contain no line breaks.",
          "The recipient is fixed on the server, never taken from a hidden form field.",
        ],
      },
      { type: "h3", text: "5. Rate limiting" },
      {
        type: "p",
        text: "Limit how many messages one visitor can send in a period. Five in ten minutes is a reasonable starting point for a small site, to be adjusted from your own logs. Be generous: an office or mobile network can share one IP address. If your site sits behind a CDN, make sure the limit uses the visitor's address and not the CDN's. A [web application firewall](/blog/web-application-firewall) can apply the limit before the request reaches your site.",
      },
      { type: "h3", text: "6. Content filters" },
      {
        type: "p",
        text: "Look at your last 30 spam messages and note the phrases that repeat. Block whole phrases rather than short words, since a filter may match inside other words. A service such as Akismet scores the message for you; its [personal plan](https://akismet.com/pricing/) is for non-commercial sites, so a business should expect to pay. Hold matches for review instead of deleting them.",
      },
      { type: "h3", text: "7. Rules for links" },
      {
        type: "p",
        text: "Few genuine first messages contain several web addresses. Hold anything with two or more links, and reject links in the name, phone and subject fields, where they have no business being.",
      },
      { type: "h2", id: "wordpress-contact-form-spam", text: "How to stop contact form spam in WordPress" },
      {
        type: "p",
        text: "First [update the form plugin safely](/blog/update-wordpress-plugins-safely). If you have not built the form yet, our [WordPress contact form guide](/blog/contact-form-guide) covers installation and setup. Menu names below may shift slightly between versions.",
      },
      { type: "h3", text: "WPForms (including Lite)" },
      {
        type: "ol",
        items: [
          "Open your form in the builder and go to **Settings**, then **Spam Protection and Security**.",
          "Confirm that anti-spam protection is on. WPForms describes it as a multi-layer method based on the honeypot technique.",
          "Check **Enable minimum time to submit**. According to the [WPForms spam documentation](https://wpforms.com/docs/how-to-prevent-spam-in-wpforms/), it is on by default at 2 seconds.",
          "If spam continues, create a Turnstile widget in your Cloudflare account, add your domain, and copy the Site Key and Secret Key.",
          "In WordPress, open **WPForms**, **Settings**, **CAPTCHA**, choose Turnstile, paste both keys and save.",
          "Back in the form, turn on **Enable Cloudflare Turnstile** in the same spam protection section, then save. The [WPForms Turnstile guide](https://wpforms.com/docs/setting-up-cloudflare-turnstile/) has screenshots.",
          "Look for the keyword and country filters. Use keywords first; blocking a country also blocks travelers and customers there.",
        ],
      },
      { type: "h3", text: "Contact Form 7" },
      {
        type: "ol",
        items: [
          "Go to **Contact**, then **Integration**. Contact Form 7 includes modules for Turnstile, reCAPTCHA and Akismet.",
          "Set up Turnstile or reCAPTCHA with your two keys. Use one, not both.",
          "Go to **Settings**, then **Discussion**, and find **Disallowed Comment Keys**. Contact Form 7 checks submissions against this list. Add one phrase or IP address per line.",
          "Choose entries carefully: the list also applies to blog comments and matches inside words, so `press` would match `WordPress`.",
          "For a honeypot, use a separate, actively maintained add-on. Check its last update date and reviews first.",
        ],
      },
      {
        type: "p",
        text: "Using another plugin or a website builder? Search its help pages for \"spam\", \"honeypot\" and \"Turnstile\". Then test: send a normal message from a phone, from a private browser window and using only the keyboard, and confirm that each one arrives.",
      },
      { type: "h2", id: "email-header-injection", text: "Custom forms: prevent email header injection" },
      {
        type: "p",
        text: "An email has headers (From, Subject, Bcc) and a body, and line breaks separate one header from the next. If a script copies a visitor's text straight into a header, a line break hidden in that text could add an extra header, such as a list of new recipients. Your form then sends spam to strangers from your domain. The [PHP manual](https://www.php.net/manual/en/function.mail.php) warns that outside data used in additional headers should be sanitized for this reason.",
      },
      {
        type: "p",
        text: "The defense is simple: keep From and To fixed, reject line breaks in single-line fields, and put the visitor's address only in Reply-To after validating it. A maintained mail library is safer than assembling headers by hand. This simplified example shows the checks, not a complete form handler:",
      },
      {
        type: "code",
        lang: "php",
        code: `<?php
$name    = trim((string) ($_POST['name'] ?? ''));
$email   = trim((string) ($_POST['email'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));
$trap    = (string) ($_POST['company_fax'] ?? ''); // honeypot

$ok = $trap === ''
    && $name !== '' && strlen($name) <= 100
    && !preg_match('/[\\r\\n]/', $name . $email)
    && filter_var($email, FILTER_VALIDATE_EMAIL) !== false
    && $message !== '' && strlen($message) <= 5000;

if (!$ok) {
    http_response_code(422);
    exit('Please check the form and try again.');
}

// Verify the Turnstile token and the rate limit here, before sending.

$headers = [
    'From'         => 'website@example.com', // fixed, on your domain
    'Reply-To'     => $email,                // validated above
    'Content-Type' => 'text/plain; charset=UTF-8',
];
mail('hello@example.com', 'Website inquiry', "From: $name\\n\\n$message", $headers);`,
      },
      { type: "h2", id: "form-spam-and-deliverability", text: "How form spam hurts your email deliverability" },
      {
        type: "p",
        text: "Form spam is more than a nuisance, because your website sends email in response to it. That can damage your domain's reputation:",
      },
      {
        type: "ul",
        items: [
          "**Auto-replies to strangers.** Bots enter other people's addresses, or invented ones. Your \"thanks for contacting us\" email then bounces or gets reported as spam.",
          "**Spam wrapped in your own notifications.** Every junk message is relayed to you from your domain, links included. If you mark it as spam, you may be teaching your mailbox to distrust your own website.",
          "**Forged sender addresses.** Some forms put the visitor's address in From. Your server is not authorized to send for their domain, so the message can fail authentication and a real inquiry may disappear.",
        ],
      },
      {
        type: "p",
        text: "Google's [email sender guidelines](https://support.google.com/mail/answer/81126) tell senders to keep reported spam rates below 0.3%. When you send little email, a handful of complaints weighs more. Turn off the auto-reply while you are under attack. If you keep one, never repeat the visitor's message in it. Then check your [SPF, DKIM and DMARC records](/blog/email-security-spf-dkim-dmarc), and if real mail is already suffering, work through [why your emails go to spam](/blog/why-are-my-emails-going-to-spam).",
      },
      { type: "h2", id: "accessibility-and-privacy", text: "Accessibility and privacy trade-offs" },
      {
        type: "p",
        text: "Every visible test costs you some real people. Image puzzles are hard or impossible for many visitors with visual, motor or cognitive disabilities. The W3C paper prefers non-interactive methods for that reason, while warning that they may expose visitors to the collection of personal data. So the choice is a balance:",
      },
      {
        type: "ul",
        items: [
          "**Prefer invisible checks,** and load a third-party service only on pages that have a form.",
          "**Give people another route.** Show an email address or another way to reach you near the form, and write clear error messages. Our [accessibility checklist](/blog/website-accessibility-checklist) covers the rest of the form.",
          "**Update your privacy policy.** Name the service and its purpose. Google says it has acted as a data processor for reCAPTCHA since April 2, 2026, and [recommends](https://docs.cloud.google.com/recaptcha/docs/faq) removing old references to its own privacy policy and terms while reviewing your disclosures.",
          "**Consider consent.** In some countries, loading a third-party script may need a legal basis or consent. Our [GDPR guide](/blog/gdpr-website-compliance) is a starting point.",
        ],
      },
      { type: "h2", id: "what-not-to-do", text: "What not to do" },
      {
        type: "ul",
        items: [
          "**Do not reply or click \"unsubscribe\".** You may confirm that somebody reads the inbox, or open a harmful page.",
          "**Do not stack three CAPTCHAs.** You will lose customers before you lose the bots.",
          "**Do not silently delete everything suspicious.** One lost inquiry can cost more than a month of junk.",
          "**Do not rely on blocking IP addresses.** Spammers change them easily. The [IP blocker tutorial](/tutorials/block-an-ip-address) is useful for one persistent source, not for a wave.",
          "**Do not put secret keys in page code.** The site key is public; the secret key belongs on the server only.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Why am I suddenly getting so much contact form spam?" },
      {
        type: "p",
        text: "Usually because an automated script has found your form and added it to a list. Check whether an update or redesign switched off protection, then turn on the honeypot and time check, and add a challenge service if it continues.",
      },
      { type: "h3", text: "Is a honeypot better than a CAPTCHA?" },
      {
        type: "p",
        text: "It is a better first step, because visitors never see it and no data goes to a third party. It will not stop bots designed to avoid hidden fields, so add a service such as Turnstile if a honeypot and a time check are not enough.",
      },
      { type: "h3", text: "Can I stop contact form spam without a CAPTCHA?" },
      {
        type: "p",
        text: "Often, yes. A honeypot, a minimum submit time, server-side validation, a rate limit and a rule for links can be enough for a small site.",
      },
      { type: "h3", text: "Why does spam still get through reCAPTCHA?" },
      {
        type: "p",
        text: "Common causes are a server that never verifies the token, a v3 score threshold that is too lenient, a second unprotected form elsewhere on the site, or spam typed by real people. Check those in that order, then add content and link filters.",
      },
      { type: "h3", text: "Will my email spam filter catch contact form spam?" },
      {
        type: "p",
        text: "Not reliably. The notification comes from your own website, so it can look legitimate, and a strict filter may hide real inquiries. Stop the spam at the form, and use the mailbox filter for everything else.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Turn on the honeypot and time check today, send yourself a test message, and count the spam for a week before adding the next layer. For junk that reaches your inbox by other routes, follow the [cPanel spam filter tutorial](/tutorials/stop-spam-with-spam-filters). If your site runs on an old custom form, our [website development](/website-development) team can help you replace it, and Serverlys customers can ask [support](/support) by email or chat.",
      },
    ],
  },
];
