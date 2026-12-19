// main.js — Escena principal, interfaz y guardado del creador de personajes.
import * as THREE from '../vendor/three.module.min.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { createCharacter, HEAD_SHAPES, HAIR_STYLES } from './character.js';
import {
  createFaceCanvas, drawFace,
  EYE_STYLES, BROW_STYLES, NOSE_STYLES, MOUTH_STYLES,
} from './faceTexture.js';
import { createAccessoryRig, HATS, EARRINGS, EARRING_SIDES, METALS } from './accessories.js';

const SAVE_KEY = 'vega-serena-creator-v1';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const PALETTE = {
  skin: ['#ffe3cb', '#f6c9a0', '#e8b084', '#c98e62', '#9a6a45', '#6f4a30'],
  hair: ['#2c1e16', '#5b3a29', '#8a5a33', '#c98a4b', '#e8c56a', '#b04a3a', '#d86a9a', '#4a6fb5', '#7a52a8', '#e9e6e0'],
  shirt: ['#ff8f7a', '#ffc857', '#8fd9b6', '#6fb8f2', '#b99cf5', '#ff9fc0', '#f4f1ea', '#4d5c7a', '#3f8f7a'],
  pants: ['#4f6d9a', '#3d4a66', '#7a5a9a', '#5a7d7a', '#a05a4a', '#c9b28a', '#2f3542'],
  eye: ['#3b2a20', '#5a3a22', '#2f5fa8', '#3f8f6a', '#7a4fb5', '#b04a4a', '#3aa6a6'],
  hat: ['#e85d5d', '#ffb347', '#fff0c2', '#8fd9b6', '#5fa8e8', '#7c6bd6', '#f28fb5', '#3b3f52', '#f7f4ee', '#7a5236', '#4f9d6b'],
  hat2: ['#fff0d6', '#3b3f52', '#e85d5d', '#ffc857', '#5fa8e8', '#f7f4ee'],
};

// ---------------------------------------------------------------------------
// Configuracion: valores por defecto, carga, mezcla y validacion
// ---------------------------------------------------------------------------
function defaultConfig() {
  return {
    version: 1,
    body: { skin: '#f6c9a0', hairColor: '#5b3a29', shirtColor: '#ff8f7a', pantsColor: '#4f6d9a', headShape: 'round', height: 1 },
    face: {
      eyes: { style: 'round', color: '#3b2a20', size: 1, y: 0 },
      brows: { style: 'straight', size: 1, y: 0, angle: 0 },
      nose: { style: 'round', size: 1, y: 0 },
      mouth: { style: 'smile', size: 1, y: 0 },
    },
    hair: { style: 'short' },
    accessories: {
      hat: { type: 'none', primary: '#e85d5d', secondary: '#fff0d6' },
      earrings: { style: 'none', side: 'both', metal: 'gold' },
      piercings: {
        metal: 'silver', helix: 'none', noseHoop: 'none', septum: false, noseStud: 'none',
        browBar: 'none', browHoop: 'none', lipHoop: 'none', labret: false, snakeBites: false,
      },
    },
  };
}

const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

// Mezcla patch sobre base: solo claves conocidas, objetos recursivos, primitivos reemplazados.
function mergeConfig(base, patch) {
  const out = { ...base };
  if (!isObj(patch)) return out;
  for (const k of Object.keys(patch)) {
    if (!(k in base)) continue;
    if (isObj(base[k])) {
      if (isObj(patch[k])) out[k] = mergeConfig(base[k], patch[k]);
    } else if (patch[k] !== undefined) {
      out[k] = patch[k];
    }
  }
  return out;
}

const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

