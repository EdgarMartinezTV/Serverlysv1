"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Environment, Lightformer, MeshReflectorMaterial, Html } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, N8AO } from "@react-three/postprocessing";
import * as THREE from "three";
import type { SceneCopy } from "./copy";

/**
 * Homepage hero 3D scene (2026-12-21).
 *
 * Composition after Dribbble shot 27029407 (Techgrity, Alex Bender / Fancy),
 * which Edgar asked for "exactly like". Their video and models are not ours;
 * this scene is original, built from primitives.
 *
 * Second pass, same day — Edgar: "look more real so the user can clearly see
 * and understand everything; ensure everything going on has a reason". So
 * every object now earns its place, and four numbered labels say what it is:
 *
 *   1 YOUR BUSINESS       the shop; its products ride the conveyor
 *   2 HOSTED BY SERVERLYS the server; its screen shows the shop's website
 *   3 CUSTOMERS FIND YOU  the globe on top; ConvoAI answers a customer
 *   4 SALES COME IN       coins roll out and drop into the sales crate
 *
 * Lamps light the street (it is night); their pools are where they shine.
 * The blue pool is the server's own light. Nothing else is decoration — the
 * random colour pools, floor seams and trash can of the first pass are gone.
 *
 * Realism: natural materials (cream walls, wood, brushed aluminium, black
 * rubber, gold), a glossy reflective floor, ambient occlusion (N8AO), soft
 * shadows, and restrained bloom so only real light sources glow.
 *
 * ⚠ NO NETWORK ASSETS: environment from Lightformers, text on canvas
 * textures, labels are DOM (drei Html). Coordinates: belt along Z, +Z toward
 * the camera's lower-left (shop), -Z upper-right (sales).
 */

const SHOP_Z = 7.6;
const IN = { from: 6.3, to: 1.7 };
const OUT = { from: -1.9, to: -5.9 };
const CRATE_Z = -6.95;
const BELT_TOP = 0.38;
const COIN_R = 0.36;
const COIN_T = 0.085;

/* ── Canvas textures ──────────────────────────────────────────────────────── */

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const radial = () =>
  canvasTex(256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, "rgba(255,255,255,1)");
    grd.addColorStop(0.4, "rgba(255,255,255,0.4)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

const shopSign = () =>
  canvasTex(512, 150, (g) => {
    g.fillStyle = "#1d2433";
    g.fillRect(0, 0, 512, 150);
    g.font = "700 88px Georgia, 'Times New Roman', serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#f6e7c8";
    g.fillText("My Shop", 256, 80);
  });

const awning = () =>
  canvasTex(256, 32, (g) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#f4f1ea" : "#2554e6";
      g.fillRect(i * 32, 0, 32, 32);
    }
  });

/* Product drawings, shared by the website screen and the shop window, so the
 * store sells the same three things everywhere: gift box, mug, tote bag. */
type G = CanvasRenderingContext2D;
function drawGift(g: G, cx: number, by: number, s: number) {
  const w = s, h = s * 0.72;
  g.fillStyle = "#c98f55";
  g.fillRect(cx - w / 2, by - h, w, h);
  g.fillStyle = "rgba(0,0,0,0.14)";
  g.fillRect(cx + w * 0.18, by - h, w * 0.32, h);
  g.fillStyle = "#d9a46a";
  g.fillRect(cx - w * 0.56, by - h - s * 0.16, w * 1.12, s * 0.18);
  g.fillStyle = "#2554e6";
  g.fillRect(cx - s * 0.07, by - h - s * 0.16, s * 0.14, h + s * 0.16);
  g.fillRect(cx - w * 0.56, by - h * 0.55, w * 1.12, s * 0.1);
  g.beginPath();
  g.ellipse(cx - s * 0.17, by - h - s * 0.25, s * 0.18, s * 0.1, -0.5, 0, Math.PI * 2);
  g.ellipse(cx + s * 0.17, by - h - s * 0.25, s * 0.18, s * 0.1, 0.5, 0, Math.PI * 2);
  g.fill();
}
function drawMug(g: G, cx: number, by: number, s: number, steam = true) {
  const w = s * 0.7, h = s * 0.8;
  g.strokeStyle = "#dfe3ec";
  g.lineWidth = s * 0.09;
  g.beginPath();
  g.ellipse(cx + w / 2, by - h * 0.5, s * 0.2, s * 0.22, 0, -Math.PI / 2, Math.PI / 2);
  g.stroke();
  const grd = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
  grd.addColorStop(0, "#ffffff");
  grd.addColorStop(1, "#cdd3df");
  g.fillStyle = grd;
  g.beginPath();
  g.roundRect(cx - w / 2, by - h, w, h, [4, 4, s * 0.14, s * 0.14]);
  g.fill();
  g.fillStyle = "#2554e6";
  g.fillRect(cx - w / 2, by - h * 0.62, w, h * 0.14);
  g.fillStyle = "#5a3a22";
  g.beginPath();
  g.ellipse(cx, by - h, w / 2 - 3, s * 0.06, 0, 0, Math.PI * 2);
  g.fill();
  if (!steam) return;
  g.strokeStyle = "rgba(120,130,150,0.45)";
  g.lineWidth = s * 0.035;
  [-0.15, 0.12].forEach((o) => {
    g.beginPath();
    g.moveTo(cx + s * o, by - h - s * 0.1);
    g.bezierCurveTo(cx + s * (o - 0.12), by - h - s * 0.25, cx + s * (o + 0.12), by - h - s * 0.35, cx + s * o, by - h - s * 0.5);
    g.stroke();
  });
}
function drawTote(g: G, cx: number, by: number, s: number) {
  const w = s * 0.8, h = s * 0.82;
  g.strokeStyle = "#1a2f6e";
  g.lineWidth = s * 0.05;
  [-0.18, 0.18].forEach((o) => {
    g.beginPath();
    g.arc(cx + s * o, by - h, s * 0.12, Math.PI, 0);
    g.stroke();
  });
  g.fillStyle = "#2554e6";
  g.beginPath();
  g.moveTo(cx - w / 2, by - h);
  g.lineTo(cx + w / 2, by - h);
  g.lineTo(cx + w * 0.54, by);
  g.lineTo(cx - w * 0.54, by);
  g.closePath();
  g.fill();
  g.fillStyle = "rgba(0,0,0,0.15)";
  g.fillRect(cx + w * 0.2, by - h, w * 0.32, h);
  g.fillStyle = "#f6e7c8";
  g.font = `700 ${Math.round(s * 0.2)}px Georgia, serif`;
  g.textAlign = "center";
  g.fillText("MS", cx, by - h * 0.4);
  g.textAlign = "left";
}

