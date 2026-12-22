"use client";

import Image from "next/image";
import { useState } from "react";
import { Shot } from "@/components/Shot";

const PHOTOS = [
  { src: "/media/m-front.jpg", alt: "Huehanna, men" },
  { src: "/media/w-front.jpg", alt: "Huehanna, women" },
  { src: "/media/w-back.jpg", alt: "Huehanna, back" },
];

/** Stacked photos on desktop; a swipeable carousel with dots on phones. */
export function Gallery() {
  const [active, setActive] = useState(0);
  const count = PHOTOS.length + 1;
  return (
    <div>
      <div
        className="gal"
        id="gal"
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {PHOTOS.map((p, i) => (
          <div key={p.src} className="film">
            <Image className="bg" src={p.src} alt={p.alt} fill sizes="(max-width:860px) 100vw, 58vw" priority={i === 0} />
          </div>
        ))}
        <div className="film">
          <Image
            className="bg drift"
            src="/media/tejido-macro.jpg"
            alt=""
            fill
            sizes="(max-width:860px) 100vw, 58vw"
            style={{ objectFit: "cover", filter: "brightness(1.1)" }}
          />
          <div className="sweep" />
          <Shot en="Film 5 · macro of the relief, raking light" es="Vídeo 5 · macro del relieve con luz rasante" />
        </div>
      </div>
      <div className="dots" id="dots">
        {Array.from({ length: count }, (_, i) => (
          <i key={i} className={i === active ? "on" : undefined} />
        ))}
      </div>
    </div>
  );
}
