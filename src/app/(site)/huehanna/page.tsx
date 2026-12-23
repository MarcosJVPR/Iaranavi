import type { Metadata } from "next";
import { HomeMarquee } from "@/components/home/HomeMarquee";
import { BuyPanel } from "@/components/product/BuyPanel";
import { ButtonDesign } from "@/components/product/ButtonDesign";
import { Codes } from "@/components/product/Codes";
import { Gallery } from "@/components/product/Gallery";
import { Unboxing } from "@/components/product/Unboxing";
import { View360Band } from "@/components/product/View360Band";

export const metadata: Metadata = { title: "Huehanna · IARANAVI" };

export default function HuehannaPage() {
  return (
    <main id="huehanna">
      <section className="pdp">
        <Gallery />
        <BuyPanel />
      </section>
      <HomeMarquee />
      <Unboxing />
      <Codes />
      <View360Band />
      <ButtonDesign />
    </main>
  );
}