/** The shop's website, as shown on the server's screen: a real, stocked store. */
const websiteScreen = () =>
  canvasTex(1600, 1000, (g) => {
    const r = (x: number, y: number, w: number, h: number, rad: number, fill: string) => {
      g.beginPath();
      g.roundRect(x, y, w, h, rad);
      g.fillStyle = fill;
      g.fill();
    };
    const t = (txt: string, x: number, y: number, font: string, fill: string) => {
      g.font = font;
      g.fillStyle = fill;
      g.fillText(txt, x, y);
    };
    r(0, 0, 1600, 1000, 0, "#ffffff");
    // Browser bar
    r(0, 0, 1600, 86, 0, "#e9edf5");
    ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
      g.beginPath();
      g.arc(44 + i * 36, 43, 11, 0, Math.PI * 2);
      g.fillStyle = c;
      g.fill();
    });
    r(190, 20, 900, 46, 23, "#ffffff");
    g.strokeStyle = "#16a34a";
    g.lineWidth = 4;
    g.beginPath();
    g.arc(226, 39, 8, Math.PI, 0);
    g.stroke();
    r(214, 39, 24, 18, 4, "#16a34a");
    t("myshop.com", 256, 55, "600 28px system-ui, sans-serif", "#1f2937");
    // Store nav
    t("My Shop", 60, 150, "700 46px Georgia, serif", "#1d2433");
    ["Shop", "Gifts", "Pickup", "Contact"].forEach((l, i) => t(l, 560 + i * 150, 146, "500 28px system-ui, sans-serif", "#374151"));
    r(1330, 106, 210, 58, 29, "#2554e6");
    t("Cart (2)", 1378, 145, "600 28px system-ui, sans-serif", "#ffffff");
    // Hero
    const grd = g.createLinearGradient(0, 190, 1600, 520);
    grd.addColorStop(0, "#f8efe1");
    grd.addColorStop(1, "#ecd8b8");
    g.fillStyle = grd;
    g.fillRect(0, 190, 1600, 330);
    r(60, 222, 210, 44, 22, "#dcfce7");
    g.beginPath();
    g.arc(86, 244, 8, 0, Math.PI * 2);
    g.fillStyle = "#16a34a";
    g.fill();
    t("Open now", 104, 254, "600 24px system-ui, sans-serif", "#166534");
    t("Gifts, mugs & totes", 60, 340, "700 64px Georgia, serif", "#1d2433");
    t("Order online, pick up after 2 pm", 60, 396, "400 32px system-ui, sans-serif", "#4b5563");
    r(60, 424, 230, 64, 14, "#2554e6");
    t("Shop now", 104, 467, "600 30px system-ui, sans-serif", "#ffffff");
    // Hero products on a table
    g.fillStyle = "rgba(120,80,40,0.25)";
    g.beginPath();
    g.ellipse(1190, 492, 300, 26, 0, 0, Math.PI * 2);
    g.fill();
    drawGift(g, 1050, 492, 190);
    drawMug(g, 1260, 492, 160);
    drawTote(g, 1420, 492, 170);
    // Best sellers
    t("Best sellers", 60, 590, "700 40px Georgia, serif", "#1d2433");
    t("Free pickup in store", 1250, 586, "500 26px system-ui, sans-serif", "#6b7280");
    const items: [string, string, string, (g: G, cx: number, by: number, s: number) => void][] = [
      ["#f3e6d3", "Gift box", "$24", drawGift],
      ["#e8ecf6", "Coffee mug", "$12", drawMug],
      ["#e3e9ff", "Tote bag", "$18", drawTote],
      ["#f3e6d3", "Gift set", "$32", (gg, cx, by, s) => { drawGift(gg, cx - s * 0.3, by, s * 0.8); drawMug(gg, cx + s * 0.45, by, s * 0.6, false); }],
    ];
    items.forEach(([bg, name, price, draw], i) => {
      const x = 60 + i * 375;
      r(x, 620, 345, 350, 20, "#f7f8fb");
      r(x + 16, 636, 313, 200, 14, bg);
      draw(g, x + 172, 812, 150);
      t(name, x + 22, 884, "600 30px system-ui, sans-serif", "#111827");
      t(price, x + 22, 930, "700 30px system-ui, sans-serif", "#2554e6");
      r(x + 175, 896, 150, 50, 12, "#1d2433");
      t("Add to cart", x + 190, 930, "600 22px system-ui, sans-serif", "#ffffff");
    });
  });

