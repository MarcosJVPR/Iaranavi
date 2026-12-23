import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Legend } from "@/components/legend/Legend";

export const metadata: Metadata = { title: "The legend · IARANAVI" };

const HERO_LINKS = [{ href: "/huehanna", en: "Huehanna", es: "Huehanna" }] as const;

export default function LegendPage() {
  return (
    <main id="leyenda">
      <Hero links={HERO_LINKS} />
      <Legend />
    </main>
  );
}
