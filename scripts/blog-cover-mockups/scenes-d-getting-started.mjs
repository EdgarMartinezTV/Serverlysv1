import { TICK, RING, browser, float, page } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19, Getting started). Fictional site and names only,
 * generic browser chrome, no real brand logos, no photos.
 */

const box = (on, label, note) => `
  <div class="row" style="gap:14px;padding:13px 0;border-bottom:1px solid #eef1f6">
    <span style="width:24px;height:24px;border-radius:6px;flex:none;display:inline-flex;align-items:center;justify-content:center;${on ? "background:#1f55ff" : "border:2px solid #c6cddb"}">${on ? '<svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="m3.5 8.5 3 3 6-7" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ""}</span>
    <div><div style="font-size:18px;font-weight:600">${label}</div><div class="muted sm">${note}</div></div>
  </div>`;

/* The (stale) site behind the dialog: old banner, unstyled feel. */
const site = `
  <div style="padding:30px 36px;background:#fbfaf7;height:100%">
    <div class="row between" style="margin-bottom:26px"><b style="font-size:22px">Harbor Lane Florist</b><span class="muted sm">Shop · Weddings · Contact</span></div>
    <div style="background:#fde68a;color:#78350f;border-radius:12px;padding:16px 20px;font-size:18px;font-weight:600;margin-bottom:22px">Summer sale ends Aug 31</div>
    <div class="line" style="width:70%;margin-bottom:12px"></div>
    <div class="line" style="width:55%;margin-bottom:12px"></div>
    <div class="line" style="width:62%;margin-bottom:26px"></div>
    <div class="grid3"><div style="height:120px;border-radius:12px;background:#e9edf4"></div><div style="height:120px;border-radius:12px;background:#e9edf4"></div><div style="height:120px;border-radius:12px;background:#e9edf4"></div></div>
  </div>`;

const dialog = `
  <div style="font-size:24px;font-weight:700;margin-bottom:4px">Delete browsing data</div>
  <div class="muted sm" style="margin-bottom:14px">Choose what to remove from this browser</div>
  <div class="sel" style="margin-bottom:6px"><span><span class="muted">Time range</span>&nbsp;&nbsp;<b>Last hour</b></span><span class="muted">▾</span></div>
  ${box(false, "Browsing history", "Keeps your history")}
  ${box(true, "Cached images and files", "Old copies of pages and styles")}
  ${box(false, "Cookies and other site data", "Leave off to stay signed in")}
  <div class="row" style="gap:12px;justify-content:flex-end;margin-top:18px"><span class="btn ghost">Cancel</span><span class="btn">Delete data</span></div>`;

const key = (k) => `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:58px;height:58px;padding:0 14px;border-radius:12px;background:#f8fafc;border:1px solid #d6dbe6;box-shadow:0 4px 0 #c6cddb;font-size:22px;font-weight:700">${k}</span>`;

const steps = `
  <div class="lab" style="margin-bottom:8px">STILL SEEING THE OLD PAGE?</div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Hard refresh</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Private window test</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${RING}<span>Purge cache plugin</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${RING}<span class="muted">Purge CDN</span></div>`;

export const SCENES_D_GETTING_STARTED = {
  "how-to-clear-your-browser-cache": ["a", `
    ${browser("harborlaneflorist.com", site, "left:56px;top:96px;width:760px;height:600px")}
    ${float(dialog, "left:300px;top:200px;width:470px")}
    ${float(`<div class="lab" style="margin-bottom:12px">HARD REFRESH</div><div class="row" style="gap:10px">${key("⌘")}<b class="muted">+</b>${key("⇧")}<b class="muted">+</b>${key("R")}</div><div class="muted sm" style="margin-top:12px">Windows: Ctrl + Shift + R</div>`, "right:44px;top:120px;width:330px")}
    ${float(steps, "right:70px;top:420px;width:290px")}`],
};

// Convenience for a quick local preview: node scenes-d-getting-started.mjs <slug> > out.html
if (process.argv[1] && process.argv[1].endsWith("scenes-d-getting-started.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_D_GETTING_STARTED[process.argv[2]];
  process.stdout.write(page(tone, html));
}
