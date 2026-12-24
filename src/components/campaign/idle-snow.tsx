"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Idle snow — a site-wide snowfall that starts when the visitor stops moving
 * and melts the moment they act. Built 2026-12-24 to match hostinger.com's
 * December snow exactly (Edgar: "look exactly how Hostinger has their"), with
 * the same numbers measured off their live page:
 *
 *   - Fixed full-viewport layer above everything, pointer-events: none.
 *   - 225 flakes in three waves (110 / 60 / 55). Wave 0 fades in over 3s; wave 1
 *     joins at 30% of the storm, wave 2 at 60% (storm = 150s), so it thickens.
 *   - Dots: soft white discs with a faint dark rim so they read on white.
 *     About 1 in 4 is a six-armed crystal (outlined SVG) that spins.
 *   - Starts after 8s with no click/key/wheel/scroll and the pointer resting
 *     (moves under 40px don't count). Melts (2.5s fade) on any click, key,
 *     wheel, page scroll, or a fast pointer sweep (≥320px within 600ms).
 *   - Only Dec 1 – Jan 6 (visitor's clock), fine pointers only (no phones),
 *     never under prefers-reduced-motion, never for automation (webdriver).
 *
 * Pure CSS animation (styles in globals.css under "IDLE SNOW"): no canvas, no
 * per-frame JS. Flakes are generated after mount, so there is no hydration
 * mismatch and nothing reaches the server HTML.
 *
 * Preview any day: ?snow=1 forces the season check; ?idle=<s>, ?storm=<s> and
 * ?keep (don't melt on activity) tune it, remembered for the tab session.
 */

const WAVES = [
  { count: 110, depthBias: 1 },
  { count: 60, depthBias: 1.1 },
  { count: 55, depthBias: 0.75 },
];
const ACTIVITY = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
const REST_RADIUS = 40;
const SWEEP_WINDOW = 600;
const SWEEP_DISTANCE = 320;
const MELT_MS = 4000;
const STORE_KEY = "serverlys-idle-snow";

type Config = { idleSeconds: number; stormSeconds: number; keepOnActivity: boolean; force: boolean };
const DEFAULTS: Config = { idleSeconds: 8, stormSeconds: 150, keepOnActivity: false, force: false };

type Flake = { wave: number; crystal: boolean; style: CSSProperties };

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** One six-armed crystal: each arm a spine with a pair of side branches. */
const CRYSTAL_PATH = Array.from({ length: 6 }, (_, i) => {
  const a = (i * Math.PI) / 3;
  const p = (x: number, y: number) =>
    `${(Math.sin(a) * x + Math.cos(a) * y).toFixed(2)} ${(-Math.cos(a) * x + Math.sin(a) * y).toFixed(2)}`;
  return `M0 0L${p(9, 0)}M${p(5, 0)}L${p(7, -2.5)}M${p(5, 0)}L${p(7, 2.5)}`;
}).join("");

function crystalImage(): string | undefined {
  const css = getComputedStyle(document.documentElement);
  const light = css.getPropertyValue("--color-white").trim() || "#ffffff";
  const dark = css.getPropertyValue("--color-ink-900").trim() || "#18181a";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11 -11 22 22" fill="none" stroke-linecap="round"><path d="${CRYSTAL_PATH}" stroke="${dark}" stroke-opacity="0.18" stroke-width="3.4"/><path d="${CRYSTAL_PATH}" stroke="${light}" stroke-width="1.6"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function makeFlakes(): Flake[] {
  return WAVES.flatMap(({ count, depthBias }, wave) =>
    Array.from({ length: count }, () => {
      const depth = Math.random() ** depthBias;
      const crystal = depth > 0.55 && Math.random() < 0.5;
      const size = crystal ? 2.2 * (4 + depth * 3.5) : 2 * (1.2 + depth * 2.8);
      const fall = 1000 / (22 + depth * 55 + rand(0, 10));
      const sway = rand(1.6, 5);
      return {
        wave,
        crystal,
        style: {
          "--flake-x": `${rand(-2, 102).toFixed(1)}%`,
          "--flake-size": `${size.toFixed(1)}px`,
          "--flake-alpha": (0.55 + depth * 0.45).toFixed(2),
          "--flake-fall": `${fall.toFixed(1)}s`,
          "--flake-fall-delay": `${(-Math.random() * fall).toFixed(1)}s`,
          "--flake-drift": `${Math.round(rand(-30, 70) * (0.4 + depth))}px`,
          "--flake-sway": `${Math.round(rand(8, 30))}px`,
          "--flake-sway-time": `${sway.toFixed(1)}s`,
          "--flake-sway-delay": `${(-Math.random() * sway).toFixed(1)}s`,
          "--flake-spin": `${rand(6, 18).toFixed(1)}s`,
          "--flake-spin-direction": Math.random() < 0.5 ? "normal" : "reverse",
        } as CSSProperties,
      };
    }),
  );
}

const positive = (v: string | null, d: number) => {
  const n = Number(v);
  return v !== null && n > 0 ? n : d;
};

function readConfig(): Config {
  const q = new URLSearchParams(location.search);
  if (q.has("idle") || q.has("storm") || q.has("keep") || q.has("snow")) {
    const c: Config = {
      idleSeconds: positive(q.get("idle"), DEFAULTS.idleSeconds),
      stormSeconds: positive(q.get("storm"), DEFAULTS.stormSeconds),
      keepOnActivity: q.has("keep"),
      force: q.has("snow") || q.has("idle") || q.has("storm") || q.has("keep"),
    };
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(c));
    } catch {}
    return c;
  }
  try {
    const s = sessionStorage.getItem(STORE_KEY);
    if (s) return { ...DEFAULTS, ...JSON.parse(s) };
  } catch {}
  return DEFAULTS;
}

const inSeason = (d: Date) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);

