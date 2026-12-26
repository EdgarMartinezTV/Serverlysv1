import { TICK, RING, X, browser, float, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26, Hosting): 504-gateway-timeout-error. A browser on
 * a fictional shop (tidewaterlamps.example) showing a plain 504 page, a request
 * timeline where one outside call uses up the 60-second wait, a terminal timing
 * check, and a find-the-slow-part checklist. Fictional names and figures, no
 * real logos, no photos.
 */

const errorPage = `
  <div style="padding:50px 48px">
    <div style="font-size:76px;font-weight:700;letter-spacing:-3px;line-height:1;color:#0f172a">504</div>
    <div style="font-size:28px;font-weight:600;margin-top:10px">Gateway Timeout</div>
    <div class="muted" style="font-size:17px;margin-top:12px;line-height:1.5;width:350px">The server behind this page took too long to answer.</div>
  </div>`;

const bar = (label, left, width, color, time) => `
  <div class="row" style="gap:14px;margin-top:15px;font-size:16px">
    <span style="width:150px;flex:none;font-weight:600">${label}</span>
    <span style="position:relative;flex:1;height:22px;border-radius:7px;background:#f1f5f9"><span style="position:absolute;left:${left}%;width:${width}%;top:0;bottom:0;border-radius:7px;background:${color}"></span></span>
    <span class="mono" style="width:58px;flex:none;text-align:right;font-size:15px">${time}</span>
  </div>`;

const timeline = `
  <div class="row between"><span style="font-size:20px;font-weight:700">Where the 60 seconds went</span><span class="pill bad">Gateway gave up</span></div>
  ${bar("Web server", 0, 2, "#5f8bff", "0.1s")}
  ${bar("PHP page", 2, 4, "#5f8bff", "1.6s")}
  ${bar("Database", 6, 5, "#5f8bff", "2.4s")}
  ${bar("Shipping rates", 11, 89, "#dc2626", "55.9s")}`;

const terminal = `
  <div class="mono" style="font-size:15px;line-height:1.7;color:#e2e8f0;white-space:pre"><span style="color:#94a3b8">$</span> time /checkout/
<span style="color:#fca5a5">504 after 60.2s</span>
<span style="color:#94a3b8">$</span> time /about/
<span style="color:#86efac">200 after 0.4s</span></div>`;

const step = (mark, text, dim = false) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${mark}<span class="${dim ? "muted" : ""}">${text}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">FIND THE SLOW PART</div>
  ${step(X, "Checkout times out")}
  ${step(TICK, "Other pages are fast")}
  ${step(TICK, "Outside service is slow")}
  ${step(RING, "Cache the rates", true)}
  ${step(RING, "Time the page again", true)}`;

export const SCENES_G_HOSTING = {
  "504-gateway-timeout-error": ["c", `
    ${browser("tidewaterlamps.example/checkout/", errorPage, "left:56px;top:64px;width:720px;height:400px")}
    ${float(checklist, "right:48px;top:96px;width:320px")}
    ${float(timeline, "left:104px;bottom:56px;width:690px")}
    ${float(terminal, "right:48px;bottom:104px;width:318px;background:#0f172a")}`],
};

// Quick local preview: node scenes-g-hosting.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-hosting.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_HOSTING[process.argv[2]];
  process.stdout.write(page(tone, html));
}
