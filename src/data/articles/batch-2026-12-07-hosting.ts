/**
 * One article published 2026-12-07 (Hosting).
 *
 *   · bandwidth-vs-storage
 *                         "bandwidth vs storage", "what is bandwidth in web
 *                         hosting", "how much bandwidth do I need". Explains
 *                         bandwidth, disk storage, inodes and RAM in plain
 *                         words, how to estimate each, what happens at a
 *                         limit and where to read usage in cPanel. The
 *                         question is the first H2 and is answered in its
 *                         first two sentences. how-much-hosting-do-you-need
 *                         (choosing a plan), 503-service-unavailable-error
 *                         (resource faults) and email-mailbox-full (mail
 *                         quota) are linked, not repeated.
 *
 * Plan figures quoted come from the repo: "Unlimited NVMe Storage" and
 * "Unmetered Bandwidth" (src/data/pricing.ts, INCLUDES), RAM 2/4/6/8 GB per
 * tier (src/data/pricing.ts, MEMORY; src/data/faqs.ts) and the fair-use
 * wording "sized for websites, not for file distribution or backup archives"
 * (src/data/faqs.ts, acceptable-use-policy). No inode figure is quoted
 * because none exists in the repo. The bandwidth example is arithmetic on
 * made-up round numbers, labelled as an example. No external tools, no
 * invented stats, no competitor, no price.
 */
import type { Article } from "./types";

