// Cover scenes for batch 5 of the 2026-12-13 article program (Marketing).
// Generic fictional product screens; no real brand logos; photos from public/industries only.
import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

const MAIN = "left:64px;top:84px;width:920px;height:760px";

const consoleSide = (on) =>
  side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>Search Console`,
    ["Overview", "Performance", "URL inspection", "Pages", "Sitemaps", "Links", "Manual actions"], on, true);

const adsSide = (on) =>
  side(`<span style="width:30px;height:30px;border-radius:8px;background:linear-gradient(135deg,#5f8bff,#1f55ff)"></span>Ads dashboard`,
    ["Overview", "Campaigns", "Ad sets", "Ads", "Audiences", "Events", "Billing"], on);

const crmSide = (on) =>
  side(`<span style="width:30px;height:30px;border-radius:8px;background:#22c55e"></span>Growth sheet`,
    ["Dashboard", "Leads", "Customers", "Referrals", "Sources", "Settings"], on, true);

export const SCENES_B5 = {
  "how-to-get-backlinks": ["c", `
    ${browser("search.example.com/links", `<div class="app">${consoleSide("Links")}<div class="main gray">
      <div class="row between" style="margin-bottom:18px"><div><h1 class="h">Links</h1><div class="muted sm">brightpathplumbing.com · External links</div></div><span class="pill info" style="font-size:16px;padding:8px 14px">Last 3 months</span></div>
      <div class="grid2" style="margin-bottom:16px">
        <div class="card"><div class="lab">Top linking sites</div><div class="kpi">38</div><div class="sm" style="color:#16a34a;font-weight:600">+6 new this month</div></div>
        <div class="card"><div class="lab">Linked pages</div><div class="kpi">14</div><div class="muted sm">Most linked: Water heater guide</div></div>
      </div>
      <div class="card" style="padding:0;overflow:hidden"><table class="t"><tr><th>Linking site</th><th>Type</th><th>Links</th></tr>
      ${[["countyhomeowners.org", "Association", "4", "ok"], ["dailytownnews.com", "Local press", "2", "ok"], ["fixturesupplyco.com", "Supplier", "3", "ok"], ["riverbendrunclub.org", "Sponsorship", "1", "info"], ["best-links-4u.biz", "Directory", "12", "bad"]].map(([d, t, n, c]) => `<tr><td style="font-weight:600">${d}</td><td><span class="pill ${c}">${t}</span></td><td class="mono">${n}</td></tr>`).join("")}</table></div>
    </div></div>`, MAIN)}
    ${float(`<div class="lab">Outreach reply</div><div style="font-weight:700;font-size:19px;margin:6px 0 10px">Re: Broken link on your resources page</div><div class="bubble bot" style="max-width:100%">Thanks for the heads-up! I've swapped in your guide.</div><div class="row" style="gap:10px;margin-top:14px">${TICK}<span style="font-weight:600">Link live</span></div>`, "right:44px;top:150px;width:360px")}
    ${float(`<div class="lab">Referring domains</div>${chart([12, 15, 16, 20, 22, 27, 30, 34, 38], 300, 110)}`, "right:84px;bottom:60px;width:350px")}`],

  "get-leads-without-angi-or-homeadvisor": ["a", `
    ${browser("brightpathplumbing.com", `<div style="height:100%;display:flex;flex-direction:column">
      <div class="row between" style="padding:18px 32px;border-bottom:1px solid #eef1f6">
        <div class="row" style="gap:10px;font-weight:700;font-size:20px"><span style="width:30px;height:30px;border-radius:8px;background:#0f172a"></span>Brightpath Plumbing</div>
        <div class="row" style="gap:26px;font-size:16px;color:#475569"><span>Services</span><span>Reviews</span><span class="btn" style="height:38px;font-size:15px;padding:0 16px">Get a quote</span></div>
      </div>
      <div class="photo" style="flex:1;position:relative;background-image:linear-gradient(90deg,rgba(2,8,30,.8) 0%,rgba(2,8,30,.35) 60%,rgba(2,8,30,0) 100%),url('${PHOTO("service-business/hero.webp")}')">
        <div style="position:absolute;left:40px;top:70px;width:440px;color:#fff">
          <div style="font-size:46px;font-weight:700;line-height:1.05;letter-spacing:-1px">Leaks fixed today, not next week</div>
          <div style="font-size:19px;margin-top:16px;opacity:.88;line-height:1.4">Upfront prices. Licensed and insured.</div>
          <div class="row" style="margin-top:26px"><span class="btn" style="background:#fff;color:#0f172a">Get a quote</span><span class="btn ghost" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.6)">Call now</span></div>
        </div>
      </div></div>`, MAIN)}
    ${float(`<div class="row between" style="margin-bottom:10px"><div style="font-weight:700;font-size:19px">New leads this week</div><span class="pill ok">Owned</span></div>
      ${[["Website quote form", "6"], ["Business profile calls", "5"], ["Customer referrals", "3"], ["Website chat (after hours)", "4"]].map(([s, n]) => `<div class="row between" style="padding:11px 0;border-bottom:1px solid #eef1f6;font-size:17px"><span class="row" style="gap:10px">${TICK}${s}</span><span class="mono" style="font-weight:700">${n}</span></div>`).join("")}`, "right:40px;top:170px;width:380px")}
    ${float(`<div class="row" style="gap:12px"><span style="font-size:26px;color:#f59e0b;letter-spacing:2px">★★★★★</span><div><div style="font-weight:700;font-size:17px">"On time and tidy."</div><div class="muted sm">New review · 2 hours ago</div></div></div>`, "right:150px;bottom:48px;padding:16px 20px")}`],

  "facebook-ads-for-small-business": ["e", `
    ${appwin("Ads dashboard", `<div class="app">${adsSide("Campaigns")}<div class="main">
      <div class="row between" style="margin-bottom:18px"><div><h1 class="h">Campaigns</h1><div class="muted sm">Greenleaf Landscaping · Last 14 days</div></div><span class="btn">+ Create</span></div>
      <div class="grid3" style="margin-bottom:18px">
        <div class="card"><div class="lab">Leads</div><div class="kpi">42</div></div>
        <div class="card"><div class="lab">Cost per lead</div><div class="kpi">$18.60</div></div>
        <div class="card"><div class="lab">Booked jobs</div><div class="kpi">11</div></div>
      </div>
      <table class="t"><tr><th>Campaign</th><th>Objective</th><th>Status</th><th>Results</th></tr>
      ${[["Spring cleanup quotes", "Leads", "ok", "Active", "31"], ["Lawn care retargeting", "Leads", "ok", "Active", "11"], ["Page likes test", "Engagement", "grey", "Paused", "0"]].map(([n, o, c, s, r]) => `<tr><td style="font-weight:600">${n}</td><td>${o}</td><td><span class="pill ${c}">${s}</span></td><td class="mono">${r}</td></tr>`).join("")}</table>
    </div></div>`, "left:48px;top:96px;width:900px;height:740px")}
    ${float(`<div class="row" style="gap:10px;margin-bottom:12px"><span style="width:40px;height:40px;border-radius:50%;background:#16a34a"></span><div><div style="font-weight:700;font-size:16px">Greenleaf Landscaping</div><div class="muted" style="font-size:13px">Sponsored</div></div></div>
      <div style="font-size:16px;margin-bottom:10px">Spring cleanup, done in a day. Free quote in 2 minutes.</div>
      <div class="photo" style="height:200px;border-radius:12px;background-image:url('${PHOTO("landscaping/hero.webp")}')"></div>
      <div class="row between" style="margin-top:12px"><span class="muted sm">greenleaf.example</span><span class="btn" style="height:38px;font-size:15px">Get quote</span></div>`, "right:40px;top:140px;width:340px;padding:18px")}
    ${float(`<div class="lab">Objective</div><div class="row" style="gap:8px;margin-top:8px"><span class="pill grey">Traffic</span><span class="pill" style="background:#1f55ff;color:#fff">Leads</span><span class="pill grey">Sales</span></div>`, "right:120px;bottom:44px;padding:16px 20px")}`],

  "get-your-first-100-customers": ["b", `
    ${browser("app.growthsheet.example", `<div class="app">${crmSide("Dashboard")}<div class="main gray">
      <div class="row between" style="margin-bottom:16px"><div><h1 class="h">First 100 customers</h1><div class="muted sm">Lumen Studio Salon</div></div><span class="pill ok" style="font-size:16px;padding:8px 14px">On track</span></div>
      <div class="card" style="margin-bottom:16px">
        <div class="row between"><div class="big">64<span style="font-size:24px;color:#64748b"> / 100</span></div><div class="muted sm">customers</div></div>
        <div style="height:16px;border-radius:999px;background:#e9edf4;margin-top:14px;overflow:hidden;display:flex"><span style="width:10%;background:#0b2080"></span><span style="width:40%;background:#1f55ff"></span><span style="width:14%;background:#94b4ff"></span></div>
        <div class="row sm muted" style="gap:22px;margin-top:10px"><span>Network 10/10</span><span>Local + partners 40/40</span><span>Repeatable 14/50</span></div>
      </div>
      <div class="card" style="padding:0;overflow:hidden"><table class="t"><tr><th>Source</th><th>Customers</th><th>Trend</th></tr>
      ${[["Referrals", "19", [20, 30, 45, 60, 80]], ["Business profile", "16", [10, 25, 35, 50, 70]], ["Partner: bridal shop", "12", [30, 35, 40, 45, 50]], ["Friends & family", "10", [90, 70, 40, 20, 10]]].map(([s, n, p]) => `<tr><td style="font-weight:600">${s}</td><td class="mono">${n}</td><td>${chart(p, 120, 30, { fill: false, grid: false })}</td></tr>`).join("")}</table></div>
    </div></div>`, MAIN)}
    ${float(`<div class="lab">Referral program</div><div style="font-weight:700;font-size:20px;margin:6px 0 4px">Give $20, get $20</div><div class="muted sm" style="margin-bottom:12px">Share your link with a friend</div><div class="sel mono" style="font-size:15px">lumen.example/r/ana</div>`, "right:44px;top:200px;width:320px")}
    ${float(`<div class="row" style="gap:12px">${TICK}<div><div style="font-weight:700;font-size:18px">Customer #64 booked</div><div class="muted sm">Referred by Ana R.</div></div></div>`, "right:200px;bottom:46px;padding:16px 20px")}`],
};

export const renderB5 = (slug) => {
  const [tone, html] = SCENES_B5[slug];
  return page(tone, html);
};
