import { TICK, X, RING, appwin, float, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26, AI): ai-policy-for-small-business.
 * A document window with a fictional company's one-page AI policy, a floating
 * "before you paste" check that stops a card number, and a team
 * acknowledgment card. Fictional business and people, no logos, no photos.
 */

const sec = (n, title, body) => `
  <div style="display:flex;gap:16px;padding:13px 0;border-top:1px solid #eef1f6">
    <span class="pill info" style="height:30px;width:30px;padding:0;justify-content:center;flex:none">${n}</span>
    <div><div style="font-weight:700;font-size:18px;margin-bottom:5px">${title}</div>${body}</div>
  </div>`;

const txt = (t) => `<div class="muted" style="font-size:16px;line-height:1.4">${t}</div>`;
const pills = (kind, items) =>
  `<div class="row" style="gap:8px;margin-top:3px">${items.map((i) => `<span class="pill ${kind}">${i}</span>`).join("")}</div>`;

const doc = `
  <div style="padding:28px 38px">
    <div class="lab" style="letter-spacing:.06em">JUNIPER LANE INTERIORS</div>
    <div class="row between" style="margin:4px 0 16px"><h1 class="h" style="margin:0">AI use policy</h1><span class="pill grey">Page 1 of 1</span></div>
    ${sec(1, "Approved tools", pills("ok", ["Writing assistant", "Meeting notes", "Website chat"]))}
    ${sec(2, "Never paste in", pills("bad", ["Passwords", "Card numbers", "Client files", "Staff records"]))}
    ${sec(3, "Human review", txt("A person checks anything a customer will read."))}
    ${sec(4, "Being honest", txt("Our chat assistant always says it is AI."))}
    ${sec(5, "Accounts", txt("Work logins only, two-factor on."))}
    ${sec(6, "Owner", txt("Priya N. · next review June 2027"))}
  </div>`;

const check = `
  <div class="lab" style="margin-bottom:10px">BEFORE YOU PASTE</div>
  <div style="background:#f6f7fb;border:1px solid #e6e9f0;border-radius:12px;padding:14px 16px;font-size:16px;line-height:1.5">Reply to this client. Her card:<br><span class="mono" style="background:#fee2e2;color:#b91c1c;border-radius:5px;padding:1px 6px;font-size:15px">•••• •••• •••• 0000</span></div>
  <div class="row" style="gap:10px;margin-top:14px;font-size:16px">${X}<b>Remove card details first</b></div>`;

const person = (name, done) =>
  `<div class="row between" style="padding:7px 0;font-size:16px"><span class="row" style="gap:10px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${name}</span></span><span class="muted" style="font-size:14px">${done ? "Signed" : "Pending"}</span></div>`;

const team = `
  <div class="row between" style="margin-bottom:8px"><span class="lab">TEAM OF FIVE</span><span class="pill ok">4 of 5</span></div>
  ${person("Priya", true)}${person("Marcus", true)}${person("Elena", true)}${person("Tom", true)}${person("Aisha", false)}`;

export const SCENES_G_AI = {
  "ai-policy-for-small-business": ["b", `
    ${appwin("AI use policy", doc, "left:52px;top:76px;width:740px;height:650px")}
    ${float(check, "right:40px;top:130px;width:350px")}
    ${float(team, "right:64px;bottom:90px;width:320px")}`],
};

// Quick local preview: node scenes-g-ai.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-ai.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_AI[process.argv[2]];
  process.stdout.write(page(tone, html));
}
