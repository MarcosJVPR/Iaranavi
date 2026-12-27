import type { Metadata } from "next";
import Image from "next/image";
import { CasaIntro } from "@/components/house/CasaIntro";
import { AttaFilm } from "@/components/house/AttaFilm";
import { Receipts } from "@/components/house/Receipts";
import { SplitText } from "@/components/motion/SplitText";

export const metadata: Metadata = { title: "Ättä · IARANAVI" };

export default function CasaPage() {
  return (
    <main id="casa">
      <section
        className="film atta"
        style={{
          height: "86svh",
          minHeight: 520,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 max(5vw,16px)",
          background: "#EFE9DA",
          color: "#151515",
        }}
      >
        <Image className="bg drift" src="/media/fondo-atta.jpg" alt="" fill sizes="100vw" priority style={{ objectFit: "cover" }} />
        <div className="sweep" />
        <CasaIntro />
      </section>
      <section className="band dark">
        <div className="wrap">
          <SplitText
            en="*Iaranavi.* What the ye'kwana call those who come from outside."
            es="*Iaranavi.* Así llaman los ye'kwana a los que vienen de fuera."
          />
        </div>
      </section>
      <AttaFilm />
      <Receipts />
    </main>
  );
}
