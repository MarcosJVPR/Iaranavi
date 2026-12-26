"use client";

import Image from "next/image";
import { Up } from "@/components/motion/Up";
import { useLang } from "@/lib/i18n";

export function ButtonDesign() {
  const { t } = useLang();
  return (
    <section className="band btnd">
      <div className="wrap">
        <Up as="h2">{t("The button", "El botón")}</Up>
        <div className="btng">
          <Up as="figure">
            <Image src="/media/boton-diseno.png" alt="" width={700} height={700} sizes="280px" style={{ height: "auto" }} />
            <figcaption>
              {t("The drawing: the paují walking, crest curled, inside a ring.", "El dibujo: el paují caminando, con la cresta rizada, dentro de un aro.")}
            </figcaption>
          </Up>
          <Up as="figure" className="dk">
            <Image src="/media/boton-disc.png" alt="" width={700} height={700} sizes="280px" style={{ height: "auto" }} />
            <figcaption>{t("White quartz, light bronze ring. Men only, on the wearer's left.", "Cuarzo blanco y aro de bronce claro. Solo en el hombre, a su izquierda.")}</figcaption>
          </Up>
        </div>
      </div>
    </section>
  );
}
