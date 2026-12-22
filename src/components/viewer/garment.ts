/**
 * Procedural Huehanna sweater for the 360° viewer.
 *
 * The garment is built from the tech pack measurements (cm): the torso is a
 * stack of superellipse cross-sections, sleeves are tubes swept along a curve
 * and the collar is a lathe. The knit relief, the gloss symbols and the red
 * collar line are baked into colour, normal and roughness maps on a canvas.
 */
import * as THREE from "three";

export type ModelId = "M" | "W";

const TAU = Math.PI * 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const fract = (x: number) => x - Math.floor(x);

/* ---------- styles from tech pack v4.4 (cm) ---------- */

/** Torso keyframe: [height, half width, half depth, superellipse exponent]. */
type TorsoKey = readonly [y: number, a: number, b: number, n: number];

interface Style {
  len: number;
  hem: number;
  keys: readonly TorsoKey[];
  sleeve: {
    /** Centre line of the sleeve: [x, y, z]. */
    pts: readonly (readonly [number, number, number])[];
    len: number;
    cuff: number;
    /** Radius along the sleeve: [t, radius]. */
    r: readonly (readonly [number, number])[];
  };
  tex: readonly [number, number];
  stex: readonly [number, number];
}

const STYLES: Record<ModelId, Style> = {
  M: {
    len: 68,
    hem: 6,
    keys: [[0, 19, 12.4, 2.5], [6, 19.3, 12.6, 2.5], [22, 19.9, 12.9, 2.6], [40, 20.6, 13.3, 2.6], [52, 21.1, 13.3, 2.6], [59.5, 21.6, 12.6, 2.6], [63, 20.4, 11, 2.4], [65.6, 15.5, 9.4, 2.2], [67.2, 10.5, 8, 2], [68, 7.6, 7.4, 2]],
    sleeve: {
      pts: [[11, 56.5, 0], [19, 55.6, 0.3], [23.6, 46, 0.8], [26, 32, 1.8], [27.3, 16, 3], [27.9, 1.5, 3.6]],
      len: 62,
      cuff: 7,
      r: [[0, 8.2], [0.1, 7.2], [0.2, 6.2], [0.55, 5.1], [0.86, 4.2], [0.89, 3.5], [1, 3.35]],
    },
    tex: [2048, 1280],
    stex: [1024, 1280],
  },
  W: {
    len: 50,
    hem: 4,
    keys: [[0, 13.1, 9.2, 2.3], [4, 13.4, 9.4, 2.3], [18, 14.4, 9.9, 2.4], [31, 16.4, 11, 2.5], [39, 16.9, 11, 2.5], [44, 16.3, 10.2, 2.4], [46.8, 13.4, 9, 2.2], [48.6, 9.3, 7.2, 2], [50, 6.4, 6.4, 2]],
    sleeve: {
      pts: [[6, 41.5, 0], [13.5, 40.6, 0.3], [18.4, 33, 0.8], [21.4, 21, 2], [22.4, 6, 3.6], [22.2, -11, 6.3]],
      len: 68,
      cuff: 16,
      r: [[0, 6.6], [0.1, 6.3], [0.22, 6.6], [0.42, 8.9], [0.56, 8.7], [0.66, 6.4], [0.72, 3.1], [0.78, 2.75], [1, 2.4]],
    },
    tex: [2048, 1152],
    stex: [1024, 1408],
  },
};

/** Catmull-Rom interpolation over the torso keyframes, by height. */
function spline(keys: readonly TorsoKey[], y: number, idx: 1 | 2 | 3): number {
  let i = 0;
  while (i < keys.length - 2 && y > keys[i + 1][0]) i++;
  const p0 = keys[Math.max(0, i - 1)], p1 = keys[i], p2 = keys[i + 1], p3 = keys[Math.min(keys.length - 1, i + 2)];
  const t = clamp((y - p1[0]) / (p2[0] - p1[0]), 0, 1);
  const a = p0[idx], b = p1[idx], c = p2[idx], d = p3[idx];
  return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
}
const section = (s: Style, y: number) => ({ a: spline(s.keys, y, 1), b: spline(s.keys, y, 2), n: spline(s.keys, y, 3) });

