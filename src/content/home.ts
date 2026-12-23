import type { Bi } from "@/lib/i18n";
import type { Cut } from "@/lib/site";

/**
 * Opening of the home page. Set `video` to play a film in place of the photos
 * (portrait for phones, landscape for wider screens); the photos then act as its poster.
 */
export const HOME_HERO: {
  photos: readonly { cut: Cut; src: string; position: string }[];
  video?: { portrait: string; landscape: string };
} = {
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
    { src: "/media/w-front.jpg", title: ["Huehanna turtleneck", "Jersey Huehanna"], detail: ["Women · 245 €", "Mujer · 245 €"] },
    { src: "/media/w-back.jpg", title: ["The back", "La espalda"], detail: ["Teardrop keyhole and gold bar", "Ojal en lágrima y barrita dorada"] },
    { src: "/media/tejido-macro.jpg", title: ["The knit", "El tejido"], detail: ["Smartcel and silk, gauge 12", "Smartcel y seda, galga 12"] },
    { src: "/media/box-closed.jpg", title: ["The box", "La caja"], detail: ["Numbered piece, 1 of 150", "Pieza numerada, 1 de 150"] },
  ],
  m: [
    { src: "/media/m-front.jpg", title: ["Huehanna turtleneck", "Jersey Huehanna"], detail: ["Men · 245 €", "Hombre · 245 €"] },
    { src: "/media/boton-front.png", title: ["The seal", "El sello"], detail: ["Engraved gold bird button", "Botón del ave, latón dorado"], fit: "contain" },
    { src: "/media/tejido-macro.jpg", title: ["The knit", "El tejido"], detail: ["Smartcel and silk, gauge 12", "Smartcel y seda, galga 12"] },
    { src: "/media/box-closed.jpg", title: ["The box", "La caja"], detail: ["Numbered piece, 1 of 150", "Pieza numerada, 1 de 150"] },
  ],
};
