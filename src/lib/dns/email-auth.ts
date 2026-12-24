import "server-only";
import { createPublicKey } from "node:crypto";
import { RCODE, query, type RR } from "./wire";

/**
 * Email DNS check for /email-dns-checker: MX, SPF, DKIM and DMARC for one
 * domain, read from two FIXED public resolvers over the same wire client the
 * propagation checker uses (lib/dns/wire.ts).
 *
 * No SSRF surface: the only hosts this module ever sends a packet to are the
 * two resolver IPs below. A visitor controls the NAME asked about, never the
 * server asked — and SPF include:/redirect= targets are likewise only ever
 * looked UP (as TXT names through the same resolvers), never connected to.
 *
 * Rules implemented, verified against the RFCs on 2026-12-24:
 *  · SPF, RFC 7208 — more than one v=spf1 record is a permerror (§3.2, §4.5);
 *    include, a, mx, ptr, exists and redirect count toward a limit of 10 DNS
 *    lookups across the whole evaluation, includes included (§4.6.4); "ptr"
 *    SHOULD NOT be published (§5.5); qualifiers + - ~ ? (§4.6.2).
 *  · DKIM, RFC 6376 — keys live at <selector>._domainkey.<domain> (§3.6.2.1);
 *    an empty p= means the key was revoked (§3.6.1).
 *  · DMARC, RFC 9989 (May 2026, obsoletes RFC 7489) — record at _dmarc.<name>;
 *    no p tag reads as p=none; pct was removed in favour of t=y|n. We still
 *    show pct when a record carries it, because most published records were
 *    written against RFC 7489.
 */

const RESOLVERS = ["1.1.1.1", "8.8.8.8"] as const;
const QUERY_TIMEOUT_MS = 2500;
/** The SPF walk may not ask more than this many names, whatever the record says. */
const SPF_FETCH_CAP = 30;

export const DEFAULT_SELECTORS = ["google", "selector1", "selector2", "default", "k1", "s1", "mail", "dkim"] as const;

type Lookup = { status: "ok" | "nxdomain" | "error"; answers: RR[] };

async function lookup(name: string, type: string): Promise<Lookup> {
  for (const server of RESOLVERS) {
    try {
      const msg = await query(server, name, type, { timeoutMs: QUERY_TIMEOUT_MS });
      if (msg.rcode === RCODE.NOERROR) return { status: "ok", answers: msg.answers };
      if (msg.rcode === RCODE.NXDOMAIN) return { status: "nxdomain", answers: [] };
      // SERVFAIL / REFUSED: ask the other resolver.
    } catch {
      // Timeout (DnsTimeout) or network error: ask the other resolver.
    }
  }
  return { status: "error", answers: [] };
}

function txt(l: Lookup): string[] {
  return l.answers.filter((a) => a.type === "TXT").map((a) => a.value);
}

/* ── MX ─────────────────────────────────────────────────────────────────── */

export type MxResult = {
  status: "ok" | "none" | "nullMx" | "error";
  records: { priority: number; host: string }[];
};

async function checkMx(domain: string): Promise<MxResult> {
  const l = await lookup(domain, "MX");
  if (l.status === "error") return { status: "error", records: [] };
  const records = l.answers
    .filter((a) => a.type === "MX")
    .map((a) => {
      const [p, ...rest] = a.value.split(" ");
      return { priority: Number(p), host: rest.join(" ") };
    })
    .sort((a, b) => a.priority - b.priority || a.host.localeCompare(b.host));
  if (!records.length) return { status: "none", records };
  // RFC 7505 null MX: a single "0 ." record — the domain accepts no mail.
  if (records.length === 1 && records[0].host === "") return { status: "nullMx", records };
  return { status: "ok", records };
}

/* ── SPF ────────────────────────────────────────────────────────────────── */

