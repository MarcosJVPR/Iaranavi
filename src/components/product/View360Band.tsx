"use client";

import dynamic from "next/dynamic";
import { Up } from "@/components/motion/Up";
import { useInView } from "@/hooks/useInView";
import { useLang } from "@/lib/i18n";

// three.js only loads in the browser, and only when the viewer comes close to the screen.
const Viewer360 = dynamic(() => import("@/components/viewer/Viewer360").then((m) => m.Viewer360), { ssr: false });

export function View360Band() {
  const { t } = useLang();
  const [ref, near] = useInView<HTMLDivElement>(0);
  return (
    <section className="band v360">
      <div className="wrap">
        <Up as="h2">{t("Huehanna in 360°", "Huehanna en 360°")}</Up>
        <Up as="p" className="muted">
          {t("Turn it with your finger. Men and women, front and back.", "Gíralo con el dedo. Hombre y mujer, por delante y por detrás.")}
        </Up>
        <Up className="v360f">
          <div ref={ref} style={{ position: "absolute", inset: 0 }}>
            {near && <Viewer360 embed />}
          </div>
        </Up>
        <p className="note">
          {t(
            "Provisional 3D model, built from the tech pack. The real piece will be photographed in 360° with the sample.",
            "Modelo 3D provisional, hecho con el tech pack. La pieza real se fotografiará en 360° con la muestra.",
          )}
        </p>
      </div>
    </section>
  );
}
