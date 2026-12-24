import { pingWaitlist, waitlistConfigured } from "@/lib/waitlist";

/** Daily Vercel Cron call so the Supabase free project never counts as inactive. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  if (!waitlistConfigured()) return Response.json({ ok: false }, { status: 503 });
  const ok = await pingWaitlist();
  return Response.json({ ok }, { status: ok ? 200 : 502 });
}
