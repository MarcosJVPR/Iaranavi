"use client";

import { Up } from "@/components/motion/Up";
import { useLang } from "@/lib/i18n";

/** Short statement under the ättä film. */
export function AttaWords() {
  const { t } = useLang();
  return (
    <section className="attawords">
      <Up as="p" className="aw1">
        {t(
          "The ye'kwana are losing their land. Illegal mining invades it, poisons their rivers and kills those who defend it.",
          "El pueblo ye'kwana pierde su tierra. La minería ilegal la invade, envenena sus ríos y mata a quienes la defienden.",
        )}
      </Up>
      <i className="redline" aria-hidden="true" />
      <Up as="h2" className="aw2">
        {t("We must sow the gold.", "Hay que sembrar el oro.")}
      </Up>
      <Up as="p" className="aw3">
        {t("5% of every piece goes to ye'kwana organisations.", "El 5 % de cada pieza va a organizaciones ye'kwana.")}
      </Up>
    </section>
  );
}
