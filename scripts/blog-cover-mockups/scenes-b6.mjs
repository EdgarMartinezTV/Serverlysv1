import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

/**
 * Batch 6 covers (2026-12-13). Fictional products and names only, no real
 * brand logos. Photos from public/industries via PHOTO().
 */

const homeSite = `
  <div style="height:100%;display:flex;flex-direction:column">
    <div class="row between" style="padding:18px 32px;border-bottom:1px solid #eef1f6">
      <div class="row" style="gap:10px;font-weight:700;font-size:20px"><span style="width:30px;height:30px;border-radius:8px;background:#0f172a"></span>Northgate Home Services</div>
      <div class="row" style="gap:26px;font-size:16px;color:#475569"><span>Services</span><span>Areas</span><span>Contact</span><span class="btn" style="height:38px;font-size:15px;padding:0 16px">Get a quote</span></div>
    </div>
    <div class="photo" style="flex:1;position:relative;background-image:linear-gradient(90deg,rgba(2,8,30,.78) 0%,rgba(2,8,30,.35) 55%,rgba(2,8,30,0) 100%),url('${PHOTO("service-business/hero.webp")}')">
      <div style="position:absolute;left:40px;top:64px;width:430px;color:#fff">
        <div style="font-size:44px;font-weight:700;line-height:1.05;letter-spacing:-1px">Repairs done right, the first time</div>
        <div style="font-size:19px;margin-top:16px;opacity:.88;line-height:1.4">Plumbing, electrical and handyman work across the county.</div>
      </div>
    </div>
  </div>`;

const handoff = `
  <div class="row" style="gap:12px;margin-bottom:14px"><span style="width:44px;height:44px;border-radius:50%;background:#1f55ff;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:700">AI</span><div><div style="font-weight:700;font-size:19px">Support assistant</div><div class="sm muted">AI assistant · a person can join anytime</div></div></div>
  <div style="display:flex;flex-direction:column;gap:10px">
    <div class="bubble me">Do you cover Riverside? My sink is leaking.</div>
    <div class="bubble bot">Yes, Riverside is in our service area. I can book a visit or pass you to the team.</div>
    <div class="bubble me">I want a refund for last week's job</div>
    <div class="bubble bot">I'll bring in a person for that. They'll see this chat, so you won't need to repeat anything.</div>
  </div>`;

const sources = `
  <div class="lab" style="margin-bottom:10px">ANSWERED FROM</div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${TICK}<span>Service areas page</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${TICK}<span>Booking policy</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${X}<span>Refunds: handed to a person</span></div>`;

const node = (title, sub, color, pos) =>
  `<div class="card" style="position:absolute;${pos};width:230px;height:74px;padding:16px 18px;box-shadow:0 12px 30px -12px rgba(2,8,40,.25)"><div class="row" style="gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:${color};flex:none"></span><div><div style="font-weight:700;font-size:17px">${title}</div><div class="sm muted">${sub}</div></div></div></div>`;

const flow = `
  <div class="app">
    ${side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>Flowdesk`, ["Workflows", "Runs", "Credentials", "Templates", "Settings"], "Workflows")}
    <div class="main gray" style="position:relative">
      <div class="row between" style="margin-bottom:8px"><h1 class="h" style="font-size:26px">New enquiry → booked job</h1><span class="pill ok">Active</span></div>
      <svg width="770" height="600" style="position:absolute;left:0;top:0" fill="none" stroke="#9db5ff" stroke-width="3">
        <path d="M262 127 H300"/><path d="M415 164 V220"/><path d="M415 294 V322 H147 V350"/><path d="M415 322 V350"/>
      </svg>
      ${node("Website form", "Trigger · new entry", "#f59e0b", "left:32px;top:90px")}
      ${node("AI: classify", "Sorts the request", "#8b5cf6", "left:300px;top:90px")}
      ${node("AI: extract", "Name, phone, service", "#8b5cf6", "left:300px;top:220px")}
      ${node("Add to CRM", "Contact + deal", "#16a34a", "left:32px;top:350px")}
      ${node("Notify the team", "Summary message", "#1f55ff", "left:300px;top:350px")}
    </div>
  </div>`;

export const SCENES_B6 = {
  "build-an-ai-customer-service-agent": ["a", `
    ${browser("northgatehomeservices.com", homeSite, "left:64px;top:84px;width:920px;height:760px")}
    ${float(handoff, "right:48px;top:120px;width:420px")}
    ${float(sources, "left:120px;bottom:48px;width:330px")}
    ${float(`<div class="row" style="gap:12px"><span class="pill info">Handed off</span><div class="sm"><b>Maria (Support)</b> joined the chat</div></div>`, "right:120px;bottom:60px;padding:16px 20px")}`],

  "automate-your-business-with-ai": ["c", `
    ${appwin("Flowdesk · Workflow editor", flow, "left:64px;top:84px;width:1000px;height:760px")}
    ${float(`
      <div class="lab" style="margin-bottom:8px">LAST 7 DAYS</div>
      <div class="kpi">142 runs</div>
      <div class="row sm" style="gap:8px;margin:6px 0 12px">${TICK}<span>139 succeeded</span><span class="pill warn" style="margin-left:6px">3 retried</span></div>
      ${chart([30, 42, 38, 55, 48, 62, 70], 260, 70)}`, "right:40px;top:150px;width:310px")}
    ${float(`<div class="row" style="gap:12px">${RING}<div><div style="font-weight:700;font-size:17px">Waiting for approval</div><div class="muted sm">AI draft reply · send to customer?</div></div><span class="btn" style="height:38px;font-size:15px;padding:0 16px">Approve</span></div>`, "right:70px;bottom:56px;padding:16px 20px")}`],
};

// Convenience for a quick local preview: node scenes-b6.mjs > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-b6.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_B6[process.argv[2]];
  process.stdout.write(page(tone, html));
}
