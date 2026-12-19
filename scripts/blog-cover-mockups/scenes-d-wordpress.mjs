import { TICK, X, RING, appwin, float, page } from "./lib.mjs";

/**
 * Batch D cover (2026-12-19, WordPress). Fictional site, paths and figures
 * only, no real brand logos, no photos.
 */

const logLines = [
  ["[19-Dec-2026 09:14:02 UTC]", "PHP Fatal error:  Allowed memory size of 134217728 bytes exhausted (tried to allocate 20480 bytes) in /home/harbor/public_html/wp-content/plugins/big-importer/src/feed.php on line 412", true],
  ["[19-Dec-2026 09:14:39 UTC]", "PHP Fatal error:  Allowed memory size of 134217728 bytes exhausted (tried to allocate 65536 bytes) in /home/harbor/public_html/wp-content/plugins/big-importer/src/feed.php on line 412", true],
  ["[19-Dec-2026 09:20:11 UTC]", "PHP Notice:  Function was called incorrectly in /home/harbor/public_html/wp-includes/functions.php", false],
];

const logView = `
  <div class="app">
    <div style="flex:1;background:#0b1224;color:#cbd5e1;padding:24px 26px;font-size:15px;line-height:1.55" class="mono">
      <div class="row between" style="margin-bottom:16px;font-family:-apple-system,Helvetica,sans-serif">
        <span style="color:#fff;font-weight:700;font-size:19px">public_html / error_log</span>
        <span class="pill bad">2 fatal errors</span>
      </div>
      ${logLines
        .map(
          ([t, m, hot]) =>
            `<div style="padding:10px 12px;margin-bottom:10px;border-radius:10px;${hot ? "background:rgba(220,38,38,.16);border:1px solid rgba(248,113,113,.45)" : "background:rgba(255,255,255,.04)"}"><span style="color:#64748b">${t}</span> <span style="color:${hot ? "#fecaca" : "#94a3b8"}">${m}</span></div>`,
        )
        .join("")}
      <div style="margin-top:14px;color:#64748b">134217728 bytes = 128 MB</div>
    </div>
  </div>`;

const health = `
  <div class="lab" style="margin-bottom:12px">SITE HEALTH · INFO · SERVER</div>
  <div class="row between" style="padding:8px 0;border-bottom:1px solid #eef1f6"><span class="sm">PHP memory limit</span><b class="mono" style="font-size:18px">256M</b></div>
  <div class="row between" style="padding:8px 0;border-bottom:1px solid #eef1f6"><span class="sm">WP_MEMORY_LIMIT</span><b class="mono" style="font-size:18px">256M</b></div>
  <div class="row between" style="padding:8px 0"><span class="sm">WP_MAX_MEMORY_LIMIT</span><b class="mono" style="font-size:18px">256M</b></div>`;

const steps = `
  <div class="lab" style="margin-bottom:10px">FIX IT IN ORDER</div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>Read the error log</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span>memory_limit 128M → 256M</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${X}<span>big-importer still leaks</span></div>
  <div class="row" style="gap:10px;padding:6px 0;font-size:16px">${RING}<span>Replace the plugin</span></div>`;

export const SCENES_D_WORDPRESS = {
  "wordpress-memory-exhausted-error": ["c", `
    ${appwin("File Manager · harborbakery.example", logView, "left:60px;top:60px;width:900px;height:470px")}
    ${float(health, "right:40px;top:300px;width:400px")}
    ${float(steps, "left:40px;bottom:36px;width:380px")}`],
};

// Convenience for a quick local preview: node scenes-d-wordpress.mjs <slug> > /tmp/x.html
if (process.argv[1] && process.argv[1].endsWith("scenes-d-wordpress.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_D_WORDPRESS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