/** What you see through the shop window: shelves with the same products. */
const shopWindow = () =>
  canvasTex(512, 430, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 430);
    grd.addColorStop(0, "#ffe3b3");
    grd.addColorStop(1, "#f2b56d");
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 430);
    // Back wall panels
    g.fillStyle = "rgba(255,255,255,0.18)";
    for (let i = 0; i < 4; i++) g.fillRect(14 + i * 126, 14, 110, 402);
    // Two shelves
    [190, 360].forEach((y) => {
      g.fillStyle = "#6b4022";
      g.fillRect(0, y, 512, 14);
      g.fillStyle = "rgba(0,0,0,0.18)";
      g.fillRect(0, y + 14, 512, 10);
    });
    drawGift(g, 90, 190, 92);
    drawMug(g, 210, 190, 74, false);
    drawMug(g, 290, 190, 74, false);
    drawTote(g, 420, 190, 96);
    drawTote(g, 80, 360, 90);
    drawGift(g, 220, 360, 80);
    drawGift(g, 320, 360, 60);
    drawMug(g, 430, 360, 80, false);
    // "Open" sign hanging in the window
    g.fillStyle = "#1d2433";
    g.beginPath();
    g.roundRect(170, 22, 172, 66, 10);
    g.fill();
    g.font = "800 44px system-ui, sans-serif";
    g.textAlign = "center";
    g.fillStyle = "#7dffa8";
    g.fillText("OPEN", 256, 72);
  });

/** Earth, flat map for the globe: real continents, so it reads as the world. */
const LAND: [number, number][][] = [
  // North America
  [[-168,66],[-140,70],[-110,73],[-85,70],[-78,62],[-65,60],[-55,52],[-67,45],[-75,38],[-81,31],[-80,25],[-90,29],[-97,26],[-97,20],[-88,21],[-83,10],[-78,8],[-85,12],[-95,16],[-105,20],[-112,30],[-117,33],[-124,40],[-124,48],[-135,58],[-150,60],[-165,62]],
  // Greenland
  [[-55,60],[-42,60],[-20,70],[-20,80],[-40,83],[-60,80],[-70,77],[-55,70]],
  // South America
  [[-78,8],[-60,10],[-50,0],[-35,-6],[-40,-22],[-48,-28],[-58,-38],[-65,-42],[-68,-55],[-74,-50],[-72,-30],[-70,-18],[-80,-5],[-80,0]],
  // Europe + Asia
  [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,58],[5,62],[15,69],[28,71],[40,67],[60,70],[80,73],[105,78],[140,72],[180,68],[170,60],[160,58],[142,52],[140,45],[130,42],[127,35],[122,30],[120,22],[108,20],[105,10],[100,13],[98,8],[100,2],[103,1],[98,16],[92,22],[88,22],[80,15],[77,8],[72,20],[67,25],[57,25],[56,27],[50,30],[48,30],[55,18],[52,13],[43,13],[35,28],[35,36],[27,40],[26,38],[20,40],[15,38],[12,44],[5,43],[0,39]],
  // Africa
  [[-17,15],[-17,21],[-10,30],[-6,36],[10,37],[20,32],[32,31],[35,28],[43,12],[51,12],[42,-2],[40,-15],[35,-25],[20,-35],[17,-29],[12,-17],[13,-5],[9,4],[-8,4],[-15,10]],
  // Australia
  [[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[131,-31],[116,-35],[114,-26]],
  // UK, Japan, Madagascar, Indonesia, NZ
  [[-5,50],[1,51],[0,53],[-3,56],[-5,58],[-6,56],[-3,54]],
  [[130,31],[136,34],[141,37],[142,43],[140,41],[136,36]],
  [[44,-25],[48,-25],[50,-15],[47,-13]],
  [[95,5],[105,-6],[115,-8],[120,-9],[110,-2],[118,2],[117,7],[108,-1]],
  [[166,-46],[174,-41],[178,-38],[173,-35],[172,-41]],
];
const globeMap = () =>
  canvasTex(2048, 1024, (g) => {
    const X = (lon: number) => ((lon + 180) / 360) * 2048;
    const Y = (lat: number) => ((90 - lat) / 180) * 1024;
    const sea = g.createLinearGradient(0, 0, 0, 1024);
    sea.addColorStop(0, "#1c3fae");
    sea.addColorStop(0.5, "#2a5ff0");
    sea.addColorStop(1, "#1c3fae");
    g.fillStyle = sea;
    g.fillRect(0, 0, 2048, 1024);
    // Latitude/longitude lines, faint, like a printed globe
    g.strokeStyle = "rgba(255,255,255,0.13)";
    g.lineWidth = 2;
    for (let lon = -180; lon <= 180; lon += 30) { g.beginPath(); g.moveTo(X(lon), 0); g.lineTo(X(lon), 1024); g.stroke(); }
    for (let lat = -60; lat <= 60; lat += 30) { g.beginPath(); g.moveTo(0, Y(lat)); g.lineTo(2048, Y(lat)); g.stroke(); }
    g.fillStyle = "#eef2fb";
    g.strokeStyle = "#c8d3ee";
    g.lineWidth = 3;
    g.lineJoin = "round";
    LAND.forEach((poly) => {
      g.beginPath();
      poly.forEach(([lon, lat], i) => (i ? g.lineTo(X(lon), Y(lat)) : g.moveTo(X(lon), Y(lat))));
      g.closePath();
      g.fill();
      g.stroke();
    });
    // Antarctica
    g.fillRect(0, Y(-72), 2048, 1024 - Y(-72));
  });

/** Same lat/lon → point on THREE.SphereGeometry as the map's UVs use. */
function latLon(lat: number, lon: number, r: number): [number, number, number] {
  const phi = ((lon + 180) * Math.PI) / 180;
  const th = ((90 - lat) * Math.PI) / 180;
  return [-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th)];
}

