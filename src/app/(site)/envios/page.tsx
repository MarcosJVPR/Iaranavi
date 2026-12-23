import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { ShippingEN, ShippingES } from "@/content/legal/envios";

export const metadata: Metadata = { title: "Shipping and returns · IARANAVI" };

export default function ShippingPage() {
  return (
    <main id="envios">
      <LegalPage en={<ShippingEN />} es={<ShippingES />} />
    </main>
  );
}
