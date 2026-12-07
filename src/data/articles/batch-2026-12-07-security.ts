/**
 * One article published 2026-12-07 (Security).
 *
 *   · how-to-spot-phishing-emails
 *                         "how to spot a phishing email", "phishing email
 *                         signs", aimed at small business owners, with a
 *                         holiday-season angle. The question is the first H2
 *                         and is answered in its first two sentences (reel
 *                         method). domain-renewal-scams (fake registrar
 *                         invoices in depth), email-security-spf-dkim-dmarc
 *                         (the DNS records in depth), two-factor-
 *                         authentication and website-hacked-recovery are
 *                         linked, not repeated.
 *
 * "We will never ask you for your password" is quoted from our own
 * /information-security-policy page; "never ask for payment by gift card,
 * crypto or bank transfer to a personal account" from domain-renewal-scams.
 * The only external link is the FTC's real, free reportfraud.ftc.gov.
 * No invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261207Security: readonly Article[] = [
  {
    slug: "how-to-spot-phishing-emails",
    title: "How to spot a phishing email: a guide for small business owners",
    seoTitle: "How to spot a phishing email (small business guide)",
    description:
      "Phishing emails fake urgency, fake invoices and fake suspension notices to steal passwords and money. Here are the warning signs, what to do if you clicked, and how to protect your own domain.",
    category: "Security",
    published: "2026-12-07",
    body: [
      {
        type: "p",
        text: "Every small business gets them: an invoice you do not remember, a warning that your website is about to be suspended, a message from \"the boss\" asking for a quick favor. Some are real. Many are phishing emails, written to make you click a link, open a file or send money before you stop to think.",
      },
      {
        type: "p",
        text: "You do not need to be a security expert to catch them. Most phishing emails give themselves away with the same handful of signs. This guide shows you what to look for, what to do if you already clicked, and how to stop criminals from sending fake emails in your own business's name.",
      },
      {
        type: "h2",
        id: "how-to-spot-a-phishing-email",
        text: "How can you spot a phishing email?",
      },
      {
        type: "p",
        text: "You can spot most phishing emails by checking three things: who really sent it, where the links actually go, and whether it is pushing you to act fast. A real company rarely demands immediate payment, asks for your password or sends you to a login page through an email link.",
      },
      {
        type: "p",
        text: "If any of those feel off, do not click. Open a new browser tab, go to the company's website by typing the address yourself or using a bookmark, and log in there. If the message was real, you will find the same notice waiting in your account.",
      },
      {
        type: "callout",
        title: "The 10-second check",
        text: "Before you click anything: 1. Read the sender's full email address, not just the name. 2. Hover over the link (on a phone, press and hold) and read where it really goes. 3. Ask yourself why it is in such a hurry. If any answer looks wrong, stop and check by logging in directly.",
      },
      { type: "h2", id: "warning-signs", text: "The warning signs, one by one" },
      { type: "h3", text: "1. The sender's address does not match the company" },
      {
        type: "p",
        text: "Email programs show a display name, such as \"Billing Department\", and hide the real address. Anyone can type any display name. Tap or click the name to see the full address. Look at the part after the @: a real message from a company comes from that company's own domain, not from a free webmail address or a domain with extra words, swapped letters or an unusual ending.",
      },
      {
        type: "p",
        text: "A correct-looking sender is a good sign, not a guarantee: domains without the protections described further down can be faked.",
      },
      { type: "h3", text: "2. It creates urgency or fear" },
      {
        type: "p",
        text: "\"Final notice.\" \"Your account will be closed in 24 hours.\" \"Payment failed, act now.\" Pressure is the scammer's main tool, because people make mistakes when they rush. Real companies send reminders ahead of time and give you a way to check in your account. The more urgent an email sounds, the more slowly you should read it.",
      },
      { type: "h3", text: "3. A fake invoice or payment request" },
      {
        type: "p",
        text: "Fake invoices are aimed straight at businesses, because businesses pay invoices every day. They may look like a bill from a supplier, a software subscription, a shipping company or a service you have never used. Common versions include a \"past due\" invoice with a link to pay, and a message saying a supplier has changed bank details and future payments should go to a new account.",
      },
      {
        type: "p",
        text: "Never change payment details because of an email alone. Call the supplier on a phone number you already have, not the one in the message, and confirm. Our guide to [domain renewal scams](/blog/domain-renewal-scams) shows what fake invoices for domains look like in detail.",
      },
      { type: "h3", text: "4. Fake domain-renewal or hosting-suspension notices" },
      {
        type: "p",
        text: "These are especially effective against website owners: \"your domain expires today\", \"your hosting has been suspended\", \"your email storage is full, verify your account\", \"your SSL certificate has expired\". They often copy the logo and layout of a real registrar or host and link to a fake login page that steals your password.",
      },
      {
        type: "p",
        text: "The safe habit is simple: **never log in through the link in the email.** Go to your registrar's or host's website by typing the address yourself, log in, and check there. A real renewal, unpaid invoice or suspension will show in your account. You can also look up who your domain is really registered with, and when it expires, in a free [WHOIS lookup](/whois-lookup).",
      },
      { type: "h3", text: "5. Look-alike links" },
      {
        type: "p",
        text: "The text of a link and its real destination can be completely different. Before you click, hover over it on a computer, or press and hold on a phone, and read the address that appears. Watch for tricks such as a real company name buried inside a longer address, a letter swapped for a number, an extra hyphen or word, or a different ending, for example yourbank-secure-login.com instead of the real domain.",
      },
      {
        type: "p",
        text: "Read the address from right to left, starting at the first single slash. The part just before the ending (.com, .net and so on) is who really owns the page. Everything to the left of it can be made up.",
      },
      { type: "h3", text: "6. Unexpected attachments" },
      {
        type: "p",
        text: "Files can carry malware, or open a fake login page. Be wary of attachments you were not expecting, especially compressed files (.zip), documents that ask you to \"enable content\" or \"enable macros\", and files with double endings such as invoice.pdf.exe. If a known contact sends an unexpected file, check with them by phone or a separate message before opening it, because their account may have been taken over.",
      },
      { type: "h3", text: "7. Requests for gift cards, wire transfers or crypto" },
      {
        type: "p",
        text: "A classic small business scam: an email that appears to come from the owner or a manager asks an employee to buy gift cards \"for clients\" and send the codes, or to make an urgent wire transfer while the boss is \"in a meeting\". Real businesses do not pay suppliers or reward clients by emailing gift card codes. Any request for gift cards, crypto or a transfer to a new account should be confirmed in person or by phone.",
      },
      { type: "h3", text: "8. It asks for passwords, codes or personal details" },
      {
        type: "p",
        text: "No legitimate company needs you to send your password by email, and nobody should ask you for the one-time code from your authenticator app or text messages. If someone asks for a code you just received, they are almost certainly trying to log in as you.",
      },
      { type: "h2", id: "holiday-season", text: "Why phishing gets worse around the holidays" },
      {
        type: "p",
        text: "The end of the year is busy, and scammers know it. Owners are tired, staff are covering for each other, orders and shipments are everywhere, and year-end invoices and renewals are expected. That makes fake messages easier to believe. Watch especially for:",
      },
      {
        type: "ul",
        items: [
          "**Fake delivery notices** asking you to pay a small fee or \"reschedule\" a package through a link.",
          "**Fake order confirmations and refund messages** for purchases you never made, designed to make you click in a panic.",
          "**Gift card requests** dressed up as holiday bonuses for staff or presents for clients.",
          "**Fake year-end invoices and renewals** for domains, hosting, software and directory listings.",
        ],
      },
      {
        type: "p",
        text: "If you run an online shop, this is also the season to make sure your own order emails are clearly branded and sent from your own domain, so customers can tell yours apart from the fakes. Our [year-end website checklist](/blog/year-end-website-checklist) covers other things worth checking before January.",
      },
      { type: "h2", id: "if-you-clicked", text: "What to do if you already clicked" },
      {
        type: "p",
        text: "It happens to careful people too. What matters is acting quickly and calmly. Work through the steps that apply:",
      },
      {
        type: "ol",
        items: [
          "**If you only opened the email,** that alone is usually not a problem. Delete it and do not click anything else in it.",
          "**If you typed a password into a page,** go to the real website yourself and change that password now, then change it anywhere else you used the same one.",
          "**Turn on two-factor authentication** for that account, and for your email, hosting and domain accounts. See our guide to [two-factor authentication](/blog/two-factor-authentication).",
          "**Check the account for changes:** new forwarding rules in your email, new users, changed payment or contact details.",
          "**If you entered card or bank details or sent money,** call your bank or card provider straight away, using the number on your card or statement.",
          "**If you opened an attachment,** disconnect the computer from the internet and run a full scan with up-to-date security software. If anything looks wrong, get professional help.",
          "**If your website or hosting login was involved,** check your site for unknown files or users. Our [hacked website recovery plan](/blog/website-hacked-recovery) walks through it.",
          "**Tell your team** so nobody else falls for the same message, and report it. In the US you can report fraud to the Federal Trade Commission at [reportfraud.ftc.gov](https://reportfraud.ftc.gov). Forward the email to the company being impersonated too.",
        ],
      },
      { type: "h2", id: "spf-dkim-dmarc", text: "Stop scammers from sending email as your business" },
      {
        type: "p",
        text: "Phishing is not only about the emails you receive. Criminals can also send emails that pretend to come from your domain, for example fake invoices to your customers from billing@yourbusiness.com. Three DNS records let receiving mail servers tell your real email apart from forgeries:",
      },
      {
        type: "table",
        head: ["Record", "What it does", "In plain terms"],
        rows: [
          ["SPF", "Lists the servers allowed to send email for your domain", "The guest list"],
          ["DKIM", "Adds a digital signature to each message you send", "A tamper-proof seal"],
          ["DMARC", "Tells receiving servers what to do with mail that fails SPF and DKIM, and sends you reports", "The rule for gatecrashers"],
        ],
      },
      {
        type: "p",
        text: "With all three in place and DMARC set to quarantine or reject, most mail providers will send forged messages to spam or refuse them, instead of delivering them to your customers' inboxes. They also help your real emails stay out of spam. Start DMARC in monitoring mode and tighten it once you know every service that sends mail for you. Our full guide to [SPF, DKIM and DMARC](/blog/email-security-spf-dkim-dmarc) explains each record, and the [DMARC setup tutorial](/tutorials/set-up-dmarc) shows the steps. If your own emails are already landing in spam, see [why your emails are going to spam](/blog/why-are-my-emails-going-to-spam).",
      },
      { type: "h2", id: "protect-your-team", text: "Simple habits that protect your whole team" },
      {
        type: "ul",
        items: [
          "**Agree on a rule:** no payment, bank detail change or gift card purchase happens because of an email alone. It is always confirmed by phone or in person.",
          "**Bookmark the logins that matter:** bank, domain registrar, hosting, email. Use the bookmark, never an email link.",
          "**Use a password manager.** It will not fill your password into a look-alike site, which is a useful warning.",
          "**Turn on two-factor authentication** everywhere it is offered, starting with email.",
          "**Know who your registrar and host are,** and when your domain renews, so fake notices are easy to dismiss.",
          "**Remove old accounts.** Former staff and freelancers with access are a risk. See [who has access to your website](/blog/who-has-access-to-your-website).",
        ],
      },
      { type: "h2", id: "serverlys", text: "How Serverlys helps" },
      {
        type: "p",
        text: "Serverlys will never ask you for your password, not by email, not on a call and not to speed up a support ticket, as our [information security policy](/information-security-policy) states. Every invoice for your domain or hosting is in your client area, where you can log in yourself and check before paying anything. If a message claims to be from us and you are not sure, log in directly or [contact support](/support) and we will tell you whether it is real.",
      },
      {
        type: "p",
        text: "Our [business email](/business-email) runs on your own domain, and our team can help you set up SPF, DKIM and DMARC so criminals have a much harder time sending email in your name. [Web hosting](/hosting) plans run on cPanel with free SSL and daily backups, so if something does go wrong, there is a recent copy of your site to restore.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Can I get hacked just by opening a phishing email?" },
      {
        type: "p",
        text: "Usually not. The danger normally comes from clicking a link, entering details on a fake page or opening an attachment. Keep your email app, browser and computer updated, and delete the message without clicking anything.",
      },
      { type: "h3", text: "How do I know if an email from my domain registrar or host is real?" },
      {
        type: "p",
        text: "Do not use the link in the email. Go to the registrar's or host's website by typing the address yourself, log in, and check your invoices and notices there. If nothing matches the email, it was not real. A [WHOIS lookup](/whois-lookup) also shows your real registrar and expiry date.",
      },
      { type: "h3", text: "Someone is sending fake emails from my business's address. What can I do?" },
      {
        type: "p",
        text: "Set up SPF, DKIM and DMARC for your domain, then move DMARC to quarantine or reject once your real mail passes. Warn your customers about the fake messages, and change your email password and turn on two-factor authentication in case your account itself was used.",
      },
      { type: "h3", text: "Should I reply to a phishing email or click unsubscribe?" },
      {
        type: "p",
        text: "No. Replying confirms your address is active, and an unsubscribe link in a phishing email can be just another malicious link. Mark it as phishing or spam in your email program and delete it.",
      },
      { type: "h3", text: "What should I do if an employee sent money to a scammer?" },
      {
        type: "p",
        text: "Contact your bank immediately, since a fast call gives the best chance of stopping or recovering the payment. Report it to the FTC at reportfraud.ftc.gov, keep the emails as evidence, and review your payment approval rules so it cannot happen the same way again. For larger losses, consider speaking to a lawyer.",
      },
    ],
  },
];