/* A struck coin: raised rim, beaded ring and an embossed $; reeded edge. */
function coinFace(bump: boolean) {
  return canvasTex(512, 512, (g) => {
    const c = 256;
    if (bump) {
      g.fillStyle = "#000";
      g.fillRect(0, 0, 512, 512);
    } else {
      const grd = g.createRadialGradient(200, 190, 20, c, c, 256);
      grd.addColorStop(0, "#ffe08a");
      grd.addColorStop(0.7, "#e9b640");
      grd.addColorStop(1, "#c9921f");
      g.fillStyle = grd;
      g.fillRect(0, 0, 512, 512);
    }
    // Raised rim
    g.strokeStyle = bump ? "#fff" : "#f7cf5c";
    g.lineWidth = 30;
    g.beginPath();
    g.arc(c, c, 238, 0, Math.PI * 2);
    g.stroke();
    if (!bump) {
      g.strokeStyle = "rgba(110,70,10,0.55)";
      g.lineWidth = 4;
      g.beginPath();
      g.arc(c, c, 221, 0, Math.PI * 2);
      g.stroke();
    }
    // Beaded ring
    g.fillStyle = bump ? "#aaa" : "#f5cd58";
    for (let i = 0; i < 52; i++) {
      const a = (i / 52) * Math.PI * 2;
      g.beginPath();
      g.arc(c + Math.cos(a) * 198, c + Math.sin(a) * 198, 6, 0, Math.PI * 2);
      g.fill();
    }
    // Embossed $
    g.font = "800 300px Georgia, 'Times New Roman', serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    if (bump) {
      g.fillStyle = "#fff";
      g.fillText("$", c, c + 12);
    } else {
      g.fillStyle = "rgba(110,70,10,0.6)";
      g.fillText("$", c + 6, c + 18);
      g.fillStyle = "#fff1b8";
      g.fillText("$", c - 4, c + 8);
      g.fillStyle = "#eab843";
      g.fillText("$", c, c + 12);
    }
  });
}
function coinEdge(bump: boolean) {
  return canvasTex(1024, 16, (g) => {
    for (let i = 0; i < 128; i++) {
      g.fillStyle = bump ? (i % 2 ? "#000" : "#fff") : i % 2 ? "#b98620" : "#eebc4a";
      g.fillRect(i * 8, 0, 8, 16);
    }
  });
}

const crateLabel = () =>
  canvasTex(512, 160, (g) => {
    g.fillStyle = "#f3ead8";
    g.fillRect(0, 0, 512, 160);
    g.strokeStyle = "#5b3a1c";
    g.lineWidth = 8;
    g.strokeRect(8, 8, 496, 144);
    g.font = "800 84px system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#3b2612";
    g.fillText("SALES", 256, 84);
  });

/* ── Materials (shared) ───────────────────────────────────────────────────── */

function useMats() {
  return useMemo(
    () => ({
      steel: new THREE.MeshStandardMaterial({ color: "#9aa3b5", metalness: 0.85, roughness: 0.32 }),
      alu: new THREE.MeshStandardMaterial({ color: "#d9dee8", metalness: 0.6, roughness: 0.3 }),
      navy: new THREE.MeshStandardMaterial({ color: "#16245e", metalness: 0.3, roughness: 0.45 }),
      rubber: new THREE.MeshStandardMaterial({ color: "#15171d", metalness: 0, roughness: 0.92 }),
      wall: new THREE.MeshStandardMaterial({ color: "#efe5d3", metalness: 0, roughness: 0.75 }),
      roof: new THREE.MeshStandardMaterial({ color: "#2a2f3b", metalness: 0.2, roughness: 0.6 }),
      wood: new THREE.MeshStandardMaterial({ color: "#7b4a27", metalness: 0, roughness: 0.7 }),
      crate: new THREE.MeshStandardMaterial({ color: "#9a6535", metalness: 0, roughness: 0.8 }),
      coin: (() => {
        const face = coinFace(false), faceBump = coinFace(true), edge = coinEdge(false), edgeBump = coinEdge(true);
        // A touch of self-light so the gold and the $ read at night.
        const side = new THREE.MeshStandardMaterial({ map: edge, emissiveMap: edge, emissive: "#ffffff", emissiveIntensity: 0.22, bumpMap: edgeBump, bumpScale: 2, metalness: 0.85, roughness: 0.3, envMapIntensity: 1.8 });
        const cap = new THREE.MeshStandardMaterial({ map: face, emissiveMap: face, emissive: "#ffffff", emissiveIntensity: 0.28, bumpMap: faceBump, bumpScale: 3, metalness: 0.85, roughness: 0.26, envMapIntensity: 1.8 });
        return [side, cap, cap];
      })(),
      coinGeo: new THREE.CylinderGeometry(COIN_R, COIN_R, COIN_T, 64),
      warmLight: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.45, 0.9), toneMapped: false }),
      blueLight: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.45, 0.65, 2.0), toneMapped: false }),
      greenLed: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 1.6, 0.6), toneMapped: false }),
    }),
    [],
  );
}
type Mats = ReturnType<typeof useMats>;

/* ── Labels (DOM, crisp at any size) ──────────────────────────────────────── */

function Label({ position, n, title, line }: { position: [number, number, number]; n: number; title: string; line: string }) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div className="flex w-max items-center gap-2.5 rounded-xl bg-white/95 py-2 pl-2 pr-3.5 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.45)] ring-1 ring-black/5">
        <span className="flex size-6 items-center justify-center rounded-full bg-[#0000ff] text-[12px] font-bold text-white">{n}</span>
        <span className="leading-tight">
          <span className="block text-[13px] font-semibold text-[#0f172a]">{title}</span>
          <span className="block text-[11.5px] text-[#475569]">{line}</span>
        </span>
      </div>
    </Html>
  );
}

/** ConvoAI answering a customer, on a loop: question, typing, answer. */
function ChatBubble({ position, chat }: { position: [number, number, number]; chat: SceneCopy["chat"] }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 5), 1700);
    return () => clearInterval(id);
  }, []);
  return (
    <Html position={position} zIndexRange={[19, 0]} style={{ pointerEvents: "none" }}>
      <div className="w-[230px] space-y-1.5 text-[12px] leading-snug">
        <p className={`ml-auto w-fit max-w-[200px] rounded-2xl rounded-br-md bg-white px-3 py-2 text-[#0f172a] shadow-lg transition-all duration-500 ${step >= 1 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}>
          {chat.question}
        </p>
        <div className={`flex w-fit items-start gap-1.5 transition-all duration-500 ${step >= 2 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}>
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0000ff] text-[9px] font-bold text-white">AI</span>
          <p className="max-w-[190px] rounded-2xl rounded-bl-md bg-[#0000ff] px-3 py-2 text-white shadow-lg">
            {step >= 3 ? chat.answer : chat.typing}
          </p>
        </div>
      </div>
    </Html>
  );
}

