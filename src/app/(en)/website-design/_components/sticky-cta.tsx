"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Phone-only bottom bar (2026-12-05): appears once the hero has scrolled away
 * and hides again while the plans themselves are on screen, so it never covers
 * the cards it points to.
 */
export function StickyCta({ from }: { from: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("design-hero");
    const plans = document.getElementById("plans");
    let heroGone = false;
    let plansIn = false;
    const update = () => setShow(heroGone && !plansIn);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroGone = !e.isIntersecting;
        if (e.target === plans) plansIn = e.isIntersecting;
      }
      update();
    });
    if (hero) io.observe(hero);
    if (plans) io.observe(plans);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.08] bg-white/95 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 lg:hidden",
        show ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!show}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] text-[#5b6472]">Custom website design</p>
          <p className="text-[16px] font-semibold text-[#0b1530]">From {from} one-time</p>
        </div>
        <a
          href="#plans"
          tabIndex={show ? 0 : -1}
          className="flex h-11 shrink-0 items-center rounded-lg bg-primary px-5 text-[15px] font-semibold text-white"
        >
          See plans
        </a>
      </div>
    </div>
  );
}
