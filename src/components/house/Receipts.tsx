"use client";

import Image from "next/image";
import { Up } from "@/components/motion/Up";
import { useLang } from "@/lib/i18n";

/** Where the 5% goes. */
export function Receipts() {
  const { t } = useLang();
  return (
    <section className="split">
      <div className="txt">
        <Up as="h2">{t("The receipts", "Los recibos")}</Up>
        <Up as="p" className="lead">
          {t("Every transfer will be published here.", "Aquí publicaremos cada transferencia.")}
        </Up>
      </div>
      <div className="film">
        <Image
          className="bg drift"
          src="/media/tepuy/punto-boton-II.jpg"
          alt=""
          fill
          sizes="(max-width:820px) 100vw, 50vw"
          style={{ objectFit: "cover", filter: "brightness(1.1)" }}
        />
      </div>
    </section>
  );
}
