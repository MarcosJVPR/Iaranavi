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
        <button className="ib" id="mb" aria-label={t("Menu", "Menú")} onClick={onMenu}>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 7h18M3 12h18M3 17h18" />
          </svg>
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
          aria-label={t("Bag", "Bolsa")}
          id="bagb"
          onClick={() => toast(t("The bag opens with the presale", "La bolsa se abre con la preventa"))}
        >
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 8h14l-1 13H6z" />
            <path d="M9 10V6a3 3 0 0 1 6 0v4" />
          </svg>
          <span className="sr">{t("Bag", "Bolsa")}</span>
        </button>
      </div>
    </header>
  );
}
