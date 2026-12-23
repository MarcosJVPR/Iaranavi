import type { Metadata } from "next";
import { Legend } from "@/components/legend/Legend";

export const metadata: Metadata = { title: "The legend · IARANAVI" };

export default function LegendPage() {
  return (
    <main id="leyenda">
      <Legend />
    </main>
  );
}