function sanitize() {
  const d = defaultConfig();
  const b = config.body;
  if (!HEAD_SHAPES[b.headShape]) b.headShape = d.body.headShape;
  b.height = clamp(+b.height || 1, 0.85, 1.15);
  for (const k of ['skin', 'hairColor', 'shirtColor', 'pantsColor']) if (!isHex(b[k])) b[k] = d.body[k];
  if (!HAIR_STYLES.some((h) => h.id === config.hair.style)) config.hair.style = d.hair.style;

  const f = config.face;
  const fixStyle = (grp, list) => { if (!list.some((o) => o.id === grp.style)) grp.style = list[0].id; };
  fixStyle(f.eyes, EYE_STYLES); fixStyle(f.brows, BROW_STYLES); fixStyle(f.nose, NOSE_STYLES); fixStyle(f.mouth, MOUTH_STYLES);
  if (!isHex(f.eyes.color)) f.eyes.color = d.face.eyes.color;
  f.eyes.size = clamp(+f.eyes.size || 1, 0.6, 1.6); f.eyes.y = clamp(+f.eyes.y || 0, -1, 1);
  f.brows.size = clamp(+f.brows.size || 1, 0.6, 1.6); f.brows.y = clamp(+f.brows.y || 0, -1, 1); f.brows.angle = clamp(+f.brows.angle || 0, -1, 1);
  f.nose.size = clamp(+f.nose.size || 1, 0.6, 1.6); f.nose.y = clamp(+f.nose.y || 0, -1, 1);
  f.mouth.size = clamp(+f.mouth.size || 1, 0.6, 1.6); f.mouth.y = clamp(+f.mouth.y || 0, -1, 1);

  const a = config.accessories;
  if (!HATS.some((h) => h.id === a.hat.type)) a.hat.type = 'none';
  if (!isHex(a.hat.primary)) a.hat.primary = d.accessories.hat.primary;
  if (!isHex(a.hat.secondary)) a.hat.secondary = d.accessories.hat.secondary;
  if (!EARRINGS.some((e) => e.id === a.earrings.style)) a.earrings.style = 'none';
  if (!EARRING_SIDES.some((s) => s.id === a.earrings.side)) a.earrings.side = 'both';
  if (!METALS.some((m) => m.id === a.earrings.metal)) a.earrings.metal = 'gold';

  const pr = a.piercings;
  const s3 = ['none', 'left', 'right'];
  const s4 = ['none', 'left', 'right', 'both'];
  if (!METALS.some((m) => m.id === pr.metal)) pr.metal = 'silver';
  if (!s4.includes(pr.helix)) pr.helix = 'none';
  for (const k of ['noseHoop', 'noseStud', 'browBar', 'browHoop', 'lipHoop']) if (!s3.includes(pr[k])) pr[k] = 'none';
  pr.septum = !!pr.septum; pr.labret = !!pr.labret; pr.snakeBites = !!pr.snakeBites;
}

let config = defaultConfig();
let loadedFromSave = false;
try {
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) {
    config = mergeConfig(defaultConfig(), JSON.parse(raw));
    loadedFromSave = true;
  }
} catch (e) {
  console.warn('[creador] No se pudo cargar la configuracion guardada:', e);
}
sanitize();

// ---------------------------------------------------------------------------
// Escena 3D
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const canvas = $('view');
const stage = $('stage');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
camera.position.set(0.8, 1.42, 4.3);

const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 1.02, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enablePan = false;
controls.minDistance = 2.1;
controls.maxDistance = 7.5;
controls.minPolarAngle = 0.25;
controls.maxPolarAngle = 1.66;
controls.update();

// Entorno degradado suave para que los metales brillen
function createEnvTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, '#fffaf0');
  g.addColorStop(0.42, '#ffe7d4');
  g.addColorStop(0.58, '#f3e3f5');
  g.addColorStop(1, '#cdbce6');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
scene.environment = createEnvTexture();
scene.environmentIntensity = 0.6;

