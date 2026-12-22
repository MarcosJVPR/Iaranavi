"use client";

import Link from "next/link";
import { useRef } from "react";
import { Up } from "@/components/motion/Up";
import { FILMS } from "@/content/films";
import { useLang } from "@/lib/i18n";

/** Horizontal, snap-scrolling strip of upcoming short films. */
export function FilmStrip() {
  const { t, pick } = useLang();
  const strip = useRef<HTMLDivElement>(null);

  const step = (dir: number) => {
    const s = strip.current;
    const first = s?.firstElementChild as HTMLElement | null;
    if (s && first) s.scrollBy({ left: dir * (first.clientWidth + 14), behavior: "smooth" });
  };

  return (
    <section className="dark" style={{ padding: "clamp(56px,8vw,110px) 0 clamp(40px,6vw,80px)" }}>
      <div className="wrap" style={{ padding: "0 max(5vw,16px)" }}>
        <Up as="h2">{t("Films", "Películas")}</Up>
      </div>
      <div className="snav">
        <button id="sp" aria-label="Previous" onClick={() => step(-1)}>←</button>
        <button id="sn" aria-label="Next" onClick={() => step(1)}>→</button>
      </div>
      <div className="strip" id="strip" ref={strip}>
        {FILMS.map((f) => (
          <Link key={f.image} className="film" href="/huehanna">
            <svg className="bg drift" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice">
              <image href={f.image} width="400" height="700" preserveAspectRatio={`${f.align ?? "xMidYMid"} slice`} />
              <rect width="400" height="700" fill="url(#vg)" />
            </svg>
            <div className="sweep" />
            <span className="play" aria-hidden="true" />
            <p className="note" style={{ color: "var(--au)", marginBottom: 6 }}>{pick(f.label)}</p>
            <h3>{pick(f.title)}</h3>
            <p>{pick(f.text)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