function superellipsePoint(a: number, b: number, n: number, th: number): [number, number] {
  const c = Math.cos(th), s = Math.sin(th), e = 2 / n;
  return [a * Math.sign(c) * Math.abs(c) ** e, b * Math.sign(s) * Math.abs(s) ** e];
}
function circumference(a: number, b: number, n: number): number {
  let L = 0;
  let p = superellipsePoint(a, b, n, 0);
  for (let k = 1; k <= 96; k++) {
    const q = superellipsePoint(a, b, n, (k / 96) * TAU);
    L += Math.hypot(q[0] - p[0], q[1] - p[1]);
    p = q;
  }
  return L;
}
function radiusAt(tab: Style["sleeve"]["r"], t: number): number {
  let i = 0;
  while (i < tab.length - 2 && t > tab[i + 1][0]) i++;
  const [a, ra] = tab[i], [b, rb] = tab[i + 1];
  return lerp(ra, rb, smoothstep(0, 1, clamp((t - a) / (b - a), 0, 1)));
}

/* ---------- motifs (unit box, y up) ---------- */

type Polyline = readonly (readonly [number, number])[];
type MotifId = "motai" | "awiidi" | "odosha";

const MOTIFS: Record<MotifId, readonly Polyline[]> = {
  motai: [
    [[-0.5, 0.5], [0, 0.02], [0.5, 0.5]],
    [[-0.5, -0.5], [0, -0.02], [0.5, -0.5]],
    [[-0.28, 0.5], [0, 0.22], [0.28, 0.5]],
    [[-0.28, -0.5], [0, -0.22], [0.28, -0.5]],
  ],
  awiidi: [-1, 0, 1].map((k): Polyline => {
    const c = k / 3;
    return [[c - 1 / 6, 0], [c, 0.42], [c + 1 / 6, 0], [c, -0.42], [c - 1 / 6, 0]];
  }),
  odosha: [
    [[-0.38, 0.5], [0.38, 0.5], [0.5, 0.08], [0.28, -0.5], [-0.28, -0.5], [-0.5, 0.08], [-0.38, 0.5]],
    [[-0.3, 0.26], [-0.08, 0.26], [-0.08, 0.06], [-0.3, 0.06], [-0.3, 0.26]],
    [[0.3, 0.26], [0.08, 0.26], [0.08, 0.06], [0.3, 0.06], [0.3, 0.26]],
    [[-0.26, -0.24], [-0.13, -0.1], [0, -0.24], [0.13, -0.1], [0.26, -0.24]],
  ],
};

/** One motif on the garment surface: around-position u (0–1), height y (cm), size s (cm). */
interface Placement {
  u: number;
  y: number;
  s: number;
  m: MotifId;
  sx?: number;
  lw?: number;
}

const ring = (y: number, s: number, n: number, motifs: MotifId[], o?: { sx?: number; off?: number }): Placement[] =>
  Array.from({ length: n }, (_, k) => ({ u: fract(0.25 + (k + (o?.off ?? 0)) / n), y, s, m: motifs[k % motifs.length], sx: o?.sx }));

/* ---------- baking maps ---------- */

/** Per-texel surface values written by a sampler. */
interface Texel {
  /** Height, 0–1, for the normal map. */
  h: number;
  /** Colour multiplier. */
  c: number;
  /** Roughness, 0–1. */
  r: number;
  /** Alpha, 0–1. */
  a: number;
  /** 1 paints the red collar line. */
  red: number;
  /** Symbol mask, 0–1. */
  m: number;
}
type Sampler = (u: number, v: number, y: number, uc: number, circ: number, o: Texel) => void;

interface KnitMaps {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  alphaMap: THREE.CanvasTexture | null;
}

