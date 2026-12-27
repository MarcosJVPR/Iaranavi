import type { Metadata } from "next";
import { CasaIntro } from "@/components/house/CasaIntro";
import { AttaFilm } from "@/components/house/AttaFilm";
import { AttaWords } from "@/components/house/AttaWords";
import { Receipts } from "@/components/house/Receipts";
import { SplitText } from "@/components/motion/SplitText";

export const metadata: Metadata = { title: "Ättä · IARANAVI" };

export default function CasaPage() {
  return (
    <main id="casa">
      <section className="attahero">
        <div className="fog" aria-hidden="true" />
        <div className="fog f2" aria-hidden="true" />
        <CasaIntro />
      </section>
      <section className="band attafade">
        <div className="wrap">
          <SplitText
            en="*Iaranavi.* What the ye'kwana call those who come from outside."
            es="*Iaranavi.* Así llaman los ye'kwana a los que vienen de fuera."
          />
        </div>
      </section>
      <AttaFilm />
      <AttaWords />
      <Receipts />
    </main>
  );
}
