import "server-only";

/** Owner details for the privacy and legal notice. Read from environment variables set in Vercel, never stored in the repo. */
export interface LegalOwner {
  name: string;
  taxId: string;
  address: string;
  email: string;
}

export function getLegalOwner(): LegalOwner | null {
  const name = process.env.LEGAL_NAME?.trim();
  const taxId = process.env.LEGAL_TAX_ID?.trim();
  const address = process.env.LEGAL_ADDRESS?.trim();
  const email = process.env.LEGAL_EMAIL?.trim();
  if (!name || !taxId || !address || !email) return null;
  return { name, taxId, address, email };
}
