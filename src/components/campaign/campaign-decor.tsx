"use client";

import dynamic from "next/dynamic";
import type { CampaignDecoration } from "@/campaigns/types";

/**
 * Seasonal set pieces, rendered CLIENT-SIDE ONLY — deliberately.
 *
 * Measured 2026-12-04: rendered on the server, the Christmas pine, baubles,
 * gifts and ice % added ~127 KB of SVG to the hero's HTML and the same again,
 * as JSON, to the RSC payload (+66 KB gzipped per visit, FCP +0.6 s on
 * Lighthouse mobile). They are aria-hidden and generated from a few lines of
 * config, so the browser draws them from a small lazy chunk instead.
 *
 * Safe for Core Web Vitals: inline <svg> is never an LCP candidate, the layer
 * is absolutely positioned (nothing moves when it appears), and the offer,
 * prices and CTA are still server-rendered.
 */
const DecorSet = dynamic(() => import("./decor-set").then((m) => m.DecorSet), { ssr: false });

export function CampaignDecor({ decorations }: { decorations: CampaignDecoration[] }) {
  return <DecorSet decorations={decorations} />;
}
