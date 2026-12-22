"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FIG_SIZE, type MapPin } from "@/content/map";
import { useLang } from "@/lib/i18n";

/** Bottom sheet with the story behind a map figure. */
export function MapSheet({ pin, onClose }: { pin: MapPin | null; onClose: () => void }) {
  const { t, pick } = useLang();
  // Keep the last card's content while the sheet slides away.
  const [shown, setShown] = useState<MapPin | null>(pin);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- remember the last opened pin for the closing animation
  useEffect(() => void (pin && setShown(pin)), [pin]);

  return (
    <div id="sheet" role="dialog" aria-modal="false" aria-labelledby="shT" className={pin ? "on" : undefined}>
      <div className="grab" />
      <button className="ib x" id="shX" onClick={onClose}>
        {t("Close", "Cerrar")}
      </button>
      {shown && (
        <>
          <p className="note" id="shK" style={{ margin: 0 }}>{pick(shown.kicker)}</p>
          <h3 id="shT">{pick(shown.title)}</h3>
          <div className="ph" id="shP">
            <Image src={`/media/fig-${shown.key}.png`} alt="" width={FIG_SIZE[shown.key][0]} height={FIG_SIZE[shown.key][1]} sizes="320px" />
          </div>
          <p id="shB" style={{ margin: "0 0 14px" }}>{pick(shown.body)}</p>
          {shown.link && (
            <Link className="ulink" id="shL" href={shown.link.href} onClick={onClose}>
              {pick(shown.link.label)}
            </Link>
          )}
        </>
      )}
    </div>
  );
}
