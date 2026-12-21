import { TICK, RING, browser, float, page } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, Business). A fictional spreadsheet-style
 * "2027 Marketing Budget" for a fictional business (fernwaypaving.example),
 * split in percentages only (no dollar figures), plus a channel results card
 * and a quarterly review checklist. No real brand logos, no photos.
 */

const lines = [
  ["Website, hosting, domain, email", "18%", "Fixed", "#1f55ff"],
  ["Marketing tools", "7%", "Fixed", "#6366f1"],
  ["Paid social ads", "28%", "Scale", "#0ea5e9"],
  ["Search ads", "17%", "Scale", "#14b8a6"],
  ["Content", "10%", "Steady", "#f59e0b"],
  ["Reviews & referrals", "10%", "Steady", "#22c55e"],
  ["Test budget", "10%", "Test", "#ef4444"],
];

const bar = `<div style="display:flex;height:22px;border-radius:8px;overflow:hidden;margin-bottom:18px">${lines
  .map(([, p, , c]) => `<span style="width:${p};background:${c}"></span>`)
  .join("")}</div>`;

const sheet = `
  <div class="main gray" style="padding:24px 28px;height:100%">
    <div class="row between" style="margin-bottom:14px">
      <h1 class="h" style="font-size:26px;margin:0">2027 Marketing Budget</h1>
      <span class="sel" style="width:150px">Share of budget</span>
    </div>
    <div class="card" style="padding:16px 18px;margin-bottom:14px">
      <div class="lab" style="margin-bottom:10px">SPLIT BY LINE</div>
      ${bar}
      <table class="t" style="font-size:15px"><tr><th>Line</th><th>Share</th><th>Type</th></tr>
      ${lines
        .map(
          ([n, p, t, c]) =>
            `<tr><td><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${c};margin-right:8px"></span><b>${n}</b></td><td>${p}</td><td><span class="pill ${t === "Test" ? "warn" : t === "Fixed" ? "info" : "ok"}">${t}</span></td></tr>`,
        )
        .join("")}
      </table>
    </div>
  </div>`;

const results = `
  <div class="lab" style="margin-bottom:10px">NEW CUSTOMERS BY SOURCE · Q1</div>
  ${[
    ["Referrals", 92],
    ["Paid social", 70],
    ["Search ads", 54],
    ["Email", 30],
  ]
    .map(
      ([n, v]) =>
        `<div style="margin:8px 0"><div class="row between sm" style="margin-bottom:4px"><span>${n}</span></div><div style="height:10px;border-radius:6px;background:#eef1f6"><div style="width:${v}%;height:10px;border-radius:6px;background:#1f55ff"></div></div></div>`,
    )
    .join("")}`;

const step = (done, text) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${text}</span></div>`;

const review = `
  <div class="lab" style="margin-bottom:8px">QUARTERLY REVIEW</div>
  ${step(true, "Fixed costs paid first")}
  ${step(true, "Leads tracked by source")}
  ${step(true, "Budget moved to winners")}
  ${step(false, "New test for Q2")}`;

export const SCENES_E_BUSINESS = {
  "small-business-marketing-budget-2027": ["c", `
    ${browser("fernwaypaving.example/budget-2027", sheet, "left:56px;top:84px;width:820px;height:630px")}
    ${float(results, "right:40px;top:104px;width:340px")}
    ${float(review, "right:66px;top:400px;width:310px")}`],
};

// Quick local preview: node scenes-e-business.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-e-business.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_E_BUSINESS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
