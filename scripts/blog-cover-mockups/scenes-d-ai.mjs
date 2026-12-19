import { TICK, RING, browser, float, page } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19), AI: add-a-chatbot-to-your-website.
 * A fictional groomer's website with the chat widget open (AI disclosure in
 * the greeting, a handoff to the team), the embed snippet pasted before
 * </body>, and the setup checklist. Fictional names/domains only, no real
 * brand logos, no photos.
 */

const site = `
  <div style="height:100%;background:#fff;position:relative">
    <div class="row between" style="padding:18px 34px;border-bottom:1px solid #eef1f6">
      <div class="row" style="gap:10px;font-weight:700;font-size:20px"><span style="width:30px;height:30px;border-radius:9px;background:#1f55ff;display:inline-block"></span>Maple Grooming</div>
      <div class="row muted sm" style="gap:22px"><span>Services</span><span>Prices</span><span>Area</span><span class="btn" style="height:38px;font-size:15px;padding:0 16px">Book now</span></div>
    </div>
    <div style="padding:46px 34px 0;max-width:430px">
      <div class="pill info" style="margin-bottom:16px">Mobile grooming van</div>
      <div style="font-size:38px;font-weight:700;letter-spacing:-1px;line-height:1.1">A calm groom, right outside your door.</div>
      <div class="line" style="width:92%;margin-top:22px"></div>
      <div class="line" style="width:78%;margin-top:12px"></div>
      <div class="line" style="width:64%;margin-top:12px"></div>
      <div class="row" style="gap:12px;margin-top:28px"><span class="btn">See prices</span><span class="btn ghost">Service area</span></div>
    </div>
    <div style="position:absolute;right:26px;bottom:24px;width:350px;border-radius:18px;background:#fff;box-shadow:0 24px 50px -12px rgba(2,8,40,.35),0 0 0 1px rgba(15,23,42,.08);overflow:hidden">
      <div class="row" style="gap:10px;padding:14px 18px;background:#1f55ff;color:#fff">
        <span style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.25);display:inline-block"></span>
        <div><div style="font-weight:700;font-size:16px">Maple assistant</div><div style="font-size:13px;opacity:.85">AI assistant · team on hand</div></div>
      </div>
      <div style="padding:16px;display:flex;flex-direction:column;gap:10px;background:#fbfcfe">
        <div class="bubble bot" style="font-size:15px">Hi, I'm the Maple assistant, an AI. Ask me anything, or I can connect you with the team.</div>
        <div class="bubble me" style="font-size:15px">Do you come to Oak Park?</div>
        <div class="bubble bot" style="font-size:15px">Yes, Oak Park is in our service area. Want a booking link?</div>
        <div class="bubble me" style="font-size:15px">Can I get a refund for last week?</div>
        <div class="row" style="gap:8px;font-size:13px;color:#b45309;font-weight:600"><span class="pill warn" style="font-size:12px">Handed to team</span>Refunds always go to a person</div>
      </div>
    </div>
  </div>`;

const snippet = `
  <div class="lab" style="margin-bottom:10px">FOOTER · END OF BODY</div>
  <div class="mono" style="background:#0b1220;color:#cbd5e1;border-radius:12px;padding:16px 18px;font-size:14px;line-height:1.7">
    <div style="color:#64748b">&lt;!-- chat widget --&gt;</div>
    <div style="background:rgba(95,139,255,.2);margin:0 -18px;padding:0 18px"><span style="color:#93c5fd">&lt;script</span> <span style="color:#fcd34d">src</span>=<span style="color:#86efac">"chat.example.com/w.js"</span></div>
    <div style="background:rgba(95,139,255,.2);margin:0 -18px;padding:0 18px">&nbsp;&nbsp;<span style="color:#fcd34d">data-site-id</span>=<span style="color:#86efac">"maple-01"</span> <span style="color:#fcd34d">async</span><span style="color:#93c5fd">&gt;&lt;/script&gt;</span></div>
    <div><span style="color:#93c5fd">&lt;/body&gt;</span></div>
  </div>`;

const item = (done, text) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${done ? TICK : RING}<span${done ? "" : ' class="muted"'}>${text}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">CHATBOT SETUP</div>
  ${item(true, "Scope: what it answers")}
  ${item(true, "FAQs + policies loaded")}
  ${item(true, "Handoff to the team")}
  ${item(true, "Snippet before &lt;/body&gt;")}
  ${item(false, "Test 20 real questions")}
  ${item(false, "Weekly review")}`;

export const SCENES_D_AI = {
  "add-a-chatbot-to-your-website": ["c", `
    ${browser("maplegrooming.example", site, "left:56px;top:96px;width:800px;height:610px")}
    ${float(snippet, "right:36px;top:92px;width:350px")}
    ${float(checklist, "right:60px;top:372px;width:300px")}`],
};

// Quick local preview: node scenes-d-ai.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-d-ai.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_D_AI[process.argv[2]];
  process.stdout.write(page(tone, html));
}