function bake(
  W: number,
  H: number,
  len: number,
  circ: (v: number) => number,
  sample: Sampler,
  mask: Uint8ClampedArray | null,
  strength: number,
  withAlpha = false,
): KnitMaps {
  const N = W * H;
  const h = new Float32Array(N), col = new Float32Array(N), ro = new Uint8Array(N), red = new Uint8Array(N);
  const al = withAlpha ? new Uint8Array(N) : null;
  const o: Texel = { h: 0.5, c: 1, r: 0.9, a: 1, red: 0, m: 0 };
  for (let j = 0; j < H; j++) {
    const v = 1 - (j + 0.5) / H, y = v * len, C = circ(v);
    for (let i = 0; i < W; i++) {
      const k = j * W + i, u = (i + 0.5) / W;
      o.h = 0.5; o.c = 1; o.r = 0.9; o.a = 1; o.red = 0; o.m = mask ? mask[k * 4] / 255 : 0;
      sample(u, v, y, u * C, C, o);
      h[k] = o.h; col[k] = o.c; ro[k] = o.r * 255; red[k] = o.red;
      if (al) al[k] = o.a * 255;
    }
  }
  const canvas = () => Object.assign(document.createElement("canvas"), { width: W, height: H });
  const cC = canvas(), cN = canvas(), cR = canvas(), cA = al ? canvas() : null;
  const gC = cC.getContext("2d")!, gN = cN.getContext("2d")!, gR = cR.getContext("2d")!, gA = cA?.getContext("2d") ?? null;
  const dC = gC.createImageData(W, H), dN = gN.createImageData(W, H), dR = gR.createImageData(W, H), dA = gA?.createImageData(W, H) ?? null;
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const k = j * W + i, q = k * 4;
      const l = h[j * W + ((i + W - 1) % W)], r = h[j * W + ((i + 1) % W)], t = h[Math.max(0, j - 1) * W + i], b = h[Math.min(H - 1, j + 1) * W + i];
      const nx = -(r - l) * strength, ny = (t - b) * strength, nz = 1, il = 1 / Math.hypot(nx, ny, nz);
      dN.data[q] = (nx * il * 0.5 + 0.5) * 255;
      dN.data[q + 1] = (ny * il * 0.5 + 0.5) * 255;
      dN.data[q + 2] = (nz * il * 0.5 + 0.5) * 255;
      dN.data[q + 3] = 255;
      const ao = clamp(0.62 + 0.8 * (h[k] - 0.5), 0.35, 1.25) * col[k];
      if (red[k]) {
        dC.data[q] = 168; dC.data[q + 1] = 10; dC.data[q + 2] = 30;
      } else {
        const g = 22 * ao;
        dC.data[q] = g; dC.data[q + 1] = g * 0.96; dC.data[q + 2] = g * 0.94;
      }
      dC.data[q + 3] = 255;
      dR.data[q] = dR.data[q + 1] = dR.data[q + 2] = ro[k];
      dR.data[q + 3] = 255;
      if (al && dA) {
        dA.data[q] = dA.data[q + 1] = dA.data[q + 2] = al[k];
        dA.data[q + 3] = 255;
      }
    }
  gC.putImageData(dC, 0, 0); gN.putImageData(dN, 0, 0); gR.putImageData(dR, 0, 0);
  if (gA && dA) gA.putImageData(dA, 0, 0);
  const tex = (c: HTMLCanvasElement, srgb = false) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 8;
    if (srgb) t.encoding = THREE.sRGBEncoding;
    return t;
  };
  return { map: tex(cC, true), normalMap: tex(cN), roughnessMap: tex(cR), alphaMap: cA ? tex(cA) : null };
}

/** Draws the gloss symbols into a mask, wrapping around the seam. */
function drawMask(W: number, H: number, len: number, circ: (v: number) => number, placements: Placement[]): Uint8ClampedArray {
  const c = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, W, H);
  g.strokeStyle = "#fff";
  g.lineJoin = "miter";
  g.lineCap = "square";
  for (const p of placements) {
    const C0 = circ(p.y / len), lw = Math.max(0.42, p.s * (p.lw ?? 0.075));
    g.lineWidth = (lw * W) / C0;
    for (const off of [-W, 0, W])
      for (const line of MOTIFS[p.m]) {
        g.beginPath();
        for (let k = 0; k < line.length - 1; k++) {
          const A = line[k], B = line[k + 1];
          for (let q = 0; q <= 6; q++) {
            const t = q / 6;
            const dx = lerp(A[0], B[0], t) * p.s * (p.sx ?? 1), dy = lerp(A[1], B[1], t) * p.s;
            const y = p.y + dy, u = p.u + dx / circ(y / len);
            const X = u * W + off, Y = (1 - y / len) * H;
            if (k || q) g.lineTo(X, Y);
            else g.moveTo(X, Y);
          }
        }
        g.stroke();
      }
  }
  return g.getImageData(0, 0, W, H).data;
}

