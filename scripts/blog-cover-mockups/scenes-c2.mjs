import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

/**
 * Batch C2 covers (2026-12-14). Fictional products and names only, no real
 * brand logos. Photos from public/industries via PHOTO().
 */

const metric = (name, value, target, pct) => `
  <div class="card" style="padding:18px 20px">
    <div class="row between"><span class="lab">${name}</span><span class="pill ok">Good</span></div>
    <div class="kpi" style="margin:6px 0 10px">${value}</div>
    <div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#16a34a 0 45%,#f59e0b 45% 75%,#dc2626 75%);position:relative">
      <span style="position:absolute;left:${pct}%;top:-5px;width:4px;height:20px;border-radius:2px;background:#0f172a"></span>
    </div>
    <div class="sm muted" style="margin-top:8px">Target ${target}</div>
  </div>`;

const speedApp = `
  <div class="app">
    ${side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>Pacely`, ["Overview", "Pages", "Field data", "Lab tests", "Alerts"], "Field data")}
    <div class="main gray">
      <div class="row between" style="margin-bottom:4px"><h1 class="h" style="font-size:26px">harborbakery.com · Mobile</h1><span class="pill ok">${TICK} Passes</span></div>
      <div class="sm muted" style="margin-bottom:18px">Real visitors · last 28 days · 75th percentile</div>
      <div class="grid3">
        ${metric("LCP", "2.1 s", "≤ 2.5 s", 34)}
        ${metric("INP", "140 ms", "≤ 200 ms", 31)}
        ${metric("CLS", "0.04", "≤ 0.1", 18)}
      </div>
      <div class="card" style="margin-top:16px;padding:18px 20px">
        <div class="row between" style="margin-bottom:10px"><span class="lab">LCP over time</span><span class="sm muted">Images resized · cache on</span></div>
        ${chart([78, 74, 76, 70, 58, 46, 42, 40, 38, 36], 520, 120, { mark: { i: 4, text: "Cache enabled", w: 140 } })}
      </div>
    </div>
  </div>`;

const waterfall = `
  <div class="lab" style="margin-bottom:12px">FIRST REQUEST · /</div>
  ${[
    ["DNS", 4, 8, "#94a3b8"],
    ["Connect + TLS", 12, 16, "#94a3b8"],
    ["Waiting (TTFB)", 28, 30, "#1f55ff"],
    ["Download", 58, 10, "#16a34a"],
  ]
    .map(
      ([l, x, w, c]) =>
        `<div class="row" style="gap:10px;margin:8px 0"><span class="sm" style="width:120px">${l}</span><div style="flex:1;height:14px;position:relative"><span style="position:absolute;left:${x}%;width:${w}%;height:14px;border-radius:4px;background:${c}"></span></div></div>`,
    )
    .join("")}
  <div class="row between" style="margin-top:12px"><span class="sm muted">TTFB</span><b class="mono">0.42 s</b></div>`;

const assistant = `
  <div class="app">
    ${side(`<span style="width:30px;height:30px;border-radius:50%;background:#8b5cf6"></span>Quill`, ["New chat", "Saved prompts", "Customer replies", "Social posts", "Policies"], "Customer replies", true)}
    <div class="main" style="display:flex;flex-direction:column;gap:14px;padding-bottom:22px">
      <div class="bubble me mono" style="max-width:88%;font-size:15px;line-height:1.45">You are the owner of Harbor Bakery. Reply to the complaint below. Acknowledge it in one sentence, offer a replacement cake, under 120 words, no corporate phrases.<br><br>Complaint: [CUSTOMER] says the order was late…</div>
      <div class="bubble bot" style="max-width:88%">
        <div style="margin-bottom:8px">Hi [CUSTOMER], I'm sorry your order arrived late for your celebration. That's not the experience we want for you.</div>
        <div style="margin-bottom:8px">I'd like to make it right with a replacement cake, on us, any day this week.</div>
        <div class="line" style="width:90%;margin:6px 0"></div><div class="line" style="width:65%"></div>
      </div>
      <div class="row" style="gap:8px;margin-top:auto"><span class="pill grey">Shorter</span><span class="pill grey">Warmer</span><span class="pill grey">Match my tone</span></div>
    </div>
  </div>`;

const library = `
  <div class="lab" style="margin-bottom:10px">PROMPT LIBRARY</div>
  ${["Reply to an unhappy customer", "Answer a quote request", "Month of post ideas", "Reply to a 5-star review", "Draft FAQ answers"]
    .map((t, i) => `<div class="row" style="gap:10px;padding:8px 0;font-size:16px"><span class="pill info" style="padding:3px 9px">${i + 1}</span><span>${t}</span></div>`)
    .join("")}`;

const checks = `
  <div class="lab" style="margin-bottom:10px">BEFORE YOU SEND</div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Facts match what I gave it</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>No personal data pasted</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${X}<span>Remove "guaranteed"</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span>Read it aloud</span></div>`;

export const SCENES_C2 = {
  "good-website-load-time": ["a", `
    ${appwin("Pacely · Page speed", speedApp, "left:48px;top:84px;width:880px;height:760px")}
    ${float(waterfall, "right:36px;top:420px;width:340px")}
    ${float(`<div class="row" style="gap:14px"><div class="photo" style="width:56px;height:56px;border-radius:12px;background-image:url('${PHOTO("service-business/hero.webp")}')"></div><div><div style="font-weight:700;font-size:17px">Hero image: 1.9 MB → 140 KB</div><div class="muted sm">LCP element · now WebP, sized to fit</div></div></div>`, "left:28px;bottom:44px;padding:16px 20px")}`],

  "chatgpt-prompts-for-small-business": ["c", `
    ${appwin("Quill · AI assistant", assistant, "left:64px;top:56px;width:920px;height:560px")}
    ${float(library, "left:36px;bottom:30px;width:380px")}
    ${float(checks, "right:36px;bottom:40px;width:330px")}`],
};

// Convenience for a quick local preview: node scenes-c2.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-c2.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_C2[process.argv[2]];
  process.stdout.write(page(tone, html));
}
