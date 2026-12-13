// Cover mockups for batch 4 (2026-12-13): business + SEO articles.
// Fictional product screens and fictional company names only.
import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

void X; void page;

const MAINW = "left:64px;top:84px;width:1072px;height:760px";

/** Small business site used inside a browser. */
const site = (name, photo, headline, sub, cta = "Book now", nav = ["Services", "About", "Contact"]) => `
  <div style="height:100%;display:flex;flex-direction:column">
    <div class="row between" style="padding:18px 32px;border-bottom:1px solid #eef1f6">
      <div class="row" style="gap:10px;font-weight:700;font-size:20px"><span style="width:30px;height:30px;border-radius:8px;background:#0f172a"></span>${name}</div>
      <div class="row" style="gap:26px;font-size:16px;color:#475569">${nav.map((n) => `<span>${n}</span>`).join("")}<span class="btn" style="height:38px;font-size:15px;padding:0 16px">${cta}</span></div>
    </div>
    <div class="photo" style="flex:1;position:relative;background-image:linear-gradient(90deg,rgba(2,8,30,.78) 0%,rgba(2,8,30,.35) 55%,rgba(2,8,30,0) 100%),url('${PHOTO(photo)}')">
      <div style="position:absolute;left:40px;top:64px;width:470px;color:#fff">
        <div style="font-size:46px;font-weight:700;line-height:1.05;letter-spacing:-1px">${headline}</div>
        <div style="font-size:19px;margin-top:16px;opacity:.88;line-height:1.4">${sub}</div>
        <div class="row" style="margin-top:26px"><span class="btn" style="background:#fff;color:#0f172a">${cta}</span><span class="btn ghost" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.6)">Call us</span></div>
      </div>
    </div>
  </div>`;

const checklist = (items) =>
  items.map(([t, s]) => `<div class="row" style="padding:13px 0;border-bottom:1px solid #eef1f6;font-size:18px">${s === 1 ? TICK : RING}<span style="${s === 0 ? "color:#64748b" : ""}">${t}</span></div>`).join("");

const tier = (t) => {
  const c = { "Very low": "ok", Low: "info", Moderate: "warn", High: "bad" }[t];
  return `<span class="pill ${c}">${t}</span>`;
};

