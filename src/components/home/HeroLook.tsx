"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HOME_HERO } from "@/content/home";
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

  useEffect(() => {
    if (video || photos.length < 2) return;
    const id = window.setInterval(() => setShown((i) => (i + 1) % photos.length), 5000);
    return () => window.clearInterval(id);
  }, [photos.length, video]);

  const go = (cut: Cut) => () => setCut(cut);

  return (
    <section id="hero" className="film look">
      {video ? (
        <video className="bg" autoPlay muted loop playsInline preload="auto" poster={photos[0].src}>
          <source src={video.portrait} type="video/mp4" media="(orientation: portrait)" />
          <source src={video.landscape} type="video/mp4" />
        </video>
      ) : (
        <div className="lookph" aria-hidden="true">
          {photos.map((p, i) => (
            <div key={p.src} className={i === shown ? "on" : undefined}>
              <Image src={p.src} alt="" fill priority sizes="(max-width:820px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: p.position }} />
            </div>
          ))}
        </div>
      )}
      <div className="hshade" />
      <div className="lookcap">
        <h1>{t("Huehanna turtleneck", "Jersey Huehanna")}</h1>
        <p>{t("150 numbered pieces", "150 piezas numeradas")}</p>
        <nav className="lookln">
          <Link href="/huehanna" onClick={go("w")}>{t("For her", "Para ella")}</Link>
          <Link href="/huehanna" onClick={go("m")}>{t("For him", "Para él")}</Link>
        </nav>
      </div>
    </section>
  );
}
