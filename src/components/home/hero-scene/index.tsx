"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { SceneCopy } from "./copy";

/**
 * Client island for the hero's 3D scene. three.js is loaded only in the
 * browser (ssr: false) and only after the page has painted, so the headline
 * (the LCP element, server-rendered in hero.tsx) never waits for it. The
 * canvas fades in over the CSS night backdrop once its first frame is drawn,
 * and stops rendering whenever the hero is off-screen. Without WebGL the CSS
 * backdrop simply stays.
 */
const HeroScene = dynamic(() => import("./scene"), { ssr: false });

function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroSceneIsland({ copy }: { copy: SceneCopy }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!webglOK()) return;
    const start = () => {
      setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setMount(true);
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const go = () => {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(start, { timeout: 1500 });
      else timer = setTimeout(start, 300);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      window.removeEventListener("load", go);
      if (timer) clearTimeout(timer);
      if (idle && "cancelIdleCallback" in window) (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idle);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${ready ? "opacity-100" : "opacity-0"}`}
    >
      {mount && <HeroScene copy={copy} active={active} reduced={reduced} onReady={() => setReady(true)} />}
    </div>
  );
}
