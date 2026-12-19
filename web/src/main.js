// Vega Serena · prototipo web (MVP). Une escena, necesidades, movimiento, camara,
// recoleccion, inventario y modo construccion con guardado en localStorage.
import * as THREE from '../vendor/three.module.min.js';
import {
  INVENTORY_CAPACITY, NEED_ORDER, NEED_META, NEED_TUNING, MOODS, RESOURCES, RESOURCE_ORDER,
  FURNITURE, FURNITURE_ORDER, ISLAND, ZONES, ZONE_BY_INDEX, HOUSE, PLAYER_START, PROPS,
} from './config.js';
import { loadSave, writeSave, clearSave, createNewSave } from './save.js';
import { NeedsSystem } from './needs.js';
import { createWorld } from './world.js';
import { icon } from './icons.js';
import {
  createAvatar, createFox, createBear, createFruitTree, createBlossomTree, createPalm,
  createRock, createShell, createDriftwood, createPier, createHammock, createBoombox, createFurniture,
} from './prefabs.js';

import { clamp,       PITCH_MIN, PITCH_MAX, DIST_MIN, DIST_MAX, createCamera, updateCamera,  pointers,    onPointerDown, onPointerMove, onPointerUp, onPointerCancel,    onWheel } from './input.js';
import { createPlayer, WALK_SPEED, PLAYER_RADIUS,   footprintSize,    } from './player.js';
import { getBuild, setHighlightMesh,        } from './build.js';
import { QUALITY_PROFILES, resolveQuality, applyRendererQuality } from './quality.js';
import { createFrustumStreaming } from './frustumStreaming.js';
import { PET_CATALOG, createPet, createDelivery } from './pets.js';
import { PET_NEEDS, normalizePetNeeds, decayPetNeeds, interactPetNeeds } from './petCare.js';


const degToRad = THREE.MathUtils.degToRad;
const $ = (id) => document.getElementById(id);

window.addEventListener('error', (e) => {
  const loading = $('loading');
  if (loading && !loading.classList.contains('hidden')) {
    const p = loading.querySelector('p');
    if (p) p.textContent = `No se pudo iniciar: ${e.message || 'error desconocido'}`;
  }
});

// ---------------------------------------------------------------------------
// Render y escena
// ---------------------------------------------------------------------------
const canvas = $('scene');
let qualityName = resolveQuality();
if (!QUALITY_PROFILES[qualityName]) qualityName = 'medium';
const qualityProfile = QUALITY_PROFILES[qualityName];
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: qualityProfile.antialias,
  powerPreference: 'high-performance',
  alpha: false,
  stencil: false,
  depth: true,
});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
const renderPixelRatio = applyRendererQuality(renderer, qualityProfile);
renderer.shadowMap.enabled = qualityProfile.shadows;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 300);
const world = createWorld(scene);
world.setQuality(qualityProfile);
canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  const loading = document.getElementById('loading');
  if (loading) loading.classList.remove('hidden');
});
canvas.addEventListener('webglcontextrestored', () => {
  window.location.reload();
});

// ---------------------------------------------------------------------------
// Referencias del DOM
// ---------------------------------------------------------------------------
const ui = {
  labels: $('labels'),
  bubble: $('bubble'),
  statusCard: $('status-card'),
  moodOrb: $('mood-orb'),
  moodFace: $('mood-face'),
  moodLabel: $('mood-label'),
  playerName: $('player-name'),
  needsList: $('needs-list'),
  clockIcon: $('clock-icon'),
  clockTime: $('clock-time'),
  bagBadge: $('bag-badge'),
  btnBag: $('btn-bag'),
  btnBuild: $('btn-build'),
  btnHelp: $('btn-help'),
  btnPhone: $('btn-phone'),
  btnPet: $('btn-pet'),
  phoneOverlay: $('phone-overlay'),
  phoneHome: $('phone-home'),
  phoneTime: $('phone-time'),
  phoneHomePage: $('phone-home-page'),
  phoneAppPage: $('phone-app-page'),
  phoneAppContent: $('phone-app-content'),
  phoneBack: $('phone-back'),
  phoneCoins: $('phone-coins'),
  petPanel: $('pet-panel'),
  petPanelName: $('pet-panel-name'),
  petPanelClose: $('pet-panel-close'),
  petNeeds: $('pet-needs'),
  walkActions: $('walk-actions'),
  petStartWalk: $('pet-start-walk'),
  toastArea: $('toast-area'),
  hint: $('hint'),
  qualityToggle: $('quality-toggle'),
  perfStats: $('perf-stats'),
  joystick: $('joystick'),
  joystickKnob: $('joystick-knob'),
  buildUi: $('build-ui'),
  buildTray: $('build-tray'),
  buildTip: $('build-tip'),
  btnRotate: $('btn-rotate'),
  btnPlace: $('btn-place'),
  btnCancel: $('btn-cancel'),
  bagPanel: $('bag-panel'),
  bagClose: $('bag-close'),
  bagList: $('bag-list'),
  bagCapacityText: $('bag-capacity-text'),
  bagCapacityFill: $('bag-capacity-fill'),
  helpPanel: $('help-panel'),
  helpClose: $('help-close'),
  btnReset: $('btn-reset'),
  loading: $('loading'),
};

// ---------------------------------------------------------------------------
// Guardado y necesidades
// ---------------------------------------------------------------------------
let saveData = loadSave();
const isNewGame = !saveData;
if (isNewGame) saveData = createNewSave();

const needs = new NeedsSystem();
needs.loadFromSaveData(saveData.needs);

let lastSaveAt = performance.now();

let resetting = false; // evita que pagehide reescriba la partida cuando se pide reiniciar

function saveNow() {
  if (resetting) return;
  saveData.needs = needs.toSaveData();
  saveData.lastSavedUtc = new Date().toISOString();
  try {
    writeSave(saveData);
  } catch (err) {
    console.warn('[save] No se pudo guardar:', err);
  }
  lastSaveAt = performance.now();
}

if (isNewGame) saveNow();

// ---------------------------------------------------------------------------
// Inventario
// ---------------------------------------------------------------------------
function getCount(itemId) {
  const slot = saveData.inventory.find((s) => s.itemId === itemId);
  return slot ? slot.quantity : 0;
}

function inventoryTotal() {
  return saveData.inventory.reduce((sum, slot) => sum + slot.quantity, 0);
}

function addItem(itemId, qty) {
  const room = INVENTORY_CAPACITY - inventoryTotal();
  const added = Math.max(0, Math.min(qty, room));
  if (added <= 0) return 0;
  const slot = saveData.inventory.find((s) => s.itemId === itemId);
  if (slot) slot.quantity += added;
  else saveData.inventory.push({ itemId, quantity: added });
  onInventoryChanged();
  return added;
}

function removeItem(itemId, qty) {
  const slot = saveData.inventory.find((s) => s.itemId === itemId);
  if (!slot || slot.quantity < qty) return false;
  slot.quantity -= qty;
  if (slot.quantity <= 0) saveData.inventory = saveData.inventory.filter((s) => s !== slot);
  onInventoryChanged();
  return true;
}

function canAfford(cost) {
  return Object.entries(cost).every(([id, n]) => getCount(id) >= n);
}

function payCost(cost) {
  for (const [id, n] of Object.entries(cost)) {
    const slot = saveData.inventory.find((s) => s.itemId === id);
    if (!slot) continue;
    slot.quantity -= n;
    if (slot.quantity <= 0) saveData.inventory = saveData.inventory.filter((s) => s !== slot);
  }
  onInventoryChanged();
}

// ---------------------------------------------------------------------------
// Avatar y estado del jugador
// ---------------------------------------------------------------------------

// Leer apariencia guardada por el creador de personajes (si existe)
const CREATOR_SAVE_KEY = 'vega-serena-creator-v1';
function loadCreatorAppearance() {
  try {
    const raw = localStorage.getItem(CREATOR_SAVE_KEY);
    if (!raw) return null;
    const config = JSON.parse(raw);
    const b = config && config.body;
    if (!b) return null;
    const hexToNum = (hex) => {
      if (typeof hex !== 'string') return null;
      const h = hex.replace('#', '');
      if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
      return parseInt(h, 16);
    };
    return {
      skin: hexToNum(b.skin),
      hair: hexToNum(b.hairColor),
      shirt: hexToNum(b.shirtColor),
      pants: hexToNum(b.pantsColor),
    };
  } catch (e) {
    return null;
  }
}

const appearance = loadCreatorAppearance();
const avatar = createAvatar(appearance);
scene.add(avatar);


const player = {
  x: PLAYER_START.x,
  z: PLAYER_START.z,
  facing: PLAYER_START.facing,
  targetFacing: PLAYER_START.facing,
  path: [],
  pending: null,
  walkPhase: 0,
  speedNow: 0,
};
avatar.position.set(player.x, 0, player.z);
avatar.rotation.y = player.facing;

// ---------------------------------------------------------------------------
// Monedas
// ---------------------------------------------------------------------------
let coins = saveData.coins ?? 50;
saveData.adoptedPets ||= [];
saveData.pendingAdoption ||= null;

const adoptedPetMeshes = [];
for (const pet of saveData.adoptedPets) {
  const mesh = createPet(pet.species, pet.name);
  mesh.position.set(pet.x ?? 8.8, 0, pet.z ?? 6.8);
  scene.add(mesh);
  adoptedPetMeshes.push(mesh);
  normalizePetNeeds(pet);
}

function addCoins(amount) {
  coins += amount;
  refreshCoinHud();
  saveNow();
}

function spendCoins(amount) {
  if (coins < amount) return false;
  coins -= amount;
  refreshCoinHud();
  saveNow();
  return true;
}

function canAffordCoins(amount) {
  return coins >= amount;
}

function refreshCoinHud() {
  const el = $('coin-display');
  if (el) el.textContent = `💰 ${coins}`;
}

// ---------------------------------------------------------------------------
// Camara isometrica 3/4
// ---------------------------------------------------------------------------

const cam = {
  yaw: degToRad(45),
  pitch: degToRad(40),
  dist: 17,
  targetYaw: degToRad(45),
  targetPitch: degToRad(40),
  targetDist: 17,
  pivot: new THREE.Vector3(player.x, 0.55, player.z),
};

// ---------------------------------------------------------------------------
// Interactables del mundo
// ---------------------------------------------------------------------------
const interactables = [];
const pickList = [];
const staticCircles = [];
const neighbors = [];

const NEIGHBOR_LINES = {
  lila: [
    '¡Hola, vecino! Qué lindo día en la isla.',
    '¿Ya viste las flores nuevas del jardín?',
    'Me encanta pescar cuando cae el sol.',
    '¡Qué bonita está quedando tu casa!',
  ],
  tino: [
    '¡Buenas! El mar está tranquilo hoy.',
    'Si traes fruta, te cambio una sonrisa.',
    '¿Vamos a bailar un rato?',
    'Dicen que la hamaca da los mejores sueños.',
  ],
}

// Diálogos de vecinos según nivel de amistad (0-100)
function getNeighborLines(id, friendship) {
  const base = NEIGHBOR_LINES[id] || ['¡Hola!'];
  if (friendship >= 20) {
    return [
      ...base,
      `¡Hola, ${id}! Eres un gran amigo de la isla.`,
      'Gracias por pasar tiempo conmigo.',
      'Qué bien se está cuando estamos juntos.',
    ];
  }
  if (friendship >= 10) {
    return [
      ...base,
      'Me alegra verte por aquí.',
      'Hace tiempo que no charlábamos.',
    ];
  }
  return base;
}

function registerInteractable(def, mesh) {
  def.mesh = mesh;
  def.lastUsedAt = -Infinity; // listo desde el primer frame (los cooldowns guardados lo sobrescriben)
  def.pos = def.pos || { x: mesh.position.x, z: mesh.position.z };
  def.labelHeight = def.labelHeight ?? 1.9;

  mesh.traverse((o) => {
    if (o.isMesh) {
      o.userData.interactable = def;
      pickList.push(o);
    }
  });
  scene.add(mesh);

  const badge = document.createElement('div');
  badge.className = 'badge';
  badge.innerHTML = icon(def.badgeIcon || 'fruit');
  ui.labels.appendChild(badge);
  def.badgeEl = badge;

  interactables.push(def);
  return def;
}

