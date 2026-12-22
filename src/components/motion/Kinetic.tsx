"use client";

import type { CSSProperties } from "react";
import { useLang } from "@/lib/i18n";

/** Letters wait for the loader on the very first page, and start almost at once after. */
let firstPaint = true;
if (typeof window !== "undefined") {
  window.addEventListener("load", () => setTimeout(() => (firstPaint = false), 1600), { once: true });
}

/** Display title whose letters rise one after another. */
export function Kinetic({ en, es, style }: { en: string; es?: string; style?: CSSProperties }) {
  const { lang } = useLang();
  const text = es && lang === "es" ? es : en;
  const base = firstPaint ? 1400 : 150;
  return (
    <h1 className="kin" style={style} key={text} aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden="true" style={{ "--i": i, animationDelay: `${i * 70 + base}ms` } as CSSProperties}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </h1>
  );
}
