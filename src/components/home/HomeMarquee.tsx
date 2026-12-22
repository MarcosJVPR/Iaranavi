"use client";

import { Marquee } from "@/components/motion/Marquee";
import { MARQUEE_PIECE } from "@/content/marquee";
import { useLang } from "@/lib/i18n";

/** Marquee with the piece's facts, in the current language. */
export function HomeMarquee() {
  const { lang } = useLang();
  return <Marquee words={MARQUEE_PIECE[lang]} />;
}
