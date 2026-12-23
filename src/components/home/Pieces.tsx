"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useSite, type Cut } from "@/lib/site";

const PIECES: { cut: Cut; image: string; label: readonly [string, string] }[] = [
  { cut: "m", image: "/media/m-front.jpg", label: ["Men · 245 €", "Hombre · 245 €"] },
  { cut: "w", image: "/media/w-front.jpg", label: ["Women · 245 €", "Mujer · 245 €"] },
];

/** Men's and women's cards; the women's card opens the product page on the women's cut. */
export function Pieces() {
  const { t, pick } = useLang();
  const { setCut } = useSite();
  return (
    <section className="pieces">
      {PIECES.map((p) => (
        <Link key={p.cut} className="piece" href="/huehanna" onClick={() => p.cut === "w" && setCut("w")}>
          <div className="film">
            <Image className="bg" src={p.image} alt="" fill sizes="(max-width:700px) 100vw, 50vw" />
            <div className="sweep" />
          </div>
          <div className="meta">
            <span>
              <b>Huehanna</b>
              <small>{pick(p.label)}</small>
            </span>
            <span className="ulink">{t("View", "Ver")}</span>
          </div>
        </Link>
      ))}
    </section>
  );
}