/* ---------- materials ---------- */

function knitMaterial(maps: KnitMaps, extra: THREE.MeshStandardMaterialParameters = {}) {
  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: maps.map,
    normalMap: maps.normalMap,
    normalScale: new THREE.Vector2(1, 1),
    roughnessMap: maps.roughnessMap,
    roughness: 1,
    metalness: 0,
    envMapIntensity: 0.55,
    side: THREE.DoubleSide,
    ...(maps.alphaMap ? { alphaMap: maps.alphaMap, alphaTest: 0.5 } : {}),
    ...extra,
  });
}
const gold = () => new THREE.MeshStandardMaterial({ color: 0xe2b25c, metalness: 1, roughness: 0.28, envMapIntensity: 1.4 });

/* ---------- body ---------- */

function torso(st: Style, id: ModelId): THREE.Object3D {
  const R = 240, C = 384, len = st.len;
  const pos: number[] = [], uv: number[] = [], ix: number[] = [];
  const circ = (v: number) => {
    const p = section(st, v * len);
    return circumference(p.a, p.b, p.n);
  };
  // Women: knitted pleats fanning out from the collar.
  const pleat = (u: number, y: number) => (id === "W" ? smoothstep(27, 44, y) * 0.55 * Math.pow(0.5 + 0.5 * Math.cos(TAU * (fract(u * 38) - 0.5)), 5) : 0);
  for (let j = 0; j <= R; j++) {
    const y = (j / R) * len, p = section(st, y);
    for (let i = 0; i <= C; i++) {
      const u = i / C;
      let [x, z] = superellipsePoint(p.a, p.b, p.n, u * TAU);
      const d = pleat(u, y);
      if (d) {
        const L = Math.hypot(x, z);
        x += (x / L) * d;
        z += (z / L) * d;
      }
      pos.push(x, y, z);
      uv.push(u, j / R);
    }
  }
  for (let j = 0; j < R; j++)
    for (let i = 0; i < C; i++) {
      const a = j * (C + 1) + i, b = a + 1, c = a + C + 1, d = c + 1;
      ix.push(a, c, b, b, c, d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(ix);
  g.computeVertexNormals();

  const [W, H] = st.tex;
  let pl: Placement[];
  if (id === "M")
    pl = [
      ...ring(60.5, 8.5, 9, ["motai", "odosha"]),
      ...ring(51, 6, 12, ["awiidi"], { sx: 1.25, off: 0.5 }),
      ...ring(44.2, 4, 18, ["motai", "odosha"]),
      ...ring(38.6, 2.6, 24, ["awiidi"], { sx: 1.2, off: 0.5 }),
    ];
  else
    pl = [
      ...ring(45.3, 2.4, 19, ["awiidi"], { sx: 0.5 }),
      ...ring(39.5, 3.6, 19, ["motai", "odosha"], { sx: 0.55 }),
      ...ring(33.2, 4.6, 19, ["odosha", "motai"], { sx: 0.5 }),
    ].filter((p) => Math.abs(p.u - 0.75) >= 0.04); // keep the back keyhole clear
  const mask = drawMask(W, H, len, circ, pl);

  // Women: tear-drop keyhole at the centre back (signed distance in cm).
  const keyhole = (u: number, y: number) => {
    if (id !== "W") return 1e9;
    const t = (len - 1.2 - y) / 18;
    if (t < 0 || t > 1) return 1e9;
    const w = 1.5 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.04)), 0.8) * Math.min(1, 0.25 + t * 1.4);
    return Math.abs(u - 0.75) * circ(y / len) - w;
  };
  const maps = bake(
    W,
    H,
    len,
    circ,
    (u, v, y, uc, _C, o) => {
      let h: number;
      if (y < st.hem) h = 0.5 + 0.38 * Math.cos((TAU * uc) / 0.42); // rib
      else if (id === "M") {
        // 1×1 cm basketweave, with rays falling from the collar
        const bx = Math.floor(uc / 1.05), by = Math.floor(y / 1.05), fx = fract(uc / 1.05), fy = fract(y / 1.05);
        h = (bx + by) & 1 ? 0.5 + 0.2 * Math.cos(TAU * fx * 3) : 0.5 + 0.2 * Math.cos(TAU * fy * 3);
        h += 0.05 * Math.cos(TAU * uc * 4.8);
        const ry = smoothstep(34, len - 6, y);
        if (ry > 0) {
          const r = Math.exp(-(((fract(u * 48) - 0.5) / 0.055) ** 2));
          h = lerp(h, 0.45, ry * 0.6) + ry * 0.55 * r;
        }
      } else {
        h = 0.5 + 0.09 * Math.cos(TAU * uc * 5) + 0.03 * Math.cos(TAU * y * 5);
        const ry = smoothstep(27, 44, y);
        if (ry > 0) h += ry * 0.9 * Math.pow(0.5 + 0.5 * Math.cos(TAU * (fract(u * 38) - 0.5)), 5) - ry * 0.15;
      }
      if (o.m > 0) {
        h = lerp(h, 0.62 + 0.05 * Math.cos(TAU * uc * 5), o.m);
        o.r = lerp(o.r, 0.5, o.m);
        o.c = lerp(1, 1.1, o.m);
      }
      if (id === "W") {
        const d = keyhole(u, y);
        if (d < 0) o.a = 0;
        else if (d < 0.45) {
          h = 0.85;
          o.r = 0.75;
        }
      }
      o.h = h;
    },
    mask,
    id === "M" ? 9 : 10,
    id === "W",
  );
  const m = new THREE.Mesh(g, knitMaterial(maps));
  m.castShadow = m.receiveShadow = true;
  if (id !== "W") return m;

  // Skin under the back keyhole (an invisible mannequin would otherwise show only black).
  const sg = g.clone();
  const P = sg.attributes.position as THREE.BufferAttribute, Nn = sg.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) - Nn.getX(i) * 0.9, P.getY(i), P.getZ(i) - Nn.getZ(i) * 0.9);
  const skin = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x6e4a38, roughness: 0.6, side: THREE.DoubleSide }));
  skin.receiveShadow = true;
  const grp = new THREE.Group();
  grp.add(m, skin);
  return grp;
}

