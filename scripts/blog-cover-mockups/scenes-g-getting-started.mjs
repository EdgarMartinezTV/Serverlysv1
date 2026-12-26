import { TICK, browser, float, page } from "./lib.mjs";

/**
 * Batch G cover (2026-12-26, Getting started):
 * create-a-qr-code-for-your-website. A generic code maker for a fictional
 * bakery, a printed table card and a redirect card.
 *
 * The "codes" are decoration only and cannot be scanned: a random dot grid
 * with TWO corner eyes instead of three (a loaf badge sits where the third
 * would be), the wrong number of cells, and no format or timing data.
 * Fictional business, .example domain, no logos, no photos.
 */

/** Decorative dot pattern. n cells across, never a valid symbol. */
function pattern(size, { n = 18, ink = "#0b2080", seed = 7 } = {}) {
  const c = size / n;
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const eye = (x, y) =>
    `<rect x="${(x + 0.5) * c}" y="${(y + 0.5) * c}" width="${4 * c}" height="${4 * c}" rx="${1.3 * c}" fill="none" stroke="${ink}" stroke-width="${c}"/><circle cx="${(x + 2.5) * c}" cy="${(y + 2.5) * c}" r="${c}" fill="${ink}"/>`;
  let dots = "";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const on = rnd() > 0.52;
      const inEye = (x < 6 && y < 6) || (x > n - 7 && y < 6);
      const inBadge = x < 7 && y > n - 8;
      if (on && !inEye && !inBadge)
        dots += `<circle cx="${(x + 0.5) * c}" cy="${(y + 0.5) * c}" r="${c * 0.4}" fill="${ink}"/>`;
    }
  const bx = 3 * c, by = (n - 3) * c;
  const badge = `<circle cx="${bx}" cy="${by}" r="${2.9 * c}" fill="#f59e0b"/><path d="M${bx - 1.7 * c} ${by + 1 * c}v${-1.2 * c}a${1.7 * c} ${1.3 * c} 0 0 1 ${3.4 * c} 0v${1.2 * c}z" fill="#fff"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block">${dots}${eye(0, 0)}${eye(n - 5, 0)}${badge}</svg>`;
}

const field = (label, value, extra = "") =>
  `<div class="lab" style="margin-bottom:7px">${label}</div><div class="sel" style="height:46px;margin-bottom:18px"><span>${value}</span>${extra}</div>`;

const chip = (t, on) =>
  `<span style="padding:9px 18px;border-radius:9px;font-size:15px;font-weight:600;${on ? "background:#1f55ff;color:#fff" : "background:#f1f5f9;color:#475569"}">${t}</span>`;

const maker = `
  <div style="display:flex;height:100%">
    <div style="width:390px;padding:30px 32px">
      <div style="font-size:26px;font-weight:700;letter-spacing:-.4px;margin-bottom:4px">New code</div>
      <div class="muted sm" style="margin-bottom:24px">Bellwood Bakery · Table cards</div>
      ${field("LINK", `<span class="mono" style="font-size:15px">bellwoodbakery.example/table</span>`)}
      <div class="lab" style="margin-bottom:7px">TYPE</div>
      <div class="row" style="gap:8px;margin-bottom:20px">${chip("Static", true)}${chip("Dynamic", false)}</div>
      <div class="lab" style="margin-bottom:7px">FILE</div>
      <div class="row" style="gap:8px;margin-bottom:26px">${chip("SVG", true)}${chip("PNG", false)}${chip("PDF", false)}</div>
      <span class="btn" style="width:100%">Download</span>
    </div>
    <div style="flex:1;background:#f6f7fb;border-left:1px solid #e6e9f0;padding:30px 0 0 34px">
      <div class="lab" style="margin-bottom:12px">PREVIEW</div>
      <div style="width:246px;height:246px;background:#fff;border:1px solid #e6e9f0;border-radius:14px;padding:28px">${pattern(188)}</div>
      <div class="row sm" style="gap:9px;margin-top:20px">${TICK}Clear margin</div>
      <div class="row sm" style="gap:9px;margin-top:9px">${TICK}Dark on light</div>
      <div class="row sm" style="gap:9px;margin-top:9px">${TICK}No expiry date</div>
    </div>
  </div>`;

const tent = `
  <div style="width:290px;height:420px;border-radius:16px;background:#fffaf0;box-shadow:0 40px 70px -18px rgba(2,8,40,.6);padding:30px 28px;text-align:center;transform:rotate(3deg)">
    <div style="font-size:14px;font-weight:700;letter-spacing:.16em;color:#b45309">BELLWOOD BAKERY</div>
    <div style="font-size:31px;font-weight:800;letter-spacing:-.6px;margin:10px 0 20px;color:#0f172a">See the menu</div>
    <div style="width:206px;height:206px;margin:0 auto;background:#fff;border-radius:14px;padding:22px;border:1px solid #f1e4c8">${pattern(160, { seed: 41 })}</div>
    <div style="margin-top:20px;font-size:14px;color:#475569">or visit</div>
    <div class="mono" style="font-size:13px;font-weight:600;color:#0f172a;margin-top:3px">bellwoodbakery.example/table</div>
  </div>`;

const redirect = `
  <div class="row between" style="margin-bottom:12px"><div style="font-weight:700;font-size:18px">Redirect</div><span class="pill info">302 temporary</span></div>
  <div class="mono" style="font-size:15px;font-weight:600">/table</div>
  <div class="row mono" style="gap:8px;font-size:15px;margin-top:8px;color:#94a3b8"><span>→</span><s>/winter-menu</s></div>
  <div class="row mono" style="gap:8px;font-size:15px;margin-top:8px;color:#15803d;font-weight:600"><span>→</span>/spring-menu</div>
  <div class="muted sm" style="margin-top:12px">Same printed card, new page</div>`;

export const SCENES_G_GETTING_STARTED = {
  "create-a-qr-code-for-your-website": ["a", `
    ${browser("codemaker.example/new", maker, "left:48px;top:84px;width:730px;height:530px")}
    <div style="position:absolute;z-index:4;right:62px;top:70px">${tent}</div>
    ${float(redirect, "right:150px;bottom:52px;width:350px")}`],
};

// Quick local preview: node scenes-g-getting-started.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-g-getting-started.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_G_GETTING_STARTED[process.argv[2]];
  process.stdout.write(page(tone, html));
}
