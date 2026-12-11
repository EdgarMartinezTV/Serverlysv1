/**
 * One article published 2026-12-11 (Getting started).
 *
 *   · not-receiving-emails
 *                         "why am i not receiving emails", "not receiving
 *                         emails", "not receiving emails on iphone", "not
 *                         receiving emails on my phone", "not receiving
 *                         emails outlook", "not receiving emails gmail", "my
 *                         email not receiving emails", "my email not coming
 *                         in", "my email not coming through", "my email not
 *                         syncing", "my email not updating on iphone", "my
 *                         email not downloading", "my email not working
 *                         today". Angle: email on your own domain
 *                         (you@yourbusiness.com), still useful for anyone.
 *                         The question is the first H2, answered in its first
 *                         two sentences. Built around one test (webmail vs
 *                         the phone) that splits device problems from server
 *                         / DNS problems, then a symptom → cause → where-to-
 *                         fix table and the causes in that order.
 *                         Linked, not repeated: email-mailbox-full (quota),
 *                         why-are-my-emails-going-to-spam and
 *                         email-security-spf-dkim-dmarc (YOUR outgoing mail),
 *                         setup-business-email (app settings and ports),
 *                         what-happens-when-a-domain-expires, and the
 *                         tutorials create-an-email-account,
 *                         set-up-email-forwarding,
 *                         connect-google-workspace-or-microsoft-365 and
 *                         email-deliverability.
 *
 * cPanel labels are stock cPanel (Jupiter): Email → Email Accounts, Track
 * Delivery, Email Filters, Global Email Filters, Spam Filters, Forwarders,
 * Email Routing (Automatically Detect / Local / Backup / Remote Mail
 * Exchanger). Email Routing and Forwarders are the labels already used in
 * src/data/tutorials/email.ts for the Serverlys cPanel. Track Delivery,
 * Email Filters and Spam Filters are stock cPanel tools but were not checked
 * on the Serverlys server, so the Serverlys section does not name them.
 * Serverlys email facts are the ones on /business-email (IMAP, POP3,
 * webmail). Bounce codes are the standard SMTP ones. iPhone / Outlook / Gmail
 * menu paths are described the way current versions word them; where they
 * vary by version, the text says so. No invented stats, no competitor, no
 * price.
 */
import type { Article } from "./types";

