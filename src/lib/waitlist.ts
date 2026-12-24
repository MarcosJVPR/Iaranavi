import "server-only";

/** Server-side access to the Supabase `waitlist` table over its REST API. */

const URL_ENV = process.env.SUPABASE_URL;
const KEY_ENV = process.env.SUPABASE_SECRET_KEY;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function waitlistConfigured(): boolean {
  return Boolean(URL_ENV && KEY_ENV);
}

function headers(extra: Record<string, string> = {}): HeadersInit {
  const key = KEY_ENV as string;
  const h: Record<string, string> = { apikey: key, "Content-Type": "application/json", ...extra };
  // Legacy service_role keys are JWTs and also go in Authorization; new sb_secret_ keys go in apikey only.
  if (key.startsWith("eyJ")) h.Authorization = `Bearer ${key}`;
  return h;
}

function endpoint(query = ""): string {
  return `${(URL_ENV as string).replace(/\/$/, "")}/rest/v1/waitlist${query}`;
}

/** Adds an email. An address already on the list is left as it is. */
export async function addToWaitlist(entry: { email: string; locale: "es" | "en"; consentText: string }): Promise<boolean> {
  const res = await fetch(endpoint("?on_conflict=email"), {
    method: "POST",
    headers: headers({ Prefer: "resolution=ignore-duplicates,return=minimal" }),
    body: JSON.stringify({ email: entry.email, locale: entry.locale, consent_text: entry.consentText }),
    cache: "no-store",
  });
  return res.ok;
}

/** Marks a pending entry as confirmed (double opt-in link). */
export async function confirmWaitlist(token: string): Promise<boolean> {
  const res = await fetch(endpoint(`?confirm_token=eq.${token}&status=eq.pending`), {
    method: "PATCH",
    headers: headers({ Prefer: "return=representation" }),
    body: JSON.stringify({ status: "confirmed", confirmed_at: new Date().toISOString() }),
    cache: "no-store",
  });
  if (!res.ok) return false;
  const rows = (await res.json()) as unknown[];
  return rows.length > 0;
}

/** Cheap read that counts as project activity. */
export async function pingWaitlist(): Promise<boolean> {
  const res = await fetch(endpoint("?select=id&limit=1"), { headers: headers(), cache: "no-store" });
  return res.ok;
}
