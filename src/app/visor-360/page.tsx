import type { Metadata } from "next";
import { ViewerPageLoader } from "@/components/viewer/ViewerPageLoader";

export const metadata: Metadata = { title: "Huehanna en 360°: prototipo" };

export default function Visor360Page() {
  return <ViewerPageLoader />;
}
