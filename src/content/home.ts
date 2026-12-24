import type { Bi } from "@/lib/i18n";
import type { Cut } from "@/lib/site";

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
    { cut: "w", src: "/media/w-front.jpg", position: "50% 30%" },
    { cut: "m", src: "/media/m-front.jpg", position: "50% 30%" },
  ],
};

/** One full-screen picture on the home page: one small line, one title, one link. */
export interface LookScreen {
  id: string;
  src: string;
  /** CSS object-position, plus an optional zoom for close-ups. */
  position?: string;
  zoom?: number;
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
  /** Keep the picture below the header (photos whose head sits at the very top). */
  belowHeader?: boolean;
}

export const HOME_SCREENS: readonly LookScreen[] = [
  {
    id: "selva",
    src: "/media/inicio/inicio-tepuy-1-de-pie.jpg",
    position: "50% 30%",
    slides: [
      { src: "/media/inicio/inicio-tepuy-1-de-pie.jpg", wide: "/media/inicio/inicio-tepuy-1-de-pie-16x9.jpg", position: "50% 30%" },
      { src: "/media/inicio/inicio-tepuy-2-dron.jpg", wide: "/media/inicio/inicio-tepuy-2-dron-16x9.jpg", position: "50% 40%" },
      { src: "/media/inicio/inicio-tepuy-3-jersey.jpg", wide: "/media/inicio/inicio-tepuy-3-jersey-16x9.jpg", position: "50% 30%" },
    ],
    eyebrow: ["Edition 01 · 150 pieces", "Edición 01 · 150 piezas"],
    title: ["Huehanna", "Huehanna"],
    link: ["Discover", "Descubrir"],
  },
  {
    id: "cuello",
    src: "/media/m-front.jpg",
    position: "52% 0",
    zoom: 1.7,
    eyebrow: ["The collar", "El cuello"],
    title: ["Morrocoy collar", "Cuello de morrocoy"],
    link: ["See the piece", "Ver la prenda"],
    cut: "m",
  },
  {
    id: "punto",
    src: "/media/tejido-macro.jpg",
    eyebrow: ["The knit", "El punto"],
    title: ["Ye'kwana basketry", "Cestería ye'kwana"],
    link: ["See the relief", "Ver el relieve"],
  },
  {
    id: "ella",
    src: "/media/w-back.jpg",
    position: "50% 0",
    belowHeader: true,
    eyebrow: ["For her", "Para ella"],
    title: ["Huehanna", "Huehanna"],
    link: ["Shop", "Comprar"],
    cut: "w",
    linkStyle: "button",
  },
  {
    id: "sello",
    src: "/media/boton-front.png",
    kind: "seal",
    eyebrow: ["The seal", "El sello"],
    title: ["The golden paují", "El paují dorado"],
    link: ["Discover", "Descubrir"],
    cut: "m",
  },
  {
    id: "el",
    src: "/media/m-front.jpg",
    position: "50% 0",
    belowHeader: true,
    eyebrow: ["For him", "Para él"],
    title: ["Huehanna", "Huehanna"],
    link: ["Shop", "Comprar"],
    cut: "m",
    linkStyle: "button",
  },
];

/** The two pieces side by side, under the screens. */
export const HOME_PAIR: readonly { cut: Cut; src: string; label: Bi; colour: Bi; price: string }[] = [
  { cut: "w", src: "/media/w-front.jpg", label: ["Women", "Mujer"], colour: ["Black", "Negro"], price: "245 €" },
  { cut: "m", src: "/media/m-front.jpg", label: ["Men", "Hombre"], colour: ["Black · gold seal", "Negro · sello dorado"], price: "245 €" },
];
