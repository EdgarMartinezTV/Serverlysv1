"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SUBNAV } from "../_content";
import { t as tx } from "@/i18n/t";
import { lh } from "@/i18n/href";

/** SubNav band — same geometry as /automations (see that page for measurements). */
export function SubNav() {
  const [active, setActive] = useState<string>(SUBNAV[0].id);

  useEffect(() => {
    const targets = SUBNAV.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (targets.length === 0) return;

    /* Scroll position, not an IntersectionObserver: the observer only fires
       when a section crosses the band, so a jump (an anchor, End, a fast
       fling) left the last section it had seen highlighted. The current item
       is the last section whose top has passed 45% of the viewport. */
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = targets[0].id;
      for (const t of targets) if (t.getBoundingClientRect().top <= line) current = t.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav aria-label={tx("On this page")} className="sticky top-18 z-30 bg-canvas-dark py-2.5">
      {/* Own gutters: the track is centred on the viewport, not on the grid. */}
      <div className="flex justify-start overflow-x-auto px-4 md:px-10 xl:justify-center xl:px-20">
        <ul className="flex shrink-0 items-center gap-0.5 rounded-full sm:gap-2 bg-surface-dark-active p-[5px]">
          {SUBNAV.map((item) => {
            const current = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={lh(`#${item.id}`)}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded-full px-3 text-[13px] sm:px-4 sm:text-[14px] leading-5 font-semibold whitespace-nowrap transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-on-dark",
                    current
                      ? "bg-white text-ink-950"
                      : "text-fg-on-dark hover:bg-white/10",
                  )}
                >
                  {tx(item.label)}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