function sleeves(st: Style, id: ModelId): THREE.Group {
  const s = st.sleeve, R = 200, C = 160, L = s.len, grp = new THREE.Group();
  const circ = (v: number) => TAU * radiusAt(s.r, 1 - v);
  const [W, H] = st.stex;
  const pl =
    id === "M"
      ? [...ring(L - 5.5, 4.2, 6, ["motai", "odosha"], { off: 0.5 }), ...ring(L - 11, 2.6, 8, ["awiidi"], { sx: 1.1 })]
      : ring(L - 6, 2.4, 6, ["awiidi"], { sx: 0.6 });
  const mask = drawMask(W, H, L, circ, pl.map((p) => ({ ...p, u: fract(p.u + 0.25) })));
  const maps = bake(
    W,
    H,
    L,
    circ,
    (u, v, y, uc, _C, o) => {
      const dl = (1 - v) * L;
      let h: number;
      if (L - dl > 0 && dl > L - s.cuff) h = 0.5 + 0.4 * Math.cos((TAU * uc) / 0.42);
      else if (id === "M") {
        const bx = Math.floor(uc / 1.05), by = Math.floor(y / 1.05), fx = fract(uc / 1.05), fy = fract(y / 1.05);
        h = (bx + by) & 1 ? 0.5 + 0.2 * Math.cos(TAU * fx * 3) : 0.5 + 0.2 * Math.cos(TAU * fy * 3);
        const ry = smoothstep(L - 16, L - 2, y);
        if (ry > 0) h = lerp(h, 0.45, ry * 0.5) + ry * 0.45 * Math.exp(-(((fract(u * 14) - 0.5) / 0.06) ** 2));
      } else h = 0.5 + 0.09 * Math.cos(TAU * uc * 5) + 0.03 * Math.cos(TAU * y * 5);
      if (o.m > 0) {
        h = lerp(h, 0.62, o.m);
        o.r = lerp(o.r, 0.5, o.m);
        o.c = lerp(1, 1.1, o.m);
      }
      o.h = h;
    },
    mask,
    9,
  );
  const mat = knitMaterial(maps);
  for (const side of [1, -1]) {
    const curve = new THREE.CatmullRomCurve3(s.pts.map((p) => new THREE.Vector3(p[0] * side, p[1], p[2])));
    const frames = curve.computeFrenetFrames(R, false);
    const pos: number[] = [], uv: number[] = [], ix: number[] = [];
    for (let j = 0; j <= R; j++) {
      const t = j / R, P = curve.getPointAt(t), N = frames.normals[j], B = frames.binormals[j], r = radiusAt(s.r, t);
      for (let i = 0; i <= C; i++) {
        const u = i / C, a = u * TAU;
        let rr = r;
        // Women: balloon sleeve gathered into the long cuff.
        if (id === "W")
          rr *= 1 + (smoothstep(0.5, 0.66, t) * (1 - smoothstep(0.7, 0.73, t)) * 0.09 + smoothstep(0, 0.06, t) * (1 - smoothstep(0.12, 0.2, t)) * 0.05) * Math.cos(a * 22);
        rr *= 1 + 0.012 * Math.sin(a * 3 + t * 9);
        const cx = Math.cos(a) * rr, cy = Math.sin(a) * rr * 0.93;
        pos.push(P.x + N.x * cx + B.x * cy, P.y + N.y * cx + B.y * cy, P.z + N.z * cx + B.z * cy);
        uv.push(side > 0 ? u : 1 - u, 1 - t);
      }
    }
    for (let j = 0; j < R; j++)
      for (let i = 0; i < C; i++) {
        const a = j * (C + 1) + i, b = a + 1, c = a + C + 1, d = c + 1;
        ix.push(a, c, b, b, c, d);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    grp.add(m);
  }
  return grp;
}

/** Men: double turn-down collar. Women: funnel neck open at the back. Red line under the fold. */
function collar(id: ModelId): THREE.Group {
  const pts: THREE.Vector2[] = [];
  let redA: number, redB: number;
  if (id === "M") {
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      pts.push(new THREE.Vector2(lerp(7.25, 7.95, t) + 0.08 * Math.sin(Math.PI * t), lerp(66.2, 75, t)));
    }
    for (let k = 1; k <= 12; k++) {
      const a = (k / 12) * Math.PI;
      pts.push(new THREE.Vector2(7.6 + 0.36 * Math.cos(a), 75 + 0.36 * Math.sin(a)));
    }
    const s = pts.length;
    for (let k = 1; k <= 24; k++) {
      const t = k / 24;
      pts.push(new THREE.Vector2(lerp(7.24, 6.95, t), lerp(75, 67, t)));
    }
    redA = (s - 1 + 0.4) / (pts.length - 1);
    redB = (s - 1 + 0.95) / (pts.length - 1);
  } else {
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      pts.push(new THREE.Vector2(6.35 - 0.45 * Math.sin(Math.PI * t * 0.9) + 0.25 * t * t, lerp(48.3, 61.6, t)));
    }
    for (let k = 1; k <= 12; k++) {
      const a = (k / 12) * Math.PI;
      pts.push(new THREE.Vector2(6.2 + 0.25 * Math.cos(a), 61.6 + 0.25 * Math.sin(a)));
    }
    const s = pts.length;
    for (let k = 1; k <= 24; k++) {
      const t = k / 24;
      pts.push(new THREE.Vector2(5.95 - 0.4 * Math.sin(Math.PI * t * 0.9), lerp(61.6, 48.6, t)));
    }
    redA = (s - 1 + 0.6) / (pts.length - 1);
    redB = (s - 1 + 1.4) / (pts.length - 1);
  }
  const gap = id === "W" ? 0.035 : 0;
  const g = new THREE.LatheGeometry(pts, 256, id === "W" ? Math.PI + gap : 0, TAU - 2 * gap);
  const ribScale = id === "W" ? (TAU - 2 * gap) / TAU : 1;
  const maps = bake(
    1024,
    512,
    1,
    () => 44,
    (u, v, _y, _uc, _C, o) => {
      o.h = 0.5 + 0.42 * Math.cos(TAU * (u * 48 * ribScale));
      if (v > redA && v < redB) o.red = 1;
    },
    null,
    5,
  );
  maps.normalMap.wrapS = THREE.ClampToEdgeWrapping;
  const m = new THREE.Mesh(g, knitMaterial(maps, { envMapIntensity: 0.5 }));
  m.castShadow = m.receiveShadow = true;
  const grp = new THREE.Group();
  grp.add(m);
  return grp;
}

