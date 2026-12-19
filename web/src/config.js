// Constantes de diseno del prototipo web de Vega Serena.

export const INVENTORY_CAPACITY = 24;

export const NEED_ORDER = ['energy', 'hunger', 'fun', 'social'];

// iconId apunta a los iconos SVG de icons.js (los emojis solo se usan en el HUD).
export const NEED_META = {
  energy: { label: 'Energía', icon: '⚡', iconId: 'energy', color: '#ffc94d' },
  hunger: { label: 'Hambre', icon: '🍓', iconId: 'fruit', color: '#ff9a76' },
  fun: { label: 'Diversión', icon: '🎵', iconId: 'music', color: '#f48fd0' },
  social: { label: 'Social', icon: '💬', iconId: 'chat', color: '#6fb8f2' },
};

export const NEED_TUNING = {
  max: 100,
  critical: 20,
  criticalRecover: 25,
  low: 40,
  minSpeedFactor: 0.65,
  minCombinedSpeed: 0.5,
  offlineCapHours: 2,
  offlineFactor: 0.15,
  start: { energy: 80, hunger: 80, fun: 75, social: 75 },
  decayPerMinute: { energy: 1.6, hunger: 2.4, fun: 1.2, social: 1.0 },
};

// Indice = valor de Mood (0 Low, 1 Neutral, 2 Content, 3 Cheerful)
export const MOODS = [
  { key: 'low', label: 'Bajón', emoji: '😟', color: '#f29a9a' },
  { key: 'neutral', label: 'Normal', emoji: '😐', color: '#f2c66d' },
  { key: 'content', label: 'Bien', emoji: '🙂', color: '#9fd88f' },
  { key: 'cheerful', label: '¡Genial!', emoji: '😄', color: '#ffd166' },
];

// El campo icon es la clave del icono SVG (ver icons.js).
export const RESOURCES = {
  wood: { name: 'Madera', icon: 'wood' },
  stone: { name: 'Piedra', icon: 'stone' },
  shell: { name: 'Concha', icon: 'shell' },
  fruit: { name: 'Fruta', icon: 'fruit', edible: { need: 'hunger', amount: 22 } },
  fish: { name: 'Pez', icon: 'fish', edible: { need: 'hunger', amount: 30 } },
  seed: { name: 'Semillas', icon: 'seed' },
};
export const RESOURCE_ORDER = ['wood', 'stone', 'shell', 'fruit', 'fish', 'seed'];

export const FURNITURE = {
  silla: { name: 'Silla', icon: 'silla', size: [1, 1], cost: { wood: 2 }, blocking: true },
  mesa: { name: 'Mesita', icon: 'mesa', size: [2, 2], cost: { wood: 3 }, blocking: true },
  lampara: { name: 'Lámpara', icon: 'lampara', size: [1, 1], cost: { wood: 1, stone: 1 }, blocking: true },
  banco: { name: 'Banco', icon: 'banco', size: [2, 1], cost: { wood: 2, stone: 1 }, blocking: true },
  planta: { name: 'Planta', icon: 'planta', size: [1, 1], cost: { wood: 1, shell: 1 }, blocking: true },
  alfombra: { name: 'Alfombra', icon: 'alfombra', size: [2, 2], cost: { shell: 2 }, blocking: false },
  huerto: { name: 'Huerto', icon: 'huerto', size: [2, 2], cost: { wood: 3, seed: 2 }, blocking: false },
};
export const FURNITURE_ORDER = ['silla', 'mesa', 'lampara', 'banco', 'planta', 'alfombra', 'huerto'];

export const ISLAND = {
  sandA: 13,
  sandB: 9,
  grassA: 10.5,
  grassB: 7,
  walkA: 12.75,
  walkB: 8.95,
  waterY: -0.07,
  grassY: 0.02,
};

// Rejillas de construccion. origen = esquina (0,0); una celda = 1x1 unidad.
export const ZONES = {
  interior: { index: 0, key: 'interior', name: 'Interior', originX: -6, originZ: -2.5, cols: 5, rows: 4, groundY: 0.04 },
  exterior: { index: 1, key: 'exterior', name: 'Exterior', originX: 0.5, originZ: -2.5, cols: 8, rows: 5, groundY: 0.02 },
};
export const ZONE_BY_INDEX = [ZONES.interior, ZONES.exterior];

export const HOUSE = {
  rect: { minX: -6, maxX: -1, minZ: -2.5, maxZ: 1.5 },
  wallHeight: 1.5,
  // Cajas de colision de las paredes (hueco de puerta en la pared sur).
  walls: [
    { minX: -6.2, maxX: -0.8, minZ: -2.7, maxZ: -2.5 },
    { minX: -6.2, maxX: -6.0, minZ: -2.7, maxZ: 1.7 },
    { minX: -1.0, maxX: -0.8, minZ: -2.7, maxZ: 1.7 },
    { minX: -6.2, maxX: -4.1, minZ: 1.5, maxZ: 1.7 },
    { minX: -2.9, maxX: -0.8, minZ: 1.5, maxZ: 1.7 },
  ],
  doorOutside: { x: -3.5, z: 2.45 },
  doorInside: { x: -3.5, z: 0.95 },
};

export const PLAYER_START = { x: -3.5, z: 3.1, facing: Math.PI };

export const PROPS = {
  fruitTrees: [
    { id: 'tree_1', x: 6.2, z: -4.6 },
    { id: 'tree_2', x: -7.6, z: 3.4 },
  ],
  blossomTrees: [{ x: -4.2, z: 5.0 }],
  palms: [
    { x: 10.4, z: -2.6 },
    { x: -1.5, z: -7.8 },
    { x: 4.2, z: 6.8 },
  ],
  rocks: [
    { id: 'rock_1', x: 3.0, z: -5.8 },
    { id: 'rock_2', x: -2.6, z: 4.4 },
    { id: 'rock_3', x: 10.6, z: 4.6 },
  ],
  shells: [
    { id: 'shell_1', x: 10.9, z: 0.9 },
    { id: 'shell_2', x: -5.2, z: 7.0 },
    { id: 'shell_3', x: 0.5, z: -8.0 },
  ],
  driftwood: [
    { id: 'wood_1', x: -9.6, z: -4.6 },
    { id: 'wood_2', x: 5.6, z: 6.2 },
    { id: 'wood_3', x: -6.8, z: -5.2 },
  ],
  hammock: { x: -8.4, z: 1.4 },
  boombox: { x: 1.8, z: 3.3 },
  pier: { x: -3.5, zStart: 4.55, zEnd: 10.3 },
  fishingSpot: { x: -3.5, z: 9.1 },
  neighbors: [
    { id: 'lila', name: 'Lila', species: 'fox', x: 3.5, z: 4.3, radius: 0.75 },
    { id: 'tino', name: 'Tino', species: 'bear', x: 7.4, z: 5.3, radius: 0.8 },
  ],
};

export const SAVE_KEY = 'vega-serena-save-v1';
