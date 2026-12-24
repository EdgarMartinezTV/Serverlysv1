/**
 * Two articles published 2026-12-13 (30-article program, batch 1).
 *
 *   · shared-hosting-vs-vps
 *                         "shared hosting vs vps", "vps vs shared hosting",
 *                         "difference between shared hosting and vps", "when
 *                         to upgrade from shared hosting to vps", "is vps
 *                         better than shared hosting". Head-to-head only; the
 *                         broader four-way comparison stays with
 *                         /blog/shared-cloud-vps-or-dedicated, which is linked.
 *                         Third-party prices were read on the hosts' own pages
 *                         on 2026-12-13 and are printed with that date and a
 *                         link; nothing is estimated. Serverlys VPS and shared
 *                         plans are "coming soon" (page metadata of
 *                         /vps-hosting and /shared-hosting): the VPS
 *                         screenshot is captioned as planned and not orderable,
 *                         and only the cloud plans are presented as for sale.
 *
 *   · how-to-choose-a-domain-name
 *                         "how to choose a domain name", "how to pick a domain
 *                         name for a business", "domain name tips", "choosing
 *                         a domain name". A step-by-step selection process.
 *                         Does not repeat the pre-purchase checklist in
 *                         how-to-check-if-a-domain-name-is-good, the naming
 *                         strategy in why-your-brand-name-matters or the tool
 *                         list in domain-name-generators; links all three.
 *                         Domain prices are from data/tld-catalog.ts and match
 *                         /blog/plans/domain-prices.webp. WHOIS privacy "free
 *                         on every domain" is from data/faqs.ts.
 *
 * Same editorial rules as original.ts: no invented statistics, customer
 * counts, case studies or quotes; no competitor disparaged; no seasonal-sale
 * price quoted.
 */
import type { Article } from "./types";

