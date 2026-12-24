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

export interface Tile {
  src: string;
  title: Bi;
  detail: Bi;
  /** "contain" for cut-out objects shown on the light tile. */
  fit?: "contain";
}

/** Product grid under the opening, one set per cut. */
export const HOME_GRID: Record<Cut, readonly Tile[]> = {
  w: [
    { src: "/media/w-front.jpg", title: ["Huehanna", "Huehanna"], detail: ["Women · 245 €", "Mujer · 245 €"] },
    { src: "/media/w-back.jpg", title: ["The back", "La espalda"], detail: ["Teardrop keyhole and gold bar", "Ojal en lágrima y barrita dorada"] },
    { src: "/media/tejido-macro.jpg", title: ["The knit", "El tejido"], detail: ["Smartcel and silk, gauge 12", "Smartcel y seda, galga 12"] },
    { src: "/media/box-closed.jpg", title: ["The box", "La caja"], detail: ["Numbered piece, 1 of 150", "Pieza numerada, 1 de 150"] },
  ],
  m: [
    { src: "/media/m-front.jpg", title: ["Huehanna", "Huehanna"], detail: ["Men · 245 €", "Hombre · 245 €"] },
    { src: "/media/boton-front.png", title: ["The seal", "El sello"], detail: ["Engraved gold bird button", "Botón del ave, latón dorado"], fit: "contain" },
    { src: "/media/tejido-macro.jpg", title: ["The knit", "El tejido"], detail: ["Smartcel and silk, gauge 12", "Smartcel y seda, galga 12"] },
    { src: "/media/box-closed.jpg", title: ["The box", "La caja"], detail: ["Numbered piece, 1 of 150", "Pieza numerada, 1 de 150"] },
  ],
};
