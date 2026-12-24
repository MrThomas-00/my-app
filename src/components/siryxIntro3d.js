/**
 * siryxIntro3d.js: ØªØ¨Ø¯ÛŒÙ„ Ù†Ø´Ø§Ù† SIRYX Ø¨Ù‡ ÙˆØ±Ø¯Ù…Ø§Ø±Ú© (Three.js + GSAP)
 *
 * ÙÙ‚Ø· ÙˆÙ‚ØªÛŒ Ù„Ø§Ø²Ù… Ø¨Ø§Ø´Ø¯ Ø¨Ø§ import() Ù¾ÙˆÛŒØ§ Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ Ù…ÛŒâ€ŒØ´ÙˆØ¯ØŒ Ù¾Ø³ three Ø¯Ø± Ø¨Ø§Ù†Ø¯Ù„ Ø§ØµÙ„ÛŒ Ù†ÛŒØ³Øª.
 *
 *   const intro = createIntro3D({ host, anchor, wordAnchor, onClean, onSequenceDone, onFail });
 *   intro.progress()  // Û° ØªØ§ Û±Ø› Ø¯Ø±Ø³Øª Ù‚Ø¨Ù„ Ø§Ø² ØµØ­Ù†Ù‡â€ŒÛŒ Ù¾Ø§ÛŒØ§Ù†ÛŒ Ø¨Ù‡ Û± Ù…ÛŒâ€ŒØ±Ø³Ø¯ (Ø¨Ø±Ø§ÛŒ Ù†ÙˆØ§Ø± Ø¨Ø§Ø±Ú¯Ø°Ø§Ø±ÛŒ)
 *   intro.dispose()   // Ø­Ù„Ù‚Ù‡â€ŒÛŒ Ø±Ù†Ø¯Ø± Ø±Ø§ Ù…ÛŒâ€ŒØ§ÛŒØ³ØªØ§Ù†Ø¯ Ùˆ Ù‡Ù…Ù‡â€ŒÛŒ Ù…Ù†Ø§Ø¨Ø¹ GPU Ø±Ø§ Ø¢Ø²Ø§Ø¯ Ù…ÛŒâ€ŒÚ©Ù†Ø¯
 *
 * host        Ø§Ù„Ù…Ø§Ù†ÛŒ Ú©Ù‡ canvas ØªÙ…Ø§Ù…â€ŒØµÙØ­Ù‡ Ø¯Ø± Ø¢Ù† Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯.
 * anchor      Ø§Ù†Ø¯Ø§Ø²Ù‡â€ŒÛŒ Ù†Ø´Ø§Ù† Ø±ÙˆÛŒ ØµÙØ­Ù‡ (Ù…Ø±Ú©Ø² ØµÙØ­Ù‡).
 * wordAnchor  Ø§Ù†Ø¯Ø§Ø²Ù‡ Ùˆ Ø¬Ø§ÛŒ Ù†Ù‡Ø§ÛŒÛŒ ÙˆØ±Ø¯Ù…Ø§Ø±Ú© (Ù…Ø±Ú©Ø² ØµÙØ­Ù‡).
 *
 * ØªØ±ØªÛŒØ¨:
 *   Û±) Ù†Ø´Ø§Ù† S Ø§Ø² ØªØ§Ø±ÛŒÚ©ÛŒ Ø±ÙˆØ´Ù† Ù…ÛŒâ€ŒØ´ÙˆØ¯.
 *   Û²) Ù‚Ø·Ø¹Ù‡â€ŒÙ‡Ø§ÛŒØ´ Ø¨Ø§ ÛŒÚ© Ù…ÙˆØ¬ Ù…ÙˆØ±Ø¨ Ø´ÙØ§Ù Ùˆ Ù…Ø­Ùˆ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.
 *   Û³) Ø­Ø±ÙˆÙ SIRYX ÙØ´Ø±Ø¯Ù‡ØŒ Ø¯Ø§Ø®Ù„ Ù‡Ù…Ø§Ù† Ø´Ú©Ù„ S Ùˆ Ø¨Ø§ Ø±Ù†Ú¯ Ù‡Ù…Ø§Ù† Ù†Ù‚Ø·Ù‡ Ù…ØªÙˆÙ„Ø¯ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯Ø›
 *      Ø¨Ø¹Ø¯ Ù…Ø±Ø² Ø¯ÛŒØ¯Ù‡â€ŒØ´Ø¯Ù† Ø§Ø² Ø´Ú©Ù„ S Ø¨Ù‡ Ø¨ÛŒØ±ÙˆÙ† Ø±Ø´Ø¯ Ù…ÛŒâ€ŒÚ©Ù†Ø¯ Ùˆ Ø­Ø±ÙˆÙ Ø¨Ø§Ø² Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯.
 *   Û´) ÙÙ‚Ø· ÙˆØ±Ø¯Ù…Ø§Ø±Ú©ØŒ Ø¯Ù‚ÛŒÙ‚Ø§Ù‹ ÙˆØ³Ø· ØµÙØ­Ù‡.
 */

