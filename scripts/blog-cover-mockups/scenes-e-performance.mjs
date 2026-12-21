import { TICK, X, RING, browser, float } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, Performance). A PageSpeed-style "real users"
 * report for a fictional AI-built bakery site failing Core Web Vitals on
 * mobile, next to the "View source" of a client-rendered page (empty root
 * div) and a fix checklist. Fictional domain and figures, no real logos,
 * no photos.
 */

const metric = (name, val, tone, pct) => `
  <div class="card" style="padding:16px 18px">
    <div class="row between"><span class="lab">${name}</span><span class="pill ${tone}">${tone === "ok" ? "Good" : tone === "warn" ? "Needs work" : "Poor"}</span></div>
    <div class="kpi" style="margin:8px 0 10px;color:${tone === "ok" ? "#15803d" : tone === "warn" ? "#b45309" : "#b91c1c"}">${val}</div>
    <div style="height:8px;border-radius:4px;background:#eef1f6;overflow:hidden"><div style="height:100%;width:${pct}%;background:${tone === "ok" ? "#16a34a" : tone === "warn" ? "#f59e0b" : "#dc2626"}"></div></div>
  </div>`;

const report = `
  <div class="main gray" style="padding:26px 30px">
    <div class="row between" style="margin-bottom:16px">
      <div class="row" style="gap:10px"><span class="pill info">Mobile</span><span class="pill grey">Desktop</span></div>
      <span class="muted sm">Last 28 days · real visitors</span>
    </div>
    <div class="card" style="padding:18px 22px;margin-bottom:16px">
      <div class="row" style="gap:14px">${X}<div><div style="font-size:22px;font-weight:700">Core Web Vitals assessment: Failed</div>
      <div class="muted sm" style="margin-top:4px">What your real users are experiencing on phones</div></div></div>
    </div>
    <div class="grid3" style="margin-bottom:16px">
      ${metric("LARGEST CONTENTFUL PAINT", "3.9 s", "bad", 82)}
      ${metric("INTERACTION TO NEXT PAINT", "240 ms", "warn", 60)}
      ${metric("CUMULATIVE LAYOUT SHIFT", "0.04", "ok", 22)}
    </div>
    <div class="card" style="padding:16px 20px">
      <div class="lab" style="margin-bottom:10px">BIGGEST OPPORTUNITIES</div>
      <div class="row between" style="padding:6px 0;font-size:16px"><span>Reduce unused JavaScript</span><span class="pill bad">612 KB</span></div>
      <div class="row between" style="padding:6px 0;font-size:16px"><span>LCP image was lazily loaded</span><span class="pill warn">Hero</span></div>
      <div class="row between" style="padding:6px 0;font-size:16px"><span>Properly size images</span><span class="pill warn">1.4 MB</span></div>
    </div>
  </div>`;

const source = `
  <div class="lab" style="margin-bottom:10px">VIEW PAGE SOURCE</div>
  <div class="mono" style="font-size:14px;line-height:1.7;background:#0f172a;color:#cbd5e1;border-radius:10px;padding:14px 16px">
    &lt;body&gt;<br>
    &nbsp;&nbsp;<span style="color:#fca5a5">&lt;div id="root"&gt;&lt;/div&gt;</span><br>
    &nbsp;&nbsp;&lt;script src="/app.js"&gt;<br>
    &lt;/body&gt;
  </div>
  <div class="muted sm" style="margin-top:10px">No content until JavaScript runs</div>`;

const fixes = `
  <div class="lab" style="margin-bottom:10px">FIX LIST</div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Pre-render static pages</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Hero image in the HTML</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span class="muted">JavaScript under 300 KB</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span class="muted">Caching on</span></div>`;

export const SCENES_E_PERFORMANCE = {
  "vibe-coded-website-core-web-vitals": ["a", `
    ${browser("pagespeed.example/report?url=sunrisebakes.example", report, "left:50px;top:80px;width:840px;height:640px")}
    ${float(source, "right:36px;top:96px;width:340px")}
    ${float(fixes, "right:60px;top:420px;width:300px")}`],
};
