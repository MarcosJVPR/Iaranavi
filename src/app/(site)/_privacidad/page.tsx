// Hidden until the presale: the leading underscore keeps this folder out of the routes. Rename it back to publish.
import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PrivacyEN, PrivacyES } from "@/content/legal/privacidad";

export const metadata: Metadata = { title: "Privacy · IARANAVI" };

export default function PrivacyPage() {
  return (
    <main id="privacidad">
      <LegalPage en={<PrivacyEN />} es={<PrivacyES />} />
    </main>
  );
}
