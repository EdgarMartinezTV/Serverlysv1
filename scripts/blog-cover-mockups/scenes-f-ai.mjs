import { TICK, X, browser, float, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, AI). A browser showing a fictional plumber's
 * plain-text /llms.txt (H1, blockquote, Base URL, H2 link sections), a floating
 * File Manager card with llms.txt highlighted next to robots.txt and
 * sitemap.xml in public_html, and a "who reads it" card that stays honest:
 * AI agents/tools may read it, Google Search ignores it.
 * Fictional domain (.example), no real logos, no photos.
 */

const h = (t) => `<span style="color:#1f55ff;font-weight:700">${t}</span>`;
const q = (t) => `<span style="color:#64748b">${t}</span>`;
const lk = (name, path, note) =>
  `- [<span style="color:#0f766e;font-weight:600">${name}</span>](<span style="color:#7c3aed">${path}</span>)${q(": " + note)}`;

const file = `
  <div class="mono" style="padding:26px 30px;font-size:15.5px;line-height:1.62;color:#0f172a;white-space:pre;background:#fff;height:100%">${[
    h("# Bayside Plumbing Co."),
    "",
    q("> Family-run residential plumber in Harbor County."),
    q("> Leaks, drains, water heaters, emergency calls."),
    "",
    "Base URL: https://www.baysideplumbing.example/",
    "",
    "- Hours: Mon–Sat 7am–7pm, emergencies 24/7",
    "- Residential only, no commercial work",
    "",
    h("## Services"),
    lk("Water heaters", "services/water-heaters", "tank and tankless"),
    lk("Drain cleaning", "services/drain-cleaning", "kitchen, bath, sewer"),
    lk("Emergency plumbing", "services/emergency", "response times"),
    "",
    h("## About the business"),
    lk("Service area", "service-area", "every town we cover"),
    lk("Contact", "contact", "booking form"),
  ].join("\n")}</div>`;

const fileRow = (name, size, on) =>
  `<div class="row between" style="padding:9px 12px;border-radius:9px;font-size:15px;${on ? "background:#e8eeff;color:#1f55ff;font-weight:700" : "color:#334155"}">
     <span class="row" style="gap:10px"><span style="width:18px;height:22px;border-radius:3px;background:${on ? "#1f55ff" : "#cbd5e1"};display:inline-block"></span><span class="mono">${name}</span></span>
     <span class="muted" style="font-size:13px;font-weight:500">${size}</span></div>`;

const manager = `
  <div class="lab" style="margin-bottom:8px">FILE MANAGER · /public_html</div>
  ${fileRow("index.html", "18 KB")}
  ${fileRow("robots.txt", "1 KB")}
  ${fileRow("sitemap.xml", "4 KB")}
  ${fileRow("llms.txt", "2 KB", true)}
  <div class="row" style="gap:8px;margin-top:12px"><span class="pill ok">Uploaded</span><span class="pill grey">text/plain</span></div>`;

const readers = `
  <div class="lab" style="margin-bottom:10px">WHO READS /llms.txt?</div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Some AI agents and tools</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${X}<span>Google Search <span class="muted">(ignores it)</span></span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${X}<span>Blocking bots <span class="muted">(use robots.txt)</span></span></div>`;

export const SCENES_F_AI = {
  "llms-txt-file-explained": ["c", `
    ${browser("baysideplumbing.example/llms.txt", file, "left:50px;top:105px;width:780px;height:590px")}
    ${float(manager, "right:40px;top:96px;width:330px")}
    ${float(readers, "right:56px;top:420px;width:330px")}`],
};

// Quick local preview: node scenes-f-ai.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-ai.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_AI[process.argv[2]];
  process.stdout.write(page(tone, html));
}
