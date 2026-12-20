   
                                                                     
  
                                                                               
                                                                                        
  
                                                                                    
                                                                                          
                                                                                   
  
                                                          
                                                                                          
   

import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import gsap from "gsap";

const BG = 0x080810;
const PURPLE = 0x7c5cff;

                                                   
const PATH = [
  [33, 8],
  [15, 8],
  [9, 14.5],
  [15, 20],
  [26, 20],
  [32, 25.5],
  [26, 31],
  [7, 31],
];
const STROKE = 6;
const CUT_1 = 17;
const CUT_2 = 28;
const WORLD_SCALE = 0.1;                               
const S_WIDTH = 29 * WORLD_SCALE;              
const DEPTH = 4.4;                            

                                 

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const norm = (v) => {
  const l = Math.hypot(v[0], v[1]) || 1;
  return [v[0] / l, v[1] / l];
};
const perp = (d) => [-d[1], d[0]];

                                                                 
function strokePolygon(pts, width) {
  const h = width / 2;
  const dirs = pts.slice(1).map((p, i) => norm(sub(p, pts[i])));
  const left = [];
  const right = [];
  pts.forEach((p, i) => {
    let off;
    if (i === 0) off = perp(dirs[0]).map((v) => v * h);
    else if (i === pts.length - 1) off = perp(dirs[i - 1]).map((v) => v * h);
    else {
      const n1 = perp(dirs[i - 1]);
      const n2 = perp(dirs[i]);
      const m = norm([n1[0] + n2[0], n1[1] + n2[1]]);
      const k = h / (m[0] * n1[0] + m[1] * n1[1]);
      off = [m[0] * k, m[1] * k];
    }
    left.push([p[0] + off[0], p[1] + off[1]]);
    right.push([p[0] - off[0], p[1] - off[1]]);
  });
  return [...left, ...right.reverse()];
}

                                                                    
function clip(poly, f) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const fa = f(a);
    const fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

