import { PHOTO, TICK, X, RING, browser, appwin, float, side, chart, page } from "./lib.mjs";

// Batch 2 (2026-12-13) cover scenes. Fictional names, no real logos.

const checklist = (items) =>
  items
    .map(
      ([t, s]) =>
        `<div class="row" style="padding:12px 0;border-bottom:1px solid #eef1f6;font-size:18px">${s === 1 ? TICK : s === 0 ? RING : X}<span style="${s === 0 ? "color:#64748b" : ""}">${t}</span></div>`,
    )
    .join("");

export const SCENES_B2 = {
  "how-to-get-a-free-domain-name": ["a", `
    ${browser("yourhost.example/domains", `<div style="padding:34px 40px">
      <div style="font-size:30px;font-weight:700;letter-spacing:-.5px;margin-bottom:6px">Find your domain</div>
      <div class="muted md" style="margin-bottom:22px">Free for the first year with a yearly hosting plan</div>
      <div class="row" style="gap:12px;margin-bottom:26px"><div class="sel" style="flex:1;height:54px;font-size:20px"><span>harborbakery</span><span class="muted">.com</span></div><span class="btn" style="height:54px;padding:0 28px">Search</span></div>
      ${[
        ["harborbakery.com", "ok", "Available", "FREE 1st year", true],
        ["harborbakery.net", "ok", "Available", "FREE 1st year", false],
        ["harborbakery.org", "ok", "Available", "FREE 1st year", false],
        ["harborbakery.shop", "grey", "Available", "Paid", false],
        ["harbor.com", "bad", "Taken", "", false],
      ]
        .map(
          ([d, c, s, p, best]) => `<div class="row between" style="padding:16px 18px;margin-bottom:10px;border:1px solid ${best ? "#1f55ff" : "#e6e9f0"};border-radius:12px;background:${best ? "#f5f8ff" : "#fff"}">
            <div class="row" style="gap:14px;font-size:20px;font-weight:600">${c === "bad" ? X : TICK}${d}${best ? `<span class="pill info">Best match</span>` : ""}</div>
            <div class="row" style="gap:12px"><span class="pill ${c}">${s}</span>${p ? `<span style="font-weight:700;color:${p === "Paid" ? "#64748b" : "#15803d"};font-size:17px">${p}</span>` : ""}</div></div>`,
        )
        .join("")}
    </div>`, "left:56px;top:84px;width:790px;height:760px")}
    ${float(`<div class="lab">Your order</div>
      <div class="row between" style="margin:12px 0 6px;font-size:18px"><span>Hosting · 12 months</span><b>Plan</b></div>
      <div class="row between" style="font-size:18px"><span>harborbakery.com</span><b style="color:#15803d">$0.00</b></div>
      <div class="sm muted" style="margin:4px 0 14px">Year 1 free · then renews yearly</div>
      <div style="border-top:1px solid #eef1f6;padding-top:12px" class="row between"><span class="sm muted">Registrant</span><span class="pill ok">You</span></div>`, "right:40px;top:470px;width:330px")}`],

  "how-to-create-a-wordpress-website": ["c", `
    ${appwin("Site editor — Home", `<div class="app">
      <div class="side light" style="width:210px">
        <div class="logo"><span style="width:30px;height:30px;border-radius:8px;background:#1f55ff"></span>Blocks</div>
        ${["Heading", "Paragraph", "Image", "Buttons", "Columns", "Contact form", "Navigation"].map((b, i) => `<a class="${i === 2 ? "on" : ""}"><span class="dot"></span>${b}</a>`).join("")}
      </div>
      <div class="main gray" style="padding:22px">
        <div style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 0 #e6e9f0;height:100%;display:flex;flex-direction:column">
          <div class="row between" style="padding:14px 22px;border-bottom:1px solid #eef1f6"><div class="row" style="gap:10px;font-weight:700;font-size:18px"><span style="width:26px;height:26px;border-radius:7px;background:#0f172a"></span>Oak &amp; Ember Salon</div><div class="row sm muted" style="gap:18px"><span>Services</span><span>About</span><span>Contact</span></div></div>
          <div class="photo" style="flex:1;position:relative;outline:3px solid #1f55ff;outline-offset:-3px;background-image:linear-gradient(90deg,rgba(2,8,30,.75) 0%,rgba(2,8,30,.2) 65%,rgba(2,8,30,0) 100%),url('${PHOTO("salon/hero.webp")}')">
            <div style="position:absolute;left:30px;top:44px;width:360px;color:#fff"><div style="font-size:36px;font-weight:700;line-height:1.08;letter-spacing:-.6px">Cuts and color, done properly</div><div style="font-size:16px;margin-top:12px;opacity:.9">Open Tuesday to Saturday. Walk-ins welcome.</div><span class="btn" style="margin-top:18px;background:#fff;color:#0f172a">Book a visit</span></div>
            <span class="pill info" style="position:absolute;left:16px;bottom:14px">Image block</span>
          </div>
        </div>
      </div>
    </div>`, "left:56px;top:84px;width:860px;height:760px")}
    ${float(`<div style="font-weight:700;font-size:20px;margin-bottom:6px">Launch checklist</div>${checklist([
      ["HTTPS on every page", 1],
      ["Permalinks: Post name", 1],
      ["Contact form tested", 1],
      ["Backups found", 1],
      ["Search engines allowed", 0],
    ])}<div class="row" style="margin-top:14px;gap:10px"><span class="btn" style="flex:1">Publish site</span></div>`, "right:44px;top:200px;width:330px")}`],
};