export const batch20261211Inbound: readonly Article[] = [
  {
    slug: "not-receiving-emails",
    title: "Why am I not receiving emails? How to find the missing mail",
    seoTitle: "Not receiving emails? How to find the missing mail",
    description:
      "Not receiving emails on your business address, your iPhone, Outlook or Gmail? One quick test tells you where the problem is, then the fix for each cause.",
    category: "Getting started",
    published: "2026-12-11",
    body: [
      {
        type: "p",
        text: "A customer says \"I sent you an email yesterday\" and there is nothing in your inbox. Or your phone has shown no new mail since this morning, which never happens. Or the contact form on your website has gone quiet for a week. Somewhere between the sender and you, the email is getting lost, delayed or put somewhere you are not looking.",
      },
      {
        type: "p",
        text: "The good news: email very rarely just vanishes. It is almost always sitting in another folder, stuck on the way, or being sent to the wrong place by one setting. This guide starts with a two-minute test that tells you which half of the problem you are dealing with, then walks through each cause and where to fix it. It is written for an address on your own domain, like `you@yourbusiness.com`, but most of it works for any email account.",
      },
      {
        type: "h2",
        id: "why-am-i-not-receiving-emails",
        text: "Why am I not receiving emails?",
      },
      {
        type: "p",
        text: "You are usually not receiving emails because of one of three things: the mail arrives but is filtered somewhere you do not look (spam, a rule, another folder), your phone or email app is not syncing with the server, or the mail never reaches your mailbox at all because of a full mailbox, a forwarder, or DNS records pointing to the wrong place. Checking whether the missing email shows up in webmail tells you straight away which of these it is.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Send yourself a test from a Gmail or other outside account. Then open **webmail** in a browser. **If the test is in webmail but not on your phone**, the problem is the phone or app: check its sync (Fetch) settings, re-enter the password, and make sure no old device is set up with **POP** and deleting mail. **If it is not in webmail either**, check **Spam**, your **filters and rules**, **Forwarders** and whether the **mailbox is full**, then use **Track Delivery** in cPanel to see if the message reached the server at all. Nothing there? Check your domain's **MX records** and that the **domain has not expired**, and ask the sender for the bounce message.",
      },
      { type: "h2", id: "quick-test", text: "Step 1: The two-minute test that tells you where to look" },
      {
        type: "p",
        text: "Before you change any setting, find out where the email stops. You need two things: an outside email account (a personal Gmail, Outlook.com or iCloud address is perfect) and your business email's **webmail**, which you open in a browser instead of the app.",
      },
      {
        type: "ol",
        items: [
          "**Send a test from the outside account** to your business address. Use a plain subject like \"Test 1\" and a line of text, no attachments.",
          "**Wait two or three minutes**, then open webmail. On cPanel hosting it is usually at `yourbusiness.com/webmail`, or open it from **Email → Email Accounts → Check Email** in cPanel. Our [log in to cPanel tutorial](/tutorials/log-in-to-cpanel) shows where cPanel is.",
          "**Look in the inbox and in the Spam or Junk folder.** Webmail shows what is really on the server, with no phone app in between.",
          "**Check the outside account** you sent from. If a bounce message (\"Delivery Status Notification\", \"Undeliverable\" or \"Address not found\") has come back, keep it: it says exactly why the email was refused.",
        ],
      },
      {
        type: "p",
        text: "Now you know which half you are in:",
      },
      {
        type: "ul",
        items: [
          "**The test is in webmail, but not on your phone or in Outlook:** the server is fine. The problem is the device or the app. Go to [the device section](#device).",
          "**The test is not in webmail either:** the problem is on the way in: a filter, a forwarder, a full mailbox, your DNS or the domain itself. Go to [the server section](#server).",
          "**The test arrived fine, but one particular person's emails do not:** the problem is probably between that sender and you. Go to [the sender section](#sender).",
        ],
      },
      { type: "h2", id: "symptoms", text: "Symptom, likely cause and where to fix it" },
      {
        type: "p",
        text: "If you already know roughly what is going on, this table points you straight to the fix:",
      },
      {
        type: "table",
        head: ["What you notice", "Likely cause", "Where to fix it"],
        rows: [
          ["Mail is in webmail but not on your iPhone", "The phone only checks now and then, or the account needs its password again", "iPhone **Settings → Mail → Accounts → Fetch New Data**, or re-enter the password"],
          ["Mail appears on one device, then disappears from the others", "A computer or old phone is set up with **POP** and deletes mail after downloading it", "That device's account settings: switch to IMAP or leave a copy on the server"],
          ["Some emails never arrive, others do", "Spam filter, a filter or rule, or a blocked sender", "Spam folder, cPanel **Email Filters** / **Global Email Filters**, Outlook **Rules**, Gmail **Filters and Blocked Addresses**"],
          ["Senders get \"mailbox full\" or \"quota exceeded\"", "The mailbox has used all its storage", "See our [mailbox full guide](/blog/email-mailbox-full)"],
          ["Nothing has arrived since you moved hosts or switched to Google Workspace or Microsoft 365", "The domain's **MX records** point to the old server, or point somewhere you are not checking", "Your DNS (Zone Editor) and cPanel **Email Routing**"],
          ["Website form emails stopped, but normal email works", "cPanel thinks it still handles your email (Email Routing set to Local)", "cPanel **Email Routing** → Remote Mail Exchanger"],
          ["Mail goes to a different inbox, or a copy goes elsewhere", "A forwarder or a forwarding rule", "cPanel **Forwarders**, or forwarding in Gmail or Outlook"],
          ["All email stopped at once, website down too", "The domain expired, or its DNS was changed", "Your domain registrar: renew it, then check the DNS"],
          ["Senders get \"address not found\" or \"user unknown\"", "The address does not exist, or was typed wrong", "cPanel **Email Accounts**: check the exact spelling"],
          ["Email stopped working \"today\" for everyone", "An outage at your email provider", "Your provider's status page, or your host's support"],
        ],
      },
      { type: "h2", id: "device", text: "If webmail has the email but your phone or app does not" },
      {
        type: "p",
        text: "Good news: the email arrived and nothing is lost. Your phone or computer is simply not showing it. These are the usual reasons people say their email is \"not syncing\", \"not updating\" or \"not downloading\".",
      },
      { type: "h3", text: "1. Your iPhone only checks for mail now and then" },
      {
        type: "p",
        text: "An iPhone gets new mail in one of three ways: **Push** (the server tells the phone the moment mail arrives), **Fetch** (the phone checks on a schedule) or **Manual** (only when you open the Mail app). Most email on your own domain, set up as an IMAP account, cannot use Push, so the phone falls back to Fetch. If Fetch is set to Manual or Hourly, it can look as if your email is not coming in.",
      },
      {
        type: "ol",
        items: [
          "Open **Settings → Mail → Accounts → Fetch New Data**. On newer iOS versions, Mail sits under **Settings → Apps → Mail**, and the accounts list is called **Mail Accounts**.",
          "Make sure **Push** is turned on at the top (it is used where the account supports it).",
          "Tap your business account and choose **Fetch** if Push is not offered.",
          "At the bottom, set the schedule to **Every 15 Minutes** (or the shortest option shown).",
          "Open the Mail app and pull down on the inbox to check now.",
        ],
      },
      {
        type: "p",
        text: "**Low Power Mode** also pauses fetching in the background. If your battery icon is yellow, mail only arrives when you open the app.",
      },
      {
        type: "p",
        text: "On Android, the idea is the same: in your email app's account settings, look for a sync setting (often called **Sync** or **Sync frequency**) and make sure it is on. Battery-saving modes and per-app battery limits can stop an email app from checking in the background, so check those too.",
      },
      { type: "h3", text: "2. Another device is set up with POP and deletes the mail" },
      {
        type: "p",
        text: "There are two ways an app can collect your email. **IMAP** keeps the mail on the server and shows the same inbox on every device. **POP** (or POP3) downloads the mail to one device and, depending on its settings, deletes it from the server afterwards.",
      },
      {
        type: "p",
        text: "So if an old laptop, a desktop at the office or a former employee's computer still has your address set up with POP, it can quietly collect every new email before your phone ever sees it. The mail is not lost, it is on that computer. Signs of this: messages show up in webmail for a few minutes, then disappear; or they only ever appear on one machine.",
      },
      {
        type: "ul",
        items: [
          "Find every device and app that has the address set up, including old ones.",
          "On each, check the account type. If it says POP, remove the account and add it again as **IMAP**. Our [business email setup guide](/blog/setup-business-email) has the IMAP settings.",
          "If you must keep POP on one machine, turn on the option to leave a copy on the server. In Outlook it is **Leave a copy of messages on the server**, in the account's advanced settings.",
          "Changing the mailbox password (cPanel **Email Accounts → Manage**) and entering the new one only on your own devices also cuts off any device you forgot about.",
        ],
      },
      { type: "h3", text: "3. The password changed, or the app's settings are wrong" },
      {
        type: "p",
        text: "If the mailbox password was changed, every phone and app using the old one stops receiving mail. Some ask for the new password straight away; others fail silently and just show an old inbox. The same happens if the incoming server, port or security setting is wrong, for example after moving to a new host.",
      },
      {
        type: "ul",
        items: [
          "Open the account in your app and look for an error, a warning icon or a \"Cannot get mail\" message.",
          "Re-enter the password. If you are not sure what it is, set a new one in cPanel under **Email Accounts → Manage** and use that.",
          "Check the incoming server name, port and security setting against the ones in our [business email setup guide](/blog/setup-business-email), or the settings your host gives you (in cPanel: **Email Accounts → Connect Devices**).",
          "If nothing works, remove the account from the app and add it again. With IMAP nothing is lost: everything is still on the server.",
        ],
      },
      { type: "h3", text: "4. The app is hiding it in another folder or tab" },
      {
        type: "ul",
        items: [
          "**Outlook:** the inbox may be split into **Focused** and **Other** tabs. Check **Other**. Then check **Junk Email**, and any rules that move mail (see below).",
          "**Gmail:** check the **Promotions**, **Social** and **Updates** tabs, and **All Mail**, which shows everything except Spam and Trash.",
          "**Phone apps:** some only show the inbox. If your server's spam filter moves suspected spam into a folder called `spam`, you may only see that folder in webmail. In the iPhone Mail app, tap **Mailboxes** and open your account to see all its folders.",
          "**Search for the sender's address** in the app's search box, not just their name.",
        ],
      },
      { type: "h3", text: "5. You read your business email inside Gmail" },
      {
        type: "p",
        text: "Many people read their business address inside their personal Gmail, either because cPanel forwards it there or because Gmail collects it with **Check mail from other accounts** (POP). If that collection stops, so does your mail, while webmail still has everything. In Gmail on a computer, open **Settings → See all settings → Accounts and Import** and look at **Check mail from other accounts**: it shows when Gmail last checked and any error. Google has been phasing out this POP collection in Gmail on the web, so if it no longer works, the reliable alternatives are adding the address to the Gmail mobile app or another app as an IMAP account, or a forwarder (our [email forwarding tutorial](/tutorials/set-up-email-forwarding) shows how).",
      },
      { type: "h2", id: "server", text: "If the email is not in webmail either" },
      {
        type: "p",
        text: "Now the email is being stopped, filtered or sent elsewhere before it reaches your inbox. Work down this list. The first check tells you whether it reached your server at all.",
      },
      { type: "h3", text: "1. Ask the server: did it arrive? (Track Delivery)" },
      {
        type: "p",
        text: "cPanel has a tool called **Track Delivery** (in the **Email** section) that shows what the mail server did with each message it handled: delivered, rejected, deferred (it will try again) or still in progress, and why.",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Email → Track Delivery**.",
          "Type your business address as the recipient and run the report.",
          "Look for your test message (and the missing customer email) by sender and time. Click the information icon on a line to see the details.",
        ],
      },
      {
        type: "p",
        text: "What it tells you:",
      },
      {
        type: "ul",
        items: [
          "**Delivered** to your mailbox, but you cannot find it: it is in a folder you are not looking at. Check Spam, filters (step 3) and the device section above.",
          "**Delivered** somewhere else, such as another address: a forwarder or filter sent it on (step 4).",
          "**Rejected** or **failed**: the reason is shown, for example a full mailbox or a spam score that was too high.",
          "**Not in the list at all:** the message never reached this server. Either your MX records point somewhere else (step 6), the domain has a problem (step 7), or the sender never sent it (see [the sender section](#sender)).",
        ],
      },
      { type: "h3", text: "2. Spam and junk, including the server's spam filter" },
      {
        type: "p",
        text: "Check the **Spam** or **Junk** folder in webmail, not only on your phone. Then look at the server's own spam filter: in cPanel, open **Email → Spam Filters** if your host offers it. Two settings there can make mail disappear:",
      },
      {
        type: "ul",
        items: [
          "**Automatically Delete New Spam (Auto-Delete):** if this is on, mail above a certain spam score is deleted, not moved. Set too strictly, it can delete real customer emails. Turn it off, or set it to a higher (less strict) score.",
          "**Spam Box:** moves suspected spam into a separate `spam` folder. That is safer, but remember to look in it, because some phone apps do not show it.",
        ],
      },
      {
        type: "p",
        text: "If a real email landed in spam, mark it **Not spam** and add the sender to your contacts, or to the filter's allow list (cPanel Spam Filters has one). That teaches the filter for next time.",
      },
      { type: "h3", text: "3. A filter, rule or blocked sender" },
      {
        type: "p",
        text: "A filter set up years ago, or by someone else, can move, forward or delete messages before you see them. Filters live in more than one place, so check each one you use:",
      },
      {
        type: "table",
        head: ["Where", "Where to find it", "What to look for"],
        rows: [
          ["cPanel, one mailbox", "**Email → Email Filters**, then **Manage Filters** next to the address", "Filters with the action \"Discard Message\", \"Fail with message\" or \"Redirect to Email\""],
          ["cPanel, whole account", "**Email → Global Email Filters**", "The same actions, but they apply to every address on the account"],
          ["Outlook", "**Settings → Mail → Rules** (in the desktop app, **Rules → Manage Rules & Alerts**)", "Rules that move to a folder, delete or forward"],
          ["Outlook blocked list", "**Settings → Mail → Junk email → Blocked senders and domains**", "The sender's address or their whole domain"],
          ["Gmail", "**Settings → See all settings → Filters and Blocked Addresses**", "Filters with \"Delete it\" or \"Skip the Inbox\", and blocked addresses"],
        ],
      },
      {
        type: "p",
        text: "Delete any filter you do not recognise or no longer need. If a sender is on a blocked list, remove them and ask them to send again.",
      },
      { type: "h3", text: "4. A forwarder is sending your mail somewhere else" },
      {
        type: "p",
        text: "A **forwarder** passes mail for one address on to another inbox. If someone set up `info@yourbusiness.com` to forward to a personal Gmail, a former employee or an old address, that is where the mail goes. If the forwarder was created without a mailbox for the same address, nothing is kept on the server at all.",
      },
      {
        type: "p",
        text: "In cPanel, open **Email → Forwarders** and check both lists: **Email Account Forwarders** and **Forward All Email for a Domain**. Remove any you do not want, or check that the destination address is still right. Our [email forwarding tutorial](/tutorials/set-up-email-forwarding) explains how forwarders and mailboxes work together. Also check for forwarding inside Gmail or Outlook themselves, which works the same way.",
      },
      { type: "h3", text: "5. The mailbox is full" },
      {
        type: "p",
        text: "When a mailbox reaches its storage limit, new mail is refused and the sender gets a \"mailbox full\" or \"quota exceeded\" bounce. You can still read and send, which is why it often goes unnoticed. In cPanel, **Email → Email Accounts** shows each address's storage use. Our guide to a [full email mailbox](/blog/email-mailbox-full) covers how to clear space safely and raise the limit.",
      },
      { type: "h3", text: "6. Your MX records point to the wrong place" },
      {
        type: "p",
        text: "Your domain's **MX records** are the line in its DNS that tells the world which server receives your email. If they point to the wrong place, mail is delivered there instead, and you will not see it in your mailbox. This is the classic cause when email stops right after one of these:",
      },
      {
        type: "ul",
        items: [
          "**You moved your website to a new host** and changed the nameservers without copying the MX records. Mail now goes to the new host, where your mailboxes may not exist yet, or still goes to the old host, where nobody checks.",
          "**You switched to Google Workspace or Microsoft 365.** Mail now goes there. If you are still checking the old cPanel mailbox on your phone, it will be empty. Or the switch was only half done, and old MX records are still catching some of the mail.",
          "**Someone edited the DNS** for another reason, such as adding a website builder or a new service, and removed or changed the MX records.",
        ],
      },
      {
        type: "p",
        text: "To check where your mail goes, use our [DNS propagation checker](/dns-propagation-checker), type your domain and choose **MX**. The answer should point to the service you actually use: your host's mail server (often `mail.yourbusiness.com` or the server name on cPanel hosting), Google (`smtp.google.com`) or Microsoft (`…mail.protection.outlook.com`). If it points anywhere else, fix the MX record where your DNS is managed. Our tutorial on how to [connect Google Workspace or Microsoft 365](/tutorials/connect-google-workspace-or-microsoft-365) walks through the records step by step.",
      },
      {
        type: "p",
        text: "Then check **Email Routing** in cPanel (**Email → Email Routing**), which tells the server whether it should keep your mail or pass it on. It has four options: **Automatically Detect Configuration**, **Local Mail Exchanger**, **Backup Mail Exchanger** and **Remote Mail Exchanger**.",
      },
      {
        type: "ul",
        items: [
          "**Your mailboxes are in cPanel:** it should be **Local Mail Exchanger** (or Automatically Detect, showing Local).",
          "**Your email is at Google Workspace, Microsoft 365 or another provider:** it should be **Remote Mail Exchanger**. If it is left on Local, mail your own website sends to you, such as contact form messages and order notifications, is delivered into a cPanel mailbox nobody reads. This is why \"my website's form emails stopped\" is so often a routing problem.",
        ],
      },
      { type: "h3", text: "7. Your domain has expired" },
      {
        type: "p",
        text: "Email on your own domain only works while the domain is registered. When it expires, the registrar usually stops its DNS from working, so senders' servers can no longer find your MX records and the mail bounces. Usually the website goes down at the same moment. Log in to your domain registrar, check the expiry date and renew it if needed. Our guide on [what happens when a domain expires](/blog/what-happens-when-a-domain-expires) explains the grace period and how to get it back.",
      },
      { type: "h2", id: "sender", text: "If only one sender's emails do not arrive" },
      {
        type: "p",
        text: "When most mail arrives but one person or company says they keep emailing you, the most useful thing in the world is their **bounce message**. Ask them to forward it to you, or to send it to a personal address if your business inbox is the problem. Most bounces contain a three-digit code and a short reason:",
      },
      {
        type: "table",
        head: ["Bounce says", "What it means", "What to do"],
        rows: [
          ["`550 5.1.1` user unknown, or \"address not found\"", "The address does not exist on your server", "Check the spelling they used, and that the mailbox exists in cPanel **Email Accounts**. Our [create an email account tutorial](/tutorials/create-an-email-account) shows how to add one"],
          ["`552` mailbox full, or quota exceeded", "Your mailbox is out of space", "Free up space: [mailbox full guide](/blog/email-mailbox-full)"],
          ["`550` or `554` rejected, blocked, or spam", "Your server or spam filter refused their message", "Check cPanel **Spam Filters** and blocked senders, and send the bounce to your host"],
          ["`4.x.x` deferred, or \"will retry\"", "A temporary problem. Their server will try again for a while", "Wait an hour. If it keeps failing, it becomes a 5.x.x bounce with a clearer reason"],
          ["\"Domain not found\" or \"DNS error\"", "Their server could not find where to deliver mail for your domain", "Check your MX records and that the domain has not expired (steps 6 and 7)"],
          ["No bounce at all, and nothing in Track Delivery", "The message never left their side, or went to their own spam or outbox", "Ask them to check the address they used and their Sent folder"],
        ],
      },
      {
        type: "p",
        text: "If the problem is the other way round, and it is **your** emails that do not reach other people or land in their spam, that is a different set of fixes. Our guide on [why your emails go to spam](/blog/why-are-my-emails-going-to-spam) and the explainer on [SPF, DKIM and DMARC](/blog/email-security-spf-dkim-dmarc) cover it, and the [email deliverability tutorial](/tutorials/email-deliverability) sets up all three records in order.",
      },
      { type: "h2", id: "prevent", text: "How to stop missing emails in the future" },
      {
        type: "ul",
        items: [
          "**Use IMAP on every device**, never POP, unless you have a specific reason. Everything stays on the server and every device shows the same thing.",
          "**Keep an eye on storage.** A mailbox that is nearly full will start refusing mail without warning you.",
          "**Copy your MX records before you change hosts or nameservers,** and check them with the DNS checker afterwards.",
          "**Set your domain to auto-renew,** with a card on file that will not expire first.",
          "**Review filters and forwarders once a year,** especially after someone leaves the business.",
          "**Send yourself a test from an outside account** after any change to email, DNS or hosting. It takes a minute and catches most problems the same day.",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Every Serverlys hosting plan includes cPanel with email, so you can create mailboxes in **Email Accounts**, check them in webmail, and manage **Forwarders** and **Email Routing** yourself, as in this guide. If you would rather keep email separate from your website, our [business email plans](/business-email) give each address IMAP, POP3 and webmail, so it works in your browser, on your phone and in Outlook or Apple Mail. If email is not arriving and you cannot see why, open a ticket from your client area with the address, the sender and roughly when they sent it, plus the bounce message if there is one. Our support team can look at the server's mail logs for your account and tell you what happened to the message.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Why am I receiving some emails but not others?" },
      {
        type: "p",
        text: "When only some emails go missing, it is almost always filtering, not a broken account: a spam filter, a rule, a blocked sender, or (for one sender only) a problem on their side. Check Spam in webmail, your filters in cPanel and your mail app, and ask the sender for the bounce message.",
      },
      { type: "h3", text: "Why is my email not updating on my iPhone?" },
      {
        type: "p",
        text: "Usually the account is set to Fetch on a long schedule or to Manual, Low Power Mode is on, or the password needs entering again. Check **Fetch New Data** in Mail's settings, set it to every 15 minutes, and look for a password prompt or error in the Mail app.",
      },
      { type: "h3", text: "Why did my email stop after I moved my website?" },
      {
        type: "p",
        text: "Moving a website often means changing the domain's nameservers or DNS, and if the MX records were not copied across, mail now goes to the wrong server. Check your MX records with a DNS lookup and set them to your real email provider. If you still use your old host for email, the MX records must keep pointing there.",
      },
      { type: "h3", text: "Why is my email not working today?" },
      {
        type: "p",
        text: "If it stopped suddenly for everyone, first check whether your email provider has an outage: Google and Microsoft both publish status pages for their business email, and your host's support can tell you about theirs. If there is no outage, check that your domain has not expired and that nothing changed in your DNS or passwords today.",
      },
      { type: "h3", text: "How long can an email take to arrive?" },
      {
        type: "p",
        text: "Most arrive within seconds. If the receiving server is busy or refuses a message temporarily, the sender's server keeps retrying, often for a day or more, before it gives up and sends a bounce. So a \"late\" email can still turn up hours after it was sent.",
      },
    ],
  },
];
