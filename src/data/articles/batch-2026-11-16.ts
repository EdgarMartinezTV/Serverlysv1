/**
 * One article published 2026-11-16, rewritten 2026-12-13 as the Hosting
 * cluster pillar.
 *
 *   · what-is-web-hosting
 *                         "what is web hosting", "how does web hosting work",
 *                         "web hosting explained", "do I need web hosting",
 *                         "types of web hosting", "what does web hosting
 *                         include". Pillar for the Hosting cluster: links
 *                         shared-hosting-vs-vps, web-hosting-cost-2026,
 *                         domain-vs-hosting, shared-cloud-vps-or-dedicated and
 *                         how-to-choose-a-domain-name rather than repeating
 *                         them. Deliberately does not repeat domain-vs-hosting
 *                         (which owns the address-vs-server comparison).
 *
 * Same editorial rules as original.ts: no invented statistics, customer
 * counts, case studies or quotes. Every Serverlys figure comes from
 * data/pricing.ts (RATES, TERM_PRICES, SITES, VISITS, MEMORY, INCLUDES) and
 * matches /blog/plans/hosting-plans.webp (captured 2026-12-13, sale off). No
 * seasonal-sale price is quoted. /shared-hosting and /vps-hosting are "coming
 * soon" (their page metadata), so neither is presented as orderable.
 * ConvoAI Essentials is "included", never "free".
 */
import type { Article } from "./types";

