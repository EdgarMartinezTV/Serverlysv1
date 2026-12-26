import { TICK, browser, float, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26), Performance: fix-cumulative-layout-shift.
 * A fictional bakery page where a late promo banner pushes the content down:
 * the "Order now" button's old position is outlined and an arrow shows the
 * jump. Beside it, a list of shift culprits and a before/after CLS card.
 * Fictional business and figures, no real logos, no photos.
 */

const line = (w, h = 12) => `<div class="line" style="width:${w};height:${h}px"></div>`;

const shop = `
  <div style="position:relative;height:100%;background:#fff">
    <div class="row between" style="height:60px;padding:0 28px;border-bottom:1px solid #eef1f6">
      <span style="font-weight:700;font-size:20px">Juniper Oven</span>
      <span class="row muted sm" style="gap:22px"><span>Menu</span><span>Cakes</span><span>Visit</span></span>
    </div>
    <div class="row between" style="height:84px;padding:0 28px;background:#fef3c7;border:2px dashed #f59e0b">
      <span style="font-size:18px;font-weight:600;color:#92400e">Order early for the weekend</span>
      <span class="pill bad">Loaded late</span>
    </div>
    <div style="padding:26px 28px">
      <div style="font-size:32px;font-weight:700;letter-spacing:-.6px">Fresh bread, every morning</div>
      <div style="display:grid;gap:11px;margin-top:18px">${line("82%")}${line("66%")}</div>
    </div>
    <div style="position:absolute;left:28px;top:282px;width:190px;height:54px;border-radius:12px;border:2px dashed #94a3b8;display:flex;align-items:center;justify-content:center;font-size:15px;color:#64748b;font-weight:600">Was here</div>
    <div style="position:absolute;left:28px;top:366px;width:190px;height:54px;border-radius:12px;background:#1f55ff;color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:600">Order now</div>
    <svg style="position:absolute;left:236px;top:300px" width="40" height="104" viewBox="0 0 40 104" fill="none"><path d="M16 4v90M4 82l12 13 12-13" stroke="#dc2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div style="position:absolute;left:282px;top:336px"><span class="pill bad">Shifted 84 px</span></div>
    <div style="position:absolute;left:28px;right:28px;top:452px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px">
      ${["#c7d7ff,#7aa0ff", "#dbe6ff,#94b4ff", "#c2d5ff,#5f8bff"].map((g) => `<div style="height:110px;border-radius:12px;background:linear-gradient(135deg,${g})"></div>`).join("")}
    </div>
  </div>`;

const cause = (name, fix) => `
  <div class="row between" style="padding:10px 0;border-bottom:1px solid #eef1f6;font-size:16px"><b style="font-weight:600">${name}</b><span class="mono" style="font-size:13px;color:#1f55ff">${fix}</span></div>`;

const culprits = `
  <div class="lab" style="margin-bottom:6px">WHAT PUSHED IT, AND THE FIX</div>
  ${cause("Late banner", "position: fixed")}
  ${cause("Unsized image", "width + height")}
  ${cause("Ad or embed", "min-height")}
  ${cause("Web font", "size-adjust")}
  ${cause("Animation", "transform")}`;

const score = `
  <div class="lab" style="margin-bottom:12px">CUMULATIVE LAYOUT SHIFT</div>
  <div class="row between" style="align-items:flex-end">
    <div><div class="muted sm">Before</div><div class="kpi" style="color:#b91c1c">0.28</div></div>
    <div style="font-size:26px;color:#94a3b8;padding-bottom:6px">→</div>
    <div><div class="muted sm">After</div><div class="kpi" style="color:#15803d">0.02</div></div>
  </div>
  <div class="row" style="gap:10px;margin-top:14px;font-size:16px">${TICK}<span>Good is 0.1 or less</span></div>`;

export const SCENES_G_PERFORMANCE = {
  "fix-cumulative-layout-shift": ["a", `
    ${browser("juniperoven.example", shop, "left:50px;top:88px;width:720px;height:624px")}
    ${float(culprits, "right:44px;top:122px;width:360px")}
    ${float(score, "right:64px;top:476px;width:320px")}`],
};

// Quick local preview: node scenes-g-performance.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-performance.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_PERFORMANCE[process.argv[2]];
  process.stdout.write(page(tone, html));
}