export type SpfTerm = {
  raw: string;
  qualifier: "+" | "-" | "~" | "?" | "";
  /** Mechanism or modifier name, lowercase: all, include, a, mx, ip4, redirect, … */
  name: string;
  value: string;
  /** True for terms that cost a DNS lookup under RFC 7208 §4.6.4. */
  lookup: boolean;
};

export type SpfResult = {
  status: "ok" | "none" | "multiple" | "error";
  records: string[];
  terms: SpfTerm[];
  /** DNS-querying terms across the whole evaluation, includes included. */
  lookups: number;
  /** True when part of the tree could not be read, so `lookups` is a floor. */
  lookupsIncomplete: boolean;
  /** The final "all" qualifier, or null when the record has none. */
  all: SpfTerm["qualifier"] | null;
  warnings: string[];
};

const COUNTED = new Set(["include", "a", "mx", "ptr", "exists", "redirect"]);

function parseSpf(record: string): SpfTerm[] {
  return record
    .trim()
    .split(/\s+/)
    .slice(1)
    .filter(Boolean)
    .map((raw) => {
      const q = /^[+\-~?]/.test(raw) ? (raw[0] as SpfTerm["qualifier"]) : "";
      const body = q ? raw.slice(1) : raw;
      const mod = /^([a-z][a-z0-9_.-]*)=(.*)$/i.exec(body);
      const mech = /^([a-z0-9]+)(?:[:/](.*))?$/i.exec(body);
      const name = (mod?.[1] ?? mech?.[1] ?? body).toLowerCase();
      const value = mod ? mod[2] : body.slice(name.length).replace(/^:/, "");
      return { raw, qualifier: q, name, value, lookup: COUNTED.has(name) };
    });
}

function spfRecords(l: Lookup): string[] {
  return txt(l).filter((t) => /^v=spf1(\s|$)/i.test(t.trim()));
}

/** Follows include: and redirect= to count lookups the way a receiver would. */
async function countLookups(terms: SpfTerm[]): Promise<{ count: number; incomplete: boolean }> {
  let count = 0;
  let incomplete = false;
  let fetches = 0;
  const seen = new Set<string>();
  let level: SpfTerm[][] = [terms];
  while (level.length && count <= 20) {
    const next: string[] = [];
    for (const ts of level) {
      for (const t of ts) {
        if (!t.lookup) continue;
        count++;
        if (t.name === "include" || t.name === "redirect") {
          const target = t.value.toLowerCase().replace(/\.$/, "");
          // Macros (%{d} …) expand per message; we cannot follow them.
          if (!target || target.includes("%")) incomplete = true;
          else if (!seen.has(target)) {
            seen.add(target);
            next.push(target);
          }
        }
      }
    }
    if (fetches + next.length > SPF_FETCH_CAP) {
      incomplete = true;
      next.length = Math.max(0, SPF_FETCH_CAP - fetches);
    }
    fetches += next.length;
    const fetched = await Promise.all(next.map((n) => lookup(n, "TXT")));
    level = [];
    for (const f of fetched) {
      const recs = spfRecords(f);
      if (recs.length !== 1) {
        incomplete = true;
        continue;
      }
      level.push(parseSpf(recs[0]));
    }
  }
  return { count, incomplete };
}

