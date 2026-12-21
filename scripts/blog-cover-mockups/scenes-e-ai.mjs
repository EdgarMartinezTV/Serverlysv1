import { TICK, RING, browser, float, chart, page } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, AI). A Search-Console-style "Generative AI"
 * performance report (clicks / impressions / CTR, chart, Pages table) plus a
 * floating "Search generative AI" setting card and an impression-share card.
 * Fictional domain (.example), fictional figures, no real logos, no photos.
 */

const consoleSide = (on) =>
  `<div class="side light" style="width:200px"><div class="logo"><span style="width:28px;height:28px;border-radius:8px;background:#1f55ff;display:inline-flex"></span>Console</div>${[
    "Overview", "Insights", "Performance", "Generative AI", "Pages", "Sitemaps", "Settings",
  ].map((i) => `<a class="${i === on ? "on" : ""}"><span class="dot"></span>${i}</a>`).join("")}</div>`;

const kpi = (label, value, color) =>
  `<div style="flex:1;border-radius:12px;padding:12px 14px;background:${color};color:#fff">
     <div style="font-size:13px;font-weight:600;opacity:.9">${label}</div>
     <div style="font-size:28px;font-weight:700;letter-spacing:-.5px">${value}</div></div>`;

const pages = [
  ["/custom-birthday-cakes", "412", "1,980"],
  ["/gluten-free-menu", "236", "1,410"],
  ["/order-pickup", "118", "760"],
];

const report = `
  <div class="app">${consoleSide("Generative AI")}<div class="main gray" style="padding:22px 26px">
    <div class="row between" style="margin-bottom:12px">
      <h1 class="h" style="font-size:24px;margin:0">Generative AI performance</h1>
      <span class="sel" style="width:150px">Last 3 months</span>
    </div>
    <div class="row" style="gap:10px;margin-bottom:12px">
      ${kpi("Total clicks", "766", "#1f55ff")}
      ${kpi("Total impressions", "4,150", "#7c3aed")}
      ${kpi("Average CTR", "18.5%", "#0f766e")}
    </div>
    <div class="card" style="padding:14px 16px;margin-bottom:12px">
      <div class="lab" style="margin-bottom:8px">AI OVERVIEWS + AI MODE · CLICKS</div>
      ${chart([18, 22, 20, 26, 30, 28, 36, 40, 38, 46, 52, 50, 60, 66, 72], 580, 96, { color: "#1f55ff" })}
    </div>
    <div class="card" style="padding:0;overflow:hidden">
      <table class="t" style="font-size:15px"><tr><th>Top pages</th><th>Clicks</th><th>Impressions</th></tr>
      ${pages.map(([p, c, i]) => `<tr><td class="mono" style="font-size:14px">${p}</td><td><b>${c}</b></td><td class="muted">${i}</td></tr>`).join("")}
      </table>
    </div>
  </div></div>`;

const setting = `
  <div class="lab" style="margin-bottom:10px">SETTINGS · SEARCH GENERATIVE AI</div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span><b>Include</b> my site's links and content</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${RING}<span class="muted">Exclude my site</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${RING}<span class="muted">Inherit from parent</span></div>`;

const share = `
  <div class="lab" style="margin-bottom:8px">AI QUERY GROUP</div>
  <div style="font-size:18px;font-weight:700">custom birthday cakes</div>
  <div class="row" style="gap:8px;margin-top:10px"><span class="pill info">Trending up</span><span class="pill ok">Share 40–60%</span></div>
  <div class="row" style="gap:4px;margin-top:12px">${[1, 1, 1, 0, 0].map((on) => `<span style="flex:1;height:10px;border-radius:5px;background:${on ? "#1f55ff" : "#e2e8f0"}"></span>`).join("")}</div>`;

export const SCENES_E_AI = {
  "search-console-generative-ai-performance-report": ["a", `
    ${browser("console.example/performance/ai?site=sweetcrumb.example", report, "left:50px;top:80px;width:870px;height:640px")}
    ${float(setting, "right:36px;top:120px;width:340px")}
    ${float(share, "right:60px;top:380px;width:300px")}`],
};

// Quick local preview: node scenes-e-ai.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-e-ai.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_E_AI[process.argv[2]];
  process.stdout.write(page(tone, html));
}