// Arboles de fruta
for (const t of PROPS.fruitTrees) {
  const mesh = createFruitTree();
  mesh.position.set(t.x, 0, t.z);
  mesh.rotation.y = (t.x + t.z) * 0.7;
  registerInteractable({
    id: t.id, kind: 'tree', badgeIcon: 'fruit', itemId: 'fruit', qty: 1,
    pos: { x: t.x, z: t.z }, reach: 2.5, cooldownSec: 16, useWorldNode: true, labelHeight: 2.75,
  }, mesh);
  staticCircles.push({ x: t.x, z: t.z, r: 0.4 });
}

// Rocas
PROPS.rocks.forEach((r, i) => {
  const mesh = createRock();
  mesh.position.set(r.x, 0, r.z);
  mesh.rotation.y = i * 1.3;
  registerInteractable({
    id: r.id, kind: 'resource', badgeIcon: 'stone', itemId: 'stone', qty: 1,
    pos: { x: r.x, z: r.z }, reach: 2.3, cooldownSec: 14, useWorldNode: true, labelHeight: 1.35,
  }, mesh);
  staticCircles.push({ x: r.x, z: r.z, r: 0.54 });
});

// Conchas
PROPS.shells.forEach((s, i) => {
  const mesh = createShell(i);
  mesh.position.set(s.x, 0.01, s.z);
  mesh.rotation.y = i * 2.1;
  registerInteractable({
    id: s.id, kind: 'resource', badgeIcon: 'shell', itemId: 'shell', qty: 1,
    pos: { x: s.x, z: s.z }, reach: 1.9, cooldownSec: 24, useWorldNode: true, labelHeight: 0.95,
  }, mesh);
});

// Troncos en la playa (madera)
for (const w of PROPS.driftwood) {
  const mesh = createDriftwood();
  mesh.position.set(w.x, 0, w.z);
  mesh.rotation.y = (w.x - w.z) * 0.5;
  registerInteractable({
    id: w.id, kind: 'resource', badgeIcon: 'wood', itemId: 'wood', qty: 1,
    pos: { x: w.x, z: w.z }, reach: 2.1, cooldownSec: 14, useWorldNode: true, labelHeight: 1.15,
  }, mesh);
  staticCircles.push({ x: w.x, z: w.z, r: 0.42 });
}

// Muelle y punto de pesca
{
  const pier = createPier();
  pier.position.set(PROPS.pier.x, 0, 0);
  registerInteractable({
    id: 'fishing', kind: 'resource', badgeIcon: 'fish', itemId: 'fish', qty: 1,
    pos: { x: PROPS.fishingSpot.x, z: PROPS.fishingSpot.z }, reach: 2.8, cooldownSec: 12,
    useWorldNode: true, labelHeight: 1.5,
  }, pier);
}

// Hamaca (energia)
{
  const h = createHammock();
  h.position.set(PROPS.hammock.x, 0, PROPS.hammock.z);
  h.rotation.y = -0.5;
  registerInteractable({
    id: 'hammock', kind: 'action', badgeIcon: 'rest', pos: { ...PROPS.hammock }, reach: 2.6, cooldownSec: 20,
    effects: [{ need: 'energy', amount: 35 }], labelHeight: 1.8,
  }, h);
  staticCircles.push({ x: PROPS.hammock.x, z: PROPS.hammock.z, r: 0.62 });
}

// Bocina (diversion)
{
  const b = createBoombox();
  b.position.set(PROPS.boombox.x, 0.02, PROPS.boombox.z);
  b.rotation.y = -0.4;
  registerInteractable({
    id: 'boombox', kind: 'action', badgeIcon: 'music', pos: { ...PROPS.boombox }, reach: 2.5, cooldownSec: 15,
    effects: [{ need: 'fun', amount: 25 }], labelHeight: 1.35,
  }, b);
  staticCircles.push({ x: PROPS.boombox.x, z: PROPS.boombox.z, r: 0.5 });
}

// Palmeras y arbol decorativo (sin accion, solo collider)
for (const p of PROPS.palms) {
  const m = createPalm();
  m.position.set(p.x, 0, p.z);
  m.rotation.y = p.x * 1.7;
  scene.add(m);
  staticCircles.push({ x: p.x, z: p.z, r: 0.34 });
}
for (const b of PROPS.blossomTrees) {
  const m = createBlossomTree();
  m.position.set(b.x, 0, b.z);
  m.rotation.y = 1.1;
  scene.add(m);
  staticCircles.push({ x: b.x, z: b.z, r: 0.36 });
}

// Vecinos
for (const n of PROPS.neighbors) {
  const mesh = n.species === 'fox' ? createFox() : createBear();
  mesh.position.set(n.x, 0, n.z);
  const obj = registerInteractable({
    id: n.id, kind: 'neighbor', badgeIcon: 'chat', name: n.name, pos: { x: n.x, z: n.z }, reach: 2.3,
    cooldownSec: 10, effects: [{ need: 'social', amount: 18 }], labelHeight: 1.85,
  }, mesh);
  const nb = {
    ...n, obj, mesh, homeX: n.x, homeZ: n.z, targetX: n.x, targetZ: n.z,
    state: 'idle', timer: 1 + Math.random() * 2.5, ry: Math.random() * Math.PI * 2,
    phase: Math.random() * 6, walk: false, friendship: 0,
  };
  mesh.rotation.y = nb.ry;
  obj.neighbor = nb;
  neighbors.push(nb);
}

// ---------------------------------------------------------------------------
// Muebles colocados
// ---------------------------------------------------------------------------
const placedEntries = [];
const furnitureBoxes = [];
const lampGlowMats = [];
const popAnims = [];
const placedPickList = []; // mallas de muebles colocados (para recogerlos en modo Construir)

