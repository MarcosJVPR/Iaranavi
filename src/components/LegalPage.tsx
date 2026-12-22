"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";

/** Legal text page, with the text in each language. */
export function LegalPage({ en, es }: { en: ReactNode; es: ReactNode }) {
  const { lang } = useLang();
  return (
    <section className="legal">
      <div className="in">{lang === "es" ? es : en}</div>
    </section>
  );
}