export const SCENES_B4 = {
  "profitable-business-ideas": ["b", `
    ${appwin("Idea board", `<div class="app">${side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>Launchpad`, ["Ideas", "Budget", "Customers", "Pricing", "Notes"], "Ideas", true)}<div class="main">
      <div class="row between" style="margin-bottom:18px"><div><h1 class="h">Business ideas</h1><div class="muted sm">30 ideas · sorted by startup cost</div></div><span class="btn">+ Add idea</span></div>
      <div class="row" style="gap:8px;margin-bottom:16px">${["All", "Services", "Online", "Trades", "Food", "AI"].map((f, i) => `<span class="pill ${i === 0 ? "info" : "grey"}" style="font-size:15px">${f}</span>`).join("")}</div>
      <table class="t"><tr><th>Idea</th><th>Group</th><th>Startup cost</th></tr>
      ${[["Residential cleaning", "Services", "Very low"], ["Bookkeeping", "Services", "Very low"], ["AI automation setup", "AI", "Very low"], ["Pressure washing", "Services", "Low"], ["Home bakery", "Food", "Low"], ["Home inspection", "Trades", "Moderate"], ["Food truck", "Food", "High"]].map(([n, g, c]) => `<tr><td style="font-weight:600">${n}</td><td class="muted">${g}</td><td>${tier(c)}</td></tr>`).join("")}</table>
    </div></div>`, "left:48px;top:84px;width:800px;height:760px")}
    ${float(`<div style="font-weight:700;font-size:20px;margin-bottom:4px">Before you invest</div><div class="muted sm" style="margin-bottom:6px">Residential cleaning</div>${checklist([["Talked to 10 customers", 1], ["Checked local license", 1], ["Insurance quote", 1], ["3 paying customers", 0]])}`, "right:44px;top:270px;width:340px")}
    ${float(`<div class="lab">Paying customers</div><div class="row" style="gap:10px;align-items:baseline"><span class="kpi" style="color:#1f55ff">2 / 3</span><span class="muted sm">this month</span></div>`, "right:120px;bottom:60px;width:260px")}`],

  "start-a-business-with-500-dollars": ["d", `
    ${appwin("Startup budget", `<div class="app">${side(`<span style="width:30px;height:30px;border-radius:8px;background:#22c55e"></span>Ledger`, ["Overview", "Budget", "Expenses", "Income", "Taxes"], "Budget")}<div class="main gray">
      <div class="row between" style="margin-bottom:16px"><div><h1 class="h">Launch budget</h1><div class="muted sm">Service business · first month</div></div><span class="pill ok" style="font-size:16px">On budget</span></div>
      <div class="card" style="margin-bottom:16px"><div class="row between" style="margin-bottom:10px"><b class="md">$469.20 planned</b><span class="muted sm">of $500.00</span></div>
        <div style="display:flex;height:16px;border-radius:8px;overflow:hidden;background:#eef1f6">${[[25, "#1f55ff"], [10, "#5f8bff"], [16.7, "#0b2080"], [4.2, "#94b4ff"], [8, "#f59e0b"], [30, "#22c55e"]].map(([w, c]) => `<span style="width:${w}%;background:${c}"></span>`).join("")}</div></div>
      <div class="card" style="padding:6px 22px">${[["Business registration", "$125.00", "#1f55ff"], ["Local license", "$50.00", "#5f8bff"], ["Hosting + free domain, 12 months", "$83.40", "#0b2080"], ["Business email, 3 months", "$20.80", "#94b4ff"], ["Cards and flyers", "$40.00", "#f59e0b"], ["Tools and supplies", "$150.00", "#22c55e"]].map(([l, v, c]) => `<div class="row between" style="padding:13px 0;border-bottom:1px solid #eef1f6;font-size:18px"><span class="row" style="gap:12px"><span style="width:12px;height:12px;border-radius:4px;background:${c}"></span>${l}</span><b>${v}</b></div>`).join("")}</div>
    </div></div>`, "left:48px;top:84px;width:800px;height:760px")}
    ${float(`<div class="lab">Cushion left</div><div class="big" style="color:#16a34a">$30.80</div><div class="muted sm">for the cost you didn't plan</div>`, "right:48px;top:250px;width:270px")}
    ${float(`<div class="row" style="gap:12px">${TICK}<div><div style="font-weight:700;font-size:18px">EIN received</div><div class="muted sm">Cost: $0</div></div></div>`, "right:90px;bottom:90px;padding:16px 22px")}`],

  "how-to-start-a-cleaning-business": ["e", `
    ${browser("sparrowcleaning.com", site("Sparrow Cleaning Co.", "service-business/photo-1.webp", "Homes cleaned the way you'd do it", "Weekly, biweekly and one-time cleans. Insured and bonded.", "Get a quote", ["Services", "Reviews"]), "left:48px;top:84px;width:800px;height:620px")}
    ${float(`
      <div style="font-weight:700;font-size:20px;margin-bottom:14px">Instant quote</div>
      <div class="grid2" style="gap:10px;margin-bottom:12px">${[["Bedrooms", "3"], ["Bathrooms", "2"]].map(([l, v]) => `<div><div class="lab" style="margin-bottom:4px">${l}</div><div class="sel">${v}<span class="muted">▾</span></div></div>`).join("")}</div>
      <div class="lab" style="margin-bottom:4px">Service</div><div class="sel" style="margin-bottom:12px">Deep clean<span class="muted">▾</span></div>
      <div class="lab" style="margin-bottom:4px">How often</div><div class="row" style="gap:8px;margin-bottom:16px">${["Once", "Weekly", "Biweekly"].map((f, i) => `<span class="pill ${i === 2 ? "info" : "grey"}" style="font-size:15px">${f}</span>`).join("")}</div>
      <div class="row between" style="padding:12px 14px;border-radius:10px;background:#f1f5ff;margin-bottom:14px"><span class="muted">Sample estimate</span><b style="font-size:20px;color:#1f55ff">Range shown</b></div>
      <span class="btn" style="width:100%">Request my quote</span>`, "right:44px;top:130px;width:360px")}
    ${float(`<div class="row" style="gap:12px">${TICK}<div><div style="font-weight:700;font-size:18px">New quote request</div><div class="muted sm">Deep clean · 3 bed · 2 bath</div></div></div>`, "left:110px;bottom:40px;padding:16px 22px")}`],

  "how-to-rank-on-google": ["a", `
    ${appwin("Search performance", `<div class="app">${side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>Site insights`, ["Overview", "Performance", "Pages", "Sitemaps", "Page speed", "Links"], "Performance", true)}<div class="main">
      <div class="row between" style="margin-bottom:16px"><div><h1 class="h">Search performance</h1><div class="muted sm">Last 6 months · web search</div></div><span class="pill grey" style="font-size:15px">yourbrand.com</span></div>
      <div class="grid4" style="margin-bottom:18px">${[["Clicks", "4.2K", "#1f55ff"], ["Impressions", "96K", "#5f8bff"], ["Avg. CTR", "4.4%", "#0b2080"], ["Avg. position", "11.8", "#f59e0b"]].map(([l, v, c]) => `<div class="card" style="border-top:4px solid ${c};padding:14px 16px"><div class="lab">${l}</div><div class="kpi">${v}</div></div>`).join("")}</div>
      <div class="card" style="margin-bottom:16px">${chart([8, 10, 9, 14, 13, 18, 22, 21, 28, 33, 38, 44, 52], 690, 150, { mark: { i: 6, text: "Titles rewritten", w: 160 } })}</div>
      <table class="t"><tr><th>Top query</th><th>Clicks</th><th>Position</th></tr>
      ${[["drain cleaning near me", "612", "3.1"], ["emergency plumber open now", "388", "5.4"], ["water heater repair cost", "241", "8.9"]].map(([q, c, p]) => `<tr><td>${q}</td><td>${c}</td><td><span class="pill ok">${p}</span></td></tr>`).join("")}</table>
    </div></div>`, MAINW)}
    ${float(`<div class="row" style="gap:10px;margin-bottom:8px"><span style="width:26px;height:26px;border-radius:50%;background:#e0eaff"></span><div class="sm"><b>Northside Plumbing</b><div class="muted" style="font-size:13px">northsideplumbing.com › drain-cleaning</div></div></div><div style="font-size:20px;color:#1a0dab;font-weight:600;margin-bottom:4px">Drain Cleaning Near You | Same-Day Service</div><div class="muted sm" style="line-height:1.4">Clogged drain? Licensed plumbers clear kitchen, bathroom and main lines. Upfront quotes before we start.</div>`, "right:36px;bottom:40px;width:400px")}`],
};
