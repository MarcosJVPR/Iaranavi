"use client";

import Image from "next/image";
import { useState } from "react";

const PHOTOS = [
  { src: "/media/tepuy/galeria-hombre.jpg", alt: "Huehanna, men" },
  { src: "/media/tepuy/boton-cuarzo-cerca.jpg", alt: "Huehanna, quartz seal at the collar" },
  { src: "/media/tepuy/galeria-mujer.jpg", alt: "Huehanna, women" },
  { src: "/media/tepuy/galeria-espalda.jpg", alt: "Huehanna, back" },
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
            src="/media/tepuy/punto-boton-II.jpg"
            alt=""
            fill
            sizes="(max-width:860px) 100vw, 58vw"
            style={{ objectFit: "cover", filter: "brightness(1.1)" }}
          />
          <div className="sweep" />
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
