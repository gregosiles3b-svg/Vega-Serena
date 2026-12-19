// Guardado JSON en localStorage. Mismo esquema que PlayerSaveData de Unity.
import { SAVE_KEY, NEED_TUNING } from './config.js';

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    return migrate(data);
  } catch (err) {
    console.warn('[save] No se pudo leer el guardado:', err);
    return null;
  }
}

export function writeSave(data) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}

export function clearSave() {
  localStorage.removeItem(SAVE_KEY);
}

export function createNewSave(displayName = 'Vecino') {
  const now = new Date().toISOString();
  const id = (typeof crypto !== 'undefined' && crypto.randomUUID)
    ? crypto.randomUUID().replace(/-/g, '')
    : `p${Date.now().toString(16)}${Math.floor(Math.random() * 1e8).toString(16)}`;

  return {
    schemaVersion: 1,
    playerId: id,
    displayName,
    createdUtc: now,
    lastSavedUtc: now,
    needs: {
      energy: NEED_TUNING.start.energy,
      hunger: NEED_TUNING.start.hunger,
      fun: NEED_TUNING.start.fun,
      social: NEED_TUNING.start.social,
      lastUpdateUtc: now,
    },
    inventory: [{ itemId: 'seed', quantity: 3 }],
    coins: 50,
    // Pequena decoracion inicial para que la casa no este vacia al empezar.
    placedFurniture: [
      { instanceId: 'starter_rug', itemId: 'alfombra', gridX: 0, gridY: 1, rotation: 0, zone: 0 },
      { instanceId: 'starter_table', itemId: 'mesa', gridX: 2, gridY: 1, rotation: 0, zone: 0 },
      { instanceId: 'starter_chair', itemId: 'silla', gridX: 2, gridY: 0, rotation: 0, zone: 0 },
      { instanceId: 'starter_plant', itemId: 'planta', gridX: 4, gridY: 0, rotation: 0, zone: 0 },
    ],
    worldNodes: [],
    adoptedPets: [],
    pendingAdoption: null,
  };
}

function migrate(data) {
  data.schemaVersion = 1;
  if (!data.needs || typeof data.needs !== 'object') {
    data.needs = {
      energy: NEED_TUNING.start.energy,
      hunger: NEED_TUNING.start.hunger,
      fun: NEED_TUNING.start.fun,
      social: NEED_TUNING.start.social,
      lastUpdateUtc: new Date().toISOString(),
    };
  }
  if (!Array.isArray(data.inventory)) data.inventory = [];
  if (!Array.isArray(data.placedFurniture)) data.placedFurniture = [];
  if (!Array.isArray(data.worldNodes)) data.worldNodes = [];
  if (!Array.isArray(data.adoptedPets)) data.adoptedPets = [];
  for (const pet of data.adoptedPets) {
    pet.needs ||= { hunger: 80, fun: 80, hygiene: 80 };
  }
  if (!data.pendingAdoption || typeof data.pendingAdoption !== 'object') data.pendingAdoption = null;
  if (typeof data.coins !== 'number') data.coins = 50;
  if (!data.playerId) data.playerId = `p${Date.now().toString(16)}`;
  if (!data.displayName) data.displayName = 'Vecino';
  return data;
}