/** Men: engraved gold bird button, 18 mm (tech pack v4.5), on the wearer's left, 4.5 cm off centre. */
function birdButton(): THREE.Group {
  const tx = new THREE.TextureLoader().load("/media/boton-textura-3d.jpg");
  tx.encoding = THREE.sRGBEncoding;
  const R = 0.9; // radius in cm
  const g = new THREE.SphereGeometry(R, 48, 24, 0, TAU, 0, Math.PI / 2);
  g.scale(1, 1, 0.55);
  // planar UVs on the face
  const p = g.attributes.position as THREE.BufferAttribute, uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / (2.1 * R), 0.5 + p.getZ(i) / (2.1 * R));
  const m = new THREE.Mesh(
    g,
    new THREE.MeshStandardMaterial({ map: tx, bumpMap: tx, bumpScale: 0.02, metalness: 1, roughness: 0.3, color: 0xffffff, envMapIntensity: 1.5 }),
  );
  m.rotation.set(Math.PI / 2, 0, 0);
  m.castShadow = true;
  const pivot = new THREE.Group();
  pivot.add(m);
  const phi = 4.5 / 7.95, r = 7.98;
  pivot.position.set(Math.sin(phi) * r, 73, Math.cos(phi) * r);
  pivot.lookAt(Math.sin(phi) * 30, 73, Math.cos(phi) * 30);
  const holder = new THREE.Group();
  holder.add(pivot);
  return holder;
}

