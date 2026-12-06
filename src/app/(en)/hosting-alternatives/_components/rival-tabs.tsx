"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Rival switcher above the head-to-head table. Every panel is server-rendered
 * into the HTML (all seven comparisons are crawlable); this only toggles which
 * one is visible. WAI-ARIA tabs with roving focus (arrows, Home, End).
 */
export function RivalTabs({
  rivals,
  children,
}: {
  rivals: readonly { slug: string; name: string }[];
  children: React.ReactNode[];
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (i: number) => {
    const n = (i + rivals.length) % rivals.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label="Compare Serverlys with"
        className="mx-auto mt-10 flex max-w-[960px] flex-wrap justify-center gap-2"
      >
        {rivals.map((r, i) => (
          <button
            key={r.slug}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`rival-tab-${r.slug}`}
            aria-selected={active === i}
            aria-controls={`rival-panel-${r.slug}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              const to =
                e.key === "ArrowRight" || e.key === "ArrowDown" ? i + 1
                : e.key === "ArrowLeft" || e.key === "ArrowUp" ? i - 1
                : e.key === "Home" ? 0
                : e.key === "End" ? rivals.length - 1
                : null;
              if (to === null) return;
              e.preventDefault();
              move(to);
            }}
            className={cn(
              "inline-flex h-10 items-center rounded-full border px-4 text-[14px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              active === i
                ? "border-primary bg-primary text-white"
                : "border-[#dadce0] bg-white text-[#18181a] hover:border-primary hover:text-primary",
            )}
          >
            vs {r.name}
          </button>
        ))}
      </div>
      {children.map((panel, i) => (
        <div
          key={rivals[i].slug}
          role="tabpanel"
          id={`rival-panel-${rivals[i].slug}`}
          aria-labelledby={`rival-tab-${rivals[i].slug}`}
          hidden={active !== i}
        >
          {panel}
        </div>
      ))}
    </>
  );
}
