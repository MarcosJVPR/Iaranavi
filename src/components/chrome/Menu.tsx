"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();
  return (
    <nav id="menu" aria-label="Main" className={open ? "on" : undefined}>
      <button className="ib x" id="mx" onClick={onClose}>
        {t("Close", "Cerrar")}
      </button>
      <Link href="/" onClick={onClose}>{t("Home", "Inicio")}</Link>
      <Link href="/huehanna" onClick={onClose}>Huehanna</Link>
      <Link href="/leyenda" onClick={onClose}>{t("The legend", "La leyenda")}</Link>
      <Link href="/casa" onClick={onClose}>{t("Ättä", "Ättä")}</Link>
      <small>{t("Madrid · Stories of the Watunna", "Madrid · Historias del Watunna")}</small>
    </nav>
  );
}
