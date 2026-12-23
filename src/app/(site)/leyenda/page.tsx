import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Legend } from "@/components/legend/Legend";

export const metadata: Metadata = { title: "The legend · IARANAVI" };

const HERO_LINKS = [{ href: "/huehanna", en: "Huehanna", es: "Huehanna" }] as const;

/** Watercolour Episode 1 on phones; Marcos's edit on wider screens until the 16:9 watercolour cut exists. */
const LEGEND_FILM = {
  portrait: { loop: "/media/acuarela/leyenda-loop-9x16.mp4", sound: "/media/acuarela/leyenda-acuarela-9x16.mp4" },
  landscape: { loop: "/media/ep1-loop5.mp4", sound: "/media/ep1-sound5.mp4" },
  poster: "/media/ep1-poster3.jpg",
};

export default function LegendPage() {
  return (
    <main id="leyenda">
      <Hero links={HERO_LINKS} film={LEGEND_FILM} />
      <Legend />
    </main>
  );
}
