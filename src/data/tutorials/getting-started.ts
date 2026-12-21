import type { Tutorial } from "./types";

/**
 * The tutorial every other one assumes. Button labels are the live client
 * area's English strings (WHMCS Serverlys theme, 2026-11-20): sidebar
 * "Websites" → "Hosting", and "Open cPanel" on the home business cards and the
 * service page. If the client area is relabelled, update `where` here.
 */
export const gettingStartedTutorials: readonly Tutorial[] = [
  {
    slug: "log-in-to-cpanel",
    published: "2026-11-20",
    title: "Log in to your Serverlys control panel (cPanel)",
    summary:
      "Where your hosting is managed, how to open it from your Serverlys account, and a short tour of what you will see.",
    category: "Getting started",
    minutes: 5,
    intro:
      "Almost every tutorial here starts in cPanel, the control panel for your hosting. Think of your hosting plan as a rented shop and cPanel as the back office: it is where you create email addresses, look at your website's files, change your domain's settings and restore backups. You never need a separate password for it, because you open it from your Serverlys account with one click.",
    terms: ["client-area", "cpanel", "hosting", "domain"],
    done:
      "You are looking at a page full of icons with headings such as Email, Files, Databases and Domains, and your domain name is shown on the right. That is cPanel. Bookmark serverlys.com/login so you can get back to it.",
    before: [
      "The email address and password you used when you bought your Serverlys plan. Forgotten the password? The sign-in page has a link to reset it.",
      "An active hosting plan. If you only bought a domain, there is no cPanel yet: the domain is managed under Domains in your account instead.",
      "A computer is easiest. cPanel works on a phone, but the screens are crowded.",
    ],
    steps: [
      {
        title: "Open the Serverlys sign-in page",
        detail:
          "In your web browser, go to serverlys.com/login. This is your Serverlys account, also called the client area. It is where your plans, domains and invoices are, and it is the front door to cPanel.",
        where: ["serverlys.com/login"],
        code: "https://serverlys.com/login",
        check: "You see a sign-in form asking for your email address and password.",
      },
      {
        title: "Sign in",
        detail:
          "Type the email address and password from when you bought your plan, then click the sign-in button. If you have turned on two-step sign-in, enter the six-digit code from your phone app when asked.",
        check: "You land on your account home page, which greets you by name and lists your services.",
      },
      {
        title: "Find your hosting plan",
        detail:
          "Your home page has a section for your business with a card for each website. If you do not see it, use the menu on the left: click Websites, then Hosting. That page lists every hosting plan on your account. On a phone, the menu is behind the button with three lines at the top.",
        where: ["Websites", "Hosting"],
        check: "You can see your hosting plan with your domain name next to it and the status Active.",
      },
      {
        title: "Click Open cPanel",
        detail:
          "Click the Open cPanel button on your website's card, or click the plan to open its page and press Open cPanel there. cPanel opens in a new browser tab and signs you in automatically, so there is no second password to remember. If nothing happens, your browser may have blocked the new tab: look for a small blocked pop-up icon in the address bar and allow it.",
        where: ["Your hosting plan", "Open cPanel"],
        check: "A new tab opens on a page full of icons grouped under headings like Email, Files, Databases, Domains and Security.",
      },
      {
        title: "Take a quick look around",
        detail:
          "You do not need to change anything yet. Just notice where things are, because other tutorials will send you here. The search box at the top finds any tool by name: type \"zone\" and Zone Editor appears. Nothing in cPanel changes until you click a button such as Save or Create, so looking around is safe.",
        check: "You can find these sections on the page: Email (Email Accounts, Forwarders), Files (File Manager, JetBackup), Databases (phpMyAdmin) and Domains (Domains, Zone Editor).",
      },
      {
        title: "Know where the main tools are",
        detail:
          "These are the tools the other tutorials use most. Each one is an icon on the cPanel home page, under the heading shown.",
        code:
          "Email Accounts      Email     create inboxes like you@yourdomain.com\nForwarders          Email     pass mail from one address to another\nFile Manager        Files     see and edit your website's files\nJetBackup           Files     restore automatic daily backups\nphpMyAdmin          Databases look inside your website's database\nZone Editor         Domains   change your domain's DNS records\nSSL/TLS Status      Security  check your free security certificate",
      },
      {
        title: "Close it when you are done",
        detail:
          "When you finish, close the cPanel tab or use the account menu at the top right to log out. On a shared or public computer, also sign out of the client area. Next time, start again at serverlys.com/login.",
      },
    ],
    gotcha:
      "Looking for a separate cPanel username and password, or trying old addresses with a number like :2083 at the end. You do not need either: always go through your Serverlys account and click Open cPanel, which signs you in safely every time.",
    products: ["/hosting", "/wordpress-hosting"],
    related: ["point-your-domain", "force-https", "set-up-email-forwarding"],
  },
  {
    slug: "upload-website-files",
    published: "2026-12-10",
    title: "Upload your website files with File Manager",
    summary:
      "Put a ready-made website online: upload one ZIP file to public_html with cPanel File Manager and unpack it there.",
    category: "Getting started",
    minutes: 15,
    intro:
      "If someone built your website for you, or you downloaded a template, you have a folder of files on your computer. To put it online, those files have to go into one particular folder on your hosting, called public_html. The quickest way is to pack them into a single ZIP file, upload it with cPanel's File Manager, and unpack it there. No extra software is needed.",
    terms: ["file-manager", "public-html", "zip-file", "cpanel", "hosting", "domain", "website", "cache"],
    done:
      "Your domain shows your new website in a browser, and in File Manager the file index.html (or index.php) sits directly inside public_html, not inside another folder.",
    before: [
      "Access to cPanel. The \"Log in to your Serverlys control panel\" tutorial shows how to open it.",
      "Your website's files on your computer, with a file called index.html or index.php among them. That file is the home page.",
      "Your domain pointing at your Serverlys hosting, so the website can be seen at its address. The \"Point your domain\" tutorial covers this.",
      "If a WordPress site already lives in public_html, stop here: uploading over it mixes two sites. Ask yourself whether you want to replace it, and take a backup first.",
    ],
    steps: [
      {
        title: "Pack your files into one ZIP",
        detail:
          "Open the folder that contains index.html. Select everything inside it (not the folder itself): press Ctrl+A on Windows or Cmd+A on a Mac. Then, on Windows, right-click and choose Compress to ZIP file (or Send to, then Compressed (zipped) folder). On a Mac, right-click and choose Compress. Selecting the contents, not the outer folder, keeps index.html at the top level once it is unpacked.",
        check: "You have one new file ending in .zip next to your website files.",
      },
      {
        title: "Open File Manager",
        detail:
          "Open cPanel, find the Files section and click File Manager. It opens in a new tab and shows the folders of your hosting, a bit like the file explorer on your computer.",
        where: ["cPanel", "Files", "File Manager"],
        check: "You see a list of folders on the left, including public_html.",
      },
      {
        title: "Go into public_html",
        detail:
          "Double-click public_html. Everything inside this folder is what visitors see at your domain. If there are files in it already, look at them before going on: a file named default.html or index.html left from setup can be replaced, but a folder called wp-admin means a WordPress site lives here.",
        where: ["cPanel", "Files", "File Manager", "public_html"],
        check: "The path at the top of File Manager ends in public_html, and you can see what is already in it.",
      },
      {
        title: "Upload the ZIP",
        detail:
          "Click Upload in the toolbar at the top. A new tab opens with a drop area. Drag your ZIP file into it, or click Select File and choose it. Wait for the bar to reach 100% and turn green. If a file with the same name is already there, tick the option to overwrite it first.",
        where: ["cPanel", "Files", "File Manager", "public_html", "Upload"],
        check: "The progress bar shows 100% and the upload is complete. Close that tab and go back to File Manager.",
      },
      {
        title: "Unpack it",
        detail:
          "Back in File Manager, click Reload so the new file appears. Right-click your ZIP file and choose Extract. Check that the folder it will extract into ends in public_html, then click Extract Files. Close the results window when it finishes.",
        where: ["cPanel", "Files", "File Manager", "public_html", "Extract", "Extract Files"],
        check: "Your website's files (index.html, folders such as images or css) are now listed directly inside public_html.",
      },
      {
        title: "Fix it if everything landed in an extra folder",
        detail:
          "If you see a single new folder (for example my-website) instead of your files, the ZIP was made from the folder rather than its contents. Open that folder, select all the files with the Select All button, click Move, change the path so it ends in /public_html, and click Move Files. Then delete the empty folder.",
        where: ["cPanel", "Files", "File Manager", "public_html", "Select All", "Move"],
        check: "index.html is directly inside public_html, not one folder down.",
      },
      {
        title: "Delete the ZIP and look at your site",
        detail:
          "Right-click the ZIP file and choose Delete. Leaving it there lets anyone who guesses its name download your whole site. Then open your domain in a private window so your browser does not show an old saved copy.",
        where: ["cPanel", "Files", "File Manager", "public_html", "Delete"],
        check: "Your new home page opens at your domain. Click a few links and check that the pictures load.",
      },
    ],
    gotcha:
      "Uploading the website inside its own folder, so the site only appears at yourdomain.com/my-website and the main address shows a blank or default page. The home page file must sit directly in public_html.",
    products: ["/hosting", "/website-design"],
    related: ["log-in-to-cpanel", "point-your-domain", "force-https"],
  },
  {
    slug: "create-a-database",
    published: "2026-12-10",
    title: "Create a MySQL database and user in cPanel",
    summary:
      "Make the database, the user and the password a website or app asks for during installation, and connect them with the right permissions.",
    category: "Getting started",
    minutes: 10,
    intro:
      "Many websites keep their content in a database: WordPress, online shops, booking systems and most web apps. When you install one, it asks for four things: a database name, a username, a password and a host. This guide creates all of them in cPanel. Think of the database as a filing cabinet, and the user and password as the key the website uses to open it.",
    terms: ["database", "db-user", "cpanel", "phpmyadmin", "wp-config", "wordpress"],
    done:
      "You have four details written down (database name, username, password and host localhost), and the database is listed in cPanel with your user under Privileged Users.",
    before: [
      "Access to cPanel. The \"Log in to your Serverlys control panel\" tutorial shows how to open it.",
      "A password manager, or somewhere safe to write down the password you create.",
      "Installing WordPress with an installer in cPanel? It creates the database for you, so you can skip this guide. This is for installing by hand, or for apps that ask you for database details.",
    ],
    steps: [
      {
        title: "Open Manage My Databases",
        detail:
          "Open cPanel, find the Databases section and click Manage My Databases. This one page creates databases, creates users and connects the two.",
        where: ["cPanel", "Databases", "Manage My Databases"],
        shot: { id: "mysql-databases", caption: "Databases → Manage My Databases. Create New Database is at the top; every name starts with your account prefix, shown here as username_." },
        check: "You see Create New Database at the top, with your account prefix (for example username_) in front of the box.",
      },
      {
        title: "Create the database",
        detail:
          "Under Create New Database, type a short name using only letters and numbers, for example shop or blog. cPanel adds your account prefix in front, so the real name becomes something like username_shop. Click Create Database, then Go Back.",
        where: ["cPanel", "Databases", "Manage My Databases", "Create Database"],
        check: "Back on the page, your new database is listed under Current Databases with its full name, prefix included. Write that full name down.",
      },
      {
        title: "Create the user",
        detail:
          "Scroll down to Database Users and Add New User. Type a username (the prefix is added again, for example username_shopuser). Click Password Generator to make a strong password, tick that you have copied it somewhere safe, and click Use Password. Then click Create User and Go Back. Save the password now: cPanel cannot show it to you again later, only replace it.",
        where: ["cPanel", "Databases", "Manage My Databases", "Add New User", "Create User"],
        check: "The new user is listed under Current Users with its full name. You have its full name and password written down.",
      },
      {
        title: "Give the user access to the database",
        detail:
          "A new user cannot open any database until you connect them. Under Add User To Database, choose your new user and your new database from the two menus and click Add. On the next page, tick ALL PRIVILEGES at the top (this ticks every box below it), then click Make Changes.",
        where: ["cPanel", "Databases", "Manage My Databases", "Add User To Database", "Add", "ALL PRIVILEGES", "Make Changes"],
        check: "A message confirms the privileges were changed. Back on the main page, your user appears under Privileged Users next to the database.",
      },
      {
        title: "Use the details in your website's installer",
        detail:
          "When the installer asks for database details, give it exactly what you wrote down, prefix included. For Database host (sometimes called server or hostname) type localhost, because the database is on the same server as your website. In WordPress these four values end up in the wp-config.php file.",
        code:
          "Database name:  username_shop\nUsername:       username_shopuser\nPassword:       the password you saved\nDatabase host:  localhost",
        check: "The installer accepts the details and moves on to the next step without a database connection error.",
      },
      {
        title: "Look inside if you ever need to",
        detail:
          "You do not need to do anything here now. If you ever want to see what is stored in the database, cPanel's phpMyAdmin (under Databases) shows its tables. It is powerful: anything deleted there is gone, so look but do not change things unless a tutorial tells you to.",
        where: ["cPanel", "Databases", "phpMyAdmin"],
      },
    ],
    gotcha:
      "Leaving out the prefix. The database you named shop is really username_shop, and the user is username_shopuser. An installer given just shop and shopuser fails with an \"access denied\" or \"error establishing a database connection\" message.",
    products: ["/hosting", "/wordpress-hosting"],
    related: ["fix-error-establishing-database-connection", "move-wordpress-to-a-new-host", "log-in-to-cpanel"],
  },
  {
    slug: "read-your-resource-usage",
    published: "2026-12-21",
    title: "Read your Resource Usage and fix a slow site or 508 error",
    summary:
      "Your site is sluggish or shows \"508 Resource Limit Is Reached\". Read cPanel's Resource Usage to see what ran out, find what used it, and fix the cause before paying for more.",
    category: "Getting started",
    minutes: 20,
    scenario:
      "Most of the time your site is quick. But on Monday mornings, or right after you send a newsletter, pages crawl, and once or twice visitors saw an error page saying \"508 Resource Limit Is Reached\". Is the hosting too small? Is someone attacking you? Is a plugin misbehaving? You do not have to guess: your hosting measures it, minute by minute.",
    intro:
      "Shared hosting is like an apartment building: each account gets its own fair share of the building's electricity and water, so one tenant's party cannot black out the others. Your share covers processing power (CPU), memory, and how many visits it handles at the same instant (entry processes). cPanel's Resource Usage page shows how close you get to each limit and when you hit it. Most of the time the fix is not a bigger plan, but a cache, a blocked bot or one heavy plugin.",
    terms: ["resource-limits", "server", "hosting", "cache", "bot", "access-log", "php", "plugin", "wp-cron", "cron", "cpanel"],
    done:
      "Resource Usage shows no recent faults (or far fewer), your pages load quickly at your busy times, and you know which resource was the bottleneck.",
    before: [
      "Access to cPanel.",
      "The rough time the site was slow or showed an error, if you know it.",
    ],
    steps: [
      {
        title: "Open Resource Usage",
        detail:
          "In cPanel, open Resource Usage under Metrics. If your account hit a limit recently, the page says so at the top and lists which limit. If it says your account has not been limited, the slowness is probably not a hosting limit: skip to the last step.",
        where: ["cPanel", "Metrics", "Resource Usage"],
        check: "You see either a list of limits that were hit, or a message that there were no issues.",
      },
      {
        title: "Open the detailed view for a week",
        detail:
          "Click Details (or Current Usage) and change the period to the last 7 days. You see a graph for each resource. The line shows how much you used; the limit is drawn above it. Faults are the moments your site hit the ceiling and was slowed down or refused a visitor. Match the spikes to times you remember being slow.",
        check: "You see graphs for CPU, memory and entry processes, with any faults marked.",
      },
      {
        title: "Understand what each limit means",
        detail:
          "CPU: the processing power for building pages. Hitting it makes pages slow, not broken. Physical memory (PMEM): memory for your PHP processes; hitting it can show errors or blank pages. Entry processes (EP): how many requests are being worked on at the same instant; hitting it produces the 508 error. I/O and IOPS: how fast your account reads and writes files. Number of processes (NPROC): total running tasks.",
        check: "You know which of these your faults are in.",
        tip: "Entry processes is about simultaneous requests, not visitors per day. A site with ten thousand visits a day can stay far under the limit if pages are cached, while one bot firing fifty requests at once can hit it in a second.",
      },
      {
        title: "Turn on page caching first",
        detail:
          "The biggest single saving on a WordPress site is a page cache: WordPress builds a page once and the server hands out the saved copy, instead of running PHP and the database for every visitor. Your Serverlys hosting runs LiteSpeed, so install and activate the LiteSpeed Cache plugin. The \"Install WordPress and make it fast on day one\" tutorial shows the settings.",
        where: ["WordPress dashboard", "Plugins", "Add New Plugin", "LiteSpeed Cache"],
        check: "LiteSpeed Cache is active, and a second visit to your homepage feels instant.",
      },
      {
        title: "Look for bots in the visitor log",
        detail:
          "If spikes do not match your real busy times, something automated may be hammering you. In cPanel, open Visitors under Metrics and look at the times of the spikes: one IP address or one user agent making hundreds of requests, often to wp-login.php, xmlrpc.php or search pages. The \"Find and block a bad visitor\" tutorial shows how to stop it.",
        where: ["cPanel", "Metrics", "Visitors"],
        check: "You have either found a misbehaving bot or confirmed the traffic is real visitors.",
      },
      {
        title: "Replace WordPress's built-in scheduler",
        detail:
          "WordPress runs scheduled jobs (publishing posts, sending emails, backups) by piggybacking on visits, which adds work to random page loads. On a busy site that adds up. The \"Replace WP-Cron with a real cron job\" tutorial moves those jobs to a proper schedule, once every few minutes.",
        check: "WP-Cron is disabled in wp-config.php and a cron job runs it on schedule.",
      },
      {
        title: "Find the heavy plugin",
        detail:
          "If CPU or memory stays high even with caching, one plugin is often doing too much work on every page: related-posts plugins, statistics plugins that write to the database on each visit, or broken scheduled jobs. Deactivate suspects one at a time on a quiet day and watch the Resource Usage graph and your page speed after each.",
        where: ["WordPress dashboard", "Plugins", "Installed Plugins", "Deactivate"],
        check: "You have identified a plugin whose deactivation clearly lowers usage, or ruled plugins out.",
      },
      {
        title: "Upgrade only when real visitors need it",
        detail:
          "If your site is cached, bots are blocked, and the graphs still hit the limits at your genuine busy times, your site has simply outgrown its share: that is a good problem. Moving to a bigger plan raises the limits. If Resource Usage showed no limits at all yet the site is slow, the cause is elsewhere, usually large images, a slow theme or external scripts, and a bigger plan will not help.",
        check: "You know whether the next step is optimisation or a larger plan.",
      },
    ],
    quiz: [
      {
        question: "Visitors see \"508 Resource Limit Is Reached\". Which limit was hit?",
        options: ["Disk space", "Entry processes: too many requests at the same instant", "Bandwidth"],
        answer: 1,
        why: "The 508 error appears when the account is already handling its maximum number of simultaneous requests and has to turn the next one away.",
      },
      {
        question: "Why does a page cache reduce resource usage so much?",
        options: ["It compresses the database", "The server hands out a saved copy instead of running PHP and the database for every visitor", "It blocks visitors"],
        answer: 1,
        why: "Building a WordPress page takes real CPU and memory. Serving an already-built copy takes almost none.",
      },
      {
        question: "Resource Usage says your account has not been limited, but the site is slow. Should you upgrade?",
        options: ["Yes, always", "Probably not: the bottleneck is elsewhere, such as heavy images or a slow theme", "Only if it is Monday"],
        answer: 1,
        why: "If you never reach your limits, more resources will sit unused. Look at page weight, images and external scripts instead.",
      },
    ],
    gotcha:
      "Upgrading the plan as the first fix. If a bot or an uncached site is causing the spikes, a bigger plan only buys a little time before the same graph hits the new ceiling. Cache, block the bot, then decide.",
    products: ["/hosting", "/wordpress-hosting"],
    related: ["wordpress-fast-on-day-one", "replace-wp-cron-with-a-real-cron-job", "block-an-ip-address"],
  },
];
