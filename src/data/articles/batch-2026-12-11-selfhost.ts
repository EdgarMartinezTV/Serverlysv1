/**
 * One article published 2026-12-11 (Hosting).
 *
 *   · can-i-host-my-own-website
 *                         "can i host my own website", "can i host my own
 *                         website at home", "can i host my own website on my
 *                         own server", "can i host my own website for free",
 *                         "can i host my own website on github (for free)",
 *                         "can i host my own website domain", "host website on
 *                         my own computer", "how to host a website on my own
 *                         pc", "can i host my own website on my nas", "can you
 *                         host your own website at home", "can i host my
 *                         website myself". The question is the first H2 and is
 *                         answered (yes, with conditions) in its first two
 *                         sentences. Covers what self-hosting really takes
 *                         (always-on machine, web server software, public IP
 *                         and CGNAT, ISP port blocks and residential terms,
 *                         dynamic IP and DDNS, port forwarding, Let's Encrypt,
 *                         patching, backups, outages, upload speed, email from
 *                         a home IP), tunnels as the modern option, NAS, free
 *                         static hosts such as GitHub Pages with their limits,
 *                         a four-way comparison table, and who should and
 *                         should not self-host.
 *                         what-is-web-hosting, domain-vs-hosting,
 *                         shared-cloud-vps-or-dedicated, web-hosting-cost-2026,
 *                         how-much-hosting-do-you-need,
 *                         put-your-ai-built-website-online (static vs server
 *                         code), hosting-uptime-explained,
 *                         why-are-my-emails-going-to-spam,
 *                         connect-domain-to-website, ssl-certificate-explained
 *                         and website-backup-strategy are linked, not repeated.
 *
 * Serverlys facts and where they come from:
 *   - cPanel, free AutoSSL, LiteSpeed caching, free migration and daily backups
 *     are in src/data/pricing.ts INCLUDES ("FREE cPanel", "FREE Auto SSL
 *     Certificate", "FREE LiteSpeed Caching", "FREE Website Migration", "FREE
 *     Daily Backups").
 *   - /shared-hosting and /vps-hosting are "coming soon" and NOT orderable
 *     (their page.tsx metadata), so the post does not link them as products
 *     or imply they can be bought. It links /cloud-hosting, /wordpress-hosting
 *     and /business-email, which are on sale.
 * No price is quoted: the comparison table uses relative words ("low monthly
 * fee") only. GitHub Pages facts are from GitHub's own docs (static only,
 * custom domains, HTTPS, usage limits, not meant for commercial transaction
 * sites); no limit figures are quoted so they cannot go stale. ISP behaviour
 * (CGNAT, blocked ports 25/80, no-server clauses) is described as "many" or
 * "some", never as universal. No invented stats, no competitor claims.
 */
import type { Article } from "./types";

