/**
 * One article published 2026-11-30.
 *
 *   · email-mailbox-full
 *                         "mailbox full", "email quota exceeded", "552
 *                         mailbox full", "how to free up email storage",
 *                         "cpanel email disk usage", "roundcube empty
 *                         trash". Evergreen support question. No existing
 *                         post covers it: setup-business-email covers app
 *                         settings (IMAP/POP ports) and is linked, not
 *                         repeated.
 *
 * Serverlys facts used are the ones on /business-email (35 / 45 / 60 GB on
 * Essentials / Business Plus / Enterprise Pro, IMAP + POP3 + webmail) and the
 * cPanel included on every hosting plan. cPanel tool names (Email Accounts,
 * Manage, Allocated Storage Space, Email Disk Usage) and Roundcube labels
 * (Settings → Folders, Empty, Server Settings) are stock. Bounce texts are
 * the standard SMTP 552 / 452 wording. No invented stats, no competitor, no
 * price.
 */
import type { Article } from "./types";

export const batch20261130: readonly Article[] = [
  {
    slug: "email-mailbox-full",
    title: "Your email inbox is full: how to free up space (and keep it from filling again)",
    seoTitle: "Email mailbox full? How to free up space",
    description:
      "What \"mailbox full\" and \"quota exceeded\" really mean, where your email storage goes, and how to clear space safely in webmail, cPanel and your phone, without losing messages you need.",
    category: "Getting started",
    published: "2026-11-30",
    body: [
      {
        type: "p",
        text: "The first sign is usually not a warning. It is a customer saying \"I emailed you twice and it bounced\". When a mailbox runs out of space, new messages are turned away, and the people sending them get an error instead of reaching you.",
      },
      {
        type: "p",
        text: "The good news: a full mailbox is one of the easiest email problems to fix, and nothing is lost while you fix it. This guide shows where the space goes, how to clear it safely, and how to stop it happening again.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Check **how big each folder is**. Empty **Trash** and **Spam** first, then deal with **Sent** and old **attachments**. If you still need the old mail, **save a copy to your computer** before deleting it from the server. If the mailbox is simply too small for how you work, **raise its storage limit** in cPanel or move to a larger email plan.",
      },
      { type: "h2", id: "what-it-means", text: "What \"mailbox full\" actually means" },
      {
        type: "p",
        text: "Every mailbox has a storage limit, called a **quota**. Every message you keep, in every folder, counts towards it, attachments included. When the total reaches the limit, the mail server stops accepting new messages for that address.",
      },
      {
        type: "p",
        text: "People who write to you get a bounce message back. The wording varies, but it usually contains one of these:",
      },
      {
        type: "ul",
        items: [
          "`552 Mailbox full` or `552 5.2.2 Quota exceeded`",
          "`452 4.2.2 Over quota` (a temporary error: the sender's server will retry for a while before giving up)",
          "\"The recipient's mailbox is full and can't accept messages now\"",
        ],
      },
      {
        type: "p",
        text: "You can still read and send while the mailbox is full. It is incoming mail that suffers, which is exactly why it is easy to miss: from your side, everything looks normal.",
      },
      { type: "h2", id: "where-space-goes", text: "Where the space usually goes" },
      {
        type: "p",
        text: "It is rarely the inbox itself. In most full mailboxes, the space is in places people do not look:",
      },
      {
        type: "table",
        head: ["Folder", "Why it grows", "Safe to clear?"],
        rows: [
          ["Trash / Deleted", "Deleted messages stay here until the folder is emptied. Some apps never empty it.", "Yes, it is mail you already deleted"],
          ["Spam / Junk", "Fills up quietly, often thousands of messages.", "Yes, after a quick look for anything real"],
          ["Sent", "A copy of every email you send, including every attachment you sent.", "Mostly. Keep what you need, archive the rest"],
          ["Inbox", "Years of newsletters, receipts and notifications.", "Partly. Sort by size or date first"],
          ["Drafts", "Abandoned drafts with attachments.", "Usually"],
        ],
      },
      {
        type: "p",
        text: "Attachments are the real weight. A single message with photos or a PDF can be larger than a thousand plain-text emails. Clearing the 50 biggest messages often frees more space than deleting 5,000 small ones.",
      },
      { type: "h2", id: "check-usage", text: "Step 1: Check how full the mailbox is, and which folder is the problem" },
      { type: "h3", text: "In cPanel" },
      {
        type: "ol",
        items: [
          "Log in to cPanel and open **Email → Email Accounts**.",
          "Find the address. The **Storage** column shows how much it uses and how much it is allowed, for example \"9.6 GB / 10 GB\".",
        ],
      },
      { type: "h3", text: "In webmail (Roundcube)" },
      {
        type: "ol",
        items: [
          "Open webmail and go to **Settings → Folders**.",
          "Click a folder name. The panel on the right shows how many **messages** it holds and its **size**.",
          "Check **Trash**, **Junk**, **Sent** and **Inbox** in turn. You will usually find the culprit in under a minute.",
        ],
      },
      { type: "h2", id: "free-up-space", text: "Step 2: Free up space, easiest wins first" },
      { type: "h3", text: "1. Empty Trash and Spam" },
      {
        type: "p",
        text: "In webmail, go to **Settings → Folders**, click **Trash**, and use **Empty**. Do the same for **Junk**, after a quick scroll to make sure no real customer email is sitting in there. This alone fixes most full mailboxes.",
      },
      {
        type: "p",
        text: "Deleting a message on your phone usually just moves it to Trash. The space only comes back when Trash is emptied, which is why a mailbox can stay full even after you \"deleted everything\".",
      },
      { type: "h3", text: "2. Delete the biggest messages" },
      {
        type: "p",
        text: "In webmail, open the folder and sort by **Size** (click the column header, or use the list options menu to add a Size column). Delete or save the large ones you no longer need. Then empty Trash again.",
      },
      { type: "h3", text: "3. Clear old mail in bulk with cPanel's Email Disk Usage" },
      {
        type: "p",
        text: "For a mailbox with tens of thousands of messages, webmail is slow. cPanel has a tool for this:",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Email → Email Disk Usage**.",
          "Choose the **account** from the list. You will see each folder with its size.",
          "Next to a folder, use **Manage** and pick what to delete, for example messages **older than one year** or **larger than 10 MB**.",
          "Confirm. This deletes directly on the server and cannot be undone, so save anything you need first (step 3 below).",
        ],
      },
      { type: "h2", id: "keep-a-copy", text: "Step 3: Keep a copy of old mail before you delete it" },
      {
        type: "p",
        text: "Many businesses need old email for taxes, disputes or warranty questions. You do not have to keep it all on the server to keep it at all.",
      },
      {
        type: "ul",
        items: [
          "**Download individual messages:** in webmail, select the messages and choose **More → Download**. You get the original files, which open in any email app.",
          "**Archive to your computer:** desktop apps like Outlook, Apple Mail or Thunderbird can move old messages into a local folder on your computer (\"On My Mac\", \"Local Folders\" or an Outlook data file). Once they are local, they no longer count against the mailbox.",
          "**Back up the whole mailbox:** a full cPanel backup includes email. Our [website backup tutorial](/blog/website-backup-tutorial) walks through it.",
        ],
      },
      {
        type: "p",
        text: "Whichever you choose, check the copy opens before you delete the server version.",
      },
      { type: "h2", id: "raise-the-limit", text: "Step 4: Raise the limit, if the mailbox is just too small" },
      {
        type: "p",
        text: "Some people genuinely need a lot of email history: accountants, lawyers, anyone sending large files every day. If clearing space feels like a monthly chore, the mailbox is too small for how you work.",
      },
      {
        type: "ol",
        items: [
          "In cPanel, open **Email → Email Accounts** and click **Manage** next to the address.",
          "Under **Allocated Storage Space**, enter a larger number, or choose **Unlimited**.",
          "Click **Update Email Settings**.",
        ],
      },
      {
        type: "p",
        text: "On web hosting, email shares the same disk as your website, so \"Unlimited\" really means \"up to whatever space your hosting plan has left\". If the whole account is near its limit, you need to free space or move to a plan with more room. Our guide to [how much hosting you need](/blog/how-much-hosting-do-you-need) helps you size it.",
      },
      { type: "h2", id: "pop-vs-imap", text: "A note on POP3: it can make things worse, or better" },
      {
        type: "p",
        text: "If an email app is set up with **POP3**, it downloads messages to one device. Depending on its settings, it either deletes them from the server (saving space, but the mail then only exists on that one device) or leaves a copy there forever (using space, and nobody notices).",
      },
      {
        type: "p",
        text: "For most people, **IMAP** is the better choice: everything stays in sync on your phone, laptop and webmail, and you manage space in one place. Our [business email setup guide](/blog/setup-business-email) has the settings for each.",
      },
      { type: "h2", id: "prevent", text: "How to stop it filling up again" },
      {
        type: "ul",
        items: [
          "**Let webmail empty Trash for you.** In Roundcube, go to **Settings → Preferences → Server Settings** and turn on **Clear Trash on logout**.",
          "**Send links, not attachments, for big files.** A cloud storage link costs your mailbox nothing. A 20 MB attachment is stored once in your Sent folder and again in the recipient's inbox.",
          "**Unsubscribe from newsletters you never open.** They are small, but they never stop.",
          "**Use separate addresses for separate jobs.** Order confirmations, notifications and personal mail do not all need to land in the same mailbox.",
          "**Check the Storage column a few times a year**, for example as part of the [year-end website checklist](/blog/year-end-website-checklist).",
        ],
      },
      { type: "h2", id: "serverlys", text: "How it works at Serverlys" },
      {
        type: "p",
        text: "Every Serverlys hosting plan includes cPanel, so **Email Accounts**, **Email Disk Usage** and webmail are already in your account. If you want email with more room, separate from your website, our [business email plans](/business-email) include 35 GB, 45 GB or 60 GB of storage depending on the plan, with IMAP, POP3 and webmail on every one. If a mailbox is full and you are not sure what is safe to delete, open a ticket from your client area and our support team will take a look with you.",
      },
      { type: "h2", id: "faq", text: "Common questions" },
      { type: "h3", text: "Will I lose the emails that bounced while my mailbox was full?" },
      {
        type: "p",
        text: "Those messages were never delivered, so they are not waiting anywhere on your side. With a temporary `452` error, the sender's server keeps retrying for a while and the message may still arrive once you clear space. With a `552` bounce, the sender has to send it again. If you think you missed something important, ask the sender.",
      },
      { type: "h3", text: "I deleted thousands of emails but the mailbox is still full. Why?" },
      {
        type: "p",
        text: "They are almost certainly in **Trash**. Empty it. If the number still does not move, the storage figure in cPanel can take a few minutes to refresh.",
      },
      { type: "h3", text: "Does a full mailbox affect my website?" },
      {
        type: "p",
        text: "Not directly. But on web hosting, mail and website share the same disk. If the whole account runs out of space, your site can start failing too: uploads stop working, updates fail, and some pages show errors. A mailbox with its own limit set protects the website from that.",
      },
      { type: "h3", text: "How big should my mailbox be?" },
      {
        type: "p",
        text: "For a typical small business user, a few gigabytes is plenty if Trash and Spam are emptied regularly. If you send or receive files every day, plan for 10 GB or more, or archive older mail to your computer once a year.",
      },
    ],
  },
];
