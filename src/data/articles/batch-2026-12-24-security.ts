/**
 * One article published 2026-12-24 (Security).
 *
 *   · business-email-account-hacked
 *                         "business email hacked what to do", "email account
 *                         hacked what to do", "my email was hacked and
 *                         sending spam", "hacker forwarding rules email",
 *                         "business email compromise what to do", "cpanel
 *                         email hacked" (estimated targets, volumes not
 *                         verified). Owner angle: the signs (sent items you
 *                         didn't write, unknown forwarding and rules, bounce
 *                         storms, contacts reporting phishing, lockouts), a
 *                         first-hour response from a clean device (password,
 *                         sign out sessions, 2FA, forwarding + filters/rules
 *                         incl. hidden ones, recovery email/phone, app
 *                         passwords and connected apps), per-platform steps
 *                         for Google Workspace / Gmail, Microsoft 365 /
 *                         Outlook and cPanel email, telling contacts,
 *                         business email compromise / invoice fraud with the
 *                         FBI IC3 steps and report link, then prevention. The
 *                         question is the first H2 and is answered in its
 *                         first two sentences.
 *
 * Linked, not repeated:
 *   - how-to-spot-phishing-emails (how the password was probably stolen)
 *   - two-factor-authentication (2FA methods in depth)
 *   - password-manager-for-small-business (unique passwords for the team)
 *   - email-security-spf-dkim-dmarc (spoofing vs a real break-in)
 *   - why-are-my-emails-going-to-spam (deliverability after a spam run)
 *   - who-has-access-to-your-website (access audit)
 *   - website-hacked-recovery (if the website is hit too)
 *   - tutorials: set-up-email-forwarding, track-a-missing-email,
 *     restore-a-backup
 *
 * External facts (checked 2026-12-24):
 *   - Google Account help, "Secure a hacked or compromised Google Account":
 *     review security events and Manage devices, change the password, remove
 *     unfamiliar devices, fix recovery phone/email changes, remove "labels,
 *     filters, or forwarding rules you didn't set up", check delegation and
 *     IMAP/POP, turn on 2-Step Verification. support.google.com/accounts/answer/6294825
 *   - Google: "we revoke your app passwords when you change your Google
 *     Account password." support.google.com/accounts/answer/185833
 *   - Google 2SV: Security & sign-in > How you sign in to Google > Turn on
 *     2-Step Verification. support.google.com/accounts/answer/185839
 *   - Gmail filters live under Settings > See all settings > Filters and
 *     Blocked Addresses (support.google.com/mail/answer/6579); forwarding
 *     under the Forwarding and POP/IMAP tab (support.google.com/mail/answer/10350).
 *   - Google Workspace admin: Directory > Users > user > Security; Password >
 *     Reset Password; Sign-in cookies > Reset signs the user out on all
 *     devices, Gmail sessions can take up to an hour; revoke
 *     application-specific passwords; edit recovery information.
 *     knowledge.workspace.google.com/admin/security/manage-a-users-security-settings
 *   - Microsoft Learn, "Respond to a compromised email account in Microsoft
 *     365": symptoms (rules forwarding to unknown addresses, rules moving mail
 *     to Notes / Junk Email / RSS Subscriptions, odd Sent/Deleted Items,
 *     recently added external forwarding, lockouts); steps (disable or reset
 *     password, don't email the new password, app passwords aren't revoked by
 *     a reset, enforce MFA, revoke sessions, review MFA devices, consented
 *     apps, admin roles, forwarding, Get-InboxRule -IncludeHidden).
 *     learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account
 *   - Outlook rules: Settings > Mail > Rules, delete per rule.
 *     support.microsoft.com/office/c24f5dea-9465-4df4-ad17-a50704d66c59
 *   - cPanel docs: Email Accounts > Manage edits password
 *     (docs.cpanel.net/cpanel/email/email-accounts/); Forwarders: Email
 *     Account Forwarders and Forward All Email for a Domain tables, Delete
 *     (docs.cpanel.net/cpanel/email/forwarders/); Email Filters: Manage
 *     Filters per account, "Redirect to Email" action
 *     (docs.cpanel.net/cpanel/email/email-filters/); Global Email Filters
 *     apply to all mail the account's domains receive
 *     (docs.cpanel.net/cpanel/email/global-email-filters/).
 *   - FBI IC3 BEC page: contact your bank immediately, ask for a recall /
 *     Hold Harmless Letter; file a detailed complaint at ic3.gov with banking
 *     details; verify payment changes through a second channel; check
 *     addresses; show full addresses. www.ic3.gov/CrimeInfo/BEC
 *   - IC3 homepage: complaint form at complaint.ic3.gov; IC3 never contacts
 *     you for money. www.ic3.gov
 *
 * Serverlys facts and where they come from:
 *   - Business email runs on Serverlys' mail server, read in webmail or any
 *     app over IMAP/POP3/SMTP, connections encrypted with TLS:
 *     src/app/(en)/business-email/_components (email-faq, feature-showcase).
 *   - Daily backups include email; restore from cPanel or ask support, free:
 *     src/app/(en)/daily-backups/_content.ts.
 *   - Support by email and ConvoAI chat, no phone: /support route.
 * No price quoted, no competitor disparaged, no invented stats.
 */
