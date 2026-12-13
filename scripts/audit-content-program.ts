/**
 * Audit for the 2026-12-13 content program (30 articles + n8n tutorial).
 * Run: npx tsx scripts/audit-content-program.ts
 * Checks: unique slugs/titles/descriptions site-wide, description + seoTitle length,
 * every internal link resolves, every image exists with the declared size, FAQ shape.
 */
import { existsSync, readFileSync } from "node:fs";
import { articles, wordCount } from "../src/data/articles";
import { tutorials } from "../src/data/tutorials";
import { routes } from "../src/data/routes";

const PROGRAM = [
  "what-is-web-hosting", "shared-hosting-vs-vps", "web-hosting-cost-2026", "how-to-choose-a-domain-name", "tld-comparison-guide",
  "how-to-get-a-free-domain-name", "how-to-create-a-wordpress-website", "must-have-wordpress-plugins", "speed-up-wordpress", "website-cost-guide",
  "small-business-website-examples", "why-your-business-needs-a-website", "online-store-setup-guide", "woocommerce-vs-shopify", "best-products-to-sell-online",
  "profitable-business-ideas", "start-a-business-with-500-dollars", "how-to-start-a-cleaning-business", "how-to-rank-on-google", "local-seo-guide",
  "how-to-get-backlinks", "get-leads-without-angi-or-homeadvisor", "facebook-ads-for-small-business", "get-your-first-100-customers", "ai-tools-small-business",
  "build-an-ai-customer-service-agent", "automate-your-business-with-ai", "website-security-checklist", "setup-business-email",
];
const paths = new Set<string>([
  ...routes.map((r: { path: string }) => r.path),
  ...articles.map((a) => `/blog/${a.slug}`),
  ...tutorials.map((t) => `/tutorials/${t.slug}`),
  "/blog", "/tutorials",
]);
const problems: string[] = [];
const dup = (key: string, vals: string[]) => {
  const seen = new Map<string, number>();
  vals.forEach((v) => seen.set(v.toLowerCase(), (seen.get(v.toLowerCase()) ?? 0) + 1));
  for (const [v, n] of seen) if (n > 1) problems.push(`duplicate ${key}: ${v}`);
};
dup("slug", articles.map((a) => a.slug));
dup("title", articles.map((a) => a.title));
dup("seo title", articles.map((a) => a.seoTitle ?? a.title));
dup("description", articles.map((a) => a.description));

function webpSize(file: string): [number, number] | null {
  const b = readFileSync(file);
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (chunk === "VP8L") { const bits = b.readUInt32LE(21); return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]; }
  if (chunk === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  return null;
}

const rows: string[] = [];
for (const slug of PROGRAM) {
  const a = articles.find((x) => x.slug === slug);
  if (!a) { problems.push(`missing article ${slug}`); continue; }
  const seo = a.seoTitle ?? a.title;
  if (seo.length > 65) problems.push(`${slug}: seo title ${seo.length} chars`);
  if (a.description.length < 110 || a.description.length > 165) problems.push(`${slug}: description ${a.description.length} chars`);
  const text = JSON.stringify(a.body);
  for (const m of text.matchAll(/\]\((\/[^)\s#]*)(#[^)]*)?\)/g)) if (!paths.has(m[1])) problems.push(`${slug}: broken internal link ${m[1]}`);
  const ext = new Set([...text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]));
  let imgs = 0;
  for (const b of a.body) if (b.type === "image") {
    imgs++;
    const f = `public${b.src}`;
    if (!existsSync(f)) { problems.push(`${slug}: missing image ${b.src}`); continue; }
    const s = webpSize(f);
    if (s && (s[0] !== b.w || s[1] !== b.h)) problems.push(`${slug}: ${b.src} declared ${b.w}x${b.h}, file ${s[0]}x${s[1]}`);
    if (b.href && !paths.has(b.href)) problems.push(`${slug}: image href ${b.href}`);
  }
  const ids = a.body.filter((b) => b.type === "h2").map((b) => (b as { id: string }).id);
  if (new Set(ids).size !== ids.length) problems.push(`${slug}: duplicate h2 id`);
  const fi = a.body.findIndex((b) => b.type === "h2" && (b as { id: string }).id === "faq");
  let faqs = 0;
  if (fi >= 0) for (let i = fi + 1; i < a.body.length && a.body[i].type !== "h2"; i++) if (a.body[i].type === "h3" && a.body[i + 1]?.type === "p") faqs++;
  const internal = new Set([...text.matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1])).size;
  rows.push([slug, a.category, wordCount(a), internal, ext.size, imgs, faqs, seo.length, a.description.length].join("\t"));
}
const t = tutorials.find((x) => x.slug === "self-host-n8n-on-a-vps");
if (!t) problems.push("missing tutorial self-host-n8n-on-a-vps");
console.log(["slug", "cat", "words", "intLinks", "extRefs", "images", "faqs", "seoLen", "descLen"].join("\t"));
console.log(rows.join("\n"));
console.log(problems.length ? `\nPROBLEMS (${problems.length}):\n` + problems.join("\n") : "\nNo problems.");
