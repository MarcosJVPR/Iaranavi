"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HOME_HERO, type HeroFilm } from "@/content/home";
import { useLang } from "@/lib/i18n";
import { useSite, type Cut } from "@/lib/site";

/**
 * Home opening: the piece worn, full screen, with a short title and links to
 * each cut. Photos side by side on wide screens; on phones they cross-fade.
 */
export function HeroLook() {
  const { t } = useLang();
  const { setCut } = useSite();
  const [shown, setShown] = useState(0);
  const { photos, video } = HOME_HERO;
  // Film for this screen's orientation, chosen after mount so server and browser render the same photos first.
  const [film, setFilm] = useState<HeroFilm | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(orientation: portrait)");
    const pickFilm = () => setFilm((mq.matches ? video.portrait : video.landscape) ?? null);
    pickFilm();
    mq.addEventListener("change", pickFilm);
    return () => mq.removeEventListener("change", pickFilm);
  }, [video]);

  // A pale film needs the transparent header in dark ink too.
  useEffect(() => {
    const light = film?.tone === "light";
    document.body.classList.toggle("hero-light", light);
    return () => document.body.classList.remove("hero-light");
  }, [film]);

  useEffect(() => {
    if (film || photos.length < 2) return;
    const id = window.setInterval(() => setShown((i) => (i + 1) % photos.length), 5000);
    return () => window.clearInterval(id);
  }, [photos.length, film]);

  const go = (cut: Cut) => () => setCut(cut);

  return (
    <section id="hero" className={film?.tone === "light" ? "film look light" : "film look"}>
      {film ? (
        <video key={film.src} className="bg" src={film.src} poster={film.poster} autoPlay muted loop playsInline preload="auto" />
      ) : (
        <div className="lookph" aria-hidden="true">
          {photos.map((p, i) => (
            <div key={p.src} className={i === shown ? "on" : undefined}>
              {/* Bleeds a few pixels past the cell so a light edge in the photo never shows as a seam. */}
              <div className="lookbleed">
                <Image src={p.src} alt="" fill priority sizes="(max-width:820px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: p.position }} />
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="hshade" />
      <div className="lookcap">
        <h1>Huehanna</h1>
        <p>{t("Turtleneck · 150 numbered pieces", "Cuello de morrocoy · 150 piezas numeradas")}</p>
        <nav className="lookln">
          <Link href="/huehanna" onClick={go("w")}>{t("For her", "Para ella")}</Link>
          <Link href="/huehanna" onClick={go("m")}>{t("For him", "Para él")}</Link>
        </nav>
      </div>
    </section>
  );
}
