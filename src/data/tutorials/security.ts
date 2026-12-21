import type { Tutorial } from "./types";

export const securityTutorials: readonly Tutorial[] = [
  {
    slug: "force-https",
    published: "2026-09-09",
    title: "Force HTTPS and clear mixed content",
    summary:
      "Get the padlock next to your address, keep it, and find anything on your pages that still loads the insecure way.",
    category: "Security",
    minutes: 20,
    intro:
      "HTTPS is the secure version of your web address, the one that shows a padlock in the browser. Having a certificate is like owning a lock; forcing HTTPS is actually locking the door, so every visitor is sent to the secure version even if they type the old http:// address. This tutorial sets that up, then finds the leftover pictures or scripts that still load insecurely and stop the padlock from showing.",
    terms: ["https", "ssl", "domain", "subdomain", "redirect", "server", "php", "plugin", "cpanel", "wordpress", "database", "wp-cli", "private-window"],
    done:
      "Type http://yourdomain.com (without the s) into a private window: it should switch to https://yourdomain.com on its own and show a padlock. Check a few of your busiest pages show the padlock too.",
    before: [
      "A valid SSL certificate already issued for your domain. On Serverlys this happens automatically; the \"Install an SSL certificate\" tutorial shows how to check.",
      "Access to cPanel. The \"Log in to cPanel\" tutorial shows how.",
    ],
    steps: [
      {
        title: "Check the certificate covers every address you use",
        detail:
          "Open https://yourdomain.com and https://www.yourdomain.com, typing the https:// yourself. A certificate issued for yourdomain.com does not always cover www.yourdomain.com: both names have to be on it. If you use both, both must open without a warning.",
        check: "Both addresses open with a padlock and no security warning.",
      },
      {
        title: "Turn on Force HTTPS Redirect in cPanel",
        detail:
          "A redirect automatically sends visitors from one address to another. Set it up once, at the server, rather than with a WordPress plugin. A plugin redirect only runs after PHP (the language WordPress runs on) has started, which is slower, and it stops working the moment the plugin is switched off. In cPanel, open Domains and switch Force HTTPS Redirect on for your domain. The switch only works once a valid certificate is in place.",
        where: ["cPanel", "Domains", "Domains", "Force HTTPS Redirect"],
        shot: { id: "domains", caption: "On Serverlys cPanel, Domains has a Force HTTPS Redirect switch for each domain. It does this server-level redirect for you once a valid certificate is in place." },
        check: "The Force HTTPS Redirect switch shows On next to your domain.",
      },
      {
        title: "Or add the redirect to .htaccess yourself",
        detail:
          "Skip this if you used the switch above. .htaccess is a hidden settings file in your website's main folder, public_html. In File Manager, click Settings, tick Show Hidden Files (dotfiles), then right-click .htaccess and choose Edit. Paste these lines at the very top and save. Use one way or the other, not both.",
        where: ["cPanel", "Files", "File Manager", "public_html", ".htaccess", "Edit"],
        code: "# Sends every http:// request to the same page on https://\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]",
        check: "Typing http://yourdomain.com in a private window lands on https://yourdomain.com.",
      },
      {
        title: "Find the mixed content",
        detail:
          "\"Mixed content\" means a secure page that still loads something, such as a picture, over plain http. It can hide the padlock or get blocked. Open one of your pages, then open the browser's console, a panel of technical messages: press F12 on Windows or Cmd+Option+J on a Mac in Chrome, and click the Console tab. Anything marked as blocked, mixed content or insecure is a file still requested over http. Usually it is an image address saved in your database, an embedded font, or a script from another company's website. Check a few different pages.",
        check: "You have a list of the http:// addresses the console reported, or the console shows no mixed content warnings at all.",
      },
      {
        title: "Fix the old addresses in the database properly",
        detail:
          "WordPress saves some settings in a special packed format (called serialised data) that records the length of each piece of text. A plain find-and-replace changes the text without fixing the length, which breaks those settings and your widgets. Use a tool that understands this. The clicking way is a search-and-replace plugin that says it handles serialised data, such as Better Search Replace: replace http://yourdomain.com with https://yourdomain.com, with a test run (dry run) first. If you use WP-CLI, its search-replace command does the same; the \"Install an SSL certificate\" tutorial has the exact commands. If you would rather not do it yourself, we can run it for you.",
        where: ["WordPress dashboard", "Plugins", "Add New Plugin"],
        check: "Reloading the pages from the last step, the console no longer shows mixed content warnings for your own addresses.",
      },
      {
        title: "Only then consider HSTS",
        detail:
          "HSTS is an instruction your site sends that tells browsers to refuse http for your domain from then on. It is the right final step, but it is hard to undo: a browser that has seen it keeps obeying it for the length of time you set, called the max-age. Only turn it on once everything, including every subdomain you use, works over https.",
      },
    ],
    gotcha:
      "Turning on HSTS with a long max-age while one of your subdomains (such as shop.yourdomain.com) still has no certificate. Browsers then refuse to open that subdomain at all, and you cannot take it back until the max-age runs out.",
    products: ["/wordpress-hosting", "/hosting"],
    related: ["install-ssl-certificate-wordpress", "change-wordpress-site-url"],
  },
  {
    slug: "install-ssl-certificate-wordpress",
    published: "2026-10-26",
    title: "Install an SSL certificate and switch WordPress to HTTPS",
    summary:
      "Get a valid security certificate on your domain first, then move WordPress over to https without locking yourself out.",
    category: "Security",
    minutes: 25,
    intro:
      "An SSL certificate is what lets your site use https and show the padlock, like an ID card that proves to browsers your site is really yours. On Serverlys you usually get one free and automatically. Once the certificate works, you tell WordPress to use the https address everywhere. The order matters: certificate first, WordPress second, or you can lock yourself out of your own dashboard.",
    terms: ["ssl", "https", "autossl", "domain", "dns", "server", "cpanel", "wordpress", "wp-admin", "wp-config", "wp-cli", "database", "backup", "plugin", "cdn", "redirect", "file-manager", "public-html", "private-window"],
    done:
      "Open https://yourdomain.com and https://www.yourdomain.com in a private window: both show a padlock with no warning. In the WordPress dashboard, Settings, General shows both addresses starting with https://.",
    before: [
      "Your domain already pointing at your hosting server. If it does not yet, follow the \"Point your domain\" tutorial first.",
      "A backup of your WordPress database. Serverlys makes daily backups; the \"Restore a backup\" tutorial shows where they are.",
      "Access to cPanel. SSH with WP-CLI (typing commands on the server) helps but is optional.",
    ],
    steps: [
      {
        title: "Open SSL/TLS Status in cPanel",
        detail:
          "On Serverlys this part is automatic. AutoSSL issues a free certificate for your domain and its www name, and renews it, on its own schedule. Open cPanel and click SSL/TLS Status to see where it stands.",
        where: ["cPanel", "Security", "SSL/TLS Status"],
        shot: { id: "ssl-tls-status", caption: "Security → SSL/TLS Status. This example is a domain that does not point at the server yet, so AutoSSL could not check it. Once DNS points here, the next run issues the certificate and the padlock turns green." },
        check: "You see a list of your domain names, each with a certificate status.",
      },
      {
        title: "Read what the status says",
        detail:
          "AutoSSL proves you own the domain by visiting it, so it can only succeed once your DNS points at this server. Until then, the Status page shows an error instead of a certificate. A name that does not reach this server, such as www without a DNS record of its own, is left off the certificate. If you see an error, check your domain points here, then wait for the next AutoSSL run.",
        check: "Your domain and its www name both show a valid certificate (AutoSSL Domain Validated), not a self-signed one or an error.",
      },
      {
        title: "Or install a certificate you bought",
        detail:
          "Skip this if AutoSSL worked. If you bought a certificate from a certificate authority (a company that issues them), open SSL/TLS in cPanel and generate a certificate signing request, or CSR: a block of text you give the certificate authority. cPanel creates the matching private key, a secret file that stays on the server, at the same time. Copy the CSR and give it to the certificate authority.",
        where: ["cPanel", "Security", "SSL/TLS", "Certificate Signing Requests (CSR)"],
        check: "You have a block of text starting with -----BEGIN CERTIFICATE REQUEST----- to give the certificate authority.",
      },
      {
        title: "Install the bought certificate",
        detail:
          "When the certificate arrives, open SSL/TLS in cPanel again, click Manage SSL sites, choose your domain and paste the certificate. cPanel matches it to the private key it stored. Also paste the CA bundle the certificate authority supplies (sometimes called the intermediate or chain certificate), or some browsers and apps will report your certificate as untrusted. Then click Install Certificate.",
        where: ["cPanel", "Security", "SSL/TLS", "Manage SSL sites"],
        check: "cPanel says the certificate was installed for your domain.",
      },
      {
        title: "Check the certificate before touching WordPress",
        detail:
          "Open https://yourdomain.com and https://www.yourdomain.com in a private window. Both must open without a warning. If you change WordPress while the certificate is still invalid, every admin page sits behind a security warning you have to click through.",
        check: "Both addresses show a padlock and no warning.",
      },
      {
        title: "Change both WordPress addresses to https://",
        detail:
          "In the WordPress dashboard, open the General settings. Change WordPress Address (URL) and Site Address (URL) so both start with https://, then click Save Changes. WordPress logs you out; log in again at https://yourdomain.com/wp-admin. If the two boxes are greyed out, they are set in wp-config.php as WP_HOME and WP_SITEURL: open it in File Manager (right-click, Edit) and change http:// to https:// on those two lines there.",
        where: ["WordPress dashboard", "Settings", "General", "Save Changes"],
        check: "After logging in again, both boxes start with https:// and the dashboard shows a padlock.",
      },
      {
        title: "Rewrite the old http:// links in your content",
        detail:
          "Your posts and settings still contain addresses starting with http://. WordPress saves some settings in a special packed format (serialised data) that a plain find-and-replace breaks, so use a tool that handles it. The clicking way: a search-and-replace plugin that says it handles serialised data, such as Better Search Replace, from Plugins, then Add New Plugin. Replace http://yourdomain.com with https://yourdomain.com, as a test run first to see how many changes it would make, then for real. If it lets you skip the guid column, skip it.",
        where: ["WordPress dashboard", "Plugins", "Add New Plugin"],
        check: "The test run reports how many matches it found, and after the real run your pages load images over https.",
      },
      {
        title: "Optional: rewrite the links with WP-CLI",
        detail:
          "If you prefer typing commands over SSH, WP-CLI's search-replace handles WordPress's serialised data correctly. Run the first line with --dry-run, a test that changes nothing, to see how many replacements it will make. Then run the second line to make them. --skip-columns=guid leaves your posts' permanent IDs alone.",
        code: "wp search-replace 'http://yourdomain.com' 'https://yourdomain.com' --skip-columns=guid --dry-run\nwp search-replace 'http://yourdomain.com' 'https://yourdomain.com' --skip-columns=guid",
        check: "The output ends with the number of replacements made.",
      },
      {
        title: "Only if a proxy or CDN handles your HTTPS",
        detail:
          "Skip this unless a service such as a CDN sits in front of your site and handles the secure connection itself, then talks to your server separately. In that setup WordPress may not realise the visit is secure and keep redirecting to https forever. Fix it by adding these lines to wp-config.php, above the line that says to stop editing. Only do this when the proxy or CDN in front of your site is one you control.",
        where: ["cPanel", "Files", "File Manager", "public_html", "wp-config.php", "Edit"],
        code: "if ( isset( $_SERVER['HTTP_X_FORWARDED_PROTO'] ) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https' ) {\n    $_SERVER['HTTPS'] = 'on';\n}",
        check: "Your site and dashboard open normally over https with no endless redirect.",
      },
      {
        title: "Send every http visitor to https",
        detail:
          "Finish by turning on the server-level permanent (301) redirect and checking your pages for mixed content, as the \"Force HTTPS and clear mixed content\" tutorial explains. On Serverlys, the quickest way is the Force HTTPS Redirect switch in cPanel's Domains page.",
        where: ["cPanel", "Domains", "Domains", "Force HTTPS Redirect"],
        check: "Typing http://yourdomain.com in a private window lands on https://yourdomain.com.",
      },
    ],
    gotcha:
      "Switching the WordPress addresses to https before the certificate is valid. Every admin page then sits behind a browser warning, and some setups end in a redirect loop that can only be undone by editing wp-config.php or the database.",
    products: ["/wordpress-hosting", "/hosting"],
    related: ["force-https", "change-wordpress-site-url", "harden-wordpress-login"],
  },
  {
    slug: "harden-wordpress-login",
    published: "2026-10-26",
    title: "Harden your WordPress login",
    summary:
      "The changes that stop password guessing and stolen passwords from getting into your WordPress dashboard, in the order worth doing them.",
    category: "Security",
    minutes: 30,
    intro:
      "Automated programs try to log in to WordPress sites all day long, guessing common usernames and passwords. Hardening your login is like changing the locks, adding an alarm and limiting who has a key: each step makes the next guess less likely to work. Do them in order; the first ones give the most protection for the least effort.",
    terms: ["wordpress", "wp-admin", "plugin", "theme", "two-factor", "wp-config", "file-manager", "public-html", "cpanel", "ftp", "php", "server"],
    done:
      "Log out, then log back in at yourdomain.com/wp-admin with your new administrator username: WordPress should ask for your password and then for the six-digit code from your phone app. On the Users page, only the people who really need it are listed as Administrator.",
    before: [
      "An administrator account on your WordPress site.",
      "Access to cPanel File Manager, or FTP, in case a change locks you out. The \"Log in to cPanel\" tutorial shows how to open cPanel.",
      "Your phone, with an authenticator app such as Google Authenticator or Microsoft Authenticator installed, for the two-factor step.",
    ],
    steps: [
      {
        title: "Create a new administrator with a different username",
        detail:
          "If your site has an account named admin, retire it: it is the first username every automated attack tries. WordPress cannot rename a user from the dashboard, so make a new one instead. Choose a username that is not admin, enter your email, set a strong password, set Role to Administrator, and click Add New User.",
        where: ["WordPress dashboard", "Users", "Add New User"],
        check: "The new user appears in the Users list with the role Administrator.",
      },
      {
        title: "Delete the old admin account",
        detail:
          "Log out, then log in as the new administrator. Open Users, hover over the old admin account and click Delete. WordPress asks what to do with that account's posts and pages: choose \"Attribute all content to\", pick your new user, and click Confirm Deletion.",
        where: ["WordPress dashboard", "Users", "All Users", "Delete"],
        check: "The admin account is gone, and its posts now show your new user as the author.",
      },
      {
        title: "Give every administrator a unique password",
        detail:
          "Every administrator needs a long password that is used nowhere else. To change your own, open your profile, click Set New Password, and click Update Profile. Ask every other administrator to do the same.",
        where: ["WordPress dashboard", "Users", "Profile", "Set New Password", "Update Profile"],
        check: "WordPress says \"Profile updated\".",
      },
      {
        title: "Remove administrator rights from people who do not need them",
        detail:
          "Each administrator account is a full set of keys to your site. On the Users page, click the Administrator filter at the top to list only administrators. For anyone who only writes content, tick the box next to their name, choose Editor or Author in the \"Change role to\" menu, and click Change.",
        where: ["WordPress dashboard", "Users", "All Users", "Administrator"],
        check: "The Administrator filter only lists people who really manage the site.",
      },
      {
        title: "Install a two-factor plugin",
        detail:
          "Two-factor authentication asks for a code from your phone as well as your password. Search for a two-factor plugin, such as Two Factor or Wordfence Login Security, click Install Now, then Activate.",
        where: ["WordPress dashboard", "Plugins", "Add New Plugin"],
        check: "The plugin shows as active on the Installed Plugins page.",
      },
      {
        title: "Turn on an authenticator app for every administrator",
        detail:
          "Open the plugin's settings (with the Two Factor plugin they are on your profile page; other plugins add their own menu item). Choose the authenticator app option, scan the square code it shows with your phone's authenticator app, and type in the six-digit code to confirm. Every administrator must do this for their own account.",
        check: "The plugin shows two-factor as enabled for your account.",
      },
      {
        title: "Save the backup codes somewhere outside the site",
        detail:
          "The plugin offers backup codes: one-time codes that get you in if you lose your phone. Generate them and save them somewhere outside your website, such as a password manager or a printed sheet kept safe.",
        check: "You have the backup codes stored somewhere you can reach without logging in to the site.",
      },
      {
        title: "Limit failed login attempts",
        detail:
          "Out of the box, WordPress lets anyone try passwords as many times as they like. A plugin such as Limit Login Attempts Reloaded locks out an address after a few wrong tries, which turns an attack of millions of guesses into a handful. Search for it, click Install Now, then Activate.",
        where: ["WordPress dashboard", "Plugins", "Add New Plugin"],
        check: "The plugin is active. If you test with a wrong password a few times from another device, that device is told it is locked out for a while.",
      },
      {
        title: "Check whether anything uses XML-RPC",
        detail:
          "xmlrpc.php is a file that lets other apps talk to your site, and it accepts many login attempts in a single request, which attackers like. Jetpack and some mobile and publishing apps depend on it. Look at your Installed Plugins for Jetpack, and think about whether you post from a phone app or another service. If something does, stop here and skip the next step.",
        where: ["WordPress dashboard", "Plugins", "Installed Plugins"],
        check: "You know whether anything on your site uses XML-RPC.",
      },
      {
        title: "Block XML-RPC if nothing uses it",
        detail:
          "In File Manager, open public_html, click Settings and tick Show Hidden Files (dotfiles) so you can see .htaccess. Right-click .htaccess, choose Edit, add these lines at the end, and save.",
        where: ["cPanel", "Files", "File Manager", "public_html", ".htaccess", "Edit"],
        code: "# Blocks xmlrpc.php\n<Files xmlrpc.php>\n  Require all denied\n</Files>",
        check: "Opening yourdomain.com/xmlrpc.php in your browser shows a \"Forbidden\" error, while the rest of your site works normally.",
      },
      {
        title: "Turn off the built-in file editor",
        detail:
          "WordPress has an editor that lets administrators change theme and plugin code from the dashboard. If an administrator account is ever stolen, that editor lets the attacker write PHP code, which runs on the server, straight onto your site. To remove it, open wp-config.php in File Manager (right-click, Edit) and add this line above the line that says to stop editing, then save.",
        where: ["cPanel", "Files", "File Manager", "public_html", "wp-config.php", "Edit"],
        code: "define( 'DISALLOW_FILE_EDIT', true );",
        check: "The Theme File Editor and Plugin File Editor no longer appear in the WordPress dashboard menus.",
      },
    ],
    gotcha:
      "Turning on two-factor authentication without saving the backup codes. If you lose your phone, the only way back in is to switch the plugin off by renaming its folder (inside wp-content/plugins) using File Manager or FTP.",
    products: ["/wordpress-hosting", "/site-management"],
    related: ["reset-wordpress-password-phpmyadmin", "install-ssl-certificate-wordpress", "wordpress-automatic-backups"],
  },
  {
    slug: "clean-a-hacked-wordpress-site",
    published: "2026-12-21",
    title: "Clean up a hacked WordPress site",
    summary:
      "Spam pages, strange redirects or a Google warning? Contain the damage, remove the malware, lock every door the attacker could use again, and get the warning lifted.",
    category: "Security",
    minutes: 90,
    scenario:
      "A customer tells you your website sent them to a casino page. Or Google shows \"This site may be hacked\" under your name, or Chrome puts a red warning in front of your homepage. You log in and find an administrator you never created. Your stomach drops. Breathe: hacked WordPress sites are cleaned every day, and the order you do things in matters more than how technical you are.",
    intro:
      "Cleaning a hacked site has three parts. First, find and remove the harmful code, the malware. Second, close the door the attacker used and change every key they might have copied, or they simply walk back in next week. Third, tell Google the site is clean so the warning comes off. This tutorial goes through all three, using the scanner and backups already in your Serverlys cPanel.",
    terms: ["malware", "imunify", "backup", "jetbackup", "restore", "plugin", "theme", "wp-admin", "wp-config", "salts", "database", "db-user", "ftp", "file-manager", "public-html", "cpanel", "client-area", "two-factor"],
    done:
      "A fresh Imunify scan finds nothing, no unknown administrators remain, every password and the security keys have been changed, the site no longer redirects anywhere strange in a private window, and Google Search Console shows no security issues (or a review has been requested).",
    before: [
      "Access to your Serverlys client area and cPanel.",
      "Your WordPress administrator login, if it still works.",
      "A clean computer: change passwords from a device you trust, since a stolen password sometimes starts with an infected laptop.",
      "About an hour and a half. If you would rather we handle it, our site management team can.",
    ],
    steps: [
      {
        title: "Write down what you see",
        detail:
          "Before changing anything, note the symptoms and when they started: the strange addresses visitors were sent to, the names of unknown users, the date of the Google warning. Take screenshots. This tells you which backup is from before the hack and helps you check, at the end, that every symptom is gone.",
        check: "You have a short list of symptoms with dates.",
      },
      {
        title: "Run the malware scanner",
        detail:
          "Your hosting includes Imunify, which scans your files for known malware. In cPanel, open it under Security (it may be called Imunify360 or ImunifyAV). Start a scan of your account and wait for it to finish. It lists infected files with their location. Depending on your version it offers a Cleanup button that removes the malicious code and keeps a copy of the original file.",
        where: ["cPanel", "Security", "Imunify360 / ImunifyAV", "Scan"],
        check: "You see the scan result: a list of infected files, or a clean result.",
        tip: "A clean scan does not prove the site is clean, it proves no known pattern matched. New or hand-written backdoors can slip past any scanner, which is why the next steps replace WordPress's own files rather than trusting them.",
      },
      {
        title: "Decide: restore a backup, or clean in place",
        detail:
          "If you know roughly when the hack started and nothing important changed since, restoring a backup from before that date is the fastest clean start. JetBackup in cPanel keeps daily copies; the \"Restore a backup\" tutorial shows how. You still need to do every step below afterwards, because the hole they used is still in the restored copy. If the infection is older than your backups, or you have orders and posts you cannot lose, clean in place with the next steps.",
        where: ["cPanel", "Files", "JetBackup 5"],
        check: "You have either restored a pre-hack backup or decided to clean in place.",
      },
      {
        title: "Remove administrators you do not recognise",
        detail:
          "Attackers often create their own admin account to get back in. In the dashboard, open Users and click Administrator above the list to filter. Delete any account you did not create. When WordPress asks what to do with its content, choose to delete it, unless you recognise the posts.",
        where: ["WordPress dashboard", "Users", "Administrator", "Delete"],
        check: "Every remaining administrator is a person you know.",
      },
      {
        title: "Replace WordPress's own files with fresh copies",
        detail:
          "Malware likes to hide inside WordPress's core files, where nobody looks. Replace them all with clean originals: in the dashboard, open Updates and click Re-install version (the current version number). This overwrites WordPress's files but not your content, uploads or settings.",
        where: ["WordPress dashboard", "Updates", "Re-install version"],
        check: "WordPress says it has been updated successfully.",
      },
      {
        title: "Reinstall plugins and themes from the source",
        detail:
          "Delete any plugin or theme you are not using: inactive code can still be attacked. For the ones you keep, delete and reinstall them from wordpress.org or from the developer's site, rather than updating over the top, so any file the attacker added inside their folders disappears. Write down your plugin settings first if they matter. Never reinstall a \"free\" copy of a paid plugin from an unofficial site: those are a common way malware gets in.",
        where: ["WordPress dashboard", "Plugins", "Installed Plugins"],
        check: "Only plugins and themes you use remain, all freshly installed and up to date.",
      },
      {
        title: "Look for PHP files in the uploads folder",
        detail:
          "wp-content/uploads should only contain your pictures and documents. A .php file in there is almost always a backdoor, a hidden door the attacker left to get back in. In File Manager, open wp-content/uploads and use Search (top right) for .php in the current folder and subfolders. Delete any PHP file you find there. While you are in public_html, sort by Last Modified and look at anything changed around the date the hack started that you did not change yourself.",
        where: ["cPanel", "File Manager", "public_html", "wp-content", "uploads", "Search"],
        check: "No .php files remain inside uploads.",
      },
      {
        title: "Change every password, in this order",
        detail:
          "Assume every password the attacker could see is stolen. Change: your Serverlys client area password; your cPanel password; every FTP account (delete the ones you do not use); the database user's password in cPanel's MySQL Databases, then put the new one into the DB_PASSWORD line of wp-config.php straight away, or the site cannot connect; and every WordPress administrator's password. Use a different long password for each.",
        where: ["cPanel", "Databases", "Manage My Databases", "Current Users", "Change Password"],
        check: "You can log in everywhere with the new passwords, and the site still loads.",
        tip: "Change the database password and wp-config.php within the same minute. In between, the site shows \"Error establishing a database connection\". If that happens, the \"Fix Error establishing a database connection\" tutorial walks you through it.",
      },
      {
        title: "Replace the security keys",
        detail:
          "Changing passwords does not log out someone who already has a valid login cookie. Replacing WordPress's security keys does. Open the address below in your browser: it generates eight fresh random lines. In wp-config.php, replace the eight existing lines that start with define( 'AUTH_KEY', define( 'SECURE_AUTH_KEY' and so on with the new ones, and save. Everyone, you included, is logged out.",
        code: "https://api.wordpress.org/secret-key/1.1/salt/",
        check: "You are logged out of wp-admin and can log back in with your new password.",
      },
      {
        title: "Turn on two-factor login and a fresh scan",
        detail:
          "Add two-factor login for every administrator (the \"Harden your WordPress login\" tutorial shows how), so a stolen password alone is no longer enough. Then run the Imunify scan again.",
        check: "The new scan comes back clean and every administrator uses two-factor login.",
      },
      {
        title: "Ask Google to lift the warning",
        detail:
          "If Google flagged the site, open Google Search Console for your domain, then Security & Manual Actions, then Security issues. It lists the problems Google detected, with example pages. Once those pages are clean, tick I have fixed these issues and click Request Review, describing what you removed and changed. Reviews usually take a few days.",
        where: ["Google Search Console", "Security & Manual Actions", "Security issues", "Request Review"],
        check: "Search Console shows the review as requested, or says no issues were detected.",
      },
    ],
    quiz: [
      {
        question: "You restored a clean backup from before the hack. Are you done?",
        options: ["Yes, the malware is gone", "No: the hole they used and the stolen passwords are still there, so you still change passwords, update and harden"],
        answer: 1,
        why: "A backup brings back the site as it was just before the attack, including the outdated plugin or weak password that let them in. Without closing the door, it happens again.",
      },
      {
        question: "You find wp-content/uploads/2024/05/image-cache.php. What is it most likely?",
        options: ["A normal thumbnail file", "A backdoor: the uploads folder should only hold media, not PHP", "Part of WordPress core"],
        answer: 1,
        why: "WordPress never puts PHP files into uploads. A PHP file there is a classic hiding place for code that lets an attacker back in.",
      },
      {
        question: "Why replace the security keys (salts) after changing passwords?",
        options: ["It speeds up the site", "It logs out everyone with an existing login cookie, including an attacker who is still signed in", "Google requires it"],
        answer: 1,
        why: "A password change stops new logins; it does not end sessions already open. New keys make every existing login cookie invalid.",
      },
    ],
    gotcha:
      "Cleaning the files but skipping the password and key changes, or the other way round. The most common story is a site that is \"cleaned\", then hacked again a week later through the same outdated plugin or the same reused password. Remove the malware and close the door, in the same afternoon.",
    products: ["/site-management", "/wordpress-hosting"],
    related: ["harden-wordpress-login", "restore-a-backup", "update-wordpress-safely"],
  },
  {
    slug: "block-an-ip-address",
    published: "2026-12-21",
    title: "Find and block a bad visitor with IP Blocker",
    summary:
      "Someone keeps hammering your login page or flooding your contact form. Find their IP address in your visitor log and block it from your website in cPanel.",
    category: "Security",
    minutes: 15,
    scenario:
      "Your contact form delivers forty junk messages an hour. Or your security plugin keeps emailing \"failed login attempt for user admin\" from the same address. Or your site slowed down and you suspect something is hitting it non-stop. You want to point at that one visitor and say: not you, not any more.",
    intro:
      "Every visitor reaches your site from an IP address, a number like a return address on an envelope. cPanel's Visitors page shows which addresses asked for which pages, so you can spot the one misbehaving. IP Blocker then tells the server to turn that address away from your website. It is a precise tool for a single persistent nuisance, not a wall against the whole internet, and this tutorial also shows when to reach for something else.",
    terms: ["ip-address", "access-log", "bot", "status-code", "htaccess", "cdn", "cpanel", "wp-admin"],
    done:
      "The address appears under Currently-Blocked IP Addresses in IP Blocker, the junk stops, and your own visit to the site still works.",
    before: [
      "Access to cPanel.",
      "Your own public IP address, so you never block yourself. Search \"what is my IP\" in any search engine and note the number.",
    ],
    steps: [
      {
        title: "Open your site's visitor log",
        detail:
          "In cPanel, open Visitors under Metrics, then click the magnifying glass next to your domain. It lists the most recent requests to your site: the IP address, the time, the page (URL), the status code and the browser or bot (User Agent).",
        where: ["cPanel", "Metrics", "Visitors", "your domain"],
        check: "You see a table of recent visits with an IP column.",
        tip: "Click the column header to sort, or use the search box above the table to filter by a page such as wp-login.php or xmlrpc.php. Repeated requests to those two from one address are the classic sign of a password-guessing bot.",
      },
      {
        title: "Find the address that stands out",
        detail:
          "Look for one IP address appearing over and over, especially requesting wp-login.php, xmlrpc.php, your contact form page, or addresses that do not exist (status 404). Copy that IP. Make sure it is not your own address, and not a well-known search engine bot: the User Agent column says Googlebot or bingbot for those, and blocking them hides your site from search.",
        check: "You have one IP address that is clearly misbehaving and is not yours or a search engine.",
      },
      {
        title: "Using Cloudflare? Block it there instead",
        detail:
          "If your domain runs through Cloudflare's proxy (the orange cloud), visitors reach Cloudflare first. Blocking at Cloudflare stops the request before it ever touches your hosting, which is better. In Cloudflare, open your domain, then Security, and add a rule that blocks that IP address. Skip the next step.",
        where: ["Cloudflare dashboard", "your domain", "Security"],
      },
      {
        title: "Block the address in IP Blocker",
        detail:
          "In cPanel, open IP Blocker under Security. In the Add an IP or Range box, paste the address and click Add. You can also enter a range: 192.0.2.10-192.0.2.40, or a whole block written as 192.0.2.0/24 (the 256 addresses from 192.0.2.0 to 192.0.2.255). Start with the single address; only widen it if the attack clearly comes from neighbours of that number.",
        where: ["cPanel", "Security", "IP Blocker", "Add an IP or Range", "Add"],
        code: "192.0.2.45",
        check: "The address appears under Currently-Blocked IP Addresses.",
      },
      {
        title: "Check you can still reach your own site",
        detail:
          "Open your site and wp-admin in a private window. If you cannot, you blocked a range that includes your own address: go back to IP Blocker and click Delete next to it.",
        check: "Your site and dashboard load normally for you.",
      },
      {
        title: "Know when blocking addresses is the wrong tool",
        detail:
          "IP Blocker adds deny rules to your site's .htaccess file, so it protects your website, not your email or cPanel login. Determined bots also rotate through thousands of addresses, so blocking them one by one turns into whack-a-mole. If new addresses keep appearing, protect the target instead: a login limiter and two-factor (see \"Harden your WordPress login\"), a CAPTCHA on your form, or Cloudflare in front of the site.",
      },
      {
        title: "Review the list every few months",
        detail:
          "IP addresses change owners. An address that attacked you in spring may belong to an ordinary home connection by autumn. Remove old blocks you no longer need, so you are not turning away real customers.",
        where: ["cPanel", "Security", "IP Blocker", "Delete"],
        check: "Only recent, still-relevant addresses are listed.",
      },
    ],
    quiz: [
      {
        question: "Which visitor should you NOT block, even though it visits hundreds of pages a day?",
        options: ["An address hitting wp-login.php every few seconds", "Googlebot", "An address requesting random pages that all return 404"],
        answer: 1,
        why: "Search engine crawlers visit lots of pages on purpose. Blocking them removes your site from search results.",
      },
      {
        question: "What does 192.0.2.0/24 block?",
        options: ["Just 192.0.2.0", "The 256 addresses from 192.0.2.0 to 192.0.2.255", "24 random addresses"],
        answer: 1,
        why: "/24 means the first three numbers are fixed and the last one can be anything from 0 to 255.",
      },
      {
        question: "Login attempts keep coming from a new address every few minutes. Best move?",
        options: ["Keep adding each one to IP Blocker", "Protect the login itself with a limiter and two-factor, or put Cloudflare in front", "Delete wp-login.php"],
        answer: 1,
        why: "When the addresses keep changing, blocking them one by one never catches up. Making the login itself hard to break works no matter where the attempts come from.",
      },
    ],
    gotcha:
      "Blocking a whole range to stop one pest and accidentally locking out yourself, your office or a big mobile network your customers use. Block the single address first, test from a private window, and widen only if you must.",
    products: ["/hosting", "/site-management"],
    related: ["harden-wordpress-login", "clean-a-hacked-wordpress-site", "read-your-resource-usage"],
  },
];
