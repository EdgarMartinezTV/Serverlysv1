import { TICK, RING, browser, float, page, side } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26, WordPress): duplicate-a-page-in-wordpress. A
 * WordPress-style Pages list for a fictional gutter company
 * (larkspurgutters.example) with a new draft copy highlighted, an editor
 * options menu with "Copy all blocks", and a before-you-publish checklist.
 * Fictional names, no real logos, no photos.
 */

const row = (title, status, tone, date, { actions = "", hot = false } = {}) => `
  <tr style="${hot ? "background:#eef4ff" : ""}">
    <td><div style="font-weight:600;color:#1d4ed8">${title}</div>${actions ? `<div style="font-size:14px;margin-top:5px;color:#475569">${actions}</div>` : ""}</td>
    <td><span class="pill ${tone}">${status}</span></td>
    <td class="muted" style="font-size:15px">${date}</td>
  </tr>`;

const list = `
  <div class="app">
    ${side("Larkspur", ["Dashboard", "Posts", "Media", "Pages", "Plugins", "Settings"], "Pages")}
    <div class="main">
      <div class="row" style="gap:16px;margin-bottom:18px"><h1 class="h" style="margin:0">Pages</h1><span class="btn ghost" style="height:36px;font-size:15px;padding:0 14px">Add Page</span></div>
      <table class="t">
        <thead><tr><th>Title</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>
          ${row("Home", "Published", "ok", "Mar 3")}
          ${row("Roof Cleaning", "Published", "ok", "Apr 18", { actions: `Edit &nbsp;|&nbsp; Clone &nbsp;|&nbsp; <b style="color:#1f55ff">New Draft</b> &nbsp;|&nbsp; View` })}
          ${row("Gutter Cleaning", "Draft copy", "warn", "Just now", { hot: true })}
          ${row("Contact", "Published", "ok", "Mar 3")}
          ${row("Free Estimate", "Published", "ok", "May 9")}
        </tbody>
      </table>
    </div>
  </div>`;

const item = (text, on = false) =>
  `<div style="padding:10px 14px;border-radius:9px;font-size:16px;${on ? "background:#1f55ff;color:#fff;font-weight:600" : "color:#334155"}">${text}</div>`;

const menu = `
  <div class="row between" style="margin-bottom:8px"><span class="lab">EDITOR OPTIONS</span><span style="font-size:22px;font-weight:700;line-height:1;color:#475569">⋮</span></div>
  ${item("Visual editor")}
  ${item("Code editor")}
  ${item("Copy all blocks", true)}
  ${item("Preferences")}`;

const step = (mark, text, dim = false) =>
  `<div class="row" style="gap:10px;padding:7px 0;font-size:16px">${mark}<span class="${dim ? "muted" : ""}">${text}</span></div>`;

const checklist = `
  <div class="lab" style="margin-bottom:8px">BEFORE YOU PUBLISH</div>
  ${step(TICK, "New title")}
  ${step(TICK, `Slug: <span class="mono" style="font-size:15px">/gutter-cleaning/</span>`)}
  ${step(TICK, "Content rewritten")}
  ${step(RING, "Check canonical", true)}
  ${step(RING, "Test form and buttons", true)}`;

export const SCENES_G_WORDPRESS = {
  "duplicate-a-page-in-wordpress": ["a", `
    ${browser("larkspurgutters.example/wp-admin/", list, "left:48px;top:100px;width:830px;height:600px")}
    ${float(menu, "right:44px;top:64px;width:270px")}
    ${float(checklist, "right:44px;bottom:60px;width:320px")}`],
};

// Quick local preview: node scenes-g-wordpress.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-wordpress.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_WORDPRESS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
