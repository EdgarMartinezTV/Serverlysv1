import { TICK, RING, X, browser, float, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, WordPress). A browser on a fictional bakery site
 * (maplecrumbbakery.example) showing WordPress's critical error screen, a
 * "Your Site is Experiencing a Technical Issue" recovery email card, an
 * error_log card with the fatal error line pointing at a plugin folder, and
 * the fix checklist. Fictional names and figures, no real logos, no photos.
 */

const errorPage = `
  <div style="height:100%;background:#f1f1f1;display:flex;align-items:flex-start;justify-content:center;padding-top:70px">
    <div style="width:560px;background:#fff;border:1px solid #dcdcde;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:30px 34px;font-size:19px;line-height:1.5;color:#3c434a">
      <p>There has been a critical error on this website. Please check your site admin email inbox for instructions.</p>
      <p style="margin-top:16px;color:#2271b1;text-decoration:underline">Learn more about troubleshooting WordPress.</p>
    </div>
  </div>`;

const email = `
  <div class="row" style="gap:12px;margin-bottom:12px">
    <span style="width:40px;height:40px;border-radius:50%;background:#e0eaff;color:#1f55ff;font-weight:700;display:inline-flex;align-items:center;justify-content:center;font-size:17px">W</span>
    <div><div style="font-weight:700;font-size:16px">[Maplecrumb Bakery] Your Site is Experiencing a Technical Issue</div><div class="muted" style="font-size:14px">to admin@maplecrumbbakery.example</div></div>
  </div>
  <div style="font-size:15px;line-height:1.45;color:#334155">In this case, WordPress caught an error with one of your plugins, <b>Old Slider</b>.</div>
  <div class="row between" style="margin-top:14px"><span class="btn" style="height:40px;font-size:15px">Log in in recovery mode</span><span class="pill warn">Link expires in 1 day</span></div>`;

const log = `
  <div class="row between" style="margin-bottom:10px"><span class="lab">public_html/error_log</span><span class="pill bad">PHP Fatal error</span></div>
  <div class="mono" style="font-size:13.5px;line-height:1.55;background:#0f172a;color:#e2e8f0;border-radius:10px;padding:14px 16px;white-space:pre">[24-Dec-2026 09:14:02] <span style="color:#fca5a5">PHP Fatal error</span>:
  Uncaught Error: Call to undefined
  function create_function() in
  /wp-content/plugins/<span style="color:#fde047">old-slider</span>/slider.php:212</div>`;

const step = (mark, text, dim = false) =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:16px">${mark}<span class="${dim ? "muted" : ""}">${text}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">CRITICAL ERROR FIX</div>
  ${step(X, "Site down for visitors")}
  ${step(TICK, "Cause found in error_log")}
  ${step(TICK, "old-slider → old-slider-off")}
  ${step(RING, "Update or replace plugin", true)}
  ${step(RING, "Exit recovery mode", true)}`;

export const SCENES_F_WORDPRESS = {
  "there-has-been-a-critical-error-on-this-website": ["b", `
    ${browser("maplecrumbbakery.example/wp-admin/", errorPage, "left:48px;top:64px;width:740px;height:450px")}
    ${float(email, "right:40px;top:84px;width:420px")}
    ${float(log, "left:96px;bottom:40px;width:470px")}
    ${float(checklist, "right:70px;bottom:52px;width:330px")}`],
};

// Quick local preview: node scenes-f-wordpress.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-wordpress.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_WORDPRESS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
