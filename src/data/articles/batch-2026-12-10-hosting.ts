/**
 * One article published 2026-12-10 (Hosting).
 *
 *   · inodes-explained
 *                         "what is an inode", "inode limit hosting", "inode
 *                         usage cpanel", "too many files hosting". Explains
 *                         what an inode is (one per file, folder and email
 *                         message), why hosts cap the count separately from
 *                         disk space, the "space left but uploads and email
 *                         fail" symptom, where cPanel shows File Usage, what
 *                         eats inodes, a safe step-by-step cleanup, how to
 *                         stop it coming back and when a bigger plan or a VPS
 *                         makes sense. The question is the first H2 and is
 *                         answered in its first two sentences.
 *                         bandwidth-vs-storage (where inodes were introduced
 *                         briefly), email-mailbox-full (mail quota),
 *                         website-caching-guide, website-backup-strategy,
 *                         how-much-hosting-do-you-need and
 *                         shared-cloud-vps-or-dedicated, plus the
 *                         log-in-to-cpanel tutorial, are linked, not repeated.
 *
 * Serverlys facts and where they come from:
 *   - "Unlimited NVMe Storage", "FREE cPanel", "FREE LiteSpeed Caching",
 *     "FREE Daily Backups" (src/data/pricing.ts, INCLUDES).
 *   - Storage and bandwidth are "subject to normal fair use: they are sized
 *     for websites, not for file distribution or backup archives"
 *     (src/data/faqs.ts, "What are the CPU, RAM and storage limits on a
 *     WordPress plan?").
 *   - "Do not use hosting storage as a personal backup target, media archive
 *     or file-distribution service unrelated to a site you run" and
 *     "Backups and restore points exist to recover your site, not as an
 *     archival store" (src/app/(en)/acceptable-use-policy/page.tsx).
 *   - VPS: "A virtual server with its own CPU, memory and NVMe storage, and
 *     full root access" (src/app/(en)/vps-hosting/_content.ts).
 * No inode figure is quoted for any Serverlys plan because none exists in the
 * repo (grep "inode" across src/data and src/app finds only the 2026-12-07
 * article, which also quotes none); the article sends readers to the File
 * Usage line in their own cPanel instead. cPanel labels are described as
 * "usually" and may vary. The Maildir one-file-per-message point and the
 * du/find commands are standard Linux behaviour. No invented stats, no
 * competitor, no price.
 */
import type { Article } from "./types";

