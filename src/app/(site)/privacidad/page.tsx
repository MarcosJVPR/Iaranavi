import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/LegalPage";
import { PrivacyEN, PrivacyES } from "@/content/legal/privacidad";
import { getLegalOwner } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy · IARANAVI" };

/** Published only when the owner details are set (LEGAL_* environment variables). */
export default function PrivacyPage() {
  const owner = getLegalOwner();
  if (!owner) notFound();
  return (
    <main id="privacidad">
      <LegalPage en={<PrivacyEN owner={owner} />} es={<PrivacyES owner={owner} />} />
    </main>
  );
}
