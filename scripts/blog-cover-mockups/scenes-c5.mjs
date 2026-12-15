import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

/**
 * Batch C5 covers (2026-12-14). Fictional products and names only, no real
 * brand logos. Photos from public/industries via PHOTO().
 */

const campaign = `
  <div class="app">
    ${side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>Mailwise`, ["Campaigns", "Audience", "Automations", "Forms", "Reports"], "Automations")}
    <div class="main gray">
      <div class="row between" style="margin-bottom:18px"><h1 class="h" style="font-size:26px">Welcome sequence</h1><span class="pill ok">Active</span></div>
      <div style="display:flex;flex-direction:column;gap:14px">
        <div class="card row" style="gap:14px"><span class="pill info">Trigger</span><div><div style="font-weight:700;font-size:18px">Joins list from website form</div><div class="sm muted">Double opt-in confirmed</div></div></div>
        <div class="card row between"><div class="row" style="gap:14px">${TICK}<div><div style="font-weight:700;font-size:18px">1. Welcome + your free checklist</div><div class="sm muted">Immediately</div></div></div><span class="sm muted">Click rate 31%</span></div>
        <div class="card row between"><div class="row" style="gap:14px">${TICK}<div><div style="font-weight:700;font-size:18px">2. Our best seasonal tip</div><div class="sm muted">Wait 3 days</div></div></div><span class="sm muted">Click rate 18%</span></div>
        <div class="card row between"><div class="row" style="gap:14px">${RING}<div><div style="font-weight:700;font-size:18px">3. Book your first visit</div><div class="sm muted">Wait 4 days</div></div></div><span class="pill grey">Scheduled</span></div>
      </div>
    </div>
  </div>`;

const signup = `
  <div style="height:100%;display:flex;flex-direction:column">
    <div class="row between" style="padding:18px 28px;border-bottom:1px solid #eef1f6">
      <div class="row" style="gap:10px;font-weight:700;font-size:19px"><span style="width:28px;height:28px;border-radius:8px;background:#0f172a"></span>Fernway Garden Care</div>
      <span class="btn" style="height:36px;font-size:15px;padding:0 14px">Get a quote</span>
    </div>
    <div class="photo" style="flex:1;position:relative;background-image:linear-gradient(90deg,rgba(2,8,30,.78) 0%,rgba(2,8,30,.25) 70%),url('${PHOTO("landscaping/hero.webp")}')">
      <div style="position:absolute;left:30px;top:44px;width:330px;color:#fff">
        <div style="font-size:30px;font-weight:700;line-height:1.1">Seasonal garden tips, once a month</div>
        <div class="row" style="gap:8px;margin-top:20px"><span style="flex:1;height:44px;border-radius:10px;background:#fff;color:#64748b;display:flex;align-items:center;padding:0 14px;font-size:16px">you@email.com</span><span class="btn">Join</span></div>
        <div style="font-size:14px;margin-top:10px;opacity:.85">One email a month. Unsubscribe anytime.</div>
      </div>
    </div>
  </div>`;

const canvasCell = (title, text) =>
  `<div class="card" style="padding:14px 16px"><div class="lab" style="margin-bottom:6px">${title}</div><div style="font-size:15px;line-height:1.35">${text}</div><div class="line" style="margin-top:10px;width:80%"></div></div>`;

const leanPlan = `
  <div class="main gray" style="height:100%">
    <div class="row between" style="margin-bottom:16px"><h1 class="h" style="font-size:26px">Harbor Lane · One-page plan</h1><span class="pill info">Draft 2</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
      ${canvasCell("CUSTOMER SEGMENTS", "Homeowners and shopfronts within 15 miles")}
      ${canvasCell("VALUE PROPOSITION", "Online quotes, fixed arrival windows")}
      ${canvasCell("CHANNELS", "Website, referrals")}
      ${canvasCell("KEY ACTIVITIES", "Cleaning, fast quotes, routing")}
      ${canvasCell("KEY RESOURCES", "Van, equipment, booking system")}
      ${canvasCell("REVENUE STREAMS", "One-off cleans, quarterly plan")}
      ${canvasCell("COST STRUCTURE", "Van loan, insurance, fuel, supplies")}
      ${canvasCell("KEY PARTNERSHIPS", "Property managers, supplier")}
      ${canvasCell("CUSTOMER RELATIONSHIPS", "Reminders, follow-up after visits")}
    </div>
  </div>`;

export const SCENES_C5 = {
  "email-marketing-for-small-business": ["a", `
    ${appwin("Mailwise · Automations", campaign, "left:64px;top:84px;width:960px;height:700px")}
    ${float(signup.replace("height:100%", "height:330px"), "right:40px;top:110px;width:420px;padding:0;overflow:hidden")}
    ${float(`
      <div class="lab" style="margin-bottom:8px">SUBSCRIBERS · LAST 90 DAYS</div>
      <div class="kpi">+214</div>
      ${chart([12, 18, 22, 30, 34, 45, 52, 61], 280, 70)}
      <div class="row sm" style="gap:8px;margin-top:10px">${TICK}<span>SPF, DKIM, DMARC pass</span></div>`, "right:80px;bottom:50px;width:330px")}`],

  "how-to-write-a-business-plan": ["c", `
    ${appwin("Plan · Harbor Lane Window Cleaning", leanPlan, "left:64px;top:84px;width:900px;height:700px")}
    ${float(`
      <div class="lab" style="margin-bottom:10px">BREAK-EVEN</div>
      <div class="mono" style="font-size:16px;color:#334155;line-height:1.5">$1,500 ÷ ($180 − $30)</div>
      <div class="kpi" style="margin-top:6px">10 jobs / month</div>
`, "right:40px;top:130px;width:320px")}
    ${float(`
      <div class="lab" style="margin-bottom:8px">STARTUP COSTS</div>
      <div class="row between sm" style="padding:5px 0"><span>Used van</span><b>$6,000</b></div>
      <div class="row between sm" style="padding:5px 0"><span>Equipment</span><b>$1,500</b></div>
      <div class="row between sm" style="padding:5px 0"><span>Reserve</span><b>$2,500</b></div>
      <div class="row between sm muted" style="padding:5px 0"><span>Licenses, insurance, website…</span><b>$900</b></div>
      <div class="row between" style="padding:8px 0 0;border-top:1px solid #e6e9f0;margin-top:6px;font-weight:700"><span>Total</span><span>$10,900</span></div>`, "right:90px;bottom:50px;width:290px")}`],
};

// Convenience for a quick local preview: node scenes-c5.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-c5.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_C5[process.argv[2]];
  process.stdout.write(page(tone, html));
}
