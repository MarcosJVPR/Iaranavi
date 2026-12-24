/** Consent wording shown next to the waitlist box and stored with each entry. */
export const WAITLIST_CONSENT = {
  en: "I agree to get an email when the presale opens. I can unsubscribe at any time.",
  es: "Acepto recibir un aviso cuando abra la preventa. Puedo darme de baja en cualquier momento.",
} as const;

/** The form shows only when this is set at build time (Vercel env var NEXT_PUBLIC_WAITLIST_OPEN=1). */
export const WAITLIST_OPEN = process.env.NEXT_PUBLIC_WAITLIST_OPEN === "1";
