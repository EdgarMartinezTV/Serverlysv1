import { TICK, appwin, float, side } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19, Ecommerce). Fictional store ("Juniper Candle
 * Co."), fictional rates, no real brand logos, no photos.
 */

const storeSide = (on) =>
  side(`<span style="width:30px;height:30px;border-radius:50%;border:2.5px solid #fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:16px">W</span>Dashboard`,
    ["Home", "Orders", "Products", "Customers", "Settings", "Reports", "Marketing"], on);

const zones = [
  ["Local (ZIP 331*)", "Local pickup · Flat rate $5.00", "ok", "Free over $60"],
  ["United States", "Flat rate $7.95 · Free shipping", "info", "Free over $60"],
  ["Canada", "Flat rate $18.00", "grey", "—"],
  ["Rest of the world", "No shipping methods", "warn", "Not shipped"],
];

const zonesTable = `
  <div class="app">${storeSide("Settings")}<div class="main">
    <div class="row" style="gap:22px;font-size:16px;margin-bottom:18px;border-bottom:1px solid #e6e9f0">
      <span class="muted" style="padding-bottom:12px">General</span><span class="muted" style="padding-bottom:12px">Products</span>
      <span style="padding-bottom:10px;font-weight:700;color:#1f55ff;border-bottom:3px solid #1f55ff">Shipping</span>
      <span class="muted" style="padding-bottom:12px">Payments</span><span class="muted" style="padding-bottom:12px">Emails</span>
    </div>
    <div class="row between" style="margin-bottom:16px"><h1 class="h" style="font-size:26px;margin:0">Shipping zones</h1><span class="btn" style="height:40px;font-size:15px">Add zone</span></div>
    <table class="t" style="font-size:16px"><tr><th>Zone name</th><th>Shipping methods</th><th>Free shipping</th></tr>
    ${zones.map(([z, m, tone, f]) => `<tr><td><b>${z}</b></td><td class="muted">${m}</td><td><span class="pill ${tone}">${f}</span></td></tr>`).join("")}
    </table>
    <div class="muted sm" style="margin-top:14px">Zones are matched from top to bottom. Each customer gets the first zone that fits.</div>
  </div></div>`;

const cart = `
  <div class="lab" style="margin-bottom:12px">YOUR CART · 2 ITEMS</div>
  <div class="row between md" style="padding:5px 0"><span>Subtotal</span><b>$48.00</b></div>
  <div class="row between md" style="padding:5px 0"><span>Shipping to 33101</span><b>$7.95</b></div>
  <div style="height:1px;background:#e6e9f0;margin:10px 0"></div>
  <div class="sm" style="margin-bottom:8px">Add <b>$12.00</b> more for free shipping</div>
  <div style="height:12px;border-radius:6px;background:#e9edf4;overflow:hidden"><span style="display:block;width:80%;height:100%;background:#1f55ff;border-radius:6px"></span></div>`;

const dim = `
  <div class="lab" style="margin-bottom:10px">BOX 16 × 12 × 10 in · 3.4 lb</div>
  <div class="row between sm" style="padding:4px 0"><span>Actual weight</span><b>4 lb</b></div>
  <div class="row between sm" style="padding:4px 0"><span>Dimensional weight</span><b>14 lb</b></div>
  <div class="row" style="gap:10px;margin-top:10px">${TICK}<span class="sm"><b>Billed on 14 lb</b> (the larger)</span></div>`;

export const SCENES_D_ECOMMERCE = {
  "set-shipping-rates-online-store": ["c", `
    ${appwin("Juniper Candle Co. · Store settings", zonesTable, "left:56px;top:96px;width:860px;height:560px")}
    ${float(cart, "right:40px;top:120px;width:330px")}
    ${float(dim, "right:70px;top:440px;width:310px")}`],
};
