import { TICK, RING, X, browser, float, page } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, Hosting). An AI agent chat panel working on a
 * fictional hosting account: it reads the error log on its own, then asks for
 * approval before a destructive step. Floats: a scoped-access checklist and an
 * expiring API token card. Fictional domain (.example), fictional data, no
 * real logos, no photos.
 */

const msg = (who, html) =>
  `<div class="bubble ${who}" style="font-size:16px;margin-bottom:12px">${html}</div>`;

const step = (icon, text, tone = "") =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:15px">${icon}<span class="${tone}">${text}</span></div>`;

const chat = `
  <div class="app"><div class="main gray" style="padding:22px 26px;display:flex;flex-direction:column">
    <div class="row between" style="margin-bottom:16px">
      <div class="row" style="gap:10px"><span style="width:34px;height:34px;border-radius:10px;background:#1f55ff;display:inline-flex"></span>
        <div><div style="font-weight:700;font-size:18px">Hosting assistant</div><div class="muted" style="font-size:13px">Connected to bluefinplumbing.example</div></div></div>
      <span class="pill warn">Approvals on</span>
    </div>
    ${msg("me", "Why does the contact form show a 500 error?")}
    <div class="card" style="padding:14px 16px;margin-bottom:12px">
      ${step(TICK, "Read error log <span class='mono muted' style='font-size:13px'>(read-only)</span>")}
      ${step(TICK, "Found: mail plugin calls a removed PHP function")}
      ${step(TICK, "Tested fix on <b>staging</b> copy")}
    </div>
    ${msg("bot", "The fix works on staging. To apply it live I need to <b>replace 1 file</b> and <b>delete the old plugin folder</b>.")}
    <div class="card" style="padding:14px 16px;border-color:#fde68a;background:#fffbeb">
      <div class="row" style="gap:10px;margin-bottom:12px"><span class="pill warn">Needs your approval</span><span class="sm muted">Backup taken 2 min ago</span></div>
      <div class="row" style="gap:10px"><span class="btn" style="height:38px;font-size:15px">Approve</span><span class="btn ghost" style="height:38px;font-size:15px">Review changes</span></div>
    </div>
  </div></div>`;

const access = `
  <div class="lab" style="margin-bottom:8px">AGENT ACCESS</div>
  ${step(TICK, "FTP user · <span class='mono' style='font-size:13px'>/public_html/wp-content</span>")}
  ${step(TICK, "DB user · limited privileges")}
  ${step(X, "Main cPanel password", "muted")}
  ${step(X, "Domain registrar", "muted")}
  ${step(RING, "Revoke when done", "muted")}`;

const token = `
  <div class="lab" style="margin-bottom:6px">API TOKEN</div>
  <div class="mono" style="font-size:16px;font-weight:600">ai-agent-contact-fix</div>
  <div class="row between" style="margin-top:10px"><span class="pill info">Expires in 3 days</span><span class="pill bad">Revoke</span></div>`;

export const SCENES_E_HOSTING = {
  "ai-agents-for-web-hosting": ["a", `
    ${browser("panel.bluefinplumbing.example/assistant", chat, "left:56px;top:70px;width:760px;height:660px")}
    ${float(access, "right:44px;top:120px;width:360px")}
    ${float(token, "right:70px;top:440px;width:320px")}`],
};

// Quick local preview: node scenes-e-hosting.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-e-hosting.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_E_HOSTING[process.argv[2]];
  process.stdout.write(page(tone, html));
}
