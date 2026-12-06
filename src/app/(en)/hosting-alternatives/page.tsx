import Image from "next/image";
import Link from "next/link";
import { SaleBar } from "@/components/campaign/sale-bar";
import { DealPlans } from "@/components/home/deal-plans";
import { PageBreadcrumbs } from "@/components/ui/page-breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { RivalTabs } from "./_components/rival-tabs";
import * as Hostinger from "../hostinger-alternative/_compare";
import * as GoDaddy from "../godaddy-alternative/_compare";
import * as Bluehost from "../bluehost-alternative/_compare";
import * as SiteGround from "../siteground-alternative/_compare";
import * as Namecheap from "../namecheap-alternative/_compare";
import * as Wix from "../wix-alternative/_compare";
import * as Squarespace from "../squarespace-alternative/_compare";

const PATH = "/hosting-alternatives";

export const metadata = pageMetadata({
  title: "Hosting Alternatives: Serverlys vs Hostinger, GoDaddy & More",
  description:
    "Serverlys compared head to head with Hostinger, GoDaddy, Bluehost, SiteGround, Namecheap, Wix and Squarespace: prices, renewals, migration, backups and support, with dated, sourced figures.",
  path: PATH,
});

/**
 * /hosting-alternatives — rebuilt 2026-12-06 to the structure of
 * hostinger.com/compare/hostinger-vs-godaddy (Edgar: "exactly like this"):
 *
 *   dark centred hero → 3 feature cards → head-to-head table with the
 *   highlighted own column → (testimonial) → quote cards → plans →
 *   dark money-back band → "other providers" pills.
 *
 * Differences, on purpose:
 * - Hostinger's page is one rival; this hub switches between all seven named
 *   comparisons (RivalTabs). Every row comes from that rival page's own
 *   `_compare.tsx`, so the figures, source dates and wording are the ones
 *   already published there — never retyped here.
 * - No testimonial and no "industry leaders" quotes: we have no reviews to
 *   show (scripts/check-reviews.mjs). The quote-card band carries the six
 *   questions to ask any host, each with our own answer.
 * - No rival logos, colours or wordmarks (rule 4 on every rival page): rival
 *   columns are headed with the plain name.
 * - No uptime percentage anywhere (unverified; see data/navigation.ts).
 */

const RIVALS = [
  { slug: "hostinger", name: "Hostinger", href: "/hostinger-alternative", date: Hostinger.SOURCE_LABEL, rows: Hostinger.ROWS.map((r) => ({ label: r.label, us: r.serverlys, them: r.hostinger })) },
  { slug: "godaddy", name: "GoDaddy", href: "/godaddy-alternative", date: GoDaddy.SOURCE_LABEL, rows: GoDaddy.ROWS.map((r) => ({ label: r.label, us: r.serverlys, them: r.godaddy })) },
  { slug: "bluehost", name: "Bluehost", href: "/bluehost-alternative", date: Bluehost.SOURCE_LABEL, rows: Bluehost.ROWS.map((r) => ({ label: r.label, us: r.serverlys, them: r.bluehost })) },
  { slug: "siteground", name: "SiteGround", href: "/siteground-alternative", date: SiteGround.SOURCE_LABEL, rows: SiteGround.ROWS.map((r) => ({ label: r.label, us: r.serverlys, them: r.siteground })) },
  { slug: "namecheap", name: "Namecheap", href: "/namecheap-alternative", date: Namecheap.SOURCE_LABEL, rows: Namecheap.ROWS.map((r) => ({ label: r.label, us: r.serverlys, them: r.namecheap })) },
  { slug: "wix", name: "Wix", href: "/wix-alternative", date: Wix.SOURCE_LABEL, rows: Wix.ROWS.map((r) => ({ label: r.label, us: r.serverlys, them: r.wix })) },
  { slug: "squarespace", name: "Squarespace", href: "/squarespace-alternative", date: Squarespace.SOURCE_LABEL, rows: Squarespace.ROWS.map((r) => ({ label: r.label, us: r.serverlys, them: r.squarespace })) },
] as const;

