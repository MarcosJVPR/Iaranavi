import type { ModelId } from "./garment";

export const VIEWER_SIZES = ["XS", "S", "M", "L", "XL"] as const;
/** Index of size M, the size the model is built at. */
export const BASE_SIZE = 2;

/** Finished garment, laid flat, in cm (tech pack v4.4): [code, measure, XS…XL]. */
export const MEASUREMENTS: Record<ModelId, readonly (readonly [string, string, readonly number[]])[]> = {
  M: [
    ["A", "Pecho (½)", [49, 51.5, 54, 56.5, 59]],
    ["D", "Largo desde HPS", [64, 66, 68, 70, 72]],
    ["E", "Hombros", [40, 42, 44, 46, 48]],
    ["G", "Manga desde hombro, con puño", [60, 61, 62, 63, 64]],
    ["H", "Brazo (½)", [17, 17.75, 18.5, 19.25, 20]],
    ["I", "Puño relajado (½)", [8.5, 9, 9.5, 10, 10.5]],
    ["O", "Alto de cuello, sin doblar", [16, 16, 17, 17, 18]],
    ["P", "Contorno de cuello", [42, 43, 44, 45, 46]],
  ],
  W: [
    ["A", "Busto (½)", [40, 42, 44, 46.5, 49]],
    ["D", "Largo desde HPS, con canalé", [47, 48.5, 50, 51.5, 53]],
    ["E", "Fondo de pliegues desde HPS", [19, 20, 21, 22, 23]],
    ["G", "Manga desde centro espalda", [74, 76, 78, 79.5, 81]],
    ["I", "Globo en el codo (½)", [26, 27, 28, 29, 30]],
    ["J", "Puño largo", [16, 16, 16, 16, 16]],
    ["O", "Alto de cuello", [11, 11.5, 12, 12, 12.5]],
    ["R", "Largo del ojal", [17, 17.5, 18, 18.5, 19]],
    ["S", "Ancho del ojal", [3, 3, 3.5, 3.5, 4]],
  ],
};

export interface Tag {
  /** Anchor on the garment, in cm. */
  p: readonly [number, number, number];
  /** Surface normal: the label hides when it faces away from the camera. */
  n: readonly [number, number, number];
  text: string;
  /** Label to the left of the anchor. */
  left?: boolean;
}

export const TAGS: Record<ModelId, readonly Tag[]> = {
  M: [
    { p: [4.48, 73, 6.6], n: [0.5, 0, 1], text: "Botón ave dorado, 18 mm, a la izquierda de quien lo lleva" },
    { p: [-3, 75.4, 7.3], n: [0, 0.6, 1], text: "Cuello vuelto doble, canalé alineado con los rayos; línea carmín de 2 mm bajo el doblez", left: true },
    { p: [-9, 52, 12.6], n: [-0.3, 0, 1], text: "Rayos y símbolos en hilo brillante; se apagan a ~32 cm del HPS", left: true },
    { p: [9, 24, 12.9], n: [0.3, 0, 1], text: "Fondo mate: relieve de cestería 1×1 cm" },
    { p: [0, 3, 12.6], n: [0, 0, 1], text: "Bajo en canalé 6 cm" },
    { p: [28, 4, 5.5], n: [0.7, 0, 0.7], text: "Puño 7 cm" },
    { p: [0, 58, -12.8], n: [0, 0, -1], text: "Espalda: anillos de símbolos simétricos" },
  ],
  W: [
    { p: [0, 57, 6.2], n: [0, 0, 1], text: "Cuello embudo 12 cm; sin botón delante" },
    { p: [-7, 43, 10.2], n: [-0.3, 0, 1], text: "18–20 pliegues tejidos que salen del cuello", left: true },
    { p: [6, 38, 10.8], n: [0.3, 0, 1], text: "Símbolos brillantes entre pliegues, 3–6 cm" },
    { p: [24.5, 16, 5], n: [0.8, 0, 0.6], text: "Manga globo, 28 cm de medio ancho en el codo" },
    { p: [22.6, -4, 8.5], n: [0.6, 0, 0.8], text: "Puño largo de canalé, 16 cm" },
    { p: [0, 2, 9.3], n: [0, 0, 1], text: "Bajo a la cintura, canalé 4 cm", left: true },
    { p: [0, 61.9, -5.9], n: [0, 0.6, -1], text: "Gancho dorado; línea carmín por dentro del cuello" },
    { p: [0, 39, -11.6], n: [0, 0, -1], text: "Ojal en lágrima, 18 × 3,5 cm" },
    { p: [0, 26, -11.6], n: [0, 0, -1], text: "Cadena fina y barrita dorada de 2,2 cm, desmontable" },
  ],
};