export function IdleSnow() {
  const [setup, setSetup] = useState<{ config: Config; flakes: Flake[]; crystal?: string } | null>(null);
  const [active, setActive] = useState(false);
  const [melting, setMelting] = useState(false);
  // Mirrors active/melting for the event handlers; written only by them.
  const state = useRef({ active: false, melting: false });

  // Decide once, after the page has settled, whether this visitor gets snow.
  useEffect(() => {
    const config = readConfig();
    if (!config.force && !inSeason(new Date())) return;
    if (navigator.webdriver) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (matchMedia("(pointer: coarse)").matches) return;
    const t = window.setTimeout(() => setSetup({ config, flakes: makeFlakes(), crystal: crystalImage() }), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!setup) return;
    const { idleSeconds, keepOnActivity } = setup.config;
    let lastActivity = Date.now();
    let rest: { x: number; y: number } | undefined;
    let trail: { time: number; x: number; y: number }[] = [];
    let meltTimer = 0;

    const melt = () => {
      if (!state.current.active || keepOnActivity) return;
      state.current.active = false;
      state.current.melting = true;
      setActive(false);
      setMelting(true);
      trail = [];
      clearTimeout(meltTimer);
      meltTimer = window.setTimeout(() => {
        state.current.melting = false;
        setMelting(false);
        lastActivity = Date.now();
      }, MELT_MS);
    };
    const onActivity = () => {
      lastActivity = Date.now();
      melt();
    };
    const onScroll = (e: Event) => {
      if (e.target === document) onActivity();
    };
    const isSweep = (p: { x: number; y: number }) => {
      const now = Date.now();
      const had = trail.length > 0;
      trail.push({ time: now, ...p });
      trail = trail.filter((s) => now - s.time <= SWEEP_WINDOW);
      if (!had) return false;
      let dist = 0;
      for (let i = 1; i < trail.length; i++) dist += Math.hypot(trail[i].x - trail[i - 1].x, trail[i].y - trail[i - 1].y);
      return dist >= SWEEP_DISTANCE;
    };
    const onMove = (e: PointerEvent) => {
      const p = { x: e.clientX, y: e.clientY };
      if (state.current.active) {
        if (isSweep(p)) onActivity();
      } else if (!rest) {
        rest = p;
      } else if (Math.hypot(p.x - rest.x, p.y - rest.y) >= REST_RADIUS) {
        rest = p;
        lastActivity = Date.now();
      }
    };
    const reset = () => {
      rest = undefined;
      trail = [];
    };

    const opts: AddEventListenerOptions = { passive: true, capture: true };
    for (const ev of ACTIVITY) window.addEventListener(ev, onActivity, opts);
    window.addEventListener("scroll", onScroll, opts);
    window.addEventListener("pointermove", onMove, opts);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    document.documentElement.addEventListener("pointerleave", reset);
    const tick = window.setInterval(() => {
      if (state.current.active || state.current.melting) return;
      if (Date.now() - lastActivity < idleSeconds * 1000) return;
      reset();
      state.current.active = true;
      setActive(true);
    }, 1000);

    return () => {
      for (const ev of ACTIVITY) window.removeEventListener(ev, onActivity, opts);
      window.removeEventListener("scroll", onScroll, opts);
      window.removeEventListener("pointermove", onMove, opts);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      clearInterval(tick);
      clearTimeout(meltTimer);
    };
  }, [setup]);

  if (!setup) return null;
  const rootStyle = {
    "--snow-storm": `${setup.config.stormSeconds}s`,
    ...(setup.crystal && { "--snow-crystal": setup.crystal }),
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={`idle-snow${active ? " idle-snow--active" : ""}${melting ? " idle-snow--melting" : ""}`}
      style={rootStyle}
    >
      {setup.flakes.map((f, i) => (
        <div
          key={i}
          className={`idle-snow__flake idle-snow__flake--wave-${f.wave}${f.crystal ? " idle-snow__flake--crystal" : ""}`}
          style={f.style}
        />
      ))}
    </div>
  );
}
