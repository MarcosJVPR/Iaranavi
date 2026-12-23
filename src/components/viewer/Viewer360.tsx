"use client";

import { useEffect, useRef, useState } from "react";
import { BASE_SIZE, TAGS, VIEWER_SIZES } from "./data";
import type { ModelId } from "./garment";
import { createViewerStage, type CameraView, type ViewerStage } from "./scene";
import styles from "./Viewer360.module.css";

const VIEWS: { view: CameraView; label: string }[] = [
  { view: "F", label: "Frente" },
  { view: "L", label: "Lado" },
  { view: "B", label: "Espalda" },
  { view: "D", label: "Detalle" },
];

export interface Viewer360Props {
  /** Fill the parent and show only the stage (product page). */
  embed?: boolean;
  model: ModelId;
  onModelChange: (m: ModelId) => void;
  size: number;
  onSizeChange: (i: number) => void;
}

/** Interactive 3D sweater: drag to turn, pinch or wheel to zoom, preset views, size and labels. */
export function Viewer360Stage({ embed, model, onModelChange, size, onSizeChange }: Viewer360Props) {
  const stageRef = useRef<HTMLElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const viewer = useRef<ViewerStage | null>(null);
  const [loading, setLoading] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [tagsOn, setTagsOn] = useState(true);

  useEffect(() => {
    const stage = stageRef.current, tags = tagsRef.current;
    if (!stage || !tags) return;
    const v = createViewerStage(stage, tags, {
      onReady: () => setLoading(false),
      onAutoRotateStop: () => setAutoRotate(false),
    });
    viewer.current = v;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with the user's motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAutoRotate(false);
    return () => {
      viewer.current = null;
      v.dispose();
    };
  }, []);

  // Building a model blocks for a moment: show the message first, then build.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loading message before the heavy build
    setLoading(true);
    let timer: ReturnType<typeof setTimeout>;
    const raf = requestAnimationFrame(() => {
      timer = setTimeout(() => viewer.current?.show(model), 30);
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [model]);

  useEffect(() => {
    viewer.current?.setSize(size);
  }, [size, model]);
  useEffect(() => {
    viewer.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);
  useEffect(() => {
    viewer.current?.setTagsVisible(tagsOn);
  }, [tagsOn]);

  const goTo = (view: CameraView) => {
    setAutoRotate(false);
    viewer.current?.go(view);
  };

  return (
    <section ref={stageRef} className={embed ? `${styles.stage} ${styles.embed}` : styles.stage} aria-label="Visor 3D de Huehanna">
      <div className={styles.tags} ref={tagsRef}>
        {TAGS[model].map((t) => (
          <div key={t.text} className={t.left ? `${styles.tag} ${styles.left}` : styles.tag}>
            <i />
            <span>{t.text}</span>
          </div>
        ))}
      </div>
      <div className={styles.load} style={{ display: loading ? "grid" : "none" }}>
        Tejiendo el modelo…
      </div>
      <div className={styles.top}>
        <div className={`${styles.seg} ${styles.sizes}`} role="group" aria-label="Talla">
          {VIEWER_SIZES.map((s, i) => (
            <button key={s} aria-pressed={i === size} onClick={() => onSizeChange(i)}>
              {s}
            </button>
          ))}
        </div>
        <button aria-pressed={tagsOn} onClick={() => setTagsOn(!tagsOn)}>
          Etiquetas
        </button>
      </div>
      <div className={styles.bar}>
        <div className={styles.seg} role="group" aria-label="Modelo">
          <button aria-pressed={model === "M"} onClick={() => onModelChange("M")}>
            Hombre
          </button>
          <button aria-pressed={model === "W"} onClick={() => onModelChange("W")}>
            Mujer
          </button>
        </div>
        {VIEWS.map((b) => (
          <button key={b.view} onClick={() => goTo(b.view)}>
            {b.label}
          </button>
        ))}
        <button aria-pressed={autoRotate} onClick={() => setAutoRotate(!autoRotate)}>
          Girar sola
        </button>
      </div>
    </section>
  );
}

/** Stage only, holding its own state: used inside the product page. */
export function Viewer360({ embed }: { embed?: boolean }) {
  const [model, setModel] = useState<ModelId>("M");
  const [size, setSize] = useState(BASE_SIZE);
  return <Viewer360Stage embed={embed} model={model} onModelChange={setModel} size={size} onSizeChange={setSize} />;
}
