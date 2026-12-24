"use client";

import { useEffect, useRef } from "react";
import { GlossyPercent } from "@/components/home/glossy-percent";
import { IcePercent } from "@/components/campaign/ice-percent";
import { HangingSet, GiftBoxes } from "@/components/campaign/christmas-decor";
import type { CampaignDecoration } from "@/campaigns/types";

/**
 * The campaign's set pieces, drawn in the browser (loaded lazily by
 * campaign-decor.tsx). Fades in once mounted. A CSS transition, not an
 * animation, so nothing that freezes animations can leave it half-visible.
 */
function Decoration({ d, i }: { d: CampaignDecoration; i: number }) {
  switch (d.kind) {
    case "hanging":
      return <HangingSet d={d} />;
    case "gifts":
      return <GiftBoxes d={d} />;
    case "ice-percent":
    case "glossy-percent":
      return (
        <div className={`absolute ${d.className}`}>
          <div className={d.float === "float" ? "animate-float" : "animate-float-slow"} style={d.delay ? { animationDelay: d.delay } : undefined}>
            {d.kind === "ice-percent" ? <IcePercent tone={d.tone} snowCap={d.snowCap} seed={d.seed} glintEvery={d.glintEvery} glintDelay={i * 2.3} /> : <GlossyPercent tone={d.tone} />}
          </div>
        </div>
      );
  }
}

export function DecorSet({ decorations }: { decorations: CampaignDecoration[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const id = requestAnimationFrame(() => (el.style.opacity = "1"));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div ref={ref} className="absolute inset-0 opacity-0 transition-opacity duration-[1200ms] ease-out motion-reduce:transition-none">
      {decorations.map((d, i) => (
        <Decoration key={i} d={d} i={i} />
      ))}
    </div>
  );
}
