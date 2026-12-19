import { TICK, RING, browser, float, chart, page } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19, Hosting). A cPanel-style "Resource Usage" page
 * with entry-process faults, plus the 508 error page and a fix checklist.
 * Fictional domain (example.com style), fictional figures, no real logos,
 * no photos.
 */

// Local, light cPanel-like sidebar (scenes.mjs has its own; not imported).
const cpSide = (on) =>
  `<div class="side light" style="width:200px"><div class="logo"><span style="width:28px;height:28px;border-radius:8px;background:#1f55ff;display:inline-flex"></span>Panel</div>${[
    "Tools", "Files", "Databases", "Domains", "Metrics", "Security", "Advanced",
  ].map((i) => `<a class="${i === on ? "on" : ""}"><span class="dot"></span>${i}</a>`).join("")}</div>`;

const rows = [
  ["Entry processes", "18", "20", "37", "bad"],
  ["CPU", "71%", "100%", "0", "ok"],
  ["Physical memory", "640 MB", "2 GB", "0", "ok"],
];

const usage = `
  <div class="app">${cpSide("Metrics")}<div class="main gray" style="padding:24px 28px">
    <div class="row between" style="margin-bottom:14px">
      <h1 class="h" style="font-size:26px;margin:0">Resource Usage</h1>
      <span class="sel" style="width:150px">Last 24 hours</span>
    </div>
    <div class="card" style="padding:14px 18px;margin-bottom:14px;border-color:#fecaca;background:#fff7f7">
      <div class="row" style="gap:10px"><span class="pill bad">Limited</span><span class="sm">Your site hit the <b>entry processes</b> limit 37 times today.</span></div>
    </div>
    <div class="card" style="padding:16px 18px;margin-bottom:14px">
      <div class="lab" style="margin-bottom:8px">ENTRY PROCESSES · 24 H</div>
      ${chart([22, 25, 20, 28, 34, 40, 52, 66, 100, 100, 72, 58, 64, 100, 80, 50, 44, 38], 560, 110, { color: "#1f55ff", mark: { i: 8, text: "Limit reached", w: 130, color: "#dc2626" } })}
    </div>
    <div class="card" style="padding:0;overflow:hidden">
      <table class="t" style="font-size:15px"><tr><th>Resource</th><th>Average</th><th>Limit</th><th>Faults</th></tr>
      ${rows.map(([r, a, l, f, tone]) => `<tr><td><b>${r}</b></td><td>${a}</td><td class="muted">${l}</td><td><span class="pill ${tone}">${f}</span></td></tr>`).join("")}
      </table>
    </div>
  </div></div>`;

const errorCard = `
  <div class="mono" style="font-size:44px;font-weight:700;color:#dc2626;letter-spacing:-1px">508</div>
  <div style="font-size:20px;font-weight:700;margin-top:2px">Resource Limit Is Reached</div>
  <div class="muted sm" style="margin-top:8px;line-height:1.45">The website is temporarily unable to service your request. Please try again later.</div>`;

const fixes = `
  <div class="lab" style="margin-bottom:10px">FIX IT IN ORDER</div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Page caching on</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Bots &amp; xmlrpc.php blocked</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>WP-Cron → real cron</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${RING}<span class="muted">Backups at quiet hours</span></div>`;

export const SCENES_D_HOSTING = {
  "508-resource-limit-is-reached": ["c", `
    ${browser("brightbakery.example:2083/resource-usage", usage, "left:56px;top:84px;width:860px;height:630px")}
    ${float(errorCard, "right:40px;top:110px;width:330px")}
    ${float(fixes, "right:66px;top:400px;width:300px")}`],
};

// Quick local preview: node scenes-d-hosting.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-d-hosting.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_D_HOSTING[process.argv[2]];
  process.stdout.write(page(tone, html));
}
