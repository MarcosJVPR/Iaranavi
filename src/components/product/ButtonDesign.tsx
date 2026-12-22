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
              {t("The drawing: a walking bird over engraved lines, double rim.", "El dibujo: un ave caminando sobre líneas grabadas, doble borde.")}
            </figcaption>
          </Up>
          <Up as="figure" className="dk">
            <Image src="/media/boton-disc.png" alt="" width={505} height={505} sizes="280px" style={{ height: "auto" }} />
            <figcaption>{t("In gold brass. Men only, on the wearer's left.", "En latón dorado. Solo en el hombre, a su izquierda.")}</figcaption>
          </Up>
        </div>
      </div>
    </section>
  );
}