export const batch20261210Hosting: readonly Article[] = [
  {
    slug: "inodes-explained",
    title: "What is an inode? Why your hosting plan limits files, and how to clean them up",
    seoTitle: "What is an inode? Inode limits in hosting, explained",
    description:
      "An inode is one file, folder or email on your server. Why hosts limit them, how to check inode usage in cPanel, what eats them and how to clean up safely.",
    category: "Hosting",
    published: "2026-12-10",
    body: [
      {
        type: "p",
        text: "Your hosting dashboard says you have plenty of disk space left, yet uploads fail, a plugin cannot update, and email has quietly stopped arriving. It feels like the server is broken. Usually it is not: you have run out of inodes, not space.",
      },
      {
        type: "p",
        text: "This guide explains what an inode is in plain words, why hosting plans limit them, how to check your inode usage in cPanel, what usually eats them, and how to clean them up step by step without deleting anything you need.",
      },
      {
        type: "h2",
        id: "what-is-an-inode",
        text: "What is an inode, and why does my hosting plan limit them?",
      },
      {
        type: "p",
        text: "An inode is the record a Linux server keeps for every single file and folder, so in hosting terms **one inode equals one file or one folder**, whatever its size. Hosts limit the number of inodes because millions of tiny files slow down backups, malware scans and the server itself, even when they take up very little space.",
      },
      {
        type: "p",
        text: "Think of disk space as the size of a warehouse and inodes as the number of labelled boxes on the shelves. A single 2 GB video is one box. A cache folder with thousands of tiny pages is thousands of boxes, even if they add up to a few megabytes. Counting files and counting space are two different limits, and you can hit one long before the other. Our guide to [bandwidth vs storage](/blog/bandwidth-vs-storage) covers the space side.",
      },
      { type: "h3", text: "What counts as an inode" },
      {
        type: "ul",
        items: [
          "**Every file**: each image, PHP file, stylesheet, PDF and log file.",
          "**Every folder**: folders count too, even empty ones.",
          "**Every email message**: on most cPanel servers each message in a mailbox is stored as its own file, including the ones in Spam and Trash.",
          "**Every cache file**: page caches, image thumbnails and minified copies of scripts are all separate files.",
          "**Hidden and temporary files**: PHP session files, temporary uploads and files inside folders whose names start with a dot.",
        ],
      },
      { type: "h3", text: "Why hosts cap them" },
      {
        type: "p",
        text: "Every backup, every malware scan and every server-side search has to visit each file one by one. A site with a huge number of small files takes far longer to back up and restore than one with a few large files of the same total size, and on a shared server that slows things down for everyone. A file-count limit keeps one account from turning into a file archive and keeps backups fast enough to be useful when you need them.",
      },
      { type: "h2", id: "inode-limit-symptoms", text: "Signs you have hit your inode limit" },
      {
        type: "p",
        text: "When the limit is reached, the server refuses to create new files. Since almost everything a website does creates a file somewhere, the symptoms are scattered and confusing:",
      },
      {
        type: "table",
        head: ["What you see", "Why it happens"],
        rows: [
          ["Uploads fail in WordPress or File Manager, with space still free", "A new file cannot be created"],
          ["Email stops arriving, or senders get a bounce", "Each new message needs a new file"],
          ["Plugin, theme or WordPress updates fail halfway", "Updates unpack many new files at once"],
          ["Cache stops working or the site slows down", "The cache plugin cannot write new cache files"],
          ["Logins or carts behave oddly", "PHP cannot write new session files"],
          ["Backups fail or are incomplete", "The backup cannot write its own files"],
        ],
      },
      {
        type: "p",
        text: "If you see these and your disk space looks fine, check file usage before anything else. If your disk space is also close to full, the cause may be the mailbox itself; see our guide to a [full email mailbox](/blog/email-mailbox-full).",
      },
      { type: "h2", id: "check-inode-usage-cpanel", text: "How to check inode usage in cPanel" },
      {
        type: "p",
        text: "If you have not logged in before, start with [how to log in to cPanel](/tutorials/log-in-to-cpanel). Then:",
      },
      {
        type: "ol",
        items: [
          "On the cPanel home page, look at the **Statistics** panel in the sidebar (on the right in most themes). It usually lists **Disk Usage**, **Bandwidth** and **File Usage**. File Usage is your inode count, shown as a number and a bar against your limit.",
          "If you cannot see it, type \"file usage\" or \"statistics\" into the cPanel search box. Labels vary a little between hosts and cPanel versions; some show it as \"Inodes\" instead.",
          "To see which folders hold the most files, open **Terminal** under **Advanced** if your host has enabled it, and run the command below. It lists the folders in your home directory with their file counts, biggest last.",
        ],
      },
      {
        type: "code",
        lang: "bash",
        code: "du --inodes -d 1 ~ | sort -n | tail -15",
      },
      {
        type: "p",
        text: "Run it again inside the biggest folder (for example `du --inodes -d 1 ~/public_html | sort -n | tail -15`) to narrow it down. If `du --inodes` is not available, `find ~/public_html -type f | wc -l` counts the files in one folder. No Terminal? The **Disk Usage** tool under **Files** shows which folders are largest by size, which often points to the same culprits, and your host's support can run the count for you.",
      },
      { type: "h2", id: "what-eats-inodes", text: "What eats inodes on a typical website" },
      {
        type: "table",
        head: ["Culprit", "Where to look", "Safe to remove?"],
        rows: [
          ["Page and image cache", "`wp-content/cache`, or a cache folder in your home directory", "Yes, by purging from the cache plugin; it rebuilds itself"],
          ["Old copies of the site", "Folders like `public_html/old`, `backup-2023` or `site-copy`", "Usually, after downloading a copy"],
          ["Unzipped backups", "Backup plugin folders inside `wp-content`", "Yes, once a copy is stored off the server"],
          ["Old email and spam", "Inboxes, Spam, Trash and Sent folders in `mail/`", "Yes, after saving anything you need"],
          ["PHP session files", "`tmp/` in your home directory or a sessions folder", "Old ones, yes; leave today's alone"],
          ["Abandoned installs", "Test or staging WordPress copies nobody uses", "Yes, after checking nothing links to them"],
          ["Developer leftovers", "`node_modules`, `.git` folders, vendor folders from old projects", "Only if the live site does not use them"],
        ],
      },
      {
        type: "p",
        text: "Two of these surprise people. One backup `.zip` file is just one inode, but an **unzipped** backup or a copied folder duplicates every file on the site. And `node_modules`, the folder JavaScript projects use for their dependencies, can hold thousands of small files; it belongs on the computer where the site is built, not on the live server, unless the site actually runs Node.js there.",
      },
      { type: "h2", id: "clean-up-inodes", text: "How to clean up inodes safely, step by step" },
      {
        type: "callout",
        title: "Back up before you delete",
        text: "Take a fresh backup, or confirm the latest one finished, before removing anything. Deleting the wrong folder can take a site offline. Our [website backup strategy](/blog/website-backup-strategy) explains what a good backup covers.",
      },
      {
        type: "ol",
        items: [
          "**Purge the cache properly.** In WordPress, use your cache plugin's own **Purge All** or **Delete Cache** button rather than deleting folders by hand. The cache rebuilds as visitors browse, so this is the safest quick win. Our [website caching guide](/blog/website-caching-guide) explains what the cache is for.",
          "**Clean up email.** Empty **Trash** and **Spam** in every mailbox, then delete or archive old messages with large attachments and years of newsletters. Use webmail, or your mail app if it syncs deletions back to the server. Do not delete files inside the `mail` folder in File Manager; use the mail tools so the mailbox index stays correct.",
          "**Remove old site copies and unzipped backups.** Download any you want to keep to your computer first, then delete them from `public_html` and your home directory. Old copies inside `public_html` are also a security risk, because outdated code there can still be reached from the web.",
          "**Delete abandoned installs.** If a test or staging WordPress site is no longer used, remove its files and its database together (in cPanel, the WordPress installer or **MySQL Databases**), so nothing is left half-removed.",
          "**Clear old session and temporary files.** Delete session files older than a few days in `tmp/`; leave anything created today, as it may belong to a visitor who is logged in or checking out.",
          "**Remove developer leftovers.** Delete `node_modules` and old project folders only after confirming the live site does not load anything from them. If you are not sure, rename the folder first, check the site, and delete it a day later.",
          "**Check File Usage again.** The number in the Statistics panel can take a few minutes to update.",
        ],
      },
      {
        type: "callout",
        title: "Do not delete what you do not recognise",
        text: "Folders such as `etc`, `ssl`, `.cpanel`, `logs` and `public_html/wp-includes` are part of how your account or WordPress works. If a big folder is unfamiliar, ask your host before removing it.",
      },
      { type: "h2", id: "stop-it-coming-back", text: "How to stop inode usage creeping back up" },
      {
        type: "ul",
        items: [
          "**Set cache expiry.** Most cache plugins let you set how long cached pages live and purge expired ones automatically. Avoid stacking two cache plugins, which doubles the files.",
          "**Keep backups off the server.** Send backup plugin copies to cloud storage and keep only the latest one, or none, on the hosting account.",
          "**Tidy email regularly.** Set mail apps to empty Trash automatically, unsubscribe from newsletters you do not read, and archive old mail to your computer.",
          "**Check image settings.** WordPress creates several resized copies of every uploaded image. Disable sizes your theme does not use, and do not upload huge batches of images you will never publish.",
          "**Deploy only what the site needs.** Upload the built site, not the whole development folder with its dependencies and history.",
          "**Look at File Usage once a month.** It takes ten seconds in the Statistics panel and catches a runaway cache before it stops your email.",
        ],
      },
      { type: "h2", id: "bigger-plan-or-vps", text: "When to move to a bigger plan or a VPS" },
      {
        type: "p",
        text: "Cleaning up fixes most inode problems, because most of the count is leftovers. But some sites genuinely need a lot of files: a store with a large catalogue and many images per product, a membership site with lots of member uploads, or several websites on one account. If the count keeps climbing after a cleanup and the files are all in use, it is time to look at a larger plan.",
      },
      {
        type: "p",
        text: "A VPS goes further: the server's storage and file system are yours alone, so you are not sharing file-count limits with other accounts, though you take on more of the management. Our guides to [how much hosting you need](/blog/how-much-hosting-do-you-need) and [shared, cloud, VPS or dedicated](/blog/shared-cloud-vps-or-dedicated) help you choose.",
      },
      { type: "h2", id: "serverlys", text: "Inodes on Serverlys" },
      {
        type: "p",
        text: "Every Serverlys [hosting plan](/hosting) includes cPanel, so the File Usage line in the Statistics panel is where you check your count. Plans include unlimited NVMe storage under normal fair use: as our [FAQ](/faq) puts it, storage is sized for websites, not for file distribution or backup archives. Our plan pages do not quote a separate file-count figure, so the File Usage line in your own cPanel is the number to watch.",
      },
      {
        type: "p",
        text: "Plans also include free LiteSpeed caching and [daily backups](/daily-backups), so there is no need to keep backup copies of the site inside your account; our [acceptable use policy](/acceptable-use-policy) asks that hosting storage is not used as a personal backup target or archive. If a site has outgrown shared hosting, a [VPS](/vps-hosting) gives you a virtual server with its own CPU, memory and NVMe storage. Not sure what is using your files? [Contact support](/support) and we will help you find it.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "What is an inode in web hosting?" },
      {
        type: "p",
        text: "An inode is the server's record of one file or folder. Hosts use the inode count to measure how many files and folders your account holds, separately from how much disk space they use.",
      },
      { type: "h3", text: "Does one email count as one inode?" },
      {
        type: "p",
        text: "On most cPanel servers, yes. Each message is stored as its own file, so a mailbox with years of mail, spam and trash can account for a large share of your inode count.",
      },
      { type: "h3", text: "Why does my host say I am out of space when I have disk space left?" },
      {
        type: "p",
        text: "You have probably reached the file-count (inode) limit rather than the disk space limit. Check File Usage in the cPanel Statistics panel, then clear caches, old email and leftover copies of the site.",
      },
      { type: "h3", text: "Is it safe to delete the WordPress cache folder?" },
      {
        type: "p",
        text: "Cache files are rebuilt automatically, so clearing them is safe, but use the cache plugin's purge button rather than deleting the folder by hand. Some plugins expect the folder itself to exist.",
      },
      { type: "h3", text: "Do folders count as inodes?" },
      {
        type: "p",
        text: "Yes. Every folder is one inode, in addition to the files inside it, so deep folder structures with many empty or near-empty folders still add to the count.",
      },
      { type: "h3", text: "Will deleting files lower my inode usage straight away?" },
      {
        type: "p",
        text: "The files are freed as soon as they are deleted, but the number shown in cPanel can take a few minutes to refresh. If it does not change after an hour, ask your host to recount.",
      },
    ],
  },
];
