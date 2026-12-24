import { TICK, X, browser, float, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, Getting started). A generic browser timeout page
 * for a fictional dental office site, a port-test card (Wi-Fi fails, hotspot
 * succeeds) and a generic host-firewall card showing the office IP blocked
 * after failed mail logins. Fictional .example domain, documentation-range IP
 * (203.0.113.0/24), no real browser or vendor logos, no photos.
 */

const timeout = `
  <div style="padding:70px 64px 0">
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style="margin-bottom:28px">
      <rect x="6" y="10" width="52" height="40" rx="6" stroke="#94a3b8" stroke-width="4"/>
      <circle cx="24" cy="28" r="3" fill="#94a3b8"/><circle cx="40" cy="28" r="3" fill="#94a3b8"/>
      <path d="M23 41c5-4 13-4 18 0" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <h1 class="h" style="font-size:34px;font-weight:600;color:#202124">This site can&rsquo;t be reached</h1>
    <div style="font-size:19px;color:#3c4043;margin:14px 0 22px"><b>harbordental.example</b> took too long to respond.</div>
    <div class="muted" style="font-size:17px;margin-bottom:8px">Try:</div>
    <ul style="font-size:17px;color:#3c4043;padding-left:22px;line-height:1.75">
      <li>Checking the connection</li>
      <li>Checking the proxy and the firewall</li>
    </ul>
    <div class="mono" style="font-size:15px;color:#5f6368;margin-top:24px;letter-spacing:.02em">ERR_CONNECTION_TIMED_OUT</div>
    <div class="row" style="margin-top:34px;gap:12px"><span class="btn" style="background:#1a73e8">Reload</span><span class="btn ghost">Details</span></div>
  </div>`;

const test = `
  <div class="row between" style="margin-bottom:14px"><div style="font-weight:700;font-size:18px">Port 443 test</div><span class="pill grey mono" style="font-size:13px">harbordental.example</span></div>
  <div class="row between" style="padding:10px 0;border-bottom:1px solid #eef1f6">
    <div class="row" style="gap:10px">${X}<div><div style="font-size:16px;font-weight:600">Office Wi-Fi</div><div class="muted mono" style="font-size:13px">203.0.113.24</div></div></div>
    <span class="pill bad" style="font-size:13px">Timed out</span>
  </div>
  <div class="row between" style="padding:10px 0 2px">
    <div class="row" style="gap:10px">${TICK}<div><div style="font-size:16px;font-weight:600">Phone hotspot</div><div class="muted mono" style="font-size:13px">mobile data</div></div></div>
    <span class="pill ok" style="font-size:13px">Connected</span>
  </div>`;

const fw = `
  <div class="row between" style="margin-bottom:12px"><div style="font-weight:700;font-size:18px">Server firewall</div><span class="pill warn">1 blocked</span></div>
  <div class="card" style="padding:14px 16px;background:#fafbfd">
    <div class="mono" style="font-size:17px;font-weight:600;margin-bottom:6px">203.0.113.24</div>
    <div class="muted sm" style="line-height:1.4">Repeated failed mail logins<br/>info@harbordental.example</div>
  </div>
  <div class="row" style="margin-top:14px;gap:10px"><span class="btn" style="height:40px;font-size:15px;padding:0 16px">Remove block</span><span class="muted sm">Fix the password first</span></div>`;

export const SCENES_F_GETTING_STARTED = {
  "err-connection-timed-out": ["c", `
    ${browser("harbordental.example", timeout, "left:56px;top:84px;width:720px;height:640px")}
    ${float(test, "right:48px;top:110px;width:380px")}
    ${float(fw, "right:76px;top:400px;width:370px")}`],
};

// Quick local preview: node scenes-f-getting-started.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-getting-started.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_GETTING_STARTED[process.argv[2]];
  process.stdout.write(page(tone, html));
}
