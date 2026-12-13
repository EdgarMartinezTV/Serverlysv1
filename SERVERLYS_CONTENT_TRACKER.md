# Serverlys content tracker

Program: 30 SEO articles, started 2026-12-13. Brief: `docs/content/BRIEF-2026-12-13.md`. Audit: `npx tsx scripts/audit-content-program.ts`.

**Status of every row: publication-ready draft, committed locally, NOT deployed.** Nothing goes live until Edgar approves. At publish time, set `published` on the 16 new posts to the real go-live date (currently 2026-12-13), then request indexing in GSC.

Keyword data: no paid keyword tool was used. Every primary/secondary keyword below is an **estimated** target chosen from SERP/People-Also-Ask reading, not verified search volume or difficulty.

Legend: Fact = third-party facts checked against primary sources on 2026-12-13 (exceptions in Open issues). Tech = typecheck, link audit, image sizes, FAQ shape, 200 + JSON-LD (Article, BreadcrumbList, FAQPage) on localhost, no horizontal overflow at 375px and 1280px, no raw markup in rendered text.

## Summary table

| # | Title | Category | Type | URL | New/Improved | Words | Int. links | Ext. refs | Plan screenshot | Cover | Fact | Tech | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | What is web hosting and how does it work? | Hosting | blog | `/blog/what-is-web-hosting` | Improved | 2662 | 33 | 4 | hosting-plans | existing | ✅ | ✅ | Draft (local) |
| 2 | Shared hosting vs. VPS hosting: which is right for you? | Hosting | blog | `/blog/shared-hosting-vs-vps` | New | 2172 | 11 | 6 | hosting-plans (+ vps-plans captioned as planned, not orderable) | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 3 | How much does web hosting cost in 2027? | Hosting | blog | `/blog/web-hosting-cost-2026` | Improved | 2290 | 16 | 14 | hosting-plans | existing | ✅ | ✅ | Draft (local) |
| 4 | How to choose a domain name for your business | Domains | blog | `/blog/how-to-choose-a-domain-name` | New | 1902 | 12 | 6 | domain-prices | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 5 | .com vs. .net vs. .co: which domain extension is better? | Domains | blog | `/blog/tld-comparison-guide` | Improved | 1961 | 11 | 8 | domain-prices | existing | ✅ | ✅ | Draft (local) |
| 6 | How to Get a Free Domain Name (and What It Really Costs Later) | Domains | blog | `/blog/how-to-get-a-free-domain-name` | New | 2251 | 13 | 5 | hosting-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 7 | How to Create a WordPress Website: Complete Beginner's Guide | WordPress | blog | `/blog/how-to-create-a-wordpress-website` | New | 2865 | 21 | 6 | wordpress-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 8 | Best Free WordPress Plugins in 2027: One for Every Job | WordPress | blog | `/blog/must-have-wordpress-plugins` | Improved | 2519 | 12 | 20 | wordpress-plans | existing | ✅ | ✅ | Draft (local) |
| 9 | How to Fix a Slow WordPress Website: Diagnose First, Then Fix in Order | WordPress | blog | `/blog/speed-up-wordpress` | Improved | 2661 | 18 | 9 | wordpress-plans | existing | ✅ | ✅ | Draft (local) |
| 10 | How Much Does a Website Cost in 2027? | Getting started | blog | `/blog/website-cost-guide` | Improved | 2398 | 11 | 4 | design-plans (+ hosting-plans) | existing | ✅ | ✅ | Draft (local) |
| 11 | 15 Best Small Business Website Examples for Inspiration | Business | blog | `/blog/small-business-website-examples` | New | 3529 | 11 | 15 | design-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 12 | Why Every Small Business Needs a Website | Getting started | blog | `/blog/why-your-business-needs-a-website` | Improved | 2173 | 18 | 4 | design-plans | existing | ✅ | ✅ | Draft (local) |
| 13 | How to Start an Online Store: Complete Beginner's Guide | Ecommerce | blog | `/blog/online-store-setup-guide` | Improved | 2865 | 18 | 10 | woocommerce-plans | existing | ✅ | ✅ | Draft (local) |
| 14 | Shopify vs. WooCommerce: Which Is Better? | Ecommerce | blog | `/blog/woocommerce-vs-shopify` | Improved | 2272 | 8 | 4 | woocommerce-plans | existing | ✅ | ✅ | Draft (local) |
| 15 | Best Products to Sell Online in 2027 | Ecommerce | blog | `/blog/best-products-to-sell-online` | New | 2372 | 6 | 9 | woocommerce-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 16 | 30 Profitable Business Ideas for 2027 | Business | blog | `/blog/profitable-business-ideas` | New | 3250 | 11 | 8 | — | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 17 | How to Start a Business With $500 | Business | blog | `/blog/start-a-business-with-500-dollars` | New | 1720 | 8 | 9 | hosting-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 18 | How to Start a Cleaning Business: Step-by-Step Guide | Business | blog | `/blog/how-to-start-a-cleaning-business` | New | 2572 | 7 | 9 | design-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 19 | How to Rank Your Website on Google | Marketing | blog | `/blog/how-to-rank-on-google` | New | 2554 | 13 | 14 | seo-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 20 | Local SEO for Small Businesses: Complete Guide | Marketing | blog | `/blog/local-seo-guide` | Improved | 2487 | 8 | 8 | seo-plans | existing | ✅ | ✅ | Draft (local) |
| 21 | How to Get More High-Quality Backlinks | Marketing | blog | `/blog/how-to-get-backlinks` | New | 2431 | 5 | 6 | seo-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 22 | How to Generate Leads Without Paying Angi or HomeAdvisor | Marketing | blog | `/blog/get-leads-without-angi-or-homeadvisor` | New | 2242 | 9 | 7 | seo-plans + ai-agent-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 23 | How to Run Facebook Ads for Small Businesses | Marketing | blog | `/blog/facebook-ads-for-small-business` | New | 2931 | 8 | 7 | marketing-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 24 | How to Get Your First 100 Customers | Marketing | blog | `/blog/get-your-first-100-customers` | New | 1926 | 11 | 2 | design-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 25 | Best AI Tools for Small Businesses | AI | blog | `/blog/ai-tools-small-business` | Improved | 2650 | 11 | 16 | ai-agent-plans | existing | ✅ | ✅ | Draft (local) |
| 26 | How to Build an AI Customer Service Agent | AI | blog | `/blog/build-an-ai-customer-service-agent` | New | 3349 | 7 | 4 | ai-agent-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 27 | How to Automate Your Business With AI | AI | blog | `/blog/automate-your-business-with-ai` | New | 2478 | 4 | 3 | automation-plans | coded mockup (new) | ✅ | ✅ | Draft (local) |
| 28 | How to Protect Your Website From Hackers | Security | blog | `/blog/website-security-checklist` | Improved | 2444 | 15 | 4 | hosting-plans | existing | ✅ | ✅ | Draft (local) |
| 29 | How to Create a Professional Business Email | Getting started | blog | `/blog/setup-business-email` | Improved | 2288 | 13 | 5 | email-plans | existing | ✅ | ✅ | Draft (local) |
| 30 | How to Self-Host n8n on a VPS: Complete Installation Guide | Servers & VPS | tutorial | `/tutorials/self-host-n8n-on-a-vps` | New | 2600 | 5 | 4 | — | SVG motif | ✅ | ✅ | Draft (local) |

## Per-article detail

### 1. What is web hosting and how does it work?

