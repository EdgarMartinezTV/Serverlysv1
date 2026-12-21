import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroSceneIsland } from "@/components/home/hero-scene";
import type { SceneCopy } from "@/components/home/hero-scene/copy";
import { t } from "@/i18n/t";

/**
 * Homepage hero — full-bleed 3D night street (2026-12-21).
 *
 * Edgar: "a hero section exactly like" Dribbble shot 27029407 (Techgrity
 * ecommerce landing, 3D animation). Same composition: copy on the left
 * (big headline, one supporting line, a solid white button and a frosted
 * one), an animated isometric 3D scene filling the band behind it. The scene
 * itself is original (hero-scene/scene.tsx): shop → conveyor → Serverlys
 * server with a globe → coins.
 *
 * Goes public when the Christmas Sale campaign ends (campaigns/index.ts swaps
 * CampaignHero back to this). Preview before then at /hero-preview (noindex).
 *
 * Earlier attempts the same day, both rejected or replaced: a CSS "server
 * core" stack ("looks like an AI generate") and a real-photo + product-card
 * hero (replaced by this request).
 *
 * LCP: the copy is server-rendered and visible on first paint over a CSS
 * night backdrop that matches the scene's colours; the WebGL canvas loads
 * after the load event and fades in behind it.
 */
export function Hero() {
  const scene: SceneCopy = {
    labels: [
      [t("Your business"), t("Your products, ready to sell")],
      [t("Hosted by Serverlys"), t("Website, domain and email")],
      [t("Customers find you"), t("Online, 24/7, worldwide")],
      [t("Sales come in"), t("Orders and payments")],
    ],
    chat: {
      question: t("Can I order for pickup today?"),
      typing: t("typing…"),
      answer: t("Yes! Order on myshop.com and pick up after 2 pm."),
    },
  };
  return (
    <section className="relative isolate -mt-18 flex min-h-[820px] items-start lg:items-center overflow-hidden bg-[#060b2c] sm:min-h-[720px] lg:min-h-[min(100svh,880px)]">
      {/* CSS backdrop: what shows before (or without) WebGL. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(45%_55%_at_70%_55%,rgb(31_85_255/0.55),transparent_70%),radial-gradient(30%_35%_at_55%_80%,rgb(255_179_92/0.25),transparent_70%),radial-gradient(35%_40%_at_88%_25%,rgb(255_122_89/0.18),transparent_70%)]"
      />
      <div className="absolute inset-0 -z-10">
        <HeroSceneIsland copy={scene} />
      </div>
      {/* Legibility scrim behind the copy. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(180deg,rgb(6_11_44/0.85)_0%,rgb(6_11_44/0.35)_45%,rgb(6_11_44/0.2)_100%)] lg:bg-[linear-gradient(90deg,rgb(6_11_44/0.88)_0%,rgb(6_11_44/0.55)_32%,transparent_58%)]"
      />

      <Container width="wide" className="relative w-full pb-[400px] pt-32 sm:pb-[440px] lg:py-40">
        <div className="max-w-[620px] text-center lg:text-left">
          <h1 className="font-display text-[clamp(2.6rem,1.4rem+4.2vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.035em] text-white">
            {t("Everything your business needs to sell online")}
          </h1>
          <p className="mx-auto mt-5 max-w-[480px] text-body-lg text-white/80 lg:mx-0">
            {t("Hosting, domains, business email and an AI that answers your customers. One team, one honest price.")}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button href="/pricing" variant="inverse" size="lg">
              {t("Get started")}
            </Button>
            <a
              href="/pricing"
              className="btn h-14 rounded-xl bg-white/15 px-7 text-body font-semibold text-white ring-1 ring-inset ring-white/30 backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t("View plans")}
            </a>
          </div>
        </div>
      </Container>

      {/* Phones: the scene's four labelled steps, as a list under the scene. */}
      <ol className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-1.5 sm:inset-x-6 lg:hidden">
        {[
          [t("Your business"), t("Products ready to sell")],
          [t("Hosted by Serverlys"), t("Website, domain, email")],
          [t("Customers find you"), t("Online 24/7")],
          [t("Sales come in"), t("Orders and payments")],
        ].map(([title, line], i) => (
          <li key={title} className="flex items-center gap-2 rounded-xl bg-white/95 px-2.5 py-2 shadow-lg">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">{i + 1}</span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[12px] font-semibold text-fg">{title}</span>
              <span className="block truncate text-[11px] text-fg-secondary">{line}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
