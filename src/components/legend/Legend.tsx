"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Segmented } from "@/components/Segmented";
import { SplitText } from "@/components/motion/SplitText";
import { TextLink } from "@/components/TextLink";
import { useLang, type Lang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

const SCENES = [
  { en: "Before there were people, there was an *egg of stone*.", es: "Antes de que hubiera gente, hubo un *huevo de piedra*." },
  { en: "Inside, those not yet born were *singing*.", es: "Dentro, los que aún no habían nacido *cantaban*." },
  { en: "Odosha wanted to *break it*.", es: "Odosha quería *romperlo*." },
  { en: "Wanadi hid it high on a *mountain*.", es: "Wanadi lo escondió en lo alto de una *montaña*." },
  { en: "It will open when the world *is good*.", es: "Se abrirá cuando el mundo *sea bueno*." },
] as const;

/** Stage colour behind the painting for each scene. */
const STAGE_BG = ["#151515", "#17140c", "#1d0c0e", "#111612", "#1a160c"];

const LANG_BUTTON = { color: "var(--iv)", borderColor: "#57524a" };

/**
 * The Watunna story told in five scenes. The painted backdrop stays pinned and
 * reframes itself (zoom, light) as each scene reaches the middle of the screen.
 */
export function Legend() {
  const { t, lang, setLang } = useLang();
  const { toast } = useSite();
  const [scene, setScene] = useState(0);
  const scenes = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setScene(Number((e.target as HTMLElement).dataset.s))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    scenes.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const chooseLang = (v: Lang | "yk") => {
    if (v === "yk") toast(t("Ye'kwana translation coming", "Traducción ye'kwana en camino"));
    else setLang(v);
  };

  return (
    <div className="leg">
      <div className="stage" id="stage" aria-hidden="true" data-s={scene} style={{ background: STAGE_BG[scene] }}>
        <Image className="lgbg" src="/media/fondo-leyenda.jpg" alt="" fill sizes="100vw" />
        <div className="lgtint" />
      </div>
      <div className="scenes">
        {SCENES.map((s, i) => (
          <div
            key={i}
            className="scene"
            data-s={i}
            ref={(el) => {
              scenes.current[i] = el;
            }}
          >
            {i === 0 && <div className="n">{t("From the Watunna · story pending ye'kwana review", "Del Watunna · relato pendiente de validar con los ye'kwana")}</div>}
            <SplitText en={s.en} es={s.es} />
            {i === SCENES.length - 1 && (
              <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginTop: 30, alignItems: "center" }}>
                <TextLink href="/huehanna" en="See Huehanna" es="Ver Huehanna" />
                <Segmented<Lang | "yk">
                  id="leglang"
                  style={{ margin: 0 }}
                  buttonStyle={LANG_BUTTON}
                  value={lang}
                  onChange={chooseLang}
                  options={[
                    { value: "en", label: "English" },
                    { value: "es", label: "Español" },
                    { value: "yk", label: "Ye'kwana" },
                  ]}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
