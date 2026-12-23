"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Kinetic } from "@/components/motion/Kinetic";
import { SoundButton } from "@/components/SoundButton";
import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

/**
 * One narration per language: Venezuelan Spanish for "es", British English for "en".
 * Until the English cut exists, "en" points at the Spanish files.
 */
const FILM = {
  portrait: {
    src: { es: "/media/acuarela/leyenda-cuento-9x16.mp4", en: "/media/acuarela/leyenda-cuento-9x16.mp4" },
    poster: "/media/acuarela/leyenda-cuento-poster-9x16.jpg",
  },
  landscape: {
    src: { es: "/media/acuarela/leyenda-cuento-16x9.mp4", en: "/media/acuarela/leyenda-cuento-16x9.mp4" },
    poster: "/media/acuarela/leyenda-cuento-poster-16x9.jpg",
  },
  captions: { en: "/media/acuarela/leyenda-cuento-en.vtt", es: "/media/acuarela/leyenda-cuento-es.vtt" },
};

/**
 * Watercolour tale that opens the legend: vertical on phones, horizontal on wide screens.
 * It starts muted; the sound button unmutes it. Subtitles follow the site language.
 */
export function LegendFilm() {
  const { t, lang } = useLang();
  const { sound } = useSite();
  const video = useRef<HTMLVideoElement>(null);
  const [cut, setCut] = useState<"portrait" | "landscape">("landscape");
  const src = FILM[cut].src[lang];
  // Where the previous file was, so a language or orientation switch carries on from the same moment.
  const at = useRef(0);

  useEffect(() => {
    const v = video.current;
    return () => {
      if (v) at.current = v.currentTime;
    };
  }, [src]);

  const resume = () => {
    const v = video.current;
    if (!v) return;
    for (const track of Array.from(v.textTracks)) track.mode = track.language === lang ? "showing" : "disabled";
    if (!at.current) return;
    try {
      v.currentTime = Math.min(at.current, v.duration - 0.1);
    } catch {
      /* not seekable yet */
    }
  };

  // Orientation is known only in the browser; swap the file when it changes.
  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait)");
    const pick = () => setCut(mq.matches ? "portrait" : "landscape");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = !sound;
    if (sound) v.play().catch(() => {});
  }, [sound, src]);

  // Show only the track in the current language.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // Captions sit under the header: the title block and buttons hold the bottom of the frame.
    const place = () => {
      for (const track of Array.from(v.textTracks)) {
        for (const cue of Array.from(track.cues ?? [])) {
          if (cue instanceof VTTCue) {
            cue.snapToLines = false;
            cue.line = 16;
          }
        }
      }
    };
    for (const track of Array.from(v.textTracks)) track.mode = track.language === lang ? "showing" : "disabled";
    place();
    const els = Array.from(v.querySelectorAll("track"));
    els.forEach((el) => el.addEventListener("load", place));
    return () => els.forEach((el) => el.removeEventListener("load", place));
  }, [lang, src]);

  return (
    <section id="hero" className="film legfilm">
      <video
        key={cut + src}
        ref={video}
        className="bg"
        src={src}
        onLoadedMetadata={resume}
        poster={FILM[cut].poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        crossOrigin="anonymous"
      >
        <track kind="subtitles" srcLang="es" label="Español" src={FILM.captions.es} default={lang === "es"} />
        <track kind="subtitles" srcLang="en" label="English" src={FILM.captions.en} default={lang === "en"} />
      </video>
      <div className="hshade" />
      <div className="hcap">
        <p className="note" style={{ color: "#d6cfbf", margin: "0 0 6px" }}>
          {t("Episode 1", "Episodio 1")}
        </p>
        <Kinetic en="Huehanna" />
        <div className="links" style={{ justifyContent: "flex-start", marginTop: 18 }}>
          <Link href="/huehanna">Huehanna</Link>
        </div>
      </div>
      <SoundButton />
    </section>
  );
}
