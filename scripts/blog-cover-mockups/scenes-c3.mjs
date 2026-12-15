import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

/**
 * Batch C3 covers (2026-12-14). Fictional products, sites and names only, no
 * real brand logos. Photos from public/industries via PHOTO().
 */

/* A simple one-page site on a free subdomain, being built in a fictional editor. */
const bakerySite = `
  <div style="height:100%;display:flex;flex-direction:column">
    <div style="background:#f1f5f9;color:#475569;font-size:14px;padding:8px 32px;display:flex;justify-content:space-between"><span>This site was made with a free plan</span><span style="color:#1f55ff;font-weight:600">Create yours</span></div>
    <div class="row between" style="padding:16px 32px;border-bottom:1px solid #eef1f6">
      <div class="row" style="gap:10px;font-weight:700;font-size:20px"><span style="width:30px;height:30px;border-radius:50%;background:#0f172a"></span>Lina Hart Studio</div>
      <div class="row" style="gap:24px;font-size:16px;color:#475569"><span>Work</span><span>About</span><span>Contact</span></div>
    </div>
    <div class="photo" style="flex:1;position:relative;background-image:linear-gradient(90deg,rgba(2,8,30,.75) 0%,rgba(2,8,30,.3) 60%,rgba(2,8,30,0) 100%),url('${PHOTO("artist/hero.webp")}')">
      <div style="position:absolute;left:40px;top:70px;width:420px;color:#fff">
        <div style="font-size:42px;font-weight:700;line-height:1.05;letter-spacing:-1px">Paintings and commissions</div>
        <div style="font-size:19px;margin-top:14px;opacity:.88;line-height:1.4">Original work, made to order.</div>
        <div class="btn" style="margin-top:22px">Get in touch</div>
      </div>
    </div>
  </div>`;

const publish = `
  <div class="lab" style="margin-bottom:10px">PUBLISH YOUR SITE</div>
  <div style="font-size:15px;color:#475569;margin-bottom:6px">Web address</div>
  <div style="border:1px solid #d6dbe6;border-radius:10px;padding:12px 14px;font-size:16px;margin-bottom:14px"><span class="muted">sites.example.app/</span><b>linahart</b></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Hosting: free</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>HTTPS included</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${X}<span>Own domain: paid</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${X}<span>Email @linahart.com</span></div>
  <div class="btn" style="width:100%;margin-top:14px">Publish</div>`;

/* A lookalike shop with a scan panel. */
const shopSite = `
  <div style="height:100%;display:flex;flex-direction:column">
    <div style="background:#b91c1c;color:#fff;font-size:15px;font-weight:600;padding:9px 32px;text-align:center">MEGA CLEARANCE · 85% OFF EVERYTHING · ENDS IN 04:59</div>
    <div class="row between" style="padding:16px 32px;border-bottom:1px solid #eef1f6">
      <div style="font-weight:700;font-size:22px">Garden Supply Outlet</div>
      <div class="row" style="gap:22px;font-size:16px;color:#475569"><span>Shop</span><span>Deals</span><span>Cart (1)</span></div>
    </div>
    <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:22px;padding:26px 32px">
      <div class="photo" style="border-radius:14px;background-image:url('${PHOTO("landscaping/hero.webp")}')"></div>
      <div>
        <div style="font-size:28px;font-weight:700;line-height:1.15">Solar garden light set (20 pack)</div>
        <div class="row" style="gap:12px;margin:14px 0"><span style="font-size:34px;font-weight:700;color:#b91c1c">$29.99</span><span class="muted" style="text-decoration:line-through;font-size:20px">$199.99</span></div>
        <span class="pill warn">Only 2 left!</span>
        <div class="sm muted" style="margin-top:18px">Pay by bank transfer for an extra 10% off</div>
        <div class="btn" style="margin-top:16px;width:100%">Buy now</div>
      </div>
    </div>
  </div>`;

const scan = `
  <div class="row between" style="margin-bottom:12px"><div style="font-weight:700;font-size:19px">Site check</div><span class="pill bad">3 warnings</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${TICK}<span>Padlock: connection encrypted</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${X}<span>Domain registered 9 days ago</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${X}<span>No outside reviews found</span></div>
  <div class="row" style="gap:10px;padding:8px 0;font-size:16px">${X}<span>Asks for bank transfer</span></div>`;

export const SCENES_C3 = {
  "how-to-make-a-website-for-free": ["b", `
    ${browser("linahart.sites.example.app", bakerySite, "left:64px;top:84px;width:920px;height:760px")}
    ${float(publish, "right:48px;top:130px;width:380px")}
    ${float(`<div class="row" style="gap:12px">${RING}<div><div style="font-weight:700;font-size:17px">Cost so far</div><div class="muted sm">$0 · free plan</div></div><span class="pill info">Live</span></div>`, "left:120px;bottom:50px;padding:16px 20px")}`],

  "how-to-check-if-a-website-is-safe": ["d", `
    ${browser("gardensupply-outlet-store.example", shopSite, "left:64px;top:84px;width:940px;height:760px")}
    ${float(scan, "right:44px;top:505px;width:400px")}
    ${float(`<div class="lab" style="margin-bottom:6px">WHOIS · REGISTERED ON</div><div class="kpi">9 days ago</div><div class="sm muted">for a store "trusted since 2009"</div>`, "left:110px;bottom:50px;width:330px")}`],
};

// Convenience for a quick local preview: node scenes-c3.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-c3.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_C3[process.argv[2]];
  process.stdout.write(page(tone, html));
}