/* ── Pieces ───────────────────────────────────────────────────────────────── */

function Pool({ x, z, color, size, opacity, tex }: { x: number; z: number; color: string; size: number; opacity: number; tex: THREE.Texture }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[x, 0.015, z]}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={tex} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Ground() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <MeshReflectorMaterial
          resolution={512}
          blur={[400, 120]}
          mixBlur={1}
          mixStrength={1.1}
          mirror={0.4}
          roughness={0.75}
          depthScale={0.8}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.3}
          color="#151b33"
          metalness={0.5}
        />
      </mesh>
      {/* Paving joints */}
      <gridHelper args={[90, 30, "#262f57", "#262f57"]} position-y={0.004} />
    </group>
  );
}

function Belt({ m }: { m: Mats }) {
  const start = IN.from + 0.8;
  const end = OUT.to - 0.1;
  const len = start - end;
  const mid = (start + end) / 2;
  const slats = useRef<THREE.InstancedMesh>(null);
  const COUNT = Math.ceil(len / 0.4);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const s = slats.current;
    if (!s) return;
    const t = clock.getElapsedTime() * 0.55;
    for (let i = 0; i < COUNT; i++) {
      tmp.position.set(0, BELT_TOP + 0.004, start - ((i * 0.4 + t) % len));
      tmp.updateMatrix();
      s.setMatrixAt(i, tmp.matrix);
    }
    s.instanceMatrix.needsUpdate = true;
  });
  const legs = Array.from({ length: Math.floor(len / 2.2) + 1 }, (_, i) => start - 0.4 - i * 2.2);
  return (
    <group>
      <mesh position={[0, BELT_TOP - 0.08, mid]} material={m.steel} castShadow receiveShadow>
        <boxGeometry args={[1.85, 0.16, len]} />
      </mesh>
      <mesh position={[0, BELT_TOP - 0.005, mid]} material={m.rubber} receiveShadow>
        <boxGeometry args={[1.5, 0.02, len]} />
      </mesh>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, BELT_TOP + 0.04, mid]} material={m.steel} castShadow>
          <boxGeometry args={[0.07, 0.1, len]} />
        </mesh>
      ))}
      {legs.map((z) =>
        [-0.75, 0.75].map((x) => (
          <mesh key={`${z}${x}`} position={[x, (BELT_TOP - 0.16) / 2, z]} material={m.steel} castShadow>
            <boxGeometry args={[0.08, BELT_TOP - 0.16, 0.08]} />
          </mesh>
        )),
      )}
      <instancedMesh ref={slats} args={[undefined, undefined, COUNT]} receiveShadow>
        <boxGeometry args={[1.5, 0.008, 0.035]} />
        <meshStandardMaterial color="#262932" roughness={0.9} />
      </instancedMesh>
    </group>
  );
}

function Shop({ m, sign, stripes, win }: { m: Mats; sign: THREE.Texture; stripes: THREE.Texture; win: THREE.Texture }) {
  return (
    <group position-z={SHOP_Z}>
      <mesh position-y={0.08} material={m.roof} receiveShadow castShadow>
        <boxGeometry args={[3.0, 0.16, 2.8]} />
      </mesh>
      <mesh position-y={1.18} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[2.8, 2.05, 2.6]} />
      </mesh>
      <mesh position-y={2.3} material={m.roof} castShadow>
        <boxGeometry args={[3.05, 0.22, 2.85]} />
      </mesh>
      {/* Front (+Z): lit shop window + wooden door */}
      <mesh position={[-0.45, 1.05, 1.305]}>
        <planeGeometry args={[1.25, 1.05]} />
        <meshStandardMaterial map={win} emissiveMap={win} emissive="#ffffff" emissiveIntensity={0.9} roughness={0.15} />
      </mesh>
      <mesh position={[-0.45, 1.05, 1.31]} material={m.roof}><boxGeometry args={[0.04, 1.05, 0.02]} /></mesh>
      <mesh position={[-0.45, 1.05, 1.31]} material={m.roof}><boxGeometry args={[1.25, 0.04, 0.02]} /></mesh>
      <mesh position={[0.75, 0.86, 1.31]} material={m.wood}>
        <boxGeometry args={[0.62, 1.4, 0.04]} />
      </mesh>
      <mesh position={[0.95, 0.86, 1.34]} material={m.alu}>
        <sphereGeometry args={[0.04, 12, 12]} />
      </mesh>
      <mesh position={[-0.45, 1.72, 1.6]} rotation-x={0.42} castShadow>
        <boxGeometry args={[1.5, 0.04, 0.66]} />
        <meshStandardMaterial map={stripes} roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.62, 1.2]} castShadow>
        <boxGeometry args={[1.9, 0.5, 0.08]} />
        <meshStandardMaterial color="#1d2433" />
      </mesh>
      <mesh position={[0, 2.62, 1.245]}>
        <planeGeometry args={[1.82, 0.44]} />
        <meshBasicMaterial map={sign} toneMapped={false} />
      </mesh>
      {/* Back (-Z) hatch where products leave onto the belt */}
      <mesh position={[0, 0.7, -1.305]} rotation-y={Math.PI}>
        <planeGeometry args={[1.3, 0.75]} />
        <meshStandardMaterial color="#0d0f16" />
      </mesh>
      <pointLight position={[-0.4, 1.0, 2.1]} color="#ffb766" intensity={5} distance={4.5} decay={2} />
    </group>
  );
}