// Iluminacion suave
scene.add(new THREE.HemisphereLight('#fff8ef', '#d9c7f2', 1.15));
const keyLight = new THREE.DirectionalLight('#fff1e0', 2.1);
keyLight.position.set(2.6, 4.4, 3.6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.left = -1.8;
keyLight.shadow.camera.right = 1.8;
keyLight.shadow.camera.top = 2.8;
keyLight.shadow.camera.bottom = -1.2;
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 14;
keyLight.shadow.bias = -0.0006;
keyLight.shadow.normalBias = 0.02;
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight('#cfe0ff', 0.85);
rimLight.position.set(-3, 2.6, -3.2);
scene.add(rimLight);
const fillLight = new THREE.DirectionalLight('#ffe9da', 0.45);
fillLight.position.set(-2.6, 1.4, 3);
scene.add(fillLight);

// Tarima
const pedestal = new THREE.Mesh(
  new THREE.CylinderGeometry(0.86, 0.92, 0.07, 64),
  new THREE.MeshStandardMaterial({ color: '#f8e2cf', roughness: 0.9 }),
);
pedestal.position.y = -0.035;
pedestal.receiveShadow = true;
pedestal.castShadow = true;
scene.add(pedestal);
const pedestalBase = new THREE.Mesh(
  new THREE.CylinderGeometry(0.92, 0.97, 0.05, 64),
  new THREE.MeshStandardMaterial({ color: '#ecc9ae', roughness: 0.9 }),
);
pedestalBase.position.y = -0.095;
pedestalBase.castShadow = true;
scene.add(pedestalBase);

// Personaje + cara + accesorios
const character = createCharacter();
scene.add(character.group);

const faceCanvas = createFaceCanvas();
const faceTex = new THREE.CanvasTexture(faceCanvas);
faceTex.colorSpace = THREE.SRGBColorSpace;
faceTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
character.setFaceTexture(faceTex);

const rig = createAccessoryRig(character.headGroup);

function redrawFace() {
  drawFace(faceCanvas, config.face, { hairColor: config.body.hairColor, skinColor: config.body.skin });
  faceTex.needsUpdate = true;
}

function applyAccessories() {
  const res = rig.update(config.accessories, config.body.headShape);
  character.setHatCoversTop(res.coversHairTop);
}

function applyBody() {
  character.setSkin(config.body.skin);
  character.setHairColor(config.body.hairColor);
  character.setShirtColor(config.body.shirtColor);
  character.setPantsColor(config.body.pantsColor);
  character.setHeadShape(config.body.headShape);
  character.setHeight(config.body.height);
  applyAccessories();
  redrawFace();
}

function applyAll() {
  applyBody();
  character.setHairStyle(config.hair.style);
}

function resize() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // En pantallas estrechas se amplia el campo de vision para que quepa el personaje.
  camera.fov = w / h < 0.85 ? 44 : 34;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);

let lastT = performance.now();
let bobT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (now - lastT) / 1000));
  lastT = now;
  bobT += dt;
  // respiracion suave
  character.group.position.y = Math.sin(bobT * 1.8) * 0.008;
  controls.update();
  renderer.render(scene, camera);
}

// ---------------------------------------------------------------------------
// Interfaz
// ---------------------------------------------------------------------------
const syncers = [];
function syncUI() { for (const fn of syncers) fn(); }

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function groupBox(title, children = []) {
  const sec = el('section', 'group');
  if (title) sec.appendChild(el('h3', 'group-title', title));
  for (const c of children) if (c) sec.appendChild(c);
  return sec;
}

function row(label, control, cls = '') {
  const r = el('div', 'row ' + cls);
  r.append(el('span', 'row-label', label), control);
  return r;
}

function sliderRow(label, { min, max, step, get, set, format }) {
  const wrap = el('div', 'slider-row');
  const head = el('div', 'slider-head');
  head.appendChild(el('span', 'row-label', label));
  const val = el('span', 'slider-val');
  head.appendChild(val);
  const input = el('input', 'slider');
  input.type = 'range';
  input.min = min;
  input.max = max;
  input.step = step;
  input.setAttribute('aria-label', label);
  const refresh = () => { val.textContent = format ? format(+input.value) : (+input.value).toFixed(2); };
  input.addEventListener('input', () => { refresh(); set(+input.value); });
  wrap.append(head, input);
  syncers.push(() => { input.value = get(); refresh(); });
  return wrap;
}

function chipsRow(options, get, set, opts = {}) {
  const wrap = el('div', 'chips' + (opts.wide ? ' wide' : ''));
  const btns = options.map((o) => {
    const b = el('button', 'chip');
    b.type = 'button';
    if (opts.swatch) {
      const dot = el('span', 'chip-dot');
      dot.style.background = o.color;
      b.appendChild(dot);
    }
    b.appendChild(el('span', null, o.name));
    b.addEventListener('click', () => { set(o.id); syncUI(); });
    wrap.appendChild(b);
    return { b, id: o.id };
  });
  syncers.push(() => { for (const { b, id } of btns) b.classList.toggle('active', get() === id); });
  return wrap;
}

function colorRow(label, swatches, get, set) {
  const holder = el('div', 'color-controls');
  const sw = el('div', 'swatches');
  const btns = swatches.map((hex) => {
    const b = el('button', 'swatch');
    b.type = 'button';
    b.style.background = hex;
    b.title = hex;
    b.setAttribute('aria-label', 'Color ' + hex);
    b.addEventListener('click', () => { set(hex); syncUI(); });
    sw.appendChild(b);
    return { b, hex };
  });
  const picker = el('input', 'color-picker');
  picker.type = 'color';
  picker.setAttribute('aria-label', label);
  picker.addEventListener('input', () => { set(picker.value); syncUI(); });
  holder.append(sw, picker);
  syncers.push(() => {
    const cur = String(get() || '').toLowerCase();
    picker.value = isHex(cur) ? cur : '#ffffff';
    for (const { b, hex } of btns) b.classList.toggle('active', hex.toLowerCase() === cur);
  });
  return row(label, holder, 'stack color-row');
}

