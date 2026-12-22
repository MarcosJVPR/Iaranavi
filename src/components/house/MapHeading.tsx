"use client";

import { Up } from "@/components/motion/Up";
import { useLang } from "@/lib/i18n";

export function MapHeading() {
  const { t } = useLang();
  return (
    <>
      <Up as="h2">{t("Where the ye'kwana live", "Dónde viven los ye'kwana")}</Up>
      <Up as="p" className="lead muted">
        {t("The Caura jungle in southern Venezuela, and the mining around it.", "La selva del Caura, al sur de Venezuela, y la minería que la rodea.")}
      </Up>
    </>
  );
}
