import { TICK, X, RING, browser, float } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20), Security: php2shell-php-vulnerability.
 * A fictional hosting control panel for a fictional bakery
 * (crumbandco.example) showing PHP versions per domain, one domain flagged as
 * below the fixed release, a phpinfo-style version card and an update
 * checklist. Version numbers match the article (fixed 8.3.36 / 8.2.35,
 * latest Dec 17 releases). No real brand logos, no photos.
 */

const row = (domain, ver, status) => `
  <tr>
    <td>${domain}</td>
    <td class="mono">${ver}</td>
    <td>${status}</td>
  </tr>`;

const panel = `
  <div class="main gray" style="height:100%">
    <div class="row between" style="margin-bottom:18px">
      <div>
        <h1 class="h">PHP versions</h1>
        <div class="muted sm">3 domains on this account</div>
      </div>
      <span class="btn">Update PHP</span>
    </div>
    <div class="card" style="padding:0;overflow:hidden">
      <table class="t">
        <tr><th>Domain</th><th>PHP</th><th>Status</th></tr>
        ${row("crumbandco.example", "8.3.38", `<span class="pill ok">Patched</span>`)}
        ${row("shop.crumbandco.example", "8.2.34", `<span class="pill bad">Below 8.2.35</span>`)}
        ${row("blog.crumbandco.example", "8.4.29", `<span class="pill ok">Patched</span>`)}
      </table>
    </div>
    <div class="card row" style="margin-top:16px;gap:14px;padding:16px 20px;border-color:#fecaca;background:#fff7f7">
      ${X}
      <div class="sm"><b>CVE-2026-109618 · CVE-2026-109619</b><div class="muted">Critical PHP flaws. Move shop to a supported, patched version.</div></div>
    </div>
  </div>`;

const info = `
  <div class="lab" style="margin-bottom:10px">phpinfo()</div>
  <div class="mono" style="font-size:30px;font-weight:700;letter-spacing:-.5px">PHP 8.3.38</div>
  <div class="muted sm" style="margin-top:6px">Fixed from 8.3.36</div>
  <div class="row" style="margin-top:12px;gap:8px"><span class="pill ok">Supported to Dec 2027</span></div>`;

const step = (done, text) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${text}</span></div>`;

const steps = `
  <div class="lab" style="margin-bottom:8px">BEFORE DEC 31</div>
  ${step(true, "Backup taken")}
  ${step(true, "Plugins updated")}
  ${step(true, "Tested on staging")}
  ${step(false, "Shop moved off PHP 8.2")}`;

export const SCENES_E_SECURITY = {
  "php2shell-php-vulnerability": ["c", `
    ${browser("cp.crumbandco.example", panel, "left:56px;top:92px;width:820px;height:560px")}
    ${float(info, "right:40px;top:120px;width:300px")}
    ${float(steps, "right:60px;bottom:56px;width:320px")}`],
};
