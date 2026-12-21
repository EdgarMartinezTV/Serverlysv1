import type { Tutorial } from "./types";

export const recoveryTutorials: readonly Tutorial[] = [
  {
    slug: "restore-a-backup",
    published: "2026-09-09",
    title: "Restore a backup without making it worse",
    summary:
      "What to check before you put an old copy of your site back, and what a restore will replace.",
    category: "Recovery",
    minutes: 20,
    intro:
      "A backup is a saved copy of your website from an earlier day. Restoring it puts that copy back, like rewinding a video to before something went wrong. It is the quickest way out of most disasters, but anything that happened after the backup was taken is rewound too. This guide helps you pick the right day, restore only the part that broke, and keep the work you have done since.",
    terms: ["backup", "restore", "jetbackup", "cpanel", "database", "plugin", "cache", "cdn", "staging", "private-window", "wp-admin"],
    done:
      "Open your site in a private window and it looks and works the way it did before the problem. You can log in to your WordPress dashboard at yourdomain.com/wp-admin, and anything you saved before the restore is back in place.",
    before: [
      "Access to cPanel through your Serverlys account (see the tutorial \"Log in to your Serverlys control panel\"), or a support ticket open if you would rather we do the restore.",
      "A rough idea of when the site last worked. A note of what you changed recently helps a lot.",
      "Ten quiet minutes. Take a breath: a broken site is almost always fixable, and the backups are still there.",
    ],
    steps: [
      {
        title: "Stop and work out when it broke",
        detail:
          "Before you click anything, work out the day and time the problem started. If you restore a copy from after that moment, you just get the same problem back. Think about what changed: an update, a new page you published, a plugin you installed. The error log in cPanel can help too. It is a list of problems the server noticed, each with a date and time.",
        where: ["cPanel", "Metrics", "Errors"],
        check: "You can say \"the site last worked on this day\", and you know which backup date is from before that.",
      },
      {
        title: "Decide whether you need the files, the database, or both",
        detail:
          "Your site has two halves that are restored separately. The files are the software, the design and your uploaded images. The database holds your posts, pages, settings, orders and comments. A broken plugin usually needs the files only. A post that went wrong or a bad import needs the database. If you restore both when you only needed one, you lose everything written in between.",
        where: ["cPanel", "Files", "JetBackup 5", "Restore & Download"],
        shot: { id: "jetbackup", caption: "In Serverlys cPanel, Files, then JetBackup 5, then Restore & Download keeps your files (Home Directory), Databases, Email Accounts and more as separate choices, so you can restore only what broke." },
        check: "You know which choice you will use: Home Directory for files, Databases for the database, or both.",
      },
      {
        title: "Save anything written since the backup",
        detail:
          "Orders, comments, form submissions and posts created after the backup date will disappear when you restore. If they matter, save them first. For posts and pages, the WordPress dashboard can export them to a file under Tools, then Export. For orders and form messages, download or copy them somewhere safe. This is the step people skip and regret.",
        where: ["WordPress dashboard", "Tools", "Export"],
        check: "Everything you would hate to lose since the backup date is saved on your own computer.",
      },
      {
        title: "Run the restore",
        detail:
          "In JetBackup 5, open Restore & Download and pick the part you chose earlier (Home Directory, Databases or both). Choose the backup dated before the problem started, then start the restore. Pick the date carefully: it decides how far back the site goes.",
        where: ["cPanel", "Files", "JetBackup 5", "Restore & Download"],
        check: "JetBackup shows that the restore has been queued and then completed. A large site can take several minutes.",
      },
      {
        title: "Clear every cache",
        detail:
          "A cache is a saved copy of your pages that makes them load faster. After a restore, old saved copies can still show the broken version. Clear every cache you have: the server cache, your caching plugin's cache (most have a clear or purge button in the WordPress dashboard), and any CDN in front of the site. If the restore seems not to have worked, it usually has, and you are looking at a saved copy of the broken site.",
        check: "You open the site in a private window and see the working version.",
      },
      {
        title: "Find the cause before you redo anything",
        detail:
          "You are back to a working site. Whatever broke it will break it again if you simply repeat it. Apply updates again one at a time, and try them on a staging site first. That is a private copy of your site where mistakes do not reach visitors.",
        check: "You know which update or change caused the problem, and you have tested the fix on staging before using it on the real site.",
      },
    ],
    gotcha:
      "Restoring the database to fix a plugin problem. It fixes the plugin, and it also deletes every order taken since the backup date. A plugin problem lives in the files, so restore the files only.",
    products: ["/site-management", "/wordpress-hosting"],
    related: ["wordpress-automatic-backups", "fix-error-establishing-database-connection"],
  },
  {
    slug: "reset-wordpress-password-phpmyadmin",
    published: "2026-10-26",
    title: "Reset a WordPress admin password in phpMyAdmin",
    summary:
      "Get back into your WordPress site when the \"lost password\" email never arrives.",
    category: "Recovery",
    minutes: 15,
    intro:
      "Being locked out of your own site is stressful, but your account is still there and you can set a new password yourself. WordPress keeps every user and password in its database. phpMyAdmin lets you open that database and write a new password straight into your account, a bit like a locksmith changing the lock when the key is lost. Nothing else on the site changes.",
    terms: ["wp-admin", "cpanel", "database", "phpmyadmin", "wp-config", "file-manager", "public-html", "wp-cli", "wordpress"],
    done:
      "You go to yourdomain.com/wp-login.php, log in with your username and the new password, and land in your WordPress dashboard.",
    before: [
      "Access to cPanel through your Serverlys account (see the tutorial \"Log in to your Serverlys control panel\"). phpMyAdmin is inside cPanel.",
      "Your WordPress username, or the email address on your account. You will see it in the database if you have forgotten it.",
      "Optional: SSH and WP-CLI, if you prefer typing commands. SSH is a way to type commands on the server from a terminal app. You do not need it: the clicking way below works on its own.",
    ],
    steps: [
      {
        title: "Try the normal reset first",
        detail:
          "On your login page, click the link \"Lost your password?\", type your username or email, and WordPress emails you a reset link. Check your spam folder. If the email never arrives, the site probably cannot send email. That is worth fixing separately, but the steps below do not need it.",
        where: ["yourdomain.com/wp-login.php", "Lost your password?"],
        code: "https://yourdomain.com/wp-login.php?action=lostpassword",
        check: "Either the email arrives and you can reset your password from it (you are done), or nothing has arrived after ten minutes and you carry on below.",
      },
      {
        title: "Open wp-config.php in File Manager",
        detail:
          "In cPanel, open File Manager and go into public_html, where your main site lives. If your site is in a folder inside it, open that folder. Find the file wp-config.php, select it and click Edit. You only need to read it, so do not change anything.",
        where: ["cPanel", "Files", "File Manager", "public_html", "wp-config.php", "Edit"],
        check: "The file is open and you can see lines that start with define.",
      },
      {
        title: "Note the database name and the table prefix",
        detail:
          "Find the line with DB_NAME: the name in quotes is your site's database. Then find $table_prefix: it is the start of every table name in that database. It is wp_ by default, but is often something else. Write both down. If your account has several WordPress sites, each one has its own database, so check you have the right one before editing anything.",
        code: "define( 'DB_NAME', 'cpuser_wp' );\n$table_prefix = 'wp_';",
        check: "You have written down a database name (for example cpuser_wp) and a prefix (for example wp_).",
      },
      {
        title: "Open phpMyAdmin and choose the database",
        detail:
          "Back on the cPanel home page, open phpMyAdmin. It opens in a new tab. In the list of databases on the left, click the database name you wrote down. Its tables appear.",
        where: ["cPanel", "Databases", "phpMyAdmin", "Your database (list on the left)"],
        check: "You see a list of tables that all start with your prefix, such as wp_options, wp_posts and wp_users.",
      },
      {
        title: "Open your user's row",
        detail:
          "Click the users table: your prefix followed by users, for example wp_users. Each row is one person who can log in. Find your username in the user_login column and click Edit on that row.",
        where: ["wp_users", "Edit (on your row)"],
        check: "A form opens with one line per field: ID, user_login, user_pass, user_email and so on.",
      },
      {
        title: "Type the new password and choose MD5",
        detail:
          "Go to the user_pass line. In its Function dropdown, choose MD5. MD5 scrambles the password the way WordPress expects to read it. In the Value box on the same line, delete the old jumble of characters and type your new password in plain text. Then click Go at the bottom.",
        where: ["user_pass", "Function", "MD5", "Value", "Go"],
        check: "phpMyAdmin shows a green message saying 1 row affected.",
      },
      {
        title: "Or make the same change with an SQL query",
        detail:
          "This is optional and does exactly the same as the last two steps. SQL is the language databases understand. With your database selected in phpMyAdmin, click the SQL tab at the top, paste the line below, and change three things: wp_ to your prefix, the password, and yourusername to your username. Then click Go. WordPress accepts the MD5 password once, and the first time you log in it replaces it with its own stronger scrambling.",
        where: ["phpMyAdmin", "Your database", "SQL", "Go"],
        code: "-- Change wp_, the password and the username before you click Go\nUPDATE wp_users SET user_pass = MD5('a-new-strong-password') WHERE user_login = 'yourusername';",
        check: "phpMyAdmin says 1 row affected. If it says 0 rows, the username or prefix does not match: check them and try again.",
      },
      {
        title: "Or, if you use SSH, do it with WP-CLI",
        detail:
          "Also optional. If you already connect to the server over SSH, WP-CLI sets the password the same way WordPress itself does, with no database editing at all. Go to the folder where WordPress is installed (usually public_html), then run the command below with your username and new password.",
        code: "cd ~/public_html\nwp user update yourusername --user_pass='a-new-strong-password'",
        check: "WP-CLI replies with a line starting Success: Updated user.",
      },
      {
        title: "Log in with the new password",
        detail:
          "Go to your login page and sign in with your username and the new password. If it still fails, the most common reason is that you edited a different site's database: go back to the database name in wp-config.php and compare.",
        where: ["yourdomain.com/wp-login.php"],
        check: "You are in your WordPress dashboard.",
      },
      {
        title: "Check who else is an administrator",
        detail:
          "In the dashboard, open Users and click Administrator in the filter links above the list. Administrators can change everything on the site. If you were locked out unexpectedly and you see an account you do not recognise, your site may have been broken into. Delete that account, then change every admin password, the database password, and the salts in wp-config.php. Salts are the long random lines in that file that keep logins secure; changing them signs everyone out.",
        where: ["WordPress dashboard", "Users", "Administrator"],
        check: "Every administrator on the list is someone you know.",
      },
    ],
    gotcha:
      "Editing the users table of the wrong database on an account with more than one site. phpMyAdmin says it worked, your password still fails, and a different site now has a changed admin password. Always match the database to DB_NAME in that site's wp-config.php first.",
    products: ["/wordpress-hosting", "/site-management"],
    related: ["harden-wordpress-login", "fix-error-establishing-database-connection", "restore-a-backup"],
  },
  {
    slug: "wordpress-automatic-backups",
    published: "2026-10-26",
    title: "Set up automatic WordPress backups",
    summary:
      "Add a copy of your files and database that is made on a schedule and kept away from your server, and prove you can restore it.",
    category: "Recovery",
    minutes: 30,
    intro:
      "A backup is a saved copy of your site that you can put back if something goes wrong. Your Serverlys plan already makes one every day, but it lives with your hosting. This guide adds a second copy, made automatically and kept somewhere you own, like keeping a spare house key at a friend's place as well as under your own mat. Then you test it, so you know it really works before you ever need it.",
    terms: ["backup", "restore", "jetbackup", "cpanel", "database", "plugin", "wp-admin", "cron", "wp-cli", "public-html", "staging", "subdomain", "server"],
    done:
      "Your backup plugin (or your cron job) shows a finished backup from the last day, the copy is in your cloud storage, and you have restored it once onto a staging site and logged in there.",
    before: [
      "Access to your WordPress dashboard at yourdomain.com/wp-admin. For the cron way instead, access to cPanel and SSH (a way to type commands on the server from a terminal app).",
      "Somewhere away from your server to keep the copies: cloud storage you control, such as Google Drive, Dropbox or Amazon S3.",
    ],
    steps: [
      {
        title: "Know what your host already keeps",
        detail:
          "Every Serverlys plan includes daily backups made by the server. You can see them in cPanel under JetBackup 5. Before you rely on any host's backups, find out how many days they go back. A problem you notice after that window cannot be rolled back.",
        where: ["cPanel", "Files", "JetBackup 5"],
        shot: { id: "jetbackup", caption: "Files, then JetBackup 5, in Serverlys cPanel shows the backups the server keeps for your account, and lets you restore or download each part on its own." },
        check: "You can see a list of backups with dates, and you know the oldest date on it.",
      },
      {
        title: "Plan a second copy somewhere else",
        detail:
          "A backup that lives only on the same server or account is lost along with it. The common rule is three copies, on two kinds of storage, with one off-site (in a different place from your server). For a small site, that means your host's backups plus a scheduled copy in cloud storage you own.",
        check: "You have picked where your second copy will go, and you can sign in to it.",
      },
      {
        title: "Install a backup plugin",
        detail:
          "The easiest way is a backup plugin such as UpdraftPlus. In the WordPress dashboard, go to Plugins, then Add New Plugin, search for UpdraftPlus, click Install Now, then Activate.",
        where: ["WordPress dashboard", "Plugins", "Add New Plugin", "Install Now", "Activate"],
        check: "The plugin shows as active on your Plugins page.",
      },
      {
        title: "Set separate schedules for files and database",
        detail:
          "In the plugin's settings, set a schedule for files and a separate one for the database. The database changes every time someone orders or comments. The files change mostly when you update something. Also choose how many copies to keep, so your storage does not fill up.",
        check: "The settings show a schedule for files, a schedule for the database, and how many copies to keep of each.",
      },
      {
        title: "Send the copies to your cloud storage",
        detail:
          "In the same settings, choose your remote storage, for example Google Drive, Dropbox or Amazon S3, and follow the plugin's prompts to connect your account. Save the settings, then run one backup by hand to check it works.",
        check: "After the first backup finishes, you can open your cloud storage and see the new backup files there.",
      },
      {
        title: "Or schedule it with a cron job",
        detail:
          "This is the alternative to a plugin, for people comfortable with commands. A cron job runs a command on a schedule. In cPanel, open Cron Jobs. Set Cron Email to an address you read, so the server tells you if something fails. Then fill in Add New Cron Job with the lines below: the first exports (saves) the database every night at 03:00, and the second deletes copies older than 14 days. Make the backups folder first in File Manager, in your home folder and not inside public_html, because anything in public_html can be downloaded by anyone. In cron, every % must be written as \\%, as shown. The path to wp can differ from server to server: run `which wp` over SSH to find yours.",
        where: ["cPanel", "Advanced", "Cron Jobs", "Add New Cron Job"],
        code: "0 3 * * * cd ~/public_html && wp db export ~/backups/db-$(date +\\%F).sql\n30 3 * * * find ~/backups -name 'db-*.sql' -mtime +14 -delete",
        shot: { id: "cron-jobs", caption: "Advanced, then Cron Jobs. Set Cron Email to an address you read, then use Add New Cron Job with the schedule and the command." },
        check: "The next morning, a file named db- followed by the date (for example db-2026-11-21.sql) is in your backups folder in File Manager. Copy these files off the server regularly, since they live on the same server as your site.",
      },
      {
        title: "Back up more often if the database is busy",
        detail:
          "A shop or a membership site can lose a whole day of orders or sign-ups with a daily schedule. On sites like that, back up the database several times a day. The files can stay daily.",
        check: "Your database schedule matches how often new orders, sign-ups or comments come in.",
      },
      {
        title: "Test a restore",
        detail:
          "Restore your latest copy onto a staging site and log in to it. A staging site is a private copy of your site, often on a subdomain such as staging.yourdomain.com. A backup that has never been restored is only a hope. The time to find a missing table or a broken archive is now, not on the day you need it.",
        check: "The staging site opens, you can log in, and your latest posts or orders are there.",
      },
    ],
    gotcha:
      "Keeping backups only on the same server, or inside public_html. A server failure or a hacked account takes the backups with it. A backup file in public_html can also be downloaded by anyone who guesses its name, and it contains your database passwords.",
    products: ["/site-management", "/wordpress-hosting"],
    related: ["restore-a-backup", "set-up-subdomain", "harden-wordpress-login"],
  },
  {
    slug: "fix-error-establishing-database-connection",
    published: "2026-10-26",
    title: "Fix “Error establishing a database connection”",
    summary:
      "Find out which of the four usual causes it is, checking the quickest ones first.",
    category: "Recovery",
    minutes: 25,
    intro:
      "This message means WordPress cannot reach its database, the store that holds all your posts, pages and settings. Your content is almost always still safe. It is like a shop whose key no longer fits the storeroom door: the stock is there, but nobody can get to it. There are four usual causes, and this guide checks them one by one, quickest first.",
    terms: ["wordpress", "database", "wp-config", "wp-admin", "cpanel", "file-manager", "public-html", "phpmyadmin", "wp-cli", "server", "cache"],
    done:
      "Your site opens normally in a private window, with no database error, and you can log in to the WordPress dashboard at yourdomain.com/wp-admin.",
    before: [
      "Access to cPanel through your Serverlys account (see the tutorial \"Log in to your Serverlys control panel\").",
      "A way to edit wp-config.php. File Manager in cPanel is enough.",
      "Optional: SSH, a way to type commands on the server from a terminal app. One check below uses it; everything else works without it.",
    ],
    steps: [
      {
        title: "Check /wp-admin as well as the homepage",
        detail:
          "Open yourdomain.com/wp-admin. If it says one or more database tables are unavailable and the database may need to be repaired, good news: WordPress did reach the database, but some tables are damaged. Skip to the step \"Turn on the repair page\". If /wp-admin shows the same connection error, the login details or the database server are the problem. Carry on with the next step.",
        where: ["yourdomain.com/wp-admin"],
        check: "You know which message you have: \"tables unavailable\" (go to the repair steps) or the same connection error (keep going).",
      },
      {
        title: "Open wp-config.php and find the four database lines",
        detail:
          "In cPanel, open File Manager, go into public_html (or the folder your site is in), select wp-config.php and click Edit. Before you change anything, use Download to keep a copy on your computer. Find the four lines below. They are the login details WordPress uses for its database: the database name, the database user, that user's password, and the database server (DB_HOST).",
        where: ["cPanel", "Files", "File Manager", "public_html", "wp-config.php", "Edit"],
        code: "define( 'DB_NAME', 'cpuser_wp' );\ndefine( 'DB_USER', 'cpuser_wpuser' );\ndefine( 'DB_PASSWORD', '…' );\ndefine( 'DB_HOST', 'localhost' );",
        check: "You can see DB_NAME, DB_USER, DB_PASSWORD and DB_HOST, each with a value in quotes.",
      },
      {
        title: "Compare them with Manage My Databases",
        detail:
          "In a second tab, open Manage My Databases in cPanel. It lists your databases and your database users, and shows which users are added to which database. DB_NAME and DB_USER must match names on that page exactly, including the part before the underscore. After a move from another host, the usual causes are a wrong start of the name, or a user that was never added to the database.",
        where: ["cPanel", "Databases", "Manage My Databases"],
        check: "The database from DB_NAME is listed, and the user from DB_USER appears next to it as a privileged user.",
      },
      {
        title: "Add the user to the database if it is missing",
        detail:
          "If the user exists but is not added to the database, scroll down on Manage My Databases to Add User To Database. Choose the user and the database, click Add, then tick All Privileges and click Make Changes. Privileges are what the user is allowed to do in the database; WordPress needs all of them.",
        where: ["cPanel", "Databases", "Manage My Databases", "Add User To Database", "Add"],
        check: "Back on Manage My Databases, the user now appears next to the database.",
      },
      {
        title: "Set a new database password if you are unsure",
        detail:
          "cPanel cannot show you a database user's password, only change it. On Manage My Databases, under Current Users, click Change Password next to the user from DB_USER and set a new one. Copy it.",
        where: ["cPanel", "Databases", "Manage My Databases", "Current Users", "Change Password"],
        check: "cPanel confirms the password was changed, and you have the new one copied.",
      },
      {
        title: "Put the same password in wp-config.php and check DB_HOST",
        detail:
          "In the wp-config.php tab, paste the new password between the quotes on the DB_PASSWORD line, then click Save Changes. Look at DB_HOST too: on most cPanel servers it is localhost, which means \"this same server\". A site moved from another host may still carry that host's value. Reload your site.",
        where: ["File Manager", "wp-config.php", "Save Changes"],
        check: "The site loads, or the error changes. Either way you have ruled out a wrong password.",
      },
      {
        title: "Test the login details directly (SSH, optional)",
        detail:
          "If you use SSH, you can try the same details yourself. The first command asks for the password, then connects. \"Access denied\" means the user, password or privileges are wrong. \"Can't connect to the server\" means the database service itself is not answering. In that case there is nothing to fix in WordPress: send that exact message to your host. The second command, wp db check, uses the values already in wp-config.php.",
        code: "mysql -u cpuser_wpuser -p -h localhost cpuser_wp\n# or, using wp-config.php's own values:\nwp db check",
        check: "You get a database prompt or a success message (the details are right), or one of the two error messages above, which tells you which side the problem is on.",
      },
      {
        title: "Turn on the repair page",
        detail:
          "If WordPress said tables need repairing, open wp-config.php in File Manager again and add the line below on its own line, above the line that says \"That's all, stop editing!\". Click Save Changes.",
        where: ["cPanel", "Files", "File Manager", "public_html", "wp-config.php", "Edit"],
        code: "define( 'WP_ALLOW_REPAIR', true );",
        check: "The file is saved with the new line in it.",
      },
      {
        title: "Run Repair Database",
        detail:
          "Open yourdomain.com/wp-admin/maint/repair.php and click Repair Database. WordPress checks every table and repairs the damaged ones. You can also do the same repair from cPanel: on Manage My Databases, under Modify Databases, choose the database under Repair Database.",
        where: ["yourdomain.com/wp-admin/maint/repair.php", "Repair Database"],
        shot: { id: "mysql-databases", caption: "The same repair from cPanel: Databases, then Manage My Databases, then Modify Databases, then choose the database under Repair Database." },
        check: "The page lists each table with the word OK, or says it was repaired.",
      },
      {
        title: "Remove the repair line straight away",
        detail:
          "Go back to wp-config.php, delete the WP_ALLOW_REPAIR line, and click Save Changes. The repair page works without any login, so leaving it switched on lets anyone use it.",
        where: ["cPanel", "Files", "File Manager", "public_html", "wp-config.php", "Edit"],
        check: "Opening yourdomain.com/wp-admin/maint/repair.php no longer shows the Repair Database button.",
      },
      {
        title: "Look for a resource limit if the error comes and goes",
        detail:
          "If the error appears only sometimes, especially when you have many visitors, your account may be hitting its limit on database connections or memory. The error log in cPanel shows when it happens. Caching your pages helps: when a saved copy of a page is shown, that visit does not need the database at all.",
        where: ["cPanel", "Metrics", "Errors"],
        check: "You can match the times in the error log to your busy periods, and with caching turned on the error stops appearing.",
      },
    ],
    gotcha:
      "Leaving WP_ALLOW_REPAIR in wp-config.php. The repair page does not ask for a login, so anyone who finds it can run repairs and optimisations on your database whenever they like. Delete the line the moment the repair is done.",
    products: ["/wordpress-hosting", "/site-management"],
    related: ["restore-a-backup", "move-wordpress-to-a-new-host", "reset-wordpress-password-phpmyadmin"],
  },
  {
    slug: "fix-wordpress-white-screen",
    published: "2026-12-21",
    title: "Fix the WordPress white screen or \"critical error\"",
    summary:
      "Your site shows a blank page or \"There has been a critical error on this website\". Find the exact cause in the debug log, switch off the plugin or theme behind it, and get back online.",
    category: "Recovery",
    minutes: 25,
    scenario:
      "You open your website and get a completely white page, or one line saying \"There has been a critical error on this website.\" Yesterday it worked. Maybe a plugin updated overnight, or you clicked Update on something an hour ago. Your visitors see the same blank page, and the dashboard may be gone too. It looks like everything is lost. It almost never is: in most cases one file has an error, and WordPress will tell you which one if you ask it the right way.",
    intro:
      "A white screen means PHP, the language WordPress runs on, hit an error it could not get past, so it stopped before drawing the page. The cause is nearly always a plugin, the theme, or a PHP version the code does not support. This tutorial switches on WordPress's error diary so you can read the exact problem, then shows the two-minute way to switch off every plugin, or just the theme, from cPanel when you cannot reach the dashboard.",
    terms: ["php", "plugin", "theme", "wp-admin", "wp-config", "debug-log", "file-manager", "public-html", "cpanel", "wordpress", "backup"],
    done:
      "Your homepage and wp-admin both load normally in a private window, the plugin or theme that caused it is identified, and WP_DEBUG is back to false.",
    before: [
      "Access to cPanel. The \"Log in to cPanel\" tutorial shows how.",
      "Five quiet minutes. Nothing in this tutorial deletes anything: every change is a rename or a line you can undo.",
    ],
    steps: [
      {
        title: "Check your email for WordPress's recovery link",
        detail:
          "When WordPress catches a fatal error, it emails the site's admin address a message titled \"Your Site is Experiencing a Technical Issue\". It names the plugin or theme that crashed and contains a special recovery-mode link. That link logs you into a dashboard where only the broken plugin is paused, so you can deactivate it with one click. Search your inbox (and spam folder) for that subject first.",
        check: "Either you found the email and the recovery link lets you deactivate the named plugin, or there is no email and you continue to the next step.",
        tip: "The email goes to the address under Settings, General, Administration Email Address. If that is an old inbox nobody reads, change it once the site is back, so the next warning reaches you.",
      },
      {
        title: "Open wp-config.php in File Manager",
        detail:
          "wp-config.php is WordPress's main settings file, sitting in your site's main folder (public_html, unless WordPress lives in a subfolder). In cPanel, open File Manager, go into public_html, right-click wp-config.php and choose Edit. If a box warns you about editing, click Edit again.",
        where: ["cPanel", "Files", "File Manager", "public_html", "wp-config.php", "Edit"],
        check: "You see the contents of wp-config.php, with lines that start with define(.",
      },
      {
        title: "Switch on the debug log",
        detail:
          "Look for a line that says define( 'WP_DEBUG', false );. Replace that one line with the three lines below. If there is no WP_DEBUG line at all, paste the three lines just above the line that says /* That's all, stop editing! */. Do not add WP_DEBUG twice, or PHP complains that it is already defined. WP_DEBUG_DISPLAY false keeps the error messages off your public pages; they go into a file instead. Click Save Changes.",
        code: "define( 'WP_DEBUG', true );\ndefine( 'WP_DEBUG_LOG', true );\ndefine( 'WP_DEBUG_DISPLAY', false );",
        check: "The file saved without an error message.",
      },
      {
        title: "Reload the broken page, then read the log",
        detail:
          "Open your site again so the error happens once more. WordPress now writes it to wp-content/debug.log. In File Manager, open the wp-content folder, right-click debug.log and choose View or Edit. Scroll to the bottom: the newest lines are last. Look for a line starting with PHP Fatal error. It ends with a file path. If the path contains /wp-content/plugins/some-name/, the plugin in the folder some-name is the cause. If it contains /wp-content/themes/some-name/, it is your theme.",
        where: ["File Manager", "public_html", "wp-content", "debug.log"],
        code: "PHP Fatal error:  Uncaught Error: Call to undefined function ... in /home/youruser/public_html/wp-content/plugins/some-plugin/some-file.php:42",
        check: "You have the name of the folder (plugin or theme) shown in the Fatal error line.",
        tip: "The words before the path are worth reading too. \"Allowed memory size exhausted\" means a memory limit, not a broken plugin: follow the \"Raise the upload and memory limits\" tutorial instead. \"Call to undefined function\" often means the code needs a newer or older PHP version.",
      },
      {
        title: "Switch off the plugin that caused it",
        detail:
          "In File Manager, open wp-content, then plugins. Right-click the folder named in the error and choose Rename. Add -off to the end, for example some-plugin-off, and save. WordPress cannot find the plugin any more, so it stops loading it. Your other plugins keep working.",
        where: ["File Manager", "public_html", "wp-content", "plugins", "Rename"],
        check: "Your homepage loads again in a private window.",
      },
      {
        title: "No clear name? Switch off every plugin at once",
        detail:
          "If the log is empty or confusing, rename the whole plugins folder to plugins-off. Every plugin stops at once. If the site comes back, a plugin was the cause. Rename the folder back to plugins, then log in to wp-admin and open Plugins: WordPress shows them all as deactivated. Activate them one at a time, reloading your site after each. The one that brings the white screen back is the culprit.",
        where: ["File Manager", "public_html", "wp-content", "plugins", "Rename"],
        check: "With plugins switched off, the site and wp-admin load. After re-activating one by one, you know which plugin breaks it.",
      },
      {
        title: "If it is the theme, rename the theme folder",
        detail:
          "If the error pointed at wp-content/themes/, open that folder and rename your active theme's folder by adding -off. WordPress then falls back to a default theme such as Twenty Twenty-Five, provided one is still installed in the same folder. Your site will look plain, but it will be online and your content is untouched. Contact the theme's developer, or update it, before switching back.",
        where: ["File Manager", "public_html", "wp-content", "themes", "Rename"],
        check: "The site loads with a default WordPress theme.",
        tip: "This is why it pays to keep one default Twenty-something theme installed even if you never use it: it is WordPress's safety net.",
      },
      {
        title: "Check your PHP version if the error is in everything",
        detail:
          "If several unrelated plugins fail with \"undefined function\" or \"syntax error\" after a hosting change, the PHP version may not match what the code expects. In cPanel, open Select PHP Version and note the current version. Old plugins can break on new PHP; very new plugins can need a recent one. Switch to the version the plugin's page on wordpress.org lists as supported, then reload.",
        where: ["cPanel", "Software", "Select PHP Version"],
        check: "The site loads on the chosen PHP version.",
      },
      {
        title: "Fix the cause, then switch debug off again",
        detail:
          "Update or replace the broken plugin (its developer may already have a fix), and delete the -off folder if you replace it with something else. Then open wp-config.php again and change WP_DEBUG back to false, and delete debug.log. Left on, the log keeps growing and can reveal details about your site to anyone who guesses its address.",
        code: "define( 'WP_DEBUG', false );",
        check: "wp-config.php shows WP_DEBUG false and wp-content no longer contains debug.log.",
      },
    ],
    quiz: [
      {
        question: "The debug log says: PHP Fatal error ... in /wp-content/plugins/fancy-slider/slider.php. What do you rename?",
        options: ["The whole wp-content folder", "The fancy-slider folder inside plugins", "wp-config.php"],
        answer: 1,
        why: "The path tells you exactly which plugin crashed. Renaming only that folder switches it off and leaves everything else running. Renaming wp-content would take down your themes and uploads too.",
      },
      {
        question: "Why set WP_DEBUG_DISPLAY to false while debugging a live site?",
        options: ["It makes the site faster", "It keeps error messages off the public page and writes them to debug.log instead", "WordPress requires it for the log to work"],
        answer: 1,
        why: "Error messages can show file paths and other details you do not want visitors or attackers to see. The log file gives you the same information privately.",
      },
      {
        question: "You renamed the plugins folder and the site came back. What next?",
        options: ["Delete all the plugins", "Leave the folder named plugins-off for good", "Rename it back, then reactivate plugins one at a time until the error returns"],
        answer: 2,
        why: "Turning everything off proves a plugin is the cause; turning them back on one by one finds which one, so you only lose that single plugin.",
      },
    ],
    gotcha:
      "Leaving WP_DEBUG on after the fix. debug.log keeps growing with every warning, and on many sites it can be opened by anyone at yourdomain.com/wp-content/debug.log. Switch it back to false and delete the file as soon as you are done.",
    products: ["/wordpress-hosting", "/site-management"],
    related: ["restore-a-backup", "raise-php-upload-and-memory-limits", "update-wordpress-safely"],
  },
  {
    slug: "fix-too-many-redirects",
    published: "2026-12-21",
    title: "Fix \"too many redirects\" (ERR_TOO_MANY_REDIRECTS)",
    summary:
      "Your browser says the page redirected you too many times. Find which two rules are sending visitors around in a circle and remove one of them.",
    category: "Recovery",
    minutes: 20,
    scenario:
      "You switch your site to https, or turn on Cloudflare, or install a security plugin, and suddenly Chrome says \"This page isn't working: yourdomain.com redirected you too many times.\" Firefox says \"The page isn't redirecting properly.\" Clearing the browser does not help for long. Something is sending your visitors in a circle, and the browser gave up after about twenty laps.",
    intro:
      "A redirect loop is two instructions that disagree. One says \"go to the https address\", the other says \"no, go back to http\" (or www against no-www), and the visitor bounces between them forever. It is like two signs at a crossroads pointing at each other. The fix is never to add another redirect: it is to find the two that disagree and remove or correct one of them.",
    terms: ["redirect", "https", "ssl", "status-code", "cookies", "htaccess", "wordpress", "wp-config", "database", "phpmyadmin", "cdn", "plugin", "cpanel", "file-manager", "terminal", "private-window"],
    done:
      "http://yourdomain.com, https://yourdomain.com, http://www.yourdomain.com and https://www.yourdomain.com all end on the same single address with one or two hops, and wp-admin opens without a loop.",
    before: [
      "Access to cPanel. If you can still reach the WordPress dashboard, have that open too.",
      "If your domain uses Cloudflare, your Cloudflare login.",
    ],
    steps: [
      {
        title: "Rule out old cookies first",
        detail:
          "Sometimes the loop is only in your browser: an old login cookie keeps asking for a version of the site that no longer exists. Open the site in a private window. If it works there, clear the cookies for your domain in your normal browser and you are done. If the private window loops too, the problem is on the server, so keep going.",
        check: "You know whether the loop happens in a private window.",
      },
      {
        title: "Watch the loop happen",
        detail:
          "Seeing the actual hops tells you which two rules disagree. On a Mac, open Terminal; on Windows, open PowerShell and type curl.exe instead of curl. Run the command below with your own domain. -I asks only for the headers, -L follows redirects. Each block of output is one hop: the status code (301 or 302) and a Location line saying where it is sending you. Stop it with Ctrl+C if it runs on.",
        code: "curl -sIL --max-redirs 10 http://yourdomain.com | grep -iE \"^HTTP|^location\"",
        check: "You see a repeating pattern, such as https://yourdomain.com → http://yourdomain.com → https://yourdomain.com.",
        tip: "No terminal? In Chrome, open DevTools (F12), go to the Network tab, tick Preserve log, then load the page. Each redirect appears as a row with status 301 or 302; click one and look at Location under Response Headers.",
      },
      {
        title: "Using Cloudflare? Check the SSL mode",
        detail:
          "This is the single most common cause. Cloudflare's Flexible mode talks to your server over plain http. Your server, which forces https, answers \"go to https\". Cloudflare forwards that, the browser asks again, Cloudflare fetches over http again, and round it goes. In Cloudflare, open your domain, then SSL/TLS, then Overview, and set the encryption mode to Full (strict). Your Serverlys hosting has a valid certificate, so Full (strict) works.",
        where: ["Cloudflare dashboard", "your domain", "SSL/TLS", "Overview", "Full (strict)"],
        check: "The curl command now ends with a single HTTP/2 200 after at most one or two redirects.",
      },
      {
        title: "Make both WordPress addresses match",
        detail:
          "If the loop alternates between http and https, or between www and no-www, WordPress's own address setting probably disagrees with your server redirect. WordPress always redirects visitors to its Site Address. If that says http:// while cPanel forces https://, they fight. If you can reach the dashboard, open Settings, General and make WordPress Address (URL) and Site Address (URL) identical, both starting with https:// and both with or without www, matching the version you want people to see.",
        where: ["WordPress dashboard", "Settings", "General"],
        check: "Both boxes show exactly the same address, for example https://yourdomain.com.",
      },
      {
        title: "Locked out? Fix the addresses in phpMyAdmin",
        detail:
          "When the dashboard itself loops, change the addresses in the database. In cPanel, open phpMyAdmin, click your WordPress database on the left, then the table ending in _options (usually wp_options). The first rows are siteurl and home. Click Edit on each and set option_value to your correct address, with https:// and no slash at the end. The \"Change your WordPress site URL\" tutorial covers this in more detail.",
        where: ["cPanel", "Databases", "phpMyAdmin", "wp_options", "Edit"],
        code: "https://yourdomain.com",
        check: "siteurl and home both show the same https address.",
        tip: "Not sure which database is your site's? Open wp-config.php: the line define( 'DB_NAME', '...' ) names it.",
      },
      {
        title: "Remove duplicate https redirects",
        detail:
          "Only one place should force https. If cPanel's Force HTTPS Redirect is on, you do not also need https rules in .htaccess or a plugin such as Really Simple SSL doing redirects. Pick one, ideally cPanel's switch, and remove the others. In File Manager (with Show Hidden Files ticked in Settings), edit .htaccess in public_html and look for extra RewriteRule lines mentioning https or www above the # BEGIN WordPress block. Copy the file to your computer before you change it.",
        where: ["cPanel", "Files", "File Manager", "Settings", "Show Hidden Files (dotfiles)", ".htaccess", "Edit"],
        check: "There is one https redirect in total: either the cPanel switch, or one rule in .htaccess, or one plugin.",
      },
      {
        title: "Test every version of the address",
        detail:
          "Run the curl command for all four versions: http and https, with and without www. Each should land on your one preferred address. Then clear your browser cookies and open the site and wp-admin in a private window.",
        code: "curl -sIL http://www.yourdomain.com | grep -iE \"^HTTP|^location\"\ncurl -sIL https://www.yourdomain.com | grep -iE \"^HTTP|^location\"",
        check: "All four end with HTTP 200 on the same address.",
      },
    ],
    quiz: [
      {
        question: "Your site uses Cloudflare in Flexible mode and cPanel forces https. What happens?",
        options: ["Everything works and is extra secure", "A redirect loop: Cloudflare asks over http, the server keeps saying go to https", "The certificate expires"],
        answer: 1,
        why: "Flexible mode means Cloudflare talks to your server over plain http, so the server's https redirect fires on every request. Full (strict) fixes it.",
      },
      {
        question: "WordPress Address says http://yourdomain.com, Site Address says https://www.yourdomain.com. Is that a problem?",
        options: ["No, WordPress picks the best one", "Yes, they should be identical and match how your server redirects", "Only for email"],
        answer: 1,
        why: "WordPress redirects visitors to its Site Address, and loads its own files from the WordPress Address. When those disagree with each other or with the server, visitors get bounced back and forth.",
      },
      {
        question: "What is the right fix for a redirect loop?",
        options: ["Add one more redirect to settle it", "Find the two rules that disagree and remove or correct one", "Switch off SSL"],
        answer: 1,
        why: "A loop is a disagreement. Adding more rules adds more chances to disagree; removing the duplicate ends it.",
      },
    ],
    gotcha:
      "Clearing the browser cache, seeing the site work, and calling it fixed. Browsers remember 301 redirects, so your own browser can look fine while new visitors still loop, or the other way round. Always confirm in a private window or with curl.",
    products: ["/wordpress-hosting", "/site-management"],
    related: ["force-https", "change-wordpress-site-url", "redirect-a-domain-or-page"],
  },
  {
    slug: "fix-404-on-every-page",
    published: "2026-12-21",
    title: "Fix WordPress pages showing 404 (only the homepage works)",
    summary:
      "Your homepage loads but every post and page says Not Found. Rebuild WordPress's address rules in one click, or by hand when it cannot write them.",
    category: "Recovery",
    minutes: 10,
    scenario:
      "You just moved your site to new hosting, or restored a backup, or changed a setting. The homepage looks perfect. But click any menu link, any blog post, any product, and you get \"404 Not Found\". Your content is clearly still in the dashboard. It is not lost: the server has simply forgotten how to turn a pretty address like /about-us into the right page.",
    intro:
      "WordPress pages do not exist as separate files. When someone opens yourdomain.com/about-us, a few lines in a hidden file called .htaccess tell the server: \"if there is no real file with this name, hand the request to WordPress and let it find the page\". If those lines are missing or wrong, the server looks for a file called about-us, finds nothing, and shows 404. The homepage still works because it is a real file, index.php. Putting the lines back fixes every page at once.",
    terms: ["permalinks", "htaccess", "status-code", "wordpress", "wp-admin", "file-manager", "public-html", "cpanel", "private-window"],
    done:
      "Your posts, pages and menu links open normally in a private window, with no 404.",
    before: [
      "A WordPress administrator login, or access to cPanel's File Manager if you cannot reach the dashboard.",
    ],
    steps: [
      {
        title: "Re-save the permalink settings",
        detail:
          "Permalinks are the readable addresses of your posts. Saving their settings makes WordPress rewrite its rules into .htaccess. In the dashboard, open Settings, Permalinks. Do not change anything: just scroll down and click Save Changes.",
        where: ["WordPress dashboard", "Settings", "Permalinks", "Save Changes"],
        check: "WordPress says \"Permalink structure updated.\" Open a few posts in a private window: they load.",
        tip: "This single click fixes most 404s after a migration, because the .htaccess file is often left behind when files are copied: its name starts with a dot, so many copy tools skip it.",
      },
      {
        title: "If WordPress could not write the file, add the rules yourself",
        detail:
          "If the bottom of the Permalinks page says it could not update .htaccess and shows some rules to paste, or if pages still 404, open cPanel's File Manager. Click Settings in the top-right, tick Show Hidden Files (dotfiles) and save. In public_html, look for .htaccess. If it is missing, click + File and create it with exactly that name. Right-click it and choose Edit.",
        where: ["cPanel", "Files", "File Manager", "Settings", "Show Hidden Files (dotfiles)", "public_html", ".htaccess", "Edit"],
        check: ".htaccess is open in the editor.",
      },
      {
        title: "Paste the standard WordPress block",
        detail:
          "Paste the block below. If the file already has other lines (for example an https redirect added by cPanel), keep them and make sure this block appears only once. WordPress only edits text between # BEGIN WordPress and # END WordPress, so anything else you add should go outside those markers. Click Save Changes.",
        code: "# BEGIN WordPress\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]\nRewriteBase /\nRewriteRule ^index\\.php$ - [L]\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule . /index.php [L]\n</IfModule>\n# END WordPress",
        check: "Posts and pages load in a private window.",
      },
      {
        title: "WordPress in a subfolder? Adjust two lines",
        detail:
          "If your site lives at yourdomain.com/blog, the .htaccess file goes in public_html/blog, and two lines change to include the folder name: RewriteBase /blog/ and RewriteRule . /blog/index.php [L]. Otherwise the server sends every request to the wrong index.php.",
        code: "RewriteBase /blog/\nRewriteRule . /blog/index.php [L]",
        check: "Posts under /blog/ open instead of returning 404.",
      },
      {
        title: "Still 404 on one page only? Check its slug",
        detail:
          "If just one page fails, the rules are fine and the address is wrong. Open the page in the dashboard and look at its URL slug (the last part of the address) in the editor's settings panel. A menu that still links to the old slug, or a page sitting in the Trash, gives a 404 too.",
        where: ["WordPress dashboard", "Pages", "Edit", "Settings panel", "URL"],
        check: "The menu link and the page's slug match.",
      },
    ],
    quiz: [
      {
        question: "Why does the homepage keep working when every other page shows 404?",
        options: ["The homepage is cached forever", "The homepage is a real file (index.php); other pages need the .htaccess rules to reach WordPress", "404 only affects blog posts"],
        answer: 1,
        why: "Pretty addresses like /about-us are not files. The rewrite rules hand them to index.php; without the rules, the server looks for a file that does not exist.",
      },
      {
        question: "What is the quickest first fix?",
        options: ["Reinstall WordPress", "Settings, Permalinks, Save Changes without changing anything", "Delete all pages and recreate them"],
        answer: 1,
        why: "Saving the permalink settings makes WordPress write its rules into .htaccess again. It changes nothing else.",
      },
    ],
    gotcha:
      "Pasting the WordPress block a second time below an existing one, or editing between # BEGIN WordPress and # END WordPress by hand to add your own rules. WordPress overwrites that section whenever permalinks are saved, so your custom lines vanish. Keep custom rules above # BEGIN WordPress.",
    products: ["/wordpress-hosting", "/migrations"],
    related: ["move-wordpress-to-a-new-host", "fix-too-many-redirects", "fix-wordpress-white-screen"],
  },
];
