"use client";

import Image from "next/image";
import { SplitText } from "@/components/motion/SplitText";
import { TextLink } from "@/components/TextLink";
import { useLang } from "@/lib/i18n";

/** Door from the clothes to the story: painted backdrop, one line, link to the legend. */
export function LegendEntry() {
  const { t } = useLang();
  return (
    <section className="film legentry">
      <Image className="bg" src="/media/fondo-leyenda.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover", filter: "brightness(.55)" }} />
      <div className="wrap">
        <p className="note" style={{ color: "#d6cfbf", margin: "0 0 14px" }}>{t("The legend", "La leyenda")}</p>
        <SplitText en="Huehanna are the first people of the *Watunna*." es="Huehanna son los primeros del *Watunna*." />
        <div style={{ marginTop: 28 }}>
          <TextLink href="/leyenda" en="Watch Episode 1" es="Ver el Episodio 1" />
        </div>
      </div>
    </section>
  );
}
