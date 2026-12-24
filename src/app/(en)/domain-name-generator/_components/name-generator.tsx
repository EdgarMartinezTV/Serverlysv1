"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { checkDomains } from "@/lib/domains/client";
import type { Tld } from "@/data/tlds";
import { PATTERN_LABEL, generate, keywords, type Pattern } from "./generate";

/**
 * /domain-name-generator's hero and idea list. Hero as /whois-lookup
 * (lavender band, pill input, round arrow button); ideas come from the
 * deterministic engine in ./generate.ts, entirely in the browser. Each idea
 * links to /domain-name-results?domain=name.tld (the domain search's own URL
 * shape), and "Check" asks the existing /api/domains/check for that one name
 * — user-triggered and rate limited there, so nothing is checked in bulk.
 * Extensions and prices are the live WHMCS list (lib/domains/pricing).
 */

const PAGE = 48;
type Avail = "checking" | "available" | "registered" | "unknown" | "limited";

export function NameGenerator({
  hero,
  tlds,
}: {
  hero: { title: string; lede: string; placeholder: string };
  tlds: readonly Tld[];
}) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [tld, setTld] = useState(() => (tlds.some((t) => t.tld === ".com") ? ".com" : (tlds[0]?.tld ?? ".com")));
  const [filter, setFilter] = useState<Pattern | "all">("all");
  const [shown, setShown] = useState(PAGE);
  const [avail, setAvail] = useState<Record<string, Avail>>({});
  const [fieldError, setFieldError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLElement>(null);
  const aborts = useRef(new Set<AbortController>());

  const ideas = useMemo(() => generate(query), [query]);
  const counts = useMemo(() => {
    const c: Partial<Record<Pattern, number>> = {};
    for (const i of ideas) c[i.pattern] = (c[i.pattern] ?? 0) + 1;
    return c;
  }, [ideas]);
  const list = filter === "all" ? ideas : ideas.filter((i) => i.pattern === filter);
  const price = tlds.find((t) => t.tld === tld)?.price;

  useEffect(() => {
    const set = aborts.current;
    return () => set.forEach((a) => a.abort());
  }, []);

  const run = (raw: string, scroll = true) => {
    const words = keywords(raw);
    if (!words.length) return setFieldError("Enter a keyword of at least two letters, like bakery or green clean.");
    setFieldError(null);
    setQuery(words.join(" "));
    setFilter("all");
    setShown(PAGE);
    const url = new URL(window.location.href);
    url.searchParams.set("keyword", words.join(" "));
    url.hash = "name-ideas";
    window.history.replaceState(null, "", url);
    if (scroll) requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("keyword");
    if (k) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL on arrival
      setInput(k);
      run(k, Boolean(window.location.hash));
    }
  }, []);

  const check = async (domain: string) => {
    setAvail((a) => ({ ...a, [domain]: "checking" }));
    const ac = new AbortController();
    aborts.current.add(ac);
    const ext = domain.slice(domain.indexOf("."));
    const r = await checkDomains(domain, ac.signal, [ext]);
    aborts.current.delete(ac);
    if (ac.signal.aborted) return;
    let next: Avail = "unknown";
    if (r.ok) {
      const hit = r.data.results.find((x) => x.domain === domain) ?? r.data.results[0];
      if (hit?.status === "available") next = "available";
      else if (hit?.status === "registered") next = "registered";
    } else if (r.error.kind === "rate_limited") next = "limited";
    setAvail((a) => ({ ...a, [domain]: next }));
  };

  return (
    <>
      <section
        aria-labelledby="dng-hero-heading"
        className="bg-[#f5f6ff] px-4 pt-12 pb-14 md:px-10 md:pt-[88px] md:pb-[60px]"
      >
        <div className="mx-auto flex max-w-[1050px] flex-col items-center text-center">
          <h1
            id="dng-hero-heading"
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
              run(input);
            }}
            className="mt-12 w-full max-w-[600px]"
          >
            <div
              className={cn(
                "flex h-[52px] items-center gap-3 rounded-full border-2 bg-white pr-2 pl-5 shadow-[0_0_0_4px_rgba(0,0,255,0.08)] transition-colors focus-within:border-primary",
                fieldError ? "border-error-fill" : "border-brand-200",
              )}
            >
              <SparkIcon className="size-5 shrink-0 text-[#36344d]" />
              <label htmlFor="dng-keyword" className="sr-only">
                Keywords
              </label>
              <input
                id="dng-keyword"
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={60}
                placeholder={hero.placeholder}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (fieldError) setFieldError(null);
                }}
                aria-invalid={fieldError ? true : undefined}
                aria-describedby={fieldError ? "dng-error" : undefined}
                className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#18181a] outline-none placeholder:text-[#6d6b80]"
              />
              <button
                type="submit"
                aria-label="Generate names"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover"
              >
                <ArrowIcon className="size-4" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[14px] text-[#36344d]">
              <label htmlFor="dng-tld">Extension</label>
              <select
                id="dng-tld"
                value={tld}
                onChange={(e) => setTld(e.target.value)}
                className="h-9 rounded-full border border-brand-200 bg-white px-4 text-[14px] text-[#18181a] outline-none focus:border-primary"
              >
                {tlds.map((t) => (
                  <option key={t.tld} value={t.tld}>
                    {t.tld} — ${t.price.toFixed(2)}/yr
                  </option>
                ))}
              </select>
            </div>
            {fieldError && (
              <p id="dng-error" className="mt-2 text-center text-[14px] text-error">
                {fieldError}
              </p>
            )}
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2">
            <Link href="/domain-name" className="inline-flex items-center gap-2 text-[16px] font-semibold text-primary hover:text-primary-hover">
              Domain name search
              <ArrowIcon className="size-[18px]" />
            </Link>
            <Link href="/whois-lookup" className="inline-flex items-center gap-2 text-[16px] font-semibold text-primary hover:text-primary-hover">
              WHOIS lookup
              <ArrowIcon className="size-[18px]" />
            </Link>
          </div>
        </div>
      </section>

      {query && (
        <section ref={resultsRef} id="name-ideas" aria-label="Domain name ideas" className="scroll-mt-24 bg-white pt-10 pb-6 md:pt-20">
          <div className="mx-auto w-full max-w-[1440px] px-4 md:px-10 xl:px-20">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="text-[24px] leading-8 font-semibold tracking-[-0.12px] text-[#18181a] [overflow-wrap:anywhere]">
                {ideas.length} name ideas for “{query}”
              </h2>
              {price !== undefined && (
                <p className="text-[16px] text-black/75">
                  {tld} from ${price.toFixed(2)}/yr for the first year
                </p>
              )}
            </div>

            <div role="group" aria-label="Name style" className="mt-6 flex flex-wrap gap-2">
              {(["all", ...(Object.keys(PATTERN_LABEL) as Pattern[])] as const).map((p) => {
                const n = p === "all" ? ideas.length : (counts[p] ?? 0);
                if (!n) return null;
                return (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={filter === p}
                    onClick={() => {
                      setFilter(p);
                      setShown(PAGE);
                    }}
                    className={cn(
                      "h-9 rounded-full border px-4 text-[14px] font-semibold transition-colors",
                      filter === p ? "border-primary bg-primary text-white" : "border-black/10 text-[#18181a] hover:border-primary",
                    )}
                  >
                    {p === "all" ? "All" : PATTERN_LABEL[p]} ({n})
                  </button>
                );
              })}
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {list.slice(0, shown).map((idea) => {
                const domain = `${idea.name}${tld}`;
                const a = avail[domain];
                return (
                  <li key={idea.name} className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 p-4">
                    <div className="min-w-0">
                      <Link
                        href={`/domain-name-results?domain=${encodeURIComponent(domain)}`}
                        className="block text-[17px] leading-6 font-semibold text-[#18181a] [overflow-wrap:anywhere] hover:text-primary"
                      >
                        {idea.name}
                        <span className="text-primary">{tld}</span>
                      </Link>
                      <p
                        className={cn(
                          "mt-0.5 text-[13px] leading-5",
                          a === "available" ? "font-semibold text-[#0f7a3d]" : a === "registered" ? "text-[#b42318]" : "text-black/60",
                        )}
                        aria-live="polite"
                      >
                        {a === "available"
                          ? "Available"
                          : a === "registered"
                            ? "Taken"
                            : a === "checking"
                              ? "Checking…"
                              : a === "limited"
                                ? "Too many checks, wait a minute"
                                : a === "unknown"
                                  ? "Couldn't check, try search"
                                  : PATTERN_LABEL[idea.pattern]}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {a !== "available" && a !== "registered" && (
                        <button
                          type="button"
                          onClick={() => void check(domain)}
                          disabled={a === "checking"}
                          className="h-9 rounded-xl border border-primary px-3 text-[14px] font-semibold text-primary transition-colors hover:bg-brand-50 disabled:opacity-60"
                        >
                          Check
                        </button>
                      )}
                      <Link
                        href={`/domain-name-results?domain=${encodeURIComponent(domain)}`}
                        aria-label={`Search ${domain}`}
                        className="grid size-9 place-items-center rounded-xl bg-primary text-white transition-colors hover:bg-primary-hover"
                      >
                        <ArrowIcon className="size-4" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>

            {list.length > shown && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShown((s) => s + PAGE)}
                  className="flex h-12 items-center justify-center rounded-xl border border-primary px-6 text-[16px] font-semibold text-primary transition-colors hover:bg-brand-50"
                >
                  Show more ideas
                </button>
              </div>
            )}
            <p className="mt-6 text-[14px] leading-5 text-black/60">
              Ideas are generated from patterns, not checked in advance. Press Check for a live registry answer, or open a name to see every
              extension and its price. Before you settle on a name, make sure nobody holds a trademark on it.
            </p>
          </div>
        </section>
      )}
    </>
  );
}

const st = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function SparkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...st}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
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