function makeId() {
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2, 10)}`;
}

function spawnFurnitureMesh(itemId, zoneIndex, gridX, gridY, rotation, instanceId = null) {
  const zone = ZONE_BY_INDEX[zoneIndex];
  const def = FURNITURE[itemId];
  const [sx, sy] = footprintSize(def, rotation);
  const mesh = createFurniture(itemId);
  mesh.position.set(zone.originX + gridX + sx / 2, zone.groundY, zone.originZ + gridY + sy / 2);
  mesh.rotation.y = (rotation | 0) * (Math.PI / 2);
  scene.add(mesh);
  syncGardenMesh(mesh, instanceId);
  if (mesh.userData.glow) lampGlowMats.push(...mesh.userData.glow);
  if (mesh.userData.light) {
    mesh.userData.light.userData.baseIntensity = 1.25;
  }
  return mesh;
}

function registerPlacedMesh(entry) {
  entry.mesh.traverse((o) => {
    if (o.isMesh) {
      o.userData.placedEntry = entry;
      placedPickList.push(o);
    }
  });
}

function syncGardenMesh(mesh, instanceId = null) {
  if (!mesh?.userData?.crops) return;
  const data = instanceId
    ? saveData.placedFurniture.find((f) => f.instanceId === instanceId)
    : null;
  const planted = Boolean(data?.plantedAt);
  const ready = planted && (!data.readyAt || Date.now() >= data.readyAt);
  mesh.userData.crops.forEach((crop) => {
    crop.visible = planted;
    crop.scale.setScalar(ready ? 1 : 0.55);
  });
}

function getGardenEntryAt(sx, sy) {
  const entry = placedEntryAt(sx, sy, true);
  return entry?.data.itemId === 'huerto' ? entry : null;
}

function interactGarden(entry) {
  const data = entry.data;
  if (!data.plantedAt) {
    if (getCount('seed') <= 0) { showToast('Necesitas semillas'); return; }
    removeItem('seed', 1);
    data.plantedAt = Date.now();
    data.readyAt = data.plantedAt + 120000;
    syncGardenMesh(entry.mesh, data.instanceId);
    showToast('Huerto plantado');
  } else if (Date.now() >= (data.readyAt || 0)) {
    data.plantedAt = null;
    data.readyAt = null;
    const added = addItem('fruit', 3);
    syncGardenMesh(entry.mesh, data.instanceId);
    showToast(added > 0 ? `Cosecha: +${added} fruta` : 'La bolsa está llena');
  } else {
    const seconds = Math.max(1, Math.ceil(((data.readyAt || 0) - Date.now()) / 1000));
    showToast(`Cosecha en ${seconds}s`);
  }
  saveNow();
  onInventoryChanged();
}

function unregisterPlacedMesh(entry) {
  for (let i = placedPickList.length - 1; i >= 0; i--) {
    if (placedPickList[i].userData.placedEntry === entry) placedPickList.splice(i, 1);
  }
}

function rebuildFurnitureBoxes() {
  furnitureBoxes.length = 0;
  for (const e of placedEntries) {
    const def = FURNITURE[e.data.itemId];
    if (!def || !def.blocking) continue;
    const zone = ZONE_BY_INDEX[e.data.zone];
    if (!zone) continue;
    const [sx, sy] = footprintSize(def, e.data.rotation);
    furnitureBoxes.push({
      minX: zone.originX + e.data.gridX,
      maxX: zone.originX + e.data.gridX + sx,
      minZ: zone.originZ + e.data.gridY,
      maxZ: zone.originZ + e.data.gridY + sy,
    });
  }
}

// Recoger un mueble colocado en modo Construir: vuelve a la bolsa y devuelve sus recursos.
function removePlacedEntry(entry) {
  const def = FURNITURE[entry.data.itemId];
  if (!def) return false;
  const refundUnits = Object.values(def.cost).reduce((a, b) => a + b, 0);
  if (INVENTORY_CAPACITY - inventoryTotal() < refundUnits) {
    showToast('Bolsa llena: no hay espacio para recogerlo');
    return true;
  }

  for (const [id, n] of Object.entries(def.cost)) {
    const slot = saveData.inventory.find((s) => s.itemId === id);
    if (slot) slot.quantity += n;
    else saveData.inventory.push({ itemId: id, quantity: n });
  }
  onInventoryChanged();

  const pos = entry.mesh.position.clone();
  const glow = entry.mesh.userData.glow;
  if (glow) {
    for (const m of glow) {
      const gi = lampGlowMats.indexOf(m);
      if (gi >= 0) lampGlowMats.splice(gi, 1);
    }
  }
  for (let i = popAnims.length - 1; i >= 0; i--) {
    if (popAnims[i].mesh === entry.mesh) popAnims.splice(i, 1);
  }
  scene.remove(entry.mesh);
  unregisterPlacedMesh(entry);
  const idx = placedEntries.indexOf(entry);
  if (idx >= 0) placedEntries.splice(idx, 1);
  saveData.placedFurniture = saveData.placedFurniture.filter((f) => f.instanceId !== entry.data.instanceId);
  rebuildFurnitureBoxes();

  spawnPopup(def.name, new THREE.Vector3(pos.x, pos.y + 0.95, pos.z), 'gain', entry.data.itemId);
  saveNow();
  if (build.active && build.hasPoint && build.ghost) updateGhostFromScreen(build.lastX, build.lastY);
  return true;
}

// Devuelve la entrada colocada bajo el puntero. Las alfombras (no bloquean) solo
// se tienen en cuenta si allowRug es true.
function placedEntryAt(sx, sy, allowRug = false) {
  if (placedPickList.length === 0) return null;
  rayFromScreen(sx, sy);
  const hits = raycaster.intersectObjects(placedPickList, false);
  for (const hit of hits) {
    const entry = hit.object.userData.placedEntry;
    if (!entry || !isChainVisible(hit.object)) continue;
    const def = FURNITURE[entry.data.itemId];
    if (!def) continue;
    if (!def.blocking && !allowRug) continue;
    return entry;
  }
  return null;
}

// Un toque normal recoge muebles que bloquean. Las alfombras se recogen manteniendo pulsado.
function tryPickupPlacedAt(sx, sy, allowRug = false) {
  if (!build.active) return false;
  const entry = placedEntryAt(sx, sy, allowRug);
  if (!entry) return false;
  return removePlacedEntry(entry);
}

const RUG_HOLD_MS = 650;

function startRugHold(sx, sy) {
  build.hold = null;
  const entry = placedEntryAt(sx, sy, true);
  if (!entry) return;
  const def = FURNITURE[entry.data.itemId];
  if (!def || def.blocking) return;
  build.hold = { entry, x: sx, y: sy, startT: performance.now() };
}

function cancelBuildHold() {
  build.hold = null;
}

function updateBuildHold(now) {
  const h = build.hold;
  if (!h || !build.active) return;
  if (now - h.startT < RUG_HOLD_MS) return;
  build.hold = null;
  if (placedEntries.includes(h.entry)) removePlacedEntry(h.entry);
}

for (const raw of saveData.placedFurniture) {
  const itemId = raw && FURNITURE[raw.itemId] ? raw.itemId : null;
  const zoneIndex = raw ? (raw.zone | 0) : 99;
  if (!itemId || !ZONE_BY_INDEX[zoneIndex]) continue;
  const data = {
    instanceId: raw.instanceId || makeId(),
    itemId,
    gridX: raw.gridX | 0,
    gridY: raw.gridY | 0,
    rotation: (((raw.rotation | 0) % 4) + 4) % 4,
    zone: zoneIndex,
  };
  const mesh = spawnFurnitureMesh(data.itemId, data.zone, data.gridX, data.gridY, data.rotation, data.instanceId);
  const entry = { data, mesh };
  placedEntries.push(entry);
  registerPlacedMesh(entry);
}
rebuildFurnitureBoxes();

// ---------------------------------------------------------------------------
// Guardado de cooldowns de recursos (worldNodes)
// ---------------------------------------------------------------------------
function initInteractableCooldowns() {
  for (const obj of interactables) {
    if (!obj.useWorldNode) continue;
    const node = saveData.worldNodes.find((n) => n && n.nodeId === obj.id);
    if (!node || !node.lastHarvestUtc) continue;
    const then = Date.parse(node.lastHarvestUtc);
    if (!Number.isFinite(then)) continue;
    const elapsed = Date.now() - then;
    if (elapsed < obj.cooldownSec * 1000) obj.lastUsedAt = performance.now() - elapsed;
  }
}

function isReady(obj) {
  return (performance.now() - obj.lastUsedAt) >= obj.cooldownSec * 1000;
}

function refreshInteractable(obj) {
  if (obj.kind !== 'resource') return;
  const ready = isReady(obj);
  const ud = obj.mesh.userData;

  if (obj.itemId === 'fruit' && ud.fruits) {
    ud.fruits.forEach((f) => { f.visible = ready; });
  } else if (obj.itemId === 'stone' && ud.sparkles) {
    ud.sparkles.forEach((s) => { s.visible = ready; });
  } else if (obj.itemId === 'shell') {
    obj.mesh.visible = ready;
  } else if (obj.itemId === 'fish' && ud.ripple) {
    ud.ripple.visible = ready;
    ud.rippleInner.visible = ready;
  }
}

initInteractableCooldowns();

// ---------------------------------------------------------------------------
// Colisiones y navegacion simple
// ---------------------------------------------------------------------------
function pushOutCircle(x, z, cx, cz, radius) {
  const minDist = radius + PLAYER_RADIUS;
  const dx = x - cx;
  const dz = z - cz;
  const d2 = dx * dx + dz * dz;
  if (d2 >= minDist * minDist) return [x, z];
  if (d2 > 1e-8) {
    const d = Math.sqrt(d2);
    const push = minDist - d;
    return [x + (dx / d) * push, z + (dz / d) * push];
  }
  return [x + minDist, z];
}

function resolvePosition(x, z) {
  // Cajas: paredes de la casa y muebles que bloquean. Dos pasadas para que
  // salir de un mueble no deje al avatar dentro de una pared.
  for (let pass = 0; pass < 2; pass++) {
    for (const list of [HOUSE.walls, furnitureBoxes]) {
      for (const b of list) {
      const cx = clamp(x, b.minX, b.maxX);
      const cz = clamp(z, b.minZ, b.maxZ);
      const dx = x - cx;
      const dz = z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= PLAYER_RADIUS * PLAYER_RADIUS) continue;

      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        const push = PLAYER_RADIUS - d;
        x += (dx / d) * push;
        z += (dz / d) * push;
      } else {
        const left = x - b.minX + PLAYER_RADIUS;
        const right = b.maxX - x + PLAYER_RADIUS;
        const top = z - b.minZ + PLAYER_RADIUS;
        const bottom = b.maxZ - z + PLAYER_RADIUS;
        const m = Math.min(left, right, top, bottom);
        if (m === left) x = b.minX - PLAYER_RADIUS;
        else if (m === right) x = b.maxX + PLAYER_RADIUS;
        else if (m === top) z = b.minZ - PLAYER_RADIUS;
        else z = b.maxZ + PLAYER_RADIUS;
      }
      }
    }
  }

  // Obstaculos redondos fijos.
  for (const c of staticCircles) [x, z] = pushOutCircle(x, z, c.x, c.z, c.r);

  // Vecinos.
  for (const n of neighbors) [x, z] = pushOutCircle(x, z, n.mesh.position.x, n.mesh.position.z, 0.4);

  // Limite de la isla (elipse caminable).
  const e = (x * x) / (ISLAND.walkA * ISLAND.walkA) + (z * z) / (ISLAND.walkB * ISLAND.walkB);
  if (e > 1) {
    const s = 1 / Math.sqrt(e);
    x *= s;
    z *= s;
  }
  return [x, z];
}

function isInsideHouse(x, z) {
  const r = HOUSE.rect;
  return x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
}

// Ruta por celdas libres dentro de la casa (rodea los muebles que bloquean).
function interiorRoute(ax, az, bx, bz) {
  const zone = ZONES.interior;
  const cols = zone.cols;
  const rows = zone.rows;
  const blocked = new Uint8Array(cols * rows);
  for (const e of placedEntries) {
    if (e.data.zone !== zone.index) continue;
    const def = FURNITURE[e.data.itemId];
    if (!def || !def.blocking) continue;
    const [sx, sy] = footprintSize(def, e.data.rotation);
    for (let j = 0; j < sy; j++) {
      for (let i = 0; i < sx; i++) {
        const gx = e.data.gridX + i;
        const gy = e.data.gridY + j;
        if (gx >= 0 && gy >= 0 && gx < cols && gy < rows) blocked[gy * cols + gx] = 1;
      }
    }
  }

  const toCell = (x, z) => ({
    cx: clamp(Math.floor(x - zone.originX), 0, cols - 1),
    cy: clamp(Math.floor(z - zone.originZ), 0, rows - 1),
  });
  const s = toCell(ax, az);
  const g = toCell(bx, bz);
  const startIdx = s.cy * cols + s.cx;
  const goalIdx = g.cy * cols + g.cx;
  const goalBlocked = blocked[goalIdx] === 1;

  const prev = new Int16Array(cols * rows).fill(-1);
  const seen = new Uint8Array(cols * rows);
  const q = [startIdx];
  seen[startIdx] = 1;
  let bestIdx = -1;
  let bestD = Infinity;

  for (let qi = 0; qi < q.length; qi++) {
    const cur = q[qi];
    const cx = cur % cols;
    const cy = (cur - cx) / cols;
    if (!goalBlocked && cur === goalIdx) { bestIdx = cur; break; }
    if (goalBlocked && !blocked[cur]) {
      const px = zone.originX + cx + 0.5;
      const pz = zone.originZ + cy + 0.5;
      const d = Math.hypot(px - bx, pz - bz);
      if (d < bestD) { bestD = d; bestIdx = cur; }
    }
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cx + dx;
      const ny = cy + dz;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      const ni = ny * cols + nx;
      if (seen[ni] || blocked[ni]) continue;
      seen[ni] = 1;
      prev[ni] = cur;
      q.push(ni);
    }
  }

  if (bestIdx === -1) return [{ x: bx, z: bz }]; // sin ruta: se intenta en linea recta

  const cells = [];
  for (let cur = bestIdx; cur !== startIdx && cur !== -1; cur = prev[cur]) cells.push(cur);
  cells.reverse();

  const pts = cells.map((idx) => {
    const cx = idx % cols;
    const cy = (idx - cx) / cols;
    return { x: zone.originX + cx + 0.5, z: zone.originZ + cy + 0.5 };
  });
  if (!goalBlocked) {
    pts.push({ x: bx, z: bz });
  } else if (pts.length === 0) {
    // El destino esta ocupado por un mueble: acercarse a la celda libre mas cercana.
    const cx = bestIdx % cols;
    const cy = (bestIdx - cx) / cols;
    pts.push({ x: zone.originX + cx + 0.5, z: zone.originZ + cy + 0.5 });
  }
  return pts;
}

function setDestination(x, z, pending = null) {
  // Limitar el destino a la elipse caminable.
  const e = (x * x) / (ISLAND.walkA * ISLAND.walkA) + (z * z) / (ISLAND.walkB * ISLAND.walkB);
  if (e > 1) {
    const s = 0.98 / Math.sqrt(e);
    x *= s;
    z *= s;
  }

  const nowInside = isInsideHouse(player.x, player.z);
  const targetInside = isInsideHouse(x, z);

  player.path = [];
  player.pending = pending;

  if (nowInside || targetInside) {
    // Rodear los muebles del interior pasando por el centro de las celdas libres.
    if (!nowInside && targetInside) player.path.push({ ...HOUSE.doorOutside });
    const from = nowInside ? { x: player.x, z: player.z } : HOUSE.doorInside;
    const to = targetInside ? { x, z } : HOUSE.doorInside;
    player.path.push(...interiorRoute(from.x, from.z, to.x, to.z));
    if (!targetInside) {
      player.path.push({ ...HOUSE.doorOutside });
      player.path.push({ x, z });
    }
    return;
  }

  player.path.push({ x, z });
}

function cameraRelative(ix, iy) {
  const fx = -Math.sin(cam.yaw);
  const fz = -Math.cos(cam.yaw);
  const rx = Math.cos(cam.yaw);
  const rz = -Math.sin(cam.yaw);
  const dx = fx * iy + rx * ix;
  const dz = fz * iy + rz * ix;
  const len = Math.hypot(dx, dz);
  return len > 1e-4 ? { x: dx / len, z: dz / len } : null;
}

// ---------------------------------------------------------------------------
// Uso de interactables
// ---------------------------------------------------------------------------
function useInteractable(obj) {
  const now = performance.now();
  if (now - obj.lastUsedAt < obj.cooldownSec * 1000) {
    showToast('Todavía no está listo. Espera un momento.');
    return;
  }

  if (obj.kind === 'tree' && !obj.chopped) {
    const added = addItem(obj.itemId, obj.qty || 1);
    if (added <= 0) { showToast('La bolsa está llena'); return; }
    obj.lastUsedAt = now;
    spawnPopup(`+${added} Fruta`, new THREE.Vector3(obj.pos.x, obj.labelHeight, obj.pos.z), 'gain', 'fruit');
    showToast('Fruta recogida');
    saveNow();
    refreshInteractable(obj);
    return;
  }

  if (obj.kind === 'resource') {
    const qty = obj.id === 'fishing' ? (Math.random() < 0.18 ? 2 : 1) : (obj.qty || 1);
    const added = addItem(obj.itemId, qty);
    if (added <= 0) {
      showToast('La bolsa está llena');
      return;
    }
    obj.lastUsedAt = now;
    if (obj.useWorldNode) {
      const iso = new Date().toISOString();
      const node = saveData.worldNodes.find((n) => n && n.nodeId === obj.id);
      if (node) { node.lastHarvestUtc = iso; node.usesLeft = 0; }
      else saveData.worldNodes.push({ nodeId: obj.id, lastHarvestUtc: iso, usesLeft: 0 });
    }
    const res = RESOURCES[obj.itemId];
    spawnPopup(`+${added} ${res.name}`, new THREE.Vector3(player.x, 1.5, player.z), 'gain', obj.itemId);
    showToast(obj.id === 'fishing' ? `¡Pesca! +${added} pez` : `Recogido: ${res.name}`);
    saveNow();
    refreshInteractable(obj);
    return;
  }

  if (obj.kind === 'action') {
    obj.lastUsedAt = now;
    for (const e of obj.effects) needs.modify(e.need, e.amount);
    const main = obj.effects[0];
    const meta = NEED_META[main.need];
    spawnPopup(`+${main.amount} ${meta.label}`, new THREE.Vector3(obj.pos.x, obj.labelHeight + 0.1, obj.pos.z), 'need', meta.iconId);
    refreshHud();
    saveNow();
    return;
  }

  if (obj.kind === 'neighbor') {
    const nb = obj.neighbor;
    if (!nb) return;
    obj.lastUsedAt = now;
    nb.state = 'idle';
    nb.timer = 3.2;
    nb.ry = Math.atan2(player.x - obj.pos.x, player.z - obj.pos.z);
    for (const e of obj.effects) needs.modify(e.need, e.amount);
    const main = obj.effects[0];
    const meta = NEED_META[main.need];
    spawnPopup(`+${main.amount} ${meta.label}`, new THREE.Vector3(obj.pos.x, 1.65, obj.pos.z), 'need', meta.iconId);
    // Amistad con vecinos
    nb.friendship = Math.min(100, nb.friendship + 5);
    const lines = getNeighborLines(obj.id, nb.friendship);
    showBubble(obj, lines[Math.floor(Math.random() * lines.length)]);
    refreshHud();
    saveNow();
  }
}

function chopNearestTree() {
  let nearest = null;
  let nearestDist = 3.2;
  for (const obj of interactables) {
    if (obj.kind !== 'tree' || obj.chopped) continue;
    const dist = Math.hypot(obj.pos.x - player.x, obj.pos.z - player.z);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = obj;
    }
  }
  if (!nearest) {
    showToast('Acércate a un árbol para talarlo');
    return;
  }

  const qty = 3;
  const added = addItem('wood', qty);
  if (added <= 0) { showToast('La bolsa está llena'); return; }
  nearest.chopped = true;
  nearest.mesh.visible = false;
  nearest.mesh.traverse((o) => {
    if (o.isMesh) {
      const index = pickList.indexOf(o);
      if (index >= 0) pickList.splice(index, 1);
    }
  });
  showToast(`Árbol talado: +${added} madera`);
  spawnPopup(`+${added} Madera`, new THREE.Vector3(nearest.pos.x, 1.5, nearest.pos.z), 'gain', 'wood');
  saveNow();
}

// ---------------------------------------------------------------------------
// Pulsacion en el mundo (tap-to-move / interactuar)
// ---------------------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const hitPoint = new THREE.Vector3();

function rayFromScreen(x, y) {
  ndc.set((x / window.innerWidth) * 2 - 1, -(y / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  return raycaster;
}

function groundPointFromScreen(x, y) {
  rayFromScreen(x, y);
  if (raycaster.ray.intersectPlane(groundPlane, hitPoint)) return { x: hitPoint.x, z: hitPoint.z };
  return null;
}

function isChainVisible(o) {
  let cur = o;
  while (cur) {
    if (!cur.visible) return false;
    cur = cur.parent;
  }
  return true;
}

function handleTap(x, y) {
  if (build.active) {
    if (!tryPickupPlacedAt(x, y)) updateGhostFromScreen(x, y);
    return;
  }

  if (leashMode) {
    const ground = groundPointFromScreen(x, y);
    if (ground) {
      walkTarget = ground;
      setDestination(ground.x, ground.z, null);
      showTapMarker(ground.x, ground.z);
    }
    return;
  }

  const garden = getGardenEntryAt(x, y);
  if (garden) {
    interactGarden(garden);
    return;
  }

  const ray = rayFromScreen(x, y);
  const hits = ray.intersectObjects(pickList, false);
  for (const hit of hits) {
    const obj = hit.object.userData.interactable;
    if (!obj || !isChainVisible(hit.object)) continue;

    const dist = Math.hypot(obj.pos.x - player.x, obj.pos.z - player.z);
    if (dist <= obj.reach) {
      player.targetFacing = Math.atan2(obj.pos.x - player.x, obj.pos.z - player.z);
      player.path = [];
      player.pending = null;
      useInteractable(obj);
    } else {
      // Caminar hasta un punto junto al objeto y usarlo al llegar.
      const dx = player.x - obj.pos.x;
      const dz = player.z - obj.pos.z;
      const len = Math.max(0.001, Math.hypot(dx, dz));
      const standoff = Math.max(obj.reach - 1.05, 0.9);
      setDestination(obj.pos.x + (dx / len) * standoff, obj.pos.z + (dz / len) * standoff, obj);
    }
    return;
  }

  const g = groundPointFromScreen(x, y);
  if (!g) return;
  setDestination(g.x, g.z, null);
  showTapMarker(g.x, g.z);
}

// Marcador del destino
const tapMarker = new THREE.Mesh(
  new THREE.RingGeometry(0.18, 0.3, 24),
  new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }),
);
tapMarker.rotation.x = -Math.PI / 2;
tapMarker.visible = false;
scene.add(tapMarker);
let tapFx = 0;

function showTapMarker(x, z) {
  tapMarker.position.set(x, 0.07, z);
  tapMarker.visible = true;
  tapFx = 0.55;
}

function updateTapMarker(dt) {
  if (tapFx <= 0) return;
  tapFx -= dt;
  if (tapFx <= 0) {
    tapMarker.visible = false;
    return;
  }
  const k = 1 - tapFx / 0.55;
  tapMarker.scale.setScalar(0.6 + k * 1.3);
  tapMarker.material.opacity = (tapFx / 0.55) * 0.9;
}

// ---------------------------------------------------------------------------
// Modo construccion
// ---------------------------------------------------------------------------
const build = {
  active: false, itemId: 'silla', rotation: 0, zone: null, gx: 0, gy: 0,
  valid: false, hasPoint: false, ghost: null, lastX: 0, lastY: 0, hold: null,
};

const highlightGeo = new THREE.PlaneGeometry(1, 1);
highlightGeo.rotateX(-Math.PI / 2);
const highlightMat = new THREE.MeshBasicMaterial({ color: 0x3ddc84, transparent: true, opacity: 0.35, depthWrite: false });
const highlightMesh = new THREE.Mesh(highlightGeo, highlightMat);
highlightMesh.visible = false;
scene.add(highlightMesh);

function disposeGhost() {
  if (!build.ghost) return;
  build.ghost.traverse((o) => {
    if (o.isMesh && o.material && o.material.dispose) o.material.dispose();
  });
  scene.remove(build.ghost);
  build.ghost = null;
}

function selectBuildItem(itemId) {
  if (!FURNITURE[itemId]) return;
  const hadPoint = build.hasPoint;
  build.itemId = itemId;
  build.hasPoint = false;

  disposeGhost();

  const ghost = createFurniture(itemId);
  ghost.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = false;
    o.receiveShadow = false;
    o.material = o.material.clone();
    o.material.transparent = true;
    o.material.opacity = 0.8;
    o.material.depthWrite = false;
  });
  ghost.visible = false;
  scene.add(ghost);
  build.ghost = ghost;
  highlightMesh.visible = false;
  refreshTraySelection();
  if (hadPoint && build.active) updateGhostFromScreen(build.lastX, build.lastY);
}

function hideGhost() {
  build.hasPoint = false;
  build.valid = false;
  if (build.ghost) build.ghost.visible = false;
  highlightMesh.visible = false;
}

function updateGhostFromScreen(x, y) {
  if (!build.ghost) return;
  build.lastX = x;
  build.lastY = y;

  const g = groundPointFromScreen(x, y);
  if (!g) { hideGhost(); return; }

  let zone = null;
  for (const z of [ZONES.interior, ZONES.exterior]) {
    const m = 0.45;
    if (g.x >= z.originX - m && g.x <= z.originX + z.cols + m && g.z >= z.originZ - m && g.z <= z.originZ + z.rows + m) {
      zone = z;
      break;
    }
  }
  if (!zone) { hideGhost(); return; }

  const def = FURNITURE[build.itemId];
  const [sx, sy] = footprintSize(def, build.rotation);
  const pcx = Math.floor(g.x - zone.originX);
  const pcz = Math.floor(g.z - zone.originZ);
  const minX = pcx - Math.floor((sx - 1) / 2);
  const minY = pcz - Math.floor((sy - 1) / 2);

  build.zone = zone;
  build.gx = minX;
  build.gy = minY;
  build.hasPoint = true;
  build.valid = isPlacementValid(zone, def, minX, minY, sx, sy);

  const cx = zone.originX + minX + sx / 2;
  const cz = zone.originZ + minY + sy / 2;

  build.ghost.visible = true;
  build.ghost.position.set(cx, zone.groundY, cz);
  build.ghost.rotation.y = build.rotation * (Math.PI / 2);

  highlightMesh.visible = true;
  highlightMesh.position.set(cx, zone.groundY + 0.035, cz);
  highlightMesh.scale.set(sx * 0.94, 1, sy * 0.94);
  highlightMat.color.setHex(build.valid ? 0x3ddc84 : 0xff6b6b);

  const tint = build.valid ? 0x1f9d55 : 0xd64545;
  build.ghost.traverse((o) => {
    if (o.isMesh && o.material && o.material.emissive) {
      o.material.emissive.setHex(tint);
      o.material.emissiveIntensity = 0.6;
    }
  });
}

function isPlacementValid(zone, def, minX, minY, sx, sy) {
  if (minX < 0 || minY < 0 || minX + sx > zone.cols || minY + sy > zone.rows) return false;
  if (!def.blocking) return true;

  // No se puede colocar un mueble que bloquea encima del avatar.
  const bx = zone.originX + minX;
  const bz = zone.originZ + minY;
  const nearX = clamp(player.x, bx, bx + sx);
  const nearZ = clamp(player.z, bz, bz + sy);
  if (Math.hypot(player.x - nearX, player.z - nearZ) < PLAYER_RADIUS + 0.02) return false;

  for (const e of placedEntries) {
    if (e.data.zone !== zone.index) continue;
    const otherDef = FURNITURE[e.data.itemId];
    if (!otherDef || !otherDef.blocking) continue;
    const [osx, osy] = footprintSize(otherDef, e.data.rotation);
    const ox = e.data.gridX;
    const oy = e.data.gridY;
    if (minX < ox + osx && minX + sx > ox && minY < oy + osy && minY + sy > oy) return false;
  }
  return true;
}

function rotateBuild() {
  if (!build.active) return;
  build.rotation = (build.rotation + 1) % 4;
  if (build.hasPoint) updateGhostFromScreen(build.lastX, build.lastY);
}

function confirmPlacement() {
  if (!build.active) return;
  if (!build.hasPoint) { showToast('Toca el suelo para elegir dónde colocarlo'); return; }
  if (!build.valid) { showToast('Ahí no cabe'); return; }

  const def = FURNITURE[build.itemId];
  const coinCost = 10;
  if (!canAfford(def.cost)) { showToast(`Faltan recursos: ${costText(def.cost)}`); return; }
  if (!canAffordCoins(coinCost)) { showToast(`Te faltan ${coinCost} monedas`); return; }

  payCost(def.cost);
  spendCoins(coinCost);

  const data = {
    instanceId: makeId(),
    itemId: build.itemId,
    gridX: build.gx,
    gridY: build.gy,
    rotation: build.rotation,
    zone: build.zone.index,
  };
  saveData.placedFurniture.push(data);

  const mesh = spawnFurnitureMesh(data.itemId, data.zone, data.gridX, data.gridY, data.rotation, data.instanceId);
  const entry = { data, mesh };
  placedEntries.push(entry);
  registerPlacedMesh(entry);
  rebuildFurnitureBoxes();
  popAnims.push({ mesh, t: 0 });

  spawnPopup(def.name, new THREE.Vector3(mesh.position.x, build.zone.groundY + 1.1, mesh.position.z), 'gain', build.itemId);
  saveNow();
  updateGhostFromScreen(build.lastX, build.lastY);
}

function enterBuild() {
  if (build.active) return;
  closePanels();
  cancelJoystick();
  player.path = [];
  player.pending = null;
  build.active = true;
  document.body.classList.add('building');
  ui.buildUi.classList.remove('hidden');
  ui.btnBuild.classList.add('active');
  world.grids.visible = true;
  selectBuildItem(build.itemId);
  refreshTrayAffordability();
  ui.hint.classList.add('fade');
  showToast('Modo construcción');
}

function exitBuild() {
  if (!build.active) return;
  build.active = false;
  cancelBuildHold();
  hideGhost();
  disposeGhost();
  highlightMesh.visible = false;
  document.body.classList.remove('building');
  ui.buildUi.classList.add('hidden');
  ui.btnBuild.classList.remove('active');
  world.grids.visible = false;
}

// ---------------------------------------------------------------------------
// Entrada: teclado
// ---------------------------------------------------------------------------
const pressed = new Set();
const keys = { x: 0, y: 0 };

function updateKeys() {
  keys.x = (pressed.has('KeyD') || pressed.has('ArrowRight') ? 1 : 0) - (pressed.has('KeyA') || pressed.has('ArrowLeft') ? 1 : 0);
  keys.y = (pressed.has('KeyW') || pressed.has('ArrowUp') ? 1 : 0) - (pressed.has('KeyS') || pressed.has('ArrowDown') ? 1 : 0);
}

window.addEventListener('keydown', (e) => {
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    e.preventDefault();
  }
  pressed.add(e.code);
  updateKeys();

  if (e.code === 'KeyR' && build.active) { e.preventDefault(); rotateBuild(); }
  if ((e.code === 'Enter' || e.code === 'Space') && build.active) { e.preventDefault(); confirmPlacement(); }
  if (e.code === 'KeyB' && !build.active) enterBuild();
  if (e.code === 'KeyQ' && !build.active) { e.preventDefault(); cam.targetYaw -= degToRad(15); }
  if (e.code === 'KeyE' && !build.active) { e.preventDefault(); cam.targetYaw += degToRad(15); }
  if (e.code === 'KeyX' && !build.active) { e.preventDefault(); chopNearestTree(); }
  if (e.code === 'Escape') {
    if (build.active) exitBuild();
    else closePanels();
  }
});

window.addEventListener('keyup', (e) => {
  pressed.delete(e.code);
  updateKeys();
});

window.addEventListener('blur', () => {
  pressed.clear();
  updateKeys();
});

// ---------------------------------------------------------------------------
// Entrada: joystick flotante y gestos tactiles (camara)
// ---------------------------------------------------------------------------
const joy = { active: false, pointerId: null, originX: 0, originY: 0, x: 0, y: 0, strength: 0, radius: 62 };

function isInJoystickZone(x, y) {
  return x <= window.innerWidth * 0.42 && y >= window.innerHeight * 0.1;
}

function startJoystick(id, x, y) {
  joy.active = true;
  joy.pointerId = id;
  joy.originX = x;
  joy.originY = y;
  joy.x = 0;
  joy.y = 0;
  joy.strength = 0;
  ui.joystick.classList.remove('hidden');
  ui.joystick.style.left = `${x}px`;
  ui.joystick.style.top = `${y}px`;
  ui.joystickKnob.style.transform = 'translate(-50%, -50%)';
}

function updateJoystick(x, y) {
  let dx = x - joy.originX;
  let dy = y - joy.originY;
  const len = Math.hypot(dx, dy);
  const clamped = Math.min(1, len / joy.radius);
  if (len > 0.001) {
    dx = (dx / len) * clamped;
    dy = (dy / len) * clamped;
  } else {
    dx = 0;
    dy = 0;
  }
  joy.x = dx;
  joy.y = -dy;
  const mag = Math.hypot(joy.x, joy.y);
  const dead = 0.12;
  joy.strength = mag <= dead ? 0 : (mag - dead) / (1 - dead);
  ui.joystickKnob.style.transform = `translate(calc(-50% + ${dx * joy.radius}px), calc(-50% + ${dy * joy.radius}px))`;
}

function endJoystick() {
  joy.active = false;
  joy.pointerId = null;
  joy.x = 0;
  joy.y = 0;
  joy.strength = 0;
  ui.joystick.classList.add('hidden');
}

function cancelJoystick() {
  if (joy.active) endJoystick();
}

function applyCameraGesture(dist, midX, midY) {
  const ref = Math.max(1, Math.min(window.innerWidth, window.innerHeight));
  const pinch = (dist - gesture.prevDist) / ref;
  if (Math.abs(pinch) > 0.0001) {
    cam.targetDist = clamp(cam.targetDist - pinch * 14, DIST_MIN, DIST_MAX);
  }

  const ddx = midX - gesture.prevMidX;
  const ddy = midY - gesture.prevMidY;

  if (!gesture.passedDead && Math.hypot(midX - gesture.startMidX, midY - gesture.startMidY) >= 12) {
    gesture.passedDead = true;
  }
  if (gesture.passedDead) {
    cam.targetYaw -= degToRad(ddx * 0.24);
    cam.targetPitch = clamp(cam.targetPitch - degToRad(ddy * 0.13), PITCH_MIN, PITCH_MAX);
  }

  gesture.prevDist = dist;
  gesture.prevMidX = midX;
  gesture.prevMidY = midY;
}

const touchPoints = new Map();
const gesture = { active: false, prevDist: 0, prevMidX: 0, prevMidY: 0, startMidX: 0, startMidY: 0, passedDead: false };
let tapState = null;
const mouseState = { down: false, orbiting: false, ghosting: false, startX: 0, startY: 0, startT: 0, lastX: 0, lastY: 0 };

function onTouchDown(e) {
  const p = {
    id: e.pointerId, x: e.clientX, y: e.clientY,
    startX: e.clientX, startY: e.clientY, startT: performance.now(), role: 'none',
  };
  touchPoints.set(p.id, p);

  if (touchPoints.size >= 2) {
    // Dos dedos: gesto de camara. Se cancelan joystick y tap.
    tapState = null;
    cancelJoystick();
    cancelBuildHold();
    const pts = [...touchPoints.values()];
    const a = pts[0];
    const b = pts[1];
    gesture.active = true;
    gesture.passedDead = false;
    gesture.prevDist = Math.hypot(a.x - b.x, a.y - b.y);
    gesture.prevMidX = (a.x + b.x) / 2;
    gesture.prevMidY = (a.y + b.y) / 2;
    gesture.startMidX = gesture.prevMidX;
    gesture.startMidY = gesture.prevMidY;
    return;
  }

  if (build.active) {
    if (tryPickupPlacedAt(p.x, p.y)) {
      p.role = 'none';
      return;
    }
    p.role = 'ghost';
    updateGhostFromScreen(p.x, p.y);
    startRugHold(p.x, p.y);
    return;
  }

  if (isInJoystickZone(p.x, p.y)) {
    p.role = 'joystick';
    startJoystick(p.id, p.x, p.y);
  } else {
    p.role = 'tap';
    tapState = { pointerId: p.id, startX: p.x, startY: p.y, startT: p.startT };
  }
}

function onTouchMove(e) {
  const p = touchPoints.get(e.pointerId);
  if (!p) return;
  p.x = e.clientX;
  p.y = e.clientY;

  if (gesture.active) {
    if (touchPoints.size >= 2) {
      const pts = [...touchPoints.values()];
      const a = pts[0];
      const b = pts[1];
      applyCameraGesture(Math.hypot(a.x - b.x, a.y - b.y), (a.x + b.x) / 2, (a.y + b.y) / 2);
    }
    return;
  }

  if (p.role === 'joystick' && joy.pointerId === p.id) updateJoystick(p.x, p.y);
  else if (p.role === 'ghost') {
    if (build.hold && Math.hypot(p.x - build.hold.x, p.y - build.hold.y) > 12) cancelBuildHold();
    updateGhostFromScreen(p.x, p.y);
  }
}

function onTouchUp(e) {
  const p = touchPoints.get(e.pointerId);
  if (!p) return;
  touchPoints.delete(p.id);
  cancelBuildHold();

  if (gesture.active) {
    if (touchPoints.size < 2) {
      gesture.active = false;
      for (const q of touchPoints.values()) q.role = 'none';
    }
    return;
  }

  if (p.role === 'joystick' && joy.pointerId === p.id) {
    endJoystick();
    return;
  }

  if (p.role === 'tap' && tapState && tapState.pointerId === p.id) {
    tapState = null;
    const dur = performance.now() - p.startT;
    const moved = Math.hypot(e.clientX - p.startX, e.clientY - p.startY);
    if (dur <= 300 && moved <= 14) handleTap(e.clientX, e.clientY);
  }
}

function onTouchCancel(e) {
  const p = touchPoints.get(e.pointerId);
  if (!p) return;
  touchPoints.delete(p.id);
  cancelBuildHold();
  if (p.role === 'joystick' && joy.pointerId === p.id) endJoystick();
  if (p.role === 'tap' && tapState && tapState.pointerId === p.id) tapState = null;
  if (gesture.active && touchPoints.size < 2) gesture.active = false;
}

// Entrada: raton (escritorio)
function onMouseDown(e) {
  if (e.button === 2 || e.button === 1) {
    cancelBuildHold();
    mouseState.orbiting = true;
    mouseState.lastX = e.clientX;
    mouseState.lastY = e.clientY;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    }
    return;
  }
  if (e.button !== 0) return;

  mouseState.down = true;
  mouseState.ghosting = false;
  mouseState.startX = e.clientX;
  mouseState.startY = e.clientY;
  mouseState.lastX = e.clientX;
  mouseState.lastY = e.clientY;
  mouseState.startT = performance.now();

  if (build.active) {
    if (tryPickupPlacedAt(e.clientX, e.clientY)) {
      mouseState.down = false;
      return;
    }
    mouseState.ghosting = true;
    updateGhostFromScreen(e.clientX, e.clientY);
    startRugHold(e.clientX, e.clientY);
  }
}

function onMouseMove(e) {
  if (mouseState.orbiting) {
    cancelBuildHold();
    const dx = e.clientX - mouseState.lastX;
    const dy = e.clientY - mouseState.lastY;
    mouseState.lastX = e.clientX;
    mouseState.lastY = e.clientY;
    cam.targetYaw -= degToRad(dx * 0.26);
    cam.targetPitch = clamp(cam.targetPitch - degToRad(dy * 0.16), PITCH_MIN, PITCH_MAX);
    return;
  }

  if (!mouseState.down) return;
  if (mouseState.ghosting) {
    if (build.hold && Math.hypot(e.clientX - build.hold.x, e.clientY - build.hold.y) > 12) cancelBuildHold();
    updateGhostFromScreen(e.clientX, e.clientY);
  }
}

function onMouseUp(e) {
  if (mouseState.orbiting) {
    mouseState.orbiting = false;
    if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      try { canvas.releasePointerCapture(e.pointerId); } catch {}
    }
    return;
  }
  if (e.button !== 0 || !mouseState.down) return;

  cancelBuildHold();
  mouseState.down = false;
  mouseState.ghosting = false;

  const dur = performance.now() - mouseState.startT;
  const moved = Math.hypot(e.clientX - mouseState.startX, e.clientY - mouseState.startY);
  if (dur <= 300 && moved <= 7 && !build.active) {
    handleTap(e.clientX, e.clientY);
  }
}

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') onTouchDown(e);
  else onMouseDown(e);
});

window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') onTouchMove(e);
  else onMouseMove(e);
});

window.addEventListener('pointerup', (e) => {
  if (e.pointerType === 'touch') onTouchUp(e);
  else onMouseUp(e);
});

window.addEventListener('pointercancel', (e) => {
  if (e.pointerType === 'touch') onTouchCancel(e);
  else onMouseUp(e);
});

canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  cam.targetDist = clamp(cam.targetDist + Math.sign(e.deltaY) * 1.1, DIST_MIN, DIST_MAX);
}, { passive: false });

// ---------------------------------------------------------------------------
// Actualizacion del jugador
// ---------------------------------------------------------------------------
function updatePlayer(dt, t) {
  let ix = 0;
  let iy = 0;
  let strength = 0;

  if (joy.active && joy.strength > 0) {
    ix = joy.x;
    iy = joy.y;
    strength = joy.strength;
  } else if (keys.x !== 0 || keys.y !== 0) {
    ix = keys.x;
    iy = keys.y;
    strength = 1;
  }

  const stickActive = strength > 0 && !build.active;
  const speed = WALK_SPEED * needs.speedMultiplier;
  let walked = 0;

  if (stickActive) {
    const dir = cameraRelative(ix, iy);
    if (dir) {
      const step = speed * strength * dt;
      const [nx, nz] = resolvePosition(player.x + dir.x * step, player.z + dir.z * step);
      walked = Math.hypot(nx - player.x, nz - player.z);
      player.x = nx;
      player.z = nz;
      player.targetFacing = Math.atan2(dir.x, dir.z);
      player.path = [];
      player.pending = null;
    }
  } else if (player.path.length > 0 && !build.active) {
    let remaining = speed * dt;
    let guard = 0;

    while (remaining > 0.0001 && player.path.length > 0 && guard++ < 8) {
      const wp = player.path[0];
      const dx = wp.x - player.x;
      const dz = wp.z - player.z;
      const dist = Math.hypot(dx, dz);

      if (dist <= 0.06) {
        player.path.shift();
        continue;
      }

      const step = Math.min(remaining, dist);
      const [nx, nz] = resolvePosition(player.x + (dx / dist) * step, player.z + (dz / dist) * step);
      const moved = Math.hypot(nx - player.x, nz - player.z);
      player.x = nx;
      player.z = nz;
      walked += moved;
      remaining -= step;
      player.targetFacing = Math.atan2(dx, dz);

      if (moved < step * 0.03) {
        // Atascado contra un obstaculo: se cancela la ruta.
        player.path = [];
        player.pending = null;
        break;
      }

      if (dist <= step + 0.06) player.path.shift();
    }

    if (player.path.length === 0 && player.pending && !build.active) {
      const pending = player.pending;
      player.pending = null;
      const dist = Math.hypot(pending.pos.x - player.x, pending.pos.z - player.z);
      if (dist <= pending.reach + 0.4) {
        player.targetFacing = Math.atan2(pending.pos.x - player.x, pending.pos.z - player.z);
        useInteractable(pending);
      }
    }
  }

  player.speedNow = dt > 0 ? walked / dt : 0;

  // Giro suave hacia la direccion de avance.
  let diff = player.targetFacing - player.facing;
  diff = Math.atan2(Math.sin(diff), Math.cos(diff));
  player.facing += diff * (1 - Math.exp(-12 * dt));
  avatar.rotation.y = player.facing;

  // Animacion: piernas, brazos y rebote.
  const moveAmt = clamp(player.speedNow / WALK_SPEED, 0, 1);
  if (moveAmt > 0.05) player.walkPhase += dt * (7 + player.speedNow * 2.4);

  const swing = Math.sin(player.walkPhase) * 0.75 * moveAmt;
  const ud = avatar.userData;
  ud.legL.rotation.x = swing;
  ud.legR.rotation.x = -swing;
  ud.armL.rotation.x = -swing * 0.6;
  ud.armR.rotation.x = swing * 0.6;

  const bob = moveAmt > 0.05
    ? Math.abs(Math.sin(player.walkPhase)) * 0.045 * moveAmt
    : Math.sin(t * 2.2) * 0.012;
  avatar.position.set(player.x, bob, player.z);
  ud.body.rotation.x = 0.06 * moveAmt;
  ud.head.rotation.z = moveAmt > 0.05 ? Math.sin(player.walkPhase * 0.5) * 0.018 * moveAmt : Math.sin(t * 1.35) * 0.012;
  ud.body.position.y = moveAmt > 0.05 ? Math.abs(Math.sin(player.walkPhase)) * 0.018 * moveAmt : Math.sin(t * 1.8) * 0.008;
}

// ---------------------------------------------------------------------------
// Vecinos
// ---------------------------------------------------------------------------
function updateNeighbors(dt, t) {
  // Ciclo día/noche afecta al gameplay: los vecinos duermen por la noche (22:00-7:00)
  const hour = new Date().getHours();
  const isNight = hour >= 22 || hour < 7;

  for (const n of neighbors) {
    if (isNight && n.state === 'walk') {
      n.state = 'idle';
      n.timer = 5 + Math.random() * 5;
    }
    n.timer -= dt;

    if (n.state === 'idle') {
      n.walk = false;
      if (n.timer <= 0) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * n.radius;
        n.targetX = n.homeX + Math.cos(a) * r;
        n.targetZ = n.homeZ + Math.sin(a) * r;
        n.state = 'walk';
      }
    } else {
      n.walk = true;
      const dx = n.targetX - n.mesh.position.x;
      const dz = n.targetZ - n.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.05) {
        n.state = 'idle';
        n.timer = 2 + Math.random() * 3.5;
      } else {
        const step = Math.min(dist, 0.65 * dt);
        n.mesh.position.x += (dx / dist) * step;
        n.mesh.position.z += (dz / dist) * step;
        n.ry = Math.atan2(dx, dz);
      }
    }

    let d = n.ry - n.mesh.rotation.y;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    n.mesh.rotation.y += d * (1 - Math.exp(-8 * dt));

    n.phase += dt * (n.walk ? 9 : 2);
    n.mesh.position.y = n.walk
      ? Math.abs(Math.sin(n.phase)) * 0.05
      : Math.sin(t * 2 + n.homeX) * 0.012;

    const ud = n.mesh.userData;
    if (ud.legs) {
      const sw = n.walk ? Math.sin(n.phase) * 0.6 : 0;
      ud.legs[0].rotation.x = sw;
      ud.legs[1].rotation.x = -sw;
    }
    if (ud.armL) {
      ud.armL.rotation.x = n.walk ? Math.sin(n.phase) * 0.4 : 0;
      ud.armR.rotation.x = n.walk ? -Math.sin(n.phase) * 0.4 : 0;
    }

    n.obj.pos.x = n.mesh.position.x;
    n.obj.pos.z = n.mesh.position.z;
  }
}

// ---------------------------------------------------------------------------
// Etiquetas flotantes, burbujas y avisos
// ---------------------------------------------------------------------------
const tmpV = new THREE.Vector3();
const popups = [];
const bubbleState = { obj: null, until: 0 };

function spawnPopup(text, worldPos, kind = 'gain', iconId = null) {
  const el = document.createElement('div');
  el.className = `popup ${kind}`;
  el.innerHTML = `${iconId ? icon(iconId) : ''}<span></span>`;
  el.querySelector('span').textContent = text;
  ui.labels.appendChild(el);
  popups.push({ el, pos: worldPos.clone(), born: performance.now() });
}

function projectToScreen(pos) {
  tmpV.copy(pos).project(camera);
  if (tmpV.z > 1) return null;
  return {
    x: (tmpV.x * 0.5 + 0.5) * window.innerWidth,
    y: (-tmpV.y * 0.5 + 0.5) * window.innerHeight,
  };
}

function updatePopups(now) {
  for (let i = popups.length - 1; i >= 0; i--) {
    const p = popups[i];
    const age = (now - p.born) / 1000;
    if (age > 1.4) {
      p.el.remove();
      popups.splice(i, 1);
      continue;
    }
    const s = projectToScreen(p.pos);
    if (!s) { p.el.style.display = 'none'; continue; }
    p.el.style.display = 'inline-flex';
    p.el.style.left = `${s.x}px`;
    p.el.style.top = `${s.y}px`;
    p.el.style.opacity = String(clamp(1 - age / 1.4, 0, 1));
    p.el.style.transform = `translate(-50%, calc(-100% - ${age * 38}px))`;
  }
}

function updateBadges(now) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const hideAll = build.active;

  for (const obj of interactables) {
    const el = obj.badgeEl;
    const dist = Math.hypot(obj.pos.x - player.x, obj.pos.z - player.z);
    const visible = !hideAll && obj.mesh.visible && isReady(obj) && dist <= 4.6;

    if (!visible) {
      if (el.style.display !== 'none') el.style.display = 'none';
      continue;
    }

    tmpV.set(obj.pos.x, obj.labelHeight, obj.pos.z).project(camera);
    if (tmpV.z > 1) {
      el.style.display = 'none';
      continue;
    }
    el.style.display = 'flex';
    el.style.left = `${(tmpV.x * 0.5 + 0.5) * w}px`;
    el.style.top = `${(-tmpV.y * 0.5 + 0.5) * h}px`;
    el.style.opacity = dist < (obj.reach || 2) ? '1' : '0.82';
  }

  // Burbuja de dialogo del vecino
  if (bubbleState.obj && now < bubbleState.until) {
    const o = bubbleState.obj;
    tmpV.set(o.pos.x, (o.labelHeight || 1.7) + 0.55, o.pos.z).project(camera);
    if (tmpV.z <= 1) {
      ui.bubble.classList.remove('hidden');
      ui.bubble.style.left = `${(tmpV.x * 0.5 + 0.5) * w}px`;
      ui.bubble.style.top = `${(-tmpV.y * 0.5 + 0.5) * h}px`;
    } else {
      ui.bubble.classList.add('hidden');
    }
  } else if (bubbleState.obj) {
    bubbleState.obj = null;
    ui.bubble.classList.add('hidden');
  }
}

function showBubble(obj, text) {
  ui.bubble.textContent = text;
  ui.bubble.classList.remove('hidden');
  bubbleState.obj = obj;
  bubbleState.until = performance.now() + 3600;
}

function showToast(text) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  ui.toastArea.appendChild(el);
  while (ui.toastArea.children.length > 3) ui.toastArea.firstChild.remove();
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, 1900);
}

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------
const needRows = {};
const trayCards = {};
let lastMoodIndex = -1;
let hudAccum = 0;

function costText(cost) {
  return Object.entries(cost).map(([id, n]) => `${RESOURCES[id].name} x${n}`).join(', ');
}

function buildNeedsHud() {
  for (const key of NEED_ORDER) {
    const meta = NEED_META[key];
    const row = document.createElement('div');
    row.className = 'need-row';
    row.innerHTML = `<span class="need-icon" title="${meta.label}" aria-hidden="true">${meta.icon}</span><div class="need-info"><span class="need-label">${meta.label}</span><div class="need-track"><div class="need-fill"></div></div></div><span class="need-val">0</span>`;
    row.querySelector('.need-fill').style.background = meta.color;
    ui.needsList.appendChild(row);
    needRows[key] = {
      row,
      fill: row.querySelector('.need-fill'),
      val: row.querySelector('.need-val'),
    };
  }
}

function buildTray() {
  for (const id of FURNITURE_ORDER) {
    const def = FURNITURE[id];
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'tray-card';
    card.innerHTML = `<span class="tray-icon">${icon(id)}</span><span class="tray-name">${def.name}</span><span class="tray-cost"></span>`;
    const costEl = card.querySelector('.tray-cost');
    for (const [resId, n] of Object.entries(def.cost)) {
      const chip = document.createElement('span');
      chip.className = 'cost-chip';
      chip.innerHTML = `${icon(resId)}<span>${n}</span>`;
      costEl.appendChild(chip);
    }
    card.addEventListener('click', () => selectBuildItem(id));
    ui.buildTray.appendChild(card);
    trayCards[id] = card;
  }
}

function refreshTraySelection() {
  for (const id of FURNITURE_ORDER) {
    trayCards[id].classList.toggle('selected', id === build.itemId);
  }
}

function refreshTrayAffordability() {
  for (const id of FURNITURE_ORDER) {
    const def = FURNITURE[id];
    const ok = canAfford(def.cost);
    trayCards[id].classList.toggle('unaffordable', !ok);
    trayCards[id].querySelector('.tray-cost').classList.toggle('short', !ok);
  }
}

function renderBag() {
  const total = inventoryTotal();
  ui.bagCapacityText.textContent = `${total} / ${INVENTORY_CAPACITY}`;
  ui.bagCapacityFill.style.width = `${Math.min(100, (total / INVENTORY_CAPACITY) * 100)}%`;
  ui.bagList.innerHTML = '';

  const owned = RESOURCE_ORDER.filter((id) => getCount(id) > 0);
  if (owned.length === 0) {
    ui.bagList.innerHTML = '<p class="empty-msg">Tu bolsa está vacía. Recoge fruta, madera, piedra, conchas y peces por la isla.</p>';
    return;
  }

  for (const id of owned) {
    const res = RESOURCES[id];
    const row = document.createElement('div');
    row.className = 'bag-row';

    const info = document.createElement('div');
    info.className = 'bag-info';
    const strong = document.createElement('strong');
    strong.textContent = res.name;
    const small = document.createElement('small');
    small.textContent = res.edible
      ? `Comer: +${res.edible.amount} ${NEED_META[res.edible.need].label}`
      : 'Material de construcción';
    info.append(strong, small);

    const iconEl = document.createElement('span');
    iconEl.className = 'bag-icon';
    iconEl.innerHTML = icon(res.icon);

    const qty = document.createElement('span');
    qty.className = 'bag-qty';
    qty.textContent = `×${getCount(id)}`;

    row.append(iconEl, info, qty);

    if (res.edible) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn primary';
      btn.textContent = 'Comer';
      btn.addEventListener('click', () => eatResource(id));
      row.appendChild(btn);
    }
    ui.bagList.appendChild(row);
  }
}

function eatResource(id) {
  const res = RESOURCES[id];
  if (!res || !res.edible || getCount(id) <= 0) return;
  removeItem(id, 1);
  needs.modify(res.edible.need, res.edible.amount);
  const meta = NEED_META[res.edible.need];
  spawnPopup(`+${res.edible.amount} ${meta.label}`, new THREE.Vector3(player.x, 1.55, player.z), 'need', meta.iconId);
  refreshHud();
  saveNow();
}

function onInventoryChanged() {
  ui.bagBadge.textContent = String(inventoryTotal());
  refreshTrayAffordability();
  if (!ui.bagPanel.classList.contains('hidden')) renderBag();
}

function refreshHud() {
  for (const key of NEED_ORDER) {
    const v = needs.values[key];
    const r = needRows[key];
    r.fill.style.width = `${clamp(v / NEED_TUNING.max, 0, 1) * 100}%`;
    r.val.textContent = String(Math.round(v));
    r.row.classList.toggle('critical', needs.isCritical(key));
  }

  const moodIndex = needs.mood;
  const mood = MOODS[moodIndex];
  ui.moodFace.textContent = mood.emoji;
  ui.moodLabel.textContent = mood.label;
  ui.moodOrb.style.setProperty('--orb', mood.color);
  ui.moodOrb.setAttribute('aria-label', `Estado de ánimo: ${mood.label}`);

  if (moodIndex !== lastMoodIndex) {
    lastMoodIndex = moodIndex;
    ui.moodOrb.classList.remove('pulse');
    void ui.moodOrb.offsetWidth;
    ui.moodOrb.classList.add('pulse');
  }
}

function updateClock() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  ui.clockTime.textContent = `${hh}:${mm}`;
  const h = d.getHours() + d.getMinutes() / 60;
  ui.clockIcon.textContent = (h >= 7 && h < 18) ? '☀️' : (h >= 5 && h < 7) ? '🌅' : (h >= 18 && h < 20.5) ? '🌇' : '🌙';
}

function togglePanel(name) {
  const bagOpen = !ui.bagPanel.classList.contains('hidden');
  const helpOpen = !ui.helpPanel.classList.contains('hidden');
  closePanels();
  if (name === 'bag' && !bagOpen) {
    renderBag();
    ui.bagPanel.classList.remove('hidden');
  }
  if (name === 'help' && !helpOpen) {
    ui.helpPanel.classList.remove('hidden');
  }
}

function closePanels() {
  ui.bagPanel.classList.add('hidden');
  ui.helpPanel.classList.add('hidden');
}

// ---------------------------------------------------------------------------
// Eventos de la interfaz
// ---------------------------------------------------------------------------
let activeDelivery = null;

function closePhone() {
  ui.phoneOverlay.classList.add('hidden');
}

function openPhone() {
  ui.phoneOverlay.classList.remove('hidden');
  showPhoneHome();
  const d = new Date();
  ui.phoneTime.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  if (ui.phoneCoins) ui.phoneCoins.textContent = `${coins} monedas`;
}

function showPhoneHome() {
  ui.phoneHomePage.classList.remove('hidden');
  ui.phoneAppPage.classList.add('hidden');
  if (ui.phoneCoins) ui.phoneCoins.textContent = `${coins} monedas`;
}

function showPhoneApp(app) {
  ui.phoneHomePage.classList.add('hidden');
  ui.phoneAppPage.classList.remove('hidden');
  if (app === 'adoption') renderAdoptionApp();
  else if (app === 'pets') renderPhonePets();
  else if (app === 'bag') renderPhoneBag();
  else if (app === 'map') renderPhoneMap();
  else if (app === 'build') {
    closePhone();
    enterBuild();
  } else if (app === 'settings') renderPhoneSettings();
}

function renderAdoptionApp() {
  ui.phoneAppContent.innerHTML = '<h2>Adopción</h2><div class="adoption-list"></div><div class="adoption-status"></div>';
  const list = ui.phoneAppContent.querySelector('.adoption-list');
  const status = ui.phoneAppContent.querySelector('.adoption-status');
  for (const pet of PET_CATALOG) {
    const adopted = saveData.adoptedPets.some((p) => p.species === pet.id);
    const card = document.createElement('article');
    card.className = 'adoption-card';
    card.innerHTML = `
      <div class="adoption-avatar">${pet.emoji}</div>
      <div><h3>${pet.name}</h3><p>${pet.species}</p></div>
      <button class="adopt-btn" type="button">${adopted ? 'Adoptada' : 'Adoptar · 25'}</button>
    `;
    const button = card.querySelector('button');
    button.disabled = adopted || Boolean(saveData.pendingAdoption);
    button.addEventListener('click', () => adoptPet(pet));
    list.appendChild(card);
  }

  if (saveData.pendingAdoption) {
    const pet = PET_CATALOG.find((p) => p.id === saveData.pendingAdoption.species);
    status.textContent = `Una embarcación trae a ${pet?.name || 'tu mascota'} a la isla.`;
  } else if (saveData.adoptedPets.length) {
    status.textContent = `${saveData.adoptedPets.length} mascota(s) ya viven contigo.`;
  } else {
    status.textContent = 'Elige una mascota. Llegará acompañada de un cuidador en barco.';
  }
}

function renderPhonePets() {
  ui.phoneAppContent.innerHTML = '<h2>Mascotas</h2>' + (saveData.adoptedPets.length
    ? saveData.adoptedPets.map((p) => `<div class="phone-list-row"><b>${p.name}</b><span>${p.species}</span></div>`).join('')
    : '<p>No tienes mascotas adoptadas.</p>');
}

function renderPhoneBag() {
  ui.phoneAppContent.innerHTML = '<h2>Bolsa</h2>' + (saveData.inventory.length
    ? saveData.inventory.map((s) => `<div class="phone-list-row"><b>${RESOURCES[s.itemId]?.name || s.itemId}</b><span>${s.quantity}</span></div>`).join('')
    : '<p>La bolsa está vacía.</p>');
}

function renderPhoneMap() {
  const pois = [
    { id: 'house', name: 'Casa', icon: '🏠', x: -3.5, z: -0.5, mx: 38, my: 42, desc: 'Casa y zona interior de construcción.' },
    { id: 'pier', name: 'Muelle', icon: '⚓', x: -3.5, z: 9.1, mx: 38, my: 72, desc: 'Punto de pesca al final del muelle.' },
    { id: 'hammock', name: 'Hamaca', icon: '🛏️', x: PROPS.hammock.x, z: PROPS.hammock.z, mx: 18, my: 48, desc: 'Descansa y recupera energía.' },
    { id: 'boombox', name: 'Bocina', icon: '🎵', x: PROPS.boombox.x, z: PROPS.boombox.z, mx: 55, my: 48, desc: 'Baila y mejora la diversión.' },
    { id: 'trees', name: 'Frutales', icon: '🌳', x: 6.2, z: -4.6, mx: 68, my: 28, desc: 'Cosecha fruta y tala árboles cercanos.' },
    { id: 'lila', name: 'Lila', icon: '🦊', x: 3.5, z: 4.3, mx: 62, my: 58, desc: 'Vecina zorro de Vega Serena.' },
    { id: 'tino', name: 'Tino', species: 'Tino', icon: '🐻', x: 7.4, z: 5.3, mx: 76, my: 60, desc: 'Vecino oso de Vega Serena.' },
  ];
  ui.phoneAppContent.innerHTML = `
    <h2>Mapa de Vega Serena</h2>
    <div class="island-map">
      <div class="map-road"></div>
      ${pois.map((p) => `<button class="map-poi" type="button" data-map-poi="${p.id}" style="left:${p.mx}%;top:${p.my}%;" title="${p.name}">${p.icon}</button>`).join('')}
      <div id="phone-map-player" class="map-player"></div>
    </div>
    <div id="map-info" class="map-info">Selecciona un punto de interés.</div>
  `;
  const mapPlayer = ui.phoneAppContent.querySelector('#phone-map-player');
  const info = ui.phoneAppContent.querySelector('#map-info');
  let selected = null;

  const updatePlayerMarker = () => {
    const mx = THREE.MathUtils.clamp(50 + (player.x / 13.5) * 42, 8, 92);
    const my = THREE.MathUtils.clamp(50 + (player.z / 9.5) * 38, 8, 92);
    mapPlayer.style.left = `${mx}%`;
    mapPlayer.style.top = `${my}%`;
  };
  updatePlayerMarker();

  ui.phoneAppContent.querySelectorAll('[data-map-poi]').forEach((button) => {
    button.addEventListener('click', () => {
      ui.phoneAppContent.querySelectorAll('.map-poi').forEach((b) => b.classList.remove('selected'));
      button.classList.add('selected');
      selected = pois.find((p) => p.id === button.dataset.mapPoi);
      info.innerHTML = `<strong>${selected.icon} ${selected.name}</strong>${selected.desc}<button class="map-route-btn" type="button">Marcar destino</button>`;
      info.querySelector('.map-route-btn').addEventListener('click', () => {
        setDestination(selected.x, selected.z, null);
        showToast(`Destino: ${selected.name}`);
        closePhone();
      });
    });
  });
}

function renderPhoneSettings() {
  ui.phoneAppContent.innerHTML = `<h2>Ajustes</h2><div class="phone-list-row"><b>Calidad</b><button id="phone-quality" type="button">${qualityName}</button></div>`;
  ui.phoneAppContent.querySelector('#phone-quality').addEventListener('click', () => ui.qualityToggle.click());
}

function adoptPet(pet) {
  if (saveData.pendingAdoption || saveData.adoptedPets.some((p) => p.species === pet.id)) return;
  if (!spendCoins(25)) {
    showToast('Necesitas 25 monedas');
    return;
  }
  saveData.pendingAdoption = { species: pet.id, name: pet.name, startedAt: Date.now(), etaAt: Date.now() + 7000 };
  saveNow();
  startPetDelivery(saveData.pendingAdoption);
  renderAdoptionApp();
  showToast(`${pet.name} viene en barco`);
  closePhone();
}

function startPetDelivery(pending) {
  if (!pending || activeDelivery) return;
  activeDelivery = createDelivery(scene, pending.species, pending.name, (_catalog, deliveredMesh) => {
    const already = saveData.adoptedPets.some((p) => p.species === pending.species);
    if (!already) {
      saveData.adoptedPets.push({
        species: pending.species,
        name: pending.name,
        x: 9.55,
        z: 7.15,
        needs: { hunger: 80, fun: 80, hygiene: 80 },
      });
    }
    if (!adoptedPetMeshes.includes(deliveredMesh)) adoptedPetMeshes.push(deliveredMesh);
    saveData.pendingAdoption = null;
    saveNow();
    activeDelivery = null;
    showToast(`${pending.name} ya llegó a la isla`);
  });
}

if (saveData.pendingAdoption) startPetDelivery(saveData.pendingAdoption);

let activePetIndex = saveData.adoptedPets.length ? 0 : -1;
let leashMode = false;
let leashLine = null;
let walkTarget = null;

function activePetData() {
  return activePetIndex >= 0 ? saveData.adoptedPets[activePetIndex] : null;
}

function renderPetPanel() {
  const pet = activePetData();
  if (!pet) {
    ui.petPanel.classList.add('hidden');
    return;
  }
  normalizePetNeeds(pet);
  ui.petPanelName.textContent = pet.name;
  ui.petNeeds.innerHTML = PET_NEEDS.map((need) => `
    <div class="pet-need"><span>${need.icon}</span><div class="pet-need-track"><div class="pet-need-fill" data-pet-fill="${need.key}" style="width:${pet.needs[need.key]}%"></div></div><b>${Math.round(pet.needs[need.key])}</b>
  `).join('');
  ui.petPanel.classList.remove('hidden');
}

function updatePetPanel() {
  const pet = activePetData();
  if (!pet) return;
  normalizePetNeeds(pet);
  for (const need of PET_NEEDS) {
    const fill = ui.petNeeds.querySelector(`[data-pet-fill="${need.key}"]`);
    if (fill) fill.style.width = `${pet.needs[need.key]}%`;
  }
}

function ensureLeashLine() {
  if (leashLine) return leashLine;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3));
  leashLine = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0xff6f61 }));
  scene.add(leashLine);
  return leashLine;
}

function startWalkMode() {
  if (!activePetData() || adoptedPetMeshes.length === 0) {
    showToast('Necesitas una mascota adoptada');
    return;
  }
  leashMode = true;
  ensureLeashLine();
  ui.walkActions.classList.remove('hidden');
  showToast('Correa puesta: elige un destino');
  ui.petPanel.classList.add('hidden');
}

function stopWalkMode() {
  leashMode = false;
  walkTarget = null;
  ui.walkActions.classList.add('hidden');
  if (leashLine) leashLine.visible = false;
}

function updateLeashPet(dt) {
  const pet = activePetData();
  const mesh = adoptedPetMeshes[activePetIndex];
  if (!pet || !mesh) return;

  if (leashMode) {
    leashLine.visible = true;
    const maxDistance = 2.35;
    const dx = mesh.position.x - player.x;
    const dz = mesh.position.z - player.z;
    const distance = Math.hypot(dx, dz);
    if (distance > maxDistance) {
      const scale = maxDistance / distance;
      mesh.position.x = player.x + dx * scale;
      mesh.position.z = player.z + dz * scale;
    }
    const positions = leashLine.geometry.attributes.position;
    positions.setXYZ(0, player.x, 0.55, player.z);
    positions.setXYZ(1, mesh.position.x, 0.42, mesh.position.z);
    positions.needsUpdate = true;

    if (walkTarget) {
      const tx = walkTarget.x - mesh.position.x;
      const tz = walkTarget.z - mesh.position.z;
      const dist = Math.hypot(tx, tz);
      if (dist > 0.18) {
        const step = Math.min(dist, dt * 1.7);
        mesh.position.x += (tx / dist) * step;
        mesh.position.z += (tz / dist) * step;
      } else {
        walkTarget = null;
        showToast('Punto de paseo alcanzado');
      }
    }
  }
}

renderPetPanel();

ui.btnBuild.addEventListener('click', () => { if (build.active) exitBuild(); else enterBuild(); });
ui.btnBag.addEventListener('click', () => togglePanel('bag'));
ui.btnHelp.addEventListener('click', () => togglePanel('help'));
ui.btnPhone.addEventListener('click', () => openPhone());
ui.phoneHome.addEventListener('click', () => {
  if (!ui.phoneAppPage.classList.contains('hidden')) showPhoneHome();
  else closePhone();
});
ui.phoneBack.addEventListener('click', showPhoneHome);
document.querySelectorAll('[data-phone-app]').forEach((app) => {
  app.addEventListener('click', () => showPhoneApp(app.dataset.phoneApp));
});
ui.btnPet.addEventListener('click', () => {
  if (!activePetData()) { showToast('No tienes mascotas adoptadas'); return; }
  ui.petPanel.classList.toggle('hidden');
  renderPetPanel();
});
ui.petPanelClose.addEventListener('click', () => ui.petPanel.classList.add('hidden'));
ui.petStartWalk.addEventListener('click', startWalkMode);
ui.petPanel.querySelectorAll('[data-pet-action]').forEach((button) => {
  button.addEventListener('click', () => {
    const pet = activePetData();
    if (!pet) return;
    interactPetNeeds(pet, button.dataset.petAction);
    updatePetPanel();
    saveNow();
  });
});
ui.walkActions.querySelectorAll('[data-walk-action]').forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.walkAction;
    if (action === 'release') { stopWalkMode(); showToast('Correa soltada'); return; }
    const pet = activePetData();
    if (!pet) return;
    interactPetNeeds(pet, action === 'dig' ? 'dig' : 'play');
    updatePetPanel();
    saveNow();
    if (action === 'dig') showToast('Tu mascota cava... encontró una piedra');
    else showToast(action === 'ball' ? '¡Lanza la pelota!' : '¡Frisbee lanzado!');
  });
});
ui.qualityToggle.textContent = `Calidad: ${qualityName === 'low' ? 'Baja' : qualityName === 'high' ? 'Alta' : 'Media'}`;
ui.qualityToggle.addEventListener('click', () => {
  const names = ['low', 'medium', 'high'];
  qualityName = names[(names.indexOf(qualityName) + 1) % names.length];
  try { localStorage.setItem('vega-serena-quality', qualityName); } catch {}
  window.location.reload();
});
ui.bagClose.addEventListener('click', closePanels);
ui.helpClose.addEventListener('click', closePanels);
ui.btnRotate.addEventListener('click', rotateBuild);
ui.btnPlace.addEventListener('click', confirmPlacement);
ui.btnCancel.addEventListener('click', exitBuild);
function resetGame() {
  resetting = true;
  clearSave();
  window.location.reload();
}
ui.btnReset.addEventListener('click', () => {
  if (window.confirm('¿Reiniciar la partida? Se borrarán tus necesidades, tu bolsa y tus muebles.')) resetGame();
});

// ---------------------------------------------------------------------------
// Efectos del mundo (noche, lamparas, anillos de pesca, animacion de colocar)
// ---------------------------------------------------------------------------
const fishObj = interactables.find((o) => o.id === 'fishing');
let debugHour = null; // solo para pruebas visuales de la hora

function updateWorldFx(dt, t) {
  const d = new Date();
  const hour = debugHour !== null ? debugHour : d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  const night = world.update(dt, t, hour, camera);

  for (const m of lampGlowMats) m.emissiveIntensity = 0.25 + night * 1.2;
  for (const entry of placedEntries) {
    const light = entry.mesh?.userData?.light;
    if (light) light.intensity = night * (light.userData.baseIntensity || 1.25);
  }

  if (fishObj && fishObj.mesh.visible) {
    const ud = fishObj.mesh.userData;
    if (ud.ripple.visible) {
      const s = 1 + 0.12 * Math.sin(t * 3.2);
      ud.ripple.scale.set(s, s, 1);
      const s2 = 1 + 0.2 * Math.sin(t * 3.2 + 1);
      ud.rippleInner.scale.set(s2, s2, 1);
    } else {
      ud.ripple.scale.set(1, 1, 1);
      ud.rippleInner.scale.set(1, 1, 1);
    }
  }
}

function updatePopAnims(dt) {
  for (let i = popAnims.length - 1; i >= 0; i--) {
    const p = popAnims[i];
    p.t += dt / 0.38;
    if (p.t >= 1) {
      p.mesh.scale.setScalar(1);
      popAnims.splice(i, 1);
    } else {
      const k = p.t;
      const s = 0.72 + 0.28 * k + 0.14 * Math.sin(k * Math.PI);
      p.mesh.scale.setScalar(s);
    }
  }
}

// ---------------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------------
const frustumStreaming = createFrustumStreaming(scene);
buildNeedsHud();
buildTray();
ui.playerName.textContent = saveData.displayName || 'Vecino';

const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
ui.hint.textContent = isCoarse
  ? 'Toca el suelo para caminar · Dos dedos: girar y zoom'
  : 'Clic: caminar · WASD: moverte · Rueda: zoom · Clic derecho: girar';
setTimeout(() => ui.hint.classList.add('fade'), 15000);

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
onResize();

refreshHud();
updateClock();
onInventoryChanged();
refreshCoinHud();
for (const obj of interactables) refreshInteractable(obj);
updateCamera(0.016, cam, player, camera);

window.addEventListener('pagehide', saveNow);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    saveNow();
  } else {
    // Al volver, descuenta el tiempo que la pestana estuvo oculta.
    needs.loadFromSaveData(saveData.needs);
    refreshHud();
  }
});

const autosaveEnabled = true;
let lastFrame = performance.now();

function hideLoading() {
  if (ui.loading && !ui.loading.classList.contains('hidden')) {
    ui.loading.classList.add('hidden');
  }
}

function stepFrame(dt, now) {
  const t = now / 1000;

  needs.update(dt);
  for (const pet of saveData.adoptedPets) decayPetNeeds(pet, dt);
  updateWorldFx(dt, t);
  updateNeighbors(dt, t);
  updatePlayer(dt, t);
  updateLeashPet(dt);
  if (saveData.adoptedPets.length) updatePetPanel();
  updateBuildHold(now);
  updateCamera(dt, cam, player, camera);
  if (activeDelivery) activeDelivery.update(dt);
  frustumStreaming.update(camera, now);
  updateTapMarker(dt);
  updatePopAnims(dt);

  for (const obj of interactables) refreshInteractable(obj);

  updateBadges(now);
  updatePopups(now);

  hudAccum += dt;
  if (hudAccum >= 0.1) {
    hudAccum = 0;
    refreshHud();
    updateClock();
    refreshCoinHud();
  }

  if (autosaveEnabled && now - lastSaveAt >= 10000) saveNow();
}

function renderScene() {
  renderer.render(scene, camera);
}

const performanceMonitor = {
  elapsed: 0,
  frames: 0,
  fps: 60,
};

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  stepFrame(dt, now);
  renderScene();
  hideLoading();

  performanceMonitor.elapsed += dt;
  performanceMonitor.frames++;
  if (performanceMonitor.elapsed >= 1.5) {
    performanceMonitor.fps = performanceMonitor.frames / performanceMonitor.elapsed;
    const streamed = frustumStreaming.stats();
    ui.perfStats.textContent = `${performanceMonitor.fps.toFixed(1)} FPS · ${renderer.info.render.calls} draw · ${streamed.active}/${streamed.managed} chunks`;
    ui.perfStats.classList.remove('hidden');
    performanceMonitor.elapsed = 0;
    performanceMonitor.frames = 0;
  }
}

// Primer render sincrono: la pantalla de carga desaparece aunque la pestana este en segundo plano.
renderScene();
hideLoading();
requestAnimationFrame(frame);

// ---------------------------------------------------------------------------
// Hook de depuracion (consola del navegador y pruebas)
// ---------------------------------------------------------------------------
window.__vega = {
  step(frames = 1, dt = 1 / 60) {
    for (let i = 0; i < frames; i++) {
      const now = performance.now();
      lastFrame = now;
      stepFrame(Math.min(0.05, dt), now);
    }
    renderScene();
    hideLoading();
    return this.state();
  },
  render() {
    renderScene();
    hideLoading();
  },
  state() {
    return {
      x: player.x, z: player.z, facing: player.facing, speedNow: player.speedNow,
      needs: { ...needs.values }, mood: needs.mood, speedMultiplier: needs.speedMultiplier,
      inventoryTotal: inventoryTotal(),
      placed: placedEntries.length,
      buildActive: build.active, buildValid: build.valid, buildZone: build.zone ? build.zone.key : null,
      cam: { yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist },
      loadingHidden: ui.loading.classList.contains('hidden'),
      fps: Math.round(performanceMonitor.fps),
      renderPixelRatio,
    };
  },
  screenOf(wx, wy, wz) {
    return projectToScreen(new THREE.Vector3(wx, wy, wz));
  },
  tap(sx, sy) { handleTap(sx, sy); },
  teleport(x, z) { player.x = x; player.z = z; player.path = []; player.pending = null; },
  interact(id) {
    const o = interactables.find((i) => i.id === id);
    if (o) useInteractable(o);
  },
  reset() { resetGame(); },
  setHour(h) { debugHour = h; },
  give(itemId, qty) { return addItem(itemId, qty); },
  rotateCamera(yawDeg = 15, pitchDeg = 0) {
    cam.targetYaw += degToRad(yawDeg);
    cam.targetPitch = clamp(cam.targetPitch + degToRad(pitchDeg), PITCH_MIN, PITCH_MAX);
  },
  setZoom(dist) { cam.targetDist = clamp(dist, DIST_MIN, DIST_MAX); },
  pickup(sx, sy, allowRug = false) { return tryPickupPlacedAt(sx, sy, allowRug); },
  hold() { return build.hold ? { item: build.hold.entry.data.itemId, x: Math.round(build.hold.x), y: Math.round(build.hold.y), age: Math.round(performance.now() - build.hold.startT) } : null; },
  setNeed(key, value) {
    if (key in needs.values) {
      needs.values[key] = value;
      needs.evaluate(false);
      refreshHud();
    }
  },
  enterBuild() { enterBuild(); },
  exitBuild() { exitBuild(); },
  selectItem(id) { selectBuildItem(id); },
  ghostAt(sx, sy) { updateGhostFromScreen(sx, sy); },
  rotate() { rotateBuild(); },
  place() { confirmPlacement(); },
  interactables() { return interactables.map((o) => ({ id: o.id, x: o.pos.x, z: o.pos.z, ready: isReady(o) })); },
  items() { return saveData.inventory.map((s) => ({ ...s })); },
  placedFurniture() { return saveData.placedFurniture.map((f) => ({ ...f })); },
};













