export const batch20261116: readonly Article[] = [
  {
    slug: "what-is-web-hosting",
    title: "What is web hosting and how does it work?",
    description:
      "Web hosting is rented server space that keeps your website online. How a visit reaches a server, the hosting types, what a plan includes and how to choose.",
    category: "Hosting",
    published: "2026-11-16",
    updated: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Every website you have ever visited lives on a computer somewhere. When you type an address into your browser, that computer sends back the pages, images and code that make up the site. **Web hosting** is the service of renting space and power on one of those computers, called a server, so your website is available to anyone, at any hour, without you running the machine yourself.",
      },
      {
        type: "p",
        text: "This guide follows a single visit from the browser to the server and back, explains what a hosting plan actually gives you, compares the main types of hosting, and ends with a practical way to choose a plan without paying for things you do not need.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Web hosting is a server that stores your website's files and sends them to visitors, rented from a company that keeps it powered, connected, secured and backed up. Your domain name is the address; DNS turns that address into the server's IP number; the server then answers the browser with your pages. Most small business sites start on shared or cloud hosting and only need a VPS or dedicated server once traffic or software requirements demand it. Compare plans on resources, renewal price and what is included, not on plan names.",
      },
      { type: "h2", id: "what-is-web-hosting", text: "What is web hosting?" },
      {
        type: "p",
        text: "Web hosting is a server, a computer built to stay switched on and connected to the internet around the clock, that stores your website's files and database and sends them to anyone who asks. A hosting company owns racks of these servers in data centres, keeps them running and patched, and rents you a portion. You pay monthly or for a longer term; they handle the hardware, power, cooling and network connection.",
      },
      {
        type: "p",
        text: "A hosting account holds three kinds of thing: **files** (HTML, CSS, JavaScript, images, PDFs), often a **database** (where WordPress, for example, keeps your posts, pages and settings), and the **software** that answers requests, such as a web server like LiteSpeed, Apache or Nginx and a language runtime like PHP. Hosting is the environment those three live in.",
      },
      {
        type: "callout",
        title: "Hosting is not the same as a domain",
        text: "The domain (yourbusiness.com) is the address; hosting is where the site actually lives. You need both, and you can buy them from the same company or from different ones. Our guide to [domain vs hosting](/blog/domain-vs-hosting) explains how they fit together, and [how to choose a domain name](/blog/how-to-choose-a-domain-name) covers picking the address itself.",
      },
      { type: "h2", id: "how-it-works", text: "How web hosting works: from a click to a page" },
      {
        type: "p",
        text: "It helps to follow one visit from start to finish. The whole exchange below usually takes well under a second, and the [MDN guide to how the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) describes the same steps in more depth.",
      },
      { type: "h3", text: "1. The visitor asks for your domain" },
      {
        type: "p",
        text: "Someone types yourbusiness.com, clicks a search result or taps a link. The browser now needs to know which server on the internet holds that site. Names are for people; computers find each other by **IP address**, a number such as `203.0.113.10`.",
      },
      { type: "h3", text: "2. DNS turns the name into an IP address" },
      {
        type: "p",
        text: "The browser asks a DNS resolver, usually run by the visitor's internet provider or a public service, to look up the domain. The resolver follows the chain from the root servers to the servers responsible for `.com`, and from there to the **nameservers** your domain is set to use. Those nameservers hold your DNS records, and the A record (or AAAA for IPv6) gives the address of your hosting server. Cloudflare's explainer on [what DNS is](https://www.cloudflare.com/learning/dns/what-is-dns/) walks through the lookup step by step. You can see the answer yourself from a terminal:",
      },
      {
        type: "code",
        lang: "bash",
        code: "$ dig +short yourbusiness.com A\n203.0.113.10        # illustrative: the IP address of your hosting server",
      },
      {
        type: "p",
        text: "The answer is cached for a period set by the record's TTL (time to live), which is why a change of host can take a while to reach everyone. Our guides to [DNS records](/blog/dns-records-explained), [nameservers](/blog/nameservers-explained) and [DNS propagation](/blog/dns-propagation-explained) go further.",
      },
      { type: "h3", text: "3. The browser connects securely to the server" },
      {
        type: "p",
        text: "With the IP address in hand, the browser opens a connection to the server and, for any modern site, sets up an encrypted HTTPS session. The server proves who it is with an **SSL/TLS certificate** for your domain. Most hosts issue these automatically through a free certificate authority such as [Let's Encrypt](https://letsencrypt.org/how-it-works/); without one, browsers show a \"Not secure\" warning. See [SSL certificates explained](/blog/ssl-certificate-explained).",
      },
      { type: "h3", text: "4. The server builds or fetches the page" },
      {
        type: "p",
        text: "The browser sends an HTTP request, for example `GET /services`. The web server decides how to answer. A plain HTML file is sent as it is. A WordPress page is assembled on the spot: PHP runs, queries the database and produces HTML, unless a **cache** already holds a ready-made copy, in which case the server can skip that work and reply much faster. This step is where the server's CPU, memory and storage speed matter most.",
      },
      { type: "h3", text: "5. The response travels back and the page appears" },
      {
        type: "p",
        text: "The server replies with a status code (200 means OK, 404 means not found, 500 means something broke on the server) and the page itself. The browser reads the HTML, requests the images, stylesheets and scripts it references, often from the same server or a content delivery network (CDN), and draws the page. The [MDN overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) explains requests and responses in detail.",
      },
      {
        type: "p",
        text: "Hosting is everything on the server side of that exchange: the machine, the storage your files sit on, the software that answers requests, the certificate, and the network connection. When people call a host \"fast\" or \"reliable\", they mean how quickly and how consistently it handles steps four and five, every hour of every day. [Hosting uptime explained](/blog/hosting-uptime-explained) covers what reliability figures really mean.",
      },
      { type: "h2", id: "what-you-pay-for", text: "What a hosting plan includes" },
      {
        type: "p",
        text: "Plan pages are full of technical terms. These are the ones that decide how your site behaves, and what each means in practice:",
      },
      {
        type: "table",
        head: ["Term", "What it is", "Why it matters"],
        rows: [
          ["Storage", "Disk space for your files, images, email and database", "NVMe drives read data much faster than older SATA SSDs or hard drives; see [NVMe vs SSD hosting](/blog/nvme-vs-ssd-hosting)"],
          ["Bandwidth (transfer)", "The data sent to visitors each month", "Hard caps or fair-use rules can slow or suspend a busy site"],
          ["RAM and CPU", "The server's working memory and processing power allotted to you", "Decide how many visitors the site can serve at the same moment"],
          ["Inodes / file limits", "A cap on the number of files in the account", "Easy to hit with large media libraries or old backups; see [inodes explained](/blog/inodes-explained)"],
          ["Websites allowed", "How many separate sites one plan can host", "Matters if you run more than one business or project"],
          ["SSL certificate", "Encrypts the connection and shows the padlock", "Should be free and renew automatically"],
          ["Backups", "Saved copies of the site you can restore", "The difference between a bad day and losing everything; see [website backup strategy](/blog/website-backup-strategy)"],
          ["Control panel", "The dashboard for files, databases, domains and settings", "cPanel is the most widely used; see our [cPanel beginner's guide](/blog/cpanel-beginners-guide)"],
          ["Caching", "Stored copies of pages that skip rebuilding them for every visitor", "The cheapest speed-up there is, especially for WordPress"],
          ["Support", "Who you can ask when something breaks", "Check how to reach them and what they will actually fix"],
        ],
      },
      {
        type: "p",
        text: "Many plans also include a one-click installer for WordPress and other software, free migration from your old host, and a staging copy for testing changes. Email is sometimes bundled and sometimes sold separately; a dedicated [business email](/business-email) service keeps mail working even when the website is down for maintenance.",
      },
      { type: "h2", id: "types-of-hosting", text: "The main types of web hosting" },
      {
        type: "p",
        text: "All hosting is a server you rent. The types differ in how much of that server is reserved for you, how isolated you are from other customers, and how much of the upkeep is your job.",
      },
      {
        type: "table",
        head: ["Type", "What you get", "Who maintains the server", "Best for"],
        rows: [
          ["Shared", "An account on a server shared with many other sites", "The host", "Brochure sites, blogs, portfolios"],
          ["Cloud", "Resources drawn from a cluster rather than one machine", "The host (on managed cloud plans)", "Most small business sites and growing WordPress sites"],
          ["WordPress / WooCommerce", "Shared or cloud hosting tuned and preinstalled for WordPress", "The host", "WordPress sites and online stores"],
          ["VPS", "A guaranteed virtual machine with root access", "You, unless it is managed", "Custom apps, developers, sites that outgrew shared"],
          ["Dedicated", "A whole physical server", "You, unless it is managed", "Very heavy traffic, strict compliance"],
        ],
      },
      { type: "h3", text: "Shared hosting" },
      {
        type: "p",
        text: "Your site shares one server with other customers' sites. It is the least expensive option and the right starting point for most small business sites, blogs and portfolios. The trade-off is that resources are pooled, so the host's per-account limits and how well it isolates each account decide whether a busy neighbour can slow you down.",
      },
      { type: "h3", text: "Cloud hosting" },
      {
        type: "p",
        text: "Your site runs on resources drawn from a group of servers rather than one machine, which usually means more consistent performance and less exposure to a single hardware failure. For many sites it costs about the same as shared hosting. Our comparison of [cloud vs shared hosting](/blog/cloud-vs-shared-hosting) goes into the differences.",
      },
      { type: "h3", text: "WordPress and WooCommerce hosting" },
      {
        type: "p",
        text: "Hosting set up specifically for WordPress: installed for you, cached for WordPress and kept updated. Usually the same underlying resources as a regular plan with the setup and upkeep handled. See [WordPress hosting vs web hosting](/blog/wordpress-hosting-vs-web-hosting).",
      },
      { type: "h3", text: "VPS hosting" },
      {
        type: "p",
        text: "A virtual private server is a guaranteed slice of a physical machine that behaves like your own computer, with root access to install anything. It suits developers, custom applications and sites that have outgrown shared plans, but you, or a managed provider, are responsible for the operating system and software. Our head-to-head guide to [shared hosting vs VPS](/blog/shared-hosting-vs-vps) explains when that trade is worth it.",
      },
      { type: "h3", text: "Dedicated servers" },
      {
        type: "p",
        text: "An [entire physical server](/dedicated-servers) for one customer. Maximum power and isolation at the highest price, and usually only needed for very busy sites, heavy databases or compliance rules that forbid shared hardware.",
      },
      {
        type: "p",
        text: "For a side-by-side view of all four infrastructure types, read [shared, cloud, VPS or dedicated](/blog/shared-cloud-vps-or-dedicated). On any of them, **managed** hosting means the provider also looks after updates, security and performance; our [managed hosting guide](/blog/managed-hosting-guide) explains what that should include, and [our managed plans](/managed-hosting) list every job we take on.",
      },
      { type: "h2", id: "do-you-need-it", text: "Do you need web hosting?" },
      {
        type: "p",
        text: "If you want a website at your own domain, yes. The only question is whether you buy hosting directly or get it bundled inside another product:",
      },
      {
        type: "ul",
        items: [
          "**Website builders** such as Wix and Squarespace include hosting in their subscription. Simple to start, but the site can only live on their platform. Our [WordPress vs Webflow and Squarespace](/blog/wordpress-vs-webflow-squarespace) comparison covers the trade-offs.",
          "**Online store platforms** such as Shopify bundle hosting the same way. See [WooCommerce vs Shopify](/blog/woocommerce-vs-shopify).",
          "**Your own hosting plan** gives you full control: any software, your own files and database, and the freedom to move hosts whenever you like.",
          "**Sites built with AI tools** still need somewhere to live once they leave the tool. See [how to put your AI-built website online](/blog/put-your-ai-built-website-online).",
        ],
      },
      {
        type: "p",
        text: "You can technically run a website from a computer at home, but it has to stay on all the time, be reachable from the internet and be secured against it. Our guide to [hosting your own website](/blog/can-i-host-my-own-website) covers what that takes; for a business, a few dollars a month for hosting is almost always cheaper.",
      },
      { type: "h2", id: "how-to-choose", text: "How to choose a web hosting plan" },
      {
        type: "ol",
        items: [
          "**Start from your site, not the plan names.** How many websites, roughly how many visitors a month, and is it WordPress, a store, or custom code? [How much hosting do you need](/blog/how-much-hosting-do-you-need) helps with the numbers.",
          "**Pick the type.** Shared or cloud for standard sites; a VPS only if you need root access or software the host will not install.",
          "**Compare resources,** RAM, storage type and site limit, rather than labels such as \"Pro\" or \"Ultimate\".",
          "**Check the renewal price and the term,** not only the first-term price. See [how much web hosting costs](/blog/web-hosting-cost-2026) and [how to read hosting renewal pricing](/blog/how-to-read-hosting-renewal-pricing).",
          "**Confirm the essentials are included:** free SSL, daily backups you can restore yourself, and free migration if you are moving.",
          "**Look at support** and how you reach it before you need it.",
          "**Check the refund window,** so you can leave if the host is not a good fit.",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes when buying hosting" },
      {
        type: "ul",
        items: [
          "**Buying on the advertised price alone.** A low monthly figure often depends on paying years upfront and renews higher; work out the cost over three years.",
          "**Overbuying.** A brochure site does not need a VPS. Start on the smallest plan that fits and upgrade when real traffic says so.",
          "**Assuming backups exist.** Confirm how often they run, how long they are kept and whether you can restore one yourself.",
          "**Registering the domain inside someone else's account.** Keep the domain in your own name and login; see [keep control of your domain](/blog/keep-control-of-your-domain).",
          "**Ignoring \"unlimited\" small print.** Unlimited storage still sits under file, CPU and memory limits; our list of [hosting red flags](/blog/hosting-red-flags) covers the common ones.",
        ],
      },
      { type: "h2", id: "serverlys", text: "Web hosting at Serverlys" },
      {
        type: "p",
        text: "Serverlys sells [cloud hosting](/hosting) today, in four sizes. Every plan includes unlimited NVMe storage, unmetered bandwidth, cPanel, a free auto-renewing SSL certificate, LiteSpeed caching, daily backups, free website migration and a ConvoAI Essentials [AI website chat](/ai-agents) trained on your own pages. The plans differ in how many sites they host and how much memory they have:",
      },
      {
        type: "image",
        src: "/blog/plans/hosting-plans.webp",
        alt: "Serverlys cloud hosting plan cards: Starter Cloud $4.95/mo, Plus Cloud $8.95/mo, Turbo Cloud $14.95/mo (most popular) and Business Cloud $20.95/mo on a 36-month plan, each with a free domain for one year and features such as unlimited NVMe storage, free SSL, daily backups and free migration.",
        w: 1408,
        h: 1749,
        caption: "Serverlys cloud hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD for a 36-month plan paid upfront; check the page for current pricing.",
        href: "/hosting",
      },
      {
        type: "table",
        head: ["Plan", "Websites", "Monthly visits", "RAM", "36-month plan", "Billed monthly"],
        rows: [
          ["Starter Cloud", "1", "~10,000", "2 GB", "$4.95/mo ($178.20 upfront)", "$7.95/mo + $2.95 setup"],
          ["Plus Cloud", "7", "~25,000", "4 GB", "$8.95/mo ($322.20 upfront)", "$11.95/mo"],
          ["Turbo Cloud", "Unlimited", "~50,000", "6 GB", "$14.95/mo ($538.20 upfront)", "$17.95/mo"],
          ["Business Cloud", "Unlimited", "~100,000", "8 GB", "$20.95/mo ($754.20 upfront)", "$23.95/mo"],
        ],
      },
      {
        type: "p",
        text: "Each term renews at the same price you paid for it, 12, 24 and 36-month terms include a free .com, .net, .org or .info domain for the first year, and every plan has a 30-day money-back guarantee set out in the [refund policy](/refund-policy). If you already have a site elsewhere, we will [move it for you](/migrations), and you can [register a domain](/domain-name) in the same account. Shared and VPS plans are on the way but not orderable yet.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is web hosting the same as a domain?" },
      {
        type: "p",
        text: "No. The domain is the name people type; hosting is the server that name points to. You can buy them from the same company or from different ones and connect them with DNS records or nameservers.",
      },
      { type: "h3", text: "How does web hosting work in simple terms?" },
      {
        type: "p",
        text: "Your website's files sit on a server that is always online. When someone visits your domain, DNS tells their browser the server's IP address, the browser asks that server for the page, and the server sends it back over an encrypted connection.",
      },
      { type: "h3", text: "Can I get web hosting for free?" },
      {
        type: "p",
        text: "Free hosting exists, but it usually comes with ads, no custom domain, tight limits and little support. It is fine for experiments; for a business, a low-cost paid plan is more reliable and looks more professional.",
      },
      { type: "h3", text: "What type of web hosting is best for a small business?" },
      {
        type: "p",
        text: "For most small business websites, shared or cloud hosting with free SSL, daily backups and enough memory for your traffic is the right fit. A VPS only makes sense when you need root access, custom software or guaranteed resources.",
      },
      { type: "h3", text: "Can I change hosting companies later?" },
      {
        type: "p",
        text: "Yes. Your files and database are copied to the new host and the domain is pointed at the new server. Done carefully, visitors never notice; see [how to migrate a website to a new host](/blog/migrate-website-new-host).",
      },
      { type: "h3", text: "Does hosting affect SEO?" },
      {
        type: "p",
        text: "Indirectly, yes. A slow or frequently unavailable server makes pages load slowly or not at all, which hurts visitors and can hurt rankings. Our guide to [website speed and SEO](/blog/website-speed-seo) explains the connection.",
      },
      { type: "h2", id: "next-steps", text: "Next steps" },
      {
        type: "p",
        text: "If you know roughly what your site needs, compare the [Serverlys cloud hosting plans](/hosting) and pick the smallest one that fits; you can upgrade later without moving. Still deciding between infrastructure types? Read [shared hosting vs VPS](/blog/shared-hosting-vs-vps) next, then check the full cost picture in [how much web hosting costs](/blog/web-hosting-cost-2026).",
      },
    ],
  },
];
