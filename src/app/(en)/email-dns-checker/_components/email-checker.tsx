"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { DkimSelectorResult, DmarcResult, EmailDnsResult, MxResult, SpfResult } from "@/lib/dns/email-auth";

/**
 * /email-dns-checker's hero search and results. The hero is the /whois-lookup
 * one (lavender band, pill search, round arrow button) with an optional DKIM
 * selector field under it; results reuse its accordion sections and rows.
 * Data: /api/dns/email (lib/dns/email-auth.ts). ?domain=x(&selector=y) runs a
 * check on arrival, so a check can be shared by copying the address.
 */

const HOST = /^([a-z0-9_-]{1,63}\.)+[a-z][a-z0-9-]{1,62}$/;
const SELECTOR = /^([a-z0-9_-]{1,63})(\.[a-z0-9_-]{1,63})*$/;

function clean(raw: string) {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^mailto:/, "")
    .replace(/^[^@\s]*@/, "")
    .replace(/^[a-z][a-z0-9+.-]*:\/\//, "")
    .split(/[/?#]/)[0]
    .replace(/^www\./, "")
    .replace(/\.{2,}/g, ".")
    .replace(/^\.+|\.+$/g, "");
}

type State =
  | { kind: "idle" }
  | { kind: "loading"; domain: string }
  | { kind: "done"; result: EmailDnsResult }
  | { kind: "error"; domain: string; message: string };

type Tone = "good" | "warn" | "bad";

export function EmailChecker({
  hero,
}: {
  hero: { title: string; lede: string; placeholder: string; links: { label: string; href: string }[] };
}) {
  const [input, setInput] = useState("");
  const [selector, setSelector] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [state, setState] = useState<State>({ kind: "idle" });
  const seq = useRef(0);
  const resultsRef = useRef<HTMLElement>(null);

  const run = useCallback(async (domain: string, sel: string, scroll: boolean) => {
    const my = ++seq.current;
    setState({ kind: "loading", domain });
    if (scroll) requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    try {
      const qs = new URLSearchParams({ domain });
      if (sel) qs.set("selector", sel);
      const res = await fetch(`/api/dns/email?${qs}`, { cache: "no-store" });
      const body = await res.json().catch(() => null);
      if (my !== seq.current) return;
      if (res.ok && body?.ok) setState({ kind: "done", result: body.result as EmailDnsResult });
      else if (res.status === 429)
        setState({ kind: "error", domain, message: "Too many checks. Try again in a minute." });
      else
        setState({
          kind: "error",
          domain,
          message: body?.reason ?? "We couldn't check that domain. Try again in a minute.",
        });
    } catch {
      if (my === seq.current)
        setState({ kind: "error", domain, message: "We couldn't check that domain. Try again in a minute." });
    }
  }, []);

  const submit = useCallback(
    (raw: string, rawSel: string, scroll = true) => {
      let domain = clean(raw);
      if (!domain) return;
      if (!domain.includes(".")) domain = `${domain}.com`;
      if (domain.length > 253 || (!/[^\x00-\x7f]/.test(domain) && !HOST.test(domain)))
        return setFieldError("Enter a valid domain name, like example.com");
      const sel = rawSel.trim().toLowerCase().replace(/\._domainkey.*$/, "");
      if (sel && (sel.length > 63 || !SELECTOR.test(sel)))
        return setFieldError("Enter a valid DKIM selector, like google or selector1.");
      setFieldError(null);
      const url = new URL(window.location.href);
      url.searchParams.set("domain", domain);
      if (sel) url.searchParams.set("selector", sel);
      else url.searchParams.delete("selector");
      url.hash = "email-results";
      window.history.replaceState(null, "", url);
      void run(domain, sel, scroll);
    },
    [run],
  );

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const d = p.get("domain");
    if (d) {
      const s = p.get("selector") ?? "";
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL on arrival
      setInput(d);
      setSelector(s);
      submit(d, s, Boolean(window.location.hash));
    }
  }, [submit]);

  return (
    <>
      <section
        aria-labelledby="edc-hero-heading"
        className="bg-[#f5f6ff] px-4 pt-12 pb-14 md:px-10 md:pt-[88px] md:pb-[60px]"
      >
        <div className="mx-auto flex max-w-[1050px] flex-col items-center text-center">
          <h1
            id="edc-hero-heading"
            className="text-[48px] leading-[56px] font-normal tracking-[-0.24px] text-[#18181a] md:text-[56px] md:leading-[64px] md:tracking-[-0.28px]"
          >
            {hero.title}
          </h1>
          <p className="mt-4 text-[16px] leading-6 text-[#36344d] md:text-[18px] md:leading-[26px]">{hero.lede}</p>

          <form
            role="search"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              submit(input, selector);
            }}
            className="mt-12 w-full max-w-[600px]"
          >
            <div
              className={cn(
                "flex h-[52px] items-center gap-3 rounded-full border-2 bg-white pr-2 pl-5 shadow-[0_0_0_4px_rgba(0,0,255,0.08)] transition-colors focus-within:border-primary",
                fieldError ? "border-error-fill" : "border-brand-200",
              )}
            >
              <MailIcon className="size-5 shrink-0 text-[#36344d]" />
              <label htmlFor="edc-domain" className="sr-only">
                Domain name
              </label>
              <input
                id="edc-domain"
                type="text"
                inputMode="url"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={260}
                placeholder={hero.placeholder}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (fieldError) setFieldError(null);
                }}
                aria-invalid={fieldError ? true : undefined}
                aria-describedby={fieldError ? "edc-error" : undefined}
                className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#18181a] outline-none placeholder:text-[#6d6b80]"
              />
              <button
                type="submit"
                aria-label="Check"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover"
              >
                {state.kind === "loading" ? <Spinner className="size-4" /> : <ArrowIcon className="size-4" />}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[14px] text-[#36344d]">
              <label htmlFor="edc-selector">DKIM selector (optional)</label>
              <input
                id="edc-selector"
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={63}
                placeholder="e.g. google"
                value={selector}
                onChange={(e) => {
                  setSelector(e.target.value);
                  if (fieldError) setFieldError(null);
                }}
                className="h-9 w-44 rounded-full border border-brand-200 bg-white px-4 text-[14px] text-[#18181a] outline-none placeholder:text-[#6d6b80] focus:border-primary"
              />
            </div>
            {fieldError && (
              <p id="edc-error" className="mt-2 text-center text-[14px] text-error">
                {fieldError}
              </p>
            )}
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {hero.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex items-center gap-2 text-[16px] font-semibold text-primary hover:text-primary-hover"
              >
                {l.label}
                <ArrowIcon className="size-[18px]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {state.kind !== "idle" && (
        <section
          ref={resultsRef}
          id="email-results"
          aria-label="Email DNS results"
          className="scroll-mt-24 bg-white pt-10 pb-6 md:pt-20"
        >
          <div className="mx-auto w-full max-w-[1100px] px-4 md:px-10">
            <Results state={state} />
          </div>
        </section>
      )}
    </>
  );
}

