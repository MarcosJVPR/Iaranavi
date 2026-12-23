import type { ReactNode } from "react";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { SvgDefs } from "@/components/SvgDefs";
import "../globals.css";

/** Brand pages: header, menu, footer and the shared SVG patterns. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SvgDefs />
      <SiteChrome>{children}</SiteChrome>
    </>
  );
}
