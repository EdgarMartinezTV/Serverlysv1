import { NextResponse } from "next/server";
import { clientKey } from "@/lib/domains/provider";
import { check, type Window } from "@/lib/leads/core/rate-limit";
import { log } from "@/lib/leads/core/observability";

/**
 * POST /api/bio-subscribe  { email, company? }
 *
 * The "Subscribe" bar on Edgar's link-in-bio page (~/Desktop/bio link, a
 * static page hosted elsewhere, 2026-12-22). Adds the address to the Resend
 * audience "Bio link subscribers", so the list lives in Resend and can be
 * emailed from Broadcasts. The page is static, so the key has to live here.
 *
 * Cross-origin on purpose: the bio page is on another origin (or opened as a
 * file), so CORS is open. Nothing sensitive comes back, only { ok }.
 * Abuse controls: a honeypot field (`company`, answered with a quiet 200), a
 * small body cap, and per-address + instance-wide rate limits.
 *
 * Env: BIO_RESEND_API_KEY (Resend key that can write contacts: full access),
 * BIO_RESEND_AUDIENCE_ID (81f0754e-4577-4ef9-ac14-3f4a8299c71c).
 */
export const dynamic = "force-dynamic";

const BY_ADDRESS: Window = { limit: 5, windowMs: 10 * 60_000 };
const GLOBAL: Window = { limit: 120, windowMs: 10 * 60_000 };
const MAX_BODY_BYTES = 2_048;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

function reply(body: Record<string, unknown>, status = 200, extra?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { ...CORS, ...extra } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY_BYTES) return reply({ ok: false, reason: "too_large" }, 413);

  const own = check(clientKey(request, "bio-subscribe"), BY_ADDRESS);
  const all = check("bio-subscribe:global", GLOBAL);
  const limited = !own.ok ? own : !all.ok ? all : null;
  if (limited) {
    log.warn("rate_limited", { workflow: "bio_subscribe", error: own.ok ? "global" : "by_address" });
    return reply({ ok: false, reason: "rate_limited" }, 429, { "Retry-After": String(limited.retryAfterSeconds) });
  }

  let body: { email?: unknown; company?: unknown };
  try {
    body = JSON.parse((await request.text()).slice(0, MAX_BODY_BYTES));
  } catch {
    return reply({ ok: false, reason: "malformed" }, 400);
  }

  if (typeof body.company === "string" && body.company.trim()) {
    log.warn("form_lead_dropped", { workflow: "bio_subscribe", error: "honeypot" });
    return reply({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  if (!EMAIL.test(email)) return reply({ ok: false, reason: "invalid_email" }, 400);

  const key = process.env.BIO_RESEND_API_KEY;
  const audience = process.env.BIO_RESEND_AUDIENCE_ID;
  if (!key || !audience) {
    log.error("bio_subscribe_unconfigured", { workflow: "bio_subscribe" });
    return reply({ ok: false, reason: "unavailable" }, 503);
  }

  try {
    const res = await fetch(`https://api.resend.com/audiences/${encodeURIComponent(audience)}/contacts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, unsubscribed: false }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      log.error("bio_subscribe_failed", { workflow: "bio_subscribe", error: `resend_${res.status}` });
      return reply({ ok: false, reason: "unavailable" }, 502);
    }
  } catch {
    log.error("bio_subscribe_failed", { workflow: "bio_subscribe", error: "network" });
    return reply({ ok: false, reason: "unavailable" }, 502);
  }

  log.info("bio_subscribed", { workflow: "bio_subscribe", ok: true });
  return reply({ ok: true });
}
