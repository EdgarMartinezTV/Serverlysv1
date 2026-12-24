/**
 * Renders the procedural spruce branches (pine.html) to transparent images for
 * the Christmas hero, plus their bulb positions.
 *
 *   node scripts/xmas-pine/render.mjs [--preview out.png]
 *
 * Writes public/campaign/pine-<seed>.webp (840 × 600, alpha) and
 * src/components/campaign/pine-lights.json. Needs playwright-core and a
 * Chromium headless shell (PLAYWRIGHT_CORE + CHROME env, or the defaults
 * below), and `cwebp` on PATH.
 */
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const require = createRequire(process.env.PLAYWRIGHT_CORE ?? path.join(os.homedir(), "Desktop/ConvoAI/package.json"));
const { chromium } = require("playwright-core");

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const base = path.join(os.homedir(), "Library/Caches/ms-playwright");
  const dir = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).sort().at(-1);
  return path.join(base, dir, "chrome-headless-shell-mac-x64/chrome-headless-shell");
}

const SEEDS = [5, 9];
const SCALE = 2;
const preview = process.argv.includes("--preview") ? process.argv[process.argv.indexOf("--preview") + 1] : null;

const browser = await chromium.launch({ executablePath: findChrome() });
const page = await browser.newPage({ viewport: { width: 900, height: 700 } });
await page.goto("file://" + path.join(here, "pine.html"));
const lights = {};
fs.mkdirSync(path.join(root, "public/campaign"), { recursive: true });
for (const seed of SEEDS) {
  const info = await page.evaluate(([s, k]) => window.renderPine(s, k), [seed, SCALE]);
  lights[seed] = info.bulbs;
  if (preview) {
    await page.locator("body").screenshot({ path: preview.replace(/(\.png)?$/, `-${seed}.png`) });
  }
  const dataUrl = await page.evaluate(() => document.getElementById("c").toDataURL("image/png"));
  const png = path.join(os.tmpdir(), `pine-${seed}.png`);
  fs.writeFileSync(png, Buffer.from(dataUrl.split(",")[1], "base64"));
  const out = path.join(root, `public/campaign/pine-${seed}.webp`);
  execFileSync("cwebp", ["-quiet", "-q", "86", "-alpha_q", "90", png, "-o", out]);
  console.log(`seed ${seed}: ${info.needles} needles → ${path.relative(root, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`);
}
fs.writeFileSync(path.join(root, "src/components/campaign/pine-lights.json"), JSON.stringify(lights) + "\n");
await browser.close();
