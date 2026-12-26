import { TICK, X, RING, browser, float, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26, Business): llc-vs-sole-proprietorship.
 * A fictional "business structure compare" tool (structurepicker.example)
 * with two side-by-side cards, a formation checklist for a fictional company
 * (Bright Fern Cleaning) and a tax note. No real logos, no photos.
 */

const item = (icon, text) =>
  `<div class="row" style="gap:12px;padding:11px 0;border-bottom:1px solid #eef1f6;font-size:17px">${icon}<span>${text}</span></div>`;

const col = (title, sub, pill, items, on) => `
  <div class="card" style="padding:22px 24px;${on ? "border:2px solid #1f55ff;background:#f8faff" : ""}">
    <div class="row between"><div style="font-size:22px;font-weight:700;letter-spacing:-.3px">${title}</div>${pill}</div>
    <div class="muted sm" style="margin:4px 0 12px">${sub}</div>
    ${items.join("")}
  </div>`;

const compare = `
  <div style="padding:28px 32px;background:#f6f7fb;height:100%">
    <h1 class="h" style="font-size:28px">Compare structures</h1>
    <div class="muted sm" style="margin-bottom:20px">One owner, service business</div>
    <div class="grid2" style="gap:18px">
      ${col("Sole proprietor", "You are the business", `<span class="pill grey">Simple</span>`, [
        item(TICK, "Starts automatically"),
        item(TICK, "Little or no state fee"),
        item(TICK, "Taxed on Schedule C"),
        item(X, "Personal assets at risk"),
        item(X, "One owner only"),
      ])}
      ${col("LLC", "A separate legal entity", `<span class="pill info">Protected</span>`, [
        item(TICK, "Limits personal liability"),
        item(TICK, "One or more owners"),
        item(TICK, "Schedule C by default"),
        item(X, "State filing fee"),
        item(X, "Yearly cost in many states"),
      ], true)}
    </div>
  </div>`;

const step = (done, t) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${t}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:4px">SWITCHING TO AN LLC</div>
  <div style="font-size:19px;font-weight:700;margin-bottom:8px">Bright Fern Cleaning</div>
  ${step(true, "Name and domain free")}
  ${step(true, "Filed with the state")}
  ${step(true, "Operating agreement")}
  ${step(false, "Business bank account")}
  ${step(false, "Update contracts")}`;

const tax = `
  <div class="lab">SELF-EMPLOYMENT TAX</div>
  <div class="kpi" style="margin:6px 0 2px">15.3%</div>
  <div class="muted sm">Same for both by default</div>`;

export const SCENES_G_BUSINESS = {
  "llc-vs-sole-proprietorship": ["c", `
    ${browser("structurepicker.example/compare", compare, "left:44px;top:130px;width:800px;height:530px")}
    ${float(checklist, "right:36px;top:165px;width:300px")}
    ${float(tax, "right:36px;top:495px;width:300px")}`],
};

// Quick local preview: node scenes-g-business.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-business.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_BUSINESS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
