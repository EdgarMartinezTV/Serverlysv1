import { TICK, RING, browser, float } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19), Domains. Fictional registrar and names only
 * (namewise.example, harborloaf.com), no real brand logos, no photos.
 */

const rows = [
  ["harborloaf.com", "Available", "ok", "$17.95", "$20.95/yr", true],
  ["harborloaf.net", "Available", "ok", "$18.95", "$23.95/yr", false],
  ["harborloaf.co", "Registered", "bad", "—", "—", false],
  ["harborloaf.store", "Available", "ok", "$75.95", "$75.95/yr", false],
];

const search = `
  <div style="padding:30px 36px">
    <div class="row" style="gap:12px;margin-bottom:22px"><div class="sel" style="flex:1;height:50px;font-size:19px">harborloaf</div><span class="btn" style="height:50px">Search</span></div>
    <table class="t"><tr><th>Domain</th><th>Status</th><th>First year</th><th>Renews at</th><th></th></tr>
    ${rows
      .map(
        ([d, s, tone, f, r, on]) =>
          `<tr style="${on ? "background:#f5f8ff" : ""}"><td><b>${d}</b></td><td><span class="pill ${tone}">${s}</span></td><td>${f}</td><td class="muted">${r}</td><td>${
            tone === "bad" ? "" : `<span class="btn${on ? "" : " ghost"}" style="height:38px;font-size:15px;padding:0 16px">${on ? "In cart" : "Add"}</span>`
          }</td></tr>`,
      )
      .join("")}
    </table>
  </div>`;

const step = (done, text) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${done ? TICK : RING}<span class="${done ? "" : "muted"}">${text}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">AFTER CHECKOUT</div>
  ${step(true, "Privacy on")}
  ${step(true, "Contact email verified")}
  ${step(true, "Auto-renew on")}
  ${step(false, "Point DNS to website")}`;

const verify = `
  <div class="row" style="gap:10px"><span class="pill info">Inbox</span><span class="muted sm">from namewise.example</span></div>
  <div style="font-size:19px;font-weight:700;margin-top:10px">Verify your contact details</div>
  <div class="muted sm" style="margin-top:4px">harborloaf.com · confirm within 15 days</div>
  <span class="btn" style="margin-top:14px;height:40px;font-size:15px">Confirm email</span>`;

export const SCENES_D_DOMAINS = {
  "how-to-buy-a-domain-name": ["c", `
    ${browser("namewise.example/search", search, "left:56px;top:96px;width:820px;height:520px")}
    ${float(checklist, "right:40px;top:120px;width:310px")}
    ${float(verify, "left:420px;bottom:52px;width:360px")}`],
};