import * as THREE from "three";
import gsap from "gsap";
import { MARK_BOX, MARK_CENTER, MARK_TEXTURE, PIECES, WORD, WORD_H, WORD_W } from "./siryxMark";

const DEFAULT_COLORS = { bg: "#111315", primary: "#FF7547", text: "#F4F4F2", soft: "#FFB395" };
const UNIT = 1 / 1000; // Ù‡Ø± ÙˆØ§Ø­Ø¯ Ø·Ø±Ø­ = Û°Ù«Û°Û°Û± ÙˆØ§Ø­Ø¯ ØµØ­Ù†Ù‡
const MARK_W = MARK_BOX.w * UNIT;
const DEPTH = 0.13; // Ø¶Ø®Ø§Ù…Øª Ù‚Ø·Ø¹Ù‡â€ŒÙ‡Ø§ÛŒ Ù†Ø´Ø§Ù†
const FOV = 24;
const TAN = Math.tan((FOV * Math.PI) / 360);
const CLEAN_AT = 4.9; // Ø§Ø² Ø§ÛŒÙ† Ù„Ø­Ø¸Ù‡ ÙÙ‚Ø· ÙˆØ±Ø¯Ù…Ø§Ø±Ú© Ø±ÙˆÛŒ ØµÙØ­Ù‡ Ø§Ø³Øª

// Ù…ÛŒØ¯Ø§Ù† ÙØ§ØµÙ„Ù‡ Ø§Ø² Ø´Ú©Ù„ S (ÙˆØ§Ø­Ø¯ Ø·Ø±Ø­)ØŒ Ø¨Ø±Ø§ÛŒ Ø±Ø´Ø¯ Ø¯Ø§Ø¯Ù† Ù…Ø±Ø² Ø¯ÛŒØ¯Ù‡â€ŒØ´Ø¯Ù† Ø­Ø±ÙˆÙ
const FIELD = { w: 3600, h: 2000, step: 10, max: 1200 };

const hex = (h) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
const glf = (n) => n.toFixed(1);

/* ---------- Ø³Ø§ÛŒÙ‡â€ŒØ²Ù†â€ŒÙ‡Ø§ ----------
 * Ø±Ù†Ú¯â€ŒÙ‡Ø§ Ù…Ø³ØªÙ‚ÛŒÙ… sRGB Ø®ÙˆØ§Ù†Ø¯Ù‡ Ùˆ Ù†ÙˆØ´ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯ ØªØ§ Ù†Ø´Ø§Ù† Ø¯Ù‚ÛŒÙ‚Ø§Ù‹ Ù‡Ù…Ø±Ù†Ú¯ Ù…Ø±Ø¬Ø¹ Ø¨Ø§Ø´Ø¯.
 */
