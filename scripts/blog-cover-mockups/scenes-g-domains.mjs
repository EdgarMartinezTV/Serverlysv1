import { TICK, RING, appwin, float, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26), Domains: how-to-sell-a-domain-name.
 * A fictional domain sale tracker for maplelanebakes.example: agreed price,
 * escrow progress and a locked authorization code, plus a seller checklist
 * and a scam warning. Fictional domain and figures, no real logos, no photos.
 */

const step = (state, title, note) => `
  <div class="row" style="gap:14px;padding:13px 0;border-bottom:1px solid #eef1f6">
    ${state === "done" ? TICK : state === "now" ? `<span class="ring" style="border-color:#1f55ff;border-width:7px"></span>` : RING}
    <div style="flex:1"><div style="font-size:18px;font-weight:600;color:${state === "next" ? "#64748b" : "#0f172a"}">${title}</div>
    <div class="muted" style="font-size:15px;margin-top:2px">${note}</div></div>
    ${state === "now" ? `<span class="pill info">In progress</span>` : ""}
  </div>`;

const sale = `
  <div class="main" style="padding:28px 34px">
    <div class="row between">
      <div><div class="lab">DOMAIN FOR SALE</div><div style="font-size:32px;font-weight:700;letter-spacing:-.6px;margin-top:4px">maplelanebakes.example</div></div>
      <span class="pill ok">Offer accepted</span>
    </div>
    <div class="grid3" style="margin:22px 0 14px">
      <div class="card" style="padding:14px 18px"><div class="lab">Asking price</div><div style="font-size:26px;font-weight:700;margin-top:4px">$900</div></div>
      <div class="card" style="padding:14px 18px"><div class="lab">Agreed price</div><div style="font-size:26px;font-weight:700;margin-top:4px;color:#1f55ff">$750</div></div>
      <div class="card" style="padding:14px 18px"><div class="lab">Payment</div><div style="font-size:26px;font-weight:700;margin-top:4px">Escrow</div></div>
    </div>
    ${step("done", "Terms agreed in writing", "Price, fees and transfer method")}
    ${step("done", "Buyer's payment held in escrow", "Checked in your own escrow account")}
    ${step("now", "Transfer the domain", "Unlock, then send the authorization code")}
    ${step("next", "Buyer confirms, you get paid", "Escrow releases the money")}
  </div>`;

const ready = (t) => `<div class="row" style="gap:12px;padding:7px 0;font-size:16px">${TICK}<span>${t}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">BEFORE YOU SELL</div>
  ${ready("You are the registrant")}
  ${ready("No 60-day lock")}
  ${ready("No trademark conflict")}
  ${ready("Email moved off the domain")}`;

const scam = `
  <div class="row between" style="margin-bottom:12px"><span class="lab">NEW MESSAGE</span><span class="pill bad">Likely scam</span></div>
  <div class="bubble bot" style="max-width:100%;font-size:16px">"I'll pay $9,000. First, buy an appraisal from this site."</div>
  <div class="muted" style="font-size:15px;margin-top:12px">Never pay to receive an offer.</div>`;

export const SCENES_G_DOMAINS = {
  "how-to-sell-a-domain-name": ["e", `
    ${appwin("Domain sale", sale, "left:50px;top:112px;width:750px;height:576px")}
    ${float(checklist, "right:44px;top:132px;width:326px")}
    ${float(scam, "right:44px;top:432px;width:346px")}`],
};

// Quick local preview: node scenes-g-domains.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-domains.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_DOMAINS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
