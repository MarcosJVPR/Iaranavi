"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { PRICE } from "@/content/product";
import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Loader } from "./Loader";
import { Menu } from "./Menu";

/** Pages that used to live under `/#name` in the single-file site. */
const LEGACY_HASHES = ["huehanna", "leyenda", "casa"];

/**
 * Everything around the page content: loader, header, menu, footer, the sticky
 * buy bar, the WhatsApp button, the toast and the scroll progress line.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, pick } = useLang();
  const { toast, toastMessage, toastOn } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(pathname !== "/" && pathname !== "/leyenda");
  const [buyOn, setBuyOn] = useState(false);

  // Old links such as /#huehanna go to the new page.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (pathname === "/" && LEGACY_HASHES.includes(hash)) router.replace(`/${hash}`);
  }, [pathname, router]);

  // The menu closes whenever the page changes.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reacting to navigation
  useEffect(() => setMenuOpen(false), [pathname]);

  // Header colour, buy bar and progress line follow the scroll position.
  useEffect(() => {
    let ticking = false;
    const frame = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const dh = document.documentElement.scrollHeight - vh;
      document.body.style.setProperty("--sp", String(dh > 0 ? y / dh : 0));
      // Transparent while the header sits over a full-screen picture marked data-hdr="dark".
      const under = document.elementsFromPoint(window.innerWidth / 2, 70).some((el) => el.closest('[data-hdr="dark"]'));
      const dark = (pathname === "/" && (y < vh * 0.85 || under)) || pathname === "/leyenda";
      setSolid(!dark);
      setBuyOn(pathname === "/" && y > vh * 0.9);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", frame);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", frame);
    };
  }, [pathname]);

  return (
    <>
      <div id="sb" />
      <Loader />
      <Header solid={solid} onMenu={() => setMenuOpen(true)} />
      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} />
      {children}
      <Footer />
      <div id="buy" className={buyOn ? "on" : undefined}>
        <span>{["Huehanna", PRICE && pick(PRICE), "000/150"].filter(Boolean).join(" · ")}</span>
        <Link href="/huehanna" id="buya">
          {t("Reserve", "Reservar")}
        </Link>
      </div>
      <button
        className="wa"
        id="wa"
        aria-label="WhatsApp"
        onClick={() => toast(t("WhatsApp link goes here", "Aquí irá el enlace de WhatsApp"))}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7Z" />
        </svg>
      </button>
      <div id="toast" role="status" className={toastOn ? "on" : undefined}>
        {toastMessage}
      </div>
    </>
  );
}
