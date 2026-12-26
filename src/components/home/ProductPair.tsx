"use client";

import Image from "next/image";
import Link from "next/link";
import { HOME_PAIR } from "@/content/home";
import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

/** The two cuts side by side with price, on the light ground. */
export function ProductPair() {
  const { t, pick } = useLang();
  const { setCut } = useSite();
  return (
    <section className="ppair">
      <h2>Huehanna</h2>
      <p className="ppintro">{t("Turtleneck. Numbered, one of 150.", "Cuello de morrocoy. Numerado, uno de 150.")}</p>
      <div className="ppcells">
        {HOME_PAIR.map((p) => (
          <Link key={p.cut} href="/huehanna" className="ppcell" onClick={() => setCut(p.cut)}>
            <div className="ppimg">
              <Image src={p.src} alt="" fill sizes="(max-width:820px) 50vw, 420px" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
              <span>{pick(p.label)}</span>
            </div>
            <b>Huehanna</b>
            <span className="ppcol">{pick(p.colour)}</span>
            {p.price && <span className="pppr">{pick(p.price)}</span>}
            <span className="ppsel">{t("Choose size", "Elegir talla")}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
