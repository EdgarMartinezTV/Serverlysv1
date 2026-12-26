import { browser, float, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26, Marketing): google-ads-for-small-business.
 * A generic search-campaign screen (no real product branding or logos) for a
 * fictional repair company: keywords by match type, negatives, a sponsored
 * result, and a budget card using the documented 2x daily and 30.4x monthly
 * limits ($20 -> $40 / $608). Click and lead figures are fictional and match
 * the article's labelled example ($6 a click, 5 leads, $120 a lead).
 */

const kw = (word, type, cls, clicks, leads) =>
  `<tr><td class="mono" style="font-size:16px">${word}</td><td><span class="pill ${cls}">${type}</span></td><td>${clicks}</td><td><b>${leads}</b></td></tr>`;

const neg = (w) => `<span class="pill bad" style="font-size:14px">− ${w}</span>`;

const kpi = (label, value) =>
  `<div class="card" style="padding:14px 18px"><div class="lab">${label}</div><div class="kpi" style="font-size:29px;margin-top:3px">${value}</div></div>`;

const campaign = `
  <div style="padding:28px 34px">
    <div class="row between" style="margin-bottom:20px">
      <div><div style="font-size:26px;font-weight:700;letter-spacing:-.4px">Water heater repair</div><div class="muted sm" style="margin-top:3px">Search campaign · first 30 days</div></div>
      <span class="pill ok">Active</span>
    </div>
    <div class="grid4" style="margin-bottom:20px">
      ${kpi("Spend", "$606")}${kpi("Clicks", "101")}${kpi("Leads", "5")}${kpi("Cost / lead", "$121")}
    </div>
    <table class="t">
      <tr><th>Keyword</th><th>Match</th><th>Clicks</th><th>Leads</th></tr>
      ${kw("[water heater repair]", "Exact", "info", 46, 3)}
      ${kw("&quot;fix water heater&quot;", "Phrase", "warn", 34, 1)}
      ${kw("&quot;no hot water&quot;", "Phrase", "warn", 21, 1)}
    </table>
    <div class="lab" style="margin:20px 0 10px">NEGATIVE KEYWORDS</div>
    <div class="row" style="gap:8px">${neg("jobs")}${neg("salary")}${neg("DIY")}${neg("parts")}${neg("manual")}</div>
  </div>`;

const ad = `
  <div class="row" style="gap:8px;margin-bottom:10px"><b style="font-size:14px">Sponsored</b><span class="muted" style="font-size:14px">harlowrepair.example</span></div>
  <div style="font-size:20px;font-weight:600;color:#1a3fd0;line-height:1.25">Water Heater Repair | Book a Visit Today</div>
  <div class="muted" style="font-size:15px;line-height:1.4;margin-top:8px">Clear quotes before work starts. Call or book online.</div>
  <div class="row" style="gap:8px;margin-top:14px"><span class="pill grey">Call</span><span class="pill grey">Prices</span><span class="pill grey">Book online</span></div>`;

const bar = (label, value, w, color) =>
  `<div class="row between" style="font-size:15px;margin-top:14px"><span class="muted">${label}</span><b>${value}</b></div><div style="height:9px;border-radius:5px;background:#e9edf4;margin-top:7px"><div style="width:${w}%;height:100%;border-radius:5px;background:${color}"></div></div>`;

const budget = `
  <div class="lab">AVERAGE DAILY BUDGET</div>
  <div class="big" style="margin-top:2px">$20</div>
  ${bar("Most in one day (2×)", "$40", 40, "#f59e0b")}
  ${bar("Most in a month (30.4×)", "$608", 100, "#1f55ff")}`;

export const SCENES_G_MARKETING = {
  "google-ads-for-small-business": ["c", `
    ${browser("ads.example/campaigns/water-heater-repair", campaign, "left:48px;top:92px;width:750px;height:600px")}
    ${float(ad, "right:42px;top:128px;width:372px")}
    ${float(budget, "right:66px;bottom:84px;width:336px")}`],
};

// Quick local preview: node scenes-g-marketing.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-marketing.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_MARKETING[process.argv[2]];
  process.stdout.write(page(tone, html));
}