- **URL:** `/blog/what-is-web-hosting` · **File:** `src/data/articles/batch-2026-11-16.ts` · **Category:** Hosting (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** what is web hosting (estimated) · **Secondary:** how does web hosting work, web hosting explained, types of web hosting, what does web hosting include, do I need web hosting
- **Search intent:** informational · **Audience:** Small business owners and first-time site owners
- **SEO title:** None
- **Meta description:** Web hosting is rented server space that keeps your website online. How a visit reaches a server, the hosting types, what a plan includes and how to choose.
- **Target service:** `/hosting`
- **Internal links:** /blog/domain-vs-hosting, /blog/how-to-choose-a-domain-name, /blog/dns-records-explained, /blog/nameservers-explained, /blog/dns-propagation-explained, /blog/ssl-certificate-explained, /blog/hosting-uptime-explained, /blog/nvme-vs-ssd-hosting, /blog/inodes-explained, /blog/website-backup-strategy, /blog/cpanel-beginners-guide, /business-email, /blog/cloud-vs-shared-hosting, /blog/wordpress-hosting-vs-web-hosting, /blog/shared-hosting-vs-vps, /blog/shared-cloud-vps-or-dedicated, /blog/managed-hosting-guide, /blog/wordpress-vs-webflow-squarespace, /blog/woocommerce-vs-shopify, /blog/put-your-ai-built-website-online, /blog/can-i-host-my-own-website, /blog/how-much-hosting-do-you-need, /blog/web-hosting-cost-2026, /blog/how-to-read-hosting-renewal-pricing, /blog/keep-control-of-your-domain, /blog/hosting-red-flags, /hosting, /ai-agents, /refund-policy, /migrations, /domain-name, /blog/migrate-website-new-host, /blog/website-speed-seo
- **External references:** https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works, https://www.cloudflare.com/learning/dns/what-is-dns/, https://letsencrypt.org/how-it-works/, https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
- **Fact-check notes:** Serverlys prices/specs from pricing.ts (RATES, TERM_PRICES) and match hosting-plans.webp; free domain terms from screenshot footer. Category changed Getting started -> Hosting per brief. DNS/HTTP steps cross-checked with MDN and Cloudflare. /shared-hosting and /vps-hosting are coming soon, so not presented as orderable.
- **Open issues:** Pillar carries ~33 internal links (more than the 4-8 guideline; most carried over from the previous version). Article previously had no cover; still none (not a new article).

### 2. Shared hosting vs. VPS hosting: which is right for you?

- **URL:** `/blog/shared-hosting-vs-vps` · **File:** `src/data/articles/batch-2026-12-13-b1.ts` · **Category:** Hosting (blog) · **New**
- **Primary keyword (est.):** shared hosting vs vps (estimated) · **Secondary:** vps vs shared hosting, difference between shared hosting and vps, when to upgrade to vps, is vps better than shared hosting, managed vs unmanaged vps
- **Search intent:** commercial investigation · **Audience:** Site owners outgrowing basic hosting; developers
- **SEO title:** Shared Hosting vs VPS: Which Is Right for You?
- **Meta description:** Shared hosting vs VPS compared: resources, isolation, management, skills and December 2026 prices, plus the signs that it is genuinely time to upgrade.
- **Target service:** `/hosting`
- **Internal links:** /blog/speed-up-wordpress, /blog/website-security-checklist, /blog/web-hosting-cost-2026, /blog/how-to-read-hosting-renewal-pricing, /web-hosting-renewal-prices, /tutorials/self-host-n8n-on-a-vps, /blog/shared-cloud-vps-or-dedicated, /hosting, /vps-hosting, /blog/migrate-website-new-host, /blog/what-is-web-hosting
- **External references:** https://www.hostinger.com/web-hosting, https://www.siteground.com/web-hosting.htm, https://www.bluehost.com/hosting/shared, https://www.digitalocean.com/pricing/droplets, https://www.hostinger.com/vps-hosting, https://cpanel.net/pricing/
- **Fact-check notes:** Competitor prices read on providers' own pages 2026-12-13: Hostinger Premium $1.99 (48mo, $95.52) renews $10.99; SiteGround StartUp $2.99 renews $17.99; Bluehost Starter $4.24 (12mo) renews $13.79; DigitalOcean Basic $6 (1vCPU/1GiB), $24 (2vCPU/4GiB), smallest $4; Hostinger KVM1 $6.49 renews $11.99, KVM2 $8.79 renews $14.99; cPanel Solo $29.99/mo, Admin $35.99/mo (cpanel.net). Serverlys VPS and shared are coming soon; only cloud presented as for sale.
- **Open issues:** Links /tutorials/self-host-n8n-on-a-vps, which another batch creates (404 until wired). competitor-pricing.ts (dated 2026-10-26) is now stale vs Dec 13 figures for Hostinger/Bluehost; not edited (not assigned).

### 3. How much does web hosting cost in 2027?

- **URL:** `/blog/web-hosting-cost-2026` · **File:** `src/data/articles/legacy/web-hosting-cost-2026.ts` · **Category:** Hosting (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** web hosting cost (estimated) · **Secondary:** how much does web hosting cost, web hosting cost per year, hosting prices 2027, web hosting renewal prices, hidden hosting fees
- **Search intent:** commercial investigation · **Audience:** Small business owners budgeting for a website
- **SEO title:** Web Hosting Cost in 2027: Prices, Renewals & Hidden Fees
- **Meta description:** What web hosting really costs going into 2027: intro vs renewal prices by hosting type, sourced December 2026 list prices, and the hidden fees to budget for.
- **Target service:** `/hosting`
- **Internal links:** /blog/what-is-web-hosting, /blog/shared-hosting-vs-vps, /web-hosting-renewal-prices, /hosting, /pricing, /blog/cloud-vs-shared-hosting, /blog/wordpress-hosting-vs-web-hosting, /blog/shared-cloud-vps-or-dedicated, /business-email, /blog/setup-business-email, /blog/ssl-certificate-explained, /blog/website-backup-strategy, /blog/website-migration-cost, /migrations, /blog/how-to-read-hosting-renewal-pricing, /managed-hosting
- **External references:** https://www.hostinger.com/web-hosting, https://www.siteground.com/web-hosting.htm, https://www.bluehost.com/hosting/shared, https://wpengine.com/plans/, https://kinsta.com/pricing/, https://www.digitalocean.com/pricing/droplets, https://www.hostinger.com/vps-hosting, https://www.liquidweb.com/dedicated-server-hosting/, https://cpanel.net/pricing/, https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/, https://workspace.google.com/pricing, https://office-watch.com/2026/microsoft-365-business-price-increase-2026/, https://letsencrypt.org/how-it-works/, https://domainnamewire.com/2026/08/27/verisign-announces-net-price-increase/
- **Fact-check notes:** All third-party prices read 2026-12-13 and hardcoded with links (Hostinger shared/cloud/VPS, SiteGround, Bluehost, WP Engine $28 annual, Kinsta $30 annual/$35 monthly, DigitalOcean, Liquid Web managed dedicated $163.25, cPanel $29.99). .com wholesale $10.26->$10.97 Nov 1 2026 and .net $10.91->$12.00 Mar 1 2027 (Domain Name Wire). Google Workspace Starter $7 (workspace.google.com); M365 Business Basic $6->$7 Jul 1 2026 (Office Watch). Serverlys rows via pricing.ts quote() (sale-free); removed monthlyLine (which injects sale copy) and competitor-pricing imports. 2027 section separates Known vs Expectation. GoDaddy and Namecheap dropped: their pages returned 403 so could not be re-verified.
- **Open issues:** Hostinger was running a time-limited promo with countdown on Dec 13; its figures may change soon. FAQ h2 id changed frequently-asked-questions -> faq (renderer accepts both).

### 4. How to choose a domain name for your business

- **URL:** `/blog/how-to-choose-a-domain-name` · **File:** `src/data/articles/batch-2026-12-13-b1.ts` · **Category:** Domains (blog) · **New**
- **Primary keyword (est.):** how to choose a domain name (estimated) · **Secondary:** how to pick a domain name for a business, choosing a domain name, domain name tips, business domain name, domain name trademark check
- **Search intent:** informational · **Audience:** New business owners naming their website
- **SEO title:** None
- **Meta description:** A step-by-step way to choose a business domain name: what makes a name work, which extension to pick, and the trademark and social handle checks to run first.
- **Target service:** `/domain-name`
- **Internal links:** /blog/domain-name-seo, /blog/why-your-brand-name-matters, /blog/domain-name-generators, /blog/tld-comparison-guide, /domain-name, /whois-lookup, /blog/how-to-check-if-a-domain-name-is-good, /blog/keep-control-of-your-domain, /blog/what-happens-when-a-domain-expires, /blog/connect-domain-to-website, /hosting, /blog/what-is-web-hosting
- **External references:** https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level, https://web.archive.org/, https://www.icann.org/resources/pages/help/dndr/udrp-en, https://tmsearch.uspto.gov/, https://branddb.wipo.int/, https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name
- **Fact-check notes:** USPTO Trademark Search (tmsearch.uspto.gov) replaced TESS Nov 30 2023 (uspto.gov). UDRP (icann.org), WIPO Global Brand Database, SBA naming guide. Google 2015: TLD keywords give no advantage. 63-char label limit (RFC 1035). Serverlys .com $17.95/$20.95, .net $18.95/$23.95 from tld-catalog.ts + screenshot; free WHOIS privacy from faqs.ts; free domain on 12/24/36-month hosting from hosting screenshot.
- **Open issues:** Not legal advice disclaimer included.

### 5. .com vs. .net vs. .co: which domain extension is better?

- **URL:** `/blog/tld-comparison-guide` · **File:** `src/data/articles/legacy/tld-comparison-guide.ts` · **Category:** Domains (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** .com vs .net vs .co (estimated) · **Secondary:** .com vs .co, .com vs .net, is .co good for seo, best domain extension, domain extension comparison
- **Search intent:** commercial investigation · **Audience:** Business owners whose .com is taken
- **SEO title:** .com vs .net vs .co: Which Domain Extension Is Better?
- **Meta description:** .com vs .net vs .co compared: history, what Google actually does with each, typo risk, real prices, and when .io, .store or another extension makes sense.
- **Target service:** `/domain-name`
- **Internal links:** /blog/domain-name-seo, /blog/redirect-one-domain-to-another, /domain-name, /tld/com, /tld/net, /tld/io, /tld/store, /tld, /blog/how-to-choose-a-domain-name, /blog/keep-control-of-your-domain, /blog/how-to-check-if-a-domain-name-is-good
- **External references:** https://www.rfc-editor.org/rfc/rfc920, https://www.iana.org/domains/root/db/com.html, https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/, https://www.iana.org/domains/root/db/net.html, https://domainnamewire.com/2026/08/27/verisign-announces-net-price-increase/, https://www.iana.org/domains/root/db/co.html, https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites, https://developers.google.com/search/blog/2015/07/googles-handling-of-new-top-level
- **Fact-check notes:** Google Search Central multi-regional doc lists .co, .io, .ai, .me, .tv as generic ccTLDs (verified 2026-12-13). IANA: .com/.net generic, Verisign; .co country-code, MinTIC. .co delegated 1991, worldwide July 2010. RFC 920 (1984). Serverlys .co $42.95/$51.95, .ai $279.90 (2-yr minimum), .app $23.95/$28.95, .dev $20.95/$24.95 read from live WHMCS feed 2026-12-13 because they are NOT in tld-catalog.ts or the screenshot; labelled as such. Removed unsourced claims from old version (47% share, 1,500 TLDs, brand examples).
- **Open issues:** .co is sold in WHMCS but has no /tld/co page and is absent from tld-catalog.ts/tlds.ts; integrator may want to add it. .ai 2-year renewal ($297.90) omitted as its period is ambiguous in the feed.

### 6. How to Get a Free Domain Name (and What It Really Costs Later)

- **URL:** `/blog/how-to-get-a-free-domain-name` · **File:** `src/data/articles/batch-2026-12-13-b2.ts` · **Category:** Domains (blog) · **New**
- **Primary keyword (est.):** how to get a free domain name · **Secondary:** free domain name, free domain with hosting, free .com domain, free subdomain, freenom free domain, is a free domain really free
- **Search intent:** informational / commercial investigation · **Audience:** Small business owners and first-time site builders wanting a domain without paying up front
- **SEO title:** How to Get a Free Domain Name: 4 Honest Options
- **Meta description:** The real ways to get a free domain name: free for a year with hosting, free with a builder plan, or a free subdomain, plus renewal costs and who owns it.
- **Target service:** `/hosting`
- **Internal links:** /blog/domain-vs-hosting, /hosting, /domain-name, /blog/tld-comparison-guide, /blog/website-cost-guide, /blog/subdomain-vs-subdirectory, /blog/how-to-read-hosting-renewal-pricing, /web-hosting-renewal-prices, /blog/keep-control-of-your-domain, /whois-lookup, /blog/how-to-choose-a-domain-name, /blog/what-happens-when-a-domain-expires, /blog/how-to-create-a-wordpress-website
- **External references:** https://wordpress.com/pricing/, https://www.squarespace.com/pricing, https://krebsonsecurity.com/2023/03/sued-by-meta-freenom-halts-domain-registrations/, https://domainincite.com/29520-freenom-settles-500-million-meta-lawsuit-and-will-exit-domain-business, https://www.icann.org/resources/pages/benefits-2013-09-16-en
- **Fact-check notes:** Free domain = one .com/.net/.org/.info free first year on 12/24/36-month cloud/WordPress/WooCommerce plans (tlds.ts FREE_WITH_HOSTING, pricing.ts FREE_DOMAIN_TERMS, screenshot footnote). Claim at checkout or later from billing panel (pricing/_content.ts FAQ). Refund deducts regular domain price, domain stays customer's (refund-policy page). TLD prices .com 17.95/20.95, .net 18.95/23.95, .org 19.95/24.95, .info 37.95/46.95 (tld-catalog.ts + domain-prices screenshot). WordPress.com free plan on subdomain, no expiry; annual plans free domain yr 1 (wordpress.com/pricing, 2026-12-13). Squarespace annual plans free domain yr 1, renews at standard rate. Freenom halted registrations Mar 2023 (Krebs), settled with Meta and announced exit Feb 2024 (Domain Incite). Reports of Freenom selling paid .tk names again were found but undated, so the article only says the free era is over.
- **Open issues:** Domain prices are read live from WHMCS hourly; the article quotes December 2026 prices and says so. If WHMCS prices change, the price table and the 3-year example need updating.

### 7. How to Create a WordPress Website: Complete Beginner's Guide

- **URL:** `/blog/how-to-create-a-wordpress-website` · **File:** `src/data/articles/batch-2026-12-13-b2.ts` · **Category:** WordPress (blog) · **New**
- **Primary keyword (est.):** how to create a wordpress website · **Secondary:** how to make a wordpress website, wordpress website for beginners, build a website with wordpress, wordpress launch checklist, wordpress setup steps
- **Search intent:** informational (how-to) · **Audience:** Beginners and small business owners building their first self-hosted WordPress site
- **SEO title:** How to Create a WordPress Website (Beginner's Guide)
- **Meta description:** Create a WordPress website step by step: domain and hosting, installing WordPress, theme, pages, plugins, key settings, SEO basics and a launch checklist.
- **Target service:** `/wordpress-hosting`
- **Internal links:** /blog/wordpress-vs-webflow-squarespace, /blog/build-website-from-scratch, /blog/how-to-choose-a-domain-name, /blog/how-to-get-a-free-domain-name, /blog/litespeed-vs-apache-nginx, /wordpress-hosting, /blog/wordpress-hosting-vs-web-hosting, /tutorials/log-in-to-cpanel, /blog/install-wordpress-guide, /tutorials/wordpress-fast-on-day-one, /blog/best-free-wordpress-themes, /blog/must-have-wordpress-plugins, /blog/wordpress-seo-guide, /blog/how-to-rank-on-google, /tutorials/harden-wordpress-login, /blog/speed-up-wordpress, /blog/wordpress-security-guide, /blog/wordpress-maintenance-routine, /blog/update-wordpress-plugins-safely, /migrations, /website-design
- **External references:** https://wordpress.org/about/requirements/, https://wordpress.org/download/, https://wordpress.org/documentation/article/settings-permalinks-screen/, https://wordpress.org/themes/, https://wordpress.org/documentation/article/manage-plugins/, https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- **Fact-check notes:** WordPress 7.2 'Vince' released 2026-12-08 (wordpress.org/news releases). wordpress.org/download recommends PHP 8.3+, MySQL 8.4+ or MariaDB 10.11+. Serverlys: WordPress plans ship with WP installed, LiteSpeed caching tuned, core + security updates with backup first, one-click staging (faqs.ts /wordpress-hosting); FREE WP Install on all plans and cPanel WordPress installer (pricing.ts INCLUDES, wordpress-fast-on-day-one tutorial). Did not name Softaculous for Serverlys because the data only says 'FREE WP Install'. Core sitemap /wp-sitemap.xml, Settings > Privacy policy page, Site Editor = long-standing WP features. install-wordpress-guide and build-website-from-scratch linked, not repeated.
- **Open issues:** Links /blog/how-to-rank-on-google (other batch) — must exist when published.

### 8. Best Free WordPress Plugins in 2027: One for Every Job

- **URL:** `/blog/must-have-wordpress-plugins` · **File:** `src/data/articles/legacy/must-have-wordpress-plugins.ts` · **Category:** WordPress (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** best free wordpress plugins · **Secondary:** must have wordpress plugins, best wordpress plugins 2027, essential wordpress plugins for business, how many wordpress plugins is too many, litespeed cache plugin
- **Search intent:** commercial investigation · **Audience:** WordPress site owners choosing a lean plugin stack
- **SEO title:** Best Free WordPress Plugins in 2027 (Verified Picks)
- **Meta description:** The best free WordPress plugins for 2027, by job: SEO, security, backups, caching, forms, email and spam. Each one checked on WordPress.org in December 2026.
- **Target service:** `/wordpress-hosting`
- **Internal links:** /blog/wordpress-seo-guide, /tutorials/wordpress-fast-on-day-one, /tutorials/harden-wordpress-login, /blog/wordpress-security-guide, /blog/website-backup-strategy, /blog/contact-form-guide, /blog/image-optimization-web, /blog/woocommerce-vs-shopify, /blog/speed-up-wordpress, /blog/update-wordpress-plugins-safely, /wordpress-hosting, /blog/how-to-create-a-wordpress-website
- **External references:** 20 wordpress.org/plugins/<slug>/ pages: wordpress-seo, seo-by-rank-math, litespeed-cache, wp-super-cache, wordfence, two-factor, updraftplus, contact-form-7, wpforms-lite, fluentform, wp-mail-smtp, antispam-bee, akismet, ewww-image-optimizer, google-site-kit, redirection, duplicate-post, complianz-gdpr, cookie-law-info, woocommerce
- **Fact-check notes:** Every plugin checked via api.wordpress.org on 2026-12-13: active installs, last updated (all within 2026; Redirection last updated 2026-09-19, tested 7.1.5), tested up to 7.1.5 or 7.2. Free-tier claims from each plugin page: LiteSpeed Cache page cache needs LiteSpeed server, QUIC.cloud free allowance; Wordfence free gets rules/signatures 30 days later; Akismet free only for personal sites; Antispam Bee free for commercial, optional country check uses iplocate.io; EWWW free local compression + free WebP; UpdraftPlus free remote destinations + scheduling; Two Factor = TOTP, email, backup codes (FIDO removed in 0.16.0). Dropped Duplicate Page (tested only to 6.9), WPS Hide Login, ShortPixel, all unsourced stats, and the old 'Redis + auto-scaling' ecommerce claim (not in pricing.ts). Solid Security slug now shows as 'Kadence Security' (not used).
- **Open issues:** Install counts and 'tested up to' will drift; re-check before any future update. Title says 2027 but all facts are labelled December 2026.

### 9. How to Fix a Slow WordPress Website: Diagnose First, Then Fix in Order

- **URL:** `/blog/speed-up-wordpress` · **File:** `src/data/articles/legacy/speed-up-wordpress.ts` · **Category:** WordPress (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** how to fix a slow wordpress website · **Secondary:** wordpress site slow, speed up wordpress, wordpress slow ttfb, wordpress core web vitals, wordpress php version speed
- **Search intent:** informational / problem-solving · **Audience:** Owners of existing WordPress sites that load slowly
- **SEO title:** How to Fix a Slow WordPress Website (Step by Step)
- **Meta description:** Fix a slow WordPress website step by step: measure with PageSpeed Insights and Core Web Vitals, then hosting, caching, images, plugins, PHP, database and CDN.
- **Target service:** `/wordpress-hosting`
- **Internal links:** /blog/core-web-vitals-for-small-sites, /blog/google-pagespeed-score, /blog/why-is-my-website-slow, /blog/reduce-ttfb, /blog/litespeed-vs-apache-nginx, /wordpress-hosting, /blog/image-optimization-web, /blog/lazy-loading-images, /blog/wordpress-staging-site, /blog/fonts-scripts-and-embeds-slowing-your-site, /blog/must-have-wordpress-plugins, /blog/php-8-2-end-of-life-update-php-version, /blog/database-optimization, /blog/cdn-setup-guide, /blog/mobile-speed-optimization, /blog/wordpress-maintenance-routine, /migrations, /site-management
- **External references:** https://pagespeed.web.dev/, https://developers.google.com/speed/docs/insights/v5/about, https://web.dev/articles/vitals, https://web.dev/articles/ttfb, https://wordpress.org/plugins/litespeed-cache/, https://wordpress.org/plugins/query-monitor/, https://wordpress.org/download/, https://www.php.net/supported-versions.php, https://developer.wordpress.org/advanced-administration/performance/optimization/
- **Fact-check notes:** CWV thresholds + 75th percentile from web.dev/articles/vitals and /inp (INP good <=200 ms, poor >500 ms); TTFB good <=0.8 s, poor >1.8 s from web.dev/articles/ttfb. PHP table from php.net/supported-versions.php as of 2026-12-13 (8.2 security until 2026-12-31, 8.3 until 2027-12-31, 8.4/8.5/8.6 active). WordPress.org recommends PHP 8.3+. Serverlys: LiteSpeed, unlimited NVMe, RAM 2/4/6/8 GB per tier, free migration to staging first (pricing.ts, faqs.ts). Removed old unsourced numbers ('500-800ms', 'expected results').
- **Open issues:** Section ids changed from the old 'trick-N' anchors; any external deep links to old #anchors will land at the top of the page.

### 10. How Much Does a Website Cost in 2027?

- **URL:** `/blog/website-cost-guide` · **File:** `src/data/articles/legacy/website-cost-guide.ts` · **Category:** Getting started (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** how much does a website cost · **Secondary:** website cost 2027, small business website cost, website design cost, cost to build a website, website running costs per year, freelancer vs agency website cost
- **Search intent:** commercial investigation · **Audience:** Small business owners budgeting for a new website
- **SEO title:** How Much Does a Website Cost in 2027? Real Price Ranges
- **Meta description:** What a small business website costs heading into 2027: DIY, builder, freelancer and agency price ranges, one-time vs yearly costs, and what drives the price.
- **Target service:** `/website-design`
- **Internal links:** /blog/how-to-get-a-free-domain-name, /blog/web-hosting-cost-2026, /hosting, /blog/how-to-create-a-wordpress-website, /blog/wordpress-vs-webflow-squarespace, /blog/freelancer-vs-agency, /website-design, /blog/website-migration-cost, /blog/why-your-business-needs-a-website, /blog/small-business-website-examples, /our-process
- **External references:** https://www.squarespace.com/pricing, https://wordpress.com/pricing/, https://www.webfx.com/web-design/pricing/website-costs/, https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm
- **Fact-check notes:** Design plans $1,399/$1,899/$2,699/$5,295.95 one-time plus tax, hosting separate except Signature (12 months Business Cloud), full refund until first draft (design-plans.ts + screenshot). Hosting Starter 36-mo $178.20, 12-mo $83.40, monthly $7.95 (pricing.ts TERM_PRICES); .com renews $20.95 (tld-catalog.ts). Squarespace $19-$99/mo annual ($25-$139 monthly); WordPress.com $4-$45/mo yearly (both read 2026-12-13). WebFX ranges (freelancer $500-$10,000+, agency $3,000-$30,000+, large/ecommerce $10,000-$50,000+; page modified 2026-12-04), labelled as one agency's published ranges. BLS median $47.85/hr (May 2025) used as context only. Example budgets are arithmetic on published prices, labelled as illustrations. Email and ServerCare prices deliberately not quoted (no plan screenshot used for them).
- **Open issues:** BLS page returns 403 to curl (bot protection) but loads in a browser. WebFX's own page is internally inconsistent on maintenance ranges, so maintenance is described without its numbers.

### 11. 15 Best Small Business Website Examples for Inspiration

- **URL:** `/blog/small-business-website-examples` · **File:** `src/data/articles/batch-2026-12-13-b3.ts` · **Category:** Business (blog) · **New**
- **Primary keyword (est.):** small business website examples · **Secondary:** best small business websites, small business website inspiration, local business website examples, small business website design ideas
- **Search intent:** informational / commercial investigation · **Audience:** small business owners planning a new site or redesign
- **SEO title:** 15 Small Business Website Examples to Learn From
- **Meta description:** Fifteen real small business websites, from a Texas barbecue spot to a London dentist, with what each does well and the lesson you can copy for your own site.
- **Target service:** `/website-design`
- **Internal links:** /blog/write-product-descriptions-that-sell, /blog/local-seo-guide, /blog/website-photos-with-your-phone, /cleaning-company-websites, /blog/pages-every-small-business-website-needs, /blog/google-analytics-4-guide, /blog/conversion-rate-optimization, /blog/website-cost-guide, /website-design, /website-design/industries, /blog/why-your-business-needs-a-website
- **External references:** https://franklinbbq.com/, https://tartinebakery.com/, https://russanddaughters.com/, https://onyxcoffeelab.com/, https://treehousebrew.com/, https://reliantplumbing.com/, https://www.highlandslandscaping.com/, https://vanguardwindowcleaning.com/, https://thegrovedentalcare.com/, https://www.fellowbarber.com/, https://www.shakespeareandcompany.com/, https://www.foxfodderflowers.com/, https://www.heathceramics.com/, https://www.hoteltrundle.com/, https://www.brooklyngrangefarm.com/
- **Fact-check notes:** All 15 homepages fetched 2026-12-13 (HTTP 200); only observed homepage elements described (CTA labels, nav, hours/address, ordering paths). Self-claimed awards/ratings are not repeated as fact. Rejected candidates: zahavrestaurant.com (thin homepage content), y7-studio.com (JS-only, nothing observable), flatironwines.com (template-like claims such as '10,000+ happy customers' and a summer sale in December; not trustworthy enough to feature), powells.com and mcnallyjackson.com (bot wall). No screenshots of third-party sites; explicit no-affiliation disclaimer. Design plan prices match data/design-plans.ts and the screenshot.
- **Open issues:** Sites change: the seasonal details (Vanguard holiday hero, Heath Christmas cut-off banner, Tartine holiday preorders) will date; re-check yearly. Reliant Plumbing has many offices; described as a small/independent business based on the founder story on its homepage, ownership not independently verified.

### 12. Why Every Small Business Needs a Website

- **URL:** `/blog/why-your-business-needs-a-website` · **File:** `src/data/articles/batch-2026-11-12.ts` · **Category:** Getting started (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** why does a small business need a website · **Secondary:** importance of a website for small business, benefits of a business website, do I need a website if I have social media, does my business need a website 2027
- **Search intent:** informational · **Audience:** owners without a website or relying on social media
- **SEO title:** Why Every Small Business Needs a Website in 2027
- **Meta description:** Why a small business still needs its own website in 2027: what customers do first, owned channel vs social media, AI search and the cost of going without.
- **Target service:** `/website-design`
- **Internal links:** /domain-name, /blog/keep-control-of-your-domain, /blog/local-seo-guide, /blog/website-not-showing-on-google, /blog/get-recommended-by-chatgpt-and-ai-search, /ai-agents, /blog/contact-form-guide, /blog/setup-business-email, /blog/google-analytics-4-guide, /blog/how-to-build-a-strong-online-presence, /blog/core-web-vitals-for-small-sites, /blog/website-accessibility-checklist, /blog/pages-every-small-business-website-needs, /blog/small-business-website-examples, /hosting, /website-design, /blog/website-cost-guide, /blog/how-to-choose-a-domain-name
- **External references:** https://www.brightlocal.com/research/local-consumer-review-survey/, https://www.pewresearch.org/internet/fact-sheet/mobile/, https://www.census.gov/retail/ecommerce.html, https://developers.google.com/search/docs/appearance/ai-features
- **Fact-check notes:** Stats verified at source 2026-12-13: BrightLocal LCRS 2026 (1,002 US adults; 97% read reviews; 54% check website after positive reviews; AI tools for local recs 6% -> 45%). Pew mobile fact sheet: 91% smartphone ownership, survey Jan 30-Jun 18 2026. Census 3Q 2026: 17.9% of retail, +10.4% YoY. Google AI features doc: indexed + snippet-eligible, no special AI files needed. Old line 'Hosting starts at $7.95' corrected to $4.95 (36-mo) / $7.95 monthly. Only the article object was replaced; published kept, updated 2026-12-13.
- **Open issues:** Header comment of batch-2026-11-12.ts still describes the old '10 reasons' angle (left untouched per scope). Existing cover (if any) unchanged. 18 internal links is above the 4-8 target; trim if the integrator prefers.

### 13. How to Start an Online Store: Complete Beginner's Guide

- **URL:** `/blog/online-store-setup-guide` · **File:** `src/data/articles/legacy/online-store-setup-guide.ts` · **Category:** Ecommerce (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** how to start an online store · **Secondary:** how to set up an online store, start an online store for beginners, online store sales tax, online store cost, how to start an ecommerce business
- **Search intent:** informational / how-to · **Audience:** first-time online sellers, US-focused for tax and licensing
- **SEO title:** How to Start an Online Store: A Beginner's Guide
- **Meta description:** How to start an online store step by step: choose products, handle sales tax and licenses, pick a platform, set up payments, shipping and policies, then launch.
- **Target service:** `/ecommerce-hosting`
- **Internal links:** /blog/best-products-to-sell-online, /blog/woocommerce-vs-shopify, /blog/how-to-choose-a-domain-name, /domain-name, /blog/ssl-certificate-explained, /ecommerce-hosting, /blog/write-product-descriptions-that-sell, /blog/website-photos-with-your-phone, /ai-agents, /blog/return-and-refund-policy-online-store, /blog/gdpr-website-compliance, /blog/online-store-pre-launch-checklist, /blog/google-analytics-4-guide, /blog/wordpress-seo-guide, /blog/get-your-products-into-chatgpt-shopping, /blog/abandoned-cart-recovery, /migrations, /website-design
- **External references:** https://www.census.gov/retail/ecommerce.html, https://www.sba.gov/business-guide/launch-your-business/choose-business-structure, https://www.irs.gov/businesses/small-businesses-self-employed/business-structures, https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number, https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits, https://www.sba.gov/business-guide/manage-your-business/pay-taxes, https://www.shopify.com/pricing, https://stripe.com/pricing, https://woocommerce.com/document/woocommerce-payments/fees-and-debits/fees/, https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule
- **Fact-check notes:** Full rewrite; removed unsourced '$1.2 trillion', '28% of stores' and BigCommerce/Squarespace price rows. Census 3Q 2026 ($347.3B, 17.9%, +10.4% YoY). Shopify Basic $39 monthly / $29 yearly, Grow $105, Advanced $399; Shopify Payments 2.9/2.7/2.5% + 30c; third-party fee 2/1/0.6% (shopify.com/pricing 2026-12-13). Stripe 2.9% + $0.30, no setup/monthly fee. WooPayments 2.90% + $0.30, +1.50% intl, +1.00% conversion. FTC Mail Order Rule 30-day default. Wayfair (2018) economic nexus stated generally, no state thresholds quoted. Serverlys WooCommerce Starter $4.95 (36-mo) / $7.95 monthly + $2.95 setup, free domain yr 1 on 12+ months (pricing.ts + screenshot). published kept 2026-07-10, updated 2026-12-13.
- **Open issues:** US-centric business/tax section (stated as such). Shopify and processor prices will need re-checking when they change.

### 14. Shopify vs. WooCommerce: Which Is Better?

- **URL:** `/blog/woocommerce-vs-shopify` · **File:** `src/data/articles/legacy/woocommerce-vs-shopify.ts` · **Category:** Ecommerce (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** shopify vs woocommerce · **Secondary:** woocommerce vs shopify, shopify vs woocommerce cost, shopify transaction fees, is woocommerce cheaper than shopify, shopify or woocommerce for beginners
- **Search intent:** commercial investigation · **Audience:** new and switching store owners choosing a platform
- **SEO title:** Shopify vs. WooCommerce: Which Is Better? (Dec 2026)
- **Meta description:** Shopify vs. WooCommerce compared on real costs, transaction fees, ease of use, design, SEO and ownership, with current prices and advice on which to choose.
- **Target service:** `/ecommerce-hosting`
- **Internal links:** /ecommerce-hosting, /blog/how-to-create-a-wordpress-website, /blog/wordpress-seo-guide, /blog/prepare-online-store-for-holiday-traffic, /blog/keep-control-of-your-domain, /migrations, /blog/online-store-setup-guide, /blog/best-products-to-sell-online
- **External references:** https://www.shopify.com/pricing, https://wordpress.org/plugins/woocommerce/, https://woocommerce.com/products/woocommerce-subscriptions/, https://woocommerce.com/document/woocommerce-payments/fees-and-debits/fees/
- **Fact-check notes:** Shopify plans/rates/third-party fees and trial (3 days, then $1/month for 3 months) from shopify.com/pricing (USA) 2026-12-13; Plus 'from $2,300/mo' and 2.25% + 30c / 0.2%. Paid Shopify themes listed $290-$500 in the Theme Store (one-time billing not asserted). WooCommerce 11.3.2, 7+ million active installs, WP 7.0+, PHP 7.4+ (wordpress.org). WooCommerce Subscriptions $279/yr. Removed old unsourced '36% of stores' share and 3-year TCO table. Year-one fixed-cost table uses only verified numbers ($468/$348 vs $98.35/$178.20). No disparagement; Shopify strengths stated plainly. Stripe 2.9% + $0.30 also cited in text (stripe.com/pricing).
- **Open issues:** Shopify page also listed a '$0/mo Agentic' item and a POS Pro add-on; not covered. seoTitle carries '(Dec 2026)' which will need a bump at the next price check.

### 15. Best Products to Sell Online in 2027

- **URL:** `/blog/best-products-to-sell-online` · **File:** `src/data/articles/batch-2026-12-13-b3.ts` · **Category:** Ecommerce (blog) · **New**
- **Primary keyword (est.):** best products to sell online · **Secondary:** what to sell online, products to sell online 2027, how to find products to sell online, profitable products to sell online
- **Search intent:** informational / commercial investigation · **Audience:** aspiring and new online sellers
- **SEO title:** Best Products to Sell Online in 2027 (and How to Pick)
- **Meta description:** How to pick products to sell online in 2027: test demand, margins, shipping and rules, plus product categories worth a look and the ones to avoid.
- **Target service:** `/ecommerce-hosting`
- **Internal links:** /blog/online-store-setup-guide, /blog/woocommerce-vs-shopify, /blog/write-product-descriptions-that-sell, /blog/online-store-pre-launch-checklist, /blog/profitable-business-ideas, /ecommerce-hosting
- **External references:** https://www.census.gov/retail/ecommerce.html, https://trends.google.com/trends/, https://support.google.com/trends/answer/4365533?hl=en, https://stripe.com/pricing, https://www.usps.com/business/prices.htm, https://www.cpsc.gov/Business--Manufacturing/Testing-Certification/Childrens-Product-Certificate, https://www.fda.gov/cosmetics/cosmetics-laws-regulations/modernization-cosmetics-regulation-act-2022-mocra, https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule, https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits
- **Fact-check notes:** No trending-product statistics. Only market numbers: Census 3Q 2026 report (released 2026-11-19): $347.3B, 17.9% of retail, +1.6% QoQ, +10.4% YoY. Google Trends 0-100 relative normalization quoted from Google help. CPSC CPC (children 12 and under, CPSC-accepted third-party lab) and FDA MoCRA requirements + small-business exemption verified on agency pages. Margin table explicitly labelled illustrative; 2.9% + $0.30 = $1.46 on $40 checked. Category section explicitly labelled as our reasoning, not a forecast. Not-legal-advice note included.
- **Open issues:** Links /blog/profitable-business-ideas (another batch's new slug) - confirm it ships in the same release. cpsc.gov returns 403 to curl bots but loads in browsers/WebFetch.

### 16. 30 Profitable Business Ideas for 2027

- **URL:** `/blog/profitable-business-ideas` · **File:** `src/data/articles/batch-2026-12-13-b4.ts` · **Category:** Business (blog) · **New**
- **Primary keyword (est.):** profitable business ideas (estimated) · **Secondary:** business ideas 2027, low cost business ideas, small business ideas, service business ideas, AI business ideas, food business ideas
- **Search intent:** informational / early commercial · **Audience:** Aspiring founders and side-hustlers choosing a first business
- **SEO title:** 30 Profitable Business Ideas for 2027: Costs and Risks
- **Meta description:** 30 profitable business ideas for 2027 across services, online, trades, food and AI, with rough startup costs, skills needed, first customers and real risks.
- **Target service:** `/start`
- **Internal links:** /blog/how-to-start-a-cleaning-business, /blog/how-to-create-a-wordpress-website, /blog/best-products-to-sell-online, /blog/automate-your-business-with-ai, /tutorials/self-host-n8n-on-a-vps, /blog/build-an-ai-customer-service-agent, /blog/why-your-business-needs-a-website, /blog/start-a-business-with-500-dollars, /blog/get-your-first-100-customers, /start, /website-design
- **External references:** https://www.bls.gov/ooh/, https://www.irs.gov/tax-professionals/ptin-requirements-for-tax-return-preparers, https://www.epa.gov/lead/renovation-repair-and-painting-program, https://www.bls.gov/ooh/construction-and-extraction/electricians.htm, https://www.epa.gov/section608, https://developers.google.com/search/docs/essentials/spam-policies, https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits, https://www.sba.gov/business-guide/launch-your-business/choose-business-structure
- **Fact-check notes:** No income figures. Cost tiers are explicitly labelled rough planning ranges, not survey data. BLS electricians (4-5 year apprenticeship, most states license) verified on bls.gov. EPA RRP (pre-1978) and Section 608 refrigerant certification, IRS PTIN for paid preparers verified. 2027 section is labelled as our expectation.
- **Open issues:** No plan screenshot (article does not discuss Serverlys plans). Generic licensing statements (pesticide applicator, cottage food, interstate movers) are stated as 'usually' / 'varies' without per-state citations.

### 17. How to Start a Business With $500

- **URL:** `/blog/start-a-business-with-500-dollars` · **File:** `src/data/articles/batch-2026-12-13-b4.ts` · **Category:** Business (blog) · **New**
- **Primary keyword (est.):** how to start a business with $500 (estimated) · **Secondary:** start a business with little money, $500 business ideas, startup budget, cheap business to start, LLC filing fee
- **Search intent:** informational / how-to · **Audience:** First-time founders with a very small budget
- **SEO title:** How to Start a Business With $500: Budget and Steps
- **Meta description:** A realistic plan to start a business with $500: a sample budget with real registration, domain, hosting and email costs, ideas that fit, and the steps in order.
- **Target service:** `/hosting`
- **Internal links:** /blog/web-hosting-cost-2026, /blog/profitable-business-ideas, /blog/how-to-start-a-cleaning-business, /blog/setup-business-email, /blog/local-seo-guide, /blog/get-your-first-100-customers, /start, /hosting
- **External references:** https://dos.fl.gov/sunbiz/forms/fees/llc-fees/, https://www.sos.state.tx.us/corp/forms/205_boc.pdf, https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis, https://www.sba.gov/business-guide/launch-your-business/choose-business-structure, https://www.sba.gov/business-guide/launch-your-business/register-your-business, https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number, https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits, https://www.sba.gov/local-assistance, https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs
- **Fact-check notes:** Serverlys prices from pricing.ts (Starter Cloud 12-month $83.40 = $6.95/mo, renews same; monthly $7.95 + $2.95 setup; free .com/.net/.org/.info 1st year on 12/24/36-mo only), business-email page.tsx (Essentials $5.95 + $2.95 setup), tld-catalog (.com $17.95 register / $20.95 renew). Florida LLC $125 ($100 + $25 RA) from Sunbiz fee page; Texas LLC $300 from official Form 205. Budget sums to exactly $500.00. Local license $50, print $40, supplies $150 are labelled allowances.
- **Open issues:** Budget uses the 12-month hosting term ($6.95/mo) rather than the 36-month headline price shown in the screenshot; text explains both. Sale not mentioned (ends 2026-12-31).

### 18. How to Start a Cleaning Business: Step-by-Step Guide

- **URL:** `/blog/how-to-start-a-cleaning-business` · **File:** `src/data/articles/batch-2026-12-13-b4.ts` · **Category:** Business (blog) · **New**
- **Primary keyword (est.):** how to start a cleaning business (estimated) · **Secondary:** cleaning business license, cleaning business insurance, janitorial bond, how to price cleaning services, residential vs commercial cleaning, cleaning business website
- **Search intent:** informational / how-to · **Audience:** People starting a residential or commercial cleaning business in the U.S.
- **SEO title:** How to Start a Cleaning Business: Step-by-Step Guide
- **Meta description:** How to start a cleaning business: residential or commercial, licenses, insurance and bonding, pricing, supplies, first clients and getting found online.
- **Target service:** `/cleaning-company-websites`
- **Internal links:** /blog/get-leads-without-angi-or-homeadvisor, /blog/get-your-first-100-customers, /blog/local-seo-guide, /hosting, /cleaning-company-websites, /website-design, /blog/start-a-business-with-500-dollars
- **External references:** https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name, https://www.sba.gov/business-guide/launch-your-business/choose-business-structure, https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number, https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits, https://www.sba.gov/business-guide/launch-your-business/get-business-insurance, https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm, https://www.osha.gov/hazcom, https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee, https://support.google.com/business/answer/3038177
- **Fact-check notes:** No cleaning rates quoted. BLS janitors and building cleaners median $17.71/hr (2025 data, current OOH) used only as a labor-cost reference. SBA insurance page lists workers' comp, unemployment and disability as required for businesses with employees. Cleaning page description taken from cleaning-company-websites/_content/en.ts (estimator, booking integrations Jobber/Housecall Pro/BookingKoala/ZenMaid, English+Spanish, quoted add-ons, Brisa Clean Co. fictional demo); design plans $1,399/$1,899/$2,699 one-time, ServerCare from $149.95/mo. Miami framing of that page deliberately not repeated (global brand rule).
- **Open issues:** The /cleaning-company-websites page itself is Miami-Dade targeted (meta title, hero kicker), which conflicts with the global-brand rule in the brief; not ours to change. seoTitle equals title only because the title is 52 chars (no seoTitle set).

### 19. How to Rank Your Website on Google

- **URL:** `/blog/how-to-rank-on-google` · **File:** `src/data/articles/batch-2026-12-13-b4.ts` · **Category:** Marketing (blog) · **New**
- **Primary keyword (est.):** how to rank on google (estimated) · **Secondary:** how to rank website on google, SEO for small business, keyword research, on-page SEO, technical SEO, Core Web Vitals, Google Search Console
- **Search intent:** informational / pillar · **Audience:** Small business owners and site owners doing their own SEO
- **SEO title:** How to Rank Your Website on Google: A Practical Guide
- **Meta description:** How to rank your website on Google: how Search works, keyword research, on-page and technical SEO, helpful content, links, local search and measuring progress.
- **Target service:** `/seo`
- **Internal links:** /blog/website-not-showing-on-google, /blog/image-optimization-web, /blog/core-web-vitals-guide, /blog/website-speed-seo, /cloud-hosting, /blog/use-ai-to-write-website-content, /blog/get-recommended-by-chatgpt-and-ai-search, /blog/how-to-get-backlinks, /blog/local-seo-guide, /blog/wordpress-seo-guide, /blog/google-analytics-4-guide, /blog/google-november-2026-core-update, /seo
- **External references:** https://developers.google.com/search/docs/fundamentals/how-search-works, https://developers.google.com/search/docs/essentials, https://developers.google.com/search/docs/essentials/spam-policies, https://developers.google.com/search/docs/appearance/title-link, https://developers.google.com/search/docs/appearance/snippet, https://search.google.com/search-console/about, https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview, https://developers.google.com/search/docs/crawling-indexing/robots/intro, https://developers.google.com/search/docs/appearance/core-web-vitals, https://pagespeed.web.dev/, https://developers.google.com/search/docs/fundamentals/creating-helpful-content, https://developers.google.com/search/docs/appearance/ai-features, https://support.google.com/business/answer/7091, https://developers.google.com/search/docs/fundamentals/do-i-need-seo
- **Fact-check notes:** Quotes from Google's How Search works verified verbatim ('doesn't accept payment to crawl a site more frequently, or rank it higher'; 'doesn't guarantee that it will crawl, index, or serve your page'). 'No one can guarantee a #1 ranking on Google' verified on do-i-need-seo. CWV thresholds LCP 2.5s / INP 200ms / CLS 0.1. Did NOT use the often-cited '4 months to a year' line: it is not on Google's current page. Indexing troubleshooting left to website-not-showing-on-google; WordPress specifics left to wordpress-seo-guide.
- **Open issues:** Links /blog/how-to-get-backlinks (new, another batch) — confirm it ships in the same deploy. Cover search-result card uses a fictional business.

### 20. Local SEO for Small Businesses: Complete Guide

- **URL:** `/blog/local-seo-guide` · **File:** `src/data/articles/legacy/local-seo-guide.ts` · **Category:** Marketing (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** local seo for small business (estimated) · **Secondary:** google business profile guidelines, service area business hide address, NAP consistency, how to get google reviews, FTC fake reviews rule, local citations
- **Search intent:** informational / how-to · **Audience:** Local and service-area small businesses
- **SEO title:** Local SEO for Small Businesses: Complete Guide
- **Meta description:** Local SEO for small businesses: a Google Business Profile that follows Google's rules, consistent NAP, honest reviews, local pages, citations and tracking.
- **Target service:** `/seo`
- **Internal links:** /blog/how-to-rank-on-google, /cloud-hosting, /website-design, /blog/wordpress-seo-guide, /blog/how-to-get-backlinks, /blog/google-analytics-4-guide, /blog/website-speed-seo, /seo
- **External references:** https://support.google.com/business/answer/7091, https://support.google.com/business/answer/3038177, https://support.google.com/contributionpolicy/answer/7400114, https://support.google.com/business/answer/3474122, https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials, https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials, https://developers.google.com/search/docs/essentials/spam-policies, https://developers.google.com/search/docs/appearance/structured-data/local-business
- **Fact-check notes:** Full rewrite. Removed every unsourced statistic from the legacy version (70% of clicks, 2.7x, 42%/35%, 500% near-me growth, review/revenue stats, 'posts expire after 7 days', 'up to 9 additional categories', 'sub-200ms' server claim, Miami city examples). GBP rules verified on answer 3038177 (no unnecessary info in names -> suspension; SABs should hide address; ~2 hours driving; virtual offices ineligible unless staffed; 'as few categories as possible', IS-a test). Google review policy (7400114, 3474122) and FTC rule (announced 2024-08-14, effective 2024-10-21, 16 CFR 465, civil penalties for knowing violators) verified. published kept 2026-06-24, updated 2026-12-13, FAQ h2 id changed to 'faq'. No penalty dollar amount quoted (inflation-adjusted yearly).
- **Open issues:** Existing cover for this slug (if any) is the integrator's; no new scene created since it is not a new article. Apple's business listing tool name not given (Apple has been rebranding it), only 'Apple Maps'.

### 21. How to Get More High-Quality Backlinks

- **URL:** `/blog/how-to-get-backlinks` · **File:** `src/data/articles/batch-2026-12-13-b5.ts` · **Category:** Marketing (blog) · **New**
- **Primary keyword (est.):** how to get backlinks · **Secondary:** high quality backlinks, white hat link building, local backlinks, broken link building, backlink outreach email template, google link spam policy
- **Search intent:** informational · **Audience:** small business owners doing their own SEO
- **SEO title:** How to Get High-Quality Backlinks (White-Hat Guide)
- **Meta description:** How to get high-quality backlinks the white-hat way: what makes a link valuable, Google's link spam rules, eight tactics that work and an outreach template.
- **Target service:** `/seo`
- **Internal links:** /blog/how-to-rank-on-google, /blog/local-seo-guide, /blog/setup-business-email, /blog/website-not-showing-on-google, /seo
- **External references:** https://developers.google.com/search/docs/essentials/spam-policies#link-spam, https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links, https://developers.google.com/search/docs/fundamentals/creating-helpful-content, https://support.google.com/webmasters/answer/9049606, https://support.google.com/business/answer/3038177, https://support.google.com/webmasters/answer/2648487
- **Fact-check notes:** Link spam examples and the rel=sponsored/nofollow allowance quoted from Search Central (fetched 2026-12-13). Links report caveats (sample, 1,000-row cap, no nofollow flag) from GSC help 9049606. Disavow wording follows Google's disavow help. Plan link work matches seo-plans.ts and the screenshot (Starter local directories, Growth manual niche outreach, Elite guest posts/PR).
- **Open issues:** none

### 22. How to Generate Leads Without Paying Angi or HomeAdvisor

- **URL:** `/blog/get-leads-without-angi-or-homeadvisor` · **File:** `src/data/articles/batch-2026-12-13-b5.ts` · **Category:** Marketing (blog) · **New**
- **Primary keyword (est.):** how to get leads without angi · **Secondary:** homeadvisor alternatives, home service leads, google local services ads cost per lead, cleaning business leads, contractor leads without homeadvisor
- **Search intent:** informational / commercial investigation · **Audience:** home-service business owners (cleaning, plumbing, roofing, landscaping, handyman)
- **SEO title:** How to Get Leads Without Angi or HomeAdvisor
- **Meta description:** How home-service businesses can get leads they own: website, Google Business Profile, Local Services Ads, reviews, referrals, Nextdoor and fast follow-up.
- **Target service:** `/cleaning-company-websites`
- **Internal links:** /cleaning-company-websites, /blog/local-seo-guide, /blog/how-to-start-a-cleaning-business, /blog/how-to-rank-on-google, /blog/how-to-get-backlinks, /blog/what-ai-agents-can-do-for-a-small-business, /seo, /ai-agents, /website-design
- **External references:** https://pro.homeadvisor.com/help/faqs, https://ads.google.com/local-services-ads/, https://support.google.com/localservices/answer/7195435, https://support.google.com/contributionpolicy/answer/7400114, https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials, https://business.nextdoor.com/en-us/small-business, https://support.google.com/business/answer/3038177
- **Fact-check notes:** Angi described neutrally from its own pro FAQ (per-lead fee, fees vary by job size, multiple pros per request; HomeAdvisor Pro now Angi Leads per Angi help pages). No Angi lead price quoted (Angi publishes none). Charged-whether-or-not-you-win is from Angi's pro FAQ/terms. LSA facts (weekly budget, pay per valid lead, 20-second missed-call rule, automatic credits within 30 days) from Google's How leads work page. Nextdoor free Business Page verified. ConvoAI facts from ai-agent-plans.ts; Essentials written as $0 included with hosting, never Free.
- **Open issues:** Angi's current pro help center (intercom.help/angi) returned 404s to automated fetches; the facts used come from pro.homeadvisor.com/help/faqs (© 2026 Angi). The FTC press-release URL 404s to curl (bot blocking) but appears in search results as the canonical URL; spot-check in a browser.

### 23. How to Run Facebook Ads for Small Businesses

- **URL:** `/blog/facebook-ads-for-small-business` · **File:** `src/data/articles/batch-2026-12-13-b5.ts` · **Category:** Marketing (blog) · **New**
- **Primary keyword (est.):** facebook ads for small business · **Secondary:** how to run facebook ads, meta ads manager tutorial, meta pixel setup, conversions api, facebook ad campaign objectives, special ad categories, facebook ads budget small business
- **Search intent:** informational (how-to) · **Audience:** small business owners running their own Meta ads
- **SEO title:** How to Run Facebook Ads for Small Business (Step by Step)
- **Meta description:** Step-by-step guide to Facebook ads for small businesses: Ads Manager setup, Pixel and Conversions API, objectives, audiences, budget, creative and measurement.
- **Target service:** `/marketing`
- **Internal links:** /blog/conversion-rate-optimization, /blog/pages-every-small-business-website-needs, /blog/google-analytics-4-guide, /blog/get-your-first-100-customers, /blog/get-leads-without-angi-or-homeadvisor, /ai-agents, /social-media, /marketing
- **External references:** https://www.facebook.com/business/help/1438417719786914, https://www.facebook.com/business/help/952192354843755, https://www.facebook.com/business/help/433493041367251, https://www.facebook.com/business/help/298000447747885, https://www.facebook.com/business/help/567423788405762, https://www.facebook.com/business/help/269269737396981, https://www.facebook.com/business/help/316478108955072
- **Fact-check notes:** Six objectives and descriptions, Pixel steps, CAPI setup options, special ad categories (financial products and services replaced credit; required from Jan 21, 2025 for US), audience restrictions (no age/gender/postal code, no lookalikes/exclusions, expanded radius), ~50 optimization events/week learning-limited threshold and significant-edit list: all from Meta Business Help Center articles retrieved 2026-12-13. No CPC/CPM benchmarks quoted; dashboard numbers exist only in the fictional cover. CTA is accurate: marketing plans = SEO plans and exclude paid ads (marketing/_content.tsx); only Social Pro ($999.95) lists 'Paid ads setup (Meta or Google, setup only)'.
- **Open issues:** Meta help pages render client-side; content was verified through Meta's help-article API, not a browser view. Meta changes UI names often; re-check yearly.

### 24. How to Get Your First 100 Customers

- **URL:** `/blog/get-your-first-100-customers` · **File:** `src/data/articles/batch-2026-12-13-b5.ts` · **Category:** Marketing (blog) · **New**
- **Primary keyword (est.):** how to get your first 100 customers · **Secondary:** how to get first customers for a new business, how to get customers for a small business, referral program for small business, customer acquisition plan
- **Search intent:** informational · **Audience:** new business owners and side-hustlers
- **SEO title:** How to Get Your First 100 Customers
- **Meta description:** A phased playbook for your first 100 customers: 10 from your network, 40 from local partnerships and community, 50 from repeatable channels, with scripts.
- **Target service:** `/website-design`
- **Internal links:** /blog/profitable-business-ideas, /blog/start-a-business-with-500-dollars, /blog/local-seo-guide, /blog/facebook-ads-for-small-business, /blog/how-to-rank-on-google, /blog/get-leads-without-angi-or-homeadvisor, /blog/conversion-rate-optimization, /blog/small-business-website-examples, /website-design, /business-email, /marketing
- **External references:** https://support.google.com/business/answer/3038177, https://www.sba.gov/business-guide/manage-your-business/marketing-sales
- **Fact-check notes:** No case studies, conversion rates or customer counts. Review-incentive and endorsement-disclosure points are stated generally (Google policy / US endorsement rules). Design plan prices from design-plans.ts and the screenshot (Starter from $1,399 one-time, 6 designed pages).
- **Open issues:** none

### 25. Best AI Tools for Small Businesses

- **URL:** `/blog/ai-tools-small-business` · **File:** `src/data/articles/legacy/ai-tools-small-business.ts` · **Category:** AI (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** best ai tools for small business · **Secondary:** ai tools for small business 2027, ai chatbot for small business website, ai meeting notes, ai bookkeeping software, ai automation tools, chatgpt vs claude for business
- **Search intent:** commercial investigation · **Audience:** small business owners choosing AI tools
- **SEO title:** Best AI Tools for Small Businesses in 2027: Prices & Picks
- **Meta description:** The best AI tools for small businesses for 2027, by job: writing, website chat, meeting notes, design, bookkeeping, automation and websites, with prices.
- **Target service:** `/ai-agents`
- **Internal links:** /blog/use-ai-to-write-website-content, /blog/build-an-ai-customer-service-agent, /blog/ai-chatbot-vs-live-chat, /blog/website-photos-with-your-phone, /blog/automate-your-business-with-ai, /tutorials/self-host-n8n-on-a-vps, /automations, /blog/put-your-ai-built-website-online, /blog/how-ai-is-helping-small-businesses, /ai-agents, /hosting
- **External references:** https://openai.com/business/chatgpt-pricing/, https://chatgpt.com/pricing, https://claude.com/pricing, https://workspace.google.com/pricing, https://www.tidio.com/pricing/, https://www.intercom.com/pricing, https://otter.ai/pricing, https://fireflies.ai/pricing, https://www.canva.com/pricing/, https://www.adobe.com/express/pricing, https://quickbooks.intuit.com/pricing/, https://www.xero.com/us/pricing-plans/, https://zapier.com/pricing, https://www.make.com/en/pricing, https://github.com/features/copilot/plans, https://lovable.dev/pricing
- **Fact-check notes:** Slug and published kept; updated 2026-12-13. Prices are regular list prices read from vendor pricing pages on 2026-12-13 (intro promos not quoted). Removed old unverified table (Drift, ChatBot.com, ConvoAI '$29+', Jasper etc.) and the invented '12x ROI'/'three people' claims. ConvoAI disclosed as our product; Essentials $0 with hosting (65 replies/2 weeks), Pro $49/mo or $468/yr from ai-agent-plans.ts. Training/data statements only where the vendor page says so.
- **Open issues:** Canva pricing page blocked automated access: no Canva price quoted (text says so). Fireflies price is from its help guide, not the pricing page. Make paid price omitted (ambiguous on page). Google Workspace Business Starter shown as $7/user/mo as listed; the page also shows a flexible/annual toggle. Re-verify all prices before any 2027 refresh. Existing cover for this legacy slug (if any) unchanged.

### 26. How to Build an AI Customer Service Agent

- **URL:** `/blog/build-an-ai-customer-service-agent` · **File:** `src/data/articles/batch-2026-12-13-b6.ts` · **Category:** AI (blog) · **New**
- **Primary keyword (est.):** how to build an ai customer service agent (estimated) · **Secondary:** ai customer service agent, ai agent for customer support, rag chatbot, ai chatbot human handoff, chatbot disclosure law
- **Search intent:** informational / how-to with commercial investigation · **Audience:** Small business owners and operators considering an AI support agent
- **SEO title:** How to Build an AI Customer Service Agent (2026 Guide)
- **Meta description:** Build an AI customer service agent that helps instead of frustrating: scope, knowledge base, build vs buy, guardrails, human handoff, disclosure and metrics.
- **Target service:** `/ai-agents`
- **Internal links:** /blog/ai-chatbot-vs-live-chat, /blog/write-the-answers-your-ai-assistant-gives, /blog/ai-tools-small-business, /blog/gdpr-website-compliance, /blog/ai-receptionist-for-small-business, /blog/automate-your-business-with-ai, /ai-agents
- **External references:** https://genai.owasp.org/llm-top-10/, https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do, https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=201720180SB1001, https://artificialintelligenceact.eu/article/50/
- **Fact-check notes:** ConvoAI tiers/prices from src/data/ai-agent-plans.ts (Essentials $0 with hosting, never called Free; Pro $49/mo or $468/yr; Enterprise custom; CallFlow quoted); ConvoAI disclosed as our product. SB 1001 scope (intent to mislead to incentivize sale/influence vote, in force July 2019). EU AI Act Art. 50(1) chatbot disclosure applies from 2 Aug 2026, not delayed by Digital Omnibus (Ropes & Gray, Goodwin, Morgan Lewis). OWASP LLM Top 10 2025 (LLM01 Prompt Injection, LLM09 Misinformation). Moffatt v. Air Canada 2024 BCCRT 149 linked to the tribunal decision. RAG code is an explicitly labelled outline with placeholder functions (no vendor SDK syntax to go stale). No invented statistics.
- **Open issues:** leginfo.legislature.ca.gov returns 403 to automated fetches (bot blocking); URL is the standard bill page but was not opened in a browser.

### 27. How to Automate Your Business With AI

- **URL:** `/blog/automate-your-business-with-ai` · **File:** `src/data/articles/batch-2026-12-13-b6.ts` · **Category:** AI (blog) · **New**
- **Primary keyword (est.):** how to automate your business with ai (estimated) · **Secondary:** ai automation for small business, business automation, zapier vs make vs n8n, workflow automation ai, what business tasks can ai automate
- **Search intent:** informational / how-to with commercial investigation · **Audience:** Small business owners drowning in repetitive admin
- **SEO title:** How to Automate Your Business With AI: A Practical Plan
- **Meta description:** A practical plan to automate your business with AI: audit repetitive tasks, map automations by department, compare Zapier, Make and n8n, and start small safely.
- **Target service:** `/automations`
- **Internal links:** /blog/build-an-ai-customer-service-agent, /tutorials/self-host-n8n-on-a-vps, /blog/gdpr-website-compliance, /automations
- **External references:** https://zapier.com/pricing, https://www.make.com/en/pricing, https://n8n.io/pricing/
- **Fact-check notes:** Pricing read from vendor pages 2026-12-13: Zapier Free 100 tasks/mo two-step Zaps, Pro from $19.99/mo billed annually (750 tasks); Make Free 1,000 credits/mo, 2 active scenarios, 15-min interval, Core listed $12/mo for 10,000 credits; n8n Cloud Starter EUR20/mo and Pro EUR50/mo billed annually (2.5K / 10K executions), Community Edition self-hosted on GitHub. /automations wording from src/app/(en)/automations/_content.ts + capture (free mapping call, custom quote, no per-task/per-run pricing, run history/retries/alerts, customer owns + can export workflows); kept the 'removes human error, not every failure' distinction. Disclosed as our service.
- **Open issues:** Make's page did not make clear whether $12 is the annual-billing or monthly price (text says 'Save 25%'); article says 'listed at'. make.com returns 403 to curl (bot blocking). Only 4 internal links; could add more sibling links once other batch articles exist.

### 28. How to Protect Your Website From Hackers

- **URL:** `/blog/website-security-checklist` · **File:** `src/data/articles/legacy/website-security-checklist.ts` · **Category:** Security (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** how to protect your website from hackers (estimated) · **Secondary:** website security checklist, how do websites get hacked, small business website security, 3-2-1 backup website, owasp top 10 2025
- **Search intent:** informational / checklist · **Audience:** Small business site owners, mostly WordPress
- **SEO title:** How to Protect Your Website From Hackers: Checklist
- **Meta description:** How websites really get hacked, and a layered checklist to stop it: updates, 2FA, least privilege, 3-2-1 backups, WAF, SSL, malware scans and an incident plan.
- **Target service:** `/hosting`
- **Internal links:** /blog/how-to-spot-phishing-emails, /blog/brute-force-attacks, /blog/password-manager-for-small-business, /blog/two-factor-authentication, /tutorials/harden-wordpress-login, /blog/website-backup-strategy, /tutorials/restore-a-backup, /blog/ssl-certificate-explained, /blog/stop-ddos-attacks, /blog/malware-scanning-tools, /daily-backups, /free-ssl, /hosting, /blog/website-hacked-recovery, /blog/wordpress-security-guide
- **External references:** https://top10.owasp.org/2025, https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/, https://www.cisa.gov/MFA, https://developer.wordpress.org/advanced-administration/security/hardening/
- **Fact-check notes:** Slug and published kept; updated 2026-12-13. Removed the old unsourced '39 seconds' / '30,000 sites a day' figures. OWASP Top 10:2025 categories verified on top10.owasp.org. Patchstack 2026 whitepaper: 11,334 new vulns in 2025, 91% plugins / 9% themes / 6 core, 46% unpatched at disclosure, 5h median to mass exploitation (heavily exploited). Serverlys claims limited to the hosting card (FREE Auto SSL, FREE Daily Backups, Auto Website Updates, CloudFlare/Railgun); no WAF, malware scanner or backup retention claimed for Serverlys.
- **Open issues:** 15 internal links, above the brief's 4-8 guideline; it is a hub checklist so they are contextual, but the integrator may trim.

### 29. How to Create a Professional Business Email

- **URL:** `/blog/setup-business-email` · **File:** `src/data/articles/legacy/setup-business-email.ts` · **Category:** Getting started (blog) · **Improved existing (slug kept)**
- **Primary keyword (est.):** how to create a professional business email (estimated) · **Secondary:** business email setup, professional email address, business email cost, google workspace vs microsoft 365 email, gmail yahoo sender requirements
- **Search intent:** informational / how-to with commercial investigation · **Audience:** New business owners setting up email on their domain
- **SEO title:** How to Create a Professional Business Email (2026)
- **Meta description:** Create a professional business email on your own domain: compare the options and prices, set it up step by step, add SPF, DKIM and DMARC, and pick good names.
- **Target service:** `/business-email`
- **Internal links:** /register-domain, /blog/how-to-choose-a-domain-name, /business-email, /blog/cpanel-beginners-guide, /tutorials/create-an-email-account, /tutorials/connect-google-workspace-or-microsoft-365, /tutorials/set-up-email-forwarding, /blog/email-security-spf-dkim-dmarc, /tutorials/set-up-dkim, /tutorials/set-up-dmarc, /blog/why-are-my-emails-going-to-spam, /blog/two-factor-authentication, /tutorials/email-deliverability
- **External references:** https://workspace.google.com/pricing, https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates-FAQ, https://support.google.com/a/answer/81126, https://senders.yahooinc.com/best-practices/, https://support.google.com/mail/answer/16604719
- **Fact-check notes:** Slug, category and published kept; updated 2026-12-13. Serverlys email plans from business-email/page.tsx (Essentials $5.95/2 accts/35 GB, Business Plus $7.95/5/45 GB, Enterprise Pro $14.95/20/60 GB, billed monthly, $2.95 setup; mail.serverlys.com IMAP 993, SMTP 465/587). Google Workspace Business Starter $7/user/mo annual from the pricing page (a new-customer promo also shown was not quoted). Gmail + Yahoo sender rules verified on their own pages. Google ending POP fetch + Gmailify verified on Google help page. Dropped the old '$60-$180/year saving' claim.
- **Open issues:** Microsoft 365 price (~$7 Business Basic after the July 1 2026 increase) comes from consistent press coverage + Microsoft's FAQ headline; microsoft.com refused automated fetches, so the article says 'around' - please eyeball microsoft.com. The article says cPanel hosting can include mailboxes (consistent with the create-an-email-account tutorial: 'Every Serverlys hosting plan can create these inboxes'), but the hosting card does not list email accounts; Edgar should confirm mailbox limits on hosting plans.

### 30. How to Self-Host n8n on a VPS: Complete Installation Guide

- **URL:** `/tutorials/self-host-n8n-on-a-vps` · **File:** `src/data/tutorials/servers.ts` · **Category:** Servers & VPS (tutorial) · **New**
- **Primary keyword (est.):** self-host n8n on a vps (estimated) · **Secondary:** n8n docker compose, install n8n ubuntu, n8n self hosted https, n8n traefik, backup n8n docker volume
- **Search intent:** informational / step-by-step technical · **Audience:** Technically curious owners and freelancers with a VPS
- **SEO title:** How to Self-Host n8n on a VPS: Complete Installation Guide
- **Meta description:** Run your own n8n automation server on an Ubuntu VPS with Docker Compose and automatic HTTPS, then back it up and keep it updated.
- **Target service:** `/automations`
- **Internal links:** /vps-hosting, /automations, /tutorials/add-a-or-cname-record, /tutorials/lower-ttl-before-migration, /tutorials/restore-a-backup
- **External references:** https://docs.n8n.io/deploy/host-n8n/install-options/use-a-cloud-provider/use-docker-compose, https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore, https://docs.docker.com/engine/install/ubuntu/, https://docs.docker.com/engine/network/packet-filtering-firewalls/
- **Fact-check notes:** 18 steps, each with where + check. compose.yaml and .env copied exactly from n8n's official Docker Compose guide (n8n-docs repo, read 2026-12-13): Traefik + n8nio/n8n, 127.0.0.1:5678, n8n_data -> /home/node/.n8n, traefik_data -> /letsencrypt, ./local-files -> /files, N8N_HOST/N8N_PROTOCOL/N8N_WEBHOOK_URL/GENERIC_TIMEZONE/TZ. N8N_WEBHOOK_URL needs n8n >= 2.30.0; latest release is n8n@3.5.6 (2026-12-10). Docker install commands verbatim from docs.docker.com (deb822 docker.sources). Update commands from n8n docs; backup approach per n8n backup doc (stop n8n, copy the .n8n folder/volume incl. encryption key). sshd drop-in named 01- because sshd keeps the first value read. Serverlys VPS stated as coming soon. New category 'Servers & VPS' added to types.ts union, index-ui.tsx DOT/BG/LABEL maps + Motif case, index.ts import/all/ORDER; 17 new glossary keys. /tutorials and /tutorials/self-host-n8n-on-a-vps return 200 on localhost:3077.
- **Open issues:** External refs are in the source comment, not rendered (the Tutorial type has no references field). n8n UI labels in the webhook step (Create workflow, Add first step) are from current n8n but may shift between versions. /tutorials page.tsx sub-copy still lists 'Domains, DNS, email, WordPress, security and recovery' - not in my file list, integrator may add 'servers'. The tutorial was not executed on a live VPS.


## Content cluster map

Pillar → supporting articles → commercial page. All links below exist in the article bodies (verified by the audit script). Related-posts modules also link same-category posts automatically.

| Cluster | Pillar | Supporting (this program, plus existing) | Commercial page |
|---|---|---|---|
| Web Hosting | what-is-web-hosting | shared-hosting-vs-vps, web-hosting-cost-2026 · existing: shared-cloud-vps-or-dedicated, domain-vs-hosting, how-to-read-hosting-renewal-pricing, how-much-hosting-do-you-need | /hosting, /web-hosting-renewal-prices |
| Domains | how-to-choose-a-domain-name | tld-comparison-guide, how-to-get-a-free-domain-name · existing: how-to-check-if-a-domain-name-is-good, why-your-brand-name-matters, domain-name-generators | /domain-name, /tld |
| WordPress | how-to-create-a-wordpress-website | must-have-wordpress-plugins, speed-up-wordpress · existing: install-wordpress-guide, build-website-from-scratch, wordpress-maintenance-routine · tutorials: log-in-to-cpanel, wordpress-fast-on-day-one, harden-wordpress-login | /wordpress-hosting |
| Website Development | website-cost-guide | why-your-business-needs-a-website, small-business-website-examples · existing: pages-every-small-business-website-needs, freelancer-vs-agency | /website-design, /website-design/industries |
| E-commerce | online-store-setup-guide | woocommerce-vs-shopify, best-products-to-sell-online · existing: online-store-pre-launch-checklist, return-and-refund-policy-online-store, write-product-descriptions-that-sell | /ecommerce-hosting |
| Business Growth | profitable-business-ideas | start-a-business-with-500-dollars, how-to-start-a-cleaning-business | /start, /website-design, /cleaning-company-websites |
| SEO | how-to-rank-on-google | local-seo-guide, how-to-get-backlinks · existing: website-not-showing-on-google, wordpress-seo-guide | /seo |
| Digital Marketing | get-your-first-100-customers | facebook-ads-for-small-business, get-leads-without-angi-or-homeadvisor | /marketing, /social-media |
| AI & Automation | ai-tools-small-business | build-an-ai-customer-service-agent, automate-your-business-with-ai · existing: ai-chatbot-vs-live-chat, ai-receptionist-for-small-business, how-ai-is-helping-small-businesses | /ai-agents, /automations |
| VPS & Servers | shared-hosting-vs-vps | tutorial self-host-n8n-on-a-vps · existing: can-i-host-my-own-website | /vps-hosting (coming soon), /automations |
| Website Security | website-security-checklist | existing: wordpress-security-guide, website-hacked-recovery, two-factor-authentication, brute-force-attacks | /daily-backups, /free-ssl, /hosting |
| Business Email | setup-business-email | existing: email-security-spf-dkim-dmarc, why-are-my-emails-going-to-spam · tutorials: create-an-email-account, set-up-dkim, set-up-dmarc | /business-email |

Cross-cluster bridges: start-a-business-with-500-dollars → hosting + email; how-to-start-a-cleaning-business → local-seo-guide + get-leads-without-angi-or-homeadvisor; get-leads-without-angi-or-homeadvisor → /ai-agents; automate-your-business-with-ai → n8n tutorial.

## Site changes made for this program

- `image` block type for articles (`src/data/articles/types.ts`, rendered as `<figure>` with next/image, lazy, fixed size so no layout shift).
- Auto table of contents from h2s on every article with 4 or more sections (native `<details>`, no client JS).
- Blog categories **Marketing** and **Business** added; `local-seo-guide` moved to Marketing; `what-is-web-hosting` moved to Hosting.
- Tutorial category **Servers & VPS** + 17 glossary terms; tutorials index intro mentions servers.
- 11 plan screenshots in `public/blog/plans/` (captured 2026-12-13 from serverlys.com with the Christmas sale switched off). Re-capture when prices change.
- 16 coded cover mockups (`scripts/blog-cover-mockups/scenes-b1..b6.mjs`), credited in `public/blog/covers/CREDITS.txt`.
- `scripts/audit-content-program.ts`: re-runnable audit.

## Decisions / checks for Edgar before publishing

1. **Hosting + email:** the email article says cPanel hosting plans can create mailboxes (matches the existing tutorial), but the plan card doesn't list email accounts. Confirm how many mailboxes hosting includes.
2. **Stale competitor prices:** `src/data/competitor-pricing.ts` (read 2026-10-26) no longer matches rivals' pages, so `/web-hosting-renewal-prices` shows October figures. The cost article uses fresh 2026-12-13 figures instead.
3. **.co** is sold in WHMCS but missing from `tld-catalog.ts` and has no `/tld/co` page.
4. **/cleaning-company-websites** is Miami-targeted, which conflicts with the global-brand SEO decision.
5. **Prices to recheck in a browser** (sites blocked scripted reads): Microsoft 365 Business Basic, Canva, Make, GoDaddy/Namecheap (left out of the cost article), CPSC/FTC/California links.
6. **Year-bound wording:** small-business-website-examples mentions holiday homepage details; woocommerce-vs-shopify seoTitle ends "(Dec 2026)". Review annually.
7. **Slugs kept with old years:** `web-hosting-cost-2026` now carries the 2027 title. Keeping the ranking URL was deliberate; renaming would need a 301.
8. **Ship together:** several posts cross-link (e.g. how-to-get-backlinks, how-to-rank-on-google, profitable-business-ideas, the n8n tutorial), so publish all 30 in one release.
9. **Not measured:** Lighthouse scores for the new pages were not run (needs a production build). Changes add no client JS; images are lazy and sized.
