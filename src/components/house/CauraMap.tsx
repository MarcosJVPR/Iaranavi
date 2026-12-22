"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FIG_SIZE, MAP_PINS, type MapLayer } from "@/content/map";
import { useInView } from "@/hooks/useInView";
import { useLang } from "@/lib/i18n";
import { MapSheet } from "./MapSheet";

type Toggle = Exclude<MapLayer, "rio">;
const TOGGLES: { layer: Toggle; label: readonly [string, string] }[] = [
  { layer: "terr", label: ["Territory", "Territorio"] },
  { layer: "mine", label: ["Mining", "Minería"] },
  { layer: "fauna", label: ["Wildlife", "Fauna"] },
  { layer: "ley", label: ["Legend", "Leyenda"] },
];


/**
 * Painted map of the Caura laid flat in 3D. When it scrolls into view the
 * figures stand up like a pop-up book; layers can be switched off and each
 * figure opens a card.
 */
export function CauraMap() {
  const { t, pick } = useLang();
  const [ref, inView] = useInView<HTMLDivElement>();
  const [layers, setLayers] = useState<Record<Toggle, boolean>>({ terr: true, mine: true, fauna: true, ley: true });
  const [delays, setDelays] = useState(() => MAP_PINS.map((_, i) => i * 0.12));
  const [open, setOpen] = useState<number | null>(null);
  const [tilt, setTilt] = useState(0);
  const centred = useRef(false);

  // On narrow screens the map is wider than the screen: start in the middle.
  useEffect(() => {
    const el = ref.current;
    if (el && !centred.current && window.innerWidth < 700) {
      centred.current = true;
      requestAnimationFrame(() => (el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2));
    }
  }, [ref]);

  const toggle = (layer: Toggle) => {
    setLayers((l) => ({ ...l, [layer]: !l[layer] }));
    // Figures of that layer rise or fold one after another.
    let j = 0;
    setDelays((d) => d.map((v, i) => (MAP_PINS[i].layer === layer ? j++ * 0.08 : v)));
  };
  const isOn = (layer: MapLayer) => layer === "rio" || layers[layer];

  return (
    <>
      <div className="seg pl" id="layers">
        {TOGGLES.map((b) => (
          <button key={b.layer} aria-pressed={layers[b.layer]} onClick={() => toggle(b.layer)}>
            {pick(b.label)}
          </button>
        ))}
      </div>
      <div
        className={inView ? "pmap in" : "pmap"}
        id="map"
        ref={ref}
        style={{ "--rz": `${tilt}deg` } as CSSProperties}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setTilt(Number((((e.clientX - r.left) / r.width - 0.5) * -8).toFixed(2)));
        }}
        onPointerLeave={() => setTilt(0)}
      >
        <div className="plane" id="plane">
          <svg className="base" viewBox="0 0 1000 760" role="img" aria-label="Map">
            <defs>
              <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <rect width="14" height="14" fill="#BF1932" opacity=".08" />
                <path d="M0 0v14" stroke="#BF1932" strokeWidth="1.5" opacity=".45" />
              </pattern>
              <clipPath id="mclip">
                <rect width="1000" height="760" rx="18" />
              </clipPath>
            </defs>
            <image href="/media/mapa-pintado.jpg" width="1000" height="760" preserveAspectRatio="xMidYMid slice" clipPath="url(#mclip)" />
            <rect width="1000" height="760" rx="18" fill="#0b120d" opacity=".18" />
            <g className={layers.mine ? "ly" : "ly off"}>
              <path d="M700 230 C800 200 960 230 985 300 L985 640 C900 600 780 560 720 470 C680 400 660 300 700 230 Z" fill="url(#hatch)" />
              <text x="760" y="300" fill="#f19aa5" fontSize="22" style={{ fontFamily: "var(--f-sans)" }}>
                {t("Mining arc", "Arco minero")}
              </text>
            </g>
            <g className={layers.terr ? "ly" : "ly off"}>
              <path
                d="M300 360 C380 300 620 300 720 360 C820 430 760 640 560 690 C400 720 250 640 240 520 C235 450 250 400 300 360 Z"
                fill="#C9A24A"
                opacity=".14"
              />
              <path
                d="M300 360 C380 300 620 300 720 360 C820 430 760 640 560 690 C400 720 250 640 240 520 C235 450 250 400 300 360 Z"
                fill="none"
                stroke="#C9A24A"
                strokeWidth="2.5"
                strokeDasharray="10 8"
              />
              <text x="300" y="660" fill="#ecd08a" fontSize="26" style={{ fontFamily: "var(--f-display)" }}>
                {t("Ye'kwana land", "Tierra ye'kwana")}
              </text>
            </g>
            <text x="30" y="740" fill="#9f998c" fontSize="18" style={{ fontFamily: "var(--f-sans)" }}>
              {t("Schematic, not to scale. Approximate zones.", "Esquemático, no a escala. Zonas aproximadas.")}
            </text>
          </svg>
          <div id="figs">
            {MAP_PINS.map((f, i) => (
              <div
                key={f.key}
                className={["fig", isOn(f.layer) && "up", inView && "in"].filter(Boolean).join(" ")}
                style={{ left: `${f.x}%`, top: `${f.y}%`, "--w": `${f.w.toFixed(1)}%`, "--d": `${delays[i].toFixed(2)}s` } as CSSProperties}
              >
                <span className="sh" />
                <button aria-label={f.title[0]} onClick={() => setOpen(i)}>
                  <Image src={`/media/fig-${f.key}.png`} alt="" width={FIG_SIZE[f.key][0]} height={FIG_SIZE[f.key][1]} sizes="160px" loading="eager" draggable={false} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="note">{t("Tap a figure. On a phone, slide the map.", "Toca una figura. En el móvil, desliza el mapa.")}</p>
      <MapSheet pin={open === null ? null : MAP_PINS[open]} onClose={() => setOpen(null)} />
    </>
  );
}