export const batch20261211Selfhost: readonly Article[] = [
  {
    slug: "can-i-host-my-own-website",
    title: "Can I host my own website? At home, on my own computer or server",
    seoTitle: "Can I host my own website at home? What it really takes",
    description:
      "Yes, you can host a website on your own PC, server or NAS. What it really takes (ports, IPs, SSL, security, uptime), free options like GitHub Pages, and when to pay a host.",
    category: "Hosting",
    published: "2026-12-11",
    body: [
      {
        type: "p",
        text: "You have a computer that is on most of the day, maybe an old laptop in a drawer, a Raspberry Pi or a NAS full of family photos, and a thought: why pay someone to host my website when I could just run it myself? Or you built a site, it works on `localhost`, and you are wondering how to make that same page show up for everyone else.",
      },
      {
        type: "p",
        text: "This guide gives you the honest answer: what it takes to host a website yourself, the free options that skip most of the work, and the point where paying a host is simply the cheaper choice.",
      },
      {
        type: "h2",
        id: "can-i-host-my-own-website",
        text: "Can I host my own website?",
      },
      {
        type: "p",
        text: "Yes. Any computer that runs web server software, stays switched on and can be reached from the internet can host a website, including your home PC, a Raspberry Pi, a NAS or a server you own. The catch is that you also take over everything a hosting company normally does for you: keeping it online, reachable, secure, backed up and fast enough.",
      },
      {
        type: "p",
        text: "A web host is, at heart, someone else's always-on computer in a data center (our guide on [what web hosting is](/blog/what-is-web-hosting) explains the rest). Self-hosting means your computer plays that role, and your home internet connection plays the role of the data center's.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "**For learning, a homelab or a tool only your family or team uses,** self-hosting is a great project: install a web server, then either forward ports 80 and 443 on your router or, easier and safer, use a tunnel such as Cloudflare Tunnel. **For a simple static site,** a free static host such as GitHub Pages does the hard parts for you. **For a business site that takes bookings, payments or email,** use hosting: your home connection, ISP terms, power cuts and email reputation all work against you.",
      },
      { type: "h2", id: "what-it-takes", text: "What it actually takes to host a website at home" },
      {
        type: "p",
        text: "Getting a page to load on your own computer takes minutes. Getting it to load reliably for strangers on the internet is where the work is. Here is everything that has to be true:",
      },
      {
        type: "table",
        head: ["You need", "Why", "What usually gets in the way"],
        rows: [
          ["A machine that is always on", "If it sleeps, restarts or loses power, the site is down", "Laptops sleep, PCs update and reboot overnight, home power cuts out"],
          ["Web server software", "It is the program that answers visitors' browsers", "Nothing hard: Apache, Nginx, Caddy and OpenLiteSpeed are free"],
          ["A public IP address", "Visitors need an address on the internet to reach", "Many ISPs share one public IP between many homes (CGNAT), so nothing can reach you directly"],
          ["Open ports 80 and 443", "Browsers connect on port 80 (HTTP) and 443 (HTTPS)", "Some residential ISPs block incoming connections on these ports"],
          ["Port forwarding on your router", "Your router has to pass those visitors to the right computer", "Every router's menu is different, and some ISP routers lock the setting"],
          ["A way around a changing IP", "Most home connections get a new public IP from time to time", "Your domain points to the old IP until you update it (dynamic DNS fixes this)"],
          ["A domain name", "So people type a name, not a number", "Has to be pointed at your home IP or a tunnel"],
          ["An SSL certificate", "Without HTTPS, browsers mark the site \"Not secure\"", "Free from Let's Encrypt, but you have to set up renewal"],
          ["Security updates and a firewall", "Anything on the internet gets scanned and attacked within hours", "You are now the security team for a machine on your home network"],
          ["Backups", "Disks fail; mistakes happen", "A backup on the same machine is not a backup"],
          ["Enough upload speed", "Every page a visitor loads travels on your upload, not your download", "Many home plans have far slower upload than download"],
        ],
      },
      {
        type: "p",
        text: "Two more points are easy to miss. First, your ISP's terms of service: many residential plans do not allow running servers, and some only allow it on a business plan. Read yours before you open your network to the world. Second, the site is only as reliable as your house: a power cut, a router reboot or an internet outage takes it down, and nobody is watching it at 3 a.m. Our guide to [hosting uptime](/blog/hosting-uptime-explained) explains why that matters for a business.",
      },
      { type: "h2", id: "how-to-host-on-your-own-computer", text: "How to host a website on your own PC, step by step" },
      {
        type: "p",
        text: "If you want to try it, this is the classic route. It works the same on Windows, macOS and Linux; only the installer differs. Take it one step at a time and test after each one.",
      },
      {
        type: "ol",
        items: [
          "**Install a web server.** For a first try, Caddy is the friendliest because it gets and renews an SSL certificate for you. Apache and Nginx are the long-standing classics. For PHP or WordPress you also need PHP and a database (MySQL or MariaDB); bundles such as XAMPP install all three at once, but they are built for local development, not for facing the internet.",
          "**Test it on the same machine.** Put an `index.html` in the web server's folder and open `http://localhost` in a browser. If you see your page, the server works.",
          "**Test it from another device at home.** Find the computer's local address (it looks like `192.168.1.50`) and open `http://192.168.1.50` on your phone, on the same Wi-Fi. If the page does not load, the computer's firewall is blocking it: allow the web server through.",
          "**Give the computer a fixed local address.** In your router, look for DHCP reservation (sometimes called a static lease) and reserve that address for this computer, so the next step keeps pointing at the right machine.",
          "**Check that you have a real public IP.** Compare the WAN or internet IP your router shows with the IP a \"what is my IP\" website shows. If they differ, or the router shows an address starting with `100.64` to `100.127`, you are behind CGNAT and port forwarding will not work. Ask your ISP for a public IP, or use a tunnel (next section).",
          "**Forward ports 80 and 443.** In the router's port forwarding section, send TCP ports 80 and 443 to the computer's local address. Then test from your phone on mobile data, not Wi-Fi, using your public IP.",
          "**Set up dynamic DNS.** Because your public IP can change, sign up for a dynamic DNS (DDNS) service and run its updater on the computer or the router. It keeps a hostname pointed at whatever your IP is today. Many routers have a DDNS option built in.",
          "**Point your domain at it.** In your domain's DNS, add an A record with your public IP, or a CNAME to your DDNS hostname for a subdomain such as `www`. Our [connect a domain to a website](/blog/connect-domain-to-website) guide and [add an A or CNAME record](/tutorials/add-a-or-cname-record) tutorial walk through it. Allow time for [DNS to update](/blog/dns-propagation-explained).",
          "**Turn on HTTPS.** Caddy does this by itself. With Apache or Nginx, use Certbot to get a free Let's Encrypt certificate and make sure its automatic renewal runs, because Let's Encrypt certificates only last a few months. Our [SSL certificate guide](/blog/ssl-certificate-explained) explains what the certificate does.",
          "**Lock it down and keep it up.** Turn on automatic security updates, open only ports 80 and 443 (never forward remote desktop, SSH or your NAS's admin page), keep the site's software updated, and copy backups somewhere other than that computer.",
        ],
      },
      {
        type: "callout",
        title: "Hosting on your own computer vs \"localhost\"",
        text: "A site on `localhost` is only visible to you, on that one computer. Tools like XAMPP, MAMP or Local are made for building a site privately before you put it online. Steps 3 to 10 above are what turn a local site into a public one.",
      },
      { type: "h2", id: "tunnels", text: "The easier way: host at home with a tunnel" },
      {
        type: "p",
        text: "Port forwarding, CGNAT and a changing IP are the parts that stop most people. A tunnel avoids all three. You run a small program on your computer that makes an outgoing connection to the tunnel provider, and the provider sends your visitors down that connection to your web server. Nothing on your router has to be opened.",
      },
      {
        type: "ul",
        items: [
          "**Cloudflare Tunnel** is the best-known option. You install Cloudflare's `cloudflared` program, link it to your Cloudflare account, and choose which local address (for example `http://localhost:80`) a hostname on your domain should reach. Cloudflare handles the HTTPS certificate for visitors. Your domain's DNS has to be managed in Cloudflare for this.",
          "**What a tunnel fixes:** CGNAT, blocked incoming ports, dynamic IPs and router settings, and your home IP is not published in your DNS records.",
          "**What it does not fix:** your computer still has to be on, your internet still has to be up, your upload speed is still the limit, and the website's own software still has to be kept updated. A tunnel is a better front door, not a different house.",
        ],
      },
      { type: "h2", id: "nas", text: "Can I host my own website on my NAS?" },
      {
        type: "p",
        text: "Yes. NAS makers such as Synology (with its Web Station package) and QNAP include web server apps, and many can run PHP and WordPress. It is a natural choice because a NAS is already on all the time. Everything above still applies: public IP or tunnel, ports, DDNS, SSL and updates.",
      },
      {
        type: "p",
        text: "The extra risk is what else lives on that box. A NAS usually holds your backups and personal files, and NAS devices are a favorite target for ransomware. If you do it, use a tunnel or forward only ports 80 and 443, never expose the NAS's own admin page to the internet, install every system update, and keep a copy of your important files somewhere the NAS cannot reach.",
      },
      { type: "h2", id: "for-free", text: "Can I host my own website for free?" },
      {
        type: "p",
        text: "Yes, in two ways, and each has a catch. Self-hosting at home has no hosting bill, but it is not free: the machine uses electricity all day, and you pay in time. The other way is a free static host, which is the easiest free option for most people.",
      },
      {
        type: "p",
        text: "A **static site** is one made only of files that are sent to the browser as they are: HTML, CSS, JavaScript and images. No code runs on the server when someone visits. Portfolios, résumés, documentation, landing pages and many sites built with AI tools or site generators are static. WordPress, online stores, logins and anything with PHP or a database are not. Our guide to [putting an AI-built website online](/blog/put-your-ai-built-website-online) explains how to tell which kind you have.",
      },
      { type: "h2", id: "github-pages", text: "Can I host my own website on GitHub for free?" },
      {
        type: "p",
        text: "Yes, with GitHub Pages. You put your site's files in a GitHub repository, turn on Pages in the repository's settings, and GitHub publishes them at an address like `yourname.github.io`. It is free for public repositories, it can serve your own domain name, and it provides HTTPS. Other static hosts work in a similar way.",
      },
      {
        type: "p",
        text: "Know its limits before you rely on it:",
      },
      {
        type: "ul",
        items: [
          "**Static files only.** No PHP, no WordPress, no database, no server-side contact form. A form needs an outside form service.",
          "**No email.** GitHub Pages hosts web pages, not mailboxes. Email for your domain has to come from somewhere else.",
          "**Usage limits.** GitHub's documentation sets limits on site size, monthly bandwidth and builds. They are generous for a personal site.",
          "**Not for running a business.** GitHub's terms say Pages is not meant to be free hosting for an online business, an ecommerce site, or a site mainly for commercial transactions or software as a service. A portfolio or project page is exactly what it is for.",
          "**Public code.** On a free account the repository is public, so anyone can read the site's files. Never put passwords or API keys in it.",
        ],
      },
      { type: "h2", id: "own-domain", text: "Can I use my own domain if I host my own website?" },
      {
        type: "p",
        text: "Yes. The domain and the hosting are two separate things (see [domain vs hosting](/blog/domain-vs-hosting)): you register the domain anywhere, then point its DNS at wherever the site lives, whether that is your home IP, a DDNS hostname, a tunnel or a static host. Your domain stays yours if you later move the site to a paid host; you just change the records.",
      },
      { type: "h2", id: "email", text: "Can I run email from my own server too?" },
      {
        type: "p",
        text: "Technically yes, practically no. Many residential ISPs block outgoing connections on port 25, which mail servers use to talk to each other, and home IP ranges are widely listed as \"not a mail server\" by spam blocklists. Even a perfectly set up home mail server will see its messages rejected or sent to spam by Gmail and Outlook.",
      },
      {
        type: "p",
        text: "If you self-host the website, keep email with a proper email provider and point your domain's MX records there. Our guides on [setting up business email](/blog/setup-business-email) and [why emails go to spam](/blog/why-are-my-emails-going-to-spam) explain the records involved.",
      },
      { type: "h2", id: "comparison", text: "Home server vs free static host vs shared hosting vs VPS" },
      {
        type: "table",
        head: ["", "Home server", "Free static host (e.g. GitHub Pages)", "Shared or cloud hosting", "VPS"],
        rows: [
          ["Cost", "No bill, but electricity, hardware and your time", "Free", "A low monthly fee", "More than shared; grows with size"],
          ["Setup effort", "High: router, DNS, SSL, server", "Low: upload files", "Low: control panel and one-click installs", "High: you set up the server yourself unless it is managed"],
          ["Ongoing work", "All of it is yours", "Almost none", "Host runs the server; you update your site", "You patch the server unless it is [managed](/managed-hosting)"],
          ["Uptime", "As good as your home power and internet", "Good, run by the provider", "Good, run in a data center", "Good, run in a data center"],
          ["Security", "You, on your home network", "Provider; little to attack", "Host secures the server", "You secure the server unless it is managed"],
          ["PHP, WordPress, databases", "Yes", "No", "Yes", "Yes"],
          ["Email for your domain", "Not realistic from a home IP", "No", "Often included or available", "Possible, but a lot of work to do well"],
          ["Good for", "Learning, homelab, private tools", "Portfolios, docs, simple static sites", "Small business sites, blogs, WordPress", "Custom apps and sites that outgrew shared"],
        ],
      },
      {
        type: "p",
        text: "For a deeper look at the paid tiers, read [shared, cloud, VPS or dedicated](/blog/shared-cloud-vps-or-dedicated), and for real costs, our [web hosting cost guide](/blog/web-hosting-cost-2026). If you are not sure how big a plan you need, [how much hosting do you need](/blog/how-much-hosting-do-you-need) helps you size it.",
      },
      { type: "h2", id: "who-should", text: "Should I host my own website?" },
      { type: "h3", text: "Self-hosting is a good fit if" },
      {
        type: "ul",
        items: [
          "**You want to learn.** Setting up a web server, DNS and HTTPS by hand teaches you how the web works better than any course.",
          "**It is a homelab or hobby project,** where a few hours offline is no big deal.",
          "**It is an internal tool** for your household or team, such as a wiki or a dashboard, ideally reached over a tunnel or a VPN rather than the open internet.",
          "**You already run servers** and have the time to patch and watch one more.",
        ],
      },
      { type: "h3", text: "Use hosting instead if" },
      {
        type: "ul",
        items: [
          "**It is your business's website,** especially one that takes bookings, orders or payments. Every outage is a lost customer, and you do not want customer data on the same network as your kids' laptops.",
          "**You need email on your domain** that actually arrives.",
          "**Your ISP's terms do not allow servers,** or you are behind CGNAT and do not want a tunnel.",
          "**You would rather spend the time on the business** than on updates, certificates and backups.",
        ],
      },
      { type: "h2", id: "serverlys", text: "What a host takes off your hands" },
      {
        type: "p",
        text: "Everything in the table at the top of this guide is what a hosting plan includes in its price: an always-on server in a data center, a fixed address, open ports, server security updates and someone watching it. Serverlys [cloud hosting](/cloud-hosting) and [WordPress hosting](/wordpress-hosting) plans come with cPanel, a [free SSL certificate](/free-ssl) that renews itself, LiteSpeed caching, [daily backups](/daily-backups) and free migration, so if you start at home and outgrow it, we can move the site for you. Email for your domain is available as [business email](/business-email). And if you only want to learn, self-hosting is a great way to do it: the knowledge carries straight over to any server you run later.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is it legal to host a website from home?" },
      {
        type: "p",
        text: "Running a website from home is generally legal, but your ISP's terms of service may not allow it on a residential plan. Breaking those terms can get your service suspended, so check them, or ask your ISP about a business plan.",
      },
      { type: "h3", text: "Is it safe to host a website on my home network?" },
      {
        type: "p",
        text: "It can be made reasonably safe, but it is never risk-free. Use a tunnel or open only ports 80 and 443, keep the machine and site software updated, and ideally put the server on a separate network (a guest network or VLAN) from your personal devices.",
      },
      { type: "h3", text: "Can I host a WordPress site on my own computer?" },
      {
        type: "p",
        text: "Yes, if you install a web server, PHP and a MySQL or MariaDB database, which bundles like XAMPP or apps like Local do for you. To make it public, follow the same port forwarding or tunnel steps, and keep WordPress and its plugins updated, because WordPress sites are scanned constantly.",
      },
      { type: "h3", text: "What happens to my website when my computer is off?" },
      {
        type: "p",
        text: "It goes offline. Visitors get a browser error such as \"This site can't be reached\" until the computer and the web server are running again. That is why a self-hosted site needs a machine that never sleeps, and why a business site belongs on a server in a data center.",
      },
      { type: "h3", text: "How much upload speed do I need to host a website at home?" },
      {
        type: "p",
        text: "For a small personal site with a few visitors, a typical home upload speed is enough. The more visitors, images and video you have, the more it matters, because every page leaves your home on your upload. If your site will get real traffic, keep large images and video on a static host or CDN, or use hosting.",
      },
      { type: "h3", text: "Can I move my self-hosted site to a host later?" },
      {
        type: "p",
        text: "Yes. Copy the files (and the database, for WordPress), upload them to the new host, then change your domain's DNS to point there. Our guide to [moving a website without downtime](/blog/move-a-website-without-downtime) covers the order to do it in, and [website backup strategy](/blog/website-backup-strategy) covers keeping copies along the way.",
      },
    ],
  },
];
