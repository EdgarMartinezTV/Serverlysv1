import { TICK, RING, browser, float } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20), Domains. A fictional applied-for-strings
 * tracker (stringwatch.example) with generic placeholder endings, a fictional
 * round timeline and a small-business checklist for a fictional bakery
 * (harborloaf.com). No real applicants, no real brand logos, no photos.
 * Dates in the timeline match ICANN's published milestones.
 */

const rows = [
  [".bakery", "Generic", "In contention", "warn"],
  [".harbor", "Generic", "String evaluation", "info"],
  [".acmeco", "Brand", "Not for public sale", "bad"],
  [".pastry", "Generic", "String evaluation", "info"],
];

const tracker = `
  <div style="padding:30px 36px">
    <div class="row between" style="margin-bottom:6px"><div style="font-weight:700;font-size:24px;letter-spacing:-.3px">Applied-for endings</div><span class="pill info">1,606 proceeding</span></div>
    <div class="muted sm" style="margin-bottom:18px">2026 round · watching 4 strings</div>
    <table class="t"><tr><th>Ending</th><th>Type</th><th>Status</th></tr>
    ${rows
      .map(
        ([s, type, status, tone]) =>
          `<tr><td><b class="mono" style="font-size:18px">${s}</b></td><td class="muted">${type}</td><td><span class="pill ${tone}">${status}</span></td></tr>`,
      )
      .join("")}
    </table>
  </div>`;

const mile = (done, date, text) =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:15px">${done ? TICK : RING}<span style="width:92px;font-weight:600">${date}</span><span class="${done ? "" : "muted"}">${text}</span></div>`;

const timeline = `
  <div class="lab" style="margin-bottom:8px">ROUND TIMELINE</div>
  ${mile(true, "7 Oct 2026", "Reveal Day")}
  ${mile(true, "17 Nov 2026", "Strings confirmed")}
  ${mile(false, "16 Mar 2027", "Objections close")}
  ${mile(false, "2027", "Prioritization draw")}`;

const step = (done, text) =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${text}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">HARBORLOAF.COM</div>
  ${step(true, "Auto-renew on")}
  ${step(true, "Account email current")}
  ${step(false, "Recheck .bakery in 2027")}`;

export const SCENES_E_DOMAINS = {
  "new-gtld-2026-round": ["c", `
    ${browser("stringwatch.example/2026-round", tracker, "left:56px;top:96px;width:800px;height:520px")}
    ${float(timeline, "right:40px;top:110px;width:360px")}
    ${float(checklist, "left:470px;bottom:48px;width:320px")}`],
};
