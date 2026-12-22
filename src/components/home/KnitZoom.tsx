"use client";

import Image from "next/image";
import { usePinProgress } from "@/hooks/usePinProgress";
import { useLang } from "@/lib/i18n";

const STEPS = [
  { title: ["Huehanna.", "Huehanna."], detail: ["Turtleneck, gold seal, red line.", "Cuello morrocoy, sello dorado, línea roja."] },
  { title: ["Ye'kwana basketry relief.", "Relieve de cestería ye'kwana."], detail: ["Tone on tone, 12 gauge", "Tono sobre tono, galga 12"] },
  { title: ["Smartcel and silk.", "Smartcel y seda."], detail: ["70% smartcel sensitive, 30% silk", "70 % smartcel sensitive, 30 % seda"] },
] as const;

/** Pinned section: scrolling zooms from the sweater into the knit while three captions change. */
export function KnitZoom() {
  const { pick } = useLang();
  const [ref, step] = usePinProgress<HTMLElement>(STEPS.length);
  return (
    <section id="zoom" className="pin" ref={ref}>
      <div className="pin-in">
        <div className="zg zA">
          <Image src="/media/m-front.jpg" alt="Huehanna, men" fill sizes="100vw" priority />
        </div>
        <div className="zg zB">
          <Image src="/media/tejido-macro.jpg" alt="" fill sizes="100vw" />
        </div>
        <div className="bar">
          <i />
        </div>
        {STEPS.map((s, i) => (
          <div key={i} className={i === step ? "step cap on" : "step cap"}>
            <p>{pick(s.title)}</p>
            <span>{pick(s.detail)}</span>
          </div>
        ))}
        <p className="aiw">
          {pick(["Reference image made with AI. The final photo will be of the real sample.", "Imagen de referencia generada con IA. La foto final será de la muestra real."])}
        </p>
      </div>
    </section>
  );
}