async function checkSpf(domain: string): Promise<SpfResult> {
  const l = await lookup(domain, "TXT");
  const base = { terms: [], lookups: 0, lookupsIncomplete: false, all: null, warnings: [] };
  if (l.status === "error") return { status: "error", records: [], ...base };
  const records = spfRecords(l);
  if (records.length === 0) return { status: "none", records, ...base };
  if (records.length > 1) {
    return {
      status: "multiple",
      records,
      ...base,
      warnings: [
        `This domain publishes ${records.length} SPF records. RFC 7208 allows only one, and receivers treat more than one as a permanent error (permerror), so SPF fails for all of your mail. Merge them into a single v=spf1 record.`,
      ],
    };
  }
  const terms = parseSpf(records[0]);
  const { count, incomplete } = await countLookups(terms);
  const allTerm = terms.find((t) => t.name === "all");
  const warnings: string[] = [];
  if (count > 10)
    warnings.push(
      `${count}${incomplete ? "+" : ""} DNS lookups. RFC 7208 caps an SPF check at 10; past that receivers return permerror and SPF fails. Remove includes for services you no longer use, or replace an include with the ip4:/ip6: ranges it stands for.`,
    );
  if (terms.some((t) => t.name === "ptr"))
    warnings.push('The record uses "ptr". RFC 7208 says it should not be published: it is slow and unreliable, and some receivers ignore it. Use ip4:, ip6: or include: instead.');
  if (allTerm && (allTerm.qualifier === "+" || allTerm.qualifier === ""))
    warnings.push('"+all" lets every server on the internet send as your domain, which makes the record useless. End it with ~all or -all.');
  if (!allTerm && !terms.some((t) => t.name === "redirect"))
    warnings.push('The record has no "all" at the end, so mail from servers it does not list gets a neutral result. End it with ~all or -all.');
  if (allTerm?.qualifier === "?")
    warnings.push('"?all" is neutral: it tells receivers nothing about servers you have not listed. ~all or -all is the usual ending.');
  const allIdx = allTerm ? terms.indexOf(allTerm) : -1;
  if (allIdx >= 0 && allIdx < terms.length - 1 && terms.slice(allIdx + 1).some((t) => !/=/.test(t.raw)))
    warnings.push('There are mechanisms after "all". Receivers stop at "all", so anything after it is ignored.');
  return {
    status: "ok",
    records,
    terms,
    lookups: count,
    lookupsIncomplete: incomplete,
    all: allTerm ? allTerm.qualifier || "+" : null,
    warnings,
  };
}

/* ── DMARC ──────────────────────────────────────────────────────────────── */

export type DmarcResult = {
  status: "ok" | "none" | "multiple" | "invalid" | "error";
  /** Where the record was found: _dmarc.<domain> or a parent's (tree walk). */
  foundAt: string | null;
  inherited: boolean;
  record: string | null;
  tags: Record<string, string>;
  /** The policy that applies to the domain checked (sp/np taken into account). */
  policy: "none" | "quarantine" | "reject" | null;
  warnings: string[];
};

function parseTags(record: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of record.split(";")) {
    const m = /^\s*([a-z]+)\s*=\s*(.*?)\s*$/i.exec(part);
    if (m && !(m[1].toLowerCase() in out)) out[m[1].toLowerCase()] = m[2];
  }
  return out;
}

async function checkDmarc(domain: string): Promise<DmarcResult> {
  const labels = domain.split(".");
  const empty = { tags: {}, policy: null, record: null, foundAt: null, inherited: false, warnings: [] };
  // RFC 9989 walks up the tree to find a policy; we go as far as two labels.
  for (let i = 0; i <= Math.max(0, labels.length - 2) && i < 8; i++) {
    const name = labels.slice(i).join(".");
    const l = await lookup(`_dmarc.${name}`, "TXT");
    if (l.status === "error") return { status: "error", ...empty };
    const recs = txt(l).filter((t) => /^v\s*=\s*DMARC1\s*(;|$)/i.test(t.trim()));
    if (recs.length === 0) continue;
    const inherited = i > 0;
    const foundAt = `_dmarc.${name}`;
    if (recs.length > 1)
      return {
        status: "multiple",
        ...empty,
        foundAt,
        inherited,
        warnings: [`${foundAt} has ${recs.length} DMARC records. Receivers ignore DMARC entirely when there is more than one, so keep exactly one.`],
      };
    const record = recs[0];
    const tags = parseTags(record);
    const valid = (v?: string) => (v && ["none", "quarantine", "reject"].includes(v.toLowerCase()) ? (v.toLowerCase() as DmarcResult["policy"]) : null);
    const p = valid(tags.p);
    const policy = inherited ? (valid(tags.sp) ?? p ?? "none") : (p ?? "none");
    const warnings: string[] = [];
    if (!tags.p) warnings.push("The record has no p tag, so receivers read it as p=none (monitoring only).");
    else if (!p) warnings.push(`"p=${tags.p}" is not a valid policy. Use none, quarantine or reject.`);
    if (policy === "none")
      warnings.push("p=none only monitors: receivers report on your mail but take no action on messages that fail. Once your reports show your real senders passing, move to p=quarantine, then p=reject.");
    if (!tags.rua) warnings.push("No rua address, so nobody receives the aggregate reports that show who sends mail as your domain. Add rua=mailto:you@yourdomain.");
    if (tags.pct && tags.pct !== "100")
      warnings.push(`pct=${tags.pct}: under RFC 7489 the policy applies to only part of failing mail. RFC 9989 (May 2026) removed pct; t=y is its testing replacement.`);
    if (tags.t?.toLowerCase() === "y") warnings.push("t=y is test mode: receivers are asked to apply a policy one level softer than the one stated.");
    return { status: p || !tags.p ? "ok" : "invalid", foundAt, inherited, record, tags, policy, warnings };
  }
  return { status: "none", ...empty };
}

