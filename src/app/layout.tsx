import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { LangProvider } from "@/lib/i18n";
import { SiteProvider } from "@/lib/site";

/** Brand letter drawn for IARANAVI: capitals only, for the name, piece names and short titles (24 px and up). */
const display = localFont({ src: "../fonts/IARANAVI-Display-Regular.woff2", variable: "--f-display", display: "swap" });
/** Text letter for everything else. */
const sans = Instrument_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: "IARANAVI",
  description:
    "IARANAVI, a Madrid luxury knitwear house telling stories from the Watunna, the oral tradition of the Ye'kwana people. Huehanna, 150 numbered pieces.",
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  const fonts = [display.variable, sans.variable].join(" ");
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