function toggleRow(label, get, set) {
  const sw = el('label', 'switch');
  const input = el('input');
  input.type = 'checkbox';
  input.setAttribute('aria-label', label);
  input.addEventListener('change', () => set(input.checked));
  sw.append(input, el('span', 'knob'));
  syncers.push(() => { input.checked = !!get(); });
  return row(label, sw);
}

const TABS = [
  { id: 'body', name: 'Cuerpo' },
  { id: 'face', name: 'Cara' },
  { id: 'hair', name: 'Pelo' },
  { id: 'accessories', name: 'Accesorios' },
];

const tabBar = $('tabs');
const tabContent = $('tab-content');
const panels = {};
for (const t of TABS) {
  const p = el('div', 'tab-panel');
  p.hidden = true;
  panels[t.id] = p;
  tabContent.appendChild(p);
}
const tabBtns = TABS.map((t) => {
  const b = el('button', 'tab-btn', t.name);
  b.type = 'button';
  b.dataset.tab = t.id;
  b.addEventListener('click', () => switchTab(t.id));
  tabBar.appendChild(b);
  return b;
});

function switchTab(name) {
  if (!panels[name]) return;
  for (const b of tabBtns) b.classList.toggle('active', b.dataset.tab === name);
  for (const [k, p] of Object.entries(panels)) p.hidden = k !== name;
  tabContent.scrollTop = 0;
}

// ---- Controles: Cuerpo ----
{
  const p = panels.body;
  const shapeOpts = Object.entries(HEAD_SHAPES).map(([id, s]) => ({ id, name: s.label }));
  p.append(
    groupBox('Cabeza', [
      row('Forma', chipsRow(shapeOpts, () => config.body.headShape, (v) => {
        config.body.headShape = v;
        applyBody();
      }), 'stack'),
      sliderRow('Altura', {
        min: 0.85, max: 1.15, step: 0.01,
        get: () => config.body.height,
        set: (v) => { config.body.height = v; character.setHeight(v); },
        format: (v) => Math.round(v * 100) + '%',
      }),
    ]),
    groupBox('Colores', [
      colorRow('Piel', PALETTE.skin, () => config.body.skin, (v) => { config.body.skin = v; character.setSkin(v); redrawFace(); }),
      colorRow('Pelo', PALETTE.hair, () => config.body.hairColor, (v) => { config.body.hairColor = v; character.setHairColor(v); redrawFace(); }),
      colorRow('Camiseta', PALETTE.shirt, () => config.body.shirtColor, (v) => { config.body.shirtColor = v; character.setShirtColor(v); }),
      colorRow('Pantalón', PALETTE.pants, () => config.body.pantsColor, (v) => { config.body.pantsColor = v; character.setPantsColor(v); }),
    ]),
  );
}

// ---- Controles: Cara ----
{
  const p = panels.face;
  const pct = (v) => (v > 0 ? '+' : '') + v.toFixed(2);
  const sizeFmt = (v) => v.toFixed(2) + '×';
  const featSlider = (label, group, key, min, max, fmt) => sliderRow(label, {
    min, max, step: 0.02,
    get: () => config.face[group][key],
    set: (v) => { config.face[group][key] = v; redrawFace(); },
    format: fmt,
  });
  p.append(
    groupBox('Ojos', [
      chipsRow(EYE_STYLES, () => config.face.eyes.style, (v) => { config.face.eyes.style = v; redrawFace(); }),
      colorRow('Color', PALETTE.eye, () => config.face.eyes.color, (v) => { config.face.eyes.color = v; redrawFace(); }),
      featSlider('Tamaño', 'eyes', 'size', 0.6, 1.6, sizeFmt),
      featSlider('Altura', 'eyes', 'y', -1, 1, pct),
    ]),
    groupBox('Cejas', [
      chipsRow(BROW_STYLES, () => config.face.brows.style, (v) => { config.face.brows.style = v; redrawFace(); }),
      featSlider('Tamaño', 'brows', 'size', 0.6, 1.6, sizeFmt),
      featSlider('Altura', 'brows', 'y', -1, 1, pct),
      featSlider('Ángulo', 'brows', 'angle', -1, 1, (v) => Math.round(v * 28.6) + '°'),
    ]),
    groupBox('Nariz', [
      chipsRow(NOSE_STYLES, () => config.face.nose.style, (v) => { config.face.nose.style = v; redrawFace(); }),
      featSlider('Tamaño', 'nose', 'size', 0.6, 1.6, sizeFmt),
      featSlider('Altura', 'nose', 'y', -1, 1, pct),
    ]),
    groupBox('Boca', [
      chipsRow(MOUTH_STYLES, () => config.face.mouth.style, (v) => { config.face.mouth.style = v; redrawFace(); }),
      featSlider('Tamaño', 'mouth', 'size', 0.6, 1.6, sizeFmt),
      featSlider('Altura', 'mouth', 'y', -1, 1, pct),
    ]),
  );
}

