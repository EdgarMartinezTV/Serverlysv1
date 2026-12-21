import { TICK, RING, X, appwin, float } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, WordPress). A cPanel-style File Manager listing
 * of wp-content/plugins on a fictional site (pinecrestdental.example) where
 * one generated-name folder has no match on the Plugins screen and every file
 * shares the oldest plugin's timestamp to the second, plus a "Plugins screen" comparison card and
 * the audit checklist. Fictional names and figures, no real logos, no photos.
 */

const folder = `<svg viewBox="0 0 20 16" width="22" height="18"><path d="M1 3a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#f5b83d"/></svg>`;

const rows = [
  ["akismet", "2025-03-18 08:21:07", "ok", "Listed"],
  ["contact-form-lite", "2026-12-03 16:40", "ok", "Listed"],
  ["seo-basics", "2026-12-09 11:05", "ok", "Listed"],
  ["platformist-quadendpointer", "2025-03-18 08:21:07", "bad", "Not listed"],
  ["site-cache-pro", "2026-12-12 10:22", "ok", "Listed"],
];

const listing = `
  <div style="display:flex;height:100%">
    <div class="side light" style="width:210px;font-size:15px">
      <div class="logo" style="font-size:17px"><span style="width:26px;height:26px;border-radius:7px;background:#1f55ff;display:inline-flex"></span>File Manager</div>
      <a><span class="dot"></span>public_html</a>
      <a style="padding-left:24px"><span class="dot"></span>wp-admin</a>
      <a style="padding-left:24px"><span class="dot"></span>wp-content</a>
      <a class="on" style="padding-left:38px"><span class="dot"></span>plugins</a>
      <a style="padding-left:38px"><span class="dot"></span>mu-plugins</a>
      <a style="padding-left:38px"><span class="dot"></span>uploads</a>
    </div>
    <div class="main" style="padding:22px 24px">
      <div class="mono muted" style="font-size:14px;margin-bottom:12px">/public_html/wp-content/plugins</div>
      <table class="t" style="font-size:15px">
        <tr><th>Name</th><th>Last modified</th><th>Plugins screen</th></tr>
        ${rows.map(([n, d, tone, s]) => `<tr style="${tone === "bad" ? "background:#fff5f5" : ""}"><td><span class="row" style="gap:10px">${folder}<b style="${tone === "bad" ? "color:#b91c1c" : ""}">${n}</b></span></td><td class="mono" style="font-size:13px;${tone === "bad" ? "color:#b91c1c" : ""}">${d}</td><td><span class="pill ${tone}">${s}</span></td></tr>`).join("")}
      </table>
    </div>
  </div>`;

const stamp = `
  <div class="lab" style="margin-bottom:8px">platformist-quadendpointer/</div>
  ${["platformist-quadendpointer.php", "3paddm/5auul2bn.php", "assets/yv6b6sff.js"].map((f) => `<div class="row between" style="padding:6px 0;font-size:14px"><span class="mono">${f}</span><span class="mono" style="color:#b91c1c">08:21:07</span></div>`).join("")}
  <div class="row" style="gap:8px;margin-top:10px"><span class="pill bad">Same time to the second</span></div>`;

const step = (mark, text, dim = false) =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:16px">${mark}<span class="${dim ? "muted" : ""}">${text}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">BACKDOOR CHECK</div>
  ${step(TICK, "Backup taken")}
  ${step(X, "Hidden plugin folder found")}
  ${step(TICK, "Admins checked in database")}
  ${step(RING, "Regenerate salts", true)}
  ${step(RING, "Reset passwords + 2FA", true)}`;

export const SCENES_E_WORDPRESS = {
  "check-wordpress-for-fake-plugin-backdoor": ["c", `
    ${appwin("pinecrestdental.example · File Manager", listing, "left:48px;top:96px;width:860px;height:470px")}
    ${float(stamp, "left:150px;bottom:44px;width:400px")}
    ${float(checklist, "right:40px;top:478px;width:300px")}`],
};
