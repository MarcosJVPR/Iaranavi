"use client";

import Link from "next/link";
import { WAITLIST_OPEN } from "@/content/waitlist";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  return (
    <footer>
      <div className="huge">
        {/* eslint-disable-next-line @next/next/no-img-element -- vector logo, nothing to optimise */}
        <img src="/media/logo/iaranavi-logo-dorado.svg" alt="IARANAVI" />
      </div>
      <div className="fcols">
        <div>
          <h4>IARANAVI</h4>
          <Link href="/huehanna">Huehanna</Link>
          <Link href="/leyenda">{t("The legend", "La leyenda")}</Link>
          <Link href="/casa">{t("Ättä", "Ättä")}</Link>
        </div>
        <div>
          <h4>{t("Help", "Ayuda")}</h4>
          <Link href="/casa">{t("Receipts", "Recibos")}</Link>
          <Link href="/huehanna">{t("Care", "Cuidados")}</Link>
          {WAITLIST_OPEN && <Link href="/privacidad">{t("Legal and privacy", "Aviso legal y privacidad")}</Link>}
        </div>
        <div>
          <h4>{t("News", "Novedades")}</h4>
          <p style={{ margin: 0, color: "#8d877b" }}>{t("Presale dates and new pieces.", "Fechas de preventa y nuevas piezas.")}</p>
        </div>
      </div>
      <div className="fbase">
        <span>Madrid</span>
      </div>
    </footer>
  );
}
