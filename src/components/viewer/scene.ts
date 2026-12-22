/**
 * three.js stage for the 360° viewer: studio lighting, orbit controls, camera
 * moves between preset views, and screen positions for the labels.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { BASE_SIZE, MEASUREMENTS, TAGS } from "./data";
import { buildGarment, type ModelId } from "./garment";

export type CameraView = "F" | "L" | "B" | "D";

export interface ViewerStage {
  show: (id: ModelId) => void;
  setSize: (index: number) => void;
  go: (view: CameraView) => void;
  setAutoRotate: (on: boolean) => void;
  setTagsVisible: (on: boolean) => void;
  dispose: () => void;
}

const smoothstep = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

export function createViewerStage(
  stage: HTMLElement,
  tagBox: HTMLElement,
  events: { onReady: () => void; onAutoRotateStop: () => void },
): ViewerStage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, 1, 2000);

  // Environment: a soft photo studio, baked into a reflection map.
  {
    const es = new THREE.Scene();
    es.add(new THREE.Mesh(new THREE.BoxGeometry(100, 60, 100), new THREE.MeshBasicMaterial({ color: 0x3a3632, side: THREE.BackSide })));
    const panel = (w: number, h: number, x: number, y: number, z: number, c: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      es.add(m);
    };
    panel(40, 30, 30, 20, 40, 0xfff3e2);
    panel(30, 40, -45, 10, -20, 0xb9c4d6);
    panel(60, 10, 0, 29, 0, 0xffffff);
    panel(20, 30, -30, 0, 45, 0x8a837c);
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(es, 0.04).texture;
    pm.dispose();
  }
  scene.add(new THREE.HemisphereLight(0xfff6ea, 0x3a332e, 0.55));
  const key = new THREE.DirectionalLight(0xfff1df, 2.4);
  key.position.set(60, 110, 90);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 10, far: 400 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.15;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xd6e0ff, 1.3);
  rim.position.set(-80, 70, -90);
  const fill = new THREE.DirectionalLight(0xffe9d6, 0.45);
  fill.position.set(-90, 20, 60);
  scene.add(rim, fill);

  // Contact shadow on the floor.
  {
    const c = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
    const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(0,0,0,.45)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 50),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = -24;
    scene.add(m);
  }

  const ctl = new OrbitControls(cam, renderer.domElement);
  Object.assign(ctl, {
    enablePan: false,
    enableDamping: true,
    minDistance: 28,
    maxDistance: 330,
    minPolarAngle: 0.28 * Math.PI,
    maxPolarAngle: 0.66 * Math.PI,
    autoRotate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    autoRotateSpeed: 1.1,
  });
  const stopRotate = () => {
    ctl.autoRotate = false;
    events.onAutoRotateStop();
  };
  renderer.domElement.addEventListener("pointerdown", stopRotate);

  const cache: Partial<Record<ModelId, THREE.Group>> = {};
  let current: THREE.Group | null = null;
  let currentId: ModelId = "M";
  let size = BASE_SIZE;
  let tagsOn = true;
  let anim: { p0: THREE.Vector3; t0: THREE.Vector3; p: THREE.Vector3; t: THREE.Vector3; s: number } | null = null;

  const applySize = () => {
    if (!current) return;
    const m = MEASUREMENTS[currentId];
    const k = m[0][2][size] / m[0][2][BASE_SIZE];
    const ky = m[1][2][size] / m[1][2][BASE_SIZE];
    current.scale.set(k, ky, k);
  };

  const viewOf = (v: CameraView) => {
    const c = current!.userData.centre as number, men = currentId === "M";
    if (v === "F") return { p: [0, c + 14, men ? 235 : 200], t: [0, c, 0] };
    if (v === "L") return { p: [men ? 235 : 200, c + 10, 0], t: [0, c, 0] };
    if (v === "B") return { p: [0, c + 14, men ? -235 : -200], t: [0, c, 0] };
    return men ? { p: [22, 78, 36], t: [3, 72, 6] } : { p: [-6, 52, -38], t: [0, 44, -6] };
  };
  const go = (v: CameraView, now = false) => {
    if (!current) return;
    const d = viewOf(v);
    const p = new THREE.Vector3(...d.p), t = new THREE.Vector3(...d.t);
    if (now) {
      cam.position.copy(p);
      ctl.target.copy(t);
      return;
    }
    anim = { p0: cam.position.clone(), t0: ctl.target.clone(), p, t, s: performance.now() };
  };

  const v = new THREE.Vector3(), n = new THREE.Vector3(), toCam = new THREE.Vector3();
  const placeTags = () => {
    if (!current) return;
    const w = stage.clientWidth, h = stage.clientHeight, els = tagBox.children, list = TAGS[currentId];
    for (let i = 0; i < els.length && i < list.length; i++) {
      const tag = list[i], e = els[i] as HTMLElement;
      v.set(...tag.p).multiply(current.scale);
      n.set(...tag.n).normalize();
      toCam.copy(cam.position).sub(v);
      const facing = tagsOn && n.dot(toCam.normalize()) > 0.25;
      v.project(cam);
      const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
      e.style.opacity = facing && v.z < 1 ? "1" : "0";
      e.style.transform = `translate(${tag.left ? x - 200 + 6 : x - 6}px,${y - 9}px)`;
    }
  };

  const show = (id: ModelId) => {
    const g = (cache[id] ??= buildGarment(id));
    if (current) scene.remove(current);
    current = g;
    currentId = id;
    scene.add(g);
    applySize();
    key.target.position.set(0, g.userData.centre, 0);
    ctl.target.set(0, g.userData.centre, 0);
    go("F", true);
    events.onReady();
  };

  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  let raf = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (anim) {
      const k = smoothstep((now - anim.s) / 900);
      cam.position.lerpVectors(anim.p0, anim.p, k);
      ctl.target.lerpVectors(anim.t0, anim.t, k);
      if (k >= 1) anim = null;
    }
    ctl.update();
    renderer.render(scene, cam);
    placeTags();
  };
  raf = requestAnimationFrame(tick);

  return {
    show,
    setSize: (i) => {
      size = i;
      applySize();
    },
    go: (view) => go(view),
    setAutoRotate: (on) => {
      ctl.autoRotate = on;
    },
    setTagsVisible: (on) => {
      tagsOn = on;
      placeTags();
    },
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      ctl.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m: THREE.Material & { map?: THREE.Texture | null }) => {
            m.map?.dispose();
            m.dispose();
          });
        }
      });
      Object.values(cache).forEach((g) => g?.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose()));
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
