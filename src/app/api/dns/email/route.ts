import { NextResponse } from "next/server";
import { checkEmailDns, parseSelector } from "@/lib/dns/email-auth";
import { parseHostname } from "@/lib/dns/propagation";
import { clientKey, rateLimit } from "@/lib/domains/provider";

/**
 * Email DNS check: GET /api/dns/email?domain=example.com&selector=google
 *
 * MX, SPF (with the RFC 7208 lookup count), DMARC and DKIM for the common
 * selectors plus the one given. Every query goes to two fixed public
 * resolvers (lib/dns/email-auth.ts) — the caller picks the name, never the
 * server. Rate limited on its own scope like the propagation checker: one
 * check is ~15–40 queries to resolvers that are not ours.
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Whole-request budget; single queries time out sooner (2.5s × 2 resolvers). */
const OVERALL_TIMEOUT_MS = 15_000;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const rawDomain = (params.get("domain") ?? "").slice(0, 300);
  const parsed = parseHostname(rawDomain);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: "invalid", reason: parsed.message }, { status: 400 });
  }
  const sel = parseSelector((params.get("selector") ?? "").slice(0, 100));
  if (!sel.ok) {
    return NextResponse.json({ ok: false, error: "invalid", reason: sel.message }, { status: 400 });
  }

  const limit = rateLimit(clientKey(request, "email-dns"));
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "rateLimited", retryAfter: limit.retryAfterSeconds },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  try {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const result = await Promise.race([
      checkEmailDns(parsed.name, sel.selector),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), OVERALL_TIMEOUT_MS);
      }),
    ]).finally(() => clearTimeout(timer));
    return NextResponse.json({ ok: true, result }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ ok: false, error: "failed" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
