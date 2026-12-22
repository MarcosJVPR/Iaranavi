"use client";

import { useLang } from "@/lib/i18n";

/** Small caption pill naming the film or photo planned for this spot. */
export function Shot({ en, es }: { en: string; es: string }) {
  const { t } = useLang();
  return <div className="shot">{t(en, es)}</div>;
}
