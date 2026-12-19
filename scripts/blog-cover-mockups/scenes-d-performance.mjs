import { TICK, X, RING, browser, float, page } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19, Performance): reduce-unused-javascript.
 * A DevTools-style Coverage panel over a fictional site, with a speed-audit
 * card and a fix checklist. Fictional domain, files and figures only.
 */

const usage = (pct) =>
  `<div style="width:170px;height:14px;border-radius:4px;background:#cbd5e1;overflow:hidden"><span style="display:block;height:14px;width:${pct}%;background:#16a34a"></span></div>`;

const files = [
  ["plugins/hero-slider/slider.min.js", "JS", "212 KB", "176 KB", 17],
  ["widget.chatbubble.example/loader.js", "JS", "188 KB", "151 KB", 20],
  ["plugins/form-kit/forms.js", "JS", "96 KB", "88 KB", 8],
  ["themes/maple/builder-frontend.js", "JS", "141 KB", "79 KB", 44],
  ["pixel.adtrack.example/p.js", "JS", "64 KB", "47 KB", 27],
  ["themes/maple/menu.js", "JS", "9 KB", "1 KB", 88],
];

const coverage = `
  <div style="background:#fff;height:100%;display:flex;flex-direction:column">
    <div style="height:150px;background:#f6f7fb;border-bottom:1px solid #e6e9f0;padding:22px 28px">
      <div style="font-weight:700;font-size:24px;margin-bottom:10px">Maple Street Dental</div>
      <div class="line" style="width:60%;margin-bottom:8px"></div><div class="line" style="width:42%"></div>
    </div>
    <div class="row" style="gap:18px;padding:10px 18px;border-bottom:1px solid #e6e9f0;font-size:14px;color:#475569;background:#fafbfd">
      <b style="color:#0f172a">Coverage</b><span>Elements</span><span>Sources</span><span>Network</span><span>Lighthouse</span>
      <span style="margin-left:auto" class="sel">Per function ▾</span>
    </div>
    <table class="t" style="font-size:15px">
      <tr><th>URL</th><th>Type</th><th>Total bytes</th><th>Unused bytes</th><th>Usage</th></tr>
      ${files
        .map(
          ([u, t, tot, un, pct]) =>
            `<tr><td class="mono" style="font-size:14px">…/${u}</td><td>${t}</td><td>${tot}</td><td style="font-weight:700;color:${pct < 30 ? "#b91c1c" : "#0f172a"}">${un}</td><td>${usage(pct)}</td></tr>`,
        )
        .join("")}
    </table>
    <div class="sm muted" style="padding:12px 18px;margin-top:auto;border-top:1px solid #e6e9f0">542 KB of 710 KB unused (76%) · recorded on reload</div>
  </div>`;

const audit = `
  <div class="row between" style="margin-bottom:10px"><span class="lab">DIAGNOSTIC · MOBILE</span><span class="pill warn">Est savings 541 KiB</span></div>
  <div style="font-weight:700;font-size:20px;margin-bottom:6px">Reduce unused JavaScript</div>
  <div class="sm muted">Scripts with more than 20 KiB of unused code</div>`;

const fixes = `
  <div class="lab" style="margin-bottom:10px">FIX PLAN</div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${X}<span>Delete old slider plugin</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Forms only on /contact</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Chat loads on click</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span>Delay pixel until interaction</span></div>`;

export const SCENES_D_PERFORMANCE = {
  "reduce-unused-javascript": ["c", `
    ${browser("maplestreetdental.example", coverage, "left:56px;top:60px;width:900px;height:640px")}
    ${float(audit, "right:36px;top:110px;width:360px")}
    ${float(fixes, "right:44px;bottom:48px;width:330px")}`],
};

// Convenience for a quick local preview: node scenes-d-performance.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-d-performance.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_D_PERFORMANCE[process.argv[2]];
  process.stdout.write(page(tone, html));
}
