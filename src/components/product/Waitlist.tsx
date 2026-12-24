"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WAITLIST_CONSENT, WAITLIST_OPEN } from "@/content/waitlist";
import { useLang } from "@/lib/i18n";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type State = "idle" | "sending" | "done";

/** Presale waitlist: email, consent box and a hidden field for bots. Saved through /api/waitlist. */
export function Waitlist() {
  const { t, lang } = useLang();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
    const result = new URLSearchParams(window.location.search).get("lista");
    const texts: Record<string, [string, string]> = {
      ok: ["Confirmed. We will let you know when the presale opens.", "Confirmado. Te avisaremos cuando abra la preventa."],
      used: ["This link was already used or has expired.", "Este enlace ya se usó o ha caducado."],
      error: ["We could not confirm it. Try the link again later.", "No hemos podido confirmarlo. Prueba el enlace más tarde."],
    };
    const text = result ? texts[result] : undefined;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the confirmation result from the URL, browser only
    if (text) setMessage(t(text[0], text[1]));
  }, [t]);

  if (!WAITLIST_OPEN) {
    return (
      <p className="note" id="wlmsg" style={{ margin: "12px 0 8px" }}>
        {t("The waitlist opens soon.", "La lista de espera abre pronto.")}
      </p>
    );
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const value = email.trim();
    if (!EMAIL.test(value)) {
      setMessage(t("Check the email address.", "Revisa el correo."));
      (e.currentTarget.elements.namedItem("email") as HTMLInputElement | null)?.focus();
      return;
    }
    if (!consent) {
      setMessage(t("Tick the box to get the email.", "Marca la casilla para recibir el aviso."));
      return;
    }
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, consent, locale: lang, web: honeypot, t: openedAt.current }),
      });
      if (res.ok) {
        setState("done");
        setEmail("");
        setConsent(false);
        setMessage(t("You are on the list. We will write when the presale opens.", "Ya estás en la lista. Te escribiremos cuando abra la preventa."));
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setState("idle");
      setMessage(
        data.error === "email"
          ? t("Check the email address.", "Revisa el correo.")
          : data.error === "rate"
            ? t("Too many tries. Wait a few minutes.", "Demasiados intentos. Espera unos minutos.")
            : t("It did not go through. Try again in a moment.", "No se ha podido guardar. Prueba de nuevo en un momento."),
      );
    } catch {
      setState("idle");
      setMessage(t("No connection. Try again in a moment.", "Sin conexión. Prueba de nuevo en un momento."));
    }
  };

  return (
    <>
      <form className="wl" id="wl" noValidate onSubmit={submit} hidden={state === "done"}>
        <input
          id="wlmail"
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder={t("Email", "Correo")}
          aria-label={t("Email", "Correo")}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          name="web"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }}
        />
        <button type="submit" disabled={state === "sending"}>
          {t("Notify me", "Avisadme")}
        </button>
      </form>
      {state !== "done" && (
        <label className="note wlc">
          <input type="checkbox" id="wlok" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            {WAITLIST_CONSENT[lang]}{" "}
            {t("Controller: IARANAVI. Purpose: the presale notice.", "Responsable: IARANAVI. Finalidad: el aviso de la preventa.")}{" "}
            <Link href="/privacidad">{t("Privacy", "Privacidad")}</Link>
          </span>
        </label>
      )}
      <p className="note" id="wlmsg" role="status" aria-live="polite">
        {message}
      </p>
    </>
  );
}