const CITIES: [number, number][] = [
  [25.8, -80.2], [40.7, -74], [19.4, -99.1], [4.7, -74.1], [-23.5, -46.6], [-34.6, -58.4],
  [51.5, -0.1], [40.4, -3.7], [6.5, 3.4], [25.2, 55.3], [19.1, 72.9], [35.7, 139.7], [-33.9, 151.2], [34, -118.2],
];

function Server({ m, screen, globeTex }: { m: Mats; screen: THREE.Texture; globeTex: THREE.Texture }) {
  const globe = useRef<THREE.Group>(null);
  const leds = useRef<THREE.Mesh[]>([]);
  const pins = useRef<THREE.Mesh[]>([]);
  useFrame(({ clock }, dt) => {
    if (globe.current) globe.current.rotation.y += dt * 0.25;
    const t = clock.getElapsedTime();
    pins.current.forEach((p, i) => {
      if (p) p.scale.setScalar(0.7 + 0.5 * Math.max(0, Math.sin(t * 1.6 + i * 2.3)));
    });
    leds.current.forEach((l, i) => {
      if (l) l.visible = Math.sin(t * 6 + i * 1.7) > -0.3;
    });
  });
  return (
    <group>
      <mesh position-y={0.1} material={m.navy} receiveShadow castShadow>
        <boxGeometry args={[4.2, 0.2, 4.2]} />
      </mesh>
      <RoundedBox args={[3.8, 2.6, 3.8]} radius={0.12} smoothness={4} position-y={1.5} material={m.alu} castShadow receiveShadow />
      {/* Intake on the shop side (+Z), lit from inside */}
      <mesh position={[0, 0.78, 1.905]}>
        <planeGeometry args={[1.6, 0.85]} />
        <meshStandardMaterial color="#fff1d6" emissive="#ffc27a" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, 1.24, 1.91]} material={m.navy}>
        <boxGeometry args={[1.75, 0.08, 0.04]} />
      </mesh>
      {/* Rack vents + status LEDs */}
      {[0, 1, 2].map((r) => (
        <mesh key={r} position={[0, 1.6 + r * 0.22, 1.905]} material={m.navy}>
          <boxGeometry args={[2.8, 0.1, 0.02]} />
        </mesh>
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) leds.current[i] = el; }}
          position={[-1.25 + i * 0.12, 2.38, 1.915]}
          material={i % 3 === 2 ? m.blueLight : m.greenLed}
        >
          <boxGeometry args={[0.05, 0.05, 0.01]} />
        </mesh>
      ))}
      {/* Screen on the +X face: the shop's website, live */}
      <mesh position={[1.905, 1.55, 0]} rotation-y={Math.PI / 2} material={m.navy}>
        <boxGeometry args={[3.25, 2.1, 0.04]} />
      </mesh>
      <mesh position={[1.93, 1.55, 0]} rotation-y={Math.PI / 2}>
        <planeGeometry args={[3.1, 1.94]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      <mesh position-y={2.86} material={m.blueLight}>
        <boxGeometry args={[3.82, 0.05, 3.82]} />
      </mesh>
      <RoundedBox args={[3.4, 0.35, 3.4]} radius={0.08} smoothness={4} position-y={3.06} material={m.navy} castShadow />
      <mesh position-y={3.42} material={m.steel}>
        <cylinderGeometry args={[0.3, 0.45, 0.4, 32]} />
      </mesh>
      {/* Globe: the shop is online, everywhere */}
      {/* A desk globe: real continents, tilted on its axis, held by a
          meridian arm. Warm pins are customers, lighting up around the world. */}
      <group position-y={4.45} rotation-z={-0.41}>
        <group ref={globe}>
          <mesh castShadow>
            <sphereGeometry args={[0.95, 96, 64]} />
            <meshStandardMaterial map={globeTex} emissiveMap={globeTex} emissive="#ffffff" emissiveIntensity={0.35} roughness={0.45} />
          </mesh>
          {CITIES.map(([la, lo], i) => (
            <mesh key={i} ref={(el) => { if (el) pins.current[i] = el; }} position={latLon(la, lo, 0.955)} material={m.warmLight}>
              <sphereGeometry args={[0.035, 12, 12]} />
            </mesh>
          ))}
        </group>
        <mesh rotation-z={-Math.PI / 2} material={m.steel}>
          <torusGeometry args={[1.06, 0.028, 12, 64, Math.PI]} />
        </mesh>
        {[1.06, -1.06].map((y) => (
          <mesh key={y} position-y={y} material={m.steel}>
            <sphereGeometry args={[0.05, 16, 16]} />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[1.0, 48, 32]} />
          <meshBasicMaterial color="#6f9bff" transparent opacity={0.1} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
      <pointLight position={[0, 0.9, 2.8]} color="#ffc27a" intensity={6} distance={5} decay={2} />
      <pointLight position={[2.8, 1.6, 0]} color="#bcd0ff" intensity={4} distance={5} decay={2} />
    </group>
  );
}

/* Products that ride from the shop into the server. */
function Parcel({ m }: { m: Mats }) {
  return (
    <group>
      <mesh position-y={0.22} castShadow>
        <boxGeometry args={[0.6, 0.44, 0.6]} />
        <meshStandardMaterial color="#c9935c" roughness={0.85} />
      </mesh>
      <mesh position-y={0.445}>
        <boxGeometry args={[0.61, 0.005, 0.12]} />
        <meshStandardMaterial color="#d9b98a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.22, 0.301]} material={m.wall}>
        <planeGeometry args={[0.24, 0.14]} />
      </mesh>
    </group>
  );
}
function Mug() {
  return (
    <group>
      <mesh position-y={0.24} castShadow>
        <cylinderGeometry args={[0.21, 0.19, 0.48, 40]} />
        <meshPhysicalMaterial color="#f5f6fa" roughness={0.2} clearcoat={0.8} />
      </mesh>
      <mesh position={[0.23, 0.26, 0]} castShadow>
        <torusGeometry args={[0.11, 0.033, 14, 28]} />
        <meshPhysicalMaterial color="#f5f6fa" roughness={0.2} clearcoat={0.8} />
      </mesh>
    </group>
  );
}
function Tote() {
  return (
    <group>
      <mesh position-y={0.3} castShadow>
        <boxGeometry args={[0.55, 0.6, 0.22]} />
        <meshStandardMaterial color="#2554e6" roughness={0.75} />
      </mesh>
      <mesh position-y={0.6} rotation-z={Math.PI}>
        <torusGeometry args={[0.13, 0.018, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#20325e" roughness={0.7} />
      </mesh>
    </group>
  );
}

const PRODUCTS = [Parcel, Mug, Tote, Parcel, Mug, Tote];

function Products({ m }: { m: Mats }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const span = IN.from - IN.to + 1.4;
  const gap = span / PRODUCTS.length;
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.55;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const z = IN.from + 0.7 - ((t + i * gap) % span);
      g.position.z = z;
      g.visible = z > IN.to - 0.4 && z < SHOP_Z - 1.2;
    });
  });
  return (
    <group position-y={BELT_TOP}>
      {PRODUCTS.map((P, i) => (
        <group key={i} ref={(el) => { refs.current[i] = el; }} rotation-y={(i % 3) * 0.5 - 0.4}>
          <P m={m} />
        </group>
      ))}
    </group>
  );
}

