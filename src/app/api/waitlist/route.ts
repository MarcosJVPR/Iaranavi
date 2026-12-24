import { WAITLIST_CONSENT } from "@/content/waitlist";
import { getLegalOwner } from "@/lib/legal";
import { addToWaitlist, EMAIL_RE, waitlistConfigured } from "@/lib/waitlist";

const MIN_FILL_MS = 2500;
const MAX_FILL_MS = 24 * 60 * 60 * 1000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Small per-instance throttle by client address. */
function throttled(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  // No sign-ups until the privacy page can be published with the owner details.
  if (!waitlistConfigured() || !getLegalOwner()) return Response.json({ ok: false }, { status: 503 });
  if (!sameOrigin(request)) return Response.json({ ok: false }, { status: 403 });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (throttled(ip)) return Response.json({ ok: false, error: "rate" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Bots: hidden field filled in, or the form sent too fast or from a stale page. Answer as if it worked.
  const elapsed = Date.now() - Number(body.t);
  if (body.web || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return Response.json({ ok: true });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const locale = body.locale === "es" ? "es" : "en";
  if (email.length > 254 || !EMAIL_RE.test(email)) return Response.json({ ok: false, error: "email" }, { status: 400 });
  if (body.consent !== true) return Response.json({ ok: false, error: "consent" }, { status: 400 });

  const saved = await addToWaitlist({ email, locale, consentText: WAITLIST_CONSENT[locale] });
  // Same answer whether the address was new or already listed.
  return saved ? Response.json({ ok: true }) : Response.json({ ok: false }, { status: 502 });
}
