import { TICK, RING, browser, float, page, side } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, Hosting). A fictional cPanel-style "Domains"
 * screen listing five domains on one account (main, two addons, alias,
 * subdomain), each with its document root and SSL status. Floats: a
 * "Create a New Domain" form with "Share document root" unticked, and a
 * shared-resources meter for the whole account. Fictional .example domains,
 * fictional figures, no real logos, no photos.
 */

const box = (on) =>
  `<span style="width:20px;height:20px;border-radius:5px;flex:none;display:inline-flex;align-items:center;justify-content:center;${
    on ? "background:#1f55ff" : "border:2px solid #c3cad8;background:#fff"
  }">${on ? `<svg viewBox="0 0 16 16" width="12" height="12" fill="none"><path d="m3.5 8.5 3 3 6-7" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ""}</span>`;

const row = (domain, type, typeTone, root, ssl) => `
  <tr>
    <td><div style="font-weight:600">${domain}</div><div class="mono muted" style="font-size:13px;margin-top:3px">${root}</div></td>
    <td><span class="pill ${typeTone}">${type}</span></td>
    <td>${ssl}</td>
  </tr>`;

const domains = `
  <div class="app">
    ${side("<span style='width:28px;height:28px;border-radius:8px;background:#1f55ff;display:inline-flex'></span>Panel", ["Home", "Domains", "Email", "Databases", "Files", "Resource Usage"], "Domains", true)}
    <div class="main">
      <div class="row between" style="margin-bottom:6px">
        <h1 class="h">Domains</h1>
        <span class="btn" style="height:40px;font-size:15px">+ Create a New Domain</span>
      </div>
      <div class="muted sm" style="margin-bottom:18px">4 websites, 5 domains, one hosting account</div>
      <table class="t" style="font-size:16px">
        <thead><tr><th>Domain</th><th>Type</th><th>SSL</th></tr></thead>
        <tbody>
          ${row("bluefinplumbing.example", "Main", "info", "/public_html", `<span class="pill ok">Secured</span>`)}
          ${row("oakandember.example", "Addon", "warn", "/public_html/oakandember.example", `<span class="pill ok">Secured</span>`)}
          ${row("book.bluefinplumbing.example", "Subdomain", "grey", "/public_html/book", `<span class="pill ok">Secured</span>`)}
          ${row("bluefin-plumbing.example", "Alias", "grey", "shares /public_html", `<span class="pill ok">Secured</span>`)}
          ${row("fernstudio.example", "Addon", "warn", "/public_html/fernstudio.example", `<span class="pill warn">Pending</span>`)}
        </tbody>
      </table>
    </div>
  </div>`;

const create = `
  <div class="lab" style="margin-bottom:10px">CREATE A NEW DOMAIN</div>
  <div class="sel" style="margin-bottom:12px"><span class="mono" style="font-size:15px">fernstudio.example</span></div>
  <div class="row" style="gap:10px;margin-bottom:12px;font-size:15px">${box(false)}<span>Share document root</span></div>
  <div class="lab" style="margin-bottom:6px">Document root</div>
  <div class="sel" style="margin-bottom:14px"><span class="mono" style="font-size:13px">/public_html/fernstudio.example</span></div>
  <div class="row between"><span class="pill info">Addon domain</span><span class="btn" style="height:36px;font-size:14px;padding:0 16px">Submit</span></div>`;

const meter = (label, pct, tone = "#1f55ff") => `
  <div style="margin-bottom:12px">
    <div class="row between sm" style="margin-bottom:6px"><span>${label}</span><span class="muted">${pct}%</span></div>
    <div style="height:10px;border-radius:6px;background:#e9edf4"><div style="height:10px;border-radius:6px;width:${pct}%;background:${tone}"></div></div>
  </div>`;

const usage = `
  <div class="lab" style="margin-bottom:10px">SHARED BY EVERY SITE</div>
  ${meter("Memory", 46)}
  ${meter("Entry processes", 72, "#f59e0b")}
  ${meter("Files (inodes)", 31)}
  <div class="row" style="gap:8px;margin-top:4px;font-size:14px">${TICK}<span>Own folder, database, email, SSL</span></div>
  <div class="row" style="gap:8px;margin-top:8px;font-size:14px">${RING}<span class="muted">One account's resources</span></div>`;

export const SCENES_F_HOSTING = {
  "host-multiple-websites-on-one-hosting-account": ["b", `
    ${browser("panel.bluefinplumbing.example/domains", domains, "left:48px;top:110px;width:800px;height:580px")}
    ${float(create, "right:40px;top:60px;width:340px")}
    ${float(usage, "right:40px;top:400px;width:320px")}`],
};

// Quick local preview: node scenes-f-hosting.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-hosting.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_HOSTING[process.argv[2]];
  process.stdout.write(page(tone, html));
}