/* Coins: each one is a sale. They roll out, tip off the end, drop in the crate. */
function Coin({ m }: { m: Mats }) {
  return <mesh geometry={m.coinGeo} material={m.coin} castShadow receiveShadow />;
}
function Coins({ m }: { m: Mats }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const spins = useRef<(THREE.Group | null)[]>([]);
  const N = 6;
  const run = OUT.from - OUT.to;
  const fall = 1.2;
  const span = run + fall;
  const gap = span / N;
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.55;
    // Coins stand on edge and roll, face ($) toward the viewer, then tip
    // over the end of the belt and land flat in the crate.
    refs.current.forEach((g, i) => {
      if (!g) return;
      const d = (t + i * gap) % span;
      const spin = spins.current[i];
      const top = BELT_TOP + COIN_R;
      if (d < run) {
        g.position.set(0, top, OUT.from - d);
        g.rotation.set(0, 0, 0);
      } else {
        const f = (d - run) / fall;
        g.position.set(0, top - f * f * (top - 0.16), OUT.to - f * 0.85);
        g.rotation.set(0, 0, f * Math.PI / 2);
      }
      if (spin) spin.rotation.y = -Math.min(d, run) / COIN_R;
      g.visible = d > 0.15;
    });
  });
  return (
    <group>
      {Array.from({ length: N }, (_, i) => (
        <group key={i} ref={(el) => { refs.current[i] = el; }}>
          <group rotation-z={-Math.PI / 2}>
            <group ref={(el) => { spins.current[i] = el; }}>
              <Coin m={m} />
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}

function Crate({ m, label }: { m: Mats; label: THREE.Texture }) {
  const W = 1.9;
  const H = 0.34;
  const pile = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        x: ((i * 37) % 13) / 13 - 0.5,
        z: ((i * 53) % 11) / 11 - 0.5,
        y: 0.06 + (i % 4) * 0.05,
        r: (i * 0.9) % 1.2,
      })),
    [],
  );
  return (
    <group position-z={CRATE_Z}>
      <mesh position-y={0.03} material={m.crate} receiveShadow>
        <boxGeometry args={[W, 0.06, W]} />
      </mesh>
      {[W / 2, -W / 2].map((z) => (
        <mesh key={`z${z}`} position={[0, H / 2, z]} material={m.crate} castShadow receiveShadow>
          <boxGeometry args={[W, H, 0.08]} />
        </mesh>
      ))}
      {[W / 2, -W / 2].map((x) => (
        <mesh key={`x${x}`} position={[x, H / 2, 0]} material={m.crate} castShadow receiveShadow>
          <boxGeometry args={[0.08, H, W]} />
        </mesh>
      ))}
      <mesh position={[W / 2 + 0.045, H / 2, 0]} rotation-y={Math.PI / 2}>
        <planeGeometry args={[1.0, 0.3]} />
        <meshStandardMaterial map={label} roughness={0.8} />
      </mesh>
      {pile.map((c, i) => (
        <group key={i} position={[c.x * (W - 0.6), c.y + COIN_T / 2, c.z * (W - 0.6)]} rotation={[c.r * 0.3, c.r, c.r * 0.2]}>
          <Coin m={m} />
        </group>
      ))}
    </group>
  );
}

function Lamp({ x, z, flip = false, m, tex }: { x: number; z: number; flip?: boolean; m: Mats; tex: THREE.Texture }) {
  const d = flip ? -1 : 1;
  return (
    <group position={[x, 0, z]}>
      <mesh position-y={0.05} material={m.roof}>
        <cylinderGeometry args={[0.16, 0.2, 0.1, 16]} />
      </mesh>
      <mesh position-y={1.55} material={m.roof} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 3.0, 12]} />
      </mesh>
      <mesh position={[0.32 * d, 3.02, 0]} rotation-z={Math.PI / 2} material={m.roof}>
        <cylinderGeometry args={[0.03, 0.03, 0.66, 10]} />
      </mesh>
      <mesh position={[0.66 * d, 2.96, 0]} material={m.roof}>
        <cylinderGeometry args={[0.05, 0.2, 0.14, 20]} />
      </mesh>
      <mesh position={[0.66 * d, 2.88, 0]} material={m.warmLight}>
        <sphereGeometry args={[0.09, 16, 12]} />
      </mesh>
      <pointLight position={[0.66 * d, 2.7, 0]} color="#ffb766" intensity={12} distance={6.5} decay={2} />
      <Pool x={0.66 * d} z={0} color="#ffb766" size={4} opacity={0.32} tex={tex} />
    </group>
  );
}

