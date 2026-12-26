import { TICK, browser, float, side, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26), Security: stop-contact-form-spam.
 * A fictional ceramics studio's form inbox with real inquiries kept and junk
 * held, a card listing the protection layers, and a contact form card with a
 * passed check. Fictional names and domains, no real logos, no photos.
 */

const msg = (name, text, status) => `
  <tr>
    <td style="font-weight:600">${name}</td>
    <td class="muted" style="font-size:15px">${text}</td>
    <td>${status}</td>
  </tr>`;
const real = `<span class="pill ok">Delivered</span>`;
const held = (why) => `<span class="pill bad">${why}</span>`;

const panel = `
  <div class="app"><style>.side{width:196px!important}</style>
    ${side("Tidewell", ["Messages", "Held as spam", "Forms", "Protection"], "Messages")}
    <div class="main gray" style="padding:26px 26px">
      <div class="row between" style="margin-bottom:18px">
        <div><h1 class="h">Contact form</h1><div class="muted sm">Today · 6 submissions</div></div>
        <span class="pill info">Protection on</span>
      </div>
      <div class="card" style="padding:0;overflow:hidden">
        <table class="t">
          <tr><th>From</th><th>Message</th><th>Result</th></tr>
          ${msg("Nora P.", "Do you run evening classes?", real)}
          ${msg("xq_promo7", "RANK #1 FAST!!! 9 links", held("Too many links"))}
          ${msg("asdkjh", "asdkjh asdkjh", held("Honeypot"))}
          ${msg("Daniel R.", "Custom order for 40 mugs", real)}
          ${msg("best-deals", "Limited offer, click now", held("Sent in 0.4 s"))}
          ${msg("Imani K.", "Is the kiln workshop full?", real)}
        </table>
      </div>
    </div>
  </div>`;

const layer = (t) => `<div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>${t}</span></div>`;
const layers = `
  <div class="lab" style="margin-bottom:8px">PROTECTION LAYERS</div>
  ${layer("Hidden honeypot field")}
  ${layer("Minimum time to submit")}
  ${layer("Human check, no puzzle")}
  ${layer("Verified on the server")}
  ${layer("Rate limit and link rule")}`;

const result = `
  <div class="lab" style="margin-bottom:12px">TODAY</div>
  <div class="grid2">
    <div><div class="kpi" style="color:#15803d">3</div><div class="row" style="gap:7px;margin-top:4px;font-size:15px">Real inquiries</div></div>
    <div><div class="kpi" style="color:#b91c1c">3</div><div style="margin-top:4px;font-size:15px">Held as spam</div></div>
  </div>
  <div class="row" style="gap:10px;margin-top:14px;padding-top:14px;border-top:1px solid #eef1f6;font-size:15px">${TICK}<span class="muted">Nothing deleted unseen</span></div>`;

export const SCENES_G_SECURITY = {
  "stop-contact-form-spam": ["c", `
    ${browser("tidewellceramics.example/admin/messages", panel, "left:36px;top:104px;width:812px;height:590px")}
    ${float(layers, "right:28px;top:104px;width:300px")}
    ${float(result, "right:28px;bottom:106px;width:300px")}`],
};

// Quick local preview: node scenes-g-security.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-security.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_SECURITY[process.argv[2]];
  process.stdout.write(page(tone, html));
}