const MARK_VERT = /* glsl */ `
  uniform vec2 uCentroid;
  varying vec2 vDesign;
  varying vec3 vNormalView;
  void main() {
    vDesign = vec2(position.x / ${UNIT} + uCentroid.x, -position.y / ${UNIT} + uCentroid.y);
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MARK_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uReveal;
  uniform float uGone;
  uniform float uSide;
  uniform vec3 uBg;
  uniform vec3 uAccentSoft;
  uniform vec3 uAccent;
  varying vec2 vDesign;
  varying vec3 vNormalView;

  void main() {
    vec2 uv = (vDesign - vec2(${glf(MARK_BOX.x)}, ${glf(MARK_BOX.y)})) / vec2(${glf(MARK_BOX.w)}, ${glf(MARK_BOX.h)});
    vec3 sampled = texture2D(uMap, vec2(uv.x, 1.0 - uv.y)).rgb;
    float luminance = dot(sampled, vec3(0.299, 0.587, 0.114));
    vec3 base = mix(uAccent * 0.30, uAccentSoft, smoothstep(0.08, 0.92, luminance)) * mix(0.55, 1.0, luminance);
    float facing = clamp(abs(vNormalView.z), 0.0, 1.0);

    vec3 face = base * mix(0.5, 1.0, smoothstep(0.35, 0.99, facing));
    float key = clamp(dot(normalize(vNormalView), normalize(vec3(-0.55, 0.75, 0.35))), 0.0, 1.0);
    vec3 side = base * (0.22 + 0.5 * key) + uAccentSoft * pow(1.0 - facing, 3.0) * 0.1;
    vec3 color = mix(face, side, uSide);

    // Ø¸Ù‡ÙˆØ±: Ù†ÙˆØ± Ø§Ø² Ø¨Ø§Ù„Ø§ Ú†Ù¾ Ø¨Ù‡ Ù¾Ø§ÛŒÛŒÙ† Ø±Ø§Ø³Øª
    float d = dot((vDesign - vec2(${glf(MARK_BOX.x)}, ${glf(MARK_BOX.y)})) / vec2(${glf(MARK_BOX.w)}, ${glf(MARK_BOX.h)}), vec2(0.5));
    float lit = 1.0 - smoothstep(uReveal - 0.35, uReveal, d);
    float front = exp(-pow((d - uReveal + 0.16) / 0.07, 2.0)) * step(uReveal, 1.45);
    color = mix(uBg * 1.6, color, lit) + uAccentSoft * front * lit * 0.35;

    // Ù…Ø­Ùˆ Ø´Ø¯Ù†: Ù‡Ù…Ø§Ù† Ù…Ø³ÛŒØ±ØŒ Ø¨Ø§ Ù„Ø¨Ù‡â€ŒÛŒ Ù†Ø±Ù… Ùˆ ÛŒÚ© Ø®Ø· Ù†ÙˆØ± Ø®ÛŒÙ„ÛŒ Ù…Ù„Ø§ÛŒÙ…
    float cut = uGone * 1.5;
    // Ø§ÙˆÙ„ Ú©Ù„ Ù‚Ø·Ø¹Ù‡ Ø´ÛŒØ´Ù‡â€ŒØ§ÛŒ Ù…ÛŒâ€ŒØ´ÙˆØ¯ ØªØ§ Ø­Ø±ÙˆÙ Ø¯Ø§Ø®Ù„Ø´ Ø®ÙˆØ§Ù†Ø§ Ø¨Ø§Ø´Ù†Ø¯ØŒ Ø¨Ø¹Ø¯ Ù…ÙˆØ¬ Ø¢Ù† Ø±Ø§ Ù¾Ø§Ú© Ù…ÛŒâ€ŒÚ©Ù†Ø¯
    float alpha = smoothstep(cut - 0.5, cut, d) * mix(1.0, 0.22, smoothstep(0.0, 0.45, uGone));
    color += uAccentSoft * exp(-pow((d - cut + 0.3) / 0.09, 2.0)) * 0.22 * step(0.001, uGone);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;

const LETTER_VERT = /* glsl */ `
  varying vec3 vWorld;
  varying vec3 vNormalView;
  varying float vY;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vY = position.y / ${glf(WORD_H)} + 0.5;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const LETTER_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform sampler2D uField;
  uniform float uBorn;    // Ø¸Ø§Ù‡Ø± Ø´Ø¯Ù†
  uniform float uGrow;    // ÙØ§ØµÙ„Ù‡â€ŒÛŒ Ù…Ø¬Ø§Ø² Ø¯ÛŒØ¯Ù‡â€ŒØ´Ø¯Ù† Ø§Ø² Ø´Ú©Ù„ S (ÙˆØ§Ø­Ø¯ Ø·Ø±Ø­)
  uniform float uSettle;  // Ø§Ø² Ø±Ù†Ú¯ Ù†Ø´Ø§Ù† Ø¨Ù‡ Ø±Ù†Ú¯ ÙˆØ±Ø¯Ù…Ø§Ø±Ú©
  uniform float uSweep;
  uniform float uSide;
  uniform float uWordHalf;
  uniform vec3 uWhite;
  uniform vec3 uAccentSoft;
  uniform vec3 uAccent;
  varying vec3 vWorld;
  varying vec3 vNormalView;
  varying float vY;

  void main() {
    vec2 design = vec2(vWorld.x / ${UNIT} + ${glf(MARK_CENTER[0])}, -vWorld.y / ${UNIT} + ${glf(MARK_CENTER[1])});

    // Ø¯Ø§Ø®Ù„ S ÙØ§ØµÙ„Ù‡ ØµÙØ± Ø§Ø³ØªØ› Ø¨Ø§ Ø¨Ø²Ø±Ú¯ Ø´Ø¯Ù† uGrow Ø­Ø±ÙˆÙ Ø§Ø² Ø¯Ù„ Ø´Ú©Ù„ Ø¨ÛŒØ±ÙˆÙ† Ù…ÛŒâ€ŒØ²Ù†Ù†Ø¯
    vec2 fuv = (design - vec2(${glf(MARK_CENTER[0])}, ${glf(MARK_CENTER[1])})) / vec2(${glf(FIELD.w)}, ${glf(FIELD.h)}) + 0.5;
    float dist = texture2D(uField, fuv).r * ${glf(FIELD.max)};
    float inside = 1.0 - smoothstep(uGrow + 2.0, uGrow + 24.0 + uGrow * 0.25, dist);
    float alpha = inside * uBorn;
    if (alpha < 0.004) discard;

    vec2 muv = clamp((design - vec2(${glf(MARK_BOX.x)}, ${glf(MARK_BOX.y)})) / vec2(${glf(MARK_BOX.w)}, ${glf(MARK_BOX.h)}), 0.0, 1.0);
    vec3 sampledMark = texture2D(uMap, vec2(muv.x, 1.0 - muv.y)).rgb;
    float markLuminance = dot(sampledMark, vec3(0.299, 0.587, 0.114));
    vec3 fromMark = mix(uAccent * 0.30, uAccentSoft, smoothstep(0.08, 0.92, markLuminance)) * mix(0.60, 1.0, markLuminance);
    vec3 face = mix(uAccentSoft, uWhite, smoothstep(0.0, 0.55, vY));

    float facing = clamp(abs(vNormalView.z), 0.0, 1.0);
    vec3 side = uAccent * (0.22 + 0.34 * clamp(vNormalView.y * 0.5 + 0.5, 0.0, 1.0));
    vec3 color = mix(mix(fromMark, face, uSettle) * mix(0.6, 1.0, facing), side, uSide);

    // ÛŒÚ© Ø¹Ø¨ÙˆØ± Ù†ÙˆØ± Ú©ÙˆØªØ§Ù‡ ÛŒØ§Ø³ÛŒ Ø±ÙˆÛŒ ÙˆØ±Ø¯Ù…Ø§Ø±Ú©
    float x = vWorld.x / (uWordHalf * 2.0) + 0.5;
    float band = exp(-pow((x + (vY - 0.5) * 0.08 - uSweep) / 0.07, 2.0));
    color = mix(color, uAccent, band * 0.42 * (1.0 - uSide));

    gl_FragColor = vec4(color, alpha);
  }
