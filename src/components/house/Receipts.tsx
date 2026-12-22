"use client";

import Image from "next/image";
import { Up } from "@/components/motion/Up";
import { Shot } from "@/components/Shot";
import { useLang } from "@/lib/i18n";

/** Where the 5% goes, and the permission behind the names and patterns. */
export function Receipts() {
  const { t } = useLang();
  return (
    <section className="split">
      <div className="txt">
        <Up as="h2">{t("The receipts", "Los recibos")}</Up>
        <Up as="p" className="lead">
          {t(
            "5% of every piece goes to ye'kwana organisations. Every transfer will be published here.",
            "El 5 % de cada pieza va a organizaciones ye'kwana. Aquí publicaremos cada transferencia.",
          )}
        </Up>
        <Up as="h2" style={{ marginTop: 36 }}>
          {t("The permission", "El permiso")}
        </Up>
        <Up as="p" className="lead">
          {t(
            "Names and patterns are used with signed permission and payment to the community.",
            "Los nombres y los dibujos se usan con permiso firmado y pago a la comunidad.",
          )}
        </Up>
      </div>
      <div className="film">
        <Image
          className="bg drift"
          src="/media/tejido-macro.jpg"
          alt=""
          fill
          sizes="(max-width:820px) 100vw, 50vw"
          style={{ objectFit: "cover", filter: "brightness(1.1)" }}
        />
        <Shot en="Still · signed document, hands, no faces" es="Foto · documento firmado, manos, sin caras" />
      </div>
    </section>
  );
}