// ---- Controles: Pelo ----
{
  const p = panels.hair;
  p.append(
    groupBox('Peinado', [
      chipsRow(HAIR_STYLES, () => config.hair.style, (v) => { config.hair.style = v; character.setHairStyle(v); }),
      el('p', 'note', 'Las gorras y sombreros ocultan la parte superior del pelo automáticamente. La visera y la cinta de pelo lo dejan visible.'),
    ]),
  );
}

// ---- Controles: Accesorios ----
{
  const p = panels.accessories;
  const side3 = [{ id: 'none', name: 'Ninguno' }, { id: 'left', name: 'Izquierda' }, { id: 'right', name: 'Derecha' }];
  const side4 = [...side3, { id: 'both', name: 'Ambas' }];
  const metalOpts = METALS.map((m) => ({ id: m.id, name: m.name, color: m.color }));
  const setAcc = (fn) => { fn(); applyAccessories(); };
  const sideRow = (label, key, opts) => row(label, chipsRow(opts, () => config.accessories.piercings[key], (v) => setAcc(() => { config.accessories.piercings[key] = v; })), 'stack');

  p.append(
    groupBox('Gorras y sombreros', [
      chipsRow(HATS, () => config.accessories.hat.type, (v) => setAcc(() => { config.accessories.hat.type = v; }), { wide: true }),
      colorRow('Color principal', PALETTE.hat, () => config.accessories.hat.primary, (v) => setAcc(() => { config.accessories.hat.primary = v; })),
      colorRow('Color secundario', PALETTE.hat2, () => config.accessories.hat.secondary, (v) => setAcc(() => { config.accessories.hat.secondary = v; })),
    ]),
    groupBox('Pendientes', [
      row('Estilo', chipsRow(EARRINGS, () => config.accessories.earrings.style, (v) => setAcc(() => { config.accessories.earrings.style = v; })), 'stack'),
      row('Lado', chipsRow(EARRING_SIDES, () => config.accessories.earrings.side, (v) => setAcc(() => { config.accessories.earrings.side = v; })), 'stack'),
      row('Color metálico', chipsRow(metalOpts, () => config.accessories.earrings.metal, (v) => setAcc(() => { config.accessories.earrings.metal = v; }), { swatch: true }), 'stack'),
    ]),
    groupBox('Piercings', [
      row('Color metálico', chipsRow(metalOpts, () => config.accessories.piercings.metal, (v) => setAcc(() => { config.accessories.piercings.metal = v; }), { swatch: true }), 'stack'),
      sideRow('Oreja · hélix / aro superior', 'helix', side4),
      sideRow('Nariz · aro lateral', 'noseHoop', side3),
      toggleRow('Nariz · septum central', () => config.accessories.piercings.septum, (v) => setAcc(() => { config.accessories.piercings.septum = v; })),
      sideRow('Nariz · bolita lateral', 'noseStud', side3),
      sideRow('Ceja · barra', 'browBar', side3),
      sideRow('Ceja · aro', 'browHoop', side3),
      sideRow('Labio · aro lateral', 'lipHoop', side3),
      toggleRow('Labio · labret central', () => config.accessories.piercings.labret, (v) => setAcc(() => { config.accessories.piercings.labret = v; })),
      toggleRow('Labio · snake bites (ambos lados)', () => config.accessories.piercings.snakeBites, (v) => setAcc(() => { config.accessories.piercings.snakeBites = v; })),
    ]),
  );
}