export const batch20261207Hosting: readonly Article[] = [
  {
    slug: "bandwidth-vs-storage",
    title: "Bandwidth vs storage: what they mean and how much your website needs",
    seoTitle: "Bandwidth vs storage: what your website needs",
    description:
      "Storage is the space your site's files use; bandwidth is the data sent to visitors. What each means, how much you need and what happens at the limit.",
    category: "Hosting",
    published: "2026-12-07",
    body: [
      {
        type: "p",
        text: "Every hosting plan lists a few numbers next to the price: storage, bandwidth, sometimes RAM or \"inodes\". If you have never run a website before, they all sound like the same thing, and it is hard to tell whether the plan in front of you is enough or far too much.",
      },
      {
        type: "p",
        text: "They are not the same thing, and each one runs out in a different way. This guide explains what each word means in plain language, how to estimate what your own site needs, what actually happens when you hit a limit, and where to check your usage in cPanel.",
      },
      {
        type: "h2",
        id: "bandwidth-vs-storage",
        text: "What is the difference between bandwidth and storage?",
      },
      {
        type: "p",
        text: "Storage (also called disk space) is how much room your website's files take up on the server: pages, images, the database, emails and backups. Bandwidth (also called data transfer) is how much data the server sends out to visitors over a month, every time someone opens a page or downloads a file.",
      },
      {
        type: "p",
        text: "A simple way to picture it: storage is the size of your shop, bandwidth is how many customers walk out carrying things each month. A small shop can be very busy, and a big warehouse can be quiet. That is why the two numbers grow for different reasons.",
      },
      {
        type: "table",
        head: ["", "Storage", "Bandwidth"],
        rows: [
          ["What it measures", "Space your files take up", "Data sent to visitors"],
          ["Grows when you", "Add photos, products, posts, emails, backups", "Get more visitors, or serve heavy pages and downloads"],
          ["Measured as", "A total, in MB or GB", "A monthly amount, in GB"],
          ["Resets?", "No, it stays until you delete files", "Yes, the count starts again every month"],
          ["Typical fix", "Clean up files, emails and old backups", "Make pages lighter, use caching"],
        ],
      },
      { type: "h2", id: "storage", text: "Storage: what uses up your disk space" },
      {
        type: "p",
        text: "On a typical cPanel hosting account, everything you keep on the server counts toward the same storage total. That includes more than the website itself:",
      },
      {
        type: "ul",
        items: [
          "**Website files**: the pages, theme, plugins and code that make up the site.",
          "**Images and media**: usually the biggest part, especially full-size photos uploaded straight from a phone or camera.",
          "**The database**: the posts, products, orders and settings of a WordPress or online store site.",
          "**Email**: on most cPanel plans, every mailbox on your domain is stored on the same account, so years of messages and attachments add up.",
          "**Backups and leftovers**: backup archives you made yourself, old copies of the site, log files and installer files that were never removed.",
        ],
      },
      {
        type: "p",
        text: "A small business website with a handful of pages and properly sized images usually needs very little storage. The things that quietly fill a disk are almost always unresized photos, a mailbox nobody has cleaned in years, and backup files kept inside the account. If email is the problem, our guide on [what to do when a mailbox is full](/blog/email-mailbox-full) walks through clearing it.",
      },
      {
        type: "callout",
        title: "The quickest storage win",
        text: "Resize images before you upload them. A photo straight from a modern phone is often several megabytes; for a web page it rarely needs to be. Our [image optimization guide](/blog/image-optimization-web) shows how, and it makes the site faster too.",
      },
      { type: "h2", id: "bandwidth", text: "Bandwidth: what uses up your data transfer" },
      {
        type: "p",
        text: "Every time someone opens a page, their browser downloads the page itself plus every image, font, script and video on it. All of that data leaves your server and counts as bandwidth. Search engine crawlers and bots count too, because they download pages just like people do.",
      },
      {
        type: "p",
        text: "So bandwidth depends on two things: how heavy your pages are, and how many times they are opened. You can estimate it with one multiplication.",
      },
      { type: "h3", text: "A rough way to estimate your bandwidth" },
      {
        type: "ol",
        items: [
          "Find how heavy a typical page on your site is. Open the page in Chrome, press F12, open the Network tab, reload, and read the transferred total at the bottom.",
          "Find how many page views you get a month. Your analytics shows this; if you are new, make a cautious guess.",
          "Multiply the two, then add some room for bots and busy months.",
        ],
      },
      {
        type: "p",
        text: "For example, with made-up round numbers: if a typical page weighs 2 MB and the site gets 10,000 page views a month, that is about 20,000 MB, or roughly 20 GB a month. Returning visitors usually download less, because their browser keeps images and files it has already seen, so the real figure is often lower.",
      },
      {
        type: "p",
        text: "What makes bandwidth jump is not usually more visitors. It is large files: a video uploaded directly to your hosting instead of embedded from a video platform, big PDF downloads, or a sudden wave of bot traffic. Embedding videos and turning on caching do more than any plan upgrade.",
      },
      { type: "h2", id: "inodes-and-ram", text: "Inodes and RAM, briefly" },
      { type: "h3", text: "Inodes: the number of files" },
      {
        type: "p",
        text: "An inode is one file or folder on the server. Some hosts limit how many you can have, separately from how much space they take. A site can hit an inode limit with lots of disk space left, usually because of thousands of tiny files: cache files, email messages (each one is a file), session files or thumbnails. cPanel usually shows this as \"File Usage\". Clearing old cache folders and emptying email trash brings the count down.",
      },
      { type: "h3", text: "RAM: working memory" },
      {
        type: "p",
        text: "RAM is not storage at all. It is the short-term memory the server gives your site while it builds a page for a visitor. Files sit on the disk forever; RAM is only in use for the moment a request is being handled. More RAM lets your site handle more visitors at the same moment and run heavier things such as a busy online store. When a site runs out, pages slow down or show an error, and the fix is caching, removing heavy plugins or a larger plan, not deleting files.",
      },
      { type: "h2", id: "hitting-a-limit", text: "What happens when you hit a limit" },
      {
        type: "p",
        text: "Each limit fails differently, which is useful: the symptom tells you which one you hit.",
      },
      {
        type: "table",
        head: ["Limit reached", "What you usually see", "What to do"],
        rows: [
          ["Storage full", "Uploads fail, updates fail half-way, new email bounces, the database cannot save", "Delete old backups and emails, resize images, then upgrade if needed"],
          ["Bandwidth (on metered plans)", "The site is switched off until next month, often with a \"Bandwidth Limit Exceeded\" page", "Find the heavy files or bots, move videos off the server, add caching"],
          ["Inodes", "Similar to a full disk: uploads, emails and caches stop being written", "Clear cache folders, old email and leftover files"],
          ["RAM or CPU", "Slow pages, \"503 Service Unavailable\" or \"508 Resource Limit Is Reached\"", "Turn on caching, block bad bots, check plugins"],
        ],
      },
      {
        type: "p",
        text: "The resource errors are covered step by step in our guide to the [503 Service Unavailable error](/blog/503-service-unavailable-error). If your site shows any of these and you are not sure which limit is the cause, check usage first, as described below, before deleting anything.",
      },
      {
        type: "callout",
        title: "\"Unlimited\" still has a fair-use line",
        text: "Plans described as unlimited storage or unmetered bandwidth do not count every gigabyte, but they are sized for running websites. Using hosting as a personal backup drive, a video library or a file-download service falls outside fair use on almost every host, including ours.",
      },
      { type: "h2", id: "check-usage-in-cpanel", text: "How to check your usage in cPanel" },
      {
        type: "p",
        text: "You do not need to guess. cPanel shows all of these numbers, and most of them are on the home page. If you have never logged in, start with [how to log in to cPanel](/tutorials/log-in-to-cpanel).",
      },
      {
        type: "ol",
        items: [
          "**At a glance**: on the cPanel home page, look at the **Statistics** panel on the right. It usually lists Disk Usage, Bandwidth and File Usage (inodes), each with a bar showing how close you are to the limit.",
          "**What is using the space**: open **Files → Disk Usage**. It lists each folder with its size, so you can see whether it is the website, email or old backups taking the room.",
          "**Bandwidth by month**: open **Metrics → Bandwidth** to see how much data the site sent this month and in earlier months, split by web and email traffic.",
          "**RAM, CPU and errors**: on servers running CloudLinux, open **Metrics → Resource Usage**. It shows memory, CPU and entry processes, and whether the account hit any of those limits (shown as \"faults\") in the last day.",
          "**Big mailboxes**: open **Email → Email Accounts**. Each mailbox shows how much space it uses.",
        ],
      },
      {
        type: "p",
        text: "Menu names and positions can vary a little between hosts and cPanel versions; the search box at the top of cPanel finds any of these tools by name. Our [cPanel beginner's guide](/blog/cpanel-beginners-guide) explains the rest of the dashboard.",
      },
      { type: "h2", id: "how-much-you-need", text: "So how much does a small site need?" },
      {
        type: "p",
        text: "For a typical small business website, such as a few service pages, a contact form and a blog, storage and bandwidth are rarely what you run out of first. The numbers that matter more are how many sites the plan allows, how many visitors it is built for and how much RAM it gives you, because those decide how fast the site feels when people actually arrive.",
      },
      {
        type: "ul",
        items: [
          "**A brochure site or portfolio**: small storage needs and modest bandwidth. Any entry-level plan is usually plenty.",
          "**A blog with lots of photos**: storage grows over the years, mostly from images. Resize them and it stays manageable.",
          "**An online store**: the database, product images and order emails grow steadily, and busy days need more RAM.",
          "**A site that hosts video or big downloads**: this is where bandwidth really matters. Host the videos on a video platform and embed them instead.",
        ],
      },
      {
        type: "p",
        text: "For a full walkthrough of sizing a plan from your sites and visitors, read [how much hosting your website actually needs](/blog/how-much-hosting-do-you-need). If you are deciding between hosting types, [cloud vs shared hosting](/blog/cloud-vs-shared-hosting) explains the difference.",
      },
      { type: "h2", id: "serverlys", text: "Storage and bandwidth on Serverlys" },
      {
        type: "p",
        text: "Every Serverlys [hosting plan](/hosting) includes unlimited NVMe storage and unmetered bandwidth under fair use, so a normal website does not get cut off at the end of the month because of a traffic spike. Plans differ by the number of websites, the monthly visits they are built for and RAM, from 2 GB on Starter to 8 GB on Business. You can compare them on the [pricing page](/pricing).",
      },
      {
        type: "p",
        text: "Sites run on cPanel with LiteSpeed web servers and CloudLinux, so your Resource Usage page shows exactly what your account is using, and caching is built in to keep both RAM and bandwidth down. Plans also include [free SSL](/free-ssl), [daily backups](/daily-backups), and [business email](/business-email) on your domain. Moving from another host? We do [free migrations](/migrations). And if you are not sure which limit your site is hitting, [contact support](/support) and we will look at the numbers with you.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is bandwidth the same as internet speed?" },
      {
        type: "p",
        text: "Not in hosting. Your home internet \"bandwidth\" is a speed, measured per second. Hosting bandwidth is a monthly total of data sent to visitors. A plan with more bandwidth does not make your site faster; caching, lighter pages and enough RAM do.",
      },
      { type: "h3", text: "Does email count toward my hosting storage?" },
      {
        type: "p",
        text: "On most cPanel hosting plans, yes. Mailboxes on your domain are stored in the same account as the website, so large inboxes, sent folders and trash all use the same disk space. Check each mailbox's size under Email Accounts in cPanel.",
      },
      { type: "h3", text: "What does unmetered bandwidth mean?" },
      {
        type: "p",
        text: "It means the host does not count your monthly data transfer against a fixed limit or charge you per gigabyte. It is still meant for normal website traffic, so serving large video libraries or file downloads from the plan usually falls outside fair use.",
      },
      { type: "h3", text: "Why does cPanel say my disk is full when my website is small?" },
      {
        type: "p",
        text: "Usually because of something other than the website: email, old backup archives in your home folder, log files or cache folders. Open Disk Usage in cPanel to see which folder is taking the space before deleting anything.",
      },
      { type: "h3", text: "Do I need more RAM or more storage?" },
      {
        type: "p",
        text: "If uploads, updates or email fail, you need storage. If pages are slow or show 503 or 508 errors when visitors arrive, it is RAM or CPU. The Resource Usage page in cPanel tells you which one is actually hitting its limit.",
      },
    ],
  },
];
