// Batch 3 (2026-12-13) cover scenes. Fictional businesses and products only.
import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

/** Compact small-business homepage for a browser window. */
const miniSite = (name, photo, headline, sub, cta, nav = ["Services", "About", "Contact"]) => `
  <div style="height:100%;display:flex;flex-direction:column">
    <div class="row between" style="padding:14px 24px;border-bottom:1px solid #eef1f6">
      <div class="row" style="gap:9px;font-weight:700;font-size:17px"><span style="width:24px;height:24px;border-radius:7px;background:#0f172a"></span>${name}</div>
      <div class="row" style="gap:18px;font-size:14px;color:#475569">${nav.map((n) => `<span>${n}</span>`).join("")}<span class="btn" style="height:32px;font-size:13px;padding:0 12px">${cta}</span></div>
    </div>
    <div class="photo" style="flex:1;position:relative;background-image:linear-gradient(90deg,rgba(2,8,30,.8) 0%,rgba(2,8,30,.35) 60%,rgba(2,8,30,0) 100%),url('${PHOTO(photo)}')">
      <div style="position:absolute;left:28px;top:40px;width:340px;color:#fff">
        <div style="font-size:32px;font-weight:700;line-height:1.08;letter-spacing:-.6px">${headline}</div>
        <div style="font-size:15px;margin-top:10px;opacity:.88;line-height:1.4">${sub}</div>
        <div class="row" style="margin-top:18px;gap:10px"><span class="btn" style="height:38px;font-size:15px;background:#fff;color:#0f172a">${cta}</span><span class="btn ghost" style="height:38px;font-size:15px;background:transparent;color:#fff;border-color:rgba(255,255,255,.6)">Call us</span></div>
      </div>
    </div>
  </div>`;

const researchSide = (on) =>
  side(`<span style="width:30px;height:30px;border-radius:8px;background:#22c55e"></span>Product lab`,
    ["Ideas", "Demand", "Competitors", "Margins", "Shipping", "Suppliers", "Notes"], on);

const score = (n) =>
  `<span style="display:inline-flex;gap:3px">${[1, 2, 3, 4, 5].map((i) => `<span style="width:11px;height:11px;border-radius:4px;background:${i <= n ? "#1f55ff" : "#e2e8f0"}"></span>`).join("")}</span>`;

export const SCENES_B3 = {
  "small-business-website-examples": ["b", `
    ${browser("greenpinelandscapes.com", miniSite("Greenpine Landscapes", "landscaping/hero.webp", "Backyards built to be lived in", "Patios, planting and lighting since 2012.", "Free estimate", ["Services", "Projects", "Areas"]), "left:40px;top:70px;width:640px;height:440px")}
    ${browser("studiolumen.salon", miniSite("Studio Lumen", "salon/hero.webp", "Color, cuts and calm", "Open late Thursday and Friday.", "Book now", ["Services", "Team", "Prices"]), "left:270px;top:330px;width:540px;height:430px")}
    ${float(`
      <div class="row between" style="margin-bottom:8px"><b style="font-size:20px">Patterns to copy</b><span class="pill info">15 sites</span></div>
      ${[["One clear, repeated CTA", 1], ["Hours and address up top", 1], ["Real photos of real work", 1], ["Tap-to-call on mobile", 1], ["Six equal buttons", 2]].map(([t, s]) => `<div class="row" style="padding:12px 0;border-bottom:1px solid #eef1f6;font-size:17px">${s === 1 ? TICK : X}<span>${t}</span></div>`).join("")}`, "right:40px;top:96px;width:340px")}
    ${float(`<div class="row" style="gap:12px"><span style="width:40px;height:40px;border-radius:50%;background:#1f55ff;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:700">★</span><div><div style="font-weight:700;font-size:17px">Lesson: say what, where, next</div><div class="muted sm">in the first screen</div></div></div>`, "right:60px;bottom:60px;padding:16px 20px")}`],

  "best-products-to-sell-online": ["e", `
    ${appwin("Product lab · Idea shortlist", `<div class="app">${researchSide("Ideas")}<div class="main gray">
      <div class="row between"><h1 class="h">Idea shortlist</h1><span class="pill ok">3 pass all tests</span></div>
      <div class="card" style="margin-top:16px;padding:16px 20px">
        <div class="row between" style="margin-bottom:8px"><span class="lab">Search interest, 5 years (relative 0–100)</span><span class="pill grey">Loose-leaf tea refills</span></div>
        ${chart([38, 42, 40, 45, 48, 46, 52, 55, 53, 58, 62, 60, 66], 500, 120, { color: "#16a34a" })}
      </div>
      <div class="card" style="margin-top:14px;padding:6px 8px">
        <table class="t" style="font-size:16px"><tr><th>Idea</th><th>Demand</th><th>Margin</th><th>Ships</th><th>Rules</th></tr>
        ${[["Tea refill pouches", 4, 4, 1, 1], ["Knitting kits", 4, 3, 1, 1], ["Planner templates", 3, 5, 1, 1], ["Wooden toys", 4, 3, 1, 2], ["Patio furniture", 3, 2, 2, 1]].map(([n, d, m, s, r]) => `<tr><td><b>${n}</b></td><td>${score(d)}</td><td>${score(m)}</td><td>${s === 1 ? TICK : X}</td><td>${r === 1 ? '<span class="pill ok">Simple</span>' : '<span class="pill warn">Testing</span>'}</td></tr>`).join("")}</table>
      </div>
    </div></div>`, "left:40px;top:70px;width:830px;height:760px")}
    ${float(`<div class="lab">Profit per order (after shipping, fees, returns, ads)</div><div class="big" style="color:#16a34a">$8.04</div><div class="muted sm">on a $40 sale</div>`, "right:28px;top:300px;width:300px")}`],
};

export const renderB3 = (slug) => {
  const [tone, html] = SCENES_B3[slug];
  return page(tone, html);
};
