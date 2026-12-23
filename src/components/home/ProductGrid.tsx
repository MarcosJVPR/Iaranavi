"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HOME_GRID } from "@/content/home";
import { useLang } from "@/lib/i18n";
import { useSite, type Cut } from "@/lib/site";

/** Light product grid with a women/men switch, under the opening. */
export function ProductGrid() {
  const { t, pick } = useLang();
  const { setCut } = useSite();
  const [cut, setLocalCut] = useState<Cut>("w");

  return (
    <section className="pgrid">
      <p className="pgintro">
        {t(
          "Turtleneck. Ye'kwana basketry relief, tone on tone. A gold seal and a hidden red line.",
          "Cuello de morrocoy. Relieve de cestería ye'kwana, tono sobre tono. Un sello dorado y una línea roja escondida.",
        )}
      </p>
      <div className="pgtabs" role="tablist">
        {(["w", "m"] as const).map((c) => (
          <button key={c} role="tab" aria-selected={cut === c} className={cut === c ? "on" : undefined} onClick={() => setLocalCut(c)}>
            {c === "w" ? t("Women", "Mujer") : t("Men", "Hombre")}
          </button>
        ))}
      </div>
      <div className="pgcells">
        {HOME_GRID[cut].map((tile) => (
          <Link key={cut + tile.src} href="/huehanna" className="pgcell" onClick={() => setCut(cut)}>
            <div className={tile.fit === "contain" ? "pgimg fit" : "pgimg"}>
              <Image
                src={tile.src}
                alt=""
                fill
                sizes="(max-width:820px) 50vw, 25vw"
                style={{ objectFit: tile.fit ?? "cover", objectPosition: "50% 35%" }}
              />
            </div>
            <b>{pick(tile.title)}</b>
            <span>{pick(tile.detail)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
