import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Italiana, Jost } from "next/font/google";
import type { ReactNode } from "react";
import { LangProvider } from "@/lib/i18n";
import { SiteProvider } from "@/lib/site";

const italiana = Italiana({ subsets: ["latin"], weight: "400", variable: "--f-italiana" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--f-bodoni" });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--f-jost" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-cormorant" });

export const metadata: Metadata = {
  title: "IARANAVI web prototype",
  description:
    "IARANAVI, a Madrid luxury knitwear house telling stories from the Watunna, the oral tradition of the Ye'kwana people. Huehanna, 150 numbered pieces.",
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  const fonts = [italiana.variable, bodoni.variable, jost.variable, cormorant.variable].join(" ");
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <head>
        {/* Reveal animations only hide content when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body style={{ margin: 0 }}>
        <LangProvider>
          <SiteProvider>
            {children}
          </SiteProvider>
        </LangProvider>
      </body>
    </html>
  );
}
