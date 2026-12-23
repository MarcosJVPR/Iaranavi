import type { Metadata } from "next";
import { Legend } from "@/components/legend/Legend";
import { LegendFilm } from "@/components/legend/LegendFilm";

export const metadata: Metadata = { title: "The legend · IARANAVI" };

export default function LegendPage() {
  return (
    <main id="leyenda">
      <LegendFilm />
      <Legend />
    </main>
  );
}
