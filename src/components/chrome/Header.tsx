"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

export function Header({ solid, onMenu }: { solid: boolean; onMenu: () => void }) {
  const { t, lang, toggleLang } = useLang();
  const { toast } = useSite();
  return (
    <header id="hd" className={solid ? "solid" : undefined}>
      <div className="hl">
        <button className="ib" id="mb" onClick={onMenu}>
          {t("Menu", "Menú")}
        </button>
      </div>
      <Link className="logo" href="/" aria-label="IARANAVI">
        <i aria-hidden="true" />
      </Link>
      <div className="hr">
        <button className="ib" id="lg" aria-label="Language" onClick={toggleLang}>
          {lang === "es" ? "EN" : "ES"}
        </button>
        <button
          className="ib bag"
          id="bagb"
          onClick={() => toast(t("The bag opens with the presale", "La bolsa se abre con la preventa"))}
        >
          <span>
            <span>{t("Bag", "Bolsa")}</span>
            <b>0</b>
          </span>
        </button>
      </div>
    </header>
  );
}
