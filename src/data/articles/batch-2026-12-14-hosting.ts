/**
 * One article published 2026-12-14 (Hosting).
 *
 *   · who-is-hosting-this-website
 *                         "who is hosting this website", "how to find out who
 *                         hosts a website", "website host lookup", "find web
 *                         host of a site" (estimated targets, volumes not
 *                         verified). The question is the first H2 and is
 *                         answered in its first two sentences. Method: A
 *                         record -> IP owner (RDAP/WHOIS, ASN) -> name servers
 *                         -> HTTP headers, then how CDNs and proxies hide the
 *                         origin, how to read the results, and how to find
 *                         your OWN host from billing emails, name servers
 *                         and the cPanel login address.
 *
 * Linked, not repeated:
 *   - where-is-my-domain-registered (registrar lookup, RDAP, recovering a
 *     registrar account; its registrar/DNS/host table is not copied here),
 *   - domain-vs-hosting (the registrar vs host difference in depth),
 *   - nameservers-explained and dns-records-explained (what NS/A/MX are),
 *   - cdn-setup-guide (what a CDN is), migrate-website-new-host (the move
 *     itself), how-to-read-hosting-renewal-pricing.
 *
 * Commands verified on macOS 2026-12-14: `dig +short example.com A`,
 * `dig +short NS example.com`, `nslookup -type=ns example.com`,
 * `whois -h whois.cymru.com " -v <ip>"` (syntax from Team Cymru's IP-to-ASN
 * page, team-cymru.com/ip-asn-mapping), `dig +short -x <ip>`, `curl -sI`.
 * Examples use documentation addresses (203.0.113.0/24, RFC 5737) and
 * example.com, never a real customer.
 *
 * External facts:
 *   - Cloudflare proxied records are "answered with Cloudflare anycast IP
 *     addresses"; DNS-only records expose the origin IP:
 *     developers.cloudflare.com/dns/proxy-status/.
 *   - Cloudflare forwards abuse complaints "to the website operator and the
 *     hosting provider": cloudflare.com/trust-hub/abuse-approach/.
 *
 * Serverlys facts and where they come from:
 *   - "FREE Website Migration", "FREE cPanel": src/data/pricing.ts (INCLUDES).
 *   - /dns-propagation-checker supports A, AAAA, CNAME, MX, NS, SRV, TXT, CAA,
 *     SOA: src/lib/dns/types.ts (RECORD_TYPES).
 *   - /whois-lookup reads domain registration data over RDAP (domains, not IP
 *     addresses): src/app/(en)/whois-lookup/_content.ts. The article does NOT
 *     claim it looks up IP owners.
 * No price quoted, no competitor disparaged, no invented stats.
 */
import type { Article } from "./types";