/* ── Camera rig ───────────────────────────────────────────────────────────── */

function Rig({ reduced }: { reduced: boolean }) {
  const size = useThree((s) => s.size);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  const desktop = size.width >= 1024;
  const target = useMemo(() => {
    // Screen-left in world space for this camera is (-1, 0, 1)/√2.
    const shift = desktop ? 5.6 : 0;
    return new THREE.Vector3(-shift * 0.707, desktop ? 1.6 : 7.6, -1.2 + shift * 0.707);
  }, [desktop]);
  const cur = useRef(new THREE.Vector2());
  useFrame((state) => {
    const cam = state.camera as THREE.OrthographicCamera;
    const t = reduced ? 0 : state.clock.getElapsedTime();
    const px = reduced ? 0 : pointer.current.x;
    const py = reduced ? 0 : pointer.current.y;
    cur.current.x += (px - cur.current.x) * 0.04;
    cur.current.y += (py - cur.current.y) * 0.04;
    const sx = Math.sin(t * 0.15) * 0.5 + cur.current.x * 0.9;
    cam.position.set(target.x + 20 + sx, target.y + 16 - cur.current.y * 1.0, target.z + 20 - sx);
    cam.lookAt(target);
    const zoom = desktop ? size.width / 26 : size.width / 13.5;
    if (Math.abs(cam.zoom - zoom) > 0.01) {
      cam.zoom = zoom;
      cam.updateProjectionMatrix();
    }
  });
  return null;
}

/* ── Scene ─────────────────────────────────────────────────────────────────── */

function World({ copy, reduced, labels }: { copy: SceneCopy; reduced: boolean; labels: boolean }) {
  const m = useMats();
  // Phones get the four steps as an HTML list in hero.tsx instead; floating
  // labels on a 390px canvas pile on top of the buttons.
  const roomy = useThree((st) => st.size.width >= 1024);
  const tex = useMemo(
    () => ({ pool: radial(), sign: shopSign(), stripes: awning(), screen: websiteScreen(), crate: crateLabel(), win: shopWindow(), globe: globeMap() }),
    [],
  );
  return (
    <>
      <color attach="background" args={["#0b1028"]} />
      <fog attach="fog" args={["#0b1028", 34, 60]} />

      {/* Night: cool moonlight key with soft shadows, warm street lamps. */}
      <hemisphereLight args={["#9fb4ff", "#151b33", 0.55]} />
      <directionalLight
        position={[-10, 18, 6]}
        intensity={1.5}
        color="#c9d6ff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-radius={6}
      />
      <directionalLight position={[12, 9, 14]} intensity={0.7} color="#ffd2a8" />
      <Environment resolution={256} environmentIntensity={0.9}>
        <Lightformer intensity={1.6} color="#cfdcff" position={[0, 10, 0]} rotation-x={Math.PI / 2} scale={[16, 16, 1]} />
        <Lightformer intensity={3} color="#ffd1a0" position={[9, 3, 3]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer intensity={1.4} color="#9fb4ff" position={[-9, 3, 0]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer intensity={1.2} color="#ffffff" position={[10, 6, 10]} rotation-y={Math.PI / 4} scale={[10, 5, 1]} />
      </Environment>

      <Ground />
      {/* The server's own blue light on the paving. */}
      <Pool x={0.8} z={0.4} color="#2f5bff" size={10} opacity={0.35} tex={tex.pool} />

      <Belt m={m} />
      <Shop m={m} sign={tex.sign} stripes={tex.stripes} win={tex.win} />
      <Server m={m} screen={tex.screen} globeTex={tex.globe} />
      <Products m={m} />
      <Coins m={m} />
      <Crate m={m} label={tex.crate} />

      <Lamp x={-2.3} z={4.2} m={m} tex={tex.pool} />
      <Lamp x={2.4} z={10.2} flip m={m} tex={tex.pool} />
      <Lamp x={2.5} z={-3.6} flip m={m} tex={tex.pool} />
      <Lamp x={-2.4} z={-6.4} m={m} tex={tex.pool} />

      {labels && roomy && (
        <>
          <Label position={[0, 3.6, SHOP_Z]} n={1} title={copy.labels[0][0]} line={copy.labels[0][1]} />
          <Label position={[-0.4, 3.35, 2.3]} n={2} title={copy.labels[1][0]} line={copy.labels[1][1]} />
          <Label position={[0, 5.9, 0]} n={3} title={copy.labels[2][0]} line={copy.labels[2][1]} />
          <Label position={[1.2, 1.3, CRATE_Z]} n={4} title={copy.labels[3][0]} line={copy.labels[3][1]} />
          <ChatBubble position={[-3.0, 5.0, 4.4]} chat={copy.chat} />
        </>
      )}

      <Rig reduced={reduced} />
      <EffectComposer multisampling={4} enableNormalPass={false}>
        <N8AO halfRes aoRadius={1.2} intensity={2.2} distanceFalloff={0.8} color="#05081a" />
        <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.95} luminanceSmoothing={0.2} />
        <Vignette darkness={0.45} offset={0.3} />
      </EffectComposer>
    </>
  );
}

export default function HeroScene({ copy, active, reduced, onReady }: { copy: SceneCopy; active: boolean; reduced: boolean; onReady: () => void }) {
  const [labels, setLabels] = useState(false);
  return (
    <Canvas
      orthographic
      shadows
      dpr={[1, 1.75]}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      camera={{ position: [20, 16, 20], zoom: 40, near: 0.1, far: 200 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      onCreated={() =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            onReady();
            setLabels(true);
          }),
        )
      }
    >
      <World copy={copy} reduced={reduced} labels={labels} />
    </Canvas>
  );
}
