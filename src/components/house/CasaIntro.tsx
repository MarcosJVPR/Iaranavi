"use client";

import { Kinetic } from "@/components/motion/Kinetic";
import { Shot } from "@/components/Shot";
import { useLang } from "@/lib/i18n";

export function CasaIntro() {
  const { t } = useLang();
  return (
    <>
      <div style={{ position: "relative" }}>
        <Kinetic en="Ättä" es="Ättä" style={{ fontSize: "clamp(48px,10vw,128px)" }} />
        <p className="sub" style={{ animationDelay: ".6s" }}>
          {t("The ye'kwana roundhouse · name to confirm with the community", "La casa redonda ye'kwana · nombre por confirmar con la comunidad")}
        </p>
      </div>
      <Shot en="Film 10 · Madrid at night, studio, hands with the piece" es="Vídeo 10 · Madrid de noche, taller, manos con la pieza" />
    </>
  );
}