/* ── Results ─────────────────────────────────────────────────────────────── */

function Results({ state }: { state: Exclude<State, { kind: "idle" }> }) {
  if (state.kind === "loading")
    return (
      <div className="space-y-3" aria-busy="true">
        <h2 className="text-[24px] leading-8 font-semibold tracking-[-0.12px] text-[#18181a]">Email DNS check</h2>
        <p className="flex items-center gap-2 text-[16px] text-black/75">
          <Spinner className="size-4" />
          Checking {state.domain}…
        </p>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-6 animate-pulse rounded bg-[#eceef6]" style={{ width: `${88 - i * 6}%` }} />
        ))}
      </div>
    );
  if (state.kind === "error")
    return (
      <div className="rounded-2xl border border-black/10 p-5 md:p-6">
        <p className="text-[18px] leading-[26px] font-semibold text-[#18181a] [overflow-wrap:anywhere]">
          We couldn&apos;t check {state.domain}
        </p>
        <p className="mt-2 text-[16px] leading-6 text-[#18181a]">{state.message}</p>
      </div>
    );

  const r = state.result;
  const mx = mxSummary(r.mx);
  const spf = spfSummary(r.spf);
  const dkim = dkimSummary(r.dkim);
  const dmarc = dmarcSummary(r.dmarc);
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-[24px] leading-8 font-semibold tracking-[-0.12px] text-[#18181a] [overflow-wrap:anywhere]">
          Email DNS check for {r.domain}
        </h2>
        <p className="text-[16px] text-black/75">
          Checked: {new Date(r.checkedAt).toISOString().slice(0, 16).replace("T", " ")} UTC
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["MX", mx],
          ["SPF", spf],
          ["DKIM", dkim],
          ["DMARC", dmarc],
        ].map(([label, s]) => {
          const sum = s as Summary;
          return (
            <div key={label as string} className="rounded-2xl border border-black/10 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[18px] leading-[26px] font-semibold text-[#18181a]">{label as string}</p>
                <Pill tone={sum.tone} />
              </div>
              <p className="mt-2 text-[14px] leading-5 text-black/75">{sum.text}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <Section title="MX records" defaultOpen>
          <MxDetail mx={r.mx} />
        </Section>
        <Section title="SPF record" defaultOpen>
          <SpfDetail spf={r.spf} />
        </Section>
        <Section title="DMARC policy" defaultOpen>
          <DmarcDetail dmarc={r.dmarc} />
        </Section>
        <Section title="DKIM selectors" defaultOpen last>
          <DkimDetail dkim={r.dkim} domain={r.domain} />
        </Section>
      </div>
    </div>
  );
}

type Summary = { tone: Tone; text: string };

function mxSummary(mx: MxResult): Summary {
  if (mx.status === "ok")
    return { tone: "good", text: `${mx.records.length} mail server${mx.records.length === 1 ? "" : "s"} found.` };
  if (mx.status === "nullMx") return { tone: "warn", text: "Null MX: this domain says it accepts no email." };
  if (mx.status === "error") return { tone: "bad", text: "The lookup failed. Try again." };
  return { tone: "bad", text: "No MX records, so the domain can't receive email normally." };
}
function spfSummary(spf: SpfResult): Summary {
  if (spf.status === "none") return { tone: "bad", text: "No SPF record found." };
  if (spf.status === "multiple") return { tone: "bad", text: `${spf.records.length} SPF records: SPF fails (permerror).` };
  if (spf.status === "error") return { tone: "bad", text: "The lookup failed. Try again." };
  if (spf.lookups > 10) return { tone: "bad", text: `${spf.lookups} DNS lookups: over the limit of 10.` };
  if (spf.warnings.length) return { tone: "warn", text: `Valid, with ${spf.warnings.length} warning${spf.warnings.length === 1 ? "" : "s"}.` };
  return { tone: "good", text: `Valid, ${spf.lookups} of 10 DNS lookups used.` };
}
function dkimSummary(dkim: DkimSelectorResult[]): Summary {
  const found = dkim.filter((d) => d.status === "found");
  if (found.length)
    return { tone: "good", text: `Key found for ${found.map((d) => d.selector).join(", ")}.` };
  if (dkim.some((d) => d.status === "revoked")) return { tone: "warn", text: "Only revoked (empty) keys found." };
  return { tone: "warn", text: "No key on the common selectors. Add yours to check it." };
}
function dmarcSummary(d: DmarcResult): Summary {
  if (d.status === "none") return { tone: "bad", text: "No DMARC record found." };
  if (d.status === "multiple") return { tone: "bad", text: "More than one record: DMARC is ignored." };
  if (d.status === "error") return { tone: "bad", text: "The lookup failed. Try again." };
  if (d.status === "invalid") return { tone: "bad", text: "The policy value is not valid." };
  if (d.policy === "reject") return { tone: "good", text: "p=reject: failing mail is refused." };
  if (d.policy === "quarantine") return { tone: "good", text: "p=quarantine: failing mail goes to spam." };
  return { tone: "warn", text: "p=none: monitoring only, no protection yet." };
}

function MxDetail({ mx }: { mx: MxResult }) {
  if (mx.status === "error") return <Note>The DNS lookup failed. Try again in a minute.</Note>;
  if (mx.status === "none")
    return <Note>No MX records. Mail to this domain can&apos;t be delivered normally. Add the MX records your email provider gives you.</Note>;
  if (mx.status === "nullMx")
    return <Note>This domain publishes a null MX (priority 0, &quot;.&quot;), which says on purpose that it accepts no email.</Note>;
  return (
    <Table
      head={["Priority", "Mail server"]}
      rows={mx.records.map((m) => [String(m.priority), m.host])}
    />
  );
}

const QUAL: Record<string, string> = { "+": "Pass", "": "Pass", "-": "Fail", "~": "Softfail", "?": "Neutral" };
const MECH: Record<string, string> = {
  include: "Uses this domain's SPF record (1 lookup, plus its own)",
  a: "Servers in the A/AAAA records (1 lookup)",
  mx: "Servers in the MX records (1 lookup)",
  ptr: "Reverse-DNS match (1 lookup, do not use)",
  exists: "Passes if this name exists (1 lookup)",
  redirect: "Use this domain's SPF record instead (1 lookup)",
  ip4: "IPv4 address or range",
  ip6: "IPv6 address or range",
  all: "Everything not matched above",
  exp: "Explanation text for failures",
};

function SpfDetail({ spf }: { spf: SpfResult }) {
  if (spf.status === "error") return <Note>The DNS lookup failed. Try again in a minute.</Note>;
  if (spf.status === "none")
    return (
      <Note>
        No SPF record (a TXT record starting with v=spf1) on this domain. Receivers can&apos;t tell which servers may send as it. Publish one that
        includes every service you send from, ending in ~all or -all.
      </Note>
    );
  return (
    <div className="space-y-4">
      {spf.records.map((rec, i) => (
        <Code key={i}>{rec}</Code>
      ))}
      {spf.status === "ok" && (
        <>
          <Table
            head={["Result", "Mechanism", "Value", "What it means"]}
            rows={spf.terms.map((t) => [
              t.raw.includes("=") ? "–" : QUAL[t.qualifier],
              t.name,
              t.value || "–",
              MECH[t.name] ?? "Modifier",
            ])}
          />
          <p className={cn("text-[16px] leading-6", spf.lookups > 10 ? "font-semibold text-error" : "text-[#18181a]")}>
            DNS lookups: {spf.lookups}
            {spf.lookupsIncomplete ? "+" : ""} of 10
            {spf.lookupsIncomplete ? " (part of the record could not be followed, so the real count may be higher)" : ""}
          </p>
        </>
      )}
      <Warnings items={spf.warnings} />
    </div>
  );
}

function DmarcDetail({ dmarc }: { dmarc: DmarcResult }) {
  if (dmarc.status === "error") return <Note>The DNS lookup failed. Try again in a minute.</Note>;
  if (dmarc.status === "none")
    return (
      <Note>
        No DMARC record. Receivers get no instructions for mail that fails SPF and DKIM, and you get no reports. Start with a TXT record at
        _dmarc.yourdomain such as v=DMARC1; p=none; rua=mailto:you@yourdomain, then tighten it.
      </Note>
    );
  const t = dmarc.tags;
  const verdict =
    dmarc.policy === "reject"
      ? "Mail that fails DMARC is rejected. This is the strongest protection against people spoofing your domain."
      : dmarc.policy === "quarantine"
        ? "Mail that fails DMARC goes to the spam folder. Move to p=reject when you are confident all your mail passes."
        : "Monitoring only: mail that fails DMARC is still delivered. Good for collecting reports, but it does not stop spoofing.";
  return (
    <div className="space-y-4">
      {dmarc.record && <Code>{dmarc.record}</Code>}
      {dmarc.status === "ok" && <p className="text-[16px] leading-6 text-[#18181a]">{verdict}</p>}
      <Rows
        rows={[
          ["Found at", `${dmarc.foundAt ?? "–"}${dmarc.inherited ? " (inherited from the parent domain)" : ""}`],
          ["Policy (p)", t.p ?? "not set (read as none)"],
          ["Subdomain policy (sp)", t.sp ?? (t.p ? `not set (follows p=${t.p})` : "not set")],
          ["Aggregate reports (rua)", t.rua ?? "not set"],
          ["Percentage (pct)", t.pct ?? "not set (100)"],
          ...(t.t ? ([["Test mode (t)", t.t]] as [string, string][]) : []),
          ...(t.np ? ([["Non-existent subdomains (np)", t.np]] as [string, string][]) : []),
          ["Alignment (adkim / aspf)", `${t.adkim ?? "r"} / ${t.aspf ?? "r"}`],
        ]}
      />
      <Warnings items={dmarc.warnings} />
    </div>
  );
}

function DkimDetail({ dkim, domain }: { dkim: DkimSelectorResult[]; domain: string }) {
  const label: Record<DkimSelectorResult["status"], string> = {
    found: "Found",
    revoked: "Revoked (empty key)",
    none: "Not found",
    error: "Lookup failed",
  };
  return (
    <div className="space-y-4">
      <Table
        head={["Selector", "Status", "Key"]}
        rows={dkim.map((d) => [
          `${d.selector}._domainkey.${domain}`,
          label[d.status],
          d.status === "found"
            ? `${d.keyType?.toUpperCase() ?? "RSA"}${d.bits ? `, ${d.bits}-bit` : ""}${d.cname ? ` (via ${d.cname})` : ""}`
            : "–",
        ])}
      />
      {dkim.some((d) => d.status === "found" && d.keyType === "rsa" && d.bits && d.bits < 2048) && (
        <Warnings items={["A 1024-bit RSA key is in use. If your provider offers 2048-bit keys, switch to one."]} />
      )}
      <p className="text-[14px] leading-5 text-black/60">
        DNS can&apos;t list every selector a domain uses. If yours isn&apos;t here, find s= in the DKIM-Signature header of a message you sent and enter
        it above.
      </p>
    </div>
  );
}

/* ── Pieces (as /whois-lookup) ───────────────────────────────────────────── */

function Pill({ tone }: { tone: Tone }) {
  const text = tone === "good" ? "OK" : tone === "warn" ? "Check" : "Fix";
  return (
    <span
      className={cn(
        "rounded-md px-2 py-0.5 text-[12px] leading-5 font-semibold tracking-wide uppercase",
        tone === "good" && "bg-[#e7f6ec] text-[#0f7a3d]",
        tone === "warn" && "bg-[#fff4e0] text-[#8a5300]",
        tone === "bad" && "bg-[#fdecec] text-[#b42318]",
      )}
    >
      {text}
    </span>
  );
}

function Warnings({ items }: { items: readonly string[] }) {
  if (!items.length) return null;
  return (
    <ul className="space-y-2">
      {items.map((w) => (
        <li key={w} className="rounded-xl bg-[#fff8eb] px-4 py-3 text-[15px] leading-6 text-[#18181a]">
          {w}
        </li>
      ))}
    </ul>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="text-[16px] leading-6 text-[#18181a]">{children}</p>;
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-[#f5f6ff] px-4 py-3 text-[14px] leading-6 break-all whitespace-pre-wrap text-[#18181a]">
      <code>{children}</code>
    </pre>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] border-collapse text-left text-[15px] leading-6 text-[#18181a]">
        <thead>
          <tr className="border-b border-black/10">
            {head.map((h) => (
              <th key={h} scope="col" className="py-2 pr-4 text-[14px] font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-black/5 last:border-b-0">
              {r.map((c, j) => (
                <td key={j} className="py-2 pr-4 align-top break-all">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({
  title,
  defaultOpen = false,
  last = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  last?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = `edc-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <div className={cn("py-5", !last && "border-b border-black/10")}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-4 text-left text-[18px] leading-[26px] font-semibold text-[#18181a]"
        >
          {title}
          <span aria-hidden className="text-[22px] leading-none font-normal">
            {open ? "–" : "+"}
          </span>
        </button>
      </h3>
      {open && (
        <div id={id} className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="grid grid-cols-1 gap-y-1 sm:grid-cols-[minmax(140px,40%)_1fr] sm:gap-x-4 sm:gap-y-3 md:grid-cols-[245px_1fr]">
      {rows.map(([k, v], i) => (
        <div key={k} className="contents">
          <dt className={cn("text-[14px] leading-5 font-semibold text-[#18181a] sm:mt-0 sm:pt-0.5", i > 0 && "mt-3")}>{k}</dt>
          <dd className="min-w-0 text-[16px] leading-6 break-words text-[#18181a]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── Icons ───────────────────────────────────────────────────────────────── */

const st = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...st}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...st} strokeWidth={2.2}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function Spinner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("animate-spin", className)} aria-hidden>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