/** Women: hook at the collar, fine chain down the back and a removable gold bar. */
function backChain(st: Style): THREE.Group {
  const grp = new THREE.Group(), pts: THREE.Vector3[] = [], mat = gold();
  for (let y = 61.4; y >= 48.3; y -= 0.5) {
    const t = (y - 48.3) / 13.3;
    const r = 6.35 - 0.45 * Math.sin(Math.PI * t * 0.9) + 0.25 * t * t;
    pts.push(new THREE.Vector3(0, y, -(r + 0.12)));
  }
  const end = st.len - 1.2 - 18 - 3;
  for (let y = 48; y >= end; y -= 0.5) pts.push(new THREE.Vector3(0, y, -(section(st, y).b + 0.25)));
  const chain = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.055, 8, false), mat);
  chain.castShadow = true;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.3, 20), mat);
  bar.position.set(0, end - 1.15, -(section(st, end - 1.15).b + 0.3));
  bar.castShadow = true;
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.07, 12, 32), mat);
  hook.position.set(0, 61.5, -6.4);
  grp.add(chain, bar, hook);
  return grp;
}

/** Builds the whole sweater. `userData.centre` is the height the camera orbits around. */
export function buildGarment(id: ModelId): THREE.Group {
  const st = STYLES[id];
  const g = new THREE.Group();
  g.add(torso(st, id), sleeves(st, id), collar(id), id === "M" ? birdButton() : backChain(st));
  g.userData.centre = id === "M" ? 42 : 30;
  return g;
}
