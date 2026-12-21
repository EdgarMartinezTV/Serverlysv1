/**
 * Plain-English definitions for the words tutorials cannot avoid.
 *
 * Written for someone who has never run a website: one or two short
 * sentences, an everyday comparison where it helps, and no definition that
 * leans on another unexplained term. A tutorial lists the keys it uses in
 * `terms`, and the page shows those definitions before step one, so nobody
 * has to leave the page to understand a step.
 *
 * Keep each definition true for Serverlys as well as in general: where a
 * thing has a Serverlys-specific location (the client area, cPanel), say so.
 */
export const GLOSSARY = {
  website: {
    term: "Website",
    def: "A set of pages and files stored on a computer that is always connected to the internet, so anyone can open them in a web browser.",
  },
  domain: {
    term: "Domain name",
    def: "Your address on the internet, like yourbusiness.com. You rent it by the year. On its own it is just a name: it has to be pointed at your hosting before it shows your website.",
  },
  hosting: {
    term: "Hosting",
    def: "The rented space on an always-on computer (a server) where your website's files, database and email live. If the domain is your address, hosting is the building.",
  },
  server: {
    term: "Server",
    def: "A computer in a data centre that stays on day and night and sends your website to anyone who asks for it.",
  },
  "client-area": {
    term: "Client area",
    def: "Your Serverlys account, where you sign in at serverlys.com/login. It is where you see your plans, domains and invoices, and where the button to open cPanel lives.",
  },
  cpanel: {
    term: "cPanel",
    def: "The control panel for your hosting. It is a page of icons (Email Accounts, File Manager, Zone Editor and so on) where you manage everything on your plan. You open it from the client area with the Open cPanel button.",
  },
  registrar: {
    term: "Registrar",
    def: "The company you rent your domain name from, such as Serverlys, GoDaddy or Namecheap. You log in there to renew the domain or change its nameservers.",
  },
  dns: {
    term: "DNS",
    def: "The internet's address book. When someone types your domain, DNS tells their browser which server to go to for the website and which server handles your email.",
  },
  "dns-record": {
    term: "DNS record",
    def: "One line in that address book. Each record has a name (which part of your domain it is for), a type (what it is for) and a value (where to send people).",
  },
  zone: {
    term: "DNS zone / Zone Editor",
    def: "The full list of DNS records for one domain. In cPanel you change it under Domains → Zone Editor.",
  },
  nameservers: {
    term: "Nameservers",
    def: "Two addresses, like ns1.serverlys.com and ns2.serverlys.com, that tell the internet which company keeps your domain's address book. You set them at your registrar.",
  },
  "ip-address": {
    term: "IP address",
    def: "The number that identifies a server on the internet, written like 192.0.2.10. Domains exist so people do not have to remember these numbers.",
  },
  "a-record": {
    term: "A record",
    def: "A DNS record that says \"this domain's website is at this IP address\". It is what sends visitors to your hosting.",
  },
  cname: {
    term: "CNAME record",
    def: "A DNS record that says \"this name is another name for that one\". For example, it can make www.yourdomain.com go to the same place as yourdomain.com.",
  },
  mx: {
    term: "MX record",
    def: "A DNS record that says which server receives email for your domain. If it is wrong or missing, email to you stops arriving.",
  },
  txt: {
    term: "TXT record",
    def: "A DNS record that holds a line of text. Email security settings (SPF, DKIM, DMARC) and \"prove you own this domain\" checks are stored this way.",
  },
  ttl: {
    term: "TTL (time to live)",
    def: "How long, in seconds, other computers may remember a DNS record before checking it again. 3600 means one hour. A low number makes changes show up faster.",
  },
  propagation: {
    term: "Propagation",
    def: "The waiting time after a DNS change, while computers around the world forget the old answer and pick up the new one. Usually minutes to a few hours, occasionally up to two days.",
  },
  ssl: {
    term: "SSL certificate",
    def: "A small file on the server that lets browsers make a secure, encrypted connection to your site. It is what turns http:// into https:// and shows the padlock. Serverlys issues one for free.",
  },
  https: {
    term: "HTTPS",
    def: "The secure version of a web address (https:// instead of http://). Browsers mark sites without it as \"Not secure\".",
  },
  autossl: {
    term: "AutoSSL",
    def: "The cPanel feature that requests and renews your free SSL certificates automatically. It only works once your domain points at Serverlys.",
  },
  redirect: {
    term: "Redirect",
    def: "An instruction that sends a visitor who asks for one address to a different one automatically, for example from http:// to https://.",
  },
  subdomain: {
    term: "Subdomain",
    def: "A name in front of your domain, like shop.yourdomain.com or blog.yourdomain.com. It can show a different site or section without buying a new domain.",
  },
  "file-manager": {
    term: "File Manager",
    def: "The cPanel tool for seeing and editing the files of your website in your browser, a bit like the Finder on a Mac or File Explorer on Windows.",
  },
  "public-html": {
    term: "public_html",
    def: "The folder in File Manager that holds your main website. Whatever is in it is what visitors see.",
  },
  database: {
    term: "Database",
    def: "An organised store of your site's information: for WordPress, every post, page, setting and user account. The files are the building; the database is everything written inside it.",
  },
  phpmyadmin: {
    term: "phpMyAdmin",
    def: "A cPanel tool for looking inside a database. It shows the database as tables, a little like spreadsheets, that you can open and edit carefully.",
  },
  php: {
    term: "PHP",
    def: "The programming language WordPress is written in. Your hosting runs it to build each page. You usually only choose its version in cPanel.",
  },
  wordpress: {
    term: "WordPress",
    def: "Free software that lets you build and edit a website from a dashboard, without writing code. It runs a large share of the world's websites.",
  },
  "wp-admin": {
    term: "WordPress dashboard (wp-admin)",
    def: "The private back office of a WordPress site, at yourdomain.com/wp-admin. You log in there to write pages, install plugins and change settings.",
  },
  plugin: {
    term: "Plugin",
    def: "An add-on you install in WordPress to give it a new feature, like a contact form, a shop or extra security. Like an app on a phone.",
  },
  theme: {
    term: "Theme",
    def: "The design package of a WordPress site: layout, colours and fonts. Changing the theme changes the look without changing your content.",
  },
  "wp-config": {
    term: "wp-config.php",
    def: "A settings file in your WordPress folder. It holds, among other things, the name and password WordPress uses to reach its database. A small typo in it can take the site down, so copy it before editing.",
  },
  "wp-cli": {
    term: "WP-CLI",
    def: "A way to control WordPress by typing commands instead of clicking. Optional: every tutorial here also gives the clicking way.",
  },
  permalinks: {
    term: "Permalinks",
    def: "The pattern WordPress uses for page addresses, for example yourdomain.com/about-us. Saving the Permalinks settings page also repairs many \"page not found\" problems.",
  },
  cache: {
    term: "Cache",
    def: "A saved copy of something so it loads faster next time. Your browser, your site and the server can all keep one, which is why a change sometimes does not appear until the cache is cleared.",
  },
  cdn: {
    term: "CDN",
    def: "A network of servers around the world that keep copies of your site's images and files close to visitors, so pages load faster far from your server.",
  },
  staging: {
    term: "Staging site",
    def: "A private copy of your website for trying changes safely. If something breaks there, your real site is untouched.",
  },
  backup: {
    term: "Backup",
    def: "A saved copy of your website's files, database and email from a moment in time, so you can put things back the way they were.",
  },
  jetbackup: {
    term: "JetBackup",
    def: "The backup tool inside Serverlys cPanel. It keeps automatic daily copies of your account and lets you restore all of it or just one part.",
  },
  restore: {
    term: "Restore",
    def: "Putting a backup back in place, so the site, database or mailbox returns to how it was when the backup was taken.",
  },
  cron: {
    term: "Cron job",
    def: "A task the server runs automatically on a schedule, like an alarm clock for your website: \"every 15 minutes, run this\".",
  },
  ftp: {
    term: "FTP / SFTP",
    def: "A way to copy files between your computer and your hosting using an app such as FileZilla. SFTP is the encrypted version. File Manager in cPanel does the same job in the browser.",
  },
  spf: {
    term: "SPF",
    def: "A TXT record that lists which services are allowed to send email from your domain. Mail from anywhere else looks suspicious to the receiver.",
  },
  dkim: {
    term: "DKIM",
    def: "A digital signature added to every email you send, with a matching key published in your DNS. The receiver checks the two match, proving the email really came from you and was not changed.",
  },
  dmarc: {
    term: "DMARC",
    def: "A TXT record that tells other mail servers what to do with email that fails SPF and DKIM checks (deliver it, send it to spam, or reject it), and where to send reports.",
  },
  "email-forwarder": {
    term: "Email forwarder",
    def: "A rule that passes email sent to one address on to another, for example info@yourdomain.com to your personal inbox. It does not create a mailbox.",
  },
  mailbox: {
    term: "Mailbox (email account)",
    def: "A real inbox with its own password, like you@yourdomain.com, that stores email and that you can open in webmail or an email app.",
  },
  "google-workspace": {
    term: "Google Workspace / Microsoft 365",
    def: "Paid business email (and office apps) from Google or Microsoft. You can use them with your own domain, while your website stays on Serverlys.",
  },
  whois: {
    term: "WHOIS",
    def: "A public lookup that shows who a domain is registered with, when it expires, and its nameservers. Serverlys has a free WHOIS lookup tool.",
  },
  "auth-code": {
    term: "Auth code (EPP code)",
    def: "A password for moving a domain from one registrar to another. Your current registrar gives it to you. Keep it private.",
  },
  "transfer-lock": {
    term: "Transfer lock",
    def: "A setting at your registrar that stops anyone moving your domain away. It must be off to transfer, and should be on the rest of the time.",
  },
  "two-factor": {
    term: "Two-factor authentication (2FA)",
    def: "A second check when you log in, usually a six-digit code from an app on your phone, so a stolen password alone is not enough to get in.",
  },
  "private-window": {
    term: "Private / incognito window",
    def: "A browser window that ignores what you have saved and cached. Useful for seeing your site the way a first-time visitor does. Open one with Ctrl+Shift+N (Windows) or Cmd+Shift+N (Mac) in Chrome.",
  },
  webmail: {
    term: "Webmail",
    def: "A way to read and send your email in a web browser, with nothing to install. On Serverlys you open it from cPanel or at yourdomain.com/webmail, and sign in with the full email address and its password.",
  },
  "email-app": {
    term: "Email app",
    def: "A program for reading email, such as Outlook, Apple Mail, Thunderbird or the Mail app on your phone. You tell it your address, password and server details once, and it keeps your mailbox in sync.",
  },
  imap: {
    term: "IMAP",
    def: "The usual way an email app reads your mailbox. The email stays on the server, so your phone, laptop and webmail all show the same messages and folders.",
  },
  smtp: {
    term: "SMTP",
    def: "The way an email app sends email. Your app hands the message to your mail server over SMTP, and that server delivers it.",
  },
  autoresponder: {
    term: "Autoresponder",
    def: "An automatic reply sent to anyone who emails an address, for example \"I am away until Monday\". The original email is still delivered as normal.",
  },
  "zip-file": {
    term: "ZIP file",
    def: "One file that holds many files and folders packed together, ending in .zip. Uploading one ZIP and unpacking it on the server is much faster than uploading hundreds of files one by one.",
  },
  "db-user": {
    term: "Database user",
    def: "A username and password that is allowed into a database. A website stores these in its settings so it can read and save its content. On Serverlys both the database and the user names start with your account prefix, like username_.",
  },
  "wp-cron": {
    term: "WP-Cron",
    def: "WordPress's built-in to-do list for scheduled jobs: publishing scheduled posts, sending emails, running backups. It only runs when someone visits the site, so on a quiet site jobs run late.",
  },
  vps: {
    term: "VPS (virtual private server)",
    def: "Your own private slice of a powerful server, with its own operating system that only you control. Unlike regular hosting, nothing is set up for you: you install, update and secure everything yourself.",
  },
  ubuntu: {
    term: "Ubuntu",
    def: "A free, widely used version of Linux, the operating system most servers run. \"LTS\" versions (long-term support), such as 24.04, get security updates for years, which is what you want on a server.",
  },
  terminal: {
    term: "Terminal",
    def: "A window where you type commands instead of clicking. On a Mac it is the Terminal app; on Windows, PowerShell or Windows Terminal. Press Enter after each command.",
  },
  ssh: {
    term: "SSH",
    def: "A secure way to open a terminal on a server from your own computer. You type ssh, a username and the server's IP address, and every command you type after that runs on the server.",
  },
  "ssh-key": {
    term: "SSH key",
    def: "A pair of matching files that replaces typing a password when you log in over SSH. The private half stays on your computer and must never be shared; the public half is copied to the server.",
  },
  sudo: {
    term: "sudo",
    def: "A word you put in front of a command to run it with administrator rights on Linux. It asks for your password the first time, so only trusted users can change the system.",
  },
  firewall: {
    term: "Firewall",
    def: "A filter that decides which kinds of connections can reach a server. On Ubuntu the simple one is called UFW: you allow only what you need, such as SSH and web traffic, and everything else is blocked.",
  },
  port: {
    term: "Port",
    def: "A numbered door on a server that a particular kind of traffic uses. Websites use port 80 (http) and 443 (https), SSH uses port 22, and n8n listens on port 5678 inside its container.",
  },
  docker: {
    term: "Docker",
    def: "Software that runs applications in sealed packages called containers, so an app brings everything it needs with it and installs the same way on any server.",
  },
  container: {
    term: "Container",
    def: "One running app packaged by Docker, kept separate from the rest of the server. Deleting and recreating a container is normal; anything worth keeping has to live in a volume.",
  },
  "docker-volume": {
    term: "Docker volume",
    def: "A storage area Docker keeps outside the container, so data survives when the container is updated or recreated. For n8n it holds the database, settings and the key that unlocks your saved credentials.",
  },
  "docker-compose": {
    term: "Docker Compose",
    def: "A way to describe several containers and how they connect in one file, usually compose.yaml, then start or stop them all with a single command.",
  },
  "env-file": {
    term: ".env file",
    def: "A small text file of settings written as NAME=value, one per line. Docker Compose reads it and fills those values into compose.yaml, so your domain and email live in one place.",
  },
  "reverse-proxy": {
    term: "Reverse proxy",
    def: "A program that sits in front of an app, receives visitors on ports 80 and 443, handles the https certificate and passes the traffic to the app behind it. Traefik and Caddy are common ones.",
  },
  n8n: {
    term: "n8n",
    def: "An open-source tool for building automations by connecting apps in a visual workflow editor: when this happens in one app, do that in another. You can use n8n's own cloud or run it on your own server.",
  },
  webhook: {
    term: "Webhook",
    def: "A web address that waits for another app to send it data. When a form is submitted or a payment comes in, that app calls the address and your workflow starts.",
  },
  htaccess: {
    term: ".htaccess file",
    def: "A hidden settings file in your website's folder that tells the server how to handle visits, for example which addresses to redirect. Its name starts with a dot, so File Manager only shows it after you tick Show Hidden Files in Settings.",
  },
  "debug-log": {
    term: "Debug log",
    def: "A plain text file, wp-content/debug.log, where WordPress writes its error messages once you switch debug logging on. It tells you which file and which line broke, instead of a blank page.",
  },
  "status-code": {
    term: "HTTP status code",
    def: "A three-digit number the server sends with every page. 200 means OK, 301 means moved for good, 302 means moved for now, 404 means not found, and numbers starting with 5 mean the server hit an error.",
  },
  cookies: {
    term: "Cookies",
    def: "Small notes a website saves in your browser, for example to remember that you are logged in. Clearing them makes the site treat you like a new visitor.",
  },
  malware: {
    term: "Malware",
    def: "Harmful code someone sneaks onto a website, for example to send spam, redirect your visitors to scam pages or steal data. It is usually hidden inside files that look normal.",
  },
  imunify: {
    term: "Imunify",
    def: "The security scanner on Serverlys hosting. It checks your website files for malware and, depending on the version, can clean infected files for you. In cPanel it shows up under Security as Imunify360 or ImunifyAV.",
  },
  salts: {
    term: "Security keys (salts)",
    def: "Eight long random lines in wp-config.php that WordPress uses to lock login cookies. Replacing them logs everyone out at once, including anyone who stole a login.",
  },
  "php-limits": {
    term: "PHP limits",
    def: "Ceilings the server puts on each PHP task: memory_limit (how much memory it may use), upload_max_filesize and post_max_size (how big an upload may be) and max_execution_time (how many seconds it may run).",
  },
  "resource-limits": {
    term: "Resource limits",
    def: "Shared hosting gives each account its own fair share of the server: processing power (CPU), memory, and how many requests it can handle at the same moment (entry processes). A site that goes over is slowed down or shows a 508 error, instead of slowing everyone else down.",
  },
  "spam-score": {
    term: "Spam score",
    def: "A number the spam filter gives each incoming email by adding up warning signs. The higher the score, the more spam-like the message. Anything at or above your threshold (5 by default) is treated as spam.",
  },
  bounce: {
    term: "Bounce",
    def: "An automatic reply saying an email could not be delivered, with a short error code and a reason. Reading the reason usually tells you exactly what to fix.",
  },
  "access-log": {
    term: "Access log",
    def: "The server's diary of every request to your site: the visitor's IP address, the time, the page asked for, the result and which browser or bot asked.",
  },
  bot: {
    term: "Bot",
    def: "A program that visits websites automatically. Some are useful, like Google's crawler; others scan for weak passwords, copy content or hammer a site with requests.",
  },
} as const;

export type GlossaryKey = keyof typeof GLOSSARY;
