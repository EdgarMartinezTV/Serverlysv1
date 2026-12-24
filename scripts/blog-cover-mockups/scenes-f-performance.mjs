import { TICK, X, browser, float, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24, Performance). A PageSpeed-style "LCP breakdown"
 * for a fictional HVAC company's homepage: the LCP element (hero image), a
 * stacked bar of the four subparts with resource load delay as the culprit,
 * plus a floating HTML snippet of the fixed hero <img> and a before/after
 * LCP card. Fictional domain and figures, no real logos, no photos.
 */

const seg = (w, color, label) =>
  `<div style="width:${w}%;background:${color};height:100%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden">${label}</div>`;

const rowP = (dot, name, val, hi = false) => `
  <div class="row between" style="padding:9px 0;border-bottom:1px solid #eef1f6;font-size:16px${hi ? ";font-weight:700" : ""}">
    <span class="row" style="gap:10px"><span style="width:12px;height:12px;border-radius:3px;background:${dot}"></span>${name}</span>
    <span class="mono"${hi ? ' style="color:#b91c1c"' : ""}>${val}</span>
  </div>`;

const report = `
  <div class="main gray" style="padding:24px 28px">
    <div class="row between" style="margin-bottom:14px">
      <div class="row" style="gap:10px"><span class="pill info">Mobile</span><span class="pill grey">Desktop</span></div>
      <span class="pill bad">LCP 4.2 s · Poor</span>
    </div>
    <div class="card" style="padding:16px 20px;margin-bottom:14px">
      <div class="lab" style="margin-bottom:10px">LCP ELEMENT</div>
      <div class="row" style="gap:16px">
        <div style="width:150px;height:84px;border-radius:10px;background:linear-gradient(135deg,#c7d7ff,#7aa0ff);position:relative;flex:none">
          <div style="position:absolute;left:16px;bottom:14px;width:60px;height:8px;border-radius:4px;background:rgba(255,255,255,.85)"></div>
          <div style="position:absolute;left:16px;bottom:28px;width:90px;height:10px;border-radius:5px;background:#fff"></div>
        </div>
        <div class="mono" style="font-size:14px;line-height:1.6;color:#334155">&lt;img class="hero"<br>&nbsp;src="hero.webp"<br>&nbsp;<span style="background:#fee2e2;color:#b91c1c;border-radius:4px;padding:0 4px">loading="lazy"</span>&gt;</div>
      </div>
    </div>
    <div class="card" style="padding:16px 20px">
      <div class="row between" style="margin-bottom:12px"><span class="lab">LCP BREAKDOWN</span><span class="muted sm">4 subparts</span></div>
      <div style="display:flex;height:34px;border-radius:8px;overflow:hidden;margin-bottom:12px">
        ${seg(14, "#1f55ff", "TTFB")}${seg(50, "#dc2626", "Load delay")}${seg(12, "#5f8bff", "Load")}${seg(24, "#f59e0b", "Render")}
      </div>
      ${rowP("#1f55ff", "Time to first byte", "0.6 s")}
      ${rowP("#dc2626", "Resource load delay", "2.1 s", true)}
      ${rowP("#5f8bff", "Resource load duration", "0.5 s")}
      ${rowP("#f59e0b", "Element render delay", "1.0 s")}
    </div>
  </div>`;

const snippet = `
  <div class="lab" style="margin-bottom:10px">FIXED HERO</div>
  <div class="mono" style="font-size:14px;line-height:1.7;background:#0f172a;color:#cbd5e1;border-radius:10px;padding:14px 16px">
    &lt;img src="hero-960.webp"<br>
    &nbsp;&nbsp;width="1200" height="675"<br>
    &nbsp;&nbsp;<span style="color:#86efac">fetchpriority="high"</span>&gt;
  </div>
  <div class="row" style="gap:10px;margin-top:12px;font-size:15px">${X}<span class="muted" style="text-decoration:line-through">loading="lazy"</span></div>
  <div class="row" style="gap:10px;margin-top:8px;font-size:15px">${TICK}<span>In the HTML, found early</span></div>`;

const result = `
  <div class="lab" style="margin-bottom:12px">AFTER THE FIX</div>
  <div class="row between" style="align-items:flex-end">
    <div><div class="muted sm">Before</div><div class="kpi" style="color:#b91c1c">4.2 s</div></div>
    <div style="font-size:26px;color:#94a3b8;padding-bottom:6px">→</div>
    <div><div class="muted sm">After</div><div class="kpi" style="color:#15803d">2.1 s</div></div>
  </div>
  <div style="margin-top:12px"><span class="pill ok">Good · under 2.5 s</span></div>`;

export const SCENES_F_PERFORMANCE = {
  "improve-largest-contentful-paint": ["c", `
    ${browser("pagespeed.example/report?url=northwindcooling.example", report, "left:44px;top:110px;width:770px;height:580px")}
    ${float(snippet, "right:34px;top:84px;width:350px")}
    ${float(result, "right:58px;top:452px;width:300px")}`],
};

// Quick local preview: node scenes-f-performance.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-performance.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_PERFORMANCE[process.argv[2]];
  process.stdout.write(page(tone, html));
}