export const batch20261214Hosting: readonly Article[] = [
  {
    slug: "who-is-hosting-this-website",
    title: "Who is hosting this website? How to find out who hosts any site",
    seoTitle: "Who is hosting this website? How to find any site's host",
    description:
      "How to find out who hosts a website: look up its IP address and who owns it, read the name servers and headers, spot a CDN, and find your own host fast.",
    category: "Hosting",
    published: "2026-12-14",
    body: [
      {
        type: "p",
        text: "Maybe you are taking over a website nobody documented, and you need to know where its files live. Maybe a competitor's site loads fast and you wonder who they use. Or a site is copying your content and you want to report it to the company that actually runs the server. In every case the question is the same: who is hosting this website?",
      },
      {
        type: "p",
        text: "You can usually answer it in a few minutes with free tools, and no access to the site. This guide shows the lookups in the order that works, what each result means, why a CDN such as Cloudflare often hides the real answer, and how to find your own host when you are the owner and simply forgot.",
      },
      {
        type: "h2",
        id: "who-is-hosting-this-website",
        text: "Who is hosting this website? The quick way to find out",
      },
      {
        type: "p",
        text: "To find out who hosts a website, look up the IP address its domain points to, then look up who owns that IP address: the owner is almost always the hosting company, or a CDN sitting in front of it. Three lookups do most of the work: the domain's **A record** (its IP address), an **IP ownership lookup** on that address, and the domain's **name servers**.",
      },
      {
        type: "p",
        text: "If the IP address belongs to a hosting company, you have your answer. If it belongs to a CDN or proxy service, the real host is hidden behind it, and only the site owner, or the CDN through its abuse process, can tell you where it is.",
      },
      {
        type: "callout",
        title: "The short version",
        text: "Find the site's IP address with `dig` or `nslookup`, or the A record in a [DNS checker](/dns-propagation-checker). Look up who owns that IP with `whois` or an IP-to-ASN lookup: that organisation is usually the host. Name servers and HTTP headers add clues but can mislead. If the IP belongs to Cloudflare or another proxy, the origin host is deliberately hidden. For your own site, your billing emails and cPanel login address are faster than any lookup.",
      },
      { type: "h2", id: "registrar-is-not-the-host", text: "First: the registrar is not necessarily the host" },
      {
        type: "p",
        text: "The most common wrong answer comes from a domain WHOIS lookup. It shows the **registrar**, the company the domain name was bought from, and many people stop there. But the domain and the website are separate services, often from separate companies: you can register a name with one company, run its DNS with a second and host the website with a third.",
      },
      {
        type: "p",
        text: "So a domain lookup, such as the free [Serverlys WHOIS lookup](/whois-lookup), tells you where the name is registered, when it expires and which name servers it uses, not where the site runs. If the registrar is the answer you actually need, for example to renew or transfer the domain, use our guide to [finding where a domain is registered](/blog/where-is-my-domain-registered). For the difference between the two in more depth, read [domain vs hosting](/blog/domain-vs-hosting). The rest of this guide is about the host.",
      },
      { type: "h2", id: "find-the-ip", text: "Step 1: find the website's IP address" },
      {
        type: "p",
        text: "Every website is reached through an IP address stored in the domain's **A record** (IPv4) or **AAAA record** (IPv6). On a Mac or Linux computer, open Terminal and run `dig`. On Windows, `nslookup` is built in and does the same job:",
      },
      {
        type: "code",
        lang: "bash",
        code: "# Mac / Linux: the IPv4 address of the website\ndig +short example.com A\n\n# Check the www version too: it can point somewhere else\ndig +short www.example.com A\n\n# Windows (Command Prompt or PowerShell)\nnslookup example.com",
      },
      {
        type: "p",
        text: "You will get back one or more addresses, such as `203.0.113.10`. If the `www` version returns a name instead of an address, that is a CNAME record pointing to another hostname, which itself often names the platform the site runs on. Our guide to [DNS records](/blog/dns-records-explained) explains A, AAAA and CNAME records if they are new to you.",
      },
      {
        type: "p",
        text: "No terminal? Enter the domain in the free [Serverlys DNS propagation checker](/dns-propagation-checker), choose the **A** record type, and it shows the address from DNS servers around the world. Seeing different addresses in different places usually means the DNS was changed recently and is still updating.",
      },
      { type: "h2", id: "who-owns-the-ip", text: "Step 2: find out who owns that IP address" },
      {
        type: "p",
        text: "IP addresses are handed out by five Regional Internet Registries (ARIN for North America, RIPE NCC for Europe, APNIC for Asia-Pacific, LACNIC and AFRINIC), and each keeps a public record of which organisation holds which range. Looking up the IP address in that record is the step that names the host.",
      },
      {
        type: "code",
        lang: "bash",
        code: "# The registry record for the address: look for OrgName, org-name, netname or descr\nwhois 203.0.113.10\n\n# The network (ASN) the address is announced from, and its owner's name\nwhois -h whois.cymru.com \" -v 203.0.113.10\"",
      },
      {
        type: "p",
        text: "The first command prints the registry record. The useful lines are the organisation name (`OrgName` at ARIN, `org-name` or `descr` at RIPE NCC and APNIC) and the abuse contact. The second uses Team Cymru's free [IP-to-ASN lookup](https://www.team-cymru.com/ip-asn-mapping), which returns the **autonomous system number (ASN)** and its name. An ASN is the network that routes the address, and its name is usually the hosting company or data centre operator. Keep the space before `-v` inside the quotes: it stops your own `whois` program from reading the flag.",
      },
      {
        type: "p",
        text: "Windows has no `whois` command by default, so use the search page of the regional registry instead, such as [ARIN's search](https://search.arin.net/). It tells you when an address belongs to another region and where to look.",
      },
      { type: "h3", text: "Reverse DNS can add a clue" },
      {
        type: "p",
        text: "Many hosts give their servers a hostname that includes their own domain. A reverse lookup shows it:",
      },
      {
        type: "code",
        lang: "bash",
        code: "dig +short -x 203.0.113.10",
      },
      {
        type: "p",
        text: "A result like `server123.examplehost.net` points to the company behind `examplehost.net`. Treat it as a hint, not proof: reverse records are optional, and resellers and agencies often run on servers named after the data centre rather than after themselves.",
      },
      { type: "h2", id: "check-name-servers", text: "Step 3: check the name servers" },
      {
        type: "p",
        text: "The name servers are the servers that answer DNS questions for the domain. Many hosts ask customers to point their domain at the host's own name servers, so a result like `ns1.somehost.com` is often a good sign of who hosts the site.",
      },
      {
        type: "code",
        lang: "bash",
        code: "# Mac / Linux\ndig +short NS example.com\n\n# Windows\nnslookup -type=ns example.com",
      },
      {
        type: "p",
        text: "But name servers only say who runs the DNS. A domain can use its registrar's name servers, or a DNS service, and still point the A record at a completely different host. Use name servers to confirm what the IP lookup said, not instead of it. [Nameservers explained](/blog/nameservers-explained) covers how they fit together.",
      },
      { type: "h2", id: "check-headers", text: "Step 4: look at the HTTP headers" },
      {
        type: "p",
        text: "Every web page comes with response headers, a few lines of metadata your browser normally hides. You can see them with `curl`, or in your browser's developer tools on the **Network** tab:",
      },
      {
        type: "code",
        lang: "bash",
        code: "curl -sI https://example.com",
      },
      {
        type: "p",
        text: "Look at the `server` header and any custom headers. `server: LiteSpeed`, `nginx` or `Apache` names the web server software, not the company. Headers that start with a platform's name, or headers such as `cf-ray` (which Cloudflare adds), are more telling. They identify the platform or the CDN, which is useful context, but they rarely name the hosting company on their own.",
      },
      { type: "h2", id: "cdn-and-proxies", text: "Why a CDN or proxy hides the real host" },
      {
        type: "p",
        text: "Often the IP lookup comes back with a CDN or security company rather than a host. That happens because the site sits behind a reverse proxy: visitors connect to the proxy, and the proxy fetches the page from the real server, called the **origin**. Cloudflare is the best-known example. Its documentation says that for a proxied record, DNS queries are [answered with Cloudflare's own anycast IP addresses](https://developers.cloudflare.com/dns/proxy-status/) instead of the origin's address.",
      },
      {
        type: "p",
        text: "That is by design: hiding the origin protects it from attacks and lets the CDN serve cached pages from close to the visitor. Our [CDN setup guide](/blog/cdn-setup-guide) explains how a CDN works. For you, it means the lookups above stop at the proxy. Signs you have hit one:",
      },
      {
        type: "ul",
        items: [
          "The IP owner or ASN name is a CDN or security company, not a hosting company.",
          "The name servers belong to the same DNS and CDN service.",
          "The headers include that service's fingerprints, such as `server: cloudflare` and `cf-ray`.",
        ],
      },
      {
        type: "p",
        text: "Do not spend time trying to unmask the origin with tricks. If you are the owner, the answer is in your account. If you need the host to act on abuse, such as stolen content or phishing, report it through the CDN. Cloudflare says it [forwards complaints to the website operator and the hosting provider](https://www.cloudflare.com/trust-hub/abuse-approach/), so your report reaches the host without you needing to know who it is.",
      },
      { type: "h2", id: "reading-the-results", text: "How to read what you found" },
      {
        type: "table",
        head: ["What the IP lookup shows", "What it probably means"],
        rows: [
          ["A web hosting company", "That company hosts the site. This is the clearest result."],
          ["A CDN or security proxy", "The real host is hidden behind it. Ask the owner, or report abuse through the CDN."],
          ["A large cloud provider", "The site runs on rented cloud infrastructure. It may be the owner's own server, or a host, agency or app platform that builds on that cloud."],
          ["A website builder or store platform", "The platform is the host. The site is built and hosted in one service."],
          ["A data centre or network company", "Often a host or reseller renting space there. Reverse DNS and the name servers can narrow it down."],
          ["Different results for `example.com` and `www`", "The two addresses point to different places. Check which one the site actually redirects to."],
        ],
      },
      {
        type: "p",
        text: "Remember that most websites live on servers shared with other sites, so one IP address can belong to hundreds of unrelated websites at the same host. The address tells you the company, not who else is on the machine.",
      },
      { type: "h2", id: "find-your-own-host", text: "How to find your own web host" },
      {
        type: "p",
        text: "If the website is yours, the lookups work, but your own records are faster and more certain, because they also show which account the site is in:",
      },
      {
        type: "ol",
        items: [
          "**Search your email** for words like \"hosting\", \"cPanel\", \"invoice\", \"renewal\" or \"welcome to\". Hosts send a welcome email with login details and a reminder before every renewal, and the sender is your host.",
          "**Check your bank or card statement** for a recurring yearly or monthly charge around the date the site was set up. The merchant name is usually the host or a reseller.",
          "**Look at how you log in.** A cPanel address such as `yourdomain.com/cpanel` or `server.somehost.com:2083` names the server you are on. The WordPress admin cannot tell you who hosts it, but the host's control panel can.",
          "**Run the lookups above on your own domain.** The IP owner and the name servers should match one of the companies you found in your email.",
          "**Ask whoever built the site.** Web designers and agencies often host clients' sites on their own accounts. If so, ask for the site to be moved into an account in the business's name.",
        ],
      },
      {
        type: "p",
        text: "While you are there, check who handles your **email** as well. Run `dig +short MX yourdomain.com`, or choose the **MX** type in the [DNS checker](/dns-propagation-checker). Email is often hosted by a different company from the website, and you need to know both before you move anything.",
      },
      { type: "h2", id: "common-mistakes", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Taking the registrar for the host.** The domain WHOIS shows where the name was bought. Look up the IP address to find the server.",
          "**Trusting the name servers alone.** They name the DNS provider, which may not host the site.",
          "**Assuming a CDN is the host.** If the IP belongs to a proxy, the origin is elsewhere.",
          "**Forgetting `www`.** The bare domain and `www` can point to different servers, especially after a half-finished move.",
          "**Reading old results.** After a DNS change, some resolvers still return the old address for a while. Check from several locations.",
          "**Cancelling the old host too early** once you find it. If you are moving, keep it running until the new site is live and DNS has updated everywhere.",
        ],
      },
      { type: "h2", id: "faq", text: "Frequently asked questions" },
      { type: "h3", text: "How do I find out who is hosting a website?" },
      {
        type: "p",
        text: "Look up the domain's IP address with `dig`, `nslookup` or a DNS checker, then look up who owns that IP address with `whois` or an IP-to-ASN lookup. The organisation that owns the address is usually the hosting company, unless it is a CDN or proxy, which hides the real host.",
      },
      { type: "h3", text: "Is the domain registrar the same as the web host?" },
      {
        type: "p",
        text: "Not necessarily. The registrar is where the domain name is registered and renewed, and the host is where the website's files run. They can be the same company, but many sites use different companies for each, so a domain WHOIS lookup alone does not tell you who hosts the site.",
      },
      { type: "h3", text: "Can I find the host of a website that uses Cloudflare?" },
      {
        type: "p",
        text: "Usually not from public lookups, because Cloudflare answers DNS queries for proxied sites with its own IP addresses and keeps the origin server private. The owner can tell you, and if you are reporting abuse, Cloudflare says it forwards complaints to the website operator and the hosting provider.",
      },
      { type: "h3", text: "Is there a free website host lookup tool?" },
      {
        type: "p",
        text: "Yes. Any DNS lookup tool, such as the free Serverlys DNS propagation checker, shows a site's IP address and name servers, and the free lookup pages of the regional internet registries, such as ARIN's search, show who owns that IP address. On a Mac or Linux computer, the built-in `dig` and `whois` commands do the same.",
      },
      { type: "h3", text: "How do I find out who hosts my own website?" },
      {
        type: "p",
        text: "Search your email for hosting welcome, invoice or renewal messages, check your card statement for recurring hosting charges, and look at the address you use to log in to your control panel. Then confirm by looking up your domain's IP address and name servers.",
      },
      { type: "h3", text: "Can two websites have the same host and IP address?" },
      {
        type: "p",
        text: "Yes. On shared hosting, many unrelated websites can sit on one server and share one IP address. The IP lookup tells you which company runs the server, not which other sites are on it or who owns them.",
      },
      { type: "h2", id: "moving-host", text: "Found your host and want to move?" },
      {
        type: "p",
        text: "Once you know where your site lives, you can decide whether it should stay there. Our guide to [migrating a website to a new host](/blog/migrate-website-new-host) walks through the move without downtime, and [reading hosting renewal pricing](/blog/how-to-read-hosting-renewal-pricing) helps you compare what you pay now with what you would pay elsewhere. Serverlys [cloud hosting](/hosting) plans include cPanel and a free website migration, and our team can do the move for you: see [how migrations work](/migrations). Not sure what your lookups mean? [Contact support](/support) and we will read them with you. If you also want the domain itself in the same account, you can [transfer your domain to Serverlys](/transfer-domain) and keep the time you have already paid for.",
      },
    ],
  },
];
