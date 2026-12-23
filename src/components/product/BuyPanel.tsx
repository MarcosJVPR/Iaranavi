"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Segmented } from "@/components/Segmented";
import { EDITION_SIZE, pad3, PRESALE_OPENS, SIZES, TAKEN_NUMBERS, type Size } from "@/content/product";
import { useCountdown } from "@/hooks/useCountdown";
import { useLang } from "@/lib/i18n";
import { useSite, type Cut } from "@/lib/site";


/** Product details and presale controls: cut, size, numbered piece, countdown and waitlist. */
export function BuyPanel() {
  const { t, lang } = useLang();
  const { cut, setCut } = useSite();
  const [size, setSize] = useState<Size>("M");
  const [numberMode, setNumberMode] = useState<"next" | "pick">("next");
  const [number, setNumber] = useState<number | null>(null);
  const left = useCountdown(PRESALE_OPENS);

  const free = useMemo(() => {
    const list: number[] = [];
    for (let i = 1; i <= EDITION_SIZE; i++) if (!TAKEN_NUMBERS.has(i)) list.push(i);
    return list;
  }, []);

  const units = lang === "es" ? ["días", "horas", "min", "seg"] : ["days", "hours", "min", "sec"];
  const clock = left ? [left.days, left.hours, left.minutes, left.seconds] : [0, 0, 0, 0];

  return (
    <div className="info" id="buyp">
      <p className="note" style={{ margin: 0 }}>{t("Drop 1 · From the Watunna", "Drop 1 · Del Watunna")}</p>
      <h2 style={{ margin: "4px 0 2px" }}>Huehanna</h2>
      <div className="count">
        <b id="num">000</b>
        <span className="muted">{t("of 150 reserved", "de 150 reservadas")}</span>
      </div>
      <div className="meter">
        <i id="met" style={{ width: "2%" }} />
      </div>
      <p className="price">245 €</p>

      <div className="lbl">{t("Cut", "Corte")}</div>
      <Segmented<Cut>
        id="cut"
        value={cut}
        onChange={setCut}
        options={[
          { value: "m", label: t("Men", "Hombre") },
          { value: "w", label: t("Women", "Mujer") },
        ]}
      />

      <div className="lbl">{t("Size", "Talla")}</div>
      <Segmented<Size> id="size" value={size} onChange={setSize} options={SIZES.map((s) => ({ value: s, label: s }))} />

      <div className="lbl">{t("Your number", "Tu número")}</div>
      <Segmented
        id="numode"
        value={numberMode}
        onChange={(m) => {
          setNumberMode(m);
          if (m === "next") setNumber(null);
        }}
        options={[
          { value: "next", label: t("The next one", "El siguiente") },
          { value: "pick", label: t("Choose from those left", "Elegir entre los que quedan") },
        ]}
      />
      <div id="nums" hidden={numberMode !== "pick"}>
        {numberMode === "pick" &&
          free.map((n) => (
            <button key={n} aria-pressed={number === n} onClick={() => setNumber(n)}>
              {pad3(n)}
            </button>
          ))}
      </div>

      <div className="lbl">{t("Presale opens in", "La preventa abre en")}</div>
      <div className="cd" id="cd">
        {clock.map((v, i) => (
          <div key={units[i]}>
            <b>{String(v).padStart(2, "0")}</b>
            <span>{units[i]}</span>
          </div>
        ))}
      </div>
      <p className="note" style={{ margin: 0 }}>{t("7 June to 4 July 2027", "Del 7 de junio al 4 de julio de 2027")}</p>

      <Waitlist />

      <p className="note">
        <span>
          {t(
            "At opening: full payment. Estimated delivery mid-November 2027.",
            "Al abrir: pago completo. Entrega estimada a mediados de noviembre de 2027.",
          )}
        </span>{" "}
        <Link href="/envios">{t("Shipping and returns", "Envíos y devoluciones")}</Link>
      </p>
      <details open>
        <summary>{t("The piece", "La pieza")}</summary>
        <p>
          {t(
            "Turtleneck. Ye'kwana basketry relief, tone on tone. A gold seal and a hidden red line.",
            "Cuello morrocoy. Relieve de cestería ye'kwana, tono sobre tono. Un sello dorado y una línea roja escondida.",
          )}
        </p>
      </details>
      <details>
        <summary>{t("The fabric", "El tejido")}</summary>
        <p>{t("70% smartcel sensitive, 30% silk. 12 gauge. Knitted in Portugal.", "70 % smartcel sensitive, 30 % seda. Galga 12. Tejido en Portugal.")}</p>
      </details>
      <details>
        <summary>{t("The 5%", "El 5 %")}</summary>
        <p>{t("Each piece gives 5% to ye'kwana organisations. We publish the receipts.", "Cada pieza dona un 5 % a organizaciones ye'kwana. Publicamos los recibos.")}</p>
      </details>
    </div>
  );
}

/** Waitlist line under the countdown. */
function Waitlist() {
  const { t } = useLang();
  return (
    <p className="note" id="wlmsg" style={{ margin: "12px 0 8px" }}>
      {t("The waitlist opens soon.", "La lista de espera abre pronto.")}
    </p>
  );
}
