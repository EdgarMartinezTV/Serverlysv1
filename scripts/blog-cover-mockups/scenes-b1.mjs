import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

/* Batch 1 (2026-12-13) covers: shared-hosting-vs-vps, how-to-choose-a-domain-name.
   Fictional product screens only; no real brand names or logos. */

const meter = (label, used, total, pct, color = "#1f55ff", note = "") => `
  <div style="margin-bottom:18px">
    <div class="row between" style="font-size:16px;margin-bottom:8px"><span style="font-weight:600">${label}</span><span class="muted">${used} / ${total}</span></div>
    <div style="height:12px;border-radius:6px;background:#eef1f6;overflow:hidden"><div style="width:${pct}%;height:100%;border-radius:6px;background:${color}"></div></div>
    ${note ? `<div class="sm" style="margin-top:6px;color:${color};font-weight:600">${note}</div>` : ""}
  </div>`;

const sharedPanel = `
  <div class="app">
    ${side(`<span style="width:30px;height:30px;border-radius:8px;background:#1f55ff;display:inline-flex;align-items:center;justify-content:center;font-size:15px">cP</span>Control panel`,
      ["Home", "Files", "Databases", "Domains", "Metrics"], "Metrics")}
    <div class="main gray">
      <div class="row between" style="margin-bottom:6px"><h1 class="h">Shared account</h1><span class="pill grey">48 sites on this server</span></div>
      <div class="muted md" style="margin-bottom:22px">Resource usage, last 24 hours</div>
      <div class="card">
        ${meter("CPU", "100%", "100% limit", 100, "#dc2626", "Limit reached at 7:40 pm")}
        ${meter("Memory", "1.0 GB", "1 GB limit", 98, "#f59e0b")}
        ${meter("Processes", "20", "20 limit", 100, "#dc2626")}
        ${meter("Disk", "6.2 GB", "Unlimited", 22)}
      </div>
    </div>
  </div>`;

const vpsPanel = `
  <div style="height:100%;background:#0b1020;color:#e2e8f0;padding:26px 28px" class="mono">
    <div style="font-size:15px;color:#94a3b8;margin-bottom:14px">root@vps-02:~#  htop</div>
    <div class="row" style="gap:14px;margin-bottom:18px">
      ${["vCPU 1", "vCPU 2"].map((c, i) => `<div style="flex:1;background:#151b33;border:1px solid #2b3460;border-radius:12px;padding:14px">
        <div style="font-size:14px;color:#94a3b8">${c}</div><div style="font-size:30px;font-weight:700;color:#fff">${i ? "31" : "42"}%</div>
        <div style="height:8px;border-radius:4px;background:#2b3460;margin-top:8px"><div style="width:${i ? 31 : 42}%;height:100%;border-radius:4px;background:#5f8bff"></div></div></div>`).join("")}
    </div>
    <div style="background:#151b33;border:1px solid #2b3460;border-radius:12px;padding:14px;margin-bottom:18px">
      <div class="row between" style="font-size:14px;color:#94a3b8"><span>Memory (reserved)</span><span>3.1 / 8 GB</span></div>
      <div style="height:8px;border-radius:4px;background:#2b3460;margin-top:10px"><div style="width:39%;height:100%;border-radius:4px;background:#22c55e"></div></div>
    </div>
    <div style="font-size:15px;line-height:1.8;color:#cbd5e1">
      <div><span style="color:#22c55e">active</span>  nginx</div>
      <div><span style="color:#22c55e">active</span>  php-fpm</div>
      <div><span style="color:#22c55e">active</span>  redis</div>
      <div><span style="color:#22c55e">active</span>  queue-worker</div>
    </div>
  </div>`;

const searchRow = (name, ext, ok, price) => `
  <div class="row between" style="padding:16px 4px;border-bottom:1px solid #eef1f6">
    <div class="row" style="gap:14px;font-size:21px">${ok ? TICK : X}<span><b>${name}</b><span style="color:${ok ? "#1f55ff" : "#64748b"}">${ext}</span></span></div>
    <div class="row" style="gap:14px">${ok ? `<span class="muted md">${price}/yr</span><span class="btn" style="height:40px;font-size:16px">Add</span>` : `<span class="pill bad">Taken</span>`}</div>
  </div>`;

export const SCENES_B1 = {
  "shared-hosting-vs-vps": ["c", `
    ${browser("panel.examplehost.com/metrics", sharedPanel, "left:48px;top:90px;width:700px;height:560px")}
    ${appwin("vps-02 · 2 vCPU · 8 GB", vpsPanel, "left:620px;top:250px;width:540px;height:520px")}
    ${float(`<div class="row" style="gap:10px"><span class="pill warn" style="font-size:16px">Shared</span><span style="font-weight:700;font-size:20px">vs</span><span class="pill info" style="font-size:16px">VPS</span></div>`, "left:96px;top:690px;padding:14px 18px")}`],

  "how-to-choose-a-domain-name": ["a", `
    ${browser("registrar.example/search?q=hearthbakery", `
      <div style="padding:30px 36px">
        <div class="row" style="gap:12px;margin-bottom:22px">
          <div class="sel" style="flex:1;height:54px;font-size:20px"><span>hearthbakery</span></div>
          <span class="btn" style="height:54px">Search</span>
        </div>
        ${searchRow("hearthbakery", ".com", true, "$17.95")}
        ${searchRow("hearthbakery", ".net", true, "$18.95")}
        ${searchRow("hearth", ".com", false)}
        ${searchRow("hearthbakery", ".store", true, "$75.95")}
        <div class="muted sm" style="margin-top:16px">Prices shown are illustrative.</div>
      </div>`, "left:56px;top:96px;width:780px;height:600px")}
    ${float(`<div style="font-weight:700;font-size:20px;margin-bottom:8px">Name checklist</div>
      ${[["Short and easy to say", 1], ["No hyphens or numbers", 1], ["Trademark search clear", 1], ["@hearthbakery handles free", 1], ["Auto-renew on", 0]]
        .map(([t, s]) => `<div class="row" style="padding:11px 0;border-bottom:1px solid #eef1f6;font-size:17px">${s ? TICK : RING}<span style="${s ? "" : "color:#64748b"}">${t}</span></div>`).join("")}`,
      "right:48px;top:230px;width:350px")}
    ${float(`<div class="row" style="gap:12px">${TICK}<div><div style="font-weight:700;font-size:18px">hearthbakery.com</div><div class="muted sm">Registered to you · privacy on</div></div></div>`, "left:380px;bottom:40px;padding:16px 20px")}`],
};