export const batch20261213B1: readonly Article[] = [
  {
    slug: "shared-hosting-vs-vps",
    title: "Shared hosting vs. VPS hosting: which is right for you?",
    seoTitle: "Shared Hosting vs VPS: Which Is Right for You?",
    description:
      "Shared hosting vs VPS compared: resources, isolation, management, skills and December 2026 prices, plus the signs that it is genuinely time to upgrade.",
    category: "Hosting",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Shared hosting and a VPS (virtual private server) both put your website on a server you rent. The difference is how much of that server is reserved for you, how well you are walled off from other customers, and who is responsible for keeping the software on it patched and running.",
      },
      {
        type: "p",
        text: "For most small business websites the honest answer is shared or managed cloud hosting, because a VPS hands you work you probably do not want. But there are clear situations where a VPS is the right call, and this guide lays them out side by side, with real December 2026 prices, so you can tell which situation you are in.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Shared hosting is cheaper and fully managed by the host, but you share CPU and memory with other accounts and cannot install system software. A VPS gives you a guaranteed slice of a server with root access, at the cost of maintaining the operating system yourself or paying for a managed VPS. Stay on shared or managed cloud hosting while your site is a standard CMS with modest traffic. Move to a VPS when you need custom software, background processes or guaranteed resources, and someone is ready to look after the server.",
      },
      { type: "h2", id: "the-difference", text: "What is the difference between shared hosting and a VPS?" },
      {
        type: "p",
        text: "On **shared hosting**, many customer accounts live on one server and draw from the same pool of CPU, memory and disk. The host installs and maintains everything: the operating system, the web server, PHP, the database server and the control panel. You get an account with limits, usually managed through cPanel, and you can upload files, create databases and install WordPress, but you cannot change the server itself.",
      },
      {
        type: "p",
        text: "A **VPS** uses virtualization software to split one physical machine into several virtual machines. Each gets its own operating system and a fixed allocation of virtual CPU cores, RAM and storage that other customers cannot borrow. You get **root access**, meaning full administrator control: you can install any software, change any setting and run any process. You are also the one who has to keep it secure, unless you pay for a managed VPS.",
      },
      {
        type: "p",
        text: "A useful way to picture it: shared hosting is a furnished room in a well-run building, where the landlord fixes the plumbing. A VPS is your own flat with the keys to the boiler cupboard. More freedom, and more ways to break something.",
      },
      { type: "h2", id: "comparison", text: "Shared hosting vs VPS, side by side" },
      {
        type: "table",
        head: ["Factor", "Shared hosting", "VPS hosting"],
        rows: [
          ["Resources", "Pooled with other accounts, capped per account", "Fixed vCPU, RAM and storage reserved for you"],
          ["Isolation", "Account-level separation on a shared operating system", "Separate virtual machine with its own operating system"],
          ["Root access", "No", "Yes"],
          ["Who maintains the server", "The host", "You on an unmanaged VPS; the provider on a managed one"],
          ["Control panel", "Usually included (often cPanel)", "Optional; a cPanel licence is extra on most unmanaged servers"],
          ["Skills needed", "Upload files, use a dashboard, install WordPress", "Linux command line, SSH, firewall, updates, web server and database setup"],
          ["Custom software", "Only what the host offers", "Anything that runs on the operating system"],
          ["Scaling", "Move up a plan; limits stay shared", "Resize the VM; more RAM and cores on demand"],
          ["Entry price, December 2026", "About $2 to $4.25/mo on long intro terms, renewing around $11 to $18/mo", "About $4 to $6.50/mo for a small unmanaged server"],
          ["Best for", "Brochure sites, blogs, portfolios, small WordPress sites", "Custom apps, developer projects, busy stores, sites that outgrew shared"],
        ],
      },
      { type: "h2", id: "resources-and-performance", text: "Resources and performance" },
      {
        type: "p",
        text: "The biggest practical difference is predictability. On shared hosting your account has limits, typically on CPU time, memory, concurrent processes and file count, and the server underneath is shared. A good host isolates accounts well enough that a neighbour's traffic spike does not reach you, but you are still drawing from a common pool.",
      },
      {
        type: "p",
        text: "On a VPS, the RAM and CPU cores in your plan are yours. That makes performance more consistent under load, and it lets you tune the stack: a larger PHP worker pool, a database configured for your queries, an object cache such as Redis. The flip side is that nothing is tuned for you. A VPS with default settings can easily be slower than a well-configured shared plan with server-level caching.",
      },
      {
        type: "p",
        text: "If your site feels slow today, check the cause before upgrading. Unoptimized images, too many plugins and no page cache are far more common culprits than the hosting tier. Our guide to [speeding up WordPress](/blog/speed-up-wordpress) covers the fixes that cost nothing.",
      },
      { type: "h2", id: "security-and-isolation", text: "Security and isolation" },
      {
        type: "p",
        text: "On shared hosting the host is responsible for the operating system and server software, so security patches happen without you. Your job is the application: keeping WordPress, themes and plugins updated and passwords strong. Account isolation on a well-run shared server means one compromised site should not expose the others.",
      },
      {
        type: "p",
        text: "A VPS isolates you more strongly, because you run your own operating system, but it moves the security work onto you. Someone has to apply kernel and package updates, configure a firewall, disable password logins over SSH, watch the logs and keep backups somewhere off the server. An unpatched VPS is a much bigger target than a maintained shared account. Our [website security checklist](/blog/website-security-checklist) covers the application side, which matters on either.",
      },
      { type: "h2", id: "management-and-skills", text: "Management and the skills you need" },
      {
        type: "p",
        text: "This is the factor people underestimate. With an **unmanaged VPS** you receive a bare operating system and an IP address. To serve a website you install and configure a web server, PHP, a database, an SSL certificate, email sending, backups and monitoring, then keep all of it updated. If you are comfortable with commands like these, a VPS is a pleasure:",
      },
      {
        type: "code",
        lang: "bash",
        code: "ssh root@203.0.113.10\napt update && apt upgrade -y\nufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable",
      },
      {
        type: "p",
        text: "If those lines mean nothing to you, an unmanaged VPS will cost you evenings, and possibly a breach. A **managed VPS** closes that gap: the provider handles the operating system, security patches and often a control panel, while you keep the dedicated resources. It costs more than the bare server because you are paying for someone's time and, usually, a control-panel licence.",
      },
      { type: "h2", id: "cost", text: "How much shared hosting and VPS hosting cost" },
      {
        type: "p",
        text: "These are entry plans read off each provider's own pricing page on **13 December 2026**. Prices change often, so follow the links before you buy. Our guide to [web hosting cost](/blog/web-hosting-cost-2026) covers every hosting type and the hidden extras.",
      },
      {
        type: "table",
        head: ["Provider and plan", "Type", "Advertised price", "Term", "Renews at"],
        rows: [
          ["[Hostinger](https://www.hostinger.com/web-hosting) Premium", "Shared", "$1.99/mo", "48 months paid upfront ($95.52)", "$10.99/mo"],
          ["[SiteGround](https://www.siteground.com/web-hosting.htm) StartUp", "Shared", "$2.99/mo", "12 months prepaid", "$17.99/mo"],
          ["[Bluehost](https://www.bluehost.com/hosting/shared) Starter", "Shared", "$4.24/mo", "12-month term", "$13.79/mo"],
          ["[DigitalOcean](https://www.digitalocean.com/pricing/droplets) Basic Droplet, 1 vCPU / 1 GiB", "Unmanaged VPS", "$6.00/mo", "Monthly, no intro price", "Same price"],
          ["DigitalOcean Basic Droplet, 2 vCPU / 4 GiB", "Unmanaged VPS", "$24.00/mo", "Monthly, no intro price", "Same price"],
          ["[Hostinger](https://www.hostinger.com/vps-hosting) KVM 1, 1 vCPU / 4 GB", "Self-managed VPS", "$6.49/mo", "24 months", "$11.99/mo"],
          ["Hostinger KVM 2, 2 vCPU / 8 GB", "Self-managed VPS", "$8.79/mo", "24 months", "$14.99/mo"],
        ],
      },
      {
        type: "p",
        text: "Two things stand out. First, a small unmanaged VPS is no longer much dearer than shared hosting at renewal. Second, the bare server is rarely the whole bill. If you want cPanel on your own VPS, [cPanel's own price list](https://cpanel.net/pricing/) on the same date showed the Solo licence (one account) at $29.99/mo and Admin (up to five accounts) at $35.99/mo when bought directly; hosts that resell licences may charge differently. Add off-server backups and, if you cannot do it yourself, someone's time to maintain it.",
      },
      {
        type: "callout",
        title: "Compare the renewal price, not the headline",
        text: "Shared hosting is where intro pricing is most aggressive: a $2 to $4 headline commonly means a long prepaid term and a renewal several times higher. VPS pricing tends to be flatter. Our guide to [reading hosting renewal pricing](/blog/how-to-read-hosting-renewal-pricing) shows how to compare like with like, and [web hosting renewal prices](/web-hosting-renewal-prices) lists sourced figures from several hosts.",
      },
      { type: "h2", id: "when-to-upgrade", text: "Signs it is time to move from shared hosting to a VPS" },
      {
        type: "p",
        text: "Upgrade because of a specific limit you have hit, not because a VPS sounds more professional. These are the real signals:",
      },
      {
        type: "ul",
        items: [
          "**You keep hitting resource limits.** The host's dashboard shows CPU, memory or process caps being reached at your busy times, and caching and image work have not fixed it.",
          "**You need software the host will not install.** A specific Node.js or Python version, a background worker, a queue, Redis, Elasticsearch, or a self-hosted tool such as n8n (see [how to self-host n8n on a VPS](/tutorials/self-host-n8n-on-a-vps)).",
          "**You run long-lived processes.** Shared hosting is built for short web requests; scheduled jobs that run for minutes, websockets and always-on services belong on a VPS.",
          "**You need guaranteed resources** for a store whose busy season cannot slow down, or an application with steady heavy database work.",
          "**Compliance or a client contract requires** your own operating system or specific server configuration.",
          "**Downtime now costs more than the upgrade.** If an hour offline costs more than a year of the bigger plan, the business case is made.",
        ],
      },
      {
        type: "p",
        text: "If your problem is only traffic or speed on a standard WordPress site, a larger managed cloud plan often solves it without the server administration. The broader comparison in [shared, cloud, VPS or dedicated](/blog/shared-cloud-vps-or-dedicated) covers that middle ground and the step beyond a VPS. If you already know you need a whole machine, see our [single-tenant dedicated servers](/dedicated-servers).",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Buying a VPS for a brochure site.** You pay more and take on patching for no visible gain.",
          "**Choosing unmanaged to save money without the skills.** The saving disappears the first time something breaks at night.",
          "**Forgetting the extras.** Control-panel licences, off-server backups and email sending are often not in the VPS price.",
          "**Upgrading instead of optimizing.** A page cache and compressed images frequently fix what looked like a hosting limit.",
          "**Staying too long on shared hosting** when you clearly need background processes or custom software, and working around the limits with fragile hacks.",
        ],
      },
      { type: "h2", id: "serverlys", text: "What Serverlys offers today" },
      {
        type: "p",
        text: "Serverlys sells [cloud hosting](/hosting) today: managed like shared hosting, with cPanel, free SSL, LiteSpeed caching, daily backups and free migration, and nothing to administer at the server level. Each plan has a stated memory allocation, from 2 GB on Starter Cloud to 8 GB on Business Cloud, so it covers most sites that are outgrowing basic shared hosting without the work of running a VPS.",
      },
      {
        type: "image",
        src: "/blog/plans/hosting-plans.webp",
        alt: "Serverlys cloud hosting plan cards showing Starter Cloud $4.95/mo with 2 GB RAM, Plus Cloud $8.95/mo with 4 GB, Turbo Cloud $14.95/mo with 6 GB and Business Cloud $20.95/mo with 8 GB on a 36-month plan, each renewing at the same 36-month price.",
        w: 1408,
        h: 1749,
        caption: "Serverlys cloud hosting plans as shown on [serverlys.com/hosting](/hosting), December 2026. Prices in USD for a 36-month plan paid upfront; check the page for current pricing.",
        href: "/hosting",
      },
      {
        type: "p",
        text: "On a 36-month plan the four sizes cost $4.95, $8.95, $14.95 and $20.95 a month, paid upfront and renewing at the same 36-month price. Billed monthly they are $7.95 (plus a one-off $2.95 setup fee on Starter), $11.95, $17.95 and $23.95.",
      },
      {
        type: "p",
        text: "Serverlys VPS plans are **planned but not yet available**. The sizes below are what we are building towards, with full root access and a managed or unmanaged option; final sizes and prices will be confirmed when the plans open, and nothing on that page can be ordered today.",
      },
      {
        type: "image",
        src: "/blog/plans/vps-plans.webp",
        alt: "Planned Serverlys VPS sizes, each marked Coming soon and not orderable: VPS 1 with 1 vCPU, 4 GB RAM and 50 GB NVMe; VPS 2 with 2 vCPU, 8 GB and 100 GB; VPS 4 with 4 vCPU, 16 GB and 200 GB; VPS 8 with 8 vCPU, 32 GB and 400 GB, each with a dedicated IPv4 and root access.",
        w: 1408,
        h: 1153,
        caption: "Planned Serverlys VPS sizes as shown on [serverlys.com/vps-hosting](/vps-hosting), December 2026. Coming soon: not orderable, and sizes and prices are confirmed only at launch.",
        href: "/vps-hosting",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Is a VPS faster than shared hosting?" },
      {
        type: "p",
        text: "Not automatically. A VPS gives you reserved CPU and memory, so it is more consistent under load, but an untuned VPS can be slower than a well-configured shared plan with server-level caching. Speed depends on configuration as much as on the tier.",
      },
      { type: "h3", text: "Do I need a VPS for WordPress?" },
      {
        type: "p",
        text: "Most WordPress sites run well on shared or managed cloud hosting with LiteSpeed or similar caching. A VPS makes sense for very busy WordPress stores, heavy membership sites or when you need custom server software alongside WordPress.",
      },
      { type: "h3", text: "Is a VPS more secure than shared hosting?" },
      {
        type: "p",
        text: "A VPS is more isolated because it runs its own operating system, but it is only more secure if someone keeps it patched and configured. On shared hosting the host handles server security for you, which is safer for most site owners without server experience.",
      },
      { type: "h3", text: "Can I move from shared hosting to a VPS later?" },
      {
        type: "p",
        text: "Yes. You copy the site's files and database to the VPS, test it, then point your domain's DNS at the new server. Plan for an overlap so visitors never see an outage; our guide to [migrating a website to a new host](/blog/migrate-website-new-host) covers the steps.",
      },
      { type: "h3", text: "What is the difference between a VPS and cloud hosting?" },
      {
        type: "p",
        text: "A VPS is a single virtual machine you administer. Managed cloud hosting draws resources from a cluster and is looked after by the host, usually with a control panel, so it behaves more like shared hosting with more headroom. Some providers also sell cloud VPS, which is a VPS running on cloud infrastructure.",
      },
      { type: "h2", id: "next-steps", text: "Which should you choose?" },
      {
        type: "p",
        text: "If your site is a standard WordPress or HTML site and nobody on your team wants to administer a server, start on [managed hosting](/managed-hosting) and upgrade the plan as traffic grows; compare the [Serverlys cloud hosting plans](/hosting). If you need root access, custom software or background processes, a VPS is the right tool, and our pillar guide to [what web hosting is and how it works](/blog/what-is-web-hosting) is a good refresher on everything that happens on the server side.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-domain-name",
    title: "How to choose a domain name for your business",
    description:
      "A step-by-step way to choose a business domain name: what makes a name work, which extension to pick, and the trademark and social handle checks to run first.",
    category: "Domains",
    published: "2026-12-13",
    body: [
      {
        type: "p",
        text: "Your domain name is the address customers type, the end of every email you send and the name on your business cards. It is cheap to register and expensive to change once people know it, so it is worth an hour of careful thought before you pay.",
      },
      {
        type: "p",
        text: "This guide is a process, from a blank page to a registered name: what the name needs to do, the rules that make one easy to use, how to pick the extension, and the legal and practical checks to run before you buy.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Start from your business name, keep the domain short and easy to say and spell, and avoid hyphens and numbers. Choose .com if you can get a good version of it, or a country extension if you only serve one country. Before buying, search the USPTO trademark database, check the matching social handles and look at what the name was used for in the past. Register it in your own name, turn on auto-renew, and point it at your website.",
      },
      { type: "h2", id: "what-the-name-must-do", text: "Step 1: decide what the name has to do" },
      {
        type: "p",
        text: "Most business domains fall into one of two camps, and knowing which you want saves hours of brainstorming:",
      },
      {
        type: "ul",
        items: [
          "**Brand name domains** use the name of the business itself, such as hearthbakery.com. They build recognition over time and leave room to grow into new products or places.",
          "**Descriptive domains** say what you do, such as bestwindowcleaning.com. They are self-explanatory but generic, hard to trademark and often already taken.",
        ],
      },
      {
        type: "p",
        text: "For most businesses the domain should simply match the business name, with a short qualifier if needed. Keywords in a domain are not a ranking shortcut: Google has said that keywords in a top-level domain give no advantage or disadvantage in search ([Google Search Central, 2015](https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level)), and our guide to [domain names and SEO](/blog/domain-name-seo) explains what does matter. If you have not settled the business name itself, start with [why your brand name matters](/blog/why-your-brand-name-matters).",
      },
      { type: "h2", id: "brainstorm", text: "Step 2: build a shortlist" },
      {
        type: "p",
        text: "Write down your business name exactly, then list variations in case the plain version is taken. Practical patterns that keep the brand intact:",
      },
      {
        type: "ul",
        items: [
          "**Add what you do:** hearth → hearthbakery, nova → novaplumbing.",
          "**Add a short action word:** get, try, use, hello or join in front (gethearth.com).",
          "**Add a generic place word only if it is part of the brand,** such as a region you trade under. Avoid a city if you might expand beyond it.",
          "**Shorten a long legal name:** \"Johnson & Sons Roofing Contractors LLC\" becomes johnsonroofing.com.",
        ],
      },
      {
        type: "p",
        text: "A [domain name generator](/blog/domain-name-generators) is useful at this stage for combinations you would not have thought of. Aim for five to ten candidates before you check any of them, so you are not attached to one that turns out to be unusable.",
      },
      { type: "h2", id: "rules", text: "Step 3: apply the rules of a good domain name" },
      {
        type: "p",
        text: "Run each candidate through these rules. A name that breaks two or more of them will cost you lost emails and mistyped visits for years.",
      },
      { type: "h3", text: "Keep it short" },
      {
        type: "p",
        text: "Every extra character is another chance for a typo, and a long name is hard to fit on a van, a sign or a social profile. The technical limit is 63 characters per label, but in practice two words is the comfortable maximum and one is ideal.",
      },
      { type: "h3", text: "Make it pass the radio test" },
      {
        type: "p",
        text: "Say the domain once to someone and ask them to type it. If they hesitate over spelling, the name will leak visitors every time it is said aloud: on the phone, in a podcast, or by a happy customer recommending you. Creative spellings (\"kwik\", \"4u\") and words with several common spellings fail this test.",
      },
      { type: "h3", text: "Avoid hyphens and numbers" },
      {
        type: "p",
        text: "Hyphens have to be spoken (\"hearth dash bakery\") and are easy to forget, so visitors type the unhyphenated version, which may belong to someone else. Numbers create the same problem twice: is it \"4\" or \"four\"? If you must use one because it is part of the brand, register the other spelling too and redirect it.",
      },
      { type: "h3", text: "Read it as one string" },
      {
        type: "p",
        text: "Domains have no spaces, so check how the words run together in lowercase. Two words can accidentally form a third, and a doubled letter at the join (hearthhouse) invites typos. Write it out, then ask someone who has not seen the business name to read it back.",
      },
      { type: "h3", text: "Leave room to grow" },
      {
        type: "p",
        text: "A name tied to one product, one service or one town can become a constraint. If you clean homes today but may add offices next year, a name built on your brand rather than \"housecleaning\" will age better.",
      },
      { type: "h2", id: "extension", text: "Step 4: choose the extension" },
      {
        type: "p",
        text: "The extension, or top-level domain, is the part after the dot. It does not change your search ranking on its own, but it changes what people remember and type.",
      },
      {
        type: "table",
        head: ["Situation", "Sensible choice", "Why"],
        rows: [
          ["Most businesses, any audience", ".com", "The extension people assume and type by default"],
          ["You only serve one country", "That country's code (.us, .ca, .eu for the EU)", "Signals local relevance; check the eligibility rules"],
          ["Good .com is taken", ".net, or a relevant extension like .store or .shop", "Keeps the brand exact rather than adding awkward words"],
          ["Tech product or start-up", ".io or .co", "Familiar to tech audiences, but priced well above .com"],
        ],
      },
      {
        type: "p",
        text: "If you pick anything other than .com, consider registering the .com of the same name too, because some people will type it out of habit. Our full comparison of [.com vs .net vs .co](/blog/tld-comparison-guide) covers the trade-offs in detail, including price and typo risk.",
      },
      { type: "h2", id: "availability", text: "Step 5: check availability and history" },
      {
        type: "p",
        text: "Search your shortlist in a [domain search](/domain-name). For names that are taken, a [WHOIS lookup](/whois-lookup) shows when the domain was registered and when it expires, which tells you whether it is actively used or simply parked. A name listed for sale on an aftermarket can cost far more than a standard registration; decide your ceiling before you enquire.",
      },
      {
        type: "p",
        text: "For an available name that was registered before, look at its past on the [Internet Archive's Wayback Machine](https://web.archive.org/). A domain that once hosted spam or adult content can carry baggage with email filters and search engines. Our checklist of [how to check if a domain name is good](/blog/how-to-check-if-a-domain-name-is-good) covers history, blocklists and the other checks to run before paying.",
      },
      { type: "h2", id: "trademark", text: "Step 6: check trademarks before you commit" },
      {
        type: "p",
        text: "A domain can be available to register and still infringe someone's trademark. If it does, you can be forced to give it up: trademark owners can file a complaint under ICANN's [Uniform Domain-Name Dispute-Resolution Policy](https://www.icann.org/resources/pages/help/dndr/udrp-en) or go to court, and you lose the name along with everything printed on it.",
      },
      {
        type: "ol",
        items: [
          "**Search the USPTO database.** In the United States, use the free [USPTO Trademark Search](https://tmsearch.uspto.gov/) (it replaced the older TESS system in November 2023). Search your name and close variations, not just the exact spelling.",
          "**Look at the goods and services.** A trademark usually covers a particular class of business. The same word used by a software company and a bakery may not conflict, but one in your own field almost certainly does.",
          "**Check other countries if you trade abroad.** WIPO's [Global Brand Database](https://branddb.wipo.int/) searches many national and international registers at once.",
          "**Search the web and your state's business registry** for unregistered businesses using the name, which can still have rights in their area.",
        ],
      },
      {
        type: "p",
        text: "The SBA's guide to [choosing your business name](https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name) explains how business names, trademarks and domains relate. For anything you plan to invest heavily in, a short consultation with a trademark attorney is cheap insurance; this guide is not legal advice.",
      },
      { type: "h2", id: "social-handles", text: "Step 7: check the social handles" },
      {
        type: "p",
        text: "Customers will look for you on the platforms they use, so check that the same name, or a close version, is free on the networks that matter for your business: often Instagram, Facebook, TikTok, LinkedIn, YouTube and X. Matching handles make you easier to find and harder to impersonate. If the exact handle is taken, a consistent pattern across every network (the same suffix everywhere) is better than a different compromise on each.",
      },
      { type: "h2", id: "register", text: "Step 8: register it properly" },
      {
        type: "ul",
        items: [
          "**Register it in your own name and account,** not a web designer's or an employee's. Our guide to [keeping control of your domain](/blog/keep-control-of-your-domain) explains why this matters.",
          "**Turn on auto-renew** and keep the card on file current. Expired domains can be lost; see [what happens when a domain expires](/blog/what-happens-when-a-domain-expires).",
          "**Use WHOIS privacy** so your personal address and phone number are not in the public record.",
          "**Consider defensive registrations** of the .com, a common misspelling or the hyphenated version, redirected to your main domain.",
          "**Connect it** to your website and set up email on it. See [how to connect a domain to a website](/blog/connect-domain-to-website).",
        ],
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Falling in love with one name** before checking trademarks and handles.",
          "**Choosing a clever spelling** that you will spend years correcting on the phone.",
          "**Picking an extension for its look** without checking its renewal price; some cost several times a .com every year.",
          "**Stuffing keywords** into the domain in the hope of ranking; it does not help and makes the name forgettable.",
          "**Waiting too long** after deciding. Good names do get registered by other people.",
        ],
      },
      { type: "h2", id: "serverlys", text: "Registering your domain with Serverlys" },
      {
        type: "p",
        text: "You can search and register a domain at [serverlys.com/domain-name](/domain-name). WHOIS privacy is free on every domain we register, and the price list shows both the first-year price and the renewal price, so you know what year two costs. A .com is $17.95 for the first year and renews at $20.95 a year; .net is $18.95 and renews at $23.95. If you already own the name at another registrar, a [domain transfer](/transfer-domain) moves it into the same account and keeps the time you have paid for.",
      },
      {
        type: "image",
        src: "/blog/plans/domain-prices.webp",
        alt: "Serverlys domain extension price table listing first-year and renewal prices, including .com $17.95 renewing at $20.95/yr, .net $18.95 at $23.95/yr, .org $19.95 at $24.95/yr, .us $11.95 at $14.95/yr, .io $80.95 at $95.95/yr and .store $75.95 at $75.95/yr.",
        w: 1408,
        h: 2271,
        caption: "Serverlys domain prices as shown on [serverlys.com/domain-name](/domain-name), December 2026. Prices in USD; check the page for current pricing.",
        href: "/domain-name",
      },
      {
        type: "p",
        text: "If you also need a website, 12, 24 and 36-month [hosting plans](/hosting) include a free .com, .net, .org or .info domain for the first year, after which it renews at the regular domain price.",
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "Should my domain name be the same as my business name?" },
      {
        type: "p",
        text: "Usually, yes. Matching the domain to the business name makes it easy to guess and builds one brand. If the exact name is taken, add a short word that describes what you do rather than a hyphen or number.",
      },
      { type: "h3", text: "Is it worth paying for a premium domain?" },
      {
        type: "p",
        text: "Sometimes. A short, memorable name you will use for years can justify a one-off premium price, but check the renewal price, which can also be premium, and confirm the name has no trademark conflict before buying.",
      },
      { type: "h3", text: "Do keywords in a domain name help SEO?" },
      {
        type: "p",
        text: "Not directly. Google has said keywords in a top-level domain give no ranking advantage, and exact-match domains carry no special weight. A memorable brand name that people search for and link to is worth more.",
      },
      { type: "h3", text: "How long should a domain name be?" },
      {
        type: "p",
        text: "As short as it can be while staying clear. One or two words that are easy to say and spell is the practical target; the technical limit of 63 characters per label is far beyond what anyone should use.",
      },
      { type: "h3", text: "What if the domain I want is already taken?" },
      {
        type: "p",
        text: "Check whether it is actively used with a WHOIS lookup. If it is parked, you can try to buy it; otherwise add a qualifier to your name, consider a different extension while also checking trademarks, or choose another name from your shortlist.",
      },
      { type: "h2", id: "next-steps", text: "Ready to register?" },
      {
        type: "p",
        text: "Once your shortlist has passed the checks, [search for your domain](/domain-name) and register it in your own account. Then get it online: our guide to [what web hosting is and how it works](/blog/what-is-web-hosting) explains the next piece.",
      },
    ],
  },
];
