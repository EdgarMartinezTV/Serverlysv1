import { TICK, browser, float, page } from "./lib.mjs";

/**
 * Batch F cover (2026-12-24), Domains: what-is-a-domain-name.
 * A fictional "domain explainer" tool (namebasics.example) breaking
 * shop.harborloaf.com into its parts, a DNS lookup chain ending in a
 * documentation-range IP (203.0.113.10), and a who-does-what card.
 * Fictional business and domains, no real logos, no photos.
 */

const part = (label, text, color, bg) =>
  `<span style="display:inline-flex;flex-direction:column;align-items:center;gap:8px">
     <span class="mono" style="font-size:40px;font-weight:700;color:${color};background:${bg};padding:6px 12px;border-radius:12px">${text}</span>
     <span style="font-size:14px;font-weight:600;color:${color};text-transform:uppercase;letter-spacing:.06em">${label}</span>
   </span>`;

const dot = `<span class="mono" style="font-size:40px;font-weight:700;color:#94a3b8;align-self:flex-start;padding-top:6px">.</span>`;

const hop = (n, name, answer) =>
  `<tr><td style="width:44px"><span class="pill grey">${n}</span></td><td><b>${name}</b></td><td class="muted mono" style="font-size:15px">${answer}</td></tr>`;

const explainer = `
  <div style="padding:30px 36px">
    <div class="row between" style="margin-bottom:4px"><div style="font-weight:700;font-size:24px;letter-spacing:-.3px">Anatomy of a domain</div><span class="pill ok">Registered</span></div>
    <div class="muted sm" style="margin-bottom:26px">Read right to left, general to specific</div>
    <div class="row" style="gap:6px;justify-content:center;margin-bottom:28px">
      ${part("Subdomain", "shop", "#7c3aed", "#f3e8ff")}${dot}${part("Your name", "harborloaf", "#1f55ff", "#e0eaff")}${dot}${part("TLD", "com", "#15803d", "#dcfce7")}
    </div>
    <div class="lab" style="margin-bottom:6px">DNS LOOKUP</div>
    <table class="t">
      ${hop(1, "Resolver", "not cached, asking…")}
      ${hop(2, "Root server", "ask the .com servers")}
      ${hop(3, ".com registry", "ns1.example-dns.net")}
      ${hop(4, "Your nameserver", "A 203.0.113.10")}
    </table>
  </div>`;

const role = (who, what) =>
  `<div class="row" style="gap:10px;padding:6px 0;font-size:16px">${TICK}<span style="width:92px;font-weight:600">${who}</span><span class="muted">${what}</span></div>`;

const roles = `
  <div class="lab" style="margin-bottom:8px">WHO DOES WHAT</div>
  ${role("ICANN", "Sets the rules")}
  ${role("Registry", "Runs .com")}
  ${role("Registrar", "Sells it to you")}
  ${role("You", "Hold the name")}`;

const term = `
  <div class="lab">REGISTRATION</div>
  <div style="font-size:22px;font-weight:700;margin-top:6px">harborloaf.com</div>
  <div class="muted sm" style="margin-top:2px">Renews every year · auto-renew on</div>
  <div class="row" style="gap:8px;margin-top:12px"><span class="pill info">1–10 yr terms</span><span class="pill ok">Privacy on</span></div>`;

export const SCENES_F_DOMAINS = {
  "what-is-a-domain-name": ["a", `
    ${browser("namebasics.example/explain", explainer, "left:56px;top:96px;width:800px;height:560px")}
    ${float(roles, "right:40px;top:120px;width:340px")}
    ${float(term, "right:70px;bottom:60px;width:330px")}`],
};

// Quick local preview: node scenes-f-domains.mjs <slug> > preview.html
if (process.argv[1] && process.argv[1].endsWith("scenes-f-domains.mjs") && process.argv[2]) {
  const [tone, html] = SCENES_F_DOMAINS[process.argv[2]];
  process.stdout.write(page(tone, html));
}
