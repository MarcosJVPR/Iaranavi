import type { Bi } from "@/lib/i18n";

export interface Film {
  label: Bi;
  title: Bi;
  text: Bi;
  /** Still shown behind the card. */
  image: string;
  /** How the still is cropped inside the card. */
  align?: "xMidYMid" | "xMaxYMid";
}

export const FILMS: readonly Film[] = [
  {
    label: ["Film 5", "Vídeo 5"],
    title: ["The knit", "El tejido"],
    text: ["Macro, raking light over the relief. 20 s.", "Macro, luz rasante sobre el relieve. 20 s."],
    image: "/media/tepuy/punto-boton-II.jpg",
  },
  {
    label: ["Film 6", "Vídeo 6"],
    title: ["The seal", "El sello"],
    text: ["The bird being engraved in quartz. 15 s.", "El ave mientras se graba en el cuarzo. 15 s."],
    image: "/media/fondo-atta.jpg",
    align: "xMaxYMid",
  },
  {
    label: ["Film 7", "Vídeo 7"],
    title: ["The jungle", "La selva"],
    text: ["Sound of the Caura, no people. 40 s.", "Sonido del Caura, sin personas. 40 s."],
    image: "/media/mapa-pintado.jpg",
  },
  {
    label: ["Film 8", "Vídeo 8"],
    title: ["The stone", "La piedra"],
    text: ["Hands open the box, the stone, the number. 25 s.", "Manos abren la caja, la piedra, el número. 25 s."],
    image: "/media/fondo-leyenda.jpg",
  },
];
