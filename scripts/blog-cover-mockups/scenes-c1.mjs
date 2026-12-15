import { TICK, RING, browser, appwin, float, page } from "./lib.mjs";

/**
 * Batch C1 covers (2026-12-14). Fictional products, names and documentation
 * addresses only (203.0.113.0/24, AS64500), no real brand logos, no photos.
 */

const term = `
  <div class="mono" style="height:100%;background:#0b1220;color:#cbd5e1;padding:26px 30px;font-size:17px;line-height:1.75">
    <div><span style="color:#5f8bff">$</span> dig +short brightbakery.com A</div>
    <div style="color:#86efac">203.0.113.10</div>
    <div style="margin-top:14px"><span style="color:#5f8bff">$</span> dig +short NS brightbakery.com</div>
    <div style="color:#86efac">ns1.examplehost.net.</div>
    <div style="color:#86efac">ns2.examplehost.net.</div>
    <div style="margin-top:14px"><span style="color:#5f8bff">$</span> whois 203.0.113.10</div>
    <div style="color:#94a3b8">NetRange:&nbsp;&nbsp;&nbsp;203.0.113.0 - 203.0.113.255</div>
    <div style="background:rgba(95,139,255,.18);margin:0 -30px;padding:0 30px;color:#fff">OrgName:&nbsp;&nbsp;&nbsp;&nbsp;Example Hosting Co.</div>
    <div style="color:#94a3b8">OriginAS:&nbsp;&nbsp;&nbsp;AS64500</div>
    <div style="color:#94a3b8">OrgAbuseEmail: abuse@examplehost.net</div>
    <div style="margin-top:14px"><span style="color:#5f8bff">$</span> curl -sI https://brightbakery.com</div>
    <div style="color:#94a3b8">HTTP/2 200</div>
    <div style="color:#94a3b8">server: LiteSpeed</div>
    <div><span style="color:#5f8bff">$</span> <span style="display:inline-block;width:10px;height:20px;background:#cbd5e1;vertical-align:middle"></span></div>
  </div>`;

const steps = `
  <div class="lab" style="margin-bottom:10px">HOST LOOKUP</div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${TICK}<span>IP address found</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${TICK}<span>IP owner identified</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${TICK}<span>Name servers match</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${RING}<span class="muted">No CDN in front</span></div>`;

const priceRows = [
  ["brightbakery.com", "$17.95", "$20.95/yr", true],
  ["brightbakery.net", "$18.95", "$23.95/yr", false],
  ["brightbakery.org", "$19.95", "$24.95/yr", false],
  ["brightbakery.io", "$80.95", "$95.95/yr", false],
];

const search = `
  <div style="padding:30px 36px">
    <div class="row" style="gap:12px;margin-bottom:22px"><div class="sel" style="flex:1;height:50px;font-size:19px">brightbakery</div><span class="btn" style="height:50px">Search</span></div>
    <table class="t"><tr><th>Domain</th><th>First year</th><th>Renews at</th><th></th></tr>
    ${priceRows.map(([d, f, r, on]) => `<tr style="${on ? "background:#f5f8ff" : ""}"><td><b>${d}</b></td><td>${f}</td><td class="muted">${r}</td><td>${on ? '<span class="btn" style="height:38px;font-size:15px;padding:0 16px">Add</span>' : '<span class="btn ghost" style="height:38px;font-size:15px;padding:0 16px">Add</span>'}</td></tr>`).join("")}
    </table>
  </div>`;

const breakdown = `
  <div class="lab" style="margin-bottom:12px">WHERE A .COM YEAR GOES</div>
  <div style="display:flex;height:22px;border-radius:8px;overflow:hidden;margin-bottom:14px">
    <span style="flex:10.97;background:#1f55ff"></span><span style="flex:0.6;background:#f59e0b"></span><span style="flex:9.38;background:#c2d5ff"></span>
  </div>
  <div class="row between sm" style="padding:5px 0"><span class="row" style="gap:8px"><span style="width:12px;height:12px;border-radius:3px;background:#1f55ff"></span>Registry fee</span><b>$10.97</b></div>
  <div class="row between sm" style="padding:5px 0"><span class="row" style="gap:8px"><span style="width:12px;height:12px;border-radius:3px;background:#f59e0b"></span>ICANN fee</span><b>$0.20</b></div>
  <div class="row between sm" style="padding:5px 0"><span class="row" style="gap:8px"><span style="width:12px;height:12px;border-radius:3px;background:#c2d5ff"></span>Registrar</span><b>the rest</b></div>`;

export const SCENES_C1 = {
  "who-is-hosting-this-website": ["c", `
    ${appwin("Terminal · zsh", term, "left:64px;top:110px;width:780px;height:580px")}
    ${float(`<div class="lab">This website is hosted by</div><div style="font-size:26px;font-weight:700;margin-top:6px">Example Hosting Co.</div><div class="row" style="gap:8px;margin-top:10px"><span class="pill info">AS64500</span><span class="mono muted sm">203.0.113.10</span></div>`, "right:40px;top:150px;width:340px")}
    ${float(steps, "right:70px;top:400px;width:300px")}`],

  "how-much-does-a-domain-name-cost": ["a", `
    ${browser("namewise.example/search", search, "left:64px;top:84px;width:800px;height:560px")}
    ${float(breakdown, "right:40px;top:130px;width:330px")}
    ${float(`<div class="lab">.com over 5 years</div><div class="kpi" style="margin-top:4px">$101.75</div><div class="muted sm" style="margin-top:4px">$17.95 first year + 4 renewals at $20.95</div>`, "right:70px;bottom:70px;width:340px")}`],
};

// Convenience for a quick local preview: node scenes-c1.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-c1.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_C1[process.argv[2]];
  process.stdout.write(page(tone, html));
}
