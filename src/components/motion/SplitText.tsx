"use client";

import { Fragment, type CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";
import { useLang } from "@/lib/i18n";

/**
 * Large display sentence revealed word by word. Text between asterisks is set in
 * gold italics: "Huehanna are the first people of the *Watunna*."
 */
export function SplitText({ en, es, style }: { en: string; es: string; style?: CSSProperties }) {
  const { lang } = useLang();
  const text = lang === "es" ? es : en;
  const [ref, inView] = useInView<HTMLParagraphElement>(0.2, text);

  let k = 0;
  const parts = text.split("*").map((part, j) => {
    const words = part.split(/\s+/).filter(Boolean);
    const spans = words.map((w, n) => (
      <Fragment key={n}>
        {n > 0 && " "}
        <span className="w" style={{ "--i": k++ } as CSSProperties}>
          {w}
        </span>
      </Fragment>
    ));
    return (
      <Fragment key={j}>
        {/^\s/.test(part) && " "}
        {j % 2 ? <em>{spans}</em> : spans}
        {/\s$/.test(part) && " "}
      </Fragment>
    );
  });

  return (
    <p ref={ref} className={inView ? "big in" : "big"} data-split="" style={style}>
      {parts}
    </p>
  );
}
