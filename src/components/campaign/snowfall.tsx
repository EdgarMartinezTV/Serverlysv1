"use client";

import { useEffect, useRef } from "react";
import type { SnowEffect } from "@/campaigns/types";

/**
 * Mounts the snowfall into a campaign hero. Two layers: `back` sits under the
 * decorative objects (distant + middle planes, mist), `front` above
 * everything (close, defocused planes), so flakes pass both behind and in
 * front of the objects. Both are absolutely positioned and start transparent:
 * no layout shift, no paint until the engine has drawn.
 *
 * PERFORMANCE CONTRACT
 *   - All rendering happens in a Web Worker on OffscreenCanvas
 *     (snow.worker.ts): shader compiles, texture upload and every frame run
 *     off the main thread, so the snow cannot add Total Blocking Time or
 *     delay input. This component only reports size and visibility.
 *   - The worker starts after the load event + a beat + idle time.
 *   - No React state: nothing here re-renders after mount.
 *   - Reduced motion → one still frame. Save-Data, no OffscreenCanvas WebGL2
 *     (older Safari), software-only WebGL → no snow at all; the CSS mist and
 *     light carry the scene.
 *   - Snows continuously, with no pause button (Edgar, 2026-12-04). It only
 *     idles while nobody can see it: scrolled off screen or in a background
 *     tab, and it resumes exactly where it was.
 *
 * The canvases are created here rather than rendered by React: a canvas can
 * be handed to a worker only once, and React's dev double-mount would
 * otherwise try twice.
 */
export function Snowfall({ effect }: { effect: SnowEffect }) {
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backBox = backRef.current;
    const frontBox = frontRef.current;
    const host = backBox?.parentElement;
    if (!backBox || !frontBox || !host) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    if (typeof OffscreenCanvas === "undefined" || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) {
      host.dataset.snow = "unsupported";
      return;
    }

    let worker: Worker | null = null;
    let disposed = false;
    const cleanups: (() => void)[] = [];
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = true;

    const send = (m: object, transfer?: Transferable[]) => worker?.postMessage(m, transfer ?? []);
    const sendRun = () =>
      send({ type: "run", running: onScreen && document.visibilityState === "visible" });

    const boot = () => {
      if (disposed) return;
      const make = (box: HTMLDivElement) => {
        const c = document.createElement("canvas");
        c.setAttribute("aria-hidden", "true");
        c.className = "absolute inset-0 h-full w-full";
        box.appendChild(c);
        return c;
      };
      const backCanvas = make(backBox);
      const frontCanvas = make(frontBox);
      cleanups.push(() => {
        backCanvas.remove();
        frontCanvas.remove();
      });
      let back: OffscreenCanvas;
      let front: OffscreenCanvas;
      try {
        back = backCanvas.transferControlToOffscreen();
        front = frontCanvas.transferControlToOffscreen();
        worker = new Worker(new URL("./snow.worker.ts", import.meta.url), { type: "module", name: "snow" });
      } catch {
        host.dataset.snow = "unsupported";
        return;
      }
      worker.onmessage = (e: MessageEvent<{ type: string; tier?: number; dpr?: number }>) => {
        const m = e.data;
        if (m.type === "tier") {
          host.dataset.snow = `tier-${m.tier}`;
          host.dataset.snowDpr = String(m.dpr);
          backBox.style.opacity = "1";
          frontBox.style.opacity = "1";
        } else if (m.type === "failed") {
          host.dataset.snow = "unsupported";
          backBox.style.opacity = "0";
          frontBox.style.opacity = "0";
        }
      };
      const r = host.getBoundingClientRect();
      const small = matchMedia("(max-width: 767px)").matches;
      const nav = navigator as Navigator & { deviceMemory?: number };
      const weak = (nav.deviceMemory ?? 8) <= 4 || (nav.hardwareConcurrency ?? 8) <= 4;
      send(
        { type: "init", back, front, effect, w: r.width, h: r.height, dpr: window.devicePixelRatio || 1, still: mq.matches, small, weak },
        [back, front],
      );

      const ro = new ResizeObserver(([entry]) => {
        const b = entry.contentRect;
        send({ type: "size", w: b.width, h: b.height, dpr: window.devicePixelRatio || 1 });
      });
      ro.observe(host);
      const io = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        sendRun();
      });
      io.observe(host);
      document.addEventListener("visibilitychange", sendRun);
      const onMotion = () => send({ type: "still", still: mq.matches });
      mq.addEventListener("change", onMotion);
      sendRun();
      cleanups.push(() => {
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", sendRun);
        mq.removeEventListener("change", onMotion);
      });
    };

    // A beat after load, then the next idle period: the page's own hydration
    // and the visitor's first interaction come first.
    let idle = 0;
    let timer = 0;
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const whenLoaded = () => {
      timer = window.setTimeout(() => {
        if (ric) idle = ric(boot, { timeout: 2500 });
        else boot();
      }, 1200);
    };
    if (document.readyState === "complete") whenLoaded();
    else window.addEventListener("load", whenLoaded, { once: true });

    return () => {
      disposed = true;
      window.removeEventListener("load", whenLoaded);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (idle && cic) cic(idle);
      if (timer) clearTimeout(timer);
      // Terminating the worker releases both GL contexts.
      worker?.terminate();
      worker = null;
      for (const c of cleanups) c();
    };
  }, [effect]);

  return (
    <>
      <div ref={backRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[15] opacity-0 transition-opacity duration-[1500ms]" />
      <div ref={frontRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-[1500ms]" />
    </>
  );
}
