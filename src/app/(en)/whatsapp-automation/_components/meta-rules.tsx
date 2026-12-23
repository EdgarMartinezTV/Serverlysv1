import { Grid } from "@/components/ref/kit";
import { lh } from "@/i18n/href";
import { META, META_STATUS } from "../_content";
import { OptInCard, TemplateCard, WindowTimeline } from "./mocks";
import { RuleIcon } from "./rule-icon";
import { RulesExplorer } from "./rules-explorer";
import { t as tx } from "@/i18n/t";

/**
 * Meta rules band (#meta-rules). Edgar 2026-12-22: everyone must understand
 * that we use Meta's official API and follow Meta's own rules, with every
 * detail a business owner needs. Copy and the "checked on" note live in
 * _content.ts (META).
 */

export function MetaRules() {
  return (
    <section id="meta-rules" aria-labelledby="wa-meta-heading" className="relative isolate scroll-mt-32 overflow-hidden bg-canvas-dark pt-14 pb-16 xl:pt-20 xl:pb-24">
      {/* The reference's globe glow, in our blue. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-[22%] bottom-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_100%,rgb(0_0_255/0.42),rgb(0_0_120/0.18)_55%,transparent_80%)]" />
      <Grid>
        {/* Heading left, status widget right — the reference's title + location picker. */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[640px]">
            <p className="mb-4 flex items-center gap-2 text-small font-semibold text-brand-400">
              <span className="flex size-5 items-center justify-center rounded-full bg-[#22c55e]/20 text-success-fill">
                <RuleIcon kind="check" />
              </span>
              {tx(META.eyebrow)}
            </p>
            <h2 id="wa-meta-heading" className="bg-[linear-gradient(180deg,#fff_40%,rgb(255_255_255/0.55))] bg-clip-text text-[40px] leading-[48px] font-normal tracking-[-0.02em] text-transparent lg:text-[56px] lg:leading-[64px]">
              {tx(META.title)}
            </h2>
          </div>
          <div className="w-full shrink-0 lg:w-[274px]">
            <p className="text-small font-semibold text-fg-on-dark">{tx(META_STATUS.label)}</p>
            <div className="mt-2 flex h-12 items-center justify-between rounded-lg px-3 text-small text-fg-on-dark ring-1 ring-white/25">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#22c55e]" />
                {tx(META_STATUS.value)}
              </span>
              <span className="text-success-fill">
                <RuleIcon kind="check" />
              </span>
            </div>
            <p className="mt-2 text-micro text-success-fill">{tx(META_STATUS.ok)}</p>
          </div>
        </div>

        <p className="mt-8 max-w-[780px] text-body text-fg-on-dark-secondary">{tx(META.intro)}</p>

        {/* Three pillars */}
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {META.pillars.map((p, i) => (
            <li key={p.title} className="rounded-2xl bg-surface-dark/90 p-6 ring-1 ring-white/10 backdrop-blur">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/25 text-brand-400">
                <RuleIcon kind={["shield", "id", "doc"][i]} />
              </span>
              <h3 className="mt-4 text-[20px] leading-7 font-semibold text-white">{tx(p.title)}</h3>
              <p className="mt-2 text-small text-fg-on-dark-secondary">{tx(p.body)}</p>
            </li>
          ))}
        </ul>

        {/* The 24-hour window */}
        <div className="mt-4 grid items-center gap-8 rounded-2xl bg-surface-dark/90 p-6 ring-1 ring-white/10 backdrop-blur md:p-10 xl:grid-cols-[1fr_1.15fr] xl:gap-12">
          <div>
            <h3 className="text-[26px] leading-9 font-normal tracking-[-0.14px] text-fg-on-dark lg:text-[30px] lg:leading-10">{tx(META.windowTitle)}</h3>
            <p className="mt-4 text-body text-fg-on-dark-secondary">{tx(META.windowBody)}</p>
          </div>
          <WindowTimeline />
        </div>

        {/* Every rule — an interactive compliance checklist */}
        <RulesExplorer />

        {/* A template and an opt-in, as they really look */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-surface-dark/70 p-6 ring-1 ring-white/10 md:p-8">
            <TemplateCard />
          </div>
          <div className="rounded-2xl bg-surface-dark/70 p-6 ring-1 ring-white/10 md:p-8">
            <OptInCard />
          </div>
        </div>

        {/* Official sources */}
        <div className="mt-4 rounded-2xl bg-surface-dark/90 p-6 ring-1 ring-white/10 backdrop-blur md:p-8">
          <p className="text-body font-semibold text-white">{tx(META.linksTitle)}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {META.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.05] px-4 py-3 text-small text-fg-on-dark ring-1 ring-white/10 transition-colors hover:bg-white/10"
                >
                  {tx(l.label)}
                  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-brand-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                  </svg>
                  <span className="sr-only"> ({tx("opens in a new tab")})</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-micro text-fg-on-dark-muted">{tx(META.disclaimer)}</p>
        </div>

        {/* The reference's white "Get started" under the globe */}
        <div className="mt-12 flex justify-center">
          <a
            href={lh("#plans")}
            className="inline-flex h-12 w-[160px] items-center justify-center rounded-lg bg-white text-body font-semibold text-ink-950 transition-colors hover:bg-ink-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {tx(META_STATUS.cta)}
          </a>
        </div>
      </Grid>
    </section>
  );
}
