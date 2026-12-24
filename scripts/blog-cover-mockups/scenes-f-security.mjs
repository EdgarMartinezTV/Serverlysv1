import { TICK, X, RING, browser, float, side, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24), Security: business-email-account-hacked.
 * A fictional mail settings screen for a fictional landscaping business
 * (fernhollowgardens.example) showing inbox rules, one hidden rule that
 * forwards "invoice" mail to an outside address flagged for deletion, a
 * forwarders card and a first-hour checklist. Fictional domains only, no
 * real brand logos, no photos.
 */

const rule = (name, what, status) => `
  <tr>
    <td style="font-weight:600">${name}</td>
    <td class="muted" style="font-size:15px">${what}</td>
    <td>${status}</td>
  </tr>`;

const panel = `
  <div class="app">
    ${side("Fern Hollow Mail", ["Inbox", "Sent", "Rules", "Forwarding", "Security"], "Rules", true)}
    <div class="main gray">
      <div class="row between" style="margin-bottom:18px">
        <div>
          <h1 class="h">Inbox rules</h1>
          <div class="muted sm">mia@fernhollowgardens.example</div>
        </div>
        <span class="btn">Review all</span>
      </div>
      <div class="card" style="padding:0;overflow:hidden">
        <table class="t">
          <tr><th>Rule</th><th>What it does</th><th>Status</th></tr>
          ${rule("Newsletters", "Move to Updates", `<span class="pill ok">Yours</span>`)}
          ${rule("Supplier invoices", "Label Accounts", `<span class="pill ok">Yours</span>`)}
          ${rule("<span class='mono'>.</span>", "Forward \"invoice\" to outside", `<span class="pill bad">Not yours</span>`)}
        </table>
      </div>
      <div class="card row" style="margin-top:16px;gap:14px;padding:16px 20px;border-color:#fecaca;background:#fff7f7">
        ${X}
        <div class="sm"><b>Hidden rule found</b><div class="muted">Copies payment emails to billing-desk@mailbox.example</div></div>
      </div>
    </div>
  </div>`;

const fwd = `
  <div class="lab" style="margin-bottom:10px">FORWARDERS</div>
  <div class="mono" style="font-size:15px;color:#94a3b8;line-height:1.5"><s>mia@fernhollowgardens</s><br><s>→ billing-desk@mailbox.example</s></div>
  <div class="row" style="margin-top:12px;gap:8px"><span class="pill ok">Deleted</span><span class="pill info">0 active</span></div>`;

const step = (done, text) =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${text}</span></div>`;

const steps = `
  <div class="lab" style="margin-bottom:8px">FIRST HOUR</div>
  ${step(true, "New password, clean device")}
  ${step(true, "All sessions signed out")}
  ${step(true, "2FA turned on")}
  ${step(true, "Rules + forwarding checked")}
  ${step(false, "Warn clients about invoices")}`;

export const SCENES_F_SECURITY = {
  "business-email-account-hacked": ["e", `
    ${browser("mail.fernhollowgardens.example/settings", panel, "left:48px;top:110px;width:790px;height:560px")}
    ${float(fwd, "right:36px;top:110px;width:320px")}
    ${float(steps, "right:56px;bottom:56px;width:320px")}`],
};

// Quick local preview: node scenes-f-security.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-security.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_SECURITY[process.argv[2]];
  process.stdout.write(page(tone, html));
}
