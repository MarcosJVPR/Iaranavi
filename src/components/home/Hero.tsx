"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Kinetic } from "@/components/motion/Kinetic";
import { SoundButton } from "@/components/SoundButton";
import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

const SRC = {
  portrait: { loop: "/media/ep1-loop-v5.mp4", sound: "/media/ep1-sound-v5.mp4" },
  landscape: { loop: "/media/ep1-loop5.mp4", sound: "/media/ep1-sound5.mp4" },
};

/** Full-screen Episode 1 film. Turning the sound on swaps to the cut with audio at the same moment. */
export function Hero({ links }: { links: readonly { href: string; en: string; es: string }[] }) {
  const { t } = useLang();
  const { sound } = useSite();
  const video = useRef<HTMLVideoElement>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      if (!sound) return;
    }
    const v = video.current;
    if (!v) return;
    const set = window.matchMedia("(orientation: portrait)").matches ? SRC.portrait : SRC.landscape;
    const at = v.currentTime;
    v.src = sound ? set.sound : set.loop;
    v.muted = !sound;
    v.addEventListener(
      "loadedmetadata",
      () => {
        try {
          v.currentTime = Math.min(at, v.duration - 0.1);
        } catch {
          /* not seekable yet */
        }
        v.play().catch(() => {});
      },
      { once: true },
    );
  }, [sound]);

  return (
    <section id="hero" className="film">
      <video className="bg" ref={video} autoPlay muted loop playsInline preload="auto" poster="/media/ep1-poster3.jpg">
        <source src={SRC.portrait.loop} type="video/mp4" media="(orientation: portrait)" />
        <source src={SRC.landscape.loop} type="video/mp4" />
      </video>
      <div className="hshade" />
      <div className="hcap">
        <p className="note" style={{ color: "#d6cfbf", margin: "0 0 6px" }}>
          {t("Episode 1", "Episodio 1")}
        </p>
        <Kinetic en="Huehanna" />
        <p className="sub">{t("150 numbered pieces.", "150 piezas numeradas.")}</p>
        <div className="links" style={{ justifyContent: "flex-start" }}>
          {links.map((l) => (
            <Link key={l.href + l.en} href={l.href}>
              {t(l.en, l.es)}
            </Link>
          ))}
        </div>
      </div>
      <div className="scrollcue" />
      <SoundButton />
    </section>
  );
}
