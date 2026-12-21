import { TICK, browser, float } from "./lib.mjs";

/**
 * Batch E cover (2026-12-20, Marketing). A generic AI-assistant chat (no real
 * product branding) with a labeled "Sponsored" ad under the answer for a
 * fictional local business, plus an ads-manager campaign card with context
 * hints and a ZIP target. Fictional domains (.example), fictional figures,
 * no real logos, no photos.
 */

const chat = `
  <div style="display:flex;height:100%;background:#fff">
    <div style="width:190px;flex:none;background:#f7f8fb;border-right:1px solid #e6e9f0;padding:22px 14px;font-size:15px;color:#475569">
      <div class="row" style="gap:10px;font-weight:700;color:#0f172a;font-size:17px;margin:0 6px 20px"><span style="width:26px;height:26px;border-radius:50%;background:#0f172a;display:inline-flex"></span>Assistant</div>
      <div style="padding:9px 10px;border-radius:9px;background:#e8eeff;color:#1f55ff;font-weight:600">AC blowing warm air</div>
      <div style="padding:9px 10px">Birthday cake ideas</div>
      <div style="padding:9px 10px">Weekend trip plan</div>
    </div>
    <div style="flex:1;padding:26px 30px;display:flex;flex-direction:column;gap:16px">
      <div class="bubble me" style="max-width:70%">My AC is blowing warm air. Who can fix it today in Tampa?</div>
      <div style="font-size:17px;line-height:1.5;color:#0f172a;max-width:92%">
        A few things to check first: the thermostat is set to <b>Cool</b>, the filter isn't clogged, and the outdoor unit's breaker hasn't tripped.
        <div class="line" style="width:88%;margin-top:14px"></div>
        <div class="line" style="width:72%;margin-top:9px"></div>
        <div class="line" style="width:80%;margin-top:9px"></div>
      </div>
      <div style="border:1px solid #e6e9f0;border-radius:14px;padding:14px 16px;display:flex;gap:14px;align-items:center;max-width:520px">
        <div style="width:78px;height:78px;border-radius:10px;flex:none;background:linear-gradient(135deg,#bfe0ff,#5f8bff)"></div>
        <div style="flex:1">
          <div class="row" style="gap:8px;font-size:13px;color:#64748b;margin-bottom:4px"><span style="width:16px;height:16px;border-radius:4px;background:#0ea5e9;display:inline-flex"></span>Bay Breeze Cooling · <span class="pill grey" style="padding:2px 8px;font-size:12px">Sponsored</span></div>
          <div style="font-size:17px;font-weight:700">Same-day AC repair in Tampa</div>
          <div class="muted" style="font-size:14px;margin-top:2px">Licensed techs, upfront quotes. Book online in 2 minutes.</div>
        </div>
      </div>
    </div>
  </div>`;

const campaign = `
  <div class="row between" style="margin-bottom:12px"><div style="font-size:18px;font-weight:700">Campaign · AC repair</div><span class="pill ok">Serving</span></div>
  <div class="lab" style="margin-bottom:6px">OBJECTIVE</div>
  <div class="sel" style="margin-bottom:12px">Clicks</div>
  <div class="lab" style="margin-bottom:6px">CONTEXT HINTS</div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">
    <span class="pill info">ac not cooling</span><span class="pill info">ac repair near me</span><span class="pill info">warm air from vents</span>
  </div>
  <div class="lab" style="margin-bottom:6px">LOCATIONS</div>
  <div class="row" style="gap:6px;margin-bottom:12px"><span class="pill grey">United States</span><span class="pill grey">ZIP 33602 +4</span></div>
  <div class="row" style="gap:10px;font-size:15px">${TICK}<span>UTM tags + conversion tracking on</span></div>`;

const stats = `
  <div class="lab" style="margin-bottom:8px">LAST 7 DAYS</div>
  <div class="row" style="gap:26px">
    <div><div class="kpi" style="font-size:28px">4,210</div><div class="lab">Views</div></div>
    <div><div class="kpi" style="font-size:28px">138</div><div class="lab">Clicks</div></div>
    <div><div class="kpi" style="font-size:28px">11</div><div class="lab">Leads</div></div>
  </div>`;

export const SCENES_E_MARKETING = {
  "chatgpt-ads-for-small-business": ["a", `
    ${browser("assistant.example/chat", chat, "left:48px;top:96px;width:800px;height:600px")}
    ${float(campaign, "right:40px;top:70px;width:360px")}
    ${float(stats, "right:70px;top:520px;width:330px")}
  `],
};
