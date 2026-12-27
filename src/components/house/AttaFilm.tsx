"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";

const SRC = { es: "/media/atta/atta-es.mp4", en: "/media/atta/atta-en.mp4" };
const POSTER = "/media/atta/atta-poster.jpg";

/**
 * Full-width silent loop for the ättä section. The file is only requested when the
 * section comes near the viewport; with reduced motion the still frame stays.
 * The button turns the wind sound on and off.
 */
export function AttaFilm() {
  const { t, lang } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [still, setStill] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setStill(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNear(true);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  // Play only while on screen.
  useEffect(() => {
    const el = box.current;
    const v = video.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, still, lang]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = !sound;
    if (sound) v.play().catch(() => setSound(false));
  }, [sound]);

  const live = near && !still;

  return (
    <div ref={box} className="film attafilm">
      {live ? (
        <video
          key={lang}
          ref={video}
          className="bg"
          src={SRC[lang]}
          poster={POSTER}
          muted={!sound}
          loop
          playsInline
          preload="auto"
          aria-label="Ättä"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="bg" src={POSTER} alt="Ättä" />
      )}
      {live && (
        <button className={sound ? "snd on" : "snd"} onClick={() => setSound(!sound)} aria-pressed={sound}>
          <span className="eq">
            <i />
            <i />
            <i />
          </span>
          <span className="sl">{sound ? t("Sound on", "Sonido on") : t("Sound off", "Sonido off")}</span>
        </button>
      )}
    </div>
  );
}
