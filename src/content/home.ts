import type { Bi } from "@/lib/i18n";
import type { Cut } from "@/lib/site";
import { PRICE } from "@/content/product";

/**
 * Opening of the home page. A film plays in place of the photos where one exists
 * for that orientation (portrait for phones, landscape for wider screens); elsewhere the photos stay.
 */
/** A looping opening film. `tone: "light"` sets dark text and puts the title in the sky, for pale watercolour backgrounds. */
export interface HeroFilm {
  src: string;
  poster: string;
  tone?: "dark" | "light";
}

export const HOME_HERO: {
  photos: readonly { cut: Cut; src: string; position: string }[];
  video: { portrait?: HeroFilm; landscape?: HeroFilm };
} = {
  video: {
    portrait: { src: "/media/acuarela/inicio-pareja-loop-9x16.mp4", poster: "/media/acuarela/inicio-pareja-poster-9x16.jpg", tone: "light" },
    landscape: { src: "/media/acuarela/inicio-pareja-loop-16x9.mp4", poster: "/media/acuarela/inicio-pareja-poster-16x9.jpg", tone: "light" },
  },
  photos: [
    { cut: "w", src: "/media/tepuy/ficha-mujer.jpg", position: "50% 30%" },
    { cut: "m", src: "/media/tepuy/ficha-hombre.jpg", position: "50% 30%" },
  ],
};

/** One full-screen picture on the home page: one small line, one title, one link. */
export interface LookScreen {
  id: string;
  src: string;
  /** CSS object-position, plus an optional zoom for close-ups. */
  position?: string;
  zoom?: number;
  /** Where the zoom grows from (default: upper left). */
  zoomOrigin?: string;
  /** "seal" shows a cut-out object centred on black. */
  kind?: "photo" | "seal";
  eyebrow: Bi;
  title: Bi;
  link: Bi;
  /** Several pictures that take turns, about every 5 s, under the same words. */
  slides?: readonly { src: string; position: string; wide: string }[];
  /** Which cut the link opens on the product page. */
  cut?: Cut;
  /** "button" draws a white box instead of an underlined link. */
  linkStyle?: "line" | "button";
}

export const HOME_SCREENS: readonly LookScreen[] = [
  {
    id: "selva",
    src: "/media/inicio/inicio-ella-1-espalda.jpg",
    position: "50% 30%",
    slides: [
      { src: "/media/inicio/inicio-ella-1-espalda.jpg", wide: "/media/inicio/inicio-ella-1-espalda-16x9.jpg", position: "50% 30%" },
      { src: "/media/inicio/inicio-ella-2-frente.jpg", wide: "/media/inicio/inicio-ella-2-frente-16x9.jpg", position: "50% 30%" },
      { src: "/media/inicio/inicio-tepuy-2-dron.jpg", wide: "/media/inicio/inicio-tepuy-2-dron-16x9.jpg", position: "50% 40%" },
    ],
    eyebrow: ["Edition 01 · 150 pieces", "Edición 01 · 150 piezas"],
    title: ["Huehanna", "Huehanna"],
    link: ["Discover", "Descubrir"],
  },
  {
    id: "punto",
    src: "/media/tepuy/punto-boton-II.jpg",
    eyebrow: ["The knit", "El punto"],
    title: ["Ye'kwana basketry", "Cestería ye'kwana"],
    link: ["See the relief", "Ver el relieve"],
  },
  {
    id: "el",
    src: "/media/inicio/inicio-tepuy-1-de-pie.jpg",
    slides: [{ src: "/media/inicio/inicio-tepuy-1-de-pie.jpg", wide: "/media/inicio/inicio-tepuy-1-de-pie-16x9.jpg", position: "50% 30%" }],
    eyebrow: ["Huehanna", "Huehanna"],
    title: ["Him", "Él"],
    link: ["Reserve", "Reservar"],
    cut: "m",
    linkStyle: "button",
  },
  {
    id: "sello",
    src: "/media/boton-front.png",
    kind: "seal",
    eyebrow: ["The seal", "El sello"],
    title: ["The quartz paují", "El paují de cuarzo"],
    link: ["Discover", "Descubrir"],
    cut: "m",
  },
];

/** The two pieces side by side, under the screens. */
export const HOME_PAIR: readonly { cut: Cut; src: string; label: Bi; colour: Bi; price: Bi | null }[] = [
  { cut: "w", src: "/media/tepuy/ficha-mujer.jpg", label: ["Women", "Mujer"], colour: ["Black · quartz drop", "Negro · gota de cuarzo"], price: PRICE },
  { cut: "m", src: "/media/tepuy/ficha-hombre.jpg", label: ["Men", "Hombre"], colour: ["Black · quartz seal", "Negro · sello de cuarzo"], price: PRICE },
];
