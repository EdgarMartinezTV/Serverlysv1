import { ProductHero } from "@/components/sections/product-hero";
import { ShowcaseSplit } from "@/components/sections/showcase-split";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { ProductFit } from "@/components/sections/product-fit";
import { Migration } from "@/components/sections/migration";
import { FaqSection } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { DealPlans } from "@/components/home/deal-plans";
import { BlackFridayProductHero } from "@/components/sections/black-friday-product-hero";
import { JsonLd } from "@/components/ui/json-ld";
import { HostingConsole } from "@/components/product-ui/live/hosting-console";
import { HostingMock, DomainMock } from "@/components/product-ui/mocks";
import { billing } from "@/data/company";
import { blackFridayActive, groupById, formatPrice } from "@/data/pricing";
import { faqsFor } from "@/data/faqs";
import { pageMetadata, faqGraph, productGraph } from "@/lib/seo";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { t as tx } from "@/i18n/t";

const PATH = "/hosting";
const DESCRIPTION =
  "Cloud, WordPress and ecommerce hosting on one stack, with free migration, daily backups and the renewal price published beside the first-year price.";

const cloud = groupById("cloud");
const prices = cloud?.plans.map((p) => p.monthly) ?? [0];

export const metadata = pageMetadata({
  title: `Web Hosting for Small Business from ${formatPrice(Math.min(...prices))}/mo | Serverlys`,
  description: DESCRIPTION,
  path: PATH,
});

/** Hosting hub. Routes to the specific product, and sells the shared stack. */
export default function HostingPage() {
  const faqs = [...faqsFor(PATH), ...faqsFor("/cloud-hosting")];

  return (
    <>
      <JsonLd
        data={productGraph({
          name: "Serverlys Web Hosting",
          description: DESCRIPTION,
          path: PATH,
          lowPrice: Math.min(...prices),
          highPrice: Math.max(...prices),
          offerCount: prices.length,
        })}
      />
      <JsonLd data={faqGraph(faqs, "/hosting")} />

      {/* 2026-12-05: while the sale runs, the page opens on the deal (same hero as /cloud-hosting). */}
      {blackFridayActive() ? (
        <BlackFridayProductHero
          id="hosting-bf-hero"
          groupId="cloud"
          headline={tx("Web hosting for small business")}
          bullets={tx(["Cloud, WordPress and WooCommerce plans on one fast stack", "Unlimited NVMe storage and daily backups", "Free migration and a free AI website chat"])}
          ctaHref="#plans"
        />
      ) : (
      <ProductHero
        eyebrow={tx("Web hosting")}
        title={tx("Web hosting for small business, on one fast stack.")}
        lede={tx("Cloud, WordPress and ecommerce hosting share the same infrastructure. What differs is how it is tuned and who maintains it — not whether you get the fast disks.")}
        breadcrumb={[{ name: "Home", href: "/" }, { name: "Hosting" }]}
        specs={[
          { label: "From", value: `${formatPrice(Math.min(...prices))}/mo` },
          { label: "Storage", value: "Unlimited NVMe" },
          { label: "Migration", value: "Free" },
          { label: "Backups", value: "Daily" },
        ]}
        primary={{ label: "Compare plans", href: "#plans" }}
        secondary={{ label: "Talk to an expert", href: billing.sales }}
        visual={<HostingConsole />}
      />
      )}

      <ProductFit />

      <ShowcaseSplit
        id="panel"
        eyebrow={tx("The panel")}
        title={tx("Everything for a site, in one place")}
        body={tx("Sites, domains, mailboxes, agents and automations sit in the same control panel. No separate logins, no reconciling two billing accounts.")}
        points={[
          { label: "cPanel underneath", detail: "The control panel you already know, not a bespoke one to learn.", icon: "wrench" },
          { label: "One bill", detail: "Hosting, domains and AI on a single invoice.", icon: "book" },
          { label: "Restores without a ticket", detail: "Roll a site back yourself, at no cost.", icon: "shield" },
        ]}
        cta={{ label: "See cloud hosting", href: "/cloud-hosting" }}
        visual={<HostingMock />}
        side="right"
        surface="subtle"
        bleed
      />

      <FeatureGrid
        eyebrow={tx("Included")}
        title={tx("The things some hosts charge extra for")}
        lede={tx("Tiers differ by resources, not by whether the cache works.")}
        surface="light"
        columns={3}
        items={[
          { label: "Free migration", detail: "Site, database and email moved to staging before DNS changes.", icon: "compass" },
          { label: "Daily backups", detail: "Taken nightly and kept ready. Restores cost nothing.", icon: "shield" },
          { label: "Free SSL", detail: "Issued and renewed automatically, on every domain.", icon: "shield" },
          { label: "LiteSpeed cache", detail: "Configured at server level before you arrive.", icon: "bolt" },
          { label: "NVMe storage", detail: "Unlimited, not a tiered allowance.", icon: "server" },
          { label: "Unmetered transfer", detail: "No per-gigabyte overage when traffic spikes.", icon: "gauge" },
        ]}
      />

      <ShowcaseSplit
        id="domains"
        eyebrow={tx("Domains")}
        title={tx("The name is part of the plan")}
        body={tx("Annual plans include a free domain for the first year, and WHOIS privacy is free on everything we register. DNS management is included rather than sold separately.")}
        cta={{ label: "Search domains", href: "/register-domain" }}
        visual={<DomainMock />}
        side="left"
        surface="light"
      />

      <DealPlans />
      <Migration />
      <FaqSection items={tx(faqs)} />
      {/* This page owns an id="plans" section, so the closing CTA scrolls
          there rather than leaving for the homepage. */}
      <FinalCta plansHref="#plans" />
      <PageBreadcrumbs trail={[{ name: "Home", path: "/" }, { name: "Hosting", path: PATH }]} />
    </>
  );
}