/* ── DKIM ───────────────────────────────────────────────────────────────── */

export type DkimSelectorResult = {
  selector: string;
  status: "found" | "revoked" | "none" | "error";
  /** CNAME target when the selector is delegated to a provider. */
  cname?: string;
  keyType?: string;
  bits?: number;
  record?: string;
};

async function checkSelector(domain: string, selector: string): Promise<DkimSelectorResult> {
  const l = await lookup(`${selector}._domainkey.${domain}`, "TXT");
  if (l.status === "error") return { selector, status: "error" };
  const cname = l.answers.find((a) => a.type === "CNAME")?.value;
  const rec = txt(l).find((t) => /(^|;)\s*(v\s*=\s*DKIM1|p\s*=)/i.test(t));
  if (!rec) return { selector, status: "none" };
  const tags = parseTags(rec);
  const keyType = (tags.k || "rsa").toLowerCase();
  const p = (tags.p ?? "").replace(/\s+/g, "");
  if (!p) return { selector, status: "revoked", cname, keyType, record: rec };
  let bits: number | undefined;
  if (keyType === "rsa") {
    try {
      const key = createPublicKey({ key: Buffer.from(p, "base64"), format: "der", type: "spki" });
      bits = key.asymmetricKeyDetails?.modulusLength;
    } catch {
      /* unreadable key: shown without a size */
    }
  }
  return { selector, status: "found", cname, keyType, bits, record: rec };
}

/* ── Input + entry point ────────────────────────────────────────────────── */

const SELECTOR = /^(?!-)[a-z0-9_-]{1,63}(?<!-)$/;

/** A DKIM selector may contain dots (each part a DNS label). */
export function parseSelector(raw: string): { ok: true; selector: string | null } | { ok: false; message: string } {
  const v = raw.trim().toLowerCase().replace(/\._domainkey.*$/, "");
  if (!v) return { ok: true, selector: null };
  if (v.length > 63 || !v.split(".").every((l) => SELECTOR.test(l)))
    return { ok: false, message: "Enter a valid DKIM selector, like google or selector1." };
  return { ok: true, selector: v };
}

export type EmailDnsResult = {
  domain: string;
  checkedAt: string;
  mx: MxResult;
  spf: SpfResult;
  dmarc: DmarcResult;
  dkim: DkimSelectorResult[];
};

export async function checkEmailDns(domain: string, selector: string | null): Promise<EmailDnsResult> {
  const selectors = [...new Set([...(selector ? [selector] : []), ...DEFAULT_SELECTORS])];
  const [mx, spf, dmarc, dkim] = await Promise.all([
    checkMx(domain),
    checkSpf(domain),
    checkDmarc(domain),
    Promise.all(selectors.map((s) => checkSelector(domain, s))),
  ]);
  return { domain, checkedAt: new Date().toISOString(), mx, spf, dmarc, dkim };
}