import type { Article } from "./types";

export const batch20261224Security: readonly Article[] = [
  {
    slug: "business-email-account-hacked",
    title: "Business email account hacked? What to do in the first hour",
    seoTitle: "Business email hacked? What to do in the first hour",
    description:
      "Signs your business email was hacked, the first-hour steps for Google Workspace, Microsoft 365 and cPanel email, how to spot invoice fraud and stop it coming back.",
    category: "Security",
    published: "2026-12-24",
    body: [
      {
        type: "p",
        text: "A client replies to an email you never sent. A supplier asks why you changed your bank details. Your inbox fills with \"undeliverable\" bounces for messages to people you have never heard of. Each of these points to the same thing: someone else is using your business email.",
      },
      {
        type: "p",
        text: "This guide walks through how to confirm it, exactly what to do in the first hour on Google Workspace, Microsoft 365 and cPanel email, how to check whether the attacker tried invoice fraud, and how to make sure it does not happen again.",
      },
      { type: "h2", id: "what-to-do", text: "What should you do when your business email account is hacked?" },
      {
        type: "p",
        text: "From a device you trust, change the mailbox password, sign the account out everywhere and turn on two-factor authentication, then delete any forwarding, filters or inbox rules you did not create, because attackers use them to keep reading your mail after you lock them out. Next, check the recovery email and phone, warn your contacts, and look for fake payment requests sent in your name.",
      },
      {
        type: "p",
        text: "The order matters. Changing the password alone is not enough: open sessions, app passwords and a hidden forwarding rule can all survive a password change.",
      },
      {
        type: "callout",
        title: "The first hour, in one list",
        text: "1. Use a clean device. 2. Change the password to a new, unique one. 3. Sign out all sessions. 4. Turn on two-factor authentication. 5. Delete forwarding, filters and rules you did not set up. 6. Fix the recovery email and phone. 7. Remove app passwords and connected apps you do not recognize. 8. Warn contacts and your bank if money requests went out.",
      },
      { type: "h2", id: "signs", text: "Signs your business email has been hacked" },
      {
        type: "p",
        text: "Sometimes it is obvious. Often it is quiet, because a careful attacker wants to keep reading your mail for weeks. Microsoft's guide to [responding to a compromised Microsoft 365 email account](https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account) lists the classic symptoms, and they apply to any mailbox:",
      },
      {
        type: "ul",
        items: [
          "**Sent or deleted items you did not write**, often urgent requests for money, gift cards or a \"shared document\" link.",
          "**Forwarding you did not set up**, or inbox rules that forward mail to unknown addresses or move messages into folders you never open, such as Junk, RSS Subscriptions or Notes.",
          "**A flood of bounce messages** for mail sent to strangers. That usually means the account is sending spam.",
          "**Contacts reporting phishing from you**, or asking whether an email from you is real.",
          "**Missing replies.** Customers say they answered, but you never saw it, because a rule is hiding or deleting the conversation.",
          "**Password changes or lockouts you did not trigger**, or a mailbox suddenly blocked from sending.",
          "**A changed signature, display name or recovery address.**",
        ],
      },
      {
        type: "p",
        text: "One important check before you panic: a message can show your address without anyone being inside your account. That is spoofing, and it is what SPF, DKIM and DMARC records are designed to stop, as explained in our guide to [email security with SPF, DKIM and DMARC](/blog/email-security-spf-dkim-dmarc). If the messages are not in your Sent folder and there are no rules or logins you do not recognize, spoofing is more likely than a break-in. If you see them in Sent, or find a rule you did not create, treat the account as hacked.",
      },
      { type: "h2", id: "first-hour", text: "The first hour, step by step" },
      { type: "h3", text: "1. Work from a clean device" },
      {
        type: "p",
        text: "If the password was stolen by malware on your laptop, typing a new password on the same laptop hands it straight over. Use a different device you trust, such as a phone that is up to date, and run a malware scan on the suspect computer before you use it for email again. If you are not sure how the password leaked, our guide on [how to spot phishing emails](/blog/how-to-spot-phishing-emails) covers the most common route: a fake sign-in page.",
      },
      { type: "h3", text: "2. Change the password" },
      {
        type: "p",
        text: "Use a long password you have never used anywhere else, ideally generated by a [password manager](/blog/password-manager-for-small-business). If you used the old password on any other site, change it there too, starting with your banking, hosting and domain accounts. If someone else manages your email, do not send the new password by email: Microsoft specifically warns against this, because the attacker may still be reading the mailbox.",
      },
      { type: "h3", text: "3. Sign out every session" },
      {
        type: "p",
        text: "A password change does not always end sessions that are already open. Use your provider's \"sign out everywhere\" or session-revoke option (the exact steps for each platform are below), and check the list of signed-in devices for anything you do not recognize.",
      },
      { type: "h3", text: "4. Turn on two-factor authentication" },
      {
        type: "p",
        text: "With [two-factor authentication](/blog/two-factor-authentication), a stolen password on its own no longer gets anyone in. Use an authenticator app or a security key where you can. While you are there, remove any second-factor method you did not add yourself, such as an unknown phone number or authenticator, since an attacker who registers their own method can get back in.",
      },
      { type: "h3", text: "5. Delete forwarding, filters and rules you did not create" },
      {
        type: "p",
        text: "This is the step people skip, and it is the one attackers count on. A forwarding address or a rule that copies every message containing \"invoice\" or \"payment\" to an outside address keeps working after you change the password. Other rules quietly move replies to a folder you never open, so you do not see customers asking \"Is this really you?\" Check every place mail can be redirected: account-level forwarding, inbox rules or filters, and on cPanel, forwarders and global filters too. Delete anything you do not recognize. If you are unsure, take a screenshot first, then delete it.",
      },
      {
        type: "callout",
        title: "Attackers hide rules",
        text: "Rules are often given harmless names, a single dot, or no name at all, and some are set to act only on messages from one client. Microsoft's own investigation steps include a command that lists hidden inbox rules for exactly this reason. Read what each rule does, not just its name.",
      },
      { type: "h3", text: "6. Check recovery email, phone and delegates" },
      {
        type: "p",
        text: "Attackers change the recovery email or phone so they can reset the password after you change it. Make sure both are yours. Also check for mail delegation (another account allowed to read or send as you) and for IMAP or POP access you do not use.",
      },
      { type: "h3", text: "7. Remove app passwords and connected apps" },
      {
        type: "p",
        text: "App passwords and third-party apps with access to your mailbox can keep working independently of your main password. On Google accounts, changing the password revokes app passwords automatically; on Microsoft 365, Microsoft notes that a password reset does not revoke them, so delete them by hand. Remove any connected app or add-on you did not install.",
      },
      { type: "h2", id: "google-workspace", text: "Google Workspace and Gmail: where to click" },
      {
        type: "p",
        text: "Google's guide to [securing a hacked Google Account](https://support.google.com/accounts/answer/6294825) covers the user side. In short:",
      },
      {
        type: "ol",
        items: [
          "Open your Google Account, go to **Security & sign-in**, review recent security events and the device list, and sign out devices you do not recognize.",
          "Change your password. Google [revokes app passwords](https://support.google.com/accounts/answer/185833) when you do.",
          "Under **How you sign in to Google**, [turn on 2-Step Verification](https://support.google.com/accounts/answer/185839) and check the recovery phone and email.",
          "In Gmail, open **Settings > See all settings**. On **Filters and Blocked Addresses**, [delete filters](https://support.google.com/mail/answer/6579) you did not create. On **Forwarding and POP/IMAP**, remove unknown forwarding addresses. Google also recommends checking mail delegation and IMAP or POP access you do not use.",
        ],
      },
      {
        type: "p",
        text: "If you are the Workspace admin, you can act for the user from the Admin console: **Directory > Users**, select the person, then **Security**. Google's [admin help](https://knowledge.workspace.google.com/admin/security/manage-a-users-security-settings) describes resetting the password, resetting **Sign-in cookies** to sign the user out on all devices (Google notes Gmail sessions can take up to an hour to end), revoking application-specific passwords and correcting the recovery information.",
      },
      { type: "h2", id: "microsoft-365", text: "Microsoft 365 and Outlook: where to click" },
      {
        type: "p",
        text: "Microsoft's [compromised account guide](https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account) is written for admins and is thorough. The essentials for a small business:",
      },
      {
        type: "ol",
        items: [
          "**Block or reset.** Microsoft recommends disabling the account during the investigation if you can; otherwise reset the password to a strong, unique one.",
          "**Revoke sessions** so existing sign-ins stop working, and enforce multifactor authentication.",
          "**Review the user's MFA methods** and remove any you do not recognize.",
          "**Review apps the user consented to** and any admin roles they hold, and remove what should not be there.",
          "**Check forwarding and inbox rules.** In Outlook, open **Settings > Mail > Rules** and [delete rules](https://support.microsoft.com/office/c24f5dea-9465-4df4-ad17-a50704d66c59) you did not create, and check the forwarding setting.",
          "**Delete old app passwords**, since a reset does not revoke them.",
        ],
      },
      {
        type: "p",
        text: "Admins comfortable with PowerShell can list forwarding and every inbox rule, including hidden ones, with the commands from Microsoft's guide:",
      },
      {
        type: "code",
        lang: "powershell",
        code: "# Forwarding on the mailbox\nGet-Mailbox -Identity you@yourbusiness.example | Format-List Forwarding*Address,DeliverTo*\n\n# All inbox rules, including hidden ones\nGet-InboxRule -Mailbox you@yourbusiness.example -IncludeHidden | Format-List Name,Enabled,RedirectTo,Forward*,Identity",
      },
      {
        type: "p",
        text: "If the account sent spam, Microsoft may have blocked it from sending. Its guide explains how an admin removes the user from the **Restricted entities** page once the account is secure.",
      },
      { type: "h2", id: "cpanel-email", text: "cPanel email: where to click" },
      {
        type: "p",
        text: "If your mailbox lives on your web hosting, as Serverlys [business email](/business-email) does, the controls are in cPanel. Log in to cPanel itself (not webmail) from your clean device, and work through these:",
      },
      {
        type: "ol",
        items: [
          "**Change the mailbox password.** Go to **Email Accounts**, click **Manage** next to the address, and set a new password ([cPanel docs](https://docs.cpanel.net/cpanel/email/email-accounts/)). Every phone and mail app using that mailbox will then ask for the new password, which also cuts off any app the attacker set up.",
          "**Check Forwarders.** Open **Forwarders** and look at both the **Email Account Forwarders** table and **Forward All Email for a Domain** ([cPanel docs](https://docs.cpanel.net/cpanel/email/forwarders/)). Delete any forwarder you did not create. Our tutorial on [setting up email forwarding](/tutorials/set-up-email-forwarding) shows what legitimate ones look like.",
          "**Check Email Filters.** Open **Email Filters**, click **Manage Filters** next to the mailbox, and read each rule ([cPanel docs](https://docs.cpanel.net/cpanel/email/email-filters/)). Watch for rules that use **Redirect to Email** to send copies elsewhere, or that discard messages.",
          "**Check Global Email Filters** too, if your cPanel shows them. They apply to all mail your domains receive, not just one mailbox ([cPanel docs](https://docs.cpanel.net/cpanel/email/global-email-filters/)).",
          "**Change the cPanel password** and any other mailbox that shared the old password, and remove access for anyone who no longer needs it.",
        ],
      },
      {
        type: "p",
        text: "Webmail and mail apps sign in to the mail server with the mailbox password, so a new password plus deleted forwarders and filters closes the usual doors. If messages were deleted, every Serverlys plan includes daily backups of the whole account, email included, and you can restore from cPanel or ask our support team to do it at no cost (see [daily backups](/daily-backups) and the [restore a backup](/tutorials/restore-a-backup) tutorial). If you are not sure whether a message reached a client, the [track a missing email](/tutorials/track-a-missing-email) tutorial shows how to check delivery in cPanel.",
      },
      { type: "h2", id: "tell-contacts", text: "Tell your contacts, briefly and from a safe channel" },
      {
        type: "p",
        text: "Once the account is secure, warn the people most likely to have received fake messages: clients, suppliers, your accountant and anyone you exchange invoices with. A short, plain message works best:",
      },
      {
        type: "quote",
        text: "Our email account was accessed by someone else between [dates]. If you received a message from us asking for payment, new bank details or a login, please don't act on it. Our bank details have not changed. If in doubt, call us on the number you already have for us.",
      },
      {
        type: "p",
        text: "Do not include links or attachments in the warning, since people have just learned not to trust them. If the account sent spam, your domain's reputation may take a hit for a while; our guide to [why emails go to spam](/blog/why-are-my-emails-going-to-spam) explains how to check and recover.",
      },
      { type: "h2", id: "invoice-fraud", text: "Check for business email compromise and invoice fraud" },
      {
        type: "p",
        text: "The most expensive part of a hacked mailbox is often not the spam. It is a quiet email sent to a client, in the middle of a real conversation, saying your bank details have changed. The FBI calls this [business email compromise](https://www.ic3.gov/CrimeInfo/BEC) (BEC): a scam that uses a compromised or impersonated business email to get money transferred.",
      },
      {
        type: "p",
        text: "Search your Sent and Deleted folders for words like \"bank\", \"account\", \"wire\", \"payment\", \"invoice\" and \"ACH\" for the whole period the attacker may have had access. Look at the rules you found, too: a rule that hides messages from one client usually means that client was the target.",
      },
      {
        type: "p",
        text: "If money has already gone to the wrong account, the FBI's IC3 guidance is to act fast:",
      },
      {
        type: "ol",
        items: [
          "**Contact the bank that sent the payment immediately.** Ask it to request a recall or reversal and a Hold Harmless Letter or Letter of Indemnity. The FBI says doing this quickly may reduce or eliminate the loss.",
          "**File a complaint with the FBI's Internet Crime Complaint Center** at [ic3.gov](https://www.ic3.gov/), using the [complaint form](https://complaint.ic3.gov/). Include all the details it asks for, especially the banking information.",
          "**Keep the evidence:** the fraudulent emails with full headers, screenshots of the rules you deleted, and the dates.",
        ],
      },
      {
        type: "callout",
        title: "Beware of \"recovery\" offers",
        text: "IC3 says it will never contact you directly for information or money, and that it does not work with private recovery services. Anyone who calls promising to get your money back for a fee is another scam.",
      },
      { type: "h2", id: "prevention", text: "How to keep it from happening again" },
      {
        type: "ul",
        items: [
          "**Two-factor authentication on every mailbox**, especially the owner's, the bookkeeper's and anyone who handles payments.",
          "**A unique password for every account**, kept in a [password manager](/blog/password-manager-for-small-business) the team shares properly instead of in a spreadsheet.",
          "**A payment-change rule.** Any request to change bank details is confirmed by phone, on a number you already had, never one from the email. The FBI's first prevention tip is to verify such requests through a second channel.",
          "**Show full sender addresses** in your mail app, as the FBI also recommends, so lookalike addresses stand out.",
          "**Review forwarding and rules every few months**, not only after an incident.",
          "**Remove old access.** Former staff, contractors and apps that still have mailbox or hosting access are an open door. Our guide to [who has access to your website](/blog/who-has-access-to-your-website) walks through the audit.",
          "**Publish SPF, DKIM and DMARC** so criminals cannot easily send mail that looks like it came from your domain.",
          "**Train for phishing.** Most mailbox takeovers start with a fake sign-in page, and the [phishing guide](/blog/how-to-spot-phishing-emails) shows the tells.",
        ],
      },
      {
        type: "p",
        text: "If the attacker also had your hosting or website login, follow our [hacked website recovery plan](/blog/website-hacked-recovery) as well, because a shared password often means more than one account was opened.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is changing my email password enough?" },
      {
        type: "p",
        text: "No. Open sessions, app passwords, forwarding addresses and inbox rules can all keep working after a password change. Sign out all sessions, turn on two-factor authentication and delete anything that redirects your mail.",
      },
      { type: "h3", text: "How do I know if someone is still reading my email?" },
      {
        type: "p",
        text: "Check the signed-in devices or recent activity in your account, and look at every forwarding setting and rule. In cPanel, check Forwarders and Email Filters for each mailbox. If all of those are clean and the password and 2FA are new, the attacker has lost access.",
      },
      { type: "h3", text: "Someone got an email from my address, but it isn't in my Sent folder. Was I hacked?" },
      {
        type: "p",
        text: "Probably not. That is usually spoofing, where a sender fakes your address without accessing your account. Publishing SPF, DKIM and DMARC makes spoofing far harder. Still check for unknown rules and logins to be sure.",
      },
      { type: "h3", text: "Should I delete the hacked email account and start over?" },
      {
        type: "p",
        text: "Usually not. Deleting the mailbox throws away the evidence and your history, and clients keep writing to the same address anyway. Securing the existing account properly is enough in almost every case.",
      },
      { type: "h3", text: "Do I need to report a hacked email account?" },
      {
        type: "p",
        text: "If money was lost or a payment was redirected, contact your bank right away and file a complaint at ic3.gov. Depending on what data was in the mailbox, you may also have notification duties to customers, so it is worth asking an attorney if personal or financial details were exposed.",
      },
      { type: "h2", id: "next-steps", text: "What to do next" },
      {
        type: "p",
        text: "Work through the first-hour list now, then set a reminder to review forwarding and rules every quarter. If your business email is hosted with us and you would like help checking forwarders, filters or restoring deleted messages, our team answers through [support](/support) by email and ConvoAI chat.",
      },
    ],
  },
];
