import { browser, float, TICK, X } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19), Marketing. A fictional business profile's
 * reviews panel with an owner reply, a review-request text and a do/don't
 * card. Fictional business (Brightside Plumbing), example.com links, no real
 * brand logos, no photos.
 */

const STAR = (c = "#f59e0b") =>
  `<svg width="20" height="20" viewBox="0 0 20 20"><path d="M10 1.8l2.5 5.3 5.7.7-4.2 3.9 1.1 5.7L10 14.6l-5.1 2.8 1.1-5.7L1.8 7.8l5.7-.7z" fill="${c}"/></svg>`;
const stars = (n) => `<span class="row" style="gap:2px">${[1, 2, 3, 4, 5].map((i) => STAR(i <= n ? "#f59e0b" : "#e2e8f0")).join("")}</span>`;

const avatar = (l, bg) =>
  `<span style="width:40px;height:40px;border-radius:50%;background:${bg};color:#fff;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none">${l}</span>`;

const review = (l, bg, name, n, when, text, reply) => `
  <div style="padding:16px 0;border-bottom:1px solid #eef1f6">
    <div class="row" style="gap:12px">${avatar(l, bg)}<div><b style="font-size:17px">${name}</b><div class="row" style="gap:8px;margin-top:2px">${stars(n)}<span class="muted sm">${when}</span></div></div></div>
    <div style="font-size:16px;margin-top:10px;line-height:1.5">${text}</div>
    ${reply ? `<div style="margin-top:10px;background:#f5f8ff;border-left:3px solid #1f55ff;border-radius:8px;padding:10px 14px;font-size:15px;line-height:1.5"><b>Response from the owner</b> <span class="muted">· 1 day ago</span><div style="margin-top:4px;color:#334155">${reply}</div></div>` : ""}
  </div>`;

const profile = `
  <div style="padding:26px 32px">
    <div class="row between">
      <div><div style="font-size:26px;font-weight:700;letter-spacing:-.4px">Brightside Plumbing</div>
      <div class="row" style="gap:10px;margin-top:6px"><b style="font-size:20px">4.8</b>${stars(5)}<span class="muted">· Plumber</span></div></div>
      <span class="btn">Get more reviews</span>
    </div>
    <div class="row" style="gap:22px;margin-top:20px;border-bottom:2px solid #eef1f6;font-size:16px;font-weight:600;color:#64748b">
      <span style="padding-bottom:10px">Overview</span><span style="padding-bottom:10px;color:#1f55ff;border-bottom:3px solid #1f55ff;margin-bottom:-2px">Reviews</span><span style="padding-bottom:10px">Photos</span>
    </div>
    ${review("M", "#7c3aed", "Maria L.", 5, "2 days ago", "Fixed our water heater the same afternoon and explained every step. Fair, clear quote.", "Thank you, Maria! Glad the new heater is running well. Call us any time.")}
    ${review("D", "#0891b2", "Dan K.", 3, "1 week ago", "Good work, but the tech arrived an hour after the window.", "Sorry about the wait, Dan. We now text when the tech is on the way.")}
  </div>`;

const sms = `
  <div class="lab" style="margin-bottom:10px">TEXT · RIGHT AFTER THE JOB</div>
  <div style="background:#1f55ff;color:#fff;border-radius:18px 18px 4px 18px;padding:14px 16px;font-size:16px;line-height:1.5">
    Hi Maria, thanks for choosing Brightside today! If you have a minute, would you share how it went? brightside.example.com/review
  </div>
  <div class="muted sm" style="text-align:right;margin-top:6px">Delivered</div>`;

const rules = `
  <div class="lab" style="margin-bottom:10px">REVIEW RULES</div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Ask every customer</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${TICK}<span>Reply to every review</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${X}<span>Discounts for reviews</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${X}<span>Only asking happy customers</span></div>
  <div class="row" style="gap:10px;padding:7px 0;font-size:16px">${X}<span>Staff or fake reviews</span></div>`;

export const SCENES_D_MARKETING = {
  "how-to-get-more-google-reviews": ["c", `
    ${browser("maps.example.com/brightside-plumbing", profile, "left:64px;top:84px;width:760px;height:620px")}
    ${float(sms, "right:40px;top:110px;width:350px")}
    ${float(rules, "right:70px;top:400px;width:320px")}`],
};