function buildPieces() {
  const outline = strokePolygon(PATH, STROKE);
  const bands = [
    { name: "top", poly: clip(outline, (p) => CUT_1 - p[1]) },
    { name: "mid", poly: clip(clip(outline, (p) => p[1] - CUT_1), (p) => CUT_2 - p[1]) },
    { name: "bottom", poly: clip(outline, (p) => p[1] - CUT_2) },
  ];
  return bands.map(({ name, poly }) => {
                                                                   
    const shape = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x - 20, -(y - 19.5))));
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.4,
      bevelSize: 0.28,
      bevelSegments: 3,
      curveSegments: 1,
    });
    geo.translate(0, 0, -DEPTH / 2);
    return { name, geo };
  });
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grad.addColorStop(0.6, "rgba(255,255,255,0.1)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

                                

export function createIntro3D({ host, anchor, onBrand, onSequenceDone, onFail }) {
  const mobile = window.matchMedia("(max-width: 767px)").matches || navigator.maxTouchPoints > 0;
  const FOV = 32;
  const TAN = Math.tan((FOV * Math.PI) / 360);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.setClearColor(BG, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  let disposed = false;
  const onLost = (e) => {
    e.preventDefault();
    onFail?.();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 10, 40);

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.01, 200);

                                                                      
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envTex = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0;
  envScene.traverse((o) => {
    o.geometry?.dispose();
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
  });
  pmrem.dispose();

         
  const logo = new THREE.Group();
  logo.scale.setScalar(WORLD_SCALE);
  scene.add(logo);
  const tints = { top: 0x8a6bff, mid: 0x6d49f2, bottom: 0x5334d4 };
  const pieceObjs = buildPieces().map(({ name, geo }) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: tints[name],
      metalness: 0.72,
      roughness: 0.34,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
      envMapIntensity: 0.9,
    });
    const mesh = new THREE.Mesh(geo, mat);
    logo.add(mesh);
    return { name, mesh };
  });
  const piece = (n) => pieceObjs.find((p) => p.name === n).mesh;

            
  const key = new THREE.DirectionalLight(0xe6deff, 0);
  key.position.set(-3, 4, 6);
  const rim = new THREE.DirectionalLight(PURPLE, 0);
  rim.position.set(4, -2, -3);
  const travel = new THREE.PointLight(0xb9a8ff, 0, 7, 2);                                  
  travel.position.set(-2.6, 0.2, 0.9);
  const far = new THREE.PointLight(PURPLE, 0, 30, 2);
  far.position.set(0, 0, -2);
  scene.add(key, rim, travel, far);

                         
  const glowTex = glowTexture();
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: PURPLE, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false });
  const glow = new THREE.Sprite(glowMat);
  glow.position.set(0, 0, -0.9);
  glow.scale.setScalar(1);
  scene.add(glow);
  const flareMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xd9d0ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false });
  const flare = new THREE.Sprite(flareMat);
  flare.scale.setScalar(1.1);
  scene.add(flare);

                               
  const COUNT = mobile ? 70 : 150;
  const pos = new Float32Array(COUNT * 3);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (rnd() - 0.5) * 22;
    pos[i * 3 + 1] = (rnd() - 0.5) * 12;
    pos[i * 3 + 2] = (rnd() - 0.5) * 18;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.PointsMaterial({ color: 0xbfb0ff, size: 0.05, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

                                             

  const cam = { k: 3.4, az: -0.35, el: 0.12 };
  let unit = 8;                                                                

  const layout = () => {
    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const hr = host.getBoundingClientRect();
    const ar = anchor.getBoundingClientRect();
    const cx = ar.left + ar.width / 2 - hr.left;
    const cy = ar.top + ar.height / 2 - hr.top;
                                                    
    camera.setViewOffset(w, h, -(cx - w / 2), -(cy - h / 2), w, h);
    const targetPx = Math.max(110, ar.width * 0.46);
    unit = (S_WIDTH * h) / (2 * TAN * targetPx);
    scene.fog.near = unit * 1.5;
    scene.fog.far = unit * 7;
    camera.updateProjectionMatrix();
  };
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(host);

  const placeCamera = () => {
    const d = cam.k * unit;
    const ce = Math.cos(cam.el);
    camera.position.set(d * Math.sin(cam.az) * ce, d * Math.sin(cam.el), d * Math.cos(cam.az) * ce);
    camera.lookAt(0, 0, 0);
  };

                                                           

  const t0 = performance.now();
  const tick = () => {
    const t = (performance.now() - t0) / 1000;
    dust.rotation.y = t * 0.012;
    dust.rotation.x = Math.sin(t * 0.05) * 0.02;
    placeCamera();
    renderer.render(scene, camera);
  };
  gsap.ticker.add(tick);

                                               

  const pieceFrom = {
    top: { x: 9, y: 5, z: -7, rx: 0.5, ry: 1.3, rz: 0.7 },
    mid: { x: 0, y: -8, z: 5, rx: -1.0, ry: 0.4, rz: -0.3 },
    bottom: { x: -9, y: -4, z: -5, rx: 0.4, ry: -1.2, rz: -0.6 },
  };
  Object.entries(pieceFrom).forEach(([n, f]) => {
    const m = piece(n === "mid" ? "mid" : n);
    m.position.set(f.x, f.y, f.z);
    m.rotation.set(f.rx, f.ry, f.rz);
    m.visible = true;
  });
  placeCamera();

  const intro = gsap.timeline({
    onComplete: () => onSequenceDone?.(),
  });

  const E = "power2.inOut";
                                                                           
  intro
    .to(dustMat, { opacity: 0.55, duration: 2.4, ease: "power1.out" }, 0)
    .to(glowMat, { opacity: 0.9, duration: 1.6, ease: "power2.out" }, 0.1)
    .fromTo(glow.scale, { x: 0.6, y: 0.6 }, { x: 5.5, y: 5.5, duration: 2.6, ease: "power2.out" }, 0.1)
    .to(far, { intensity: 40, duration: 1.8, ease: "power2.out" }, 0.2)
    .to(cam, { k: 2.7, az: -0.2, el: 0.1, duration: 1.5, ease: "sine.inOut" }, 0)
                                                                  
    .to(scene, { environmentIntensity: 0.45, duration: 1.8, ease: "power2.out" }, 0.9)
    .to(key, { intensity: 1.3, duration: 1.6, ease: "power2.out" }, 0.9)
    .to(rim, { intensity: 1.6, duration: 1.6, ease: "power2.out" }, 1.0);
  [
    ["mid", 0.9],
    ["top", 1.25],
    ["bottom", 1.55],
  ].forEach(([n, at]) => {
    const m = piece(n);
    intro.to(m.position, { x: 0, y: 0, z: 0, duration: 1.7, ease: "power3.out" }, at);
    intro.to(m.rotation, { x: 0, y: 0, z: 0, duration: 1.7, ease: "power3.out" }, at);
  });
  intro
    .to(cam, { k: 1.7, az: 0.2, el: 0.12, duration: 1.5, ease: E }, 1.5)
                                                                                                  
    .to(cam, { k: 1.15, az: 1.2, el: 0.3, duration: 1.4, ease: E }, 3.0)
    .to(cam, { k: 0.85, az: -0.9, el: -0.06, duration: 1.6, ease: E }, 4.4)
    .to(cam, { k: 0.62, az: -0.3, el: 0.04, duration: 0.8, ease: "power1.inOut" }, 6.0)
    .to(cam, { k: 1, az: 0, el: 0, duration: 1.1, ease: "power3.inOut" }, 6.8)
                                                                   
    .call(() => onBrand?.(), null, 7.3)
    .to(travel, { intensity: 14, duration: 0.3, ease: "power1.out" }, 7.0)
    .fromTo(travel.position, { x: -2.6 }, { x: 2.6, duration: 1.3, ease: "power2.inOut" }, 7.0)
    .to(flareMat, { opacity: 0.8, duration: 0.3 }, 7.0)
    .fromTo(flare.position, { x: -2.6, y: 0.1, z: 0.6 }, { x: 2.6, y: 0.1, z: 0.6, duration: 1.3, ease: "power2.inOut" }, 7.0)
    .to(flareMat, { opacity: 0, duration: 0.4 }, 8.0)
    .to(travel, { intensity: 0, duration: 0.5 }, 8.0)
    .to(logo.position, { z: 0.05, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, 7.9);
  intro.timeScale(1.22);

                                                             

  const dive = () => {
    const tl = gsap.timeline();
    tl.to(cam, { k: 0.03, az: 0, el: 0, duration: 1.2, ease: "power3.in" }, 0)
      .to(glowMat, { opacity: 1, duration: 1.0, ease: "power2.in" }, 0)
      .to(glow.scale, { x: 14, y: 14, duration: 1.2, ease: "power2.in" }, 0)
      .to(travel, { intensity: 30, duration: 0.8, ease: "power2.in" }, 0);
    return tl;
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    gsap.ticker.remove(tick);
    intro.kill();
    ro.disconnect();
    canvas.removeEventListener("webglcontextlost", onLost);
    scene.traverse((o) => {
      o.geometry?.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    glowTex.dispose();
    envTex.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };

  return { dive, dispose };
}