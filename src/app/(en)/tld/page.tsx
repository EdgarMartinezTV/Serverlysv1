import { SaleBar } from "@/components/campaign/sale-bar";
import Link from "next/link";
import { Band } from "../hosting/_components/band";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { breadcrumbGraph, faqGraph, pageMetadata } from "@/lib/seo";
import { FaqSection } from "@/components/sections/faq";
import type { Faq } from "@/data/faqs";
import { breadcrumbTrail } from "@/data/routes";
import { billing } from "@/data/company";
import { formatPrice } from "@/data/pricing";
import { PRICES_AS_OF, tldCatalog } from "@/data/tld-catalog";
import { liveCatalog } from "@/lib/domains/catalog-live";

const PATH = "/tld";

export const metadata = pageMetadata({
  title: "Domain Extensions and Prices: .com, .io, .shop | Serverlys",
  description: `Every domain extension Serverlys sells, from .com to .io, with first-year and renewal prices side by side. ${tldCatalog.length} extensions.`,
  path: PATH,
});

/**
 * The domain-extension index (hostinger.com's equivalent is its domain
 * extensions list). Links every /tld/<ext> page and shows register and renewal
 * prices together, which is the comparison people come here to make.
 */
/**
 * 2026-12-11: sections after the price table follow hostinger.com/tld's order
 * (what the ending says → what is included → guides → free tools → FAQ →
 * closing CTA). Their single-extension promo band is deliberately not copied.
 * Every claim below is one the domain pages already make (WHMCS + RC facts).
 */
const GROUPS = [
  { title: "Classic endings", body: "The ones people type without thinking. Safe for any business.", slugs: ["com", "net", "org", "info", "biz", "name"] },
  { title: "Say what you do", body: "Newer endings that tell visitors what the site is before they click.", slugs: ["shop", "store", "online", "site", "website", "blog", "design", "pro", "club", "social"] },
  { title: "Tech and start-ups", body: "Short, modern endings popular with software and online products.", slugs: ["io", "cloud", "host", "xyz", "live", "rocks"] },
  { title: "Country and region", body: "Show customers where you are. Some have residency rules, listed on each page.", slugs: ["eu", "us", "me", "tv"] },
] as const;

const INCLUDED = [
  { title: "Free WHOIS privacy", body: "Your contact details stay out of public lookups on every extension whose registry allows it." },
  { title: "DNS management", body: "Point the name at your website or email from the client area, with no separate DNS service to pay for." },
  { title: "Renewal price shown first", body: "Every extension on this page lists the renewal price beside the first-year price." },
  { title: "Free domain with yearly hosting", body: "Yearly hosting plans include a .com, .net, .org or .info free for the first year." },
] as const;

const GUIDES = [
  { href: "/blog/how-to-check-if-a-domain-name-is-good", title: "How to check if a domain name is good: 10 checks before you buy" },
  { href: "/blog/what-happens-when-a-domain-expires", title: "What happens when a domain expires (and how to get it back)" },
  { href: "/blog/whois-privacy-protection", title: "WHOIS privacy: why you should hide your domain details" },
] as const;

const TOOLS = [
  { href: "/domain-name", title: "Domain name search", body: "Check if a name is free on any extension." },
  { href: "/whois-lookup", title: "WHOIS lookup", body: "See who owns a domain and when it expires." },
  { href: "/dns-propagation-checker", title: "DNS checker", body: "Check whether a DNS change has reached the world." },
  { href: "/transfer-domain", title: "Domain transfer", body: "Move a domain you own to Serverlys." },
] as const;

const FAQS: Faq[] = [
  { question: "What is a TLD?", answer: "A top-level domain (TLD) is the ending of a domain name, the part after the last dot: .com in serverlys.com. It is also called a domain extension.", scopes: [PATH] },
  { question: "What is the difference between a gTLD and a ccTLD?", answer: "A generic TLD (gTLD) such as .com, .shop or .io is open to anyone, anywhere. A country-code TLD (ccTLD) such as .eu or .us belongs to a country or region, and some have rules about who may register one.", scopes: [PATH] },
  { question: "Which domain extension should I choose?", answer: "If the .com of your name is free, it is usually the safest choice because it is what people type by default. If it is taken, pick an ending that says what you do (.shop, .store) or where you are (.eu, .us), and keep it short and easy to say.", scopes: [PATH] },
  { question: "Does the domain extension affect SEO?", answer: "Google treats generic extensions the same way, so .shop or .online is not ranked lower than .com. Country endings tell Google which country a site is aimed at, which helps there and can limit you elsewhere.", scopes: [PATH] },
  { question: "Why is the renewal price different from the first-year price?", answer: "Registries often discount the first year of newer extensions, then charge their standard price from the second year. That is why this page shows both prices side by side.", scopes: [PATH] },
  { question: "Can I register the same name on more than one extension?", answer: "Yes. Many businesses register their .com plus one or two other endings and point them all at one website, so nobody else can take them.", scopes: [PATH] },
  { question: "Do some extensions have rules about who can register?", answer: "Yes. Some country endings require you to live in, be a citizen of, or have a business in that country or region. .eu, for example, is limited to the EU, Iceland, Liechtenstein and Norway. Each extension page lists its rules.", scopes: [PATH] },
  { question: "Can I transfer a domain with any extension to Serverlys?", answer: "Most extensions can be transferred. Under ICANN rules a generic domain must usually be at least 60 days old, and unlocked with an authorisation (EPP) code from your current registrar.", scopes: [PATH] },
];

