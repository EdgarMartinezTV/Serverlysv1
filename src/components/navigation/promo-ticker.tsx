"use client";

import { useSitePathname } from "@/i18n/use-site-pathname";
import { t as tx } from "@/i18n/t";
import type { CampaignTheme } from "@/campaigns/types";

/**
 * Promo strip above the header, homepage only. Since 2026-12-04 it shows the
 * active seasonal campaign (campaigns/index.ts): SiteChrome — a Server
 * Component — picks the campaign and passes the filled-in strings here, so the
 * server and the browser can never disagree about which campaign is on. No
 * campaign → no strip.
 *
 * ⚠ EVERY ITEM IS TRUE TODAY. No "24/7 support" or other claim we have not
 * verified; the sale lines come from the WHMCS-backed offer (campaigns/offers.ts).
 *
 * Classic surface is red-600 (#be1025): white on it is 6.38:1. Winter and
 * Christmas use midnight ice (.ticker-ice, white on #061551 ≈ 15:1).
 *
 * The track holds two identical copies and moves one copy's width; under
 * reduced motion it simply stands still (the first copy fills the bar).
 */
export type TickerProps = { theme: CampaignTheme; items: string[]; summary: string };

function Row({ items, theme, hidden }: { items: string[]; theme: CampaignTheme; hidden?: boolean }) {
  const cold = theme !== "classic";
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span aria-hidden="true" className={`px-8 text-[15px] font-bold leading-none ${cold ? "text-brand-200" : "text-white/90"}`}>
            {cold ? (i % 2 === 0 ? "✦" : "·") : i % 2 === 0 ? "%" : "✦"}
          </span>
          <span>{tx(item)}</span>
        </li>
      ))}
    </ul>
  );
}

export function PromoTicker({ ticker }: { ticker: TickerProps | null }) {
  const pathname = useSitePathname();
  if (pathname !== "/" || !ticker) return null;
  return (
    <div className={`relative overflow-hidden text-small font-semibold text-white ${ticker.theme === "classic" ? "bg-error" : "ticker-ice"}`}>
      <p className="sr-only">{tx(ticker.summary)}</p>
      <div className="animate-ticker flex w-max py-1.5">
        <Row items={ticker.items} theme={ticker.theme} />
        <Row items={ticker.items} theme={ticker.theme} hidden />
      </div>
    </div>
  );
}
