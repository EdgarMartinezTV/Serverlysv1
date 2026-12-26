import { TICK, RING, appwin, float, side, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26, Ecommerce): sales-tax-for-online-stores.
 * A store admin "Sales by state" screen for a fictional candle shop (Alder
 * Lane Candles) with progress toward each state's economic nexus threshold,
 * matching the article's worked example, plus a register-first checklist and
 * a checkout card. Fictional shop and figures, no real logos, no photos.
 */

const shopSide = side(`<span style="width:30px;height:30px;border-radius:9px;background:#1f55ff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:16px">A</span>Alder Lane`,
  ["Home", "Orders", "Products", "Sales tax", "Shipping", "Settings"], "Sales tax");

const bar = (pct, color) =>
  `<div style="width:150px;height:10px;border-radius:6px;background:#e9edf4;overflow:hidden"><div style="width:${pct}%;height:100%;border-radius:6px;background:${color}"></div></div>`;

const row = (state, sales, meter, limit, pill) =>
  `<tr><td><b>${state}</b></td><td>${sales}</td><td>${meter}<div class="muted" style="font-size:13px;margin-top:5px">${limit}</div></td><td>${pill}</td></tr>`;

const screen = `
  <div class="app">${shopSide}<div class="main" style="padding:26px 28px">
    <h1 class="h" style="font-size:27px">Sales by state</h1>
    <div class="muted sm" style="margin-bottom:18px">Own website, last 12 months · updated monthly</div>
    <table class="t">
      <tr><th>State</th><th>Sales</th><th>Threshold</th><th>Status</th></tr>
      ${row("Florida", "$38,000", bar(100, "#16a34a"), "Home state", `<span class="pill ok">Collecting</span>`)}
      ${row("Illinois", "$104,000", bar(100, "#dc2626"), "$100,000 passed", `<span class="pill bad">Register</span>`)}
      ${row("Washington", "$83,000", bar(83, "#f59e0b"), "83% of $100,000", `<span class="pill warn">Watch</span>`)}
      ${row("Texas", "$41,000", bar(8, "#1f55ff"), "8% of $500,000", `<span class="pill grey">Below</span>`)}
      ${row("Oregon", "$12,000", bar(0, "#1f55ff"), "No state sales tax", `<span class="pill grey">None</span>`)}
    </table>
  </div></div>`;

const step = (done, t) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${t}</span></div>`;

const steps = `
  <div class="lab" style="margin-bottom:8px">ILLINOIS · NEXT STEPS</div>
  ${step(true, "Threshold passed")}
  ${step(true, "Permit requested")}
  ${step(false, "Turn on collection")}
  ${step(false, "Place a test order")}`;

const line = (a, b, strong) =>
  `<div class="row between" style="padding:7px 0;font-size:16px;${strong ? "font-weight:700;border-top:1px solid #e6e9f0;margin-top:4px;padding-top:11px" : ""}"><span class="${strong ? "" : "muted"}">${a}</span><span>${b}</span></div>`;

const checkout = `
  <div class="lab" style="margin-bottom:6px">CHECKOUT · FLORIDA</div>
  ${line("Candle set", "$50.00")}
  ${line("State tax (6%)", "$3.00")}
  ${line("Total", "$53.00", true)}`;

export const SCENES_G_ECOMMERCE = {
  "sales-tax-for-online-stores": ["a", `
    ${appwin("Alder Lane Candles · Sales tax", screen, "left:40px;top:125px;width:850px;height:540px")}
    ${float(steps, "right:32px;top:175px;width:290px")}
    ${float(checkout, "right:32px;top:455px;width:290px")}`],
};

// Quick local preview: node scenes-g-ecommerce.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-ecommerce.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_ECOMMERCE[process.argv[2]];
  process.stdout.write(page(tone, html));
}