const H2 = "font-display text-[32px] leading-[40px] font-normal tracking-[-0.02em] text-[#18181a] sm:text-[48px] sm:leading-[56px]";
const LEDE = "mx-auto mt-4 max-w-[720px] text-[16px] leading-6 text-[#36344d]";
const BTN =
  "inline-flex h-12 items-center justify-center rounded-[10px] bg-primary px-[52px] text-[16px] font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Wrap({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-20", className)}>{children}</div>;
}

const Ico = ({ d }: { d: React.ReactNode }) => (
  <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-lg bg-[#e5e8ff] text-primary">
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  </span>
);

const FEATURES = [
  {
    title: "24/7 human support",
    body: "One queue and one team on every plan, with no priority tier to buy. Ask our AI assistant, read the beginner tutorials, or reach a person any time.",
    icon: <path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2Zm16 0a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2Zm-3 2v1a3 3 0 0 1-3 3h-2" />,
  },
  {
    title: "Free migration, done for you",
    body: "We move your site ourselves: staged first, checked, and DNS switched only when you approve. No tool to figure out, no downtime to plan around.",
    icon: <path d="M4 7h13l-3-3M20 17H7l3 3" />,
  },
  {
    title: "Backups and security included",
    body: "Daily backups on every plan with free restores we run for you, free SSL issued and renewed, a firewall and scheduled malware scanning.",
    icon: <path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6Zm-3 9 2 2 4-4" />,
  },
] as const;

const QUESTIONS = [
  { q: "What is the renewal rate for this exact plan?", a: "Shown next to the introductory price on every plan, before checkout." },
  { q: "What does it cost to restore a backup?", a: "Nothing. Pick any daily restore point and we run it for you." },
  { q: "Is migration included, and who does it?", a: "Included, and we do it: staged first, DNS only when you approve." },
  { q: "What happens when I hit a resource limit?", a: "Your limits are in your control panel, so you see the headroom first." },
  { q: "Can I get my files and database out?", a: "Yes. They are yours. Ask and you get them." },
  { q: "Is support a person, and is it included at my tier?", a: "Yes, on every plan. There is no priority tier to buy." },
] as const;

const QuoteMark = () => (
  <svg aria-hidden="true" viewBox="0 0 32 24" className="h-6 w-8 text-primary" fill="currentColor">
    <path d="M0 24V14C0 6.3 4 1.6 11.4 0l1.4 3.4C8.6 4.8 6.8 7.4 6.6 11H12v13Zm18 0V14c0-7.7 4-12.4 11.4-14l1.4 3.4C26.6 4.8 24.8 7.4 24.6 11H30v13Z" />
  </svg>
);

/** Head-to-head table for one rival, Serverlys column highlighted like the reference. */
function CompareTable({ rival }: { rival: (typeof RIVALS)[number] }) {
  const last = rival.rows.length - 1;
  const hl = "border-x-2 border-primary bg-[#f4f5ff]";
  return (
    <>
      <div className="-mx-4 mt-10 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <table className="mx-auto w-full min-w-[720px] max-w-[1128px] border-separate border-spacing-0 text-left text-[16px] leading-6">
          <caption className="sr-only">Serverlys and {rival.name} compared</caption>
          <colgroup>
            <col className="w-[32%]" />
            <col className="w-[34%]" />
            <col className="w-[34%]" />
          </colgroup>
          <thead>
            <tr>
              <td />
              <th scope="col" className={cn(hl, "rounded-t-2xl border-t-2 px-6 py-10 sm:px-10")}>
                <Image src="/brand/logo.webp" alt="Serverlys" width={180} height={40} className="h-10 w-auto" />
              </th>
              <th scope="col" className="px-6 py-10 text-[22px] font-semibold tracking-[-0.01em] text-[#18181a] sm:px-10">
                {rival.name}
              </th>
            </tr>
          </thead>
          <tbody>
            {rival.rows.map((row, i) => {
              const edge = cn("border-b border-[#dadce0]", i === 0 && "border-t");
              return (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className={cn(
                      edge,
                      "border-l px-6 py-6 align-middle font-semibold text-[#18181a] sm:px-10",
                      i === 0 && "rounded-tl-2xl",
                      i === last && "rounded-bl-2xl",
                    )}
                  >
                    {row.label}
                  </th>
                  <td className={cn(hl, "border-b border-b-[#dadce0] px-6 py-6 align-middle text-[#18181a] sm:px-10", i === 0 && "border-t border-t-[#dadce0]")}>
                    {row.us}
                  </td>
                  <td
                    className={cn(
                      edge,
                      "border-r px-6 py-6 align-middle text-[#36344d] sm:px-10",
                      i === 0 && "rounded-tr-2xl",
                      i === last && "rounded-br-2xl",
                    )}
                  >
                    {row.them}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td />
              <td className={cn(hl, "rounded-b-2xl border-b-2 px-6 pt-8 pb-10 sm:px-10")}>
                <a href="#plans" className={cn(BTN, "w-full px-6")}>
                  Get Serverlys
                </a>
              </td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="mx-auto mt-8 max-w-[940px] text-center text-[14px] leading-5 text-[#6d7081]">
        *{rival.name} figures were read off {rival.name}&rsquo;s own website on {rival.date}; Serverlys prices are live.
        Every source is linked on our{" "}
        <Link href={rival.href} className="font-semibold text-primary underline-offset-2 hover:underline">
          {rival.name} alternative
        </Link>{" "}
        page, which also lists where {rival.name} is the better choice.
      </p>
    </>
  );
}

/** "30-day money-back guarantee" seal, drawn (the reference uses a badge image). */
function GuaranteeSeal() {
  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="30-day money-back guarantee" className="h-auto w-full max-w-[304px]">
      <defs>
        <path id="seal-top" d="M 45 150 A 105 105 0 0 1 255 150" />
        <path id="seal-bottom" d="M 40 150 A 110 110 0 0 0 260 150" />
      </defs>
      <circle cx="150" cy="150" r="150" fill="#0000ff" />
      <circle cx="150" cy="150" r="138" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="2" />
      <text fill="#fff" fontSize="27" fontWeight="600" letterSpacing="3" textAnchor="middle" className="font-display">
        <textPath href="#seal-top" startOffset="50%">MONEY-BACK</textPath>
      </text>
      <text fill="#fff" fontSize="27" fontWeight="600" letterSpacing="3" textAnchor="middle" className="font-display">
        <textPath href="#seal-bottom" startOffset="50%" dominantBaseline="hanging">GUARANTEE</textPath>
      </text>
      <circle cx="30" cy="150" r="6" fill="#fff" />
      <circle cx="270" cy="150" r="6" fill="#fff" />
      <text x="150" y="172" fill="#fff" fontSize="96" fontWeight="700" textAnchor="middle" className="font-display" letterSpacing="-2">
        30
      </text>
      <text x="150" y="212" fill="#fff" fontSize="30" fontWeight="500" textAnchor="middle" className="font-display" letterSpacing="2">
        DAY
      </text>
    </svg>
  );
}

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function HostingAlternativesPage() {
  return (
    <>
      {/* 1. Hero — dark, centred, one button (reference: 424px band). */}
      <section aria-labelledby="ha-hero-heading" className="font-display bg-canvas-dark px-4 py-16 text-center text-white sm:py-[88px]">
        <h1
          id="ha-hero-heading"
          className="mx-auto max-w-[760px] font-display text-[40px] text-white leading-[48px] font-normal tracking-[-0.03em] md:text-[56px] md:leading-[64px]"
        >
          Serverlys vs other web hosts: Honest comparison
        </h1>
        <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-6 text-white/80">
          Choosing between Serverlys and Hostinger, GoDaddy, Bluehost or another host? We&rsquo;ve put the features
          that matter side by side, with dated, sourced figures, so you can make an informed choice with confidence.
        </p>
        <a href="#compare" className={cn(BTN, "mt-9")}>
          See comparison
        </a>
      </section>

      {/* Christmas Sale band under the hero (renders nothing when the sale ends). */}
      <SaleBar href="#plans" />

      {/* 2. Three feature cards. */}
      <section aria-labelledby="ha-tools-heading" className="font-display bg-white py-16 sm:py-20">
        <Wrap>
          <div className="text-center">
            <h2 id="ha-tools-heading" className={cn(H2, "mx-auto max-w-[640px]")}>
              Get all the tools and support to grow your website
            </h2>
            <p className={LEDE}>
              Serverlys pairs 24/7 support with migration, backups and security that are done for you, so your site
              keeps working while you run the business.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title} className="rounded-2xl border border-[#e3e5ff] bg-[#f4f5ff] p-6">
                <Ico d={f.icon} />
                <h3 className="mt-6 text-[20px] leading-7 text-[#18181a]">{f.title}</h3>
                <p className="mt-2 text-[16px] leading-6 text-[#36344d]">{f.body}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      {/* 3. Head-to-head table, one rival at a time. */}
      <section id="compare" aria-labelledby="ha-compare-heading" className="font-display scroll-mt-24 bg-white pt-10 pb-16 sm:pb-24">
        <Wrap>
          <div className="text-center">
            <h2 id="ha-compare-heading" className={H2}>
              Head-to-head comparison
            </h2>
            <p className={LEDE}>
              Let the features, pricing and perks do the talking. Pick a host, check the comparison table and find
              the provider that fits you.
            </p>
          </div>
          <RivalTabs rivals={RIVALS.map(({ slug, name }) => ({ slug, name }))}>
            {RIVALS.map((r) => (
              <CompareTable key={r.slug} rival={r} />
            ))}
          </RivalTabs>
        </Wrap>
      </section>

      {/* 4. Quote cards. The reference quotes reviewers; we have none, so the
          cards carry the six questions to ask any host, with our answer. */}
      <section aria-labelledby="ha-questions-heading" className="font-display bg-white pb-16 sm:pb-24">
        <Wrap>
          <div className="text-center">
            <h2 id="ha-questions-heading" className={cn(H2, "mx-auto max-w-[680px]")}>
              Six questions to ask any host before you pay
            </h2>
            <p className={LEDE}>
              Don&rsquo;t just take our word for it. Ask every provider these, including us. Here are our answers.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {QUESTIONS.map((item) => (
              <li key={item.q} className="flex flex-col rounded-3xl bg-[#f4f4f5] p-6">
                <QuoteMark />
                <h3 className="mt-5 text-[16px] leading-6 text-[#18181a]">{item.q}</h3>
                <p className="mt-auto pt-8 text-[14px] leading-5">
                  <span className="block font-semibold tracking-[0.06em] text-[#18181a] uppercase">Serverlys</span>
                  <span className="mt-1 block text-[#36344d]">{item.a}</span>
                </p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      {/* 5. Plans (owns id="plans"). */}
      <DealPlans />

      {/* 6. Money-back band. */}
      <section aria-labelledby="ha-refund-heading" className="font-display bg-canvas-dark py-16 text-white sm:py-[120px]">
        <Wrap className="grid items-center gap-12 md:grid-cols-2">
          <div className="flex justify-center">
            <GuaranteeSeal />
          </div>
          <div>
            <h2 id="ha-refund-heading" className={cn(H2, "text-white")}>
              Easy, risk-free start
            </h2>
            <p className="mt-5 max-w-[560px] text-[16px] leading-6 text-white/70">
              We know that buying your first hosting plan or changing hosting providers can be daunting. That&rsquo;s
              why every hosting plan has a 30-day money-back guarantee, so you can try Serverlys without worry. No
              reason needed, and no retention script.
              <br />
              For the full terms and conditions, read our{" "}
              <Link href="/refund-policy" className="text-white underline underline-offset-2 hover:text-white/90">
                Refund Policy
              </Link>
              .
            </p>
            <a href="#plans" className={cn(BTN, "mt-8")}>
              Get started
            </a>
          </div>
        </Wrap>
      </section>

      {/* 7. Other providers. */}
      <section aria-labelledby="ha-others-heading" className="font-display bg-white py-16 sm:py-20">
        <Wrap>
          <h2 id="ha-others-heading" className={cn(H2, "mx-auto max-w-[640px] text-center")}>
            What about other web hosting providers?
          </h2>
          <ul className="mx-auto mt-12 flex max-w-[1040px] flex-wrap justify-center gap-6">
            {RIVALS.map((r) => (
              <li key={r.slug}>
                <Link
                  href={r.href}
                  className="inline-flex h-[50px] items-center gap-6 rounded-xl border border-[#dadce0] bg-[#f4f4f5] px-3 text-[16px] font-semibold text-[#18181a] transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Serverlys vs {r.name}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <PageBreadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Hosting alternatives", path: PATH },
        ]}
      />
    </>
  );
}
