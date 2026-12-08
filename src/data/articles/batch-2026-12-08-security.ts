/**
 * One article published 2026-12-08 (Security).
 *
 *   · password-manager-for-small-business
 *                         "password manager for small business", "how to
 *                         share passwords with employees", "what makes a
 *                         strong password", "NIST password guidelines". The
 *                         question is the first H2 and is answered in its
 *                         first two sentences (reel method). two-factor-
 *                         authentication (setup in depth), who-has-access-to-
 *                         your-website (the access inventory and offboarding
 *                         in depth), how-to-spot-phishing-emails, website-
 *                         hacked-recovery and wordpress-security-guide are
 *                         linked, not repeated.
 *
 * Password guidance follows NIST SP 800-63B (length over composition rules,
 * no forced periodic changes, change on evidence of compromise, screen new
 * passwords against breached and common lists); only those points are stated.
 * The only external link is the free haveibeenpwned.com.
 *
 * Serverlys facts and where they come from:
 *   - "we will never ask you for your password", "we strongly recommend
 *     enabling two-factor authentication" on your account, passwords stored as
 *     salted hashes ("we cannot tell you your password because we do not have
 *     it"), staff admin access requires MFA and is removed when a role ends:
 *     src/app/(en)/information-security-policy/page.tsx (access + encryption).
 *   - cPanel supports 2FA through authenticator apps:
 *     src/data/articles/legacy/two-factor-authentication.ts.
 *   - Hosting on cPanel (two-factor-authentication.ts). WordPress hosting: firewall in front of PHP, scheduled malware scanning,
 *     free SSL, automatic security patching; "keep the admin account on a
 *     password you do not reuse": src/data/faqs.ts (WordPress security FAQ,
 *     scoped to /wordpress-hosting).
 * No product named or ranked, no invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261208Security: readonly Article[] = [
  {
    slug: "password-manager-for-small-business",
    title: "Strong passwords and password managers for small business: a plain-English guide",
    seoTitle: "Password manager for small business: a simple guide",
    description:
      "What makes a password strong today, why reuse is the real danger, which website logins matter most, and how a password manager lets you share access with staff safely.",
    category: "Security",
    published: "2026-12-08",
    body: [
      {
        type: "p",
        text: "Most small businesses run on a handful of logins: the domain, the hosting, the website, the email, the payment account. Often one person set them all up years ago, with one favorite password, and the details now live in a notebook, a spreadsheet or an old text message to a web designer.",
      },
      {
        type: "p",
        text: "That works until it does not. This guide explains what actually makes a password strong today, why reusing one is the biggest risk, which accounts to protect first, and how a password manager lets you share access with staff and contractors without sending passwords around.",
      },
      {
        type: "h2",
        id: "what-makes-a-password-strong",
        text: "What makes a password strong in 2026?",
      },
      {
        type: "p",
        text: "A strong password today is **long, unique to one account, and not on any list of leaked or common passwords**. Length matters far more than swapping letters for symbols, so a random string from a password manager or a passphrase of several unrelated words beats a short, \"complex\" password like `Summer2026!`.",
      },
      {
        type: "p",
        text: "This is also where official guidance has moved. The US National Institute of Standards and Technology (NIST), in its digital identity guidelines (SP 800-63B), tells services to favor length over composition rules, to let people use long passwords and passphrases, to stop forcing password changes on a schedule, and to check new passwords against lists of breached and commonly used ones. A password should be changed when there is a reason to think it has been exposed, not just because 90 days have passed.",
      },
      {
        type: "table",
        head: ["Old habit", "What to do instead", "Why"],
        rows: [
          ["Short password with a capital, number and symbol", "Long password or passphrase", "Length is what makes guessing slow; predictable swaps like @ for a are well known"],
          ["Change every password every 90 days", "Change it when it may have leaked", "Forced changes lead to tiny, guessable edits like adding a 1"],
          ["One good password, used everywhere", "A different password for every account", "One leak should not open every door"],
          ["Passwords in a notebook, sheet or email", "A password manager", "Encrypted, searchable and shareable without exposing the password"],
        ],
      },
      {
        type: "callout",
        title: "A passphrase you can actually remember",
        text: "For the few passwords you must type from memory, such as the password manager itself and your computer login, pick four or more random, unrelated words, for example `copper lantern orbit pickle`. Do not use a song lyric, a quote or anything about your business. Everything else should be a long random password the manager creates for you.",
      },
      { type: "h2", id: "password-reuse", text: "Why reusing a password is the real danger" },
      {
        type: "p",
        text: "Websites get breached all the time, and the stolen email and password lists end up traded online. Criminals then run those pairs, automatically, against thousands of other sites: email, banking, hosting, shops. This is called **credential stuffing**, and it does not need anyone to guess anything. If your password for a forgotten online forum is the same one you use for your business email, a breach at that forum is a breach of your email.",
      },
      {
        type: "p",
        text: "That is why \"unique\" matters more than \"clever\". A very strong password used on ten sites is only as safe as the weakest of those ten. And nobody can remember dozens of unique long passwords, which is exactly the problem a password manager solves.",
      },
      { type: "h2", id: "accounts-that-matter", text: "The accounts that matter most for your website" },
      {
        type: "p",
        text: "Start with the logins that could take your whole online business down, or let someone redirect your money or email. Give each one its own long password and two-factor authentication, in roughly this order:",
      },
      {
        type: "table",
        head: ["Account", "What someone could do with it"],
        rows: [
          ["Business email", "Reset the password of almost every other account, read customer conversations, send invoices in your name"],
          ["Domain registrar", "Point your domain somewhere else, change where your email goes, or transfer the domain away"],
          ["DNS provider (if separate)", "Redirect your website and email without touching the registrar"],
          ["Hosting account and cPanel", "Change or delete your site files, databases, email accounts and backups"],
          ["WordPress or site admin", "Add hidden admin users, malicious plugins or spam pages"],
          ["Payment processor", "Change the bank account payouts go to, or issue refunds"],
        ],
      },
      {
        type: "p",
        text: "Email comes first for a reason: whoever controls the inbox can click \"forgot password\" on everything else. Our guide to [who has access to your website](/blog/who-has-access-to-your-website) shows how to make a simple list of these systems, who can log in to each, and whether two-factor is on.",
      },
      { type: "h2", id: "how-password-managers-work", text: "How a password manager works" },
      {
        type: "p",
        text: "A password manager is an app that stores your logins in an encrypted vault. You unlock it with one strong master password (and ideally two-factor), and it fills in the right username and password on the right site. Most work in the browser, on phones and on computers, and keep everything in sync.",
      },
      {
        type: "ul",
        items: [
          "**It creates passwords for you.** Long, random and different for every account, so reuse stops being an issue.",
          "**It remembers them.** You never need to type or know most of your passwords.",
          "**It protects you from fake login pages.** A manager matches the saved login to the real web address. If it does not offer to fill your password, look closely at the address: you may be on a look-alike phishing page. See [how to spot phishing emails](/blog/how-to-spot-phishing-emails).",
          "**It can warn you.** Many managers flag passwords that are weak, reused or known to have appeared in a breach.",
        ],
      },
      {
        type: "p",
        text: "Several reputable password managers exist, including options built into your browser or phone, standalone apps and open-source tools. For a business, look for: shared vaults or folders, the ability to add and remove team members, two-factor on the vault itself, and an export option so you are never locked in. Pick one your team will actually use, and set it up before you need it.",
      },
      {
        type: "callout",
        title: "Protect the vault like the crown jewels",
        text: "The master password is the one password that unlocks all the others. Make it a long passphrase, never use it anywhere else, turn on two-factor for the vault, and store any recovery codes somewhere safe and offline, such as a sealed envelope in the office safe.",
      },
      { type: "h2", id: "sharing-logins", text: "How to share logins with staff and contractors safely" },
      {
        type: "p",
        text: "Sending a password by email, text or chat leaves a copy sitting in inboxes and phones, often for years, where anyone who gets into those accounts can find it. There are two better options, and the first is always best.",
      },
      {
        type: "ol",
        items: [
          "**Give people their own login.** WordPress, cPanel, most email systems and payment processors let you add separate users. Everyone gets their own password and two-factor, you can see who did what, and removing someone takes one click without changing anything for everyone else.",
          "**When an account cannot have separate users, share it through the password manager.** Put the login in a shared vault or folder for the people who need it. They can use it, and many managers let you share without revealing the password itself. When someone no longer needs it, remove them from the folder and change the password.",
          "**Give the least access that does the job.** A content writer needs an Author or Editor role in WordPress, not Administrator. A bookkeeper needs billing access, not your DNS.",
          "**Never share your own personal login** for the registrar or email. If something goes wrong, you need to know whose account was used.",
        ],
      },
      { type: "h2", id: "two-factor-and-passkeys", text: "Turn on two-factor, and consider passkeys" },
      {
        type: "p",
        text: "A strong, unique password stops credential stuffing and guessing. **Two-factor authentication** (2FA) protects you when a password leaks anyway, because a criminal also needs a code from your phone or a security key. Turn it on for every account in the table above, starting with email. Authenticator apps and security keys are stronger than codes sent by text message. Our [two-factor authentication guide](/blog/two-factor-authentication) walks through setting it up on WordPress, cPanel and common email services.",
      },
      {
        type: "p",
        text: "**Passkeys** are the newer option many services now offer. Instead of a password, your phone or computer holds a private key and unlocks it with your fingerprint, face or device PIN. The website only stores a matching public key, so there is no password to leak in a breach, and a passkey will not work on a fake look-alike site. Where a service you rely on offers passkeys, they are worth turning on. Many password managers can store and share them too.",
      },
      { type: "h2", id: "when-someone-leaves", text: "What to do when someone leaves" },
      {
        type: "p",
        text: "Staff move on, and freelancers finish projects. The day it happens, work through this list:",
      },
      {
        type: "ol",
        items: [
          "**Remove their own accounts** in WordPress, hosting, email, the payment processor and any other system. Reassign their content rather than leaving the account active.",
          "**Remove them from shared vaults** in the password manager.",
          "**Change any shared password they could see**, starting with email, the registrar and hosting.",
          "**Check for leftovers:** extra admin users, forwarding rules in email, SSH keys or FTP accounts in hosting, and API keys in plugins.",
          "**Update your access list** so it reflects who can log in today.",
        ],
      },
      {
        type: "p",
        text: "Our [who has access to your website](/blog/who-has-access-to-your-website) guide covers this offboarding step by step. If you find something you do not recognize, our [hacked website recovery plan](/blog/website-hacked-recovery) explains what to check next.",
      },
      { type: "h2", id: "check-for-breaches", text: "Check whether your logins have leaked" },
      {
        type: "p",
        text: "[Have I Been Pwned](https://haveibeenpwned.com) is a free service that tells you whether an email address appears in known data breaches. Check your business email addresses, and sign up for its free notifications so you hear about new breaches. Its password check is designed so that your actual password is never sent to the site, although if you use a password manager that checks for breached passwords, that is the easier route.",
      },
      {
        type: "p",
        text: "If an address shows up, do not panic: it means a site you used was breached, not that you were hacked. Change the password on that site and anywhere you reused it, and make sure two-factor is on for anything important.",
      },
      { type: "h2", id: "serverlys", text: "Passwords and access on Serverlys" },
      {
        type: "p",
        text: "Serverlys will never ask you for your password, not by email, not on a call and not to speed up a support ticket, as our [information security policy](/information-security-policy) states. Account passwords are stored as salted hashes, so we cannot tell you your password because we do not have it. We strongly recommend turning on two-factor authentication on your Serverlys account, and the same policy requires multi-factor authentication for our own staff's administrative access.",
      },
      {
        type: "p",
        text: "Our [web hosting](/hosting) runs on cPanel, which supports two-factor authentication with an authenticator app, and [WordPress hosting](/wordpress-hosting) plans come with a firewall in front of PHP with scheduled malware scanning, free SSL and automatic security patching. The part that stays with you is the password: keep your admin logins unique and in a password manager. Our [WordPress security guide](/blog/wordpress-security-guide) covers the rest. If you need help giving a contractor access safely, [contact support](/support).",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is it safe to keep all my passwords in one password manager?" },
      {
        type: "p",
        text: "For most small businesses it is far safer than the alternatives, which are reused passwords, spreadsheets and notes. Reputable managers encrypt your vault so that only your master password can unlock it. Protect that master password with a long passphrase and two-factor, and keep recovery codes offline.",
      },
      { type: "h3", text: "How long should a password be?" },
      {
        type: "p",
        text: "Longer is better. For passwords a manager creates, use 16 characters or more, since you never have to type them. For the few you remember, a passphrase of four or more random words is a good target. What matters as much as length is that each password is used on only one account.",
      },
      { type: "h3", text: "Should I make my staff change their passwords every 90 days?" },
      {
        type: "p",
        text: "No. NIST's guidance is not to force periodic changes, because people respond with small, predictable edits. Require long, unique passwords and two-factor instead, and change a password straight away if it may have been exposed or someone with access leaves.",
      },
      { type: "h3", text: "What is the safest way to give my web designer access?" },
      {
        type: "p",
        text: "Create a separate login for them in WordPress and, if they need it, in your hosting, with only the access the job requires. Do not send your own password by email or text. When the project ends, remove their accounts and change any shared passwords.",
      },
      { type: "h3", text: "Do passkeys replace passwords and two-factor?" },
      {
        type: "p",
        text: "On the services that support them, a passkey can replace both: it is something you have (your device) unlocked with something you are or know (your fingerprint, face or PIN), and it cannot be phished. Many services still keep a password as a backup, so keep that one long, unique and in your manager.",
      },
      { type: "h3", text: "My email address appears on Have I Been Pwned. Was I hacked?" },
      {
        type: "p",
        text: "Not necessarily. It means a service you signed up for was breached and your address was in the leaked data. Change the password on that service and anywhere you used the same one, and turn on two-factor for your important accounts.",
      },
    ],
  },
];
