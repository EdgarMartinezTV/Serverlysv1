import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

/**
 * Batch C4 covers (2026-12-14). Fictional products and names only, no real
 * brand logos. Photos from public/industries via PHOTO().
 */

const themeCard = (name, photo, active) => `
  <div class="card" style="padding:0;overflow:hidden;${active ? "box-shadow:0 0 0 3px #1f55ff" : ""}">
    <div class="photo" style="height:150px;background-image:url('${PHOTO(photo)}')"></div>
    <div class="row between" style="padding:14px 16px">
      <div style="font-weight:700;font-size:17px">${name}</div>
      ${active ? `<span class="pill info">Active</span>` : `<span class="btn ghost" style="height:34px;font-size:14px;padding:0 12px">Live Preview</span>`}
    </div>
  </div>`;

const themes = `
  <div class="app">
    ${side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>My Site`, ["Dashboard", "Posts", "Media", "Pages", "Appearance", "Plugins", "Settings"], "Appearance")}
    <div class="main gray">
      <div class="row between" style="margin-bottom:18px"><h1 class="h" style="font-size:26px">Themes <span class="muted sm" style="font-weight:500">4</span></h1><span class="btn" style="height:38px;font-size:15px;padding:0 16px">Add New Theme</span></div>
      <div class="grid3">
        ${themeCard("Harbor", "salon/hero.webp", true)}
        ${themeCard("Meridian", "coaching/hero.webp", false)}
        ${themeCard("Fieldnote", "artist/photo-1.webp", false)}
      </div>
      <div class="grid3" style="margin-top:16px">
        <div class="card"><div class="line" style="width:70%"></div><div class="line" style="width:45%;margin-top:10px"></div></div>
        <div class="card"><div class="line" style="width:60%"></div><div class="line" style="width:40%;margin-top:10px"></div></div>
        <div class="card"><div class="line" style="width:65%"></div><div class="line" style="width:35%;margin-top:10px"></div></div>
      </div>
    </div>
  </div>`;

const keeps = `
  <div class="lab" style="margin-bottom:10px">AFTER THE SWITCH</div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Posts, pages and media</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Users and plugin data</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${RING}<span>Menus: reassign location</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${X}<span>Footer widgets: re-add</span></div>`;

const checkout = `
  <div style="display:flex;height:100%">
    <div style="flex:1;padding:34px 36px;background:#fff">
      <div class="row" style="gap:10px;font-weight:700;font-size:20px;margin-bottom:26px"><span style="width:28px;height:28px;border-radius:8px;background:#0f172a"></span>Lumen Studio</div>
      <div style="font-weight:700;font-size:24px;margin-bottom:16px">Payment details</div>
      <div class="lab" style="margin-bottom:6px">Card number</div>
      <div class="sel" style="height:48px;margin-bottom:14px"><span class="mono">4242 4242 4242 4242</span><span class="row" style="gap:6px"><span style="width:34px;height:22px;border-radius:4px;background:#1f55ff"></span><span style="width:34px;height:22px;border-radius:4px;background:#f59e0b"></span></span></div>
      <div class="grid2" style="margin-bottom:14px">
        <div><div class="lab" style="margin-bottom:6px">Expiry</div><div class="sel" style="height:48px"><span class="mono">12 / 29</span></div></div>
        <div><div class="lab" style="margin-bottom:6px">CVC</div><div class="sel" style="height:48px"><span class="mono">•••</span></div></div>
      </div>
      <div class="btn" style="width:100%;height:52px;margin-top:10px">Pay $120.00</div>
      <div class="row muted sm" style="gap:8px;margin-top:14px;justify-content:center"><svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="7" rx="2" fill="#64748b"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="#64748b" stroke-width="1.6"/></svg>Card details go straight to the payment provider</div>
    </div>
    <div style="width:330px;background:#f6f7fb;padding:34px 28px;border-left:1px solid #eef1f6">
      <div class="lab" style="margin-bottom:14px">ORDER SUMMARY</div>
      <div class="photo" style="height:150px;border-radius:12px;background-image:url('${PHOTO("salon/photo-2.webp")}')"></div>
      <div class="row between" style="margin-top:16px;font-size:17px"><span>Styling session</span><b>$120.00</b></div>
      <div class="row between muted sm" style="margin-top:10px"><span>Tax</span><span>$0.00</span></div>
      <div style="height:1px;background:#e6e9f0;margin:16px 0"></div>
      <div class="row between" style="font-size:19px;font-weight:700"><span>Total</span><span>$120.00</span></div>
    </div>
  </div>`;

export const SCENES_C4 = {
  "change-wordpress-theme-safely": ["b", `
    ${appwin("Appearance · Themes", themes, "left:64px;top:84px;width:960px;height:760px")}
    ${float(keeps, "right:44px;top:200px;width:330px")}
    ${float(`<div class="row" style="gap:12px">${TICK}<div><div style="font-weight:700;font-size:17px">Backup taken</div><div class="muted sm">Staging copy ready to test</div></div></div>`, "left:110px;bottom:48px;padding:16px 20px")}`],

  "accept-payments-on-your-website": ["a", `
    ${browser("lumenstudio.com/checkout", checkout, "left:64px;top:84px;width:900px;height:760px")}
    ${float(`
      <div class="lab" style="margin-bottom:8px">PAYOUTS · LAST 30 DAYS</div>
      <div class="kpi">$4,862.40</div>
      <div class="row sm" style="gap:8px;margin:6px 0 12px">${TICK}<span>Next payout in 2 days</span></div>
      ${chart([28, 40, 35, 52, 47, 60, 72], 260, 70)}`, "right:44px;top:130px;width:310px")}
    ${float(`<div class="row" style="gap:12px">${TICK}<div><div style="font-weight:700;font-size:17px">Payment succeeded</div><div class="muted sm">$120.00 · card ending 4242</div></div><span class="pill ok">Paid</span></div>`, "right:80px;bottom:60px;padding:16px 20px")}`],
};

// Convenience for a quick local preview: node scenes-c4.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-c4.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_C4[process.argv[2]];
  process.stdout.write(page(tone, html));
}
