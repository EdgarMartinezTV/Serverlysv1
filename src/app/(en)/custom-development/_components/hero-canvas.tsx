"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Avatar, Browser, Photo } from "./mocks";

/**
 * Custom development hero (2026-12-22, third pass — "premium, not empty").
 *
 * A layered composite that is COMPLETE on first paint: the finished storefront
 * with the custom plugin in it, the plugin's code behind it, the customer's
 * request and the release toast floating over it. The animation only moves
 * things that are already there (the selected delivery day, the highlighted
 * code line, the toast), so the hero never shows an empty panel.
 *
 * Reduced motion: static, fully composed frame.
 */

const CODE: [number, string, string][] = [
  [0, "text-white/40", "/* Plugin Name: Delivery Date Picker */"],
  [0, "text-[#8ab4ff]", "add_action( 'woocommerce_after_add_to_cart_form',"],
  [1, "text-white", "'ddp_render_picker' );"],
  [0, "text-[#8ab4ff]", "function ddp_render_picker() {"],
  [1, "text-white", "$days = ddp_next_delivery_days( 4 );"],
  [1, "text-[#86efac]", "foreach ( $days as $day ) {"],
  [2, "text-white", "ddp_day_button( $day, $day->is_full );"],
  [1, "text-[#86efac]", "}"],
  [0, "text-[#8ab4ff]", "}"],
];

const DAYS = [
  ["Wed", "7"],
  ["Thu", "8"],
  ["Fri", "9"],
  ["Sat", "10"],
];

function useTick(ms: number, count: number) {
  const [i, setI] = useState(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    const t = setTimeout(sync, 0);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % count), ms);
    return () => clearInterval(t);
  }, [ms, count, reduced]);
  return reduced ? 2 : i;
}

export function HeroCanvas() {
  const tick = useTick(1600, 6);
  const selected = [2, 1, 2, 3, 2, 2][tick];
  const line = [4, 5, 6, 1, 2, 3][tick];
  const toast = tick !== 3;

  return (
    <div aria-hidden="true" className="relative isolate pt-4 pb-6 sm:pt-10 sm:pb-12 xl:pl-10">
      {/* Light */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(55%_60%_at_60%_50%,rgb(36_72_255/0.55),transparent_72%)]" />
      <div className="absolute top-[8%] right-[4%] -z-20 hidden h-[40%] w-[46%] bg-primary/25 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] sm:block" />

      {/* Back layer: the plugin's code */}
      <div className="absolute top-0 left-0 -z-10 hidden w-[62%] overflow-hidden rounded-2xl bg-[#0b1530]/95 shadow-[0_30px_80px_rgb(0_0_40/0.6)] ring-1 ring-white/10 sm:block">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-[#ff5f57]" />
            <span className="size-2 rounded-full bg-[#febc2e]" />
            <span className="size-2 rounded-full bg-[#28c840]" />
          </span>
          <span className="text-[11px] font-semibold text-white/80">delivery-date-picker.php</span>
        </div>
        <div className="py-3 font-mono text-[10.5px] leading-[1.85]">
          {CODE.map(([indent, cls, text], i) => (
            <div key={i} className={cn("flex gap-3 pr-3 whitespace-pre transition-colors duration-500", i === line && "bg-white/[0.07]")}>
              <span className="w-6 shrink-0 text-right text-white/25">{i + 1}</span>
              <span className={cls} style={{ paddingLeft: `${indent * 1.4}em` }}>
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Front layer: the live storefront with the plugin in it */}
      <div className="relative ml-auto w-full sm:mt-16 sm:w-[76%]">
        <Browser url="fernandfold.shop/product/botanical-face-oil">
          <div className="grid grid-cols-[1fr_1.05fr] gap-4 bg-[#faf7f2] p-4 text-[#2d2a26]">
            <Photo src="serum" className="h-full min-h-[230px] rounded-xl" sizes="(min-width: 1280px) 260px, 45vw" position="center 40%" eager />
            <div className="flex flex-col">
              <p className="text-[10px] font-bold tracking-[0.22em] uppercase">Fern &amp; Fold</p>
              <p className="mt-2 text-[9.5px] font-semibold tracking-[0.14em] text-[#9a8f80] uppercase">Skin care</p>
              <p className="text-[16px] leading-tight font-semibold sm:text-[18px]">Botanical Face Oil</p>
              <p className="mt-1 text-[15px] font-semibold">$38</p>

              <div className="relative mt-3 rounded-xl bg-white p-2.5 ring-2 ring-[#0000ff] shadow-[0_10px_30px_-10px_rgb(0_0_255/0.5)]">
                <span className="absolute -top-2.5 left-2.5 rounded-full bg-[#0000ff] px-2 py-0.5 text-[9px] font-semibold text-white">
                  Built by Serverlys
                </span>
                <p className="text-[10px] font-semibold">Choose a delivery day</p>
                <div className="mt-1.5 grid grid-cols-4 gap-1 text-center">
                  {DAYS.map(([d, n], i) => (
                    <span
                      key={n}
                      className={cn(
                        "rounded-md py-1 leading-tight transition-colors duration-300",
                        i === selected ? "bg-[#2d2a26] text-white" : "bg-[#faf7f2] ring-1 ring-black/[0.07]",
                      )}
                    >
                      <span className="block text-[8px] opacity-70">{d}</span>
                      <span className="block text-[12px] font-semibold">{n}</span>
                    </span>
                  ))}
                </div>
              </div>

              <span className="mt-auto block rounded-lg bg-[#2d2a26] py-2 text-center text-[11px] font-semibold text-white">
                Add to cart · arrives {DAYS[selected][0]} {DAYS[selected][1]}
              </span>
            </div>
          </div>
        </Browser>
      </div>

      {/* Floating: the request that started it */}
      <div className="absolute bottom-0 left-0 hidden w-[250px] rounded-2xl bg-white p-3 shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5 sm:block xl:-left-2">
        <div className="flex items-center gap-2">
          <Avatar letter="S" color="#b45309" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#111827]">Sofia · Fern &amp; Fold</p>
            <p className="text-[9.5px] text-[#6b7280]">Project request</p>
          </div>
        </div>
        <p className="mt-2 rounded-xl rounded-tl-sm bg-[#f3f4f6] px-2.5 py-2 text-[11px] leading-snug text-[#1f2937]">
          Can customers pick a delivery day before they check out?
        </p>
      </div>

      {/* Floating: released */}
      <div
        className={cn(
          "absolute top-4 right-0 hidden items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5 transition-[opacity,transform] duration-500 sm:flex",
          toast ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
        )}
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-[#22c55e] text-white">
          <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 10.5 3 3 7-7" />
          </svg>
        </span>
        <span>
          <span className="block text-[11.5px] font-semibold text-[#111827]">Released to live site</span>
          <span className="block text-[9.5px] text-[#6b7280]">Tested on staging · backup taken</span>
        </span>
      </div>

      {/* Floating: progress */}
      <div className="absolute right-6 bottom-0 hidden items-center gap-1.5 rounded-full bg-[#0b1530]/95 px-3 py-2 text-[10px] text-white ring-1 ring-white/15 backdrop-blur md:flex">
        {["Scope", "Build", "Test", "Live"].map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="flex size-4 items-center justify-center rounded-full bg-[#22c55e] text-[8px] font-bold">✓</span>
            {s}
            {i < 3 && <span className="h-px w-3 bg-[#22c55e]" />}
          </span>
        ))}
      </div>
    </div>
  );
}
