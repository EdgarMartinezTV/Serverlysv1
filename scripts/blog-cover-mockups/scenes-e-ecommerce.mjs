import { TICK, RING, appwin, float, side, page } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, Ecommerce). A store dashboard "Returns" queue
 * for a fictional shop (Maple & Wool, maplewool.example), a gift-return
 * float offering exchange / store credit first, and a refund-status chat.
 * Fictional orders and figures, no real brand logos, no photos.
 */

const storeSide = (on) =>
  side(`<span style="width:30px;height:30px;border-radius:50%;border:2.5px solid #fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:16px">M</span>Maple &amp; Wool`,
    ["Home", "Orders", "Returns", "Products", "Customers", "Settings"], on);

const rows = [
  ["#4821", "Wool scarf · gift", "Exchange · size", "info", "Exchange"],
  ["#4794", "Knit beanie", "Arrived · inspect", "warn", "Inspect"],
  ["#4760", "Cardigan · gift", "Store credit issued", "ok", "Done"],
  ["#4733", "Mittens set", "Refunded Dec 22", "ok", "Done"],
];

const queue = `
  <div class="app">${storeSide("Returns")}<div class="main gray" style="padding:24px 28px">
    <div class="row between" style="margin-bottom:14px">
      <h1 class="h" style="font-size:26px;margin:0">Returns</h1>
      <span class="pill info">Holiday window · until Jan 31</span>
    </div>
    <div class="grid3" style="margin-bottom:14px">
      <div class="card" style="padding:14px 16px"><div class="lab">OPEN</div><div class="kpi">12</div></div>
      <div class="card" style="padding:14px 16px"><div class="lab">EXCHANGES</div><div class="kpi">7</div></div>
      <div class="card" style="padding:14px 16px"><div class="lab">REFUNDS</div><div class="kpi">3</div></div>
    </div>
    <div class="card" style="padding:0;overflow:hidden">
      <table class="t" style="font-size:15px"><tr><th>Order</th><th>Item</th><th>Status</th><th></th></tr>
      ${rows.map(([o, i, s, tone, p]) => `<tr><td><b>${o}</b></td><td>${i}</td><td class="muted">${s}</td><td><span class="pill ${tone}">${p}</span></td></tr>`).join("")}
      </table>
    </div>
  </div></div>`;

const gift = `
  <div class="lab" style="margin-bottom:10px">RETURN A GIFT · ORDER #4821</div>
  <div style="font-size:18px;font-weight:700;margin-bottom:12px">What would you like instead?</div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span><b>Swap size or color</b> · free label</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span>Store credit</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span class="muted">Refund to buyer</span></div>`;

const chat = `
  <div class="lab" style="margin-bottom:10px">WEBSITE CHAT</div>
  <div class="bubble me" style="font-size:15px;margin-bottom:8px">Where is my refund?</div>
  <div class="bubble bot" style="font-size:15px;max-width:92%">We sent it Dec 22. Banks can take 5–10 business days to show it.</div>`;

export const SCENES_E_ECOMMERCE = {
  "handle-holiday-returns-online-store": ["c", `
    ${appwin("Maple &amp; Wool · Store admin", queue, "left:56px;top:96px;width:860px;height:600px")}
    ${float(gift, "right:40px;top:110px;width:340px")}
    ${float(chat, "right:66px;top:420px;width:320px")}`],
};

// Quick local preview: node scenes-e-ecommerce.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-e-ecommerce.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_E_ECOMMERCE[process.argv[2]];
  process.stdout.write(page(tone, html));
}
