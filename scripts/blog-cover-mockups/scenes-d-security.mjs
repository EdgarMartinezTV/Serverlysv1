import { TICK, RING, browser, float } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19), Security. A fictional bakery site
 * (harborloaf.example) behind a red Safe Browsing-style interstitial, a
 * fictional "Security issues" panel and a cleanup checklist. No real brand
 * logos, no photos.
 */

const WARN = `<svg viewBox="0 0 48 48" width="64" height="64" fill="none"><path d="M24 4 44 40H4z" fill="#fff"/><path d="M24 17v11M24 33v1.5" stroke="#c5221f" stroke-width="4" stroke-linecap="round"/></svg>`;

const interstitial = `
  <div style="height:100%;background:#c5221f;color:#fff;padding:56px 64px">
    ${WARN}
    <div style="font-size:40px;font-weight:700;letter-spacing:-.6px;margin-top:22px">Deceptive site ahead</div>
    <div style="font-size:19px;line-height:1.5;margin-top:16px;max-width:600px;opacity:.95">Attackers on <b>harborloaf.example</b> may trick you into doing something dangerous like installing software or revealing your personal information.</div>
    <div class="row" style="gap:14px;margin-top:34px">
      <span class="btn" style="background:#fff;color:#c5221f">Back to safety</span>
      <span style="font-size:16px;text-decoration:underline;opacity:.85">Details</span>
    </div>
  </div>`;

const issues = `
  <div class="row between" style="margin-bottom:12px"><div style="font-weight:700;font-size:19px">Security issues</div><span class="pill bad">1 issue</span></div>
  <div class="card" style="padding:14px 16px">
    <div style="font-weight:600;font-size:16px">Deceptive pages</div>
    <div class="muted sm" style="margin-top:4px">Sample URL</div>
    <div class="mono" style="font-size:13px;margin-top:4px;color:#b91c1c">/wp-content/uploads/secure-verify/</div>
  </div>
  <span class="btn" style="width:100%;margin-top:14px;height:42px;font-size:16px">Request Review</span>`;

const step = (done, text) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${text}</span></div>`;

const cleanup = `
  <div class="lab" style="margin-bottom:8px">CLEANUP</div>
  ${step(true, "Phishing folder deleted")}
  ${step(true, "Passwords changed")}
  ${step(true, "Plugins updated")}
  ${step(false, "Review requested")}`;

export const SCENES_D_SECURITY = {
  "deceptive-site-ahead-warning": ["c", `
    ${browser("harborloaf.example", interstitial, "left:56px;top:92px;width:800px;height:540px")}
    ${float(issues, "right:40px;top:110px;width:340px")}
    ${float(cleanup, "left:500px;bottom:48px;width:310px")}`],
};
