import { TICK, browser, float, page } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19, Business). Fictional business (Juniper Lane
 * Bookkeeping), example.com-style domain and invented figures only; no real
 * brand logos, no photos.
 */

const tier = (name, price, items, hot) => `
  <div class="card" style="padding:22px 20px;${hot ? "border:2px solid #1f55ff;box-shadow:0 18px 40px -18px rgba(31,85,255,.55)" : ""}">
    <div class="row between"><b style="font-size:19px">${name}</b>${hot ? '<span class="pill info">Popular</span>' : ""}</div>
    <div class="lab" style="margin-top:12px">Starting at</div>
    <div class="kpi" style="margin-top:2px">${price}<span class="muted" style="font-size:16px;font-weight:500">${price.startsWith("$") ? " /mo" : ""}</span></div>
    <div style="margin-top:14px;display:flex;flex-direction:column;gap:9px">
      ${items.map((i) => `<div class="row sm" style="gap:9px">${TICK}<span>${i}</span></div>`).join("")}
    </div>
    <div class="btn${hot ? "" : " ghost"}" style="width:100%;margin-top:18px;height:42px;font-size:16px">${price.startsWith("$") ? "Get started" : "Request a quote"}</div>
  </div>`;

const pricing = `
  <div style="padding:30px 34px">
    <div class="row between" style="margin-bottom:6px"><b style="font-size:18px">Juniper Lane Bookkeeping</b><span class="muted sm">Services · Pricing · Contact</span></div>
    <h1 class="h" style="margin-top:18px">Simple, published pricing</h1>
    <div class="muted md" style="margin-bottom:22px">Pick a package or ask for a quote.</div>
    <div class="grid3">
      ${tier("Essentials", "$275", ["Monthly reconciliation", "Profit &amp; loss report", "Email support"], false)}
      ${tier("Growth", "$475", ["Everything in Essentials", "Payroll", "Sales tax filings"], true)}
      ${tier("Catch-up", "Quote", ["Past months or years", "Fixed project price", "Deadline plan"], false)}
    </div>
  </div>`;

const rate = `
  <div class="lab" style="margin-bottom:12px">TARGET HOURLY RATE</div>
  <div class="row between sm" style="padding:6px 0"><span class="muted">Overhead</span><b>$6,500</b></div>
  <div class="row between sm" style="padding:6px 0"><span class="muted">Owner pay</span><b>$60,000</b></div>
  <div class="row between sm" style="padding:6px 0;border-bottom:1px solid #eef1f6"><span class="muted">Profit 10%</span><b>$6,650</b></div>
  <div class="row between sm" style="padding:8px 0"><span class="muted">÷ Billable hours</span><b>1,152</b></div>
  <div class="row between" style="margin-top:6px;padding:12px 14px;border-radius:10px;background:#f5f8ff"><span style="font-weight:600">Floor rate</span><span class="kpi" style="font-size:30px;color:#1f55ff">$65/hr</span></div>`;

const hours = `
  <div class="lab" style="margin-bottom:10px">40 HOURS WORKED A WEEK</div>
  <div style="display:flex;height:20px;border-radius:7px;overflow:hidden;margin-bottom:12px">
    <span style="flex:60;background:#1f55ff"></span><span style="flex:40;background:#c2d5ff"></span>
  </div>
  <div class="row between sm" style="padding:3px 0"><span class="row" style="gap:8px"><span style="width:12px;height:12px;border-radius:3px;background:#1f55ff"></span>Billable</span><b>24 h</b></div>
  <div class="row between sm" style="padding:3px 0"><span class="row" style="gap:8px"><span style="width:12px;height:12px;border-radius:3px;background:#c2d5ff"></span>Admin, quotes, marketing</span><b>16 h</b></div>`;

export const SCENES_D_BUSINESS = {
  "how-to-price-your-services": ["c", `
    ${browser("juniperlane.example/pricing", pricing, "left:56px;top:96px;width:790px;height:610px")}
    ${float(rate, "right:40px;top:110px;width:340px")}
    ${float(hours, "right:70px;bottom:80px;width:330px")}`],
};

// Quick local preview: node scenes-d-business.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-d-business.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_D_BUSINESS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