`;

/* ---------- Ù‡Ù†Ø¯Ø³Ù‡ ---------- */

function toShape(path, [cx, cy]) {
  const x = (v) => (v - cx) * UNIT;
  const y = (v) => -(v - cy) * UNIT;
  const shape = new THREE.Shape();
  path.forEach(([cmd, ...n]) => {
    if (cmd === "M") shape.moveTo(x(n[0]), y(n[1]));
    else if (cmd === "L") shape.lineTo(x(n[0]), y(n[1]));
    else shape.quadraticCurveTo(x(n[0]), y(n[1]), x(n[2]), y(n[3]));
  });
  shape.closePath();
  return shape;
}

function centroidOf(path) {
  const pts = path.map(([, ...n]) => n.slice(-2));
  return [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
}

// Ù‡Ø± Ø­Ø±Ù Ø§Ø² Ú†Ù†Ø¯Ø¶Ù„Ø¹ÛŒâ€ŒÙ‡Ø§ÛŒ siryxMarkØ› Ù…Ø¨Ø¯Ø£ Ø¯Ø± Ù…Ø±Ú©Ø² Ø­Ø±Ù ØªØ§ Ø§Ø² Ù‡Ù…Ø§Ù†â€ŒØ¬Ø§ Ú©Ø´ÛŒØ¯Ù‡ Ùˆ Ú†Ø±Ø®Ø§Ù†Ø¯Ù‡ Ø´ÙˆØ¯
function letterGeometry(letter) {
  const shapes = letter.parts.map((part) => {
    const pts = part.pts.split(" ").map((p) => p.split(",").map(Number));
    return new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x - letter.w / 2, WORD_H / 2 - y)));
  });
  const geometry = new THREE.ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false });
  geometry.translate(0, 0, -0.5);
  return geometry;
}

/** ÙØ§ØµÙ„Ù‡â€ŒÛŒ Ù‡Ø± Ù†Ù‚Ø·Ù‡ Ø§Ø² Ø´Ú©Ù„ S (chamfer Ø¯Ùˆ Ù…Ø±Ø­Ù„Ù‡â€ŒØ§ÛŒ Ø±ÙˆÛŒ ÛŒÚ© Ø´Ø¨Ú©Ù‡â€ŒÛŒ Ú©ÙˆÚ†Ú©) */
function distanceField() {
  const w = FIELD.w / FIELD.step;
  const h = FIELD.h / FIELD.step;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.scale(1 / FIELD.step, 1 / FIELD.step);
  g.translate(FIELD.w / 2 - MARK_CENTER[0], FIELD.h / 2 - MARK_CENTER[1]);
  g.fillStyle = "#fff";
  PIECES.forEach(({ path }) => {
    g.beginPath();
    path.forEach(([cmd, ...n]) => {
      if (cmd === "M") g.moveTo(...n);
      else if (cmd === "L") g.lineTo(...n);
      else g.quadraticCurveTo(...n);
    });
    g.fill();
  });
  const alpha = g.getImageData(0, 0, w, h).data;
  const dist = new Float32Array(w * h);
  for (let i = 0; i < dist.length; i++) dist[i] = alpha[i * 4 + 3] > 127 ? 0 : 1e9;
  const relax = (i, x, y, dx, dy, cost) => {
    const nx = x + dx;
    const ny = y + dy;
    if (nx >= 0 && nx < w && ny >= 0 && ny < h) dist[i] = Math.min(dist[i], dist[ny * w + nx] + cost);
  };
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      relax(i, x, y, -1, 0, 1);
      relax(i, x, y, 0, -1, 1);
      relax(i, x, y, -1, -1, 1.414);
      relax(i, x, y, 1, -1, 1.414);
    }
  for (let y = h - 1; y >= 0; y--)
    for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      relax(i, x, y, 1, 0, 1);
      relax(i, x, y, 0, 1, 1);
      relax(i, x, y, 1, 1, 1.414);
      relax(i, x, y, -1, 1, 1.414);
    }
  // DataTexture ÙˆØ§Ø±ÙˆÙ†Ù‡ Ù†Ù…ÛŒâ€ŒØ´ÙˆØ¯ØŒ Ù¾Ø³ Ø±Ø¯ÛŒÙ ØµÙØ± Ø¨Ø§Ù„Ø§ÛŒ Ø·Ø±Ø­ Ø§Ø³Øª Ùˆ v Ø±Ùˆ Ø¨Ù‡ Ù¾Ø§ÛŒÛŒÙ† Ù…ÛŒâ€ŒØ±ÙˆØ¯
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) data[(y * w + x) * 4] = Math.round(Math.min(1, (dist[y * w + x] * FIELD.step) / FIELD.max) * 255);
  const texture = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export function createIntro3D({ host, anchor, wordAnchor, onClean, onSequenceDone, onFail, colors = {} }) {
  const palette = { ...DEFAULT_COLORS, ...colors };
  const mobile = window.matchMedia("(max-width: 767px)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  canvas.setAttribute("aria-hidden", "true");

  let disposed = false;
  let timeline = null;
  const onLost = (e) => {
    e.preventDefault();
    onFail?.();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 100);

  const map = new THREE.Texture();
  map.minFilter = THREE.LinearFilter;
  map.generateMipmaps = false;
  const field = distanceField();

  const mark = {
    uMap: { value: map },
    uReveal: { value: 0 },
    uBg: { value: hex(palette.bg) },
    uAccentSoft: { value: hex(palette.soft) },
    uAccent: { value: hex(palette.primary) },
  };
  const word = {
    uMap: { value: map },
    uField: { value: field },
    uBorn: { value: 0 },
    uGrow: { value: 0 },
    uSettle: { value: 0 },
    uSweep: { value: -0.3 },
    uWordHalf: { value: 1 },
    uWhite: { value: hex(palette.text) },
    uAccentSoft: { value: hex(palette.soft) },
    uAccent: { value: hex(palette.primary) },

  };

  /* ---------- Ù†Ø´Ø§Ù† ---------- */

  const pieces = PIECES.map((piece) => {
    const c = centroidOf(piece.path);
    const geometry = new THREE.ExtrudeGeometry(toShape(piece.path, c), { depth: DEPTH, bevelEnabled: false, curveSegments: 8 });
    geometry.translate(0, 0, -DEPTH / 2);
    const gone = { value: 0 };
    const material = (side) =>
      new THREE.ShaderMaterial({
        vertexShader: MARK_VERT,
        fragmentShader: MARK_FRAG,
        transparent: true,
        uniforms: { ...mark, uGone: gone, uCentroid: { value: new THREE.Vector2(c[0], c[1]) }, uSide: { value: side } },
      });
    const mesh = new THREE.Mesh(geometry, [material(0), material(1)]);
    mesh.position.set((c[0] - MARK_CENTER[0]) * UNIT, -(c[1] - MARK_CENTER[1]) * UNIT, 0);
    mesh.renderOrder = 1; // Ø±ÙˆÛŒ Ø­Ø±ÙˆÙØŒ ØªØ§ Ù‡Ù†Ú¯Ø§Ù… Ø´ÙØ§Ù Ø´Ø¯Ù† Ø­Ø±ÙˆÙ Ø§Ø² Ù¾Ø´ØªØ´ Ø¯ÛŒØ¯Ù‡ Ø´ÙˆÙ†Ø¯
    scene.add(mesh);
    return { id: piece.id, mesh, gone };
  });

  /* ---------- Ø­Ø±ÙˆÙ ---------- */

  const letters = WORD.map((letter) => {
    const material = (side) =>
      new THREE.ShaderMaterial({
        vertexShader: LETTER_VERT,
        fragmentShader: LETTER_FRAG,
        transparent: true,
        depthFunc: THREE.LessDepth, // ØªÚ©Ù‡â€ŒÙ‡Ø§ÛŒ Ù‡Ù…â€ŒÙ¾ÙˆØ´Ø§Ù† ÛŒÚ© Ø­Ø±Ù Ø¯ÙˆØ¨Ø§Ø± Ø±Ù†Ú¯ Ù†Ù…ÛŒâ€ŒÚ¯ÛŒØ±Ù†Ø¯
        uniforms: { ...word, uSide: { value: side } },
      });
    const mesh = new THREE.Mesh(letterGeometry(letter), [material(0), material(1)]);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, center: letter.x + letter.w / 2 - WORD_W / 2 };
  });

  /* ---------- Ø¯ÙˆØ±Ø¨ÛŒÙ† Ùˆ Ú†ÛŒØ¯Ù…Ø§Ù† ---------- */

  const cam = { k: 0.8, az: -0.62, el: 0.16 };
  // open: Û° Ø­Ø±ÙˆÙ ÙØ´Ø±Ø¯Ù‡ Ø¯Ø§Ø®Ù„ SØŒ Û± Ø¬Ø§ÛŒ Ù†Ù‡Ø§ÛŒÛŒ
  const open = letters.map(() => ({ t: 0 }));
  const view = { w: 1, h: 1, unit: 8, scale: 0.005, squeeze: 0.45 };

  const layout = () => {
    view.w = host.clientWidth || window.innerWidth;
    view.h = host.clientHeight || window.innerHeight;
    const markPx = Math.max(120, anchor.getBoundingClientRect().width);
    const wordPx = Math.max(200, wordAnchor.getBoundingClientRect().width);
    const pxPerUnit = markPx / MARK_W;
    view.unit = view.h / (2 * TAN * pxPerUnit);
    view.scale = wordPx / pxPerUnit / WORD_W; // Ù‡Ø± ÙˆØ§Ø­Ø¯ ÙˆØ±Ø¯Ù…Ø§Ø±Ú© Ø¨Ù‡ ÙˆØ§Ø­Ø¯ ØµØ­Ù†Ù‡
    view.squeeze = Math.min(0.62, (markPx * 0.86) / wordPx); // ÙØ´Ø±Ø¯Ù‡â€ŒØ´Ø¯Ù‡ Ø¨Ø§ÛŒØ¯ Ø¯Ø§Ø®Ù„ S Ø¬Ø§ Ø´ÙˆØ¯
    word.uWordHalf.value = (WORD_W * view.scale) / 2;
    renderer.setSize(view.w, view.h, false);
    camera.aspect = view.w / view.h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(layout);

  const tick = () => {
    const d = cam.k * view.unit;
    camera.position.set(d * Math.sin(cam.az) * Math.cos(cam.el), d * Math.sin(cam.el), d * Math.cos(cam.az) * Math.cos(cam.el));
    camera.lookAt(0, 0, 0);

    letters.forEach(({ mesh, center }, i) => {
      const t = open[i].t;
      const s = view.scale;
      // ÙØ§ØµÙ„Ù‡ Ùˆ Ù¾Ù‡Ù†Ø§ÛŒ Ø­Ø±ÙˆÙ Ø¨Ø§ ÛŒÚ© Ø¶Ø±ÛŒØ¨ Ø¨Ø§Ø² Ù…ÛŒâ€ŒØ´ÙˆÙ†Ø¯ØŒ Ù¾Ø³ Ù‡ÛŒÚ†â€ŒÙˆÙ‚Øª Ø±ÙˆÛŒ Ù‡Ù… Ù†Ù…ÛŒâ€ŒØ§ÙØªÙ†Ø¯
      const k = view.squeeze + (1 - view.squeeze) * t;
      mesh.position.set(center * s * k, 0, -0.34 * (1 - t));
      mesh.scale.set(s * k, s * (1.16 - 0.16 * t), 0.045);
      mesh.rotation.y = -Math.sign(center) * 0.34 * (1 - t);
    });
    renderer.render(scene, camera);
  };

  /* ---------- ØªØ§ÛŒÙ…â€ŒÙ„Ø§ÛŒÙ† ---------- */

  const tl = gsap.timeline({ paused: true, onComplete: () => onSequenceDone?.() });

  // Û±. Ø¸Ù‡ÙˆØ± Ù†Ø´Ø§Ù†
  tl.to(mark.uReveal, { value: 1.5, duration: 2.0, ease: "power1.inOut" }, 0.15)
    .to(cam, { az: 0, el: 0, k: 0.86, duration: 2.3, ease: "sine.inOut" }, 0)
    .to(cam, { k: 0.92, duration: 0.5, ease: "sine.out" }, 2.3);

  // Û². Ù…Ø­Ùˆ Ø´Ø¯Ù† Ù‚Ø·Ø¹Ù‡â€ŒÙ‡Ø§ Ø¨Ù‡ ØªØ±ØªÛŒØ¨ØŒ Ø¨Ø§ Ú©Ù…ÛŒ Ø¹Ù‚Ø¨ Ø±ÙØªÙ† Ø¯Ø± Ø¹Ù…Ù‚ (Ø¨Ø¯ÙˆÙ† Ù¾Ø±Ø§Ú©Ù†Ø¯Ù‡ Ø´Ø¯Ù†)
  const DISSOLVE = 2.6;
  const order = ["top-left", "top-right", "diagonal-upper", "diagonal-lower", "bottom", "tail"];
  pieces.forEach(({ id, mesh, gone }) => {
    const at = DISSOLVE + order.indexOf(id) * 0.08;
    tl.to(gone, { value: 1, duration: 1.25, ease: "sine.inOut" }, at)
      .to(mesh.position, { z: -0.16, duration: 1.25, ease: "power2.in" }, at)
      .set(mesh, { visible: false }, at + 1.27);
  });

  // Û³. ØªÙˆÙ„Ø¯ Ø­Ø±ÙˆÙ Ø¯Ø§Ø®Ù„ Ø´Ú©Ù„ S Ùˆ Ø¨Ø§Ø² Ø´Ø¯Ù†Ø´Ø§Ù†
  letters.forEach(({ mesh }) => tl.set(mesh, { visible: true }, 2.95));
  tl.to(word.uBorn, { value: 1, duration: 0.75, ease: "power1.inOut" }, 3.0)
    .to(word.uGrow, { value: FIELD.max - 100, duration: 1.25, ease: "power1.in" }, 3.3)
    .to(word.uSettle, { value: 1, duration: 1.2, ease: "sine.inOut" }, 3.7)
    .to(cam, { az: 0.17, el: 0.07, k: 1.02, duration: 1.0, ease: "sine.inOut" }, 3.0)
    .to(cam, { az: 0, el: 0, k: 1, duration: 1.3, ease: "power2.inOut" }, 4.0);
  // Ø­Ø±ÙˆÙ Ø¨ÛŒØ±ÙˆÙ†ÛŒ Ø§ÙˆÙ„ Ø±Ø§Ù‡ Ù…ÛŒâ€ŒØ§ÙØªÙ†Ø¯ØŒ Ù¾Ø³ Ø­Ø±Ù Ø¯Ø§Ø®Ù„ÛŒ Ù‡ÛŒÚ†â€ŒÙˆÙ‚Øª Ø¨Ù‡ Ø¨ÛŒØ±ÙˆÙ†ÛŒ Ù†Ù…ÛŒâ€ŒØ±Ø³Ø¯ Ùˆ Ø±ÙˆÛŒ Ù‡Ù… Ù†Ù…ÛŒâ€ŒØ§ÙØªÙ†Ø¯
  open.forEach((state, i) => tl.to(state, { t: 1, duration: 1.55, ease: "power3.inOut" }, 3.35 + (2 - Math.abs(i - 2)) * 0.09));

  // Û´. ÙÙ‚Ø· ÙˆØ±Ø¯Ù…Ø§Ø±Ú©: ÛŒÚ© Ø¹Ø¨ÙˆØ± Ù†ÙˆØ± Ú©ÙˆØªØ§Ù‡ Ùˆ Ù…Ú©Ø«
  tl.call(() => onClean?.(), null, CLEAN_AT)
    .to(word.uSweep, { value: 1.3, duration: 0.95, ease: "power1.inOut" }, 5.25)
    .to({}, { duration: 0.1 }, 6.6);

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    gsap.ticker.remove(tick);
    tl.kill();
    ro.disconnect();
    canvas.removeEventListener("webglcontextlost", onLost);
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.forEach((m) => m.dispose());
    });
    map.dispose();
    field.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };

  // ØªØ§ÛŒÙ…â€ŒÙ„Ø§ÛŒÙ† ÙÙ‚Ø· Ø¨Ø¹Ø¯ Ø§Ø² Ø¢Ù…Ø§Ø¯Ù‡ Ø´Ø¯Ù† Ø¨Ø§ÙØª Ø±Ù†Ú¯ Ø´Ø±ÙˆØ¹ Ù…ÛŒâ€ŒØ´ÙˆØ¯
  const image = new Image();
  image.onload = () => {
    if (disposed) return;
    map.image = image;
    map.needsUpdate = true;
    host.appendChild(canvas);
    layout();
    ro.observe(host);
    ro.observe(wordAnchor);
    gsap.ticker.add(tick);
    timeline = tl;
    tl.play();
  };
  image.onerror = () => onFail?.();
  image.src = MARK_TEXTURE;

  return { dispose, progress: () => (timeline ? Math.min(1, timeline.time() / (CLEAN_AT - 0.4)) : 0) };
}