// Rendered per request so prices are the live WHMCS ones (see lib/domains/catalog-live).
export const dynamic = "force-dynamic";

export default async function TldIndexPage() {
  const SORTED = (await liveCatalog()).sort((a, b) => a.slug.localeCompare(b.slug));
  return (
    <>
      <JsonLd data={breadcrumbGraph(breadcrumbTrail(PATH))} />
      <JsonLd data={faqGraph(FAQS, PATH)} />

      <Band tone="dark" labelledBy="tld-index-heading">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 id="tld-index-heading" className="display-lg text-white">
            Every domain extension in one place
          </h1>
          <p className="mx-auto mt-5 max-w-[60ch] text-body-lg text-fg-on-dark-secondary">
            All {tldCatalog.length} extensions we sell, with the first-year price and the renewal price
            side by side.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href={billing.registerDomain}>Search for a domain</Button>
          </div>
        </div>
      </Band>

      {/* Free domain with yearly hosting (nothing renders after the sale). */}
      <SaleBar kind="domain" />

      <Band labelledBy="tld-index-list">
        <h2 id="tld-index-list" className="display-md mb-8 text-center text-fg">
          Compare domain extension prices
        </h2>
        <div className="mx-auto max-w-[960px] overflow-x-auto rounded-2xl ring-1 ring-line">
          <table className="w-full min-w-[520px] border-collapse text-left text-body">
            <thead className="bg-canvas-secondary text-small text-fg">
              <tr>
                <th scope="col" className="p-4 font-semibold">Extension</th>
                <th scope="col" className="p-4 font-semibold">Best for</th>
                <th scope="col" className="p-4 text-right font-semibold">First year</th>
                <th scope="col" className="p-4 text-right font-semibold">Renewal</th>
              </tr>
            </thead>
            <tbody>
              {SORTED.map((t) => (
                <tr key={t.slug} className="border-t border-line">
                  <th scope="row" className="p-4 font-semibold">
                    <Link href={`/tld/${t.slug}`} className="inline-flex min-h-6 min-w-6 items-center text-primary hover:underline">
                      .{t.slug}
                    </Link>
                  </th>
                  <td className="p-4 text-small text-fg-secondary">{t.forWhom}</td>
                  <td className="p-4 text-right text-fg">{formatPrice(t.register)}</td>
                  <td className="p-4 text-right text-fg">{formatPrice(t.renew)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-4 max-w-[960px] text-small text-fg-secondary">
          Yearly prices in USD from the store as of {PRICES_AS_OF}. Premium names are priced by the registry
          and marked at checkout.
        </p>
      </Band>

      <Band tone="subtle" labelledBy="tld-groups">
        <div className="mx-auto max-w-[1100px]">
          <h2 id="tld-groups" className="display-md text-center text-fg">Your ending says something about your site</h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-body-lg text-fg-secondary">Pick the one that tells visitors who you are before they read a word.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {GROUPS.map((g) => {
              const have = g.slugs.filter((slug) => SORTED.some((t) => t.slug === slug));
              return (
                <div key={g.title} className="rounded-2xl bg-white p-7 ring-1 ring-line">
                  <h3 className="text-h4 font-semibold text-fg">{g.title}</h3>
                  <p className="mt-2 text-body text-fg-secondary">{g.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {have.map((slug) => (
                      <li key={slug}>
                        <Link href={`/tld/${slug}`} className="inline-flex min-h-9 items-center rounded-full bg-canvas-secondary px-3.5 text-small font-semibold text-primary hover:bg-brand-50">.{slug}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Band>

      <Band labelledBy="tld-included">
        <div className="mx-auto max-w-[1100px]">
          <h2 id="tld-included" className="display-md text-center text-fg">Included with every domain</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((it) => (
              <li key={it.title} className="rounded-2xl bg-canvas-secondary p-6">
                <h3 className="text-body-lg font-semibold text-fg">{it.title}</h3>
                <p className="mt-2 text-small text-fg-secondary">{it.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band tone="subtle" labelledBy="tld-guides">
        <div className="mx-auto max-w-[1100px]">
          <h2 id="tld-guides" className="display-md text-center text-fg">Domain guides to help you go further</h2>
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {GUIDES.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="flex h-full flex-col rounded-2xl bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-md">
                  <span className="text-caption font-semibold uppercase tracking-[0.12em] text-primary">Guide</span>
                  <h3 className="mt-3 text-body-lg font-semibold text-fg">{g.title}</h3>
                  <span className="mt-auto pt-5 text-small font-semibold text-primary">Read the guide →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band labelledBy="tld-tools">
        <div className="mx-auto max-w-[1100px]">
          <h2 id="tld-tools" className="display-md text-center text-fg">Try more free domain tools</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="flex h-full flex-col rounded-2xl p-6 ring-1 ring-line transition-colors hover:bg-canvas-secondary">
                  <span className="text-body-lg font-semibold text-fg">{t.title}</span>
                  <span className="mt-2 text-small text-fg-secondary">{t.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <FaqSection items={FAQS} title="Domain extension FAQs" surface="subtle" />

      <Band tone="dark" labelledBy="tld-cta">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 id="tld-cta" className="display-md text-white">Found the right ending?</h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-body-lg text-fg-on-dark-secondary">Search your name and see every extension it is free on, with the renewal price shown before you pay.</p>
          <div className="mt-8 flex justify-center">
            <Button href={billing.registerDomain}>Search for a domain</Button>
          </div>
        </div>
      </Band>

      <PageBreadcrumbs trail={breadcrumbTrail(PATH)} />
    </>
  );
}
