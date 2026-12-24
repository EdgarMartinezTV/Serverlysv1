import { TICK, RING, appwin, float, side, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, Ecommerce). A store payments admin showing an
 * open dispute ("Product not received") for a fictional shop (Fernhill
 * Candle Co., fernhill.example) with an evidence checklist, a respond-by
 * float, and a card-statement float showing a clear billing descriptor.
 * Fictional orders, figures and tracking, no real brand logos, no photos.
 */

const storeSide = (on) =>
  side(`<span style="width:30px;height:30px;border-radius:50%;border:2.5px solid #fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:16px">F</span>Fernhill`,
    ["Home", "Orders", "Payments", "Disputes", "Customers", "Settings"], on);

const ev = [
  [true, "Tracking + delivery confirmation", "Delivered Dec 6"],
  [true, "Shipping address matches billing (AVS)", "Passed"],
  [true, "Customer emails about the order", "2 messages"],
  [true, "Refund policy shown at checkout", "Screenshot"],
  [false, "Short written summary", "Draft"],
];

const detail = `
  <div class="app">${storeSide("Disputes")}<div class="main gray" style="padding:24px 28px">
    <div class="row between" style="margin-bottom:6px">
      <h1 class="h" style="font-size:26px;margin:0">Dispute · Order #4821</h1>
      <span class="pill warn">Needs response</span>
    </div>
    <div class="muted" style="font-size:15px;margin-bottom:16px">Reason: Product not received · $84.00 · Lavender candle set</div>
    <div class="grid3" style="margin-bottom:14px">
      <div class="card" style="padding:14px 16px"><div class="lab">SHIPPED</div><div style="font-size:20px;font-weight:700;margin-top:4px">Dec 3</div></div>
      <div class="card" style="padding:14px 16px"><div class="lab">DELIVERED</div><div style="font-size:20px;font-weight:700;margin-top:4px">Dec 6</div></div>
      <div class="card" style="padding:14px 16px"><div class="lab">SIGNATURE</div><div style="font-size:20px;font-weight:700;margin-top:4px">On file</div></div>
    </div>
    <div class="card" style="padding:16px 18px">
      <div class="lab" style="margin-bottom:8px">EVIDENCE</div>
      ${ev.map(([done, t, s]) => `<div class="row between" style="padding:8px 0;border-bottom:1px solid #eef1f6;font-size:16px"><span class="row" style="gap:10px">${done ? TICK : RING}<span>${t}</span></span><span class="pill ${done ? "ok" : "grey"}">${s}</span></div>`).join("")}
    </div>
  </div></div>`;

const deadline = `
  <div class="lab" style="margin-bottom:8px">RESPOND BY</div>
  <div style="font-size:30px;font-weight:700;letter-spacing:-.5px">Jan 14</div>
  <div class="muted" style="font-size:15px;margin:4px 0 14px">9 days left · one response</div>
  <div style="background:#1f55ff;color:#fff;border-radius:10px;padding:10px 14px;font-weight:600;font-size:15px;text-align:center">Submit evidence</div>`;

const statement = `
  <div class="lab" style="margin-bottom:10px">CARD STATEMENT</div>
  <div class="row between" style="font-size:15px;padding:6px 0;border-bottom:1px solid #eef1f6"><b>FERNHILL* CANDLES</b><span>$84.00</span></div>
  <div class="row between muted" style="font-size:14px;padding:6px 0"><span>Dec 2 · matches store name</span>${TICK}</div>`;

export const SCENES_F_ECOMMERCE = {
  "prevent-chargebacks-online-store": ["a", `
    ${appwin("Fernhill Candle Co. · Payments", detail, "left:40px;top:100px;width:810px;height:600px")}
    ${float(deadline, "right:28px;top:150px;width:300px")}
    ${float(statement, "right:28px;top:430px;width:300px")}`],
};

// Quick local preview: node scenes-f-ecommerce.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-ecommerce.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_ECOMMERCE[process.argv[2]];
  process.stdout.write(page(tone, html));
}
