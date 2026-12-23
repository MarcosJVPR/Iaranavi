"use client";

import Image from "next/image";
import Link from "next/link";
import { usePinProgress } from "@/hooks/usePinProgress";
import { useLang } from "@/lib/i18n";

const STEPS = [
  { title: ["It arrives in an oval box.", "Llega en una caja oval."], note: ["Black, the bird blind-embossed.", "Negra, con el pájaro en relieve ciego."] },
  { title: ["Inside, a quartz stone.", "Dentro, una piedra de cuarzo."], note: ["Open quartz, your number engraved.", "Cuarzo abierto, con tu número grabado."] },
  { title: ["And the legend, printed.", "Y la leyenda, impresa."], note: ["The story of Huehanna, from the Watunna.", "La historia de Huehanna, del Watunna."] },
] as const;

/** Pinned section: the box opens, then the stone, then the printed legend card, as you scroll. */
export function Unboxing() {
  const { t, pick } = useLang();
  const [ref, step] = usePinProgress<HTMLElement>(4);
  const opened = step >= 1;
  const card = step >= 2;

  return (
    <section id="box" className="pin" ref={ref}>
      <div className="pin-in">
        <div className="bxs" aria-hidden="true">
          <Image
            id="bxlid"
            src="/media/box-closed.jpg"
            alt=""
            fill
            sizes="520px"
            style={{ opacity: opened ? 0 : 1, transform: opened ? "scale(.96)" : "none" }}
          />
          <Image
            id="bxegg"
            src="/media/box-open.jpg"
            alt=""
            fill
            sizes="520px"
            style={{ opacity: opened ? 1 : 0, transform: opened ? "none" : "scale(1.04)" }}
          />
          <Image
            id="bxcard"
            src="/media/box-card.jpg"
            alt=""
            width={864}
            height={1158}
            sizes="270px"
            style={{ opacity: card ? 1 : 0, transform: card ? "translateY(0) rotate(-4deg)" : "translateY(30px) rotate(-4deg)" }}
          />
        </div>
        <div className="t">
          {STEPS.map((s, i) => (
            <div key={i} className={step === i ? "step on" : "step"}>
              <p>{pick(s.title)}</p>
              <span className="note">{pick(s.note)}</span>
            </div>
          ))}
          <div className={step === 3 ? "step on" : "step"}>
            <p>{t("Piece 023 of 150.", "Pieza 023 de 150.")}</p>
            <Link
              className="ulink"
              href="/huehanna"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {t("Reserve", "Reservar")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
