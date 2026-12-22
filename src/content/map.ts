import type { Bi } from "@/lib/i18n";

export type MapLayer = "terr" | "mine" | "fauna" | "ley" | "rio";

export interface MapPin {
  /** Figure image: /media/fig-<key>.png */
  key: string;
  layer: MapLayer;
  /** Position on the map, in % of its width and height. */
  x: number;
  y: number;
  /** Figure width, in % of the map width. */
  w: number;
  title: Bi;
  kicker: Bi;
  body: Bi;
  /** Optional link at the bottom of the card. */
  link?: { label: Bi; href: string };
}

/** Pop-up figures on the Caura map, shown as cards when tapped. */
export const MAP_PINS: readonly MapPin[] = [
  {
    key: "tepui",
    layer: "ley",
    x: 60,
    y: 30,
    w: 15,
    title: ["The hidden egg", "El huevo escondido"],
    kicker: ["Legend", "Leyenda"],
    body: [
      "In the Watunna, Wanadi hides the stone egg on a mountain so Odosha cannot break it.",
      "En el Watunna, Wanadi esconde el huevo de piedra en una montaña para que Odosha no lo rompa.",
    ],
    link: { label: ["Read the legend", "Leer la leyenda"], href: "/leyenda" },
  },
  {
    key: "atta",
    layer: "terr",
    x: 38,
    y: 76,
    w: 12,
    title: ["Ye'kwana communities", "Comunidades ye'kwana"],
    kicker: ["Territory", "Territorio"],
    body: [
      "The atta is the ye'kwana round house: one roof for the whole village. The ye'kwana live along the Caura and its tributaries. Exact locations are not shown.",
      "La atta es la casa redonda ye'kwana: un solo techo para todo el pueblo. Los ye'kwana viven a lo largo del Caura y sus afluentes. No mostramos ubicaciones exactas.",
    ],
    link: { label: ["The permission", "El permiso"], href: "/casa" },
  },
  {
    key: "boat",
    layer: "rio",
    x: 52,
    y: 74,
    w: 12,
    title: ["Caura river", "Río Caura"],
    kicker: ["Rivers", "Ríos"],
    body: [
      "The ye'kwana are known as builders of dugout canoes (curiaras). The Caura, a tributary of the Orinoco, is their road in and out of the jungle.",
      "Los ye'kwana son conocidos por construir curiaras. El Caura, afluente del Orinoco, es su camino de entrada y salida de la selva.",
    ],
  },
  {
    key: "mine",
    layer: "mine",
    x: 84,
    y: 44,
    w: 14,
    title: ["Illegal mining", "Minería ilegal"],
    kicker: ["Mining", "Minería"],
    body: [
      "Illegal gold mining has reached the Caura basin. Machines tear up the forest floor and riverbanks, and mercury used to catch the gold ends up in the rivers and the fish.",
      "La minería ilegal de oro ha llegado a la cuenca del Caura. Las máquinas levantan el suelo de la selva y las orillas, y el mercurio que se usa para atrapar el oro acaba en los ríos y en los peces.",
    ],
  },
  {
    key: "dredge",
    layer: "mine",
    x: 78,
    y: 66,
    w: 11,
    title: ["Mining dredge", "Balsa minera"],
    kicker: ["Mining", "Minería"],
    body: [
      "Floating dredges suck up the riverbed to wash it for gold. The river turns brown and the sediment smothers the fish. Approximate zone, no exact locations.",
      "Balsas flotantes succionan el fondo del río para lavar el oro. El agua se vuelve marrón y el sedimento ahoga a los peces. Zona aproximada, sin ubicaciones exactas.",
    ],
  },
  {
    key: "macaw",
    layer: "fauna",
    x: 66,
    y: 56,
    w: 8,
    title: ["Scarlet macaw", "Guacamaya roja"],
    kicker: ["Wildlife · house colour", "Fauna · color de la casa"],
    body: [
      "Ara macao. Lives in the Caura forests and nests in tall trees. Our red: the hidden line inside every collar. Its place in ye'kwana tradition will be written with the community.",
      "Ara macao. Vive en los bosques del Caura y anida en árboles altos. Nuestro rojo: la línea escondida dentro de cada cuello. Su lugar en la tradición ye'kwana lo escribiremos con la comunidad.",
    ],
  },
  {
    key: "pauji",
    layer: "fauna",
    x: 24,
    y: 58,
    w: 9,
    title: ["Black curassow", "Paují"],
    kicker: ["Wildlife · house colour", "Fauna · color de la casa"],
    body: [
      "Crax alector. A large black bird that walks the forest floor, with a yellow beak and a curled crest. Our black: the colour of Huehanna. Its place in ye'kwana tradition will be written with the community.",
      "Crax alector. Ave grande y negra que camina por el suelo de la selva, con pico amarillo y cresta rizada. Nuestro negro: el color de Huehanna. Su lugar en la tradición ye'kwana lo escribiremos con la comunidad.",
    ],
  },
  {
    key: "frog",
    layer: "fauna",
    x: 52,
    y: 86,
    w: 8,
    title: ["Yellow-banded poison frog", "Rana flecha amarilla"],
    kicker: ["Wildlife · house colour", "Fauna · color de la casa"],
    body: [
      "Dendrobates leucomelas. A small yellow and black frog of the Guiana Shield; its colours warn that it is poisonous. Our gold: the seal of the bird. Its place in ye'kwana tradition will be written with the community.",
      "Dendrobates leucomelas. Rana pequeña amarilla y negra del Escudo Guayanés; sus colores avisan de que es venenosa. Nuestro oro: el sello del ave. Su lugar en la tradición ye'kwana lo escribiremos con la comunidad.",
    ],
  },
  {
    key: "bell",
    layer: "fauna",
    x: 18,
    y: 42,
    w: 8,
    title: ["White bellbird", "Campanero"],
    kicker: ["Wildlife · house colour", "Fauna · color de la casa"],
    body: [
      "Procnias albus. The male sings from the treetops one of the loudest calls of any bird. Our ivory: the colour of the page you are reading. Its place in ye'kwana tradition will be written with the community.",
      "Procnias albus. El macho canta desde lo alto uno de los cantos más fuertes de las aves. Nuestro marfil: el color de esta página. Su lugar en la tradición ye'kwana lo escribiremos con la comunidad.",
    ],
  },
];

/** Pixel size of each /media/fig-<key>.png. */
export const FIG_SIZE: Record<string, readonly [number, number]> = {
  tepui: [304, 272], atta: [286, 265], boat: [289, 162], dredge: [329, 263], mine: [520, 432],
  macaw: [231, 329], pauji: [267, 305], frog: [287, 210], bell: [256, 279],
};
