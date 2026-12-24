import { confirmWaitlist, UUID_RE, waitlistConfigured } from "@/lib/waitlist";

/** Double opt-in: the link in the confirmation email lands here, then on the product page. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";
  let result = "error";
  if (waitlistConfigured() && UUID_RE.test(token)) {
    result = (await confirmWaitlist(token)) ? "ok" : "used";
  }
  return Response.redirect(new URL(`/huehanna?lista=${result}#buyp`, url), 303);
}
