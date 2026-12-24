import { TICK, RING, appwin, float, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, Business). A fictional "Website design brief"
 * document for a fictional business (Bramble & Birch Plant Studio,
 * brambleandbirch.example) in a doc-editor window, with a sitemap card and a
 * brief-progress checklist. No real brand logos, no photos, no prices.
 */

const field = (label, value) => `
  <div style="margin-bottom:14px">
    <div class="lab" style="margin-bottom:5px;font-weight:600;color:#1f55ff;letter-spacing:.04em;font-size:13px">${label}</div>
    <div style="font-size:16px;line-height:1.45;color:#0f172a">${value}</div>
  </div>`;

const doc = `
  <div class="main gray" style="padding:26px 30px;height:100%">
    <div class="card" style="padding:26px 32px;height:100%;border-radius:12px">
      <div class="row between" style="margin-bottom:4px">
        <h1 class="h" style="font-size:27px;margin:0">Website design brief</h1>
        <span class="pill info">Draft 2</span>
      </div>
      <div class="muted sm" style="margin-bottom:20px">Bramble &amp; Birch Plant Studio · brambleandbirch.example</div>
      ${field("1 · GOALS (RANKED)", "1) Book a workshop seat online &nbsp;2) Find hours + directions &nbsp;3) Join the newsletter")}
      ${field("2 · AUDIENCE", "Local first-time plant owners, mostly on phones; gift buyers")}
      ${field("4 · CONTENT", "Owner writes About + workshops · designer edits for the web")}
      ${field("5 · FEATURES", `<span class="pill ok" style="margin-right:6px">Booking</span><span class="pill ok" style="margin-right:6px">Gift vouchers</span><span class="pill ok" style="margin-right:6px">Newsletter</span><span class="pill grey">Store: later</span>`)}
      ${field("8 · ACCESS", "Domain in the owner’s account · keep business email working at launch")}
      ${field("10 · TIMELINE", "Live by March 1, before spring workshop season")}
      ${field("11 · DECISION-MAKER", "One name: the owner")}
    </div>
  </div>`;

const node = (t, depth, tag = "") =>
  `<div class="row" style="gap:8px;padding:5px 0;padding-left:${depth * 22}px;font-size:16px">${
    depth ? `<span style="width:12px;height:2px;background:#c2d5ff"></span>` : ""
  }<span style="padding:5px 10px;border-radius:8px;background:${depth ? "#f1f5f9" : "#1f55ff"};color:${depth ? "#0f172a" : "#fff"};font-weight:600">${t}</span>${tag}</div>`;

const sitemap = `
  <div class="lab" style="margin-bottom:8px">3 · SITEMAP</div>
  ${node("Home", 0)}
  ${node("Workshops", 1, `<span class="pill info" style="font-size:12px;padding:3px 9px">Book</span>`)}
  ${node("Visit us", 1)}
  ${node("Plant care guides", 1)}
  ${node("About", 1)}
  ${node("Contact", 1)}`;

const step = (done, text) =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${text}</span></div>`;

const progress = `
  <div class="lab" style="margin-bottom:8px">BRIEF CHECKLIST</div>
  ${step(true, "Goals + audience")}
  ${step(true, "Pages + content owner")}
  ${step(true, "Features + examples")}
  ${step(true, "Domain + email access")}
  ${step(false, "Budget range")}`;

export const SCENES_F_BUSINESS = {
  "website-design-brief": ["b", `
    ${appwin("Website brief – Bramble & Birch", doc, "left:56px;top:76px;width:800px;height:650px")}
    ${float(sitemap, "right:40px;top:96px;width:330px")}
    ${float(progress, "right:62px;top:432px;width:310px")}`],
};

// Quick local preview: node scenes-f-business.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-business.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_BUSINESS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
