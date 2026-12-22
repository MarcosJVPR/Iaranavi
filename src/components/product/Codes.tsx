"use client";

import Image from "next/image";
import { Up } from "@/components/motion/Up";
import { useLang } from "@/lib/i18n";

/** The three brand codes every piece carries. */
export function Codes() {
  const { t } = useLang();
  return (
    <section className="band">
      <div className="wrap">
        <Up as="h2">{t("Three codes", "Tres códigos")}</Up>
        <div className="codes">
          <Up>
            <Image
              src="/media/boton-front.png"
              alt=""
              width={72}
              height={72}
              style={{ objectFit: "contain", marginBottom: 10, display: "block", filter: "drop-shadow(0 4px 6px rgba(0,0,0,.2))" }}
            />
            <h3>{t("The bird", "El ave")}</h3>
            <p className="muted">{t("A gold brass seal, engraved.", "Un sello de latón dorado, grabado.")}</p>
          </Up>
          <Up>
            <svg viewBox="0 0 64 64">
              <rect x="4" y="31" width="56" height="2" fill="#BF1932" />
            </svg>
            <h3>{t("The red line", "La línea roja")}</h3>
            <p className="muted">{t("Macaw red, inside the collar.", "Rojo guacamaya, dentro del cuello.")}</p>
          </Up>
          <Up>
            <Image
              src="/media/tejido-macro.jpg"
              alt=""
              width={64}
              height={64}
              style={{ objectFit: "cover", objectPosition: "30% 30%", marginBottom: 14, display: "block" }}
            />
            <h3>{t("The relief", "El relieve")}</h3>
            <p className="muted">{t("Ye'kwana basketry, with their permission.", "Cestería ye'kwana, con su permiso.")}</p>
          </Up>
        </div>
      </div>
    </section>
  );
}
