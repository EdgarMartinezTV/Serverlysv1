import type { Article } from "../types";

/**
 * Rewritten 2026-12-13 (slug kept: it already ranks).
 *
 * Sources (checked 2026-12-13):
 *   - Serverlys email plans: src/app/(en)/business-email/page.tsx PLANS and
 *     the email-plans capture: Email Essentials $5.95/mo (2 accounts, 35 GB),
 *     Business Plus $7.95/mo (5 accounts, 45 GB), Enterprise Pro $14.95/mo
 *     (20 accounts, 60 GB), billed monthly, one-time $2.95 setup fee; webmail,
 *     IMAP 993, POP3 995, SMTP 465/587 on mail.serverlys.com, TLS.
 *   - Hosting + cPanel mailboxes: the create-an-email-account tutorial says
 *     "Every Serverlys hosting plan can create these inboxes"; FREE cPanel is
 *     on the plan card. No mailbox count or storage is claimed for hosting.
 *   - Google Workspace: workspace.google.com/pricing, Business Starter $7,
 *     Standard $14, Plus $22 per user/month with annual commitment (the page
 *     also advertised a new-customer promotion, not quoted here).
 *   - Microsoft 365: list prices rose July 1, 2026 (Microsoft licensing FAQ;
 *     The Register, Office Watch, Red River): Business Basic $7, Standard
 *     $14, Premium $22 per user/month, annual commitment. microsoft.com
 *     refused automated fetches, so the article says "around" and links it.
 *   - Gmail / Yahoo sender rules: support.google.com/a/answer/81126 and
 *     senders.yahooinc.com/best-practices (all senders SPF or DKIM, PTR, TLS,
 *     spam rate under 0.3%; 5,000+/day to Gmail: SPF + DKIM + DMARC p=none or
 *     stricter, alignment, one-click unsubscribe; Yahoo: honor unsubscribes
 *     within 2 days).
 *   - Gmail ending POP "Check mail from other accounts" and Gmailify:
 *     support.google.com/mail/answer/16604719.
 * The old version's "$60–$180/year per user" saving was dropped (stale).
 */
