/// <reference lib="webworker" />
/**
 * Snow worker: owns both OffscreenCanvases, the GL contexts and the frame
 * loop. The main thread (snowfall.tsx) only tells it the hero's size, whether
 * it may run, and whether motion is reduced; it answers with the quality tier
 * it settled on, or that it gave up.
 *
 * Protocol (main → worker)
 *   init   { back, front, effect, w, h, dpr, still, small, weak }
 *   size   { w, h, dpr }
 *   run    { running }   on screen && tab visible
 *   still  { still }     prefers-reduced-motion changed mid-visit
 * Protocol (worker → main)
 *   tier   { tier, dpr }   after boot and whenever quality steps down
 *   failed { reason }      no WebGL2 here, software GL, or a shader error
 */
import type { SnowEffect } from "@/campaigns/types";
import { buildSnowAtlas } from "./snow-atlas";
import { PlaneRenderer, Wind, lightVec, nextFrame, type FrameState } from "./snow-engine";

type Init = {
  type: "init";
  back: OffscreenCanvas;
  front: OffscreenCanvas;
  effect: SnowEffect;
  w: number;
  h: number;
  dpr: number;
  still: boolean;
  small: boolean;
  weak: boolean;
};
type Msg = Init | { type: "size"; w: number; h: number; dpr: number } | { type: "run"; running: boolean } | { type: "still"; still: boolean };

const ctx = self as unknown as DedicatedWorkerGlobalScope;
const post = (m: object) => ctx.postMessage(m);
const breathe = () => new Promise<void>((r) => setTimeout(r, 0));

let back: PlaneRenderer | null = null;
let front: PlaneRenderer | null = null;
let state: FrameState | null = null;
let wind: Wind | null = null;

let tier = 0;
let small = false;
let deviceDpr = 1;
let baseDensity = 1;
const DENSITY = [1, 0.65, 0.42];
const DPR_CAP_DESKTOP = [1.5, 1.25, 1];
const DPR_CAP_SMALL = [1.5, 1.25, 1];
// Front planes are defocused by design: a fraction of the resolution loses
// nothing, and they are the full-screen layer composited over everything.
const FRONT_SCALE = 0.6;

let allowed = false; // from the main thread: on screen and tab visible
let still = false;
let looping = false;

function applySize(w: number, h: number) {
  if (!state) return;
  state.w = Math.max(1, w);
  state.h = Math.max(1, h);
  state.dpr = Math.min(deviceDpr, (small ? DPR_CAP_SMALL : DPR_CAP_DESKTOP)[tier]);
  state.density = baseDensity * DENSITY[tier];
  back?.resize(state.w, state.h, state.dpr);
  front?.resize(state.w, state.h, state.dpr * FRONT_SCALE);
}

function render() {
  if (!state) return;
  back?.draw(state);
  front?.draw(state);
}

const running = () => allowed && !still && !!state;

async function loop() {
  if (looping) return;
  looping = true;
  let last = 0;
  let lastDraw = 0;
  let ema = 16.7;
  let sinceCheck = 0;
  while (running()) {
    const ts = await nextFrame();
    if (!running()) break;
    // Cap at ~60 fps on 120 Hz screens: half the GPU work for no visible gain.
    if (lastDraw && ts - lastDraw < 13.5) continue;
    const raw = last ? (ts - last) / 1000 : 1 / 60;
    last = ts;
    lastDraw = ts;
    const dt = Math.min(raw, 0.1);
    const s = state!;
    s.time += dt;
    wind!.step(s.time, dt);
    s.wind = wind!.now;
    s.windOffset = wind!.offset;
    s.fade = Math.min(1, s.fade + dt / 2.2);
    render();

    // Adaptive quality: sustained slow frames step density + resolution
    // down. It never stops: at the lowest tier it keeps snowing, just lighter
    // (the snow must loop nonstop — Edgar, 2026-12-04).
    if (raw < 0.1) ema += (raw * 1000 - ema) * 0.05;
    sinceCheck += dt;
    if (s.time > 3 && sinceCheck > 2 && tier < 2) {
      sinceCheck = 0;
      if (ema > 24) {
        tier++;
        applySize(s.w, s.h);
        ema = 16.7;
        post({ type: "tier", tier, dpr: s.dpr });
      }
    }
  }
  looping = false;
}

async function init(m: Init) {
  try {
    small = m.small;
    deviceDpr = m.dpr;
    tier = m.weak ? 1 : 0;
    baseDensity = m.effect.density * (m.small ? 0.8 : 1);
    still = m.still;

    const atlas = await buildSnowAtlas(breathe);
    const layers = m.effect.layers;
    const backLayers = layers.filter((l) => l.plane === "back");
    const frontLayers = layers.filter((l) => l.plane === "front");
    if (backLayers.length) back = new PlaneRenderer(m.back, backLayers, atlas, 17, true);
    if (frontLayers.length) front = new PlaneRenderer(m.front, frontLayers, atlas, 53, false);
    await back?.ready();
    await front?.ready();
    atlas.width = atlas.height = 0;

    const L = m.effect.lighting;
    state = {
      w: 1,
      h: 1,
      dpr: 1,
      time: m.still ? 46 : 0,
      wind: m.effect.wind.base,
      windOffset: 0,
      ground: new Float32Array(L.groundTint),
      key: new Float32Array([L.key.x, L.key.y, L.key.radius, L.key.strength]),
      warm0: lightVec(L.warm?.[0]),
      warm1: lightVec(L.warm?.[1]),
      mist: { ...L.mist, tint: new Float32Array(L.mist.tint) },
      clear: m.effect.textClearance,
      density: 1,
      fade: m.still ? 1 : 0,
    };
    wind = new Wind(m.effect.wind);
    applySize(m.w, m.h);
    render();
    post({ type: "tier", tier, dpr: state.dpr });
    if (running()) void loop();
  } catch (e) {
    back?.destroy();
    front?.destroy();
    back = front = null;
    post({ type: "failed", reason: String((e as Error)?.message ?? e) });
  }
}

ctx.onmessage = (e: MessageEvent<Msg>) => {
  const m = e.data;
  switch (m.type) {
    case "init":
      allowed = true;
      void init(m);
      break;
    case "size":
      deviceDpr = m.dpr;
      applySize(m.w, m.h);
      if (!running()) render();
      break;
    case "run":
      allowed = m.running;
      if (running()) void loop();
      break;
    case "still":
      still = m.still;
      if (state && still) state.fade = 1;
      if (running()) void loop();
      break;
  }
};
