"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { t as tx } from "@/i18n/t";

/**
 * Tab switcher for the homepage deal cards (Cloud / WordPress / WooCommerce),
 * the way the reference switches "Websites / VPS hosting" above its cards.
 *
 * Every panel is server-rendered and stays in the DOM (`hidden` on the
 * inactive ones), so all twelve prices are in the HTML for crawlers and the
 * first paint never shifts: the server and the first client render both show
 * the first tab.
 */
export function DealPlansTabs({ tabs }: { tabs: { id: string; label: string; panel: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0]?.id);
  return (
    <div>
      <div role="tablist" aria-label={tx("Hosting type")} className="mx-auto flex w-fit gap-1 rounded-full bg-surface p-1 ring-1 ring-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`deal-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={active === t.id}
            aria-controls={`deal-panel-${t.id}`}
            onClick={() => setActive(t.id)}
            className={cn(
              "rounded-full px-4 py-2 text-small font-semibold transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5",
              active === t.id ? "bg-fg text-white" : "text-fg-secondary hover:text-fg",
            )}
          >
            {tx(t.label)}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} id={`deal-panel-${t.id}`} role="tabpanel" aria-labelledby={`deal-tab-${t.id}`} hidden={active !== t.id}>
          {t.panel}
        </div>
      ))}
    </div>
  );
}