export const article: Article = {
  slug: "setup-business-email",
  title: "How to Create a Professional Business Email",
  seoTitle: "How to Create a Professional Business Email (2026)",
  description:
    "Create a professional business email on your own domain: compare the options and prices, set it up step by step, add SPF, DKIM and DMARC, and pick good names.",
  category: "Getting started",
  published: "2026-07-18",
  updated: "2026-12-13",
  body: [
    {
      type: "p",
      text: "A professional business email is an address on your own domain, like `hello@yourbusiness.com`, instead of a free `@gmail.com` or `@yahoo.com` address. Customers trust it more, it matches your website, and the address belongs to your business rather than to whoever happened to create a free account years ago.",
    },
    {
      type: "p",
      text: "Setting one up takes about half an hour. You need a domain, a provider to host the mailboxes, and a few DNS records so your messages reach the inbox instead of spam. This guide compares the main options and prices as of December 2026, walks through setup step by step, and covers the authentication rules Gmail and Yahoo now enforce.",
    },
    {
      type: "callout",
      title: "The short version",
      text: "Register a domain if you do not have one. Choose where your mailboxes live: the email included with cPanel hosting, a dedicated business email plan, or Google Workspace or Microsoft 365 if you want their office apps. Create the mailbox, point your domain's MX records at the provider, and publish SPF, DKIM and DMARC records. Then add the account to your phone and computer, and use clear, consistent names such as `firstname@` for people and `hello@` or `support@` for shared roles.",
    },
    { type: "h2", id: "why-business-email", text: "Why a business email on your own domain matters" },
    {
      type: "ul",
      items: [
        "**Trust.** People are more willing to open an invoice, quote or password reset from `accounts@yourbusiness.com` than from a random free address.",
        "**Brand.** Every email repeats your domain name, which is also your website address.",
        "**Control.** The business owns the domain, so it owns the addresses. When someone leaves, you can reset their mailbox or redirect it, rather than losing their customer conversations.",
        "**Deliverability.** With proper authentication (SPF, DKIM and DMARC), mail from your own domain is easier for Gmail, Outlook and Yahoo to verify, which helps it land in the inbox.",
        "**Room to grow.** You can add `sales@`, `support@` and a mailbox for each new hire under the same domain.",
      ],
    },
    { type: "h2", id: "what-you-need", text: "What you need before you start" },
    {
      type: "ol",
      items: [
        "**A domain name.** If you do not have one yet, [register a domain](/register-domain) first. Our guide on [choosing a domain name](/blog/how-to-choose-a-domain-name) helps you pick one that works for email too: short, easy to spell aloud and without hyphens.",
        "**An email provider.** Compared in the next section.",
        "**Access to your domain's DNS,** usually at your registrar or in your hosting control panel, so you can add the records that route and authenticate your mail.",
      ],
    },
    { type: "h2", id: "options", text: "Your options compared (prices as of December 2026)" },
    {
      type: "p",
      text: "There are four common ways to host business email. The right one depends on how many people need mailboxes and whether you want a full office suite.",
    },
    {
      type: "table",
      head: ["Option", "Price (Dec 2026)", "Best for", "Things to know"],
      rows: [
        ["Email included with cPanel hosting", "Part of your hosting plan", "Solo owners and small teams who already have hosting", "Mail shares the server with your website; you manage it in cPanel"],
        ["Serverlys business email", "From $5.95/month for 2 mailboxes (one-time $2.95 setup)", "Small teams who want email on its own plan, priced per plan rather than per user", "Webmail, IMAP, POP3 and SMTP; works with Outlook, Apple Mail, iPhone and Android"],
        ["[Google Workspace](https://workspace.google.com/pricing)", "Business Starter $7 per user/month with an annual commitment", "Teams that live in Gmail, Google Drive, Docs and Meet", "Priced per user; flexible monthly billing costs more than the annual price"],
        ["Microsoft 365", "Business Basic around $7 per user/month with an annual commitment, after Microsoft's July 2026 price change", "Teams that use Outlook, Word, Excel and Teams", "Priced per user; see Microsoft's [2026 pricing FAQ](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates-FAQ) and its site for current rates"],
      ],
    },
    {
      type: "p",
      text: "The cost difference grows with your team. Per-user suites charge for every mailbox, while a plan with a fixed number of mailboxes costs the same whether you use two or five. On the other hand, if your team needs shared documents, video meetings and an office suite, Google Workspace or Microsoft 365 bundles all of that with the email.",
    },
    { type: "h3", text: "Serverlys business email plans" },
    {
      type: "p",
      text: "Our own email plans all run on the same mail server with the same features; they differ only in the number of mailboxes and storage. **Email Essentials** is $5.95/month for 2 email accounts and 35 GB, **Business Plus** is $7.95/month for 5 accounts and 45 GB, and **Enterprise Pro** is $14.95/month for 20 accounts and 60 GB. Each is billed monthly with a one-time $2.95 setup fee, and includes webmail, IMAP, POP3 and SMTP over encrypted TLS connections.",
    },
    {
      type: "image",
      src: "/blog/plans/email-plans.webp",
      alt: "Serverlys business email plans: Email Essentials at $5.95 a month with 2 email accounts and 35 GB, Business Plus at $7.95 a month with 5 accounts and 45 GB, and Enterprise Pro at $14.95 a month with 20 accounts and 60 GB, each billed monthly with a one-time $2.95 setup fee",
      w: 1408,
      h: 2149,
      caption: "Serverlys business email plans as shown on [serverlys.com/business-email](/business-email), December 2026. Prices in USD; check the page for current pricing.",
      href: "/business-email",
    },
    { type: "h2", id: "step-by-step", text: "How to set up your business email, step by step" },
    {
      type: "p",
      text: "These steps use cPanel, which is what Serverlys hosting uses and what most hosting companies offer. With Google Workspace or Microsoft 365 the order is the same, but you create mailboxes in their admin console instead.",
    },
    { type: "h3", text: "Step 1: Create the mailbox" },
    {
      type: "ol",
      items: [
        "Log in to cPanel (our [cPanel beginner's guide](/blog/cpanel-beginners-guide) shows where to find it).",
        "In the **Email** section, click **Email Accounts**, then **+ Create**.",
        "Choose your domain, type the part before the @ (for example `hello`), and set a strong password, ideally generated and stored in a password manager.",
        "Set a storage limit for the mailbox, or leave it unrestricted if your plan allows, and click **Create**.",
      ],
    },
    {
      type: "p",
      text: "Our tutorial on how to [create an email account](/tutorials/create-an-email-account) shows each screen and how to add the mailbox to your phone.",
    },
    { type: "h3", text: "Step 2: Make sure your domain's mail goes to the right place" },
    {
      type: "p",
      text: "MX records tell the world which server receives email for your domain. If your domain uses your host's nameservers and your mail lives on that host, the MX record is usually set up for you. If you use Google Workspace, Microsoft 365 or a separate email plan, replace the MX records with the ones your provider gives you, and remove the old ones so mail does not split between two places. Our [Google Workspace or Microsoft 365 tutorial](/tutorials/connect-google-workspace-or-microsoft-365) covers that switch.",
    },
    { type: "h3", text: "Step 3: Read and send mail in webmail" },
    {
      type: "p",
      text: "Before setting up any apps, sign in to webmail (on cPanel hosting, usually at `yourdomain.com/webmail`) with the full email address and its password. Send a test message to a personal address and reply to it. If both directions work, the mailbox is live.",
    },
    { type: "h3", text: "Step 4: Add the account to your phone and computer" },
    {
      type: "p",
      text: "Use **IMAP** rather than POP3, so the same messages and folders appear on every device. In cPanel, **Email Accounts** then **Connect Devices** shows the exact server names and ports for your mailbox. On Serverlys email plans, the server is `mail.serverlys.com`, with IMAP on port 993 and SMTP on 465 or 587, all encrypted.",
    },
    {
      type: "table",
      head: ["Setting", "Typical value"],
      rows: [
        ["Username", "Your full email address"],
        ["Incoming (IMAP)", "The mail server shown in Connect Devices, port 993, SSL/TLS"],
        ["Outgoing (SMTP)", "The same server, port 465 (SSL/TLS) or 587 (STARTTLS), authentication on"],
        ["Password", "The mailbox password you set in step 1"],
      ],
    },
    {
      type: "p",
      text: "If you want your business mail inside the Gmail app, add it as an IMAP account in the Gmail mobile app. Google is [ending the POP \"Check mail from other accounts\" feature and Gmailify in Gmail on the web](https://support.google.com/mail/answer/16604719), so do not build your setup around them; forwarding or a proper mail app is more future-proof.",
    },
    { type: "h3", text: "Step 5: Add forwarders and shared addresses" },
    {
      type: "p",
      text: "Not every address needs its own mailbox. A forwarder sends mail for `info@` or `billing@` to one or more existing inboxes, which saves mailbox slots on plans with a fixed number. Our tutorial to [set up email forwarding](/tutorials/set-up-email-forwarding) walks through it.",
    },
    { type: "h2", id: "authentication", text: "Set up SPF, DKIM and DMARC so you land in the inbox" },
    {
      type: "p",
      text: "These three DNS records prove that mail claiming to come from your domain really does. Without them, your messages are more likely to go to spam, and anyone can send email that looks like it came from you. Our [SPF, DKIM and DMARC guide](/blog/email-security-spf-dkim-dmarc) explains them in depth; here is what each does.",
    },
    {
      type: "table",
      head: ["Record", "What it does", "How to add it"],
      rows: [
        ["SPF", "Lists the servers allowed to send email for your domain. Only one SPF record per domain", "A TXT record starting `v=spf1`; include every service that sends as you"],
        ["DKIM", "Adds a digital signature to each message so receivers can confirm it was not altered", "Your provider generates it; on cPanel, open Email Deliverability. See the [DKIM tutorial](/tutorials/set-up-dkim)"],
        ["DMARC", "Tells receivers what to do when SPF or DKIM fail, and sends you reports", "A TXT record at `_dmarc`, starting at `p=none`, then tightening. See the [DMARC tutorial](/tutorials/set-up-dmarc)"],
      ],
    },
    {
      type: "p",
      text: "A sensible starting DMARC record looks like this. It changes nothing about delivery yet, but sends you reports so you can see every service sending as your domain before you tighten the policy:",
    },
    {
      type: "code",
      lang: "dns",
      code: "Type:  TXT\nName:  _dmarc\nValue: v=DMARC1; p=none; rua=mailto:dmarc-reports@yourbusiness.com",
    },
    { type: "h3", text: "What Gmail and Yahoo require from senders" },
    {
      type: "p",
      text: "Since February 2024, Gmail and Yahoo have published requirements for everyone who sends to their users. According to [Google's sender guidelines](https://support.google.com/a/answer/81126) and [Yahoo's sender best practices](https://senders.yahooinc.com/best-practices/):",
    },
    {
      type: "ul",
      items: [
        "**All senders** need SPF or DKIM, valid forward and reverse DNS for their sending servers, a TLS connection, and a spam complaint rate below 0.3%.",
        "**Bulk senders** (Google defines this as more than 5,000 messages a day to Gmail accounts) need SPF, DKIM and DMARC (a `p=none` policy is acceptable), a From domain aligned with SPF or DKIM, and one-click unsubscribe on marketing mail. Google advises keeping spam rates below 0.1%, and Yahoo asks that unsubscribes be honored within two days.",
      ],
    },
    {
      type: "p",
      text: "A small business sending day-to-day email will rarely hit the bulk threshold, but setting up all three records anyway is the best protection against landing in spam and against someone spoofing your domain. If you send newsletters through a marketing platform, add it to your SPF record and set up its DKIM, too. If messages still go to spam, see [why your emails are going to spam](/blog/why-are-my-emails-going-to-spam).",
    },
    { type: "h2", id: "naming", text: "Naming conventions that age well" },
    {
      type: "table",
      head: ["Use", "Good choices", "Avoid"],
      rows: [
        ["People", "`firstname@` for small teams; `firstname.lastname@` once two people share a first name", "Nicknames, numbers, anything you would not say on the phone"],
        ["General enquiries", "`hello@`, `contact@` or `info@`", "Publishing your personal mailbox on the website"],
        ["Support", "`support@` or `help@`, ideally shared or forwarded to several people", "Routing support to one person who might be away"],
        ["Money", "`billing@` or `accounts@`", "Mixing invoices into a busy personal inbox"],
        ["Sales", "`sales@` or `quotes@`", "Different addresses on different pages for the same thing"],
      ],
    },
    {
      type: "p",
      text: "Pick one pattern for people and stick to it, so customers can guess an address correctly. Use role addresses (`support@`, `billing@`) on your website and invoices, so they keep working when staff change. And keep a separate mailbox or forwarder for automated mail such as receipts and notifications, so it does not bury customer messages.",
    },
    { type: "h2", id: "common-mistakes", text: "Common mistakes" },
    {
      type: "ul",
      items: [
        "**Two SPF records.** Only one is allowed; a second makes SPF fail for everything. Merge them into one.",
        "**Forgetting other senders.** Your website's contact form, invoicing tool and newsletter service all send as your domain and need to be in SPF and signed with DKIM.",
        "**Leaving old MX records** when switching providers, so some mail goes to the old server.",
        "**Sharing one password** across several people instead of giving each person a mailbox or using forwarders.",
        "**Weak passwords and no 2FA** on email accounts. Whoever controls your inbox can reset most of your other accounts. Turn on [two-factor authentication](/blog/two-factor-authentication) wherever your provider offers it.",
        "**Letting the domain expire.** When the domain lapses, email stops too. Turn on auto-renew.",
      ],
    },
    { type: "h2", id: "faq", text: "Frequently asked questions" },
    { type: "h3", text: "Can I create a business email for free?" },
    {
      type: "p",
      text: "You always need a domain, which has a yearly cost, but the mailbox itself can be included at no extra cost if your hosting plan comes with email in cPanel. Free webmail services do not let you use your own domain. Dedicated business email plans and office suites such as Google Workspace or Microsoft 365 charge a monthly fee for the mailboxes.",
    },
    { type: "h3", text: "How much does a professional email address cost?" },
    {
      type: "p",
      text: "As of December 2026, Serverlys business email starts at $5.95 a month for two mailboxes plus a one-time $2.95 setup fee, Google Workspace Business Starter is $7 per user per month with an annual commitment, and Microsoft 365 Business Basic is around $7 per user per month with an annual commitment after Microsoft's July 2026 price change. Email included with cPanel hosting costs nothing beyond the hosting plan. Add the yearly cost of your domain to any of these.",
    },
    { type: "h3", text: "Can I use my business email in Gmail or Outlook?" },
    {
      type: "p",
      text: "Yes. Add the account to Outlook, Apple Mail or the Gmail mobile app using IMAP for incoming and SMTP for outgoing mail, with the server names your provider shows (in cPanel, under Email Accounts and Connect Devices). Google is ending the POP-based \"Check mail from other accounts\" feature in Gmail on the web, so use the mobile app, a desktop mail app or forwarding instead.",
    },
    { type: "h3", text: "Do I need SPF, DKIM and DMARC for a small business?" },
    {
      type: "p",
      text: "Yes. Gmail and Yahoo require every sender to use SPF or DKIM, and require all three from bulk senders. Even at low volume, having all three makes your mail easier to trust, helps it reach the inbox and stops others from spoofing your domain. Start DMARC at p=none to collect reports, then tighten it once every legitimate sender passes.",
    },
    { type: "h3", text: "What is the best email address format for a business?" },
    {
      type: "p",
      text: "Use firstname@yourbusiness.com for individuals in a small team, switching to firstname.lastname@ as the team grows, and role addresses such as hello@, support@ and billing@ for shared functions. Keep the pattern consistent, avoid numbers and nicknames, and put role addresses on your website so they keep working when staff change.",
    },
    { type: "h2", id: "next-steps", text: "Next steps" },
    {
      type: "p",
      text: "If you already have hosting with cPanel, create your first mailbox now and then add SPF, DKIM and DMARC. If you want email on its own plan with a fixed number of mailboxes, [see Serverlys business email plans](/business-email). Either way, follow up with our [email deliverability tutorial](/tutorials/email-deliverability) so your first messages land in the inbox.",
    },
  ],
};
