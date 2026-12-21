import { TICK, RING, browser, float, page } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, Getting started). A fictional bakery website
 * with a dated holiday-hours banner, a generic business-listing card with
 * special hours (no real map or search brand), and an email auto-reply.
 * Fictional .example domain, no real logos, no photos.
 */

const site = `
  <div style="background:#0f1b3d;color:#fff;font-size:16px;font-weight:600;padding:12px 28px;display:flex;align-items:center;gap:10px">
    <span class="pill warn" style="font-size:13px">Holiday hours</span>
    Open 9&ndash;1 on Dec 24 &amp; 31 &middot; Closed Dec 25 &amp; Jan 1
  </div>
  <div style="padding:22px 36px 0;display:flex;align-items:center;justify-content:space-between">
    <div class="row" style="gap:10px;font-weight:700;font-size:21px"><span style="width:30px;height:30px;border-radius:9px;background:#f59e0b;display:inline-flex"></span>Bright Bakery</div>
    <div class="row muted sm" style="gap:22px"><span>Menu</span><span>Order</span><span style="color:#1f55ff;font-weight:600">Contact</span></div>
  </div>
  <div style="padding:30px 36px">
    <h1 class="h" style="font-size:34px">Visit us</h1>
    <div class="muted md" style="margin-bottom:20px">12 Elm Street &middot; hello@brightbakery.example</div>
    <div class="grid2">
      <div class="card">
        <div class="lab" style="margin-bottom:10px">REGULAR HOURS</div>
        ${[["Mon&ndash;Fri", "7:00 &ndash; 6:00"], ["Saturday", "8:00 &ndash; 4:00"], ["Sunday", "Closed"]]
          .map(([d, h]) => `<div class="row between" style="padding:7px 0;font-size:16px"><span>${d}</span><span class="muted">${h}</span></div>`).join("")}
      </div>
      <div class="card" style="border-color:#fde68a;background:#fffbeb">
        <div class="lab" style="margin-bottom:10px;color:#b45309">HOLIDAY HOURS</div>
        ${[["Thu, Dec 24", "9:00 &ndash; 1:00", ""], ["Fri, Dec 25", "Closed", "bad"], ["Thu, Dec 31", "9:00 &ndash; 1:00", ""], ["Fri, Jan 1", "Closed", "bad"]]
          .map(([d, h, t]) => `<div class="row between" style="padding:7px 0;font-size:16px"><span>${d}</span>${t ? `<span class="pill bad" style="font-size:13px;padding:3px 10px">${h}</span>` : `<span class="muted">${h}</span>`}</div>`).join("")}
      </div>
    </div>
  </div>`;

const listing = `
  <div class="row between" style="margin-bottom:12px"><div style="font-weight:700;font-size:18px">Business listing</div><span class="pill ok">Saved</span></div>
  <div class="lab" style="margin-bottom:6px">SPECIAL HOURS</div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Dec 24 &middot; 9 AM&ndash;1 PM</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Dec 25 &middot; Closed</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Dec 31 &middot; 9 AM&ndash;1 PM</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span class="muted">Jan 1 &middot; Closed</span></div>`;

const reply = `
  <div class="row" style="gap:8px;margin-bottom:8px"><span class="pill info">Auto-reply on</span><span class="muted sm">until Jan 2</span></div>
  <div style="font-weight:700;font-size:16px;margin-bottom:6px">Closed for the holidays until Sat, Jan 2</div>
  <div class="muted sm" style="line-height:1.45">Thanks for your message. We'll reply by Monday, January 4. Online orders stay open.</div>`;

export const SCENES_E_GETTING_STARTED = {
  "holiday-hours-website-google": ["b", `
    ${browser("brightbakery.example/contact", site, "left:56px;top:84px;width:800px;height:630px")}
    ${float(listing, "right:44px;top:96px;width:320px")}
    ${float(reply, "right:70px;top:430px;width:340px")}`],
};

// Quick local preview: node scenes-e-getting-started.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-e-getting-started.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_E_GETTING_STARTED[process.argv[2]];
  process.stdout.write(page(tone, html));
}