// ---------------------------------------------------------------------------
// Aleatorio, guardar y avisos
// ---------------------------------------------------------------------------
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rand = (a, b) => +(a + Math.random() * (b - a)).toFixed(2);
const r2 = (v) => +v.toFixed(2);

function randomize() {
  const b = config.body;
  b.skin = pick(PALETTE.skin);
  b.hairColor = pick(PALETTE.hair);
  b.shirtColor = pick(PALETTE.shirt);
  b.pantsColor = pick(PALETTE.pants);
  b.headShape = pick(Object.keys(HEAD_SHAPES));
  b.height = r2(0.9 + Math.random() * 0.2);

  config.face = {
    eyes: { style: pick(EYE_STYLES).id, color: pick(PALETTE.eye), size: rand(0.82, 1.25), y: rand(-0.5, 0.5) },
    brows: { style: pick(BROW_STYLES).id, size: rand(0.8, 1.25), y: rand(-0.5, 0.5), angle: rand(-0.6, 0.6) },
    nose: { style: pick(NOSE_STYLES).id, size: rand(0.8, 1.3), y: rand(-0.4, 0.4) },
    mouth: { style: pick(MOUTH_STYLES).id, size: rand(0.82, 1.3), y: rand(-0.5, 0.4) },
  };
  config.hair.style = pick(HAIR_STYLES).id;

  const a = config.accessories;
  a.hat.type = Math.random() < 0.4 ? 'none' : pick(HATS.filter((h) => h.id !== 'none')).id;
  a.hat.primary = pick(PALETTE.hat);
  a.hat.secondary = pick(PALETTE.hat2);
  a.earrings.style = Math.random() < 0.35 ? 'none' : pick(EARRINGS.filter((e) => e.id !== 'none')).id;
  a.earrings.side = pick(EARRING_SIDES).id;
  a.earrings.metal = pick(METALS).id;

  const pr = a.piercings;
  const sideN = () => pick(['none', 'left', 'right']);
  pr.metal = pick(METALS.filter((m) => m.id !== 'neon')).id;
  pr.helix = pick(['none', 'none', 'left', 'right', 'both']);
  pr.noseHoop = sideN();
  pr.noseStud = sideN();
  pr.browBar = sideN();
  pr.browHoop = pick(['none', 'none', 'left', 'right']);
  pr.lipHoop = sideN();
  pr.septum = Math.random() < 0.3;
  pr.labret = Math.random() < 0.3;
  pr.snakeBites = Math.random() < 0.25;

  applyAll();
  syncUI();
  toast('🎲 Personaje aleatorio');
}

function saveConfig() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(config));
    const time = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    $('save-info').textContent = 'Guardado a las ' + time + ' · se carga al recargar';
    toast('💾 Personaje guardado');
    return true;
  } catch (e) {
    console.error('[creador] No se pudo guardar:', e);
    toast('No se pudo guardar');
    return false;
  }
}

let toastTimer = null;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ---------------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------------
$('btn-random').addEventListener('click', randomize);
$('btn-save').addEventListener('click', saveConfig);
if (loadedFromSave) $('save-info').textContent = 'Configuración guardada cargada';

switchTab('body');
applyAll();
syncUI();
resize();
requestAnimationFrame(frame);

// Gancho de depuracion / pruebas
window.__creator = {
  get config() { return JSON.parse(JSON.stringify(config)); },
  setConfig(patch) {
    config = mergeConfig(config, patch);
    sanitize();
    applyAll();
    syncUI();
  },
  state() {
    return {
      config: JSON.parse(JSON.stringify(config)),
      headShape: character.headShape,
      hairStyle: character.hairStyle,
      hairTopVisible: character.hairTopVisible,
      accessoriesAreHeadChildren: rig.hatGroup.parent === character.headGroup
        && rig.earringsGroup.parent === character.headGroup
        && rig.piercingsGroup.parent === character.headGroup,
      hatChildren: rig.hatGroup.children.length,
      earringsChildren: rig.earringsGroup.children.length,
      piercingsChildren: rig.piercingsGroup.children.length,
      scale: +character.group.scale.x.toFixed(3),
      metrics: character.getHeadMetrics(),
      saved: !!localStorage.getItem(SAVE_KEY),
    };
  },
  randomize,
  save: saveConfig,
  applyAll,
  redrawFace,
  switchTab,
  renderOnce() { controls.update(); renderer.render(scene, camera); },
  faceDataURL: () => faceCanvas.toDataURL('image/png'),
  three: { scene, camera, renderer, controls, character, rig },
};
