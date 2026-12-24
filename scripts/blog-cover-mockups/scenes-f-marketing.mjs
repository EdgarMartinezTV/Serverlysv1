import { TICK, RING, browser, float, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, Marketing). A generic business-listing editor
 * (no real product branding, no Google logo) for a fictional service-area
 * plumber: setup checklist with name, category, hidden address + service
 * areas, hours, services, photos and a UTM-tagged website link; a phone
 * card showing the video-verification step; and a local-results card.
 * Fictional business, .example domain, fictional figures, no photos.
 */

const row = (done, label, value) => `
  <div class="row" style="gap:14px;padding:13px 0;border-bottom:1px solid #eef1f6">
    ${done ? TICK : RING}
    <div style="width:150px;font-weight:600;font-size:16px">${label}</div>
    <div style="flex:1;min-width:0;font-size:15px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${value}</div>
  </div>`;

const editor = `
  <div style="display:flex;height:100%">
    <div style="width:200px;flex:none;background:#f7f8fb;border-right:1px solid #e6e9f0;padding:22px 14px;font-size:15px;color:#475569;display:flex;flex-direction:column;gap:2px">
      <div class="row" style="gap:10px;font-weight:700;color:#0f172a;font-size:17px;margin:0 6px 18px"><span style="width:26px;height:26px;border-radius:8px;background:#1f55ff;display:inline-flex"></span>Listings</div>
      <div style="padding:9px 10px;border-radius:9px;background:#e8eeff;color:#1f55ff;font-weight:600">Edit profile</div>
      <div style="padding:9px 10px">Reviews</div>
      <div style="padding:9px 10px">Posts</div>
      <div style="padding:9px 10px">Photos</div>
      <div style="padding:9px 10px">Performance</div>
    </div>
    <div style="flex:1;padding:24px 28px;overflow:hidden">
      <div class="row between" style="margin-bottom:6px">
        <div><div style="font-size:24px;font-weight:700;letter-spacing:-.4px">Rivera Plumbing</div><div class="muted sm">Service-area business · address hidden</div></div>
        <span class="pill warn">Verification in review</span>
      </div>
      <div style="height:8px;border-radius:4px;background:#e9edf4;margin:14px 0 6px;overflow:hidden"><div style="width:86%;height:100%;background:#1f55ff;border-radius:4px"></div></div>
      <div class="lab" style="margin-bottom:6px">Profile 6 of 7 complete</div>
      ${row(true, "Name", "Rivera Plumbing")}
      ${row(true, "Category", "Plumber")}
      ${row(true, "Service area", "Anaheim, Irvine, Orange +9")}
      ${row(true, "Hours", "Mon–Fri 7:00–18:00 · Sat 8:00–14:00")}
      ${row(true, "Services", "Leak repair, Drain cleaning, Water heaters")}
      ${row(true, "Website", "riveraplumbing.example · UTM tagged")}
      ${row(false, "Photos", "Add 4 more photos")}
    </div>
  </div>`;

const phone = `
  <div style="width:100%;height:100%;border-radius:30px;background:#0f172a;padding:10px">
    <div style="width:100%;height:100%;border-radius:22px;background:linear-gradient(160deg,#1e293b,#334155);position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:18px">
      <div style="position:absolute;top:16px;left:16px;right:16px" class="row between">
        <span class="pill bad" style="font-size:12px;padding:3px 9px">● REC 0:34</span>
        <span style="color:#cbd5e1;font-size:12px">Business video</span>
      </div>
      <div style="position:absolute;top:84px;left:22px;right:22px;height:120px;border-radius:12px;background:linear-gradient(135deg,#f8fafc,#cbd5e1);display:flex;align-items:center;justify-content:center">
        <div style="font-weight:800;font-size:17px;color:#1f55ff;text-align:center;line-height:1.15">RIVERA<br>PLUMBING</div>
      </div>
      <div style="width:100%;display:flex;flex-direction:column;gap:7px;margin-bottom:12px">
        <div class="row" style="gap:8px;color:#fff;font-size:13px">${TICK}Street &amp; landmark</div>
        <div class="row" style="gap:8px;color:#fff;font-size:13px">${TICK}Branded van</div>
        <div class="row" style="gap:8px;color:#fff;font-size:13px">${TICK}Invoice in business name</div>
      </div>
      <div style="width:56px;height:56px;border-radius:50%;border:4px solid #fff;display:flex;align-items:center;justify-content:center"><div style="width:22px;height:22px;border-radius:5px;background:#ef4444"></div></div>
    </div>
  </div>`;

const star = (c) => `<svg width="16" height="16" viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 5.9L10 14.8 4.6 17.7l1.2-5.9L1.4 7.7l6-.7z" fill="${c}"/></svg>`;
const listing = `
  <div class="lab" style="margin-bottom:10px">PLUMBER NEAR ME</div>
  <div class="row between">
    <div style="font-size:18px;font-weight:700">Rivera Plumbing</div>
    <span class="pill info" style="font-size:12px">Open</span>
  </div>
  <div class="row" style="gap:4px;margin:6px 0 4px"><b style="font-size:15px;margin-right:4px">4.9</b>${star("#f59e0b").repeat(5)}<span class="muted" style="font-size:14px;margin-left:6px">(128)</span></div>
  <div class="muted" style="font-size:14px">Plumber · Serves Orange County</div>
  <div class="row" style="gap:8px;margin-top:14px">
    <span class="btn" style="height:36px;font-size:14px;padding:0 14px">Website</span>
    <span class="btn ghost" style="height:36px;font-size:14px;padding:0 14px">Call</span>
    <span class="btn ghost" style="height:36px;font-size:14px;padding:0 14px">Directions</span>
  </div>`;

export const SCENES_F_MARKETING = {
  "google-business-profile-setup": ["b", `
    ${browser("listings.example/rivera-plumbing/edit", editor, "left:44px;top:110px;width:790px;height:600px")}
    <div style="position:absolute;z-index:5;right:96px;top:56px;width:250px;height:470px;box-shadow:0 30px 60px -15px rgba(2,8,40,.55);border-radius:30px">${phone}</div>
    ${float(listing, "right:40px;top:520px;width:370px")}
  `],
};

// Quick local preview: node scenes-f-marketing.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-marketing.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_MARKETING[process.argv[2]];
  process.stdout.write(page(tone, html));
}
