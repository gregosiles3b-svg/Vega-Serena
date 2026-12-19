// world.js
// Recrea Puig d'en Fita (Santa Eulària des Riu, Ibiza) en estilo Mii / low-poly mediterráneo.
// Descarga edificios, parcelas, calles, muros y zonas verdes reales de OpenStreetMap
// (Overpass API). Por defecto carga la entrada del Sirenis Hotel Club Siesta
// (Carrer ses Margalides 21) con 150 m alrededor; el selector permite cambiar lat/lon y radio.
// Si Overpass tarda o falla, genera una manzana urbana de ejemplo con el mismo estilo.
//
// API principal:
//   const world = await loadCityWorld(scene, { lat, lon, radius, mode, onStatus });
//   world.heightAt(x, z) · world.resolvePosition(x, z, r) · world.toLatLon(x, z) · world.roadAt(x, z)
//   world.spawn · world.landmark · world.stats · world.group · world.update(dt, t, focus) · world.dispose()
import * as THREE from '../vendor/three.module.min.js';

export const CITY_NAME = "Puig d'en Fita";
export const REGION_NAME = 'Santa Eulària des Riu · Ibiza';
export const TEST_STREET = 'Carrer ses Margalides';
export const HOTEL_NAME = 'Sirenis Hotel Club Siesta';
export const DEFAULT_STREET = 'Margalides';
// Por defecto: entrada principal del Sirenis Hotel Club Siesta (Carrer ses Margalides 21,
// Puig d'en Fita) con 150 m alrededor: el hotel, el carrer y las casas de alrededor 1:1.
export const DEFAULT_CENTER = Object.freeze({ lat: 38.97779, lon: 1.52678 });
export const DEFAULT_RADIUS = 150;
export const MIN_RADIUS = 60;
export const MAX_RADIUS = 420;
// Preset alternativo: Urbanització Siesta (OSM) con radio 250 m.
export const PUIG_CENTER = Object.freeze({ lat: 38.9760947, lon: 1.5274862 });
export const PUIG_RADIUS = 250;
// Colina suave ("puig") en un hueco libre al suroeste de la entrada del hotel.
export const DEFAULT_HILL = Object.freeze({ x: -58, z: 40, h: 3.2, s: 36 });
export const OVERPASS_ENDPOINTS = Object.freeze([
  'https://overpass.openstreetmap.fr/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
]);
export const OVERPASS_TIMEOUT_MS = 12000;

// ---------------------------------------------------------------------------
// Utilidades matemáticas y aleatorias
// ---------------------------------------------------------------------------
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (t) => { const c = clamp(t, 0, 1); return c * c * (3 - 2 * c); };

export function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeValueNoise(seed) {
  const rnd = mulberry32(seed);
  const table = new Float32Array(4096);
  for (let i = 0; i < table.length; i++) table[i] = rnd();
  const at = (ix, iz) => table[((iz & 63) << 6) | (ix & 63)];
  return (x, z) => {
    const ix = Math.floor(x); const iz = Math.floor(z);
    const fx = smoothstep(x - ix); const fz = smoothstep(z - iz);
    const a = at(ix, iz); const b = at(ix + 1, iz); const c = at(ix, iz + 1); const d = at(ix + 1, iz + 1);
    return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
  };
}

// ---------------------------------------------------------------------------
// Relieve: colina suave ("puig") analítica. La misma función da la altura del
// terreno, la de los edificios y la de los pies del personaje, así las colisiones
// nunca se rompen.
// ---------------------------------------------------------------------------
export function createRelief(hill = DEFAULT_HILL, elevation) {
  const { x: hx, z: hz, h, s } = { ...DEFAULT_HILL, ...hill };
  const heightAt = (x, z) => {
    if(elevation)return elevation(x,z);
    const dx = x - hx; const dz = z - hz;
    return h * Math.exp(-(dx * dx + dz * dz) / (2 * s * s));
  };
  return {
    hill: { x: hx, z: hz, h, s },
    heightAt,
    peak: { x: hx, z: hz, y: h },
    slopeAt(x, z) {
      const e = 0.6;
      return {
        x: (heightAt(x + e, z) - heightAt(x - e, z)) / (2 * e),
        z: (heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e),
      };
    },
  };
}

// ---------------------------------------------------------------------------
// Proyección local: metros al este (x) y al sur (z). 1 unidad = 1 metro.
// ---------------------------------------------------------------------------
export function makeProjection(lat0, lon0) {
  const mPerLat = 111320;
  const mPerLon = 111320 * Math.cos((lat0 * Math.PI) / 180);
  return {
    lat0, lon0,
    toXZ(lat, lon) { return [(lon - lon0) * mPerLon, -(lat - lat0) * mPerLat]; },
    toLatLon(x, z) { return [lat0 - z / mPerLat, lon0 + x / mPerLon]; },
  };
}

// ---------------------------------------------------------------------------
// Consulta Overpass
// ---------------------------------------------------------------------------
export function buildOverpassQuery(lat, lon, radius) {
  const r = Math.round(clamp(radius, 50, 1000));
  const around = `(around:${r},${lat.toFixed(6)},${lon.toFixed(6)})`;
  return [
    '[out:json][timeout:25];',
    '(',
    `  way["building"]${around};`,
    `  relation["building"]${around};`,
    `  way["highway"]${around};`,
    `  way["barrier"]${around};`,
    `  way["landuse"]${around};`,
    `  way["leisure"]${around};`,
    `  way["natural"]${around};`,
    `  way["amenity"]${around};`,
    ');',
    'out body geom;',
  ].join('\n');
}

function hostOf(url) { try { return new URL(url).hostname; } catch (_) { return url; } }

// Lanza todos los espejos a la vez; gana el primero que devuelva JSON válido.
export async function fetchOverpassJson(query, opts = {}) {
  const endpoints = opts.endpoints || OVERPASS_ENDPOINTS;
  const timeoutMs = opts.timeoutMs || OVERPASS_TIMEOUT_MS;
  const fetchImpl = opts.fetchImpl || ((...args) => fetch(...args));
  return new Promise((resolve, reject) => {
    const ctrls = endpoints.map(() => new AbortController());
    const errors = new Array(endpoints.length).fill(null);
    let pending = endpoints.length;
    let settled = false;
    endpoints.forEach((url, i) => {
      (async () => {
        const timer = setTimeout(() => { try { ctrls[i].abort(); } catch (_) { /* nada */ } }, timeoutMs);
        try {
          const res = await fetchImpl(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
            body: `data=${encodeURIComponent(query)}`,
            signal: ctrls[i].signal,
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const text = await res.text();
          let json = null;
          try { json = JSON.parse(text); } catch (_) { throw new Error('la respuesta no es JSON'); }
          if (!json || !Array.isArray(json.elements)) throw new Error('respuesta sin elementos');
          if (settled) return;
          settled = true;
          ctrls.forEach((c, j) => { if (j !== i) { try { c.abort(); } catch (_) { /* nada */ } } });
          resolve({ json, url });
        } catch (err) {
          const reason = err && err.name === 'AbortError' ? 'tiempo agotado' : (err && err.message) || 'error de red';
          errors[i] = `${hostOf(url)}: ${reason}`;
          pending -= 1;
          if (pending === 0 && !settled) {
            settled = true;
            reject(new Error(errors.filter(Boolean).join(' · ')));
          }
        } finally {
          clearTimeout(timer);
        }
      })();
    });
  });
}

// ---------------------------------------------------------------------------
// Geometría 2D auxiliar
// ---------------------------------------------------------------------------
export function dedupeRing(pts, eps = 0.05) {
  const out = [];
  for (const p of pts) {
    const last = out[out.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > eps) out.push([p[0], p[1]]);
  }
  if (out.length > 1) {
    const a = out[0]; const b = out[out.length - 1];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) <= eps) out.pop();
  }
  return out;
}

export function ringArea(ring) {
  let s = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) s += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
  return Math.abs(s) / 2;
}

export function ringCentroid(ring) {
  let a = 0; let cx = 0; let cz = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const f = ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    a += f; cx += (ring[j][0] + ring[i][0]) * f; cz += (ring[j][1] + ring[i][1]) * f;
  }
  if (Math.abs(a) < 1e-6) {
    let sx = 0; let sz = 0;
    for (const p of ring) { sx += p[0]; sz += p[1]; }
    return [sx / ring.length, sz / ring.length];
  }
  return [cx / (3 * a), cz / (3 * a)];
}

export function pointInRing(x, z, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0]; const zi = ring[i][1]; const xj = ring[j][0]; const zj = ring[j][1];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function closestOnSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax; const dz = bz - az; const l2 = dx * dx + dz * dz;
  if (l2 < 1e-9) { const ddx = px - ax; const ddz = pz - az; return { x: ax, z: az, d2: ddx * ddx + ddz * ddz }; }
  let t = ((px - ax) * dx + (pz - az) * dz) / l2;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const x = ax + dx * t; const z = az + dz * t;
  const ddx = px - x; const ddz = pz - z;
  return { x, z, d2: ddx * ddx + ddz * ddz };
}

function ringBBox(ring) {
  let minX = Infinity; let maxX = -Infinity; let minZ = Infinity; let maxZ = -Infinity;
  for (const p of ring) {
    if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
    if (p[1] < minZ) minZ = p[1]; if (p[1] > maxZ) maxZ = p[1];
  }
  return { minX, maxX, minZ, maxZ };
}

// Rejilla espacial genérica para consultas rápidas por celda.
function makeGrid(cell = 16) {
  const map = new Map();
  const key = (ix, iz) => ix + ',' + iz;
  return {
    cell, map,
    insertBBox(minX, minZ, maxX, maxZ, item) {
      const x0 = Math.floor(minX / cell); const x1 = Math.floor(maxX / cell);
      const z0 = Math.floor(minZ / cell); const z1 = Math.floor(maxZ / cell);
      for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) {
        const k = key(ix, iz); let arr = map.get(k);
        if (!arr) { arr = []; map.set(k, arr); }
        arr.push(item);
      }
    },
    query(x, z, r) {
      const out = new Set();
      const x0 = Math.floor((x - r) / cell); const x1 = Math.floor((x + r) / cell);
      const z0 = Math.floor((z - r) / cell); const z1 = Math.floor((z + r) / cell);
      for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) {
        const arr = map.get(key(ix, iz));
        if (arr) for (const it of arr) out.add(it);
      }
      return out;
    },
  };
}

// ---------------------------------------------------------------------------
// Estilos de viales, muros y parcelas
// ---------------------------------------------------------------------------
export const ROAD_STYLE = {
  motorway: { w: 9.0, sidewalk: 2.0, center: true }, trunk: { w: 8.5, sidewalk: 2.0, center: true },
  primary: { w: 8.0, sidewalk: 1.8, center: true }, secondary: { w: 7.0, sidewalk: 1.6, center: true },
  tertiary: { w: 6.2, sidewalk: 1.5, center: true }, unclassified: { w: 5.2, sidewalk: 1.4, center: true },
  residential: { w: 5.4, sidewalk: 1.8, center: false }, living_street: { w: 4.2, sidewalk: 0.9, paved: true },
  service: { w: 3.4, sidewalk: 0 }, track: { w: 2.6, sidewalk: 0, dirt: true },
  pedestrian: { w: 3.6, sidewalk: 0, paved: true }, footway: { w: 2.0, sidewalk: 0, paved: true },
  path: { w: 1.7, sidewalk: 0, dirt: true }, steps: { w: 2.0, sidewalk: 0, steps: true },
  cycleway: { w: 2.0, sidewalk: 0, paved: true }, bridleway: { w: 1.8, sidewalk: 0, dirt: true },
};

export const BARRIER_STYLE = {
  wall: { h: 0.95, thick: 0.32, color: 0xd8cdb9, block: true },
  retaining_wall: { h: 1.25, thick: 0.42, color: 0xcabfa9, block: true },
  city_wall: { h: 2.3, thick: 0.6, color: 0xcfc3ad, block: true },
  hedge: { h: 1.2, thick: 0.55, color: 0x7d9865, block: true },
  fence: { h: 0.85, thick: 0.12, color: 0xb3946f, block: true },
  guard_rail: { h: 0.62, thick: 0.1, color: 0xc3c8cc, block: false },
};

export const AREA_STYLES = {
  water: { color: 0x5fbcd4, lift: 0.055, hard: true },
  pool: { color: 0x52c0dc, lift: 0.07, hard: true, collide: true },
  park: { color: 0x9fba7d, lift: 0.03, green: true },
  playground: { color: 0xd9c59c, lift: 0.032, hard: true },
  sport: { color: 0x94b877, lift: 0.032, hard: true },
  cemetery: { color: 0xb8b596, lift: 0.03 },
  wood: { color: 0x8ba676, lift: 0.028, green: true },
  scrub: { color: 0xb2bd8a, lift: 0.028, green: true },
  grass: { color: 0xa9c086, lift: 0.028, green: true },
  farm: { color: 0xbcc48c, lift: 0.028, green: true },
  sand: { color: 0xead9b3, lift: 0.03 },
  rock: { color: 0xcbc2b2, lift: 0.03 },
  parking: { color: 0xc9c2b4, lift: 0.03, hard: true },
  residential: { color: 0xd6c7a6, lift: 0.02 },
  commercial: { color: 0xdccfba, lift: 0.02 },
  industrial: { color: 0xd2c8b8, lift: 0.02 },
  civic: { color: 0xdccdae, lift: 0.02 },
  plaza: { color: 0xe3d5bf, lift: 0.036, paved: true },
  garden: { color: 0xa9c086, lift: 0.03, green: true },
};

export function classifyArea(t) {
  if (!t) return null;
  if (t.natural === 'water' || t.water || t.landuse === 'reservoir' || t.landuse === 'basin' || t.waterway === 'riverbank') return 'water';
  if (t.leisure === 'swimming_pool' || t.natural === 'pool') return 'pool';
  if (t.leisure === 'park' || t.leisure === 'garden' || t.leisure === 'dog_park' || t.leisure === 'nature_reserve') return 'park';
  if (t.leisure === 'playground') return 'playground';
  if (t.leisure === 'pitch' || t.leisure === 'track' || t.leisure === 'sports_centre' || t.leisure === 'stadium') return 'sport';
  if (t.leisure === 'cemetery' || t.landuse === 'cemetery') return 'cemetery';
  if (t.natural === 'wood' || t.landuse === 'forest') return 'wood';
  if (t.natural === 'scrub' || t.natural === 'heath') return 'scrub';
  if (t.natural === 'grass' || t.natural === 'grassland' || t.landuse === 'grass' || t.landuse === 'meadow' || t.landuse === 'village_green' || t.landuse === 'recreation_ground') return 'grass';
  if (t.landuse === 'farmland' || t.landuse === 'orchard' || t.landuse === 'vineyard' || t.landuse === 'allotments') return 'farm';
  if (t.natural === 'sand' || t.natural === 'beach') return 'sand';
  if (t.natural === 'bare_rock' || t.natural === 'rock' || t.natural === 'scree') return 'rock';
  if (t.amenity === 'parking') return 'parking';
  if (t.landuse === 'residential') return 'residential';
  if (t.landuse === 'retail' || t.landuse === 'commercial') return 'commercial';
  if (t.landuse === 'industrial' || t.landuse === 'construction') return 'industrial';
  if (t.landuse === 'religious' || t.amenity === 'school' || t.amenity === 'place_of_worship' || t.landuse === 'education') return 'civic';
  return null;
}

// ---------------------------------------------------------------------------
// Altura y cubierta estimadas a partir de las etiquetas de OSM
// ---------------------------------------------------------------------------
export function computeBuildingHeight(tags = {}, area = 80) {
  const raw = String(tags.height || '').replace(',', '.');
  const h = parseFloat(raw);
  if (Number.isFinite(h) && h > 1.5) return clamp(h, 2.4, 32);
  const lv = parseFloat(String(tags['building:levels'] || '').replace(',', '.'));
  if (Number.isFinite(lv) && lv > 0) return clamp(lv * 3.05 + 0.55, 2.7, 32);
  switch (tags.building) {
    case 'garage': case 'garages': case 'shed': case 'hut': case 'roof': case 'carport': case 'kiosk': case 'toilets': case 'storage_tank': return 2.8;
    case 'house': case 'detached': case 'semidetached_house': case 'bungalow': case 'villa': case 'farmhouse': case 'terrace': case 'cabin': case 'static_caravan': return 5.2;
    case 'apartments': case 'residential': return 8.8;
    case 'hotel': return 9.6;
    case 'retail': case 'commercial': case 'supermarket': case 'mall': return 5.2;
    case 'church': case 'chapel': case 'cathedral': return 8.2;
    case 'school': case 'civic': case 'public': case 'townhall': case 'university': case 'college': case 'kindergarten': return 6.4;
    case 'industrial': case 'warehouse': case 'hangar': case 'factory': return 6.2;
    case 'transformer_tower': return 3.4;
    case 'greenhouse': case 'glasshouse': return 3.0;
    default:
      if (area < 26) return 2.8;      // casetas y trasteros pequeños
      if (area > 420) return 9.2;     // complejos grandes (hoteles, residenciales)
      if (area > 160) return 7.6;
      return 5.6;
  }
}

export function decideRoof(tags = {}, height = 5.6, area = 80, id = '') {
  const shape = String(tags['roof:shape'] || '').toLowerCase();
  if (shape) {
    if (shape === 'flat' || shape === 'skillion') return 'flat';
    if (['gabled', 'hipped', 'pyramidal', 'half-hipped', 'gambrel', 'mansard', 'dome', 'round', 'gable', 'hip'].includes(shape)) return 'pitched';
  }
  const kind = tags.building;
  if (['garage', 'garages', 'carport', 'roof', 'shed', 'apartments', 'hotel', 'commercial', 'retail', 'industrial', 'warehouse', 'school', 'civic', 'church'].includes(kind)) return 'flat';
  if (area > 150 || height > 7.8) return 'flat';
  // Casas mediterráneas: mezcla de terraza plana y teja terracota.
  return (hashString(String(id)) % 100) < 58 ? 'pitched' : 'flat';
}

// ---------------------------------------------------------------------------
// Recorte de polígonos y polilíneas al círculo del mapa
// ---------------------------------------------------------------------------
export function clipPolylineToCircle(pts, R) {
  const out = [];
  let cur = null;
  const inside = (p) => p[0] * p[0] + p[1] * p[1] <= R * R;
  const intersect = (a, b) => {
    const dx = b[0] - a[0]; const dz = b[1] - a[1];
    const A = dx * dx + dz * dz; const B = 2 * (a[0] * dx + a[1] * dz); const C = a[0] * a[0] + a[1] * a[1] - R * R;
    const disc = Math.max(0, B * B - 4 * A * C); const sq = Math.sqrt(disc);
    const ts = [(-B - sq) / (2 * A), (-B + sq) / (2 * A)];
    for (const t of ts) if (t >= -1e-6 && t <= 1 + 1e-6) return [a[0] + dx * t, a[1] + dz * t];
    return b;
  };
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]; const b = pts[i + 1]; const ia = inside(a); const ib = inside(b);
    if (ia && ib) { if (!cur) cur = [a]; cur.push(b); }
    else if (ia && !ib) { if (!cur) cur = [a]; cur.push(intersect(a, b)); out.push(cur); cur = null; }
    else if (!ia && ib) { const p = intersect(b, a); cur = [p, b]; }
  }
  if (cur) out.push(cur);
  return out.filter((pl) => pl.length >= 2);
}

export function clipPolygonToCircle(poly, R, segments = 36) {
  const clip = [];
  for (let i = 0; i < segments; i++) { const a = (i / segments) * Math.PI * 2; clip.push([Math.cos(a) * R, Math.sin(a) * R]); }
  let output = poly.map((p) => [p[0], p[1]]);
  for (let i = 0; i < segments && output.length; i++) {
    const a = clip[i]; const b = clip[(i + 1) % segments];
    const input = output; output = [];
    const inside = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= -1e-9;
    const inter = (p, q) => {
      const x1 = p[0]; const z1 = p[1]; const x2 = q[0]; const z2 = q[1]; const x3 = a[0]; const z3 = a[1]; const x4 = b[0]; const z4 = b[1];
      const den = (x1 - x2) * (z3 - z4) - (z1 - z2) * (x3 - x4);
      if (Math.abs(den) < 1e-12) return q;
      const t = ((x1 - x3) * (z3 - z4) - (z1 - z3) * (x3 - x4)) / den;
      return [x1 + t * (x2 - x1), z1 + t * (z2 - z1)];
    };
    for (let j = 0; j < input.length; j++) {
      const cur = input[j]; const prev = input[(j + input.length - 1) % input.length];
      const ci = inside(cur); const pi = inside(prev);
      if (ci) { if (!pi) output.push(inter(prev, cur)); output.push(cur); }
      else if (pi) output.push(inter(prev, cur));
    }
  }
  return dedupeRing(output, 0.12);
}

// Une los tramos sueltos de una relación multipolígono en anillos cerrados.
export function assembleRings(geoms) {
  const chains = geoms.map((g) => g.slice()).filter((g) => g.length >= 2);
  const rings = [];
  const EPS = 0.25;
  const same = (p, q) => Math.abs(p[0] - q[0]) <= EPS && Math.abs(p[1] - q[1]) <= EPS;
  let safety = 0;
  while (chains.length && safety++ < 800) {
    let chain = chains.shift();
    let grew = true;
    while (grew) {
      grew = false;
      if (chain.length >= 4 && same(chain[0], chain[chain.length - 1])) break;
      for (let i = 0; i < chains.length; i++) {
        const c = chains[i];
        if (same(chain[chain.length - 1], c[0])) { chain = chain.concat(c.slice(1)); chains.splice(i, 1); grew = true; break; }
        if (same(chain[chain.length - 1], c[c.length - 1])) { chain = chain.concat(c.slice(0, -1).reverse()); chains.splice(i, 1); grew = true; break; }
        if (same(chain[0], c[c.length - 1])) { chain = c.slice(0, -1).concat(chain); chains.splice(i, 1); grew = true; break; }
        if (same(chain[0], c[0])) { chain = c.slice(1).reverse().concat(chain); chains.splice(i, 1); grew = true; break; }
      }
    }
    if (chain.length >= 4 && same(chain[0], chain[chain.length - 1])) {
      const ring = dedupeRing(chain.slice(0, -1), 0.15);
      if (ring.length >= 3) rings.push(ring);
    }
  }
  return rings;
}

function makeBuilding(id, ring, holes, tags) {
  const area = ringArea(ring);
  const height = computeBuildingHeight(tags, area);
  return {
    id, ring, holes: holes || [], tags: tags || {}, area,
    height, roofShape: decideRoof(tags, height, area, id),
    name: (tags && tags.name) || '',
  };
}

// ---------------------------------------------------------------------------
// OpenStreetMap (Overpass) -> características locales en metros
// ---------------------------------------------------------------------------
export function parseOsmFeatures(json, lat0, lon0, radius) {
  const proj = makeProjection(lat0, lon0);
  const features = {
    buildings: [], roads: [], parcels: [], plazas: [], barriers: [], props: [],
    hill: { ...DEFAULT_HILL },
    relations: 0,
  };
  const toXZ = (g) => {
    const out = [];
    for (const p of g || []) {
      if (typeof p.lat !== 'number' || typeof p.lon !== 'number') continue;
      const [x, z] = proj.toXZ(p.lat, p.lon);
      out.push([x, z]);
    }
    return out;
  };
  const nearOrigin = (ring) => { const [cx, cz] = ringCentroid(ring); return Math.hypot(cx, cz) <= radius + 12; };
  const elements = (json && json.elements) || [];
  for (const e of elements) {
    const t = e.tags || {};
    if (e.type === 'way' && Array.isArray(e.geometry)) {
      const pts = toXZ(e.geometry);
      if (pts.length < 2) continue;

      // --- Edificios ---
      if (t.building && t.building !== 'no') {
        const ring = dedupeRing(pts, 0.2);
        if (ring.length >= 3 && ringArea(ring) >= 4 && nearOrigin(ring)) {
          features.buildings.push(makeBuilding(`w${e.id}`, ring, [], t));
        }
        continue;
      }

      // --- Calles, caminos, plazas peatonales ---
      if (t.highway) {
        const st = ROAD_STYLE[t.highway];
        if (!st || t.tunnel === 'yes' || t.indoor === 'yes') continue;
        const isArea = (t.area === 'yes' || t.highway === 'pedestrian' && t.area === 'yes') && pts.length >= 4;
        if (isArea) {
          const ring = dedupeRing(pts, 0.15);
          if (ring.length >= 3) {
            const clipped = clipPolygonToCircle(ring, radius + 6, 40);
            if (clipped.length >= 3 && ringArea(clipped) >= 10) {
              features.plazas.push({ id: `w${e.id}`, ring: clipped, name: t.name || '', kind: t.highway });
            }
          }
          continue;
        }
        const rawW = parseFloat(String(t.width || '').replace(',', '.'));
        const w = Number.isFinite(rawW) && rawW > 1.5 && rawW < 16 ? rawW : st.w;
        for (const part of clipPolylineToCircle(pts, radius + 14)) {
          features.roads.push({
            id: `w${e.id}`, kind: t.highway, name: t.name || '', width: w,
            sidewalk: st.sidewalk || 0, center: !!st.center, paved: !!st.paved, dirt: !!st.dirt, steps: !!st.steps,
            pts: part,
          });
        }
        continue;
      }

      // --- Muros, vallas y setos ---
      if (t.barrier && BARRIER_STYLE[t.barrier]) {
        for (const part of clipPolylineToCircle(pts, radius + 10)) {
          features.barriers.push({ id: `w${e.id}`, type: t.barrier, pts: part });
        }
        continue;
      }

      // --- Parcelas, zonas verdes, agua, aparcamientos... ---
      const kind = classifyArea(t);
      if (kind) {
        const ring = dedupeRing(pts, 0.2);
        if (ring.length < 3) continue;
        const closed = Math.hypot(ring[0][0] - ring[ring.length - 1][0], ring[0][1] - ring[ring.length - 1][1]) < 1.5 || t.area === 'yes';
        if (!closed && kind !== 'residential' && kind !== 'farm' && kind !== 'wood' && kind !== 'scrub' && kind !== 'park') continue;
        const clipped = clipPolygonToCircle(ring, radius + 8, 36);
        if (clipped.length >= 3 && ringArea(clipped) >= (kind === 'pool' ? 1.5 : 12)) {
          features.parcels.push({ id: `w${e.id}`, kind, name: t.name || '', ring: clipped, tags: t });
        }
      }
      continue;
    }

    // --- Relaciones multipolígono de edificios (con patios interiores) ---
    if (e.type === 'relation' && t.building && t.building !== 'no' && Array.isArray(e.members)) {
      const outers = []; const inners = [];
      for (const m of e.members) {
        if (!m.geometry || m.type !== 'way' || m.role === 'subarea') continue;
        const pts = toXZ(m.geometry);
        if (pts.length < 2) continue;
        (m.role === 'inner' ? inners : outers).push(pts);
      }
      const outerRings = assembleRings(outers);
      const innerRings = assembleRings(inners);
      let added = 0;
      outerRings.forEach((ring, idx) => {
        if (ring.length < 3 || ringArea(ring) < 4 || !nearOrigin(ring)) return;
        const holes = innerRings.filter((h) => h.length >= 3 && ringArea(h) >= 2 && pointInRing(h[0][0], h[0][1], ring));
        features.buildings.push(makeBuilding(`r${e.id}_${idx}`, ring, holes, t));
        added++;
      });
      if (added) features.relations++;
    }
  }
  return features;
}

// ---------------------------------------------------------------------------
// Respaldo sin conexión: manzana urbana de ejemplo con el mismo estilo mediterráneo
// ---------------------------------------------------------------------------
function rectRing(x0, z0, x1, z1) {
  return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
}

export function generateFallbackFeatures() {
  const rand = mulberry32(20261219);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const buildings = []; const roads = []; const parcels = []; const plazas = []; const barriers = []; const props = [];
  let bid = 0;

  function addBuilding(ring, tags, height, roof) {
    const id = `fb${bid++}`;
    const tg = { ...tags };
    if (height) tg.height = String(height);
    if (roof) tg['roof:shape'] = roof;
    const area = ringArea(ring);
    const h = height || computeBuildingHeight(tg, area);
    buildings.push({ id, ring, holes: [], tags: tg, area, height: h, roofShape: roof || decideRoof(tg, h, area, id), name: tg.name || '' });
  }

  // --- Calles ---
  roads.push({ id: 'fb_r1', kind: 'tertiary', name: 'Carrer Major', width: 6.0, sidewalk: 1.5, center: true, pts: [[-150, -40], [150, -40]] });
  roads.push({ id: 'fb_r2', kind: 'residential', name: 'Carrer de sa Plaça', width: 5.0, sidewalk: 1.35, center: true, pts: [[-150, 40], [150, 40]] });
  roads.push({ id: 'fb_r3', kind: 'residential', name: 'Carrer del Puig', width: 5.0, sidewalk: 1.35, center: true, pts: [[-45, -150], [-45, 150]] });
  roads.push({ id: 'fb_r4', kind: 'residential', name: 'Carrer de la Mar', width: 4.8, sidewalk: 1.35, center: true, pts: [[45, -150], [45, 150]] });
  roads.push({ id: 'fb_r5', kind: 'service', name: 'Travessia des Sol', width: 3.0, sidewalk: 0, pts: [[-150, 0], [-45, 0]] });
  roads.push({ id: 'fb_r6', kind: 'service', name: 'Passatge des Forn', width: 3.0, sidewalk: 0, pts: [[45, 0], [150, 0]] });
  roads.push({ id: 'fb_r7', kind: 'footway', name: 'Camí des Puig', width: 1.8, sidewalk: 0, paved: true, pts: [[-7, -24], [-24, -27], [-41, -30]] });
  roads.push({ id: 'fb_r8', kind: 'footway', name: '', width: 1.8, sidewalk: 0, paved: true, pts: [[18, 0], [21, 0]] });

  // --- Bloque central: iglesia, plaza con fuente y comercios ---
  plazas.push({ id: 'fb_plaza', ring: [[-7, -32], [18, -32], [18, 32], [-7, 32]], name: "Plaça de l'Església", kind: 'pedestrian' });
  addBuilding(rectRing(-36, -31, -14, -9), { building: 'church', name: "Església de Puig d'en Fita", religion: 'christian' }, 8.4, 'pitched');
  addBuilding(rectRing(-14, -19, -9, -14), { building: 'church', name: 'Campanar' }, 13.2, 'flat');
  addBuilding(rectRing(21, -30, 38, -20), { building: 'commercial', name: 'Forn de la Plaça', shop: 'bakery' }, 5.4, 'flat');
  addBuilding(rectRing(21, -16, 38, -6), { building: 'commercial', name: 'Cafè des Puig', amenity: 'cafe' }, 6.2, 'flat');
  addBuilding(rectRing(21, -2, 38, 9), { building: 'retail', name: 'Botiga de sa Plaça', shop: 'clothes' }, 4.8, 'flat');
  addBuilding(rectRing(21, 13, 38, 25), { building: 'house', name: 'Can Pep des Port' }, 5.4, 'pitched');
  props.push({ type: 'fountain', x: 5.5, z: 10, r: 1.9 });

  // --- Bloques de viviendas alrededor ---
  const SETBACK = 2.8;
  const DEPTH = 8.5;
  const blocks = [
    [-118, -50.4, -118, -46.1], [-39.6, 39.6, -118, -46.1], [50.4, 118, -118, -46.1],
    [-118, -50.4, -33.9, -4.0], [50.4, 118, -33.9, -4.0],
    [-118, -50.4, 4.0, 34.6], [50.4, 118, 4.0, 34.6],
    [-118, -50.4, 45.4, 118], [-39.6, 39.6, 45.4, 118], [50.4, 118, 45.4, 118],
  ];
  const houseNames = ['Ca na Maria', 'Can Pep', 'Villa Sol', 'Sa Caseta', 'Can Toni', 'Es Repòs', 'Can Vicent', 'Sa Torre', 'Can Jaume', 'Ses Oliveres'];

  function fillBlock(bx0, bx1, bz0, bz1) {
    const ix0 = bx0 + SETBACK + DEPTH; const ix1 = bx1 - SETBACK - DEPTH;
    const iz0 = bz0 + SETBACK + DEPTH; const iz1 = bz1 - SETBACK - DEPTH;
    if (ix1 - ix0 > 5 && iz1 - iz0 > 5) {
      parcels.push({ id: `fb_g${parcels.length}`, kind: 'garden', name: '', ring: rectRing(ix0, iz0, ix1, iz1), tags: {} });
    }
    const rowDepth = SETBACK + DEPTH;
    fillRow('x', bx0, bx1, bz0, 1, { bx0, bx1, bz0, bz1, ix0, ix1, iz0, iz1 });
    fillRow('x', bx0, bx1, bz1, -1, { bx0, bx1, bz0, bz1, ix0, ix1, iz0, iz1 });
    if (bz1 - rowDepth - (bz0 + rowDepth) > 5) {
      fillRow('z', bz0 + rowDepth, bz1 - rowDepth, bx0, 1, { bx0, bx1, bz0, bz1, ix0, ix1, iz0, iz1 });
      fillRow('z', bz0 + rowDepth, bz1 - rowDepth, bx1, -1, { bx0, bx1, bz0, bz1, ix0, ix1, iz0, iz1 });
    }
  }

  function fillRow(axis, a0, a1, edge, inward, B) {
    let p = a0 + 0.8;
    while (p < a1 - 5.2) {
      const roll = rand();
      const isGarage = roll < 0.14;
      const isApart = !isGarage && roll > 0.80;
      let w = isGarage ? 5.0 + rand() * 1.4 : 8.2 + rand() * 4.2;
      if (p + w > a1 - 0.8) w = a1 - p - 0.8;
      if (w < 4.6) break;
      const gap = 0.6 + rand() * 1.3;
      const depth = isGarage ? 5.2 : DEPTH - 0.6 + rand() * 1.4;
      let x0; let x1; let z0; let z1;
      if (axis === 'x') {
        x0 = p; x1 = p + w;
        z0 = inward > 0 ? edge + SETBACK : edge - SETBACK - depth;
        z1 = z0 + depth;
      } else {
        z0 = p; z1 = p + w;
        x0 = inward > 0 ? edge + SETBACK : edge - SETBACK - depth;
        x1 = x0 + depth;
      }
      const h = isGarage ? 2.8 : isApart ? 8.6 + rand() * 2.6 : 4.2 + rand() * 3.0;
      const roofRoll = rand();
      const roof = isGarage ? 'flat' : isApart ? (roofRoll < 0.75 ? 'flat' : 'hipped') : (roofRoll < 0.58 ? 'pitched' : 'flat');
      const tags = { building: isGarage ? 'garage' : isApart ? 'apartments' : 'house' };
      if (!isGarage && rand() < 0.2) tags.name = pick(houseNames);
      addBuilding(rectRing(x0, z0, x1, z1), tags, h, roof);

      // Muro o seto del jardín delantero (con hueco para la puerta)
      if (!isGarage && rand() < 0.62) {
        const gapW = 1.6 + rand() * 0.8;
        const mid = (p + p + w) / 2;
        const type = rand() < 0.5 ? 'wall' : 'hedge';
        const line = inward > 0 ? edge + 1.15 : edge - 1.15;
        const pushSeg = (s0, s1) => {
          if (s1 - s0 < 0.8) return;
          if (axis === 'x') barriers.push({ id: `fb_b${barriers.length}`, type, pts: [[s0, line], [s1, line]] });
          else barriers.push({ id: `fb_b${barriers.length}`, type, pts: [[line, s0], [line, s1]] });
        };
        pushSeg(p + 0.25, mid - gapW / 2);
        pushSeg(mid + gapW / 2, p + w - 0.25);
      }

      // Piscina en el jardín trasero (solo filas norte/sur)
      if (axis === 'x' && !isGarage && rand() < 0.32) {
        const pw = 3.8; const pd = 2.3;
        const px0 = (x0 + x1) / 2 - pw / 2; const px1 = px0 + pw;
        const pz0 = inward > 0 ? z1 + 2.2 : z0 - 2.2 - pd; const pz1 = pz0 + pd;
        if (px0 >= B.bx0 + 1.5 && px1 <= B.bx1 - 1.5 && pz0 >= B.bz0 + 1.5 && pz1 <= B.bz1 - 1.5) {
          parcels.push({ id: `fb_p${parcels.length}`, kind: 'pool', name: '', ring: rectRing(px0, pz0, px1, pz1), tags: {} });
        }
      }
      p += w + gap;
    }
  }

  blocks.forEach(([x0, x1, z0, z1]) => fillBlock(x0, x1, z0, z1));

  // Pequeño jardín junto a la plaza (zona verde con pinos y cipreses)
  parcels.push({ id: 'fb_garden_plaza', kind: 'park', name: 'Jardins de sa Plaça', ring: rectRing(-6, 25, 18.5, 33.4), tags: {} });

  return {
    buildings, roads, parcels, plazas, barriers, props,
    hill: { x: 6, z: -22, h: 5.2, s: 46 },
    relations: 0,
  };
}

// ---------------------------------------------------------------------------
// Utilidades de malla
// ---------------------------------------------------------------------------
function mergeNonIndexed(geos) {
  const list = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let total = 0;
  for (const g of list) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  let off = 0;
  for (const g of list) {
    pos.set(g.attributes.position.array, off * 3);
    if (g.attributes.normal) nor.set(g.attributes.normal.array, off * 3);
    off += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.computeBoundingSphere();
  return out;
}

// Triangula un polígono (con huecos) y lo drapea sobre el relieve: subdivide los
// triángulos grandes para que siga la colina sin atravesarla.
function buildDrapedGeometry(rings, relief, lift, maxEdge = 12) {
  let contour = rings[0].map(([x, z]) => new THREE.Vector2(x, z));
  if (!THREE.ShapeUtils.isClockWise(contour)) contour = contour.reverse();
  const holes = rings.slice(1).map((r) => {
    let h = r.map(([x, z]) => new THREE.Vector2(x, z));
    if (THREE.ShapeUtils.isClockWise(h)) h = h.reverse();
    return h;
  });
  let faces;
  try { faces = THREE.ShapeUtils.triangulateShape(contour, holes); } catch (_) { return null; }
  const pts = contour.concat(...holes);
  const stack = [];
  for (const f of faces) {
    const a = pts[f[0]]; const b = pts[f[1]]; const c = pts[f[2]];
    if (a && b && c) stack.push({ a, b, c, depth: 0 });
  }
  const tris = [];
  const mid = (p, q) => new THREE.Vector2((p.x + q.x) / 2, (p.y + q.y) / 2);
  const MAX_DEPTH = 5;
  while (stack.length) {
    const t = stack.pop();
    const ab = Math.hypot(t.a.x - t.b.x, t.a.y - t.b.y);
    const bc = Math.hypot(t.b.x - t.c.x, t.b.y - t.c.y);
    const ca = Math.hypot(t.c.x - t.a.x, t.c.y - t.a.y);
    if (Math.max(ab, bc, ca) > maxEdge && t.depth < MAX_DEPTH) {
      const mab = mid(t.a, t.b); const mbc = mid(t.b, t.c); const mca = mid(t.c, t.a);
      const d = t.depth + 1;
      stack.push({ a: t.a, b: mab, c: mca, depth: d }, { a: mab, b: t.b, c: mbc, depth: d }, { a: mca, b: mbc, c: t.c, depth: d }, { a: mab, b: mbc, c: mca, depth: d });
    } else tris.push(t);
  }
  if (!tris.length) return null;
  const pos = new Float32Array(tris.length * 9);
  tris.forEach((t, i) => {
    const o = i * 9;
    pos[o] = t.a.x; pos[o + 1] = relief.heightAt(t.a.x, t.a.y) + lift; pos[o + 2] = t.a.y;
    pos[o + 3] = t.b.x; pos[o + 4] = relief.heightAt(t.b.x, t.b.y) + lift; pos[o + 5] = t.b.y;
    pos[o + 6] = t.c.x; pos[o + 7] = relief.heightAt(t.c.x, t.c.y) + lift; pos[o + 8] = t.c.y;
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

function densify(pts, maxLen = 7) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]; const b = pts[i + 1];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 1e-4) continue;
    const n = Math.max(1, Math.ceil(len / maxLen));
    if (!out.length) out.push([a[0], a[1]]);
    for (let k = 1; k <= n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
  }
  if (!out.length && pts.length) out.push([pts[0][0], pts[0][1]]);
  return out;
}

// Cinta (calle, acera, camino) que sigue el relieve con uniones en inglete.
function ribbonGeometry(rawPts, width, relief, lift, maxLen = 5) {
  const pts = densify(rawPts, maxLen);
  const n = pts.length;
  if (n < 2) return null;
  const half = width / 2;
  const pos = new Float32Array(n * 6);
  const uv = new Float32Array(n * 4);
  const idx = [];
  const dirs = [];
  for (let i = 0; i < n - 1; i++) {
    const dx = pts[i + 1][0] - pts[i][0]; const dz = pts[i + 1][1] - pts[i][1];
    const l = Math.hypot(dx, dz) || 1;
    dirs.push([dx / l, dz / l]);
  }
  let dist = 0;
  for (let i = 0; i < n; i++) {
    const dPrev = dirs[Math.max(0, i - 1)]; const dNext = dirs[Math.min(n - 2, i)];
    let tx = dPrev[0] + dNext[0]; let tz = dPrev[1] + dNext[1];
    const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    const nx = tz; const nz = -tx;
    const cosHalf = Math.max(0.35, nx * dPrev[1] + nz * -dPrev[0]);
    const m = Math.min(2.4, 1 / cosHalf);
    if (i > 0) dist += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    for (const s of [-1, 1]) {
      const x = pts[i][0] + nx * half * m * s; const z = pts[i][1] + nz * half * m * s;
      const vi = i * 2 + (s < 0 ? 0 : 1);
      pos[vi * 3] = x; pos[vi * 3 + 1] = relief.heightAt(x, z) + lift; pos[vi * 3 + 2] = z;
      uv[vi * 2] = dist / 4; uv[vi * 2 + 1] = s < 0 ? 0 : 1;
    }
    if (i < n - 1) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function instancedFromList(geo, material, list, castShadow = false, receiveShadow = false) {
  if (!list.length) return null;
  const mesh = new THREE.InstancedMesh(geo, material, list.length);
  const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const e = new THREE.Euler();
  const p = new THREE.Vector3(); const s = new THREE.Vector3();
  list.forEach((it, i) => {
    e.set(it.rx || 0, it.ry || 0, it.rz || 0);
    q.setFromEuler(e);
    p.set(it.x, it.y, it.z);
    s.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1);
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  return mesh;
}

// ---------------------------------------------------------------------------
// Construcción de la escena 3D de la ciudad
// ---------------------------------------------------------------------------
export function createCityWorld(scene, features, opts = {}) {
  const center = {
    lat: Number.isFinite(opts.lat) ? opts.lat : DEFAULT_CENTER.lat,
    lon: Number.isFinite(opts.lon) ? opts.lon : DEFAULT_CENTER.lon,
  };
  const radius = clamp(Number.isFinite(opts.radius) ? opts.radius : DEFAULT_RADIUS, MIN_RADIUS, MAX_RADIUS);
  const source = opts.source === 'fallback' ? 'fallback' : 'osm';
  const relief = createRelief(features.hill || DEFAULT_HILL,features.elevation);
  const proj = makeProjection(center.lat, center.lon);
  const playRadius = source === 'fallback' ? Math.min(radius, 150) : radius - 1.2;
  const group = new THREE.Group();
  group.name = 'cityWorld';
  const stats = {
    source, buildings: 0, relations: features.relations || 0, roads: 0, footways: 0,
    plazas: (features.plazas || []).length, parcels: 0, barriers: 0, trees: 0,
    windows: 0, doors: 0, balconies: 0, lamps: 0, plates: 0,
  };
  const matCache = new Map();
  function stdMat(color, extra = {}) {
    const key = `${color}|${JSON.stringify(extra)}`;
    let m = matCache.get(key);
    if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...extra }); matCache.set(key, m); }
    return m;
  }

  // ---- Collisiones: rejilla espacial con polígonos, segmentos y círculos ----
  const colGrid = makeGrid(16);
  const polyCols = []; const segCols = []; const circCols = [];
  function addPolyCollider(ring, tag = '') {
    const clean = dedupeRing(ring, 0.15);
    if (clean.length < 3) return;
    const bb = ringBBox(clean);
    const c = { type: 'poly', ring: clean, bbox: bb, tag };
    polyCols.push(c);
    colGrid.insertBBox(bb.minX, bb.minZ, bb.maxX, bb.maxZ, c);
  }
  function addSegCollider(pts, half) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i]; const b = pts[i + 1];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.05) continue;
      const c = { type: 'seg', ax: a[0], az: a[1], bx: b[0], bz: b[1], half };
      segCols.push(c);
      colGrid.insertBBox(Math.min(a[0], b[0]) - half, Math.min(a[1], b[1]) - half, Math.max(a[0], b[0]) + half, Math.max(a[1], b[1]) + half, c);
    }
  }
  function addCircleCollider(x, z, r) {
    const c = { type: 'circle', x, z, r };
    circCols.push(c);
    colGrid.insertBBox(x - r, z - r, x + r, z + r, c);
  }

  // ---- Índice de calles para saber por qué calle camina el personaje ----
  const roadGrid = makeGrid(24);
  function registerRoadSegments(pts, meta) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i]; const b = pts[i + 1];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.1) continue;
      const seg = { ax: a[0], az: a[1], bx: b[0], bz: b[1], name: meta.name || '', kind: meta.kind || '', width: meta.width || 3, sidewalk: meta.sidewalk || 0 };
      roadGrid.insertBBox(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), seg);
    }
  }

  // ---- Cielo, luces y ambiente mediterráneo ----
  scene.background = new THREE.Color(0xa8dcf0);
  scene.fog = new THREE.Fog(0xcfe9f0, Math.max(170, radius * 1.05), radius * 2.3 + 170);
  const hemi = new THREE.HemisphereLight(0xdff3ff, 0xe6d2ae, 1.2);
  group.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -42; sc.right = 42; sc.top = 42; sc.bottom = -42; sc.near = 5; sc.far = 190;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.045;
  group.add(sun);
  group.add(sun.target);
  const sunDir = new THREE.Vector3(0.45, 0.78, 0.42).normalize();

  // ---- Terreno: malla facetada low-poly con colores de tierra y monte ----
  {
    const half = radius + 95;
    const size = half * 2;
    const segs = clamp(Math.round(size / 5.6), 64, 148);
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const noise = makeValueNoise(1337);
    const cSoil = new THREE.Color(0xd9c9a3); const cGrass = new THREE.Color(0xb4c48d);
    const cDry = new THREE.Color(0xcbc996); const cRock = new THREE.Color(0xd2c8b0);
    const c = new THREE.Color();
    const hillH = Math.max(0.001, relief.hill.h);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i); const z = pos.getZ(i);
      const h = relief.heightAt(x, z);
      pos.setY(i, h - 0.02);
      const n1 = noise(x * 0.016 + 11.3, z * 0.016 + 4.7);
      const n2 = noise(x * 0.06 + 2.1, z * 0.06 + 9.4);
      c.copy(cSoil).lerp(cGrass, smoothstep((n1 - 0.38) / 0.3));
      c.lerp(cDry, smoothstep((n2 - 0.5) / 0.4) * 0.45);
      const top = clamp((h / hillH - 0.52) / 0.4, 0, 1);
      c.lerp(cRock, smoothstep(top) * 0.72);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const terrain = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.97, metalness: 0, flatShading: true }));
    terrain.receiveShadow = true;
    terrain.name = 'terrain';
    group.add(terrain);
  }

  // ---- Parcelas, zonas verdes, agua y piscinas ----
  const parcelGeos = new Map();
  const greenZones = []; const hardZones = []; const plazaZones = [];
  for (const p of features.parcels || []) {
    const st = AREA_STYLES[p.kind];
    if (!st) continue;
    const geo = buildDrapedGeometry([p.ring], relief, st.lift, 11);
    if (!geo) continue;
    if (!parcelGeos.has(p.kind)) parcelGeos.set(p.kind, []);
    parcelGeos.get(p.kind).push(geo);
    const bb = ringBBox(p.ring);
    if (st.green) greenZones.push({ ring: p.ring, bbox: bb, kind: p.kind });
    if (st.hard) hardZones.push({ ring: p.ring, bbox: bb, kind: p.kind });
    if (st.collide) addPolyCollider(p.ring, p.kind);
    stats.parcels++;
  }
  for (const [kind, geos] of parcelGeos) {
    const st = AREA_STYLES[kind];
    const wet = kind === 'pool' || kind === 'water';
    const mesh = new THREE.Mesh(mergeNonIndexed(geos), new THREE.MeshStandardMaterial({
      color: st.color, roughness: wet ? 0.25 : 0.94, metalness: 0, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    }));
    mesh.receiveShadow = true;
    mesh.name = `parcel_${kind}`;
    group.add(mesh);
  }

  // Plazas peatonales (area=yes) y plazas del respaldo
  if ((features.plazas || []).length) {
    const plazaGeos = [];
    for (const pz of features.plazas) {
      const geo = buildDrapedGeometry([pz.ring], relief, AREA_STYLES.plaza.lift, 9);
      if (geo) plazaGeos.push(geo);
      plazaZones.push({ ring: pz.ring, bbox: ringBBox(pz.ring), name: pz.name || '' });
    }
    if (plazaGeos.length) {
      const mesh = new THREE.Mesh(mergeNonIndexed(plazaGeos), new THREE.MeshStandardMaterial({
        color: AREA_STYLES.plaza.color, roughness: 0.93, metalness: 0, side: THREE.DoubleSide,
        polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -3,
      }));
      mesh.receiveShadow = true;
      mesh.name = 'plazas';
      group.add(mesh);
    }
  }

  // ---- Calles, aceras y caminos ----
  const rGeo = { sidewalk: [], curb: [], asphalt: [], paved: [], dirt: [], steps: [] };
  const dashList = []; // desactivado temporalmente hasta validar con Street View
  function collectDashes(pts) {
    let startDist = 0; let nextDash = 6;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i]; const b = pts[i + 1];
      const dx = b[0] - a[0]; const dz = b[1] - a[1]; const len = Math.hypot(dx, dz);
      if (len < 1e-4) continue;
      const ux = dx / len; const uz = dz / len;
      while (nextDash <= startDist + len) {
        const d = nextDash - startDist;
        const x = a[0] + ux * d; const z = a[1] + uz * d;
        if (Math.hypot(x, z) < playRadius - 2) dashList.push({ x, z, ry: Math.atan2(ux, uz) });
        nextDash += 6.5;
      }
      startDist += len;
    }
  }
  for (const r of features.roads || []) {
    stats.roads++;
    if (['footway', 'path', 'steps', 'pedestrian', 'cycleway', 'bridleway'].includes(r.kind)) stats.footways++;
    registerRoadSegments(r.pts, r);
    const vehicle = !(r.kind === 'pedestrian' || r.kind === 'footway' || r.kind === 'path' || r.kind === 'steps' || r.kind === 'cycleway' || r.kind === 'bridleway');
    if (r.sidewalk > 0) {
      const g = ribbonGeometry(r.pts, r.width + r.sidewalk * 2 + 0.14, relief, 0.032, 5);
      if (g) rGeo.sidewalk.push(g);
    }
    if (vehicle && r.sidewalk > 0) {
      const g = ribbonGeometry(r.pts, r.width + 0.26, relief, 0.05, 5);
      if (g) rGeo.curb.push(g);
    }
    const lift = vehicle ? 0.062 : 0.05;
    const g = ribbonGeometry(r.pts, r.width, relief, lift, 5);
    if (g) {
            if (r.dirt) rGeo.dirt.push(g);
      else if (r.steps) rGeo.steps.push(g);
      else if (r.paved || !vehicle) rGeo.paved.push(g);
      else rGeo.asphalt.push(g);
    }
    if (r.center && r.width >= 4.6) { /* collectDashes(r.pts); desactivado vs Street View 250 — congelado */ }
  }
  const ribbonMats = {
    sidewalk: stdMat(0xe9dfce, { roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    curb: stdMat(0xb9ad9a, { roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -3 }),
    asphalt: stdMat(0x60656d, { roughness: 0.96, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
    paved: stdMat(0xe2d3bb, { roughness: 0.94, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
    dirt: stdMat(0xd2bd97, { roughness: 0.98, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
    steps: stdMat(0xc9b696, { roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }),
  };
  for (const key of Object.keys(rGeo)) {
    if (!rGeo[key].length) continue;
    const mesh = new THREE.Mesh(mergeNonIndexed(rGeo[key]), ribbonMats[key]);
    mesh.receiveShadow = true;
    mesh.name = `roads_${key}`;
    group.add(mesh);
  }
  if (dashList.length) {
    const dashGeo = new THREE.PlaneGeometry(1, 1);
    dashGeo.rotateX(-Math.PI / 2);
    const dashMat = new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
    const dashes = instancedFromList(dashGeo, dashMat, dashList.map((d) => ({ x: d.x, y: relief.heightAt(d.x, d.z) + 0.075, z: d.z, ry: d.ry, sx: 0.13, sy: 1, sz: 2.1 })));
    if (dashes) { dashes.name = 'road_dashes'; group.add(dashes); }
  }
  // Temporarily skip road dashes until validated against Street View

  // ---- Texturas procedurales (persianas, puertas, teja, terraza) ----
  const anisotropy = opts.anisotropy || 4;
  function canvasTex(w, h, draw, repeat = false) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    draw(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = anisotropy;
    if (repeat) { tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; }
    return tex;
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function makeWindowTexture(shutter, shutterDark) {
    return canvasTex(128, 192, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#d8cebb'; rr(ctx, 4, 3, w - 8, h - 10, 9); ctx.fill();
      ctx.fillStyle = '#f7f1e3'; rr(ctx, 7, 6, w - 14, h - 17, 7); ctx.fill();
      const ox = 21; const oy = 24; const ow = w - 42; const oh = h - 62;
      const g = ctx.createLinearGradient(ox, oy, ox + ow, oy + oh);
      g.addColorStop(0, '#c3e2ef'); g.addColorStop(0.45, '#86b0c7'); g.addColorStop(1, '#496b84');
      ctx.fillStyle = g; ctx.fillRect(ox, oy, ow, oh);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath(); ctx.moveTo(ox + 8, oy); ctx.lineTo(ox + 30, oy); ctx.lineTo(ox + 12, oy + oh); ctx.lineTo(ox, oy + oh); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f7f1e3';
      ctx.fillRect(ox + ow / 2 - 3, oy, 6, oh);
      ctx.fillRect(ox, oy + oh * 0.42, ow, 6);
      for (let side = 0; side < 2; side++) {
        const sx = side === 0 ? 8 : w - 20;
        ctx.fillStyle = shutter; rr(ctx, sx, 19, 12, h - 50, 3); ctx.fill();
        ctx.strokeStyle = shutterDark; ctx.lineWidth = 1.6;
        for (let y = 26; y < h - 36; y += 7) { ctx.beginPath(); ctx.moveTo(sx + 2, y); ctx.lineTo(sx + 10, y); ctx.stroke(); }
      }
      ctx.fillStyle = '#e3d8c5'; rr(ctx, 2, 6, w - 4, 10, 4); ctx.fill();
      ctx.fillStyle = '#efe6d5'; rr(ctx, 0, h - 22, w, 15, 5); ctx.fill();
      ctx.fillStyle = 'rgba(80,60,40,0.28)'; rr(ctx, 4, h - 10, w - 8, 5, 2); ctx.fill();
    });
  }
  function makeDoorTexture(wood, woodDark) {
    return canvasTex(128, 256, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#d8cebb'; rr(ctx, 2, 4, w - 4, h - 6, 8); ctx.fill();
      ctx.fillStyle = '#efe6d5'; rr(ctx, 6, 8, w - 12, h - 14, 6); ctx.fill();
      const ox = 15; const oy = 16; const ow = w - 30; const oh = h - 32;
      ctx.fillStyle = wood; ctx.fillRect(ox, oy, ow, oh);
      ctx.strokeStyle = woodDark; ctx.lineWidth = 2;
      for (let x = ox + 12; x < ox + ow; x += 14) { ctx.beginPath(); ctx.moveTo(x, oy + 34); ctx.lineTo(x, oy + oh); ctx.stroke(); }
      ctx.fillStyle = '#5c7f96'; ctx.fillRect(ox + 10, oy + 6, ow - 20, 24);
      ctx.strokeStyle = '#efe6d5'; ctx.lineWidth = 3;
      for (let x = ox + 10; x <= ox + ow - 10; x += 12) { ctx.beginPath(); ctx.moveTo(x, oy + 6); ctx.lineTo(x, oy + 30); ctx.stroke(); }
      ctx.strokeRect(ox + 10, oy + 6, ow - 20, 24);
      ctx.strokeStyle = woodDark; ctx.lineWidth = 3;
      ctx.strokeRect(ox + 10, oy + 44, ow - 20, 72);
      ctx.strokeRect(ox + 10, oy + 128, ow - 20, 92);
      ctx.fillStyle = '#f5c542'; ctx.beginPath(); ctx.arc(ox + ow - 12, oy + 118, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#9a9a9a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox + ow - 12, oy + 118, 5.5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#e0d5c2'; rr(ctx, 2, h - 16, w - 4, 12, 4); ctx.fill();
    });
  }
  const roofTileTex = canvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ce7c58'; ctx.fillRect(0, 0, w, h);
    for (let row = -1; row < 9; row++) {
      const y = row * 16;
      for (let col = -1; col < 9; col++) {
        const x = col * 16 + (row % 2 ? 8 : 0);
        ctx.fillStyle = (col + row) % 2 === 0 ? '#d98c68' : '#c4744f';
        ctx.fillRect(x + 1, y + 1, 14, 14);
        ctx.strokeStyle = 'rgba(110,55,30,0.35)'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(x + 8, y + 14, 7, Math.PI, 0); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(90,42,22,0.22)'; ctx.fillRect(0, y + 15, w, 2);
    }
  }, true);
  const winTexA = makeWindowTexture('#647c5b', '#3e5238');
  const winTexB = makeWindowTexture('#8b6a4a', '#5f452d');
  const doorTex = makeDoorTexture('#8a5a3b', '#5f3b24');
  const terraceTex = canvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(150,120,85,0.22)';
    for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w, 2);
    for (let x = 0; x < w; x += 32) ctx.fillRect(x, 0, 2, h);
  }, true);
  terraceTex.repeat.set(0.26, 0.26);
  roofTileTex.repeat.set(0.62, 0.62);
  // Acera de ladrillo salmon como en Carrer de les Margalides (Street View)
  {
    const pavTex = canvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#c58a75'; ctx.fillRect(0, 0, w, h);
      const cols = 16; const rows = 40; const tw = w / cols; const th = h / rows;
      const tones = ['#d29b86', '#c98e79', '#d7a48f', '#c48671', '#cf9682', '#daa892', '#cd9480'];
      for (let r2 = 0; r2 < rows; r2++) for (let c2 = -1; c2 <= cols; c2++) {
        const x = c2 * tw - (r2 % 2 ? tw / 2 : 0); const y = r2 * th;
        ctx.fillStyle = tones[(r2 * 7 + c2 * 11 + 50) % 7];
        ctx.fillRect(x + 1.2, y + 1.2, tw - 2.4, th - 2.4);
      }
    }, true);
    ribbonMats.sidewalk.map = pavTex;
    ribbonMats.sidewalk.color.set(0xffffff);
    ribbonMats.sidewalk.needsUpdate = true;
    ribbonMats.curb.color.set(0xcbbfab);
  }

  // ---- Paleta mediterránea: fachadas blancas, crema y arena; teja suave ----
  const WALLS = [0xfbf8f1, 0xf8f0e0, 0xf4e8d2, 0xf0e1c6, 0xfdfcf8, 0xf2e6d0, 0xf7efe2, 0xefe3cf, 0xf9f3e8, 0xf6ead6];
  const ROOFS = [0xd68862, 0xcf7e5a, 0xdd9570, 0xc97856, 0xd9906b];
  const TERRACES = [0xead9be, 0xf0e3cd, 0xe6d2b4, 0xdfb392, 0xe8d6ba];
  const roofMat = new THREE.MeshStandardMaterial({ map: roofTileTex, color: 0xffffff, roughness: 0.86, metalness: 0, side: THREE.DoubleSide });
  const terraceMatCache = new Map();
  function terraceMat(color) {
    let m = terraceMatCache.get(color);
    if (!m) { m = new THREE.MeshStandardMaterial({ map: terraceTex, color, roughness: 0.93, metalness: 0 }); terraceMatCache.set(color, m); }
    return m;
  }
  const acMat = stdMat(0xdedad2, { roughness: 0.6, metalness: 0.15 });
  const ironMat = stdMat(0x5f6672, { roughness: 0.65, metalness: 0.25 });

  const winListA = []; const winListB = []; const doorList = [];
  const balSlabList = []; const balRailList = []; const balRailWList = [];

  // Caja orientada (PCA) que envuelve la planta para tejados a cuatro aguas.
  function orientedBox(ring) {
    let cx = 0; let cz = 0;
    for (const p of ring) { cx += p[0]; cz += p[1]; }
    cx /= ring.length; cz /= ring.length;
    let sxx = 0; let szz = 0; let sxz = 0;
    for (const p of ring) { const dx = p[0] - cx; const dz = p[1] - cz; sxx += dx * dx; szz += dz * dz; sxz += dx * dz; }
    const theta = 0.5 * Math.atan2(2 * sxz, sxx - szz);
    let ax = Math.cos(theta); let az = Math.sin(theta);
    let bx = -az; let bz = ax;
    const project = () => {
      let minA = Infinity; let maxA = -Infinity; let minB = Infinity; let maxB = -Infinity;
      for (const p of ring) {
        const u = p[0] * ax + p[1] * az; const v = p[0] * bx + p[1] * bz;
        if (u < minA) minA = u; if (u > maxA) maxA = u; if (v < minB) minB = v; if (v > maxB) maxB = v;
      }
      return { minA, maxA, minB, maxB, L: maxA - minA, W: maxB - minB };
    };
    let pr = project();
    if (pr.L < pr.W) {
      const nax = bx; const naz = bz; const nbx = -ax; const nbz = -az;
      ax = nax; az = naz; bx = nbx; bz = nbz;
      pr = project();
    }
    const cU = (pr.minA + pr.maxA) / 2; const cV = (pr.minB + pr.maxB) / 2;
    return { ox: ax * cU + bx * cV, oz: az * cU + bz * cV, ax, az, bx, bz, L: pr.L, W: pr.W, fill: ringArea(ring) / Math.max(1e-6, pr.L * pr.W) };
  }

  // Tejado a cuatro aguas (o piramidal) con teja terracota y alero.
  function makeHipRoofGeometry(ring, topY) {
    const ob = orientedBox(ring);
    if (ob.fill < 0.75 || ob.L < 2.4 || ob.W < 2.4) return null;
    const over = 0.42;
    const hl = ob.L / 2 + over; const hw = ob.W / 2 + over;
    const rise = clamp(ob.W * 0.27, 0.9, 2.8);
    const ridge = Math.max(0, hl - hw * 0.92);
    const eaveY = topY - 0.06; const ridgeY = topY + rise;
    const P = (u, v, y) => [ob.ox + ob.ax * u + ob.bx * v, y, ob.oz + ob.az * u + ob.bz * v];
    const D = P(-hl, hw, eaveY); const C = P(hl, hw, eaveY); const Bp = P(hl, -hw, eaveY); const A = P(-hl, -hw, eaveY);
    const positions = []; const uvs = [];
    const pushTri = (p1, p2, p3, uv1, uv2, uv3) => { positions.push(...p1, ...p2, ...p3); uvs.push(...uv1, ...uv2, ...uv3); };
    const slopeLen = Math.hypot(hw, rise);
    const uL = (2 * hl) / 3.2; const vS = slopeLen / 3.2;
    if (ridge < 0.35) {
      const apex = P(0, 0, ridgeY);
      pushTri(D, C, apex, [0, 0], [uL, 0], [uL / 2, vS]);
      pushTri(C, Bp, apex, [0, 0], [uL, 0], [uL / 2, vS]);
      pushTri(Bp, A, apex, [0, 0], [uL, 0], [uL / 2, vS]);
      pushTri(A, D, apex, [0, 0], [uL, 0], [uL / 2, vS]);
    } else {
      const R1 = P(-ridge, 0, ridgeY); const R2 = P(ridge, 0, ridgeY);
      const uR = (hl - ridge) / 3.2;
      pushTri(D, C, R2, [0, 0], [uL, 0], [uL - uR, vS]);
      pushTri(D, R2, R1, [0, 0], [uL - uR, vS], [uR, vS]);
      pushTri(Bp, A, R1, [0, 0], [uL, 0], [uL - uR, vS]);
      pushTri(Bp, R1, R2, [0, 0], [uL - uR, vS], [uR, vS]);
      const uHip = (2 * hw) / 3.2;
      pushTri(C, Bp, R2, [0, 0], [uHip, 0], [uHip / 2, vS]);
      pushTri(A, D, R1, [0, 0], [uHip, 0], [uHip / 2, vS]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    return geo;
  }

  function insideWithMargin(x, z, ring, holes, margin) {
    if (!pointInRing(x, z, ring)) return false;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2;
      const qx = x + Math.cos(a) * margin; const qz = z + Math.sin(a) * margin;
      if (!pointInRing(qx, qz, ring)) return false;
      for (const h of holes || []) if (pointInRing(qx, qz, h)) return false;
    }
    for (const h of holes || []) if (pointInRing(x, z, h)) return false;
    return true;
  }

  // ---- Edificios ----
  // La calle real manda: si un edificio de OSM invade calzada o acera de sa Margalides,
  // se encoge empujando sus vértices hasta el borde exterior de la acera.
  const streetKeep = [];
  for (const r of features.roads || []) {
    if (!/margalides/i.test(r.name || '')) continue;
    if (!(r.width >= 4.2) || !(r.sidewalk > 0)) continue;
    const lim = r.width / 2 + r.sidewalk + 0.2;
    for (let i = 0; i < r.pts.length - 1; i++) streetKeep.push({ a: r.pts[i], b: r.pts[i + 1], lim });
  }
  function keepOffStreet(ring0) {
    if (!streetKeep.length) return ring0;
    let moved = false;
    const out = ring0.map((p) => {
      let bq = null; let bd = Infinity; let blim = 0;
      for (const sg of streetKeep) {
        const q = closestOnSegment(p[0], p[1], sg.a[0], sg.a[1], sg.b[0], sg.b[1]);
        const d = Math.sqrt(q.d2);
        if (d < bd) { bd = d; bq = q; blim = sg.lim; }
      }
      if (!bq || bd >= blim || bd < 1e-4) return p;
      moved = true;
      return [bq.x + ((p[0] - bq.x) / bd) * blim, bq.z + ((p[1] - bq.z) / bd) * blim];
    });
    return moved ? out : ring0;
  }
  // Empuja un punto (seto, palmera, adelfa) fuera del vial si queda demasiado cerca del eje.
  function pushFromStreet(p, lim) {
    let bq = null; let bd = Infinity;
    for (const sg of streetKeep) {
      const q = closestOnSegment(p[0], p[1], sg.a[0], sg.a[1], sg.b[0], sg.b[1]);
      const d = Math.sqrt(q.d2);
      if (d < bd) { bd = d; bq = q; }
    }
    if (!bq || bd >= lim || bd < 1e-4) return p;
    return [bq.x + ((p[0] - bq.x) / bd) * lim, bq.z + ((p[1] - bq.z) / bd) * lim];
  }
  // Coloca un punto exactamente a una distancia dada del eje de sa Margalides.
  function setFromStreet(p, lim) {
    let bq = null; let bd = Infinity;
    for (const sg of streetKeep) {
      const q = closestOnSegment(p[0], p[1], sg.a[0], sg.a[1], sg.b[0], sg.b[1]);
      const d = Math.sqrt(q.d2);
      if (d < bd) { bd = d; bq = q; }
    }
    if (!bq || bd < 1e-4) return p;
    return [bq.x + ((p[0] - bq.x) / bd) * lim, bq.z + ((p[1] - bq.z) / bd) * lim];
  }
  let hotelEntrance = null;
  let hotelSite = null;
  let oppSite = null;
  for (const b of features.buildings || []) {
    let ring = b.ring;
    if (!ring || ring.length < 3) continue;
    ring = keepOffStreet(ring);
    const isHotelBuilding = !!(b.tags && (b.tags.tourism === 'hotel' || b.tags.building === 'hotel') && /siesta/i.test(String(b.name || b.tags.name || '')));
    const isOppBuilding = String(b.id) === 'w793808182';
    // Frente real del Hotel Club Siesta (según Street View): el polígono de OSM llega
    // hasta el vial; se retranquea el bloque norte hasta el fondo del aparcamiento real
    // y se deja el hueco del porche entre el bloque norte y el ala sur.
    if (isHotelBuilding) {
      let hb = -1; let hd2 = Infinity; let hq = null;
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i]; const c = ring[(i + 1) % ring.length];
        const q = closestOnSegment(0, 0, a[0], a[1], c[0], c[1]);
        if (q.d2 < hd2) { hd2 = q.d2; hb = i; hq = q; }
      // Desplazamiento correctivo del polígono de OSM respecto al punto de Street View (GNuAkxq7tKeWOLKk2tfhVg, 38.9777787,1.5266753).
      // El centro del sistema (DEFAULT_CENTER = 38.97779,1.52678) está ~9.06 m E y ~1.26 m N del punto de Street View.
      // El polígono de OSM que pasa por (0,0) también está desplazado ~1.22 m E y ~8.24 m N de la posición real de la entrada del hotel.
      // Se corrige trasladando todo el hotel (anillo + sitio) ese vector, sin tocar la orientación del polígono.
      const CORR_X = 1.22; const CORR_Z = -8.24;
      for (let j = 0; j < ring.length; j++) { ring[j][0] += CORR_X; ring[j][1] += CORR_Z; }
      if (hq) { hq.x += CORR_X; hq.z += CORR_Z; }
      }
              if (hb >= 0 && Math.hypot(hq.x, hq.z) < 30) {
          // (CORR_X, CORR_Z arriba ya han desplazado el anillo y hq a la posición corregida.)
        const a = ring[hb]; const c = ring[(hb + 1) % ring.length];
        const ex = c[0] - a[0]; const ez = c[1] - a[1]; const el = Math.hypot(ex, ez) || 1;
        let hnx = ez / el; let hnz = -ex / el;
        const mx = (a[0] + c[0]) / 2; const mz = (a[1] + c[1]) / 2;
        if (pointInRing(mx + hnx * 0.4, mz + hnz * 0.4, ring)) { hnx = -hnx; hnz = -hnz; }
        let htx = -hnz; let htz = hnx;
        if (htz < -0.15 || (Math.abs(htz) <= 0.15 && htx < 0)) { htx = -htx; htz = -htz; }
        const inx = -hnx; const inz = -hnz;
        const sd = ring.map((p) => { const dx = p[0] - hq.x; const dz = p[1] - hq.z; return { s: dx * htx + dz * htz, d: dx * inx + dz * inz }; });
        let iA = -1; let iB = -1; let bestA = -Infinity; let bestB = Infinity;
        for (let i = 0; i < ring.length; i++) {
          const q = sd[i];
          if (q.d > -1.05 && q.d < 1.5 && q.s > -14 && q.s < -1.5 && q.s > bestA) { bestA = q.s; iA = i; }
          if (q.s > 4 && q.s < 26 && q.d < -0.6 && q.s < bestB) { bestB = q.s; iB = i; }
        }
        if (iA >= 1 && iB >= 0 && iA - 1 < iB) {
          const REC_D = 5.9; const FRONT_D = 3.4;
          const P = (s, d) => [hq.x + htx * s + inx * d, hq.z + htz * s + inz * d];
          const sB = sd[iB].s;
          const porchW = 2.45;
          const sPorchL = sB - porchW * 2;
          const nr = [];
          for (let i = 0; i <= iA - 2; i++) nr.push(ring[i]);
          nr.push(P(sd[iA - 1].s, FRONT_D));
          nr.push(P(sPorchL, FRONT_D));
          nr.push(P(sPorchL, REC_D));
          nr.push(P(sB, REC_D));
          for (let i = iB; i < ring.length; i++) nr.push(ring[i]);
          const wingB = ring[iB]; const wingC = ring[(iB + 1) % ring.length];
          ring = nr;
          hotelSite = {
            qx: hq.x, qz: hq.z, nx: hnx, nz: hnz, tx: htx, tz: htz, inx, inz,
            recD: REC_D, bayWallD: FRONT_D, sA: sPorchL, sB,
            porchS: (sPorchL + sB) / 2, porchW, porchFrontD: 2.8, wingB, wingC, ring,
          };
          const yard = [P(-6.0, -2.8), P(sB, -2.8), P(sB, REC_D), P(-6.0, REC_D)];
          hardZones.push({ ring: yard, bbox: ringBBox(yard), kind: 'plaza' });
        }
      }
    }
    const idHash = hashString(String(b.id));
    const wallColor = isHotelBuilding ? 0xe3cfaf : (isOppBuilding ? 0xeaa98d : WALLS[idHash % WALLS.length]); // congelado
    const roofColor = ROOFS[(idHash >>> 4) % ROOFS.length];
    const terraceColor = TERRACES[(idHash >>> 9) % TERRACES.length];
    const H = b.verifiedHeight || b.catLevels ? b.height : isOppBuilding ? 7.0 : clamp(b.height, 2.4, 32);
    const [cx, cz] = ringCentroid(ring);
    let minGround = Infinity;
    for (const p of ring) { const gh = relief.heightAt(p[0], p[1]); if (gh < minGround) minGround = gh; }
    const gy = relief.heightAt(cx, cz);
    const baseY = minGround - 0.25;
    const topY = gy + H;
    const depth = topY - baseY;
    if (depth < 1.2) continue;
    if (isHotelBuilding && hotelSite) hotelSite.topY = topY;
    if (isOppBuilding) oppSite = { ring: ring.map((p) => [p[0], p[1]]), topY, gy, H };

    // Muros: polígono extruido (con huecos si la relación tiene patio interior)
    const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z)));
    for (const hring of b.holes || []) {
      if (hring.length >= 3) shape.holes.push(new THREE.Path(hring.map(([x, z]) => new THREE.Vector2(x, -z))));
    }
    let geo;
    try { geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 1, steps: 1 }); } catch (_) { continue; }
    geo.rotateX(-Math.PI / 2);
    const wallMat = stdMat(wallColor, { roughness: 0.94 });
    const pitched = b.roofShape === 'pitched';
    const roofGeo = pitched ? makeHipRoofGeometry(ring, topY) : null;
    const flat = !roofGeo;
    const capMat = flat ? terraceMat(terraceColor) : wallMat;
    const wallMesh = new THREE.Mesh(geo, [capMat, wallMat]);
    wallMesh.position.y = baseY;
    wallMesh.castShadow = true;
    wallMesh.receiveShadow = true;
    wallMesh.name = `bld_${b.id}`;
    group.add(wallMesh);
    addPolyCollider(ring, 'building');
    stats.buildings++;

    if (roofGeo) {
      const rm = new THREE.Mesh(roofGeo, roofMat);
      rm.castShadow = true;
      rm.receiveShadow = true;
      group.add(rm);
    } else {
      // Terraza plana: pretil solo si toda la planta es un rectángulo real
      // (sin patios ni alas en L que dejarían el pretil flotando en el hueco)
      const ob = orientedBox(ring);
      let rectOK = (!b.holes || b.holes.length === 0) && ob.fill > 0.86 && ob.L > 4 && ob.W > 4;
      if (rectOK) {
        const hl = ob.L / 2 - 0.25; const hw = ob.W / 2 - 0.25;
        const probes = [[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw], [0, -hw], [0, hw], [-hl, 0], [hl, 0]];
        for (const [u, v] of probes) {
          if (!pointInRing(ob.ox + ob.ax * u + ob.bx * v, ob.oz + ob.az * u + ob.bz * v, ring)) { rectOK = false; break; }
        }
      }
      if (rectOK) {
        const t = 0.16; const ph = 0.32;
        const mk = (u, v, sx, sz) => {
          const px = ob.ox + ob.ax * u + ob.bx * v; const pz = ob.oz + ob.az * u + ob.bz * v;
          const m = new THREE.Mesh(new THREE.BoxGeometry(sx, ph, sz), wallMat);
          m.position.set(px, topY + ph / 2 - 0.02, pz);
          m.rotation.y = Math.atan2(ob.ax, ob.az);
          m.castShadow = true; m.receiveShadow = true;
          group.add(m);
        };
        mk(0, ob.W / 2 - t / 2, t, ob.L); mk(0, -(ob.W / 2 - t / 2), t, ob.L);
        mk(ob.L / 2 - t / 2, 0, ob.W - 2 * t, t); mk(-(ob.L / 2 - t / 2), 0, ob.W - 2 * t, t);
      }
      // Detalles de azotea: caseta de escalera, aparatos de aire y chimeneas
      if (b.area > 46) {
        const r1 = mulberry32(idHash ^ 0x9e3779b9);
        const placed = [];
        const cand = [[0.1, 0.05], [-0.3, 0.22], [0.28, -0.24], [0.3, 0.28], [-0.32, -0.26], [0.02, -0.36]];
        for (const [du, dv] of cand) {
          if (r1() < 0.3) continue;
          const px = ob.ox + ob.ax * ob.L * du + ob.bx * ob.W * dv;
          const pz = ob.oz + ob.az * ob.L * du + ob.bz * ob.W * dv;
          if (!insideWithMargin(px, pz, ring, b.holes, 1.4)) continue;
          if (placed.some((q) => Math.hypot(q.x - px, q.z - pz) < 2.6)) continue;
          placed.push({ x: px, z: pz });
          const yaw = Math.atan2(ob.ax, ob.az) + (r1() - 0.5) * 0.6;
          if (placed.length === 1) {
            const m = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.0, 2.3), wallMat);
            m.position.set(px, topY + 1.0, pz); m.rotation.y = yaw;
            m.castShadow = true; m.receiveShadow = true; group.add(m);
            const cap = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.12, 2.48), stdMat(roofColor, { roughness: 0.9 }));
            cap.position.set(px, topY + 2.04, pz); cap.rotation.y = yaw; cap.castShadow = true; group.add(cap);
          } else if (r1() < 0.55) {
            const m = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.44, 0.58), acMat);
            m.position.set(px, topY + 0.22, pz); m.rotation.y = yaw; m.castShadow = true; m.receiveShadow = true; group.add(m);
          } else {
            const m = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.95, 0.44), wallMat);
            m.position.set(px, topY + 0.47, pz); m.rotation.y = yaw; m.castShadow = true; group.add(m);
            const cap = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.1, 0.58), stdMat(roofColor, { roughness: 0.9 }));
            cap.position.set(px, topY + 0.98, pz); cap.rotation.y = yaw; group.add(cap);
          }
        }
      }
    }

    // Faroles y toldos comerciales + ventanas, puertas y balcones en las fachadas
    // (se generan más abajo, en el mismo bucle, con las aristas del polígono).
    const kindTag = b.tags && b.tags.building;
    const isShop = ['commercial', 'retail', 'hotel', 'supermarket', 'restaurant', 'cafe'].includes(kindTag) || (b.tags && (b.tags.shop || b.tags.amenity));
    let hasShopSign = false;
    if (isShop && (b.tags.name || b.name)) {
      // pequeño rótulo con el nombre del negocio en la fachada más larga
      let bestLen = 0; let be = null;
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i]; const c = ring[(i + 1) % ring.length];
        const len = Math.hypot(c[0] - a[0], c[1] - a[1]);
        if (len > bestLen) { bestLen = len; be = [a, c]; }
      }
      if (be && bestLen > 4.5) {
        const a = be[0]; const c = be[1];
        const ex = c[0] - a[0]; const ez = c[1] - a[1];
        let nx = ez / bestLen; let nz = -ex / bestLen;
        if ((cx - (a[0] + c[0]) / 2) * nx + (cz - (a[1] + c[1]) / 2) * nz < 0) { nx = -nx; nz = -nz; }
        const label = String(b.tags.name || b.name).slice(0, 22);
        const tex = canvasTex(512, 128, (ctx, w, h) => {
          ctx.clearRect(0, 0, w, h);
          ctx.fillStyle = '#fff7e6'; rr(ctx, 6, 14, w - 12, h - 28, 26); ctx.fill();
          ctx.strokeStyle = '#c97856'; ctx.lineWidth = 8; ctx.stroke();
          ctx.fillStyle = '#6b4636'; ctx.font = '700 54px ui-rounded, "Segoe UI", system-ui, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, w / 2, h / 2 + 2);
        });
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(2.6, bestLen * 0.5), 0.62), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.8 }));
        const mx = (a[0] + c[0]) / 2; const mz = (a[1] + c[1]) / 2;
        sign.position.set(mx + nx * 0.08, Math.min(topY - 0.4, relief.heightAt(mx, mz) + 2.55), mz + nz * 0.08);
        sign.rotation.y = Math.atan2(nx, nz);
        group.add(sign);
        hasShopSign = true;
      }
    }

    // ---- Ventanas, puertas y balcones en las fachadas ----
    const edges = [];
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i]; const c = ring[(i + 1) % ring.length];
      const ex = c[0] - a[0]; const ez = c[1] - a[1];
      const len = Math.hypot(ex, ez);
      if (len < 1.3) continue;
      const ux = ex / len; const uz = ez / len;
      let nx = uz; let nz = -ux;
      const mx = (a[0] + c[0]) / 2; const mz = (a[1] + c[1]) / 2;
      // Normal exterior fiable también en plantas cóncavas: si el punto sondeado
      // hacia fuera cae dentro del polígono, la normal estaba invertida.
      if (pointInRing(mx + nx * 0.25, mz + nz * 0.25, ring)) { nx = -nx; nz = -nz; }
      edges.push({ a, c, len, ux, uz, nx, nz, mx, mz, ry: Math.atan2(nx, nz) });
    }
    // Puerta en la arista más larga
    let doorEdge = -1; let doorT = 0;
    if (H >= 2.5 && edges.length && !isOppBuilding) {
      let best = 0;
      for (let i = 1; i < edges.length; i++) if (edges[i].len > edges[best].len) best = i;
      const e = edges[best];
      if (e.len >= 2.4) {
        doorEdge = best;
        doorT = e.len * (0.36 + ((idHash % 1000) / 1000) * 0.28);
        const px = e.a[0] + e.ux * doorT + e.nx * 0.07;
        const pz = e.a[1] + e.uz * doorT + e.nz * 0.07;
        doorList.push({ x: px, y: relief.heightAt(px, pz) + 1.04, z: pz, ry: e.ry, sx: 1.06, sy: 2.08, sz: 1 });
        stats.doors++;
        const gy2 = relief.heightAt(px, pz);
        // Placa con el nombre de la casa (villas con nombre en OpenStreetMap)
        const houseName = String(b.name || '').trim();
        if (houseName && !hasShopSign && !isHotelBuilding && topY - gy2 > 2.85) {
          const label = houseName.slice(0, 22);
          const tex = canvasTex(512, 144, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#fbf4e4'; rr(ctx, 6, 6, w - 12, h - 12, 22); ctx.fill();
            ctx.strokeStyle = '#b06a45'; ctx.lineWidth = 10; rr(ctx, 11, 11, w - 22, h - 22, 17); ctx.stroke();
            ctx.fillStyle = '#6b4636'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.font = `800 ${label.length > 14 ? 54 : 66}px ui-rounded, "Segoe UI", system-ui, sans-serif`;
            ctx.fillText(label, w / 2, h / 2 + 4);
          });
          const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.39), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -5 }));
          plate.position.set(e.a[0] + e.ux * doorT + e.nx * 0.065, gy2 + 2.44, e.a[1] + e.uz * doorT + e.nz * 0.065);
          plate.rotation.y = e.ry;
          group.add(plate);
          stats.plates++;
        }
        // Número de portal (placa cerámica azul junto a la puerta)
        const num = String(b.tags['addr:housenumber'] || '').trim();
        if (num && num.length <= 5) {
          const side = doorT + 0.66 < e.len - 0.25 ? 1 : -1;
          const nx2 = e.a[0] + e.ux * (doorT + side * 0.66) + e.nx * 0.065;
          const nz2 = e.a[1] + e.uz * (doorT + side * 0.66) + e.nz * 0.065;
          const ntex = canvasTex(160, 120, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#f7f2e6'; rr(ctx, 6, 6, w - 12, h - 12, 16); ctx.fill();
            ctx.strokeStyle = '#3c5c9a'; ctx.lineWidth = 9; rr(ctx, 11, 11, w - 22, h - 22, 12); ctx.stroke();
            ctx.fillStyle = '#2f4f8f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.font = '900 70px ui-rounded, "Segoe UI", system-ui, sans-serif';
            ctx.fillText(num, w / 2, h / 2 + 5);
          });
          const nplate = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.27), new THREE.MeshStandardMaterial({ map: ntex, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -5 }));
          nplate.position.set(nx2, gy2 + 1.86, nz2);
          nplate.rotation.y = e.ry;
          group.add(nplate);
          stats.plates++;
        }
      }
    }
    // Ventanas y balcones
    if (H >= 3.1 && !isOppBuilding) {
      edges.forEach((e, ei) => {
        const margin = 0.95;
        const usable = e.len - margin * 2;
        const cols = usable >= 0.9 ? Math.floor(usable / 2.65) + 1 : 0;
        if (!cols) return;
        const step = cols > 1 ? Math.min(2.75, usable / (cols - 1)) : 0;
        const startT = cols > 1 ? margin + (usable - step * (cols - 1)) / 2 : e.len / 2;
        const groundEdge = relief.heightAt(e.mx, e.mz);
        const rows = [];
        for (let y = groundEdge + 1.62; y <= topY - 0.95; y += 2.85) rows.push(y);
        if (!rows.length && topY - groundEdge > 2.2) rows.push((groundEdge + topY) / 2 + 0.1);
        rows.forEach((rowY, ri) => {
          const ground = ri === 0;
          for (let c = 0; c < cols; c++) {
            const t = startT + step * c;
            if (ground && ei === doorEdge && Math.abs(t - doorT) < 1.05) continue;
            const hv = (((idHash >>> ((ei + c + ri) & 7)) ^ (ei * 31 + c * 17 + ri * 7)) >>> 0) % 100;
            if (hv < 7 && H > 3.4) continue;
            const wx = e.a[0] + e.ux * t + e.nx * 0.055;
            const wz = e.a[1] + e.uz * t + e.nz * 0.055;
            // Sin ventanas detrás del porche del hotel
            if (hotelSite && isHotelBuilding) {
              const du = (wx - hotelSite.qx) * hotelSite.tx + (wz - hotelSite.qz) * hotelSite.tz;
              const dv = (wx - hotelSite.qx) * hotelSite.inx + (wz - hotelSite.qz) * hotelSite.inz;
              if (du > hotelSite.porchS - hotelSite.porchW - 0.9 && du < hotelSite.porchS + hotelSite.porchW + 0.9 && dv > 1.5 && dv < hotelSite.recD + 0.3) continue;
              // El bloque norte es de 2 plantas: se suprimen las ventanas de la tercera planta
              if (dv > 3.0 && dv < 3.6 && du > -17.5 && du < hotelSite.sA + 1.5 && ri >= 2) continue;
            }
            const item = { x: wx, y: rowY, z: wz, ry: e.ry, sx: 0.94, sy: 1.34, sz: 1 };
            if (((c + ri + ei + idHash) & 1) === 0) winListA.push(item); else winListB.push(item);
            stats.windows++;
            // Balcón en plantas altas de edificios con varias alturas
            // (en el hotel, galería con barandilla blanca en todas las plantas altas salvo el bloque norte)
            let galleryHotel = false;
            if (isHotelBuilding && hotelSite) {
              const gdu = (wx - hotelSite.qx) * hotelSite.tx + (wz - hotelSite.qz) * hotelSite.tz;
              const gdv = (wx - hotelSite.qx) * hotelSite.inx + (wz - hotelSite.qz) * hotelSite.inz;
              galleryHotel = !(gdv > 3.0 && gdu < hotelSite.sA + 1.2 && gdu > -18);
            }
            if (!ground && ri >= 1 && H >= 7.2 && (((hv + c * 13) % 100) < 34 || (isHotelBuilding && galleryHotel))) {
              const railList = isHotelBuilding && galleryHotel ? balRailWList : balRailList;
              const bx = e.a[0] + e.ux * t + e.nx * 0.36;
              const bz = e.a[1] + e.uz * t + e.nz * 0.36;
              balSlabList.push({ x: e.a[0] + e.ux * t + e.nx * 0.27, y: rowY - 0.72, z: e.a[1] + e.uz * t + e.nz * 0.27, ry: e.ry, sx: 1.5, sy: 0.09, sz: 0.62 });
              railList.push({ x: bx, y: rowY - 0.5, z: bz, ry: e.ry, sx: 1.5, sy: 0.42, sz: 0.05 });
              for (const sideSign of [-1, 1]) {
                railList.push({ x: e.a[0] + e.ux * (t + sideSign * 0.73) + e.nx * 0.27, y: rowY - 0.5, z: e.a[1] + e.uz * (t + sideSign * 0.73) + e.nz * 0.27, ry: e.ry, sx: 0.05, sy: 0.42, sz: 0.62 });
              }
              stats.balconies++;
            }
          }
        });
      });
    }
  } // fin del bucle de edificios

  // ---- Frente del Hotel Club Siesta (reconstruido con la vista de calle de Street View) ----
  // Porche blanco con tejado de teja entre el bloque norte y el ala sur, rótulo verde
  // "HOTEL CLUB SIESTA" en la azotea, jardín de adelfas y seto, palmeras, patio de
  // aparcamiento con plazas pintadas, coches aparcados y la señal azul de "P".
  if (hotelSite && hotelSite.topY) {
    const hs = hotelSite;
    const F = (s, d) => [hs.qx + hs.tx * s + hs.inx * d, hs.qz + hs.tz * s + hs.inz * d];
    const ryOut = Math.atan2(hs.nx, hs.nz);
    const topY = hs.topY;
    const white = stdMat(0xfbf8f1, { roughness: 0.92 });
    const whiteWarm = stdMat(0xf1e8d8, { roughness: 0.93 });
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const quadGeo = (A, B, C, D) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([...A, ...B, ...C, ...A, ...C, ...D], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
      g.computeVertexNormals();
      return g;
    };

    // -- Porche de entrada: plataforma, pilares blancos, tejado de teja a dos aguas, puerta --
    {
      const [pcx, pcz] = F(hs.porchS, (hs.recD + hs.porchFrontD) / 2);
      const gy = relief.heightAt(pcx, pcz);
      const pg = new THREE.Group();
      pg.position.set(pcx, gy, pcz);
      pg.rotation.y = ryOut;
      pg.name = 'hotel_porch';
      const addBox = (sx, sy, sz, x, y, z, mat, shadow = true) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
        m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; pg.add(m); return m;
      };
      addBox(5.15, 0.36, 3.2, 0, 0.18, 0, whiteWarm);
      addBox(3.5, 0.18, 0.55, 0, 0.09, 1.86, stdMat(0xe2d6c0, { roughness: 0.95 }));
      addBox(2.5, 0.09, 0.5, 0, 0.27, 1.86, stdMat(0xe6dac4, { roughness: 0.95 }));
      for (const sx of [-1, 1]) {
        addBox(0.32, 2.95, 0.32, sx * 2.3, 1.835, 1.32, white);
        addBox(0.28, 2.95, 0.28, sx * 2.3, 1.835, -1.3, white);
        addBox(0.2, 0.86, 2.5, sx * 2.3, 0.79, 0.0, white);
      }
      addBox(5.15, 0.22, 3.16, 0, 3.42, 0, white);
      const eaveY = 3.5; const ridgeY = 4.75; const halfZ = 2.02; const roofHalf = 2.85;
      const slope = Math.hypot(halfZ, ridgeY - eaveY);
      const tilt = Math.atan2(ridgeY - eaveY, halfZ);
      const tileTex = roofTileTex.clone(); tileTex.needsUpdate = true; tileTex.repeat.set(3.8, 1.2);
      const tileMat = new THREE.MeshStandardMaterial({ map: tileTex, color: 0xffffff, roughness: 0.86, metalness: 0, side: THREE.DoubleSide });
      for (const sgn of [1, -1]) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(roofHalf * 2, 0.14, slope), tileMat);
        r.position.set(0, (eaveY + ridgeY) / 2 + 0.03, sgn * (halfZ / 2));
        r.rotation.x = sgn * tilt; r.castShadow = true; r.receiveShadow = true; pg.add(r);
      }
      const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, roofHalf * 2 + 0.12, 6), stdMat(0xc97856, { roughness: 0.88 }));
      ridgeCap.rotation.z = Math.PI / 2; ridgeCap.position.set(0, ridgeY + 0.08, 0); ridgeCap.castShadow = true; pg.add(ridgeCap);
      const gableMat = new THREE.MeshStandardMaterial({ color: 0xfbf8f1, roughness: 0.92, side: THREE.DoubleSide });
      for (const sx of [-1, 1]) {
        const gx = sx * (roofHalf - 0.3);
        const gg = new THREE.BufferGeometry();
        gg.setAttribute('position', new THREE.Float32BufferAttribute([gx, eaveY - 0.04, -halfZ + 0.12, gx, eaveY - 0.04, halfZ - 0.12, gx, ridgeY - 0.08, 0], 3));
        gg.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2));
        gg.computeVertexNormals();
        pg.add(new THREE.Mesh(gg, gableMat));
      }
      // Puerta principal de madera oscura con arco
      const doorC = canvasTex(256, 352, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#d9cdb8'; rr(ctx, 4, 4, w - 8, h - 6, 10); ctx.fill();
        ctx.fillStyle = '#efe6d3'; rr(ctx, 12, 12, w - 24, h - 14, 8); ctx.fill();
        ctx.fillStyle = '#4f3626';
        ctx.beginPath(); ctx.moveTo(34, h - 16); ctx.lineTo(34, 132); ctx.arc(w / 2, 132, w / 2 - 34, Math.PI, 0); ctx.lineTo(w - 34, h - 16); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#2f1f15'; ctx.lineWidth = 4;
        for (let px = 56; px < w - 40; px += 22) { ctx.beginPath(); ctx.moveTo(px, 52); ctx.lineTo(px, h - 16); ctx.stroke(); }
        ctx.beginPath(); ctx.arc(w / 2, 132, w / 2 - 34, Math.PI, 0); ctx.stroke();
        ctx.fillStyle = '#e9c45c'; ctx.beginPath(); ctx.arc(w - 62, 220, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,235,180,0.16)';
        ctx.beginPath(); ctx.moveTo(w / 2 - 40, 120); ctx.arc(w / 2, 132, 52, Math.PI, 0); ctx.lineTo(w / 2 + 40, 120); ctx.lineTo(w / 2 + 40, 180); ctx.lineTo(w / 2 - 40, 180); ctx.closePath(); ctx.fill();
      });
      const doorMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 2.75), new THREE.MeshStandardMaterial({ map: doorC, roughness: 0.7 }));
      doorMesh.position.set(0, 0.36 + 1.39, -1.5);
      pg.add(doorMesh);
      // Farol de pared junto a la puerta
      addBox(0.09, 0.2, 0.12, 1.5, 2.45, -1.46, stdMat(0x2e2b28, { roughness: 0.6 }), false);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.09), new THREE.MeshStandardMaterial({ color: 0xfff0c4, emissive: 0xffd27a, emissiveIntensity: 0.9, roughness: 0.4 }));
      bulb.position.set(1.5, 2.42, -1.4); pg.add(bulb);
      // Dos macetas con arbusto flanqueando los escalones
      for (const sx of [-1, 1]) {
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.23, 0.5, 8), stdMat(0xc97856, { roughness: 0.9 }));
        pot.position.set(sx * 2.05, 0.25, 2.1); pot.castShadow = true; pot.receiveShadow = true; pg.add(pot);
        const bush = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(0.5, 0), 0.1, 640 + (sx + 1) * 3), stdMat(0x557a48, { roughness: 0.9, flatShading: true }));
        bush.position.set(sx * 2.05, 0.85, 2.1); bush.scale.set(1, 1.2, 1); bush.castShadow = true; pg.add(bush);
      }
      // Banco blanco con mesita dentro del porche, felpudo y segundo farol
      addBox(0.98, 0.16, 0.46, 1.58, 0.36 + 0.34, -1.24, whiteWarm);
      addBox(0.98, 0.5, 0.12, 1.58, 0.36 + 0.66, -1.46, white);
      addBox(0.12, 0.42, 0.46, 1.15, 0.36 + 0.5, -1.24, white);
      addBox(0.12, 0.42, 0.46, 2.01, 0.36 + 0.5, -1.24, white);
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.05, 10), whiteWarm);
      tbl.position.set(1.55, 0.36 + 0.52, -0.6); tbl.castShadow = true; pg.add(tbl);
      const tleg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 6), white);
      tleg.position.set(1.55, 0.36 + 0.25, -0.6); pg.add(tleg);
      const mat2 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.025, 0.7), stdMat(0x5b5346, { roughness: 0.95 }));
      mat2.position.set(0, 0.373, -0.72); mat2.receiveShadow = true; pg.add(mat2);
      addBox(0.09, 0.2, 0.12, -1.5, 2.45, -1.46, stdMat(0x2e2b28, { roughness: 0.6 }), false);
      const bulb2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.09), new THREE.MeshStandardMaterial({ color: 0xfff0c4, emissive: 0xffd27a, emissiveIntensity: 0.9, roughness: 0.4 }));
      bulb2.position.set(-1.5, 2.42, -1.4); pg.add(bulb2);
      group.add(pg);
      // Colisión del porche y de las macetas; ancla de la entrada en el centro de su fachada
      addPolyCollider([F(hs.porchS - 2.62, hs.porchFrontD - 0.05), F(hs.porchS + 2.62, hs.porchFrontD - 0.05), F(hs.porchS + 2.62, hs.recD + 0.15), F(hs.porchS - 2.62, hs.recD + 0.15)], 'hotel_porch');
      for (const sx of [-1, 1]) { const pp = F(hs.porchS + sx * 2.05, hs.porchFrontD - 0.7); addCircleCollider(pp[0], pp[1], 0.32); }
      const ep = F(hs.porchS, hs.porchFrontD);
      hotelEntrance = { x: ep[0], z: ep[1], nx: hs.nx, nz: hs.nz, tx: hs.tx, tz: hs.tz, building: HOTEL_NAME };
    }

    // -- Rótulo verde "HOTEL CLUB SIESTA" en la azotea del ala sur, mástiles y chimeneas --
    {
      const B = hs.wingB; const C = hs.wingC;
      const ex = C[0] - B[0]; const ez = C[1] - B[1]; const el = Math.hypot(ex, ez) || 1;
      const ux = ex / el; const uz = ez / el;
      let snx = uz; let snz = -ux;
      const mx = (B[0] + C[0]) / 2; const mz = (B[1] + C[1]) / 2;
      if (pointInRing(mx + snx * 0.4, mz + snz * 0.4, hs.ring)) { snx = -snx; snz = -snz; }
      const sry = Math.atan2(snx, snz);
      const signTex = canvasTex(1024, 160, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#57ad7a';
        ctx.font = '900 118px ui-rounded, "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('HOTEL CLUB SIESTA', w / 2, h / 2 + 6);
      });
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 0.92), new THREE.MeshStandardMaterial({ map: signTex, transparent: true, alphaTest: 0.2, roughness: 0.6, side: THREE.DoubleSide }));
      sign.position.set(mx + snx * 0.24 - ux * 0.45, topY + 1.08, mz + snz * 0.24 - uz * 0.45);
      sign.rotation.y = sry;
      sign.name = 'hotel_roof_sign';
      group.add(sign);
      const supMat = stdMat(0x6c7176, { roughness: 0.5, metalness: 0.4 });
      for (let k = -2; k <= 2; k++) {
        const sup = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.06), supMat);
        sup.position.set(mx + snx * 0.2 + ux * (k * 1.2 - 0.45), topY + 0.3, mz + snz * 0.2 + uz * (k * 1.2 - 0.45));
        group.add(sup);
      }
      for (const k of [-1.85, 1.85]) {
        const bx = mx + ux * k - snx * 1.6; const bz = mz + uz * k - snz * 1.6;
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, 5.4, 6), supMat);
        mast.position.set(bx, topY + 2.7, bz); mast.castShadow = true; group.add(mast);
        for (const yy of [4.3, 4.85, 5.25]) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.045, 0.045), supMat);
          bar.position.set(bx, topY + yy, bz); bar.rotation.y = sry; group.add(bar);
        }
      }
      for (const [cs, cd] of [[-8.6, 5.2], [-13.8, 5.0], [-19.2, 5.4]]) {
        const cp = F(cs, cd);
        const ch = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.5, 0.95), white);
        ch.position.set(cp[0], topY + 0.75, cp[1]); ch.rotation.y = ryOut; ch.castShadow = true; group.add(ch);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.12, 1.14), whiteWarm);
        cap.position.set(cp[0], topY + 1.53, cp[1]); cap.rotation.y = ryOut; cap.castShadow = true; group.add(cap);
      }
    }

    // -- Patio de entrada: pavimento con plazas de aparcamiento pintadas y paso al porche --
    {
      const s0 = -5.9; const s1 = hs.sB; const d0 = -2.4; const d1 = hs.recD;
      const w = s1 - s0; const h = d1 - d0;
      const wpt = (s, d, lift) => { const p = F(s, d); return [p[0], relief.heightAt(p[0], p[1]) + lift, p[1]]; };
      const yardTex = canvasTex(1024, 440, (ctx, cw, ch) => {
        ctx.fillStyle = '#7e8083'; ctx.fillRect(0, 0, cw, ch);
        const rnd = mulberry32(5151);
        for (let i = 0; i < 3200; i++) { ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'; ctx.fillRect(rnd() * cw, rnd() * ch, 2 + rnd() * 5, 2 + rnd() * 5); }
        const X = (s) => ((s - s0) / w) * cw;
        const Y = (d) => (1 - (d - d0) / h) * ch;
        // Cuatro plazas de 2,6 m pegadas a la pared del bloque norte
        const bayD = hs.bayWallD;
        ctx.fillStyle = 'rgba(60,62,66,0.35)';
        ctx.fillRect(X(-5.1), Y(bayD), X(5.3) - X(-5.1), Y(bayD - 4.7) - Y(bayD));
        ctx.strokeStyle = 'rgba(248,244,232,0.9)'; ctx.lineWidth = 8;
        for (const bs of [-5.1, -2.5, 0.1, 2.7, 5.3]) {
          ctx.beginPath(); ctx.moveTo(X(bs), Y(bayD - 0.1)); ctx.lineTo(X(bs), Y(bayD - 4.7)); ctx.stroke();
        }
        ctx.beginPath(); ctx.moveTo(X(-5.1), Y(bayD - 4.7)); ctx.lineTo(X(5.3), Y(bayD - 4.7)); ctx.stroke();
        // Paso peatonal claro desde el vial hasta el porche
        ctx.fillStyle = 'rgba(240,236,224,0.15)';
        ctx.fillRect(X(hs.porchS - 1.6), Y(hs.porchFrontD), X(hs.porchS + 1.6) - X(hs.porchS - 1.6), ch);
      });
      const slab = new THREE.Mesh(quadGeo(wpt(s0, d0, 0.06), wpt(s1, d0, 0.06), wpt(s1, d1, 0.06), wpt(s0, d1, 0.06)), new THREE.MeshStandardMaterial({ map: yardTex, roughness: 0.95 }));
      slab.receiveShadow = true; slab.name = 'hotel_yard';
      group.add(slab);
    }

    // -- Palmeras, adelfas, seto, parterres de grava y señal azul de aparcamiento --
    let palmCrownGeo = null;
    const getPalmCrown = () => {
      if (palmCrownGeo) return palmCrownGeo;
      const parts = []; let sd = 700;
      const frond = (ang, pitch, len, wid, lift) => {
        const g = new THREE.IcosahedronGeometry(1, 0);
        g.scale(wid, 0.055 * len, len);
        g.translate(0, 0, len * 1.02);
        g.rotateX(pitch); g.rotateY(ang); g.translate(0, lift, 0);
        const gi = g.index ? g.toNonIndexed() : g;
        parts.push(jitterGeo(gi, 0.08, sd++));
      };
      for (let k = 0; k < 8; k++) frond((k / 8) * Math.PI * 2, 0.66, 1.1, 0.3, -0.1);
      for (let k = 0; k < 7; k++) frond((k / 7) * Math.PI * 2 + 0.32, 0.26, 1.16, 0.28, 0.04);
      for (let k = 0; k < 4; k++) frond((k / 4) * Math.PI * 2 + 0.7, -0.62, 0.95, 0.25, 0.1);
      palmCrownGeo = mergeNonIndexed(parts);
      return palmCrownGeo;
    };
    const palmTrunkMat = stdMat(0xa48d6d, { roughness: 0.95, flatShading: true });
    const palmGreens = [stdMat(0x5a8a4a, { roughness: 0.9, flatShading: true }), stdMat(0x699752, { roughness: 0.9, flatShading: true })];
      const addPalm = (x, z, hgt, seed) => {
      const gy = relief.heightAt(x, z);
      const g = new THREE.Group(); g.position.set(x, gy, z);
      const th = hgt * 0.74;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, th, 7), palmTrunkMat);
      trunk.position.y = th / 2; trunk.castShadow = true; g.add(trunk);
      const crown = new THREE.Mesh(getPalmCrown(), palmGreens[seed % palmGreens.length]);
      const cs = hgt * 0.235;
      crown.scale.setScalar(cs); crown.position.y = th + 0.1 * cs; crown.rotation.y = (seed * 1.7) % 6.28; crown.castShadow = true; g.add(crown);
      group.add(g);
      addCircleCollider(x, z, 0.3);
    };
    const oleanderGreens = [stdMat(0x50734a, { roughness: 0.92, flatShading: true }), stdMat(0x5f8754, { roughness: 0.92, flatShading: true })];
    const addOleander = (x, z, r, flower, seed) => {
      const gy = relief.heightAt(x, z);
      const g = new THREE.Group(); g.position.set(x, gy, z);
      const rnd = mulberry32(seed);
      const fm = stdMat(flower, { roughness: 0.85, flatShading: true });
      const body = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(r, 0), 0.13, seed), oleanderGreens[seed & 1]);
      body.position.y = r * 0.9; body.scale.set(1.08, 1.12, 1.08); body.castShadow = true; body.receiveShadow = true; g.add(body);
      for (let k = 0; k < 2; k++) {
        const lobe = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(r * 0.62, 0), 0.13, seed + 11 + k), oleanderGreens[(seed + k + 1) & 1]);
        const a = rnd() * 6.28;
        lobe.position.set(Math.cos(a) * r * 0.58, r * (0.62 + rnd() * 0.5), Math.sin(a) * r * 0.58); lobe.castShadow = true; g.add(lobe);
      }
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * 6.28 + rnd() * 0.9;
        const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.15 + rnd() * 0.1, 0), fm);
        fl.position.set(Math.cos(a) * r * (0.5 + rnd() * 0.5), r * (1.15 + rnd() * 0.55), Math.sin(a) * r * (0.5 + rnd() * 0.5)); fl.castShadow = true; g.add(fl);
      }
      group.add(g);
      addCircleCollider(x, z, r * 0.78);
    };
    {
      // Seto recortado que sigue la acera (lado hotel), con hueco en el acceso al patio
      const hedgePath = [F(-12.8, -5.84), F(-8.03, -6.36), F(3.52, -5.31), F(8.7, -6.54)].map((p) => pushFromStreet(p, 4.95));
      {
        const list = [];
        for (let k = 0; k < hedgePath.length - 1; k++) {
          const ha = hedgePath[k]; const hb2 = hedgePath[k + 1];
          const dx = hb2[0] - ha[0]; const dz = hb2[1] - ha[1]; const hl = Math.hypot(dx, dz);
          const hn = Math.max(1, Math.round(hl / 1.12));
          const ryH = Math.atan2(dx, dz);
          const hlen = hl / hn + 0.34;
          for (let i = 0; i < hn; i++) {
            const t = (i + 0.5) / hn; const px = ha[0] + dx * t; const pz = ha[1] + dz * t;
            const hh = 1.18;
            list.push({ x: px, y: relief.heightAt(px, pz) + hh / 2 - 0.03, z: pz, ry: ryH, sx: 0.78, sy: hh, sz: hlen });
          }
        }
        const hm = instancedFromList(unitBox, stdMat(0x6c8f57, { roughness: 0.93, flatShading: true }), list, true, true);
        if (hm) { hm.name = 'hotel_hedge'; group.add(hm); }
      }
      for (let k = 0; k < hedgePath.length - 1; k++) addSegCollider([hedgePath[k], hedgePath[k + 1]], 0.42);
      // Bordillo de piedra clara entre la acera y el seto
      {
        const bl = [];
        for (let k = 0; k < hedgePath.length - 1; k++) {
          const pa = setFromStreet(hedgePath[k], 4.42); const pb2 = setFromStreet(hedgePath[k + 1], 4.42);
          const dx = pb2[0] - pa[0]; const dz = pb2[1] - pa[1]; const ln = Math.hypot(dx, dz);
          if (ln < 0.2) continue;
          const mx = (pa[0] + pb2[0]) / 2; const mz = (pa[1] + pb2[1]) / 2;
          bl.push({ x: mx, y: relief.heightAt(mx, mz) + 0.09, z: mz, ry: Math.atan2(dx, dz), sx: 0.2, sy: 0.24, sz: ln + 0.22 });
        }
        const bm = instancedFromList(unitBox, stdMat(0xd9d0bd, { roughness: 0.95, flatShading: true }), bl, true, true);
        if (bm) { bm.name = 'hedge_border'; group.add(bm); }
      }
      // Parterres de grava clara (bloque norte y frente del patio)
      const bedQuad = (bs0, bs1, bd0, bd1, color) => {
        const wpt = (s, d) => { const p = F(s, d); return [p[0], relief.heightAt(p[0], p[1]) + 0.045, p[1]]; };
        const bRing = [F(bs0, bd0), F(bs1, bd0), F(bs1, bd1), F(bs0, bd1)];
        const q = new THREE.Mesh(quadGeo(wpt(bs0, bd0), wpt(bs1, bd0), wpt(bs1, bd1), wpt(bs0, bd1)), stdMat(color, { roughness: 1 }));
        q.receiveShadow = true; group.add(q);
        hardZones.push({ ring: bRing, bbox: ringBBox(bRing), kind: 'plaza' });
      };
      bedQuad(-13.0, -5.9, -6.5, -1.4, 0xe8dfca);
      bedQuad(-5.7, 6.3, -5.25, -3.55, 0xe6dcc6);
      // Palmeras
      // let pp = pushFromStreet(F(-7.9, -4.7), 5.0); addPalm(pp[0], pp[1], 5.6, 1); // quitado vs Street View 250 (tapa pared izquierda)
      pp = pushFromStreet(F(0.2, -4.5), 5.0); addPalm(pp[0], pp[1], 5.0, 2);
      pp = F(7.45, 1.9); addPalm(pp[0], pp[1], 4.5, 3);
      // Adelfas (rosas, fucsias y blancas)
      const PINK = 0xe0698f; const FUCHSIA = 0xd2457a; const WHITE = 0xf3e6ec;
      const ole = (s, d, r, col, seed) => { const q = pushFromStreet(F(s, d), 5.0); addOleander(q[0], q[1], r, col, seed); };
      ole(-6.2, -4.6, 0.75, PINK, 21);
      ole(-9.6, -4.85, 0.9, FUCHSIA, 22);
      ole(-11.9, -5.0, 0.72, WHITE, 23);
      ole(-4.6, -4.5, 0.8, PINK, 24);
      ole(-1.9, -4.45, 0.85, FUCHSIA, 25);
      ole(2.4, -4.45, 0.8, WHITE, 26);
      ole(5.2, -4.45, 0.78, PINK, 27);
      // Señal azul de aparcamiento (P) al final del parterre
      {
        const sp = F(8.2, -4.75);
        const sgy = relief.heightAt(sp[0], sp[1]);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 2.5, 7), stdMat(0x9aa1a8, { roughness: 0.5, metalness: 0.4 }));
        pole.position.set(sp[0], sgy + 1.25, sp[1]); pole.castShadow = true; group.add(pole);
        const pTex = canvasTex(128, 128, (ctx, w, h) => {
          ctx.clearRect(0, 0, w, h);
          ctx.fillStyle = '#2f6fb8'; rr(ctx, 6, 6, w - 12, h - 12, 16); ctx.fill();
          ctx.strokeStyle = '#f4f7fb'; ctx.lineWidth = 7; rr(ctx, 11, 11, w - 22, h - 22, 12); ctx.stroke();
          ctx.fillStyle = '#ffffff'; ctx.font = '900 86px ui-rounded, "Segoe UI", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('P', w / 2, h / 2 + 4);
        });
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshStandardMaterial({ map: pTex, transparent: true, alphaTest: 0.2, roughness: 0.6, side: THREE.DoubleSide }));
        panel.position.set(sp[0], sgy + 2.36, sp[1] + 0.03); panel.rotation.y = ryOut; group.add(panel);
        addCircleCollider(sp[0], sp[1], 0.14);
      }
    }

    // -- Isleta con palmera y piedras en medio del patio --
    {
      const ip = F(4.0, 1.35);
      const igy = relief.heightAt(ip[0], ip[1]);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.12, 0.16, 12), stdMat(0xdcc9a2, { roughness: 1 }));
      disc.position.set(ip[0], igy + 0.14, ip[1]); disc.receiveShadow = true; disc.castShadow = true; group.add(disc);
      const rockA = stdMat(0xb9ae9a, { roughness: 0.95, flatShading: true }); const rockB = stdMat(0xa2977f, { roughness: 0.95, flatShading: true });
      for (let k = 0; k < 5; k++) {
        const a = k * 1.26 + 0.5; const rr2 = 0.2 + (k % 3) * 0.07;
        const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(rr2, 0), k % 2 ? rockA : rockB);
        rk.position.set(ip[0] + Math.cos(a) * 0.7, igy + 0.24 + rr2 * 0.4, ip[1] + Math.sin(a) * 0.7); rk.rotation.y = k; rk.castShadow = true; group.add(rk);
      }
      addPalm(ip[0], ip[1], 5.8, 6);
      addCircleCollider(ip[0], ip[1], 1.1);
    }

    // -- Coches aparcados en las plazas (azul, blanco y gris) --
    {
      const carFront = 2.06;
      const addCar = (s, color) => {
        const d = hs.bayWallD - 0.4 - carFront;
        const cp = F(s, d);
        const gy = relief.heightAt(cp[0], cp[1]);
        const g = new THREE.Group();
        g.position.set(cp[0], gy + 0.06, cp[1]);
        g.rotation.y = Math.atan2(hs.inx, hs.inz);
        const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.25 });
        const glass = stdMat(0x2b3743, { roughness: 0.22, metalness: 0.35 });
        const dark = stdMat(0x26292e, { roughness: 0.85 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.56, 4.1), paint); body.position.y = 0.64; body.castShadow = true; body.receiveShadow = true; g.add(body);
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 2.15), glass); cabin.position.set(0, 1.12, -0.18); cabin.castShadow = true; g.add(cabin);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.1, 2.24), paint); roof.position.set(0, 1.4, -0.18); roof.castShadow = true; g.add(roof);
        for (const sx of [-0.78, 0.78]) for (const pz of [0.86, -1.22]) {
          const pil = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.5, 0.12), paint); pil.position.set(sx, 1.12, pz); g.add(pil);
        }
        for (const sx of [-0.82, 0.82]) for (const pz of [1.3, -1.3]) {
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.22, 10), dark);
          wh.rotation.z = Math.PI / 2; wh.position.set(sx, 0.31, pz); wh.castShadow = true; g.add(wh);
        }
        const bumpF = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.16, 0.14), dark); bumpF.position.set(0, 0.42, 2.04); g.add(bumpF);
        const bumpR = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.16, 0.14), dark); bumpR.position.set(0, 0.42, -2.04); g.add(bumpR);
        const lampMatF = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xffe9b0, emissiveIntensity: 0.35, roughness: 0.3 });
        const lampMatR = new THREE.MeshStandardMaterial({ color: 0xc0352c, emissive: 0x8f1f18, emissiveIntensity: 0.35, roughness: 0.4 });
        for (const sx of [-0.55, 0.55]) {
          const lf = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.05), lampMatF); lf.position.set(sx, 0.74, 2.06); g.add(lf);
          const lr = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.05), lampMatR); lr.position.set(sx, 0.76, -2.06); g.add(lr);
        }
        group.add(g);
        // Colisión: rectángulo del coche
        const outX = hs.inz; const outZ = -hs.inx;
        const hw = 0.95; const hl2 = 2.16;
        addPolyCollider([
          [cp[0] + outX * hw + hs.inx * hl2, cp[1] + outZ * hw + hs.inz * hl2],
          [cp[0] - outX * hw + hs.inx * hl2, cp[1] - outZ * hw + hs.inz * hl2],
          [cp[0] - outX * hw - hs.inx * hl2, cp[1] - outZ * hw - hs.inz * hl2],
          [cp[0] + outX * hw - hs.inx * hl2, cp[1] + outZ * hw - hs.inz * hl2],
        ], 'car');
      };
      addCar(-3.8, 0x33507e);
      addCar(-1.2, 0xf1efe8);
      addCar(1.4, 0x8e949b);
    }

    // -- Detalles de la fachada norte del hotel: marcos azules, contrafuertes, zócalo y sillares --
    {
      const fg = new THREE.Group();
      const fp = F(0, 3.4);
      const gy0 = relief.heightAt(fp[0], fp[1]);
      fg.position.set(fp[0], gy0, fp[1]);
      fg.rotation.y = ryOut;
      fg.name = 'hotel_facade_north';
      // Marco azul celeste alrededor de cada ventana (como en la fachada real)
      const frameTex = canvasTex(256, 320, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#9cc4dc'; rr(ctx, 2, 2, w - 4, h - 4, 14); ctx.fill();
        ctx.fillStyle = '#88b6d2'; rr(ctx, 2, h - 26, w - 4, 24, 6); ctx.fill();
        ctx.strokeStyle = '#7ba9c6'; ctx.lineWidth = 5; rr(ctx, 4, 4, w - 8, h - 8, 12); ctx.stroke();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000'; rr(ctx, 22, 22, w - 44, h - 46, 4); ctx.fill();
      });
      const frameMat = new THREE.MeshStandardMaterial({ map: frameTex, transparent: true, alphaTest: 0.1, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -3 });
      const frameGeo = new THREE.PlaneGeometry(1.22, 1.6);
      const colsS = [-16.26, -13.58, -10.91, -8.24, -5.56, -2.89, -0.21, 2.46, 5.14, 7.81];
      const rowsY = [2.0, 4.85, 7.7];
      for (const cs of colsS) for (const ry2 of rowsY) {
        if (cs === 5.14 && ry2 === 4.85) continue;
        if (ry2 === 7.7) continue; // bloque norte de 2 plantas
        const fr = new THREE.Mesh(frameGeo, frameMat);
        fr.position.set(cs, ry2 - gy0, 0.036);
        fg.add(fr);
        const sill = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.07, 0.15), white);
        sill.position.set(cs, ry2 - gy0 - 0.82, 0.07); sill.castShadow = true; sill.receiveShadow = true; fg.add(sill);
        // Contraventanas azules plegadas a los lados (como en la fachada real)
        const shutterMat = stdMat(0x9cc4dc, { roughness: 0.7, metalness: 0.05 });
        for (const sx of [-1, 1]) {
          const sh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.5, 0.06), shutterMat);
          sh.position.set(cs + sx * 0.78, ry2 - gy0, 0.06);
          sh.rotation.y = sx * 0.18;
          sh.castShadow = true; sh.receiveShadow = true; fg.add(sh);
          // Lamas horizontales
          for (let k = 0; k < 6; k++) {
            const slat = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.07), shutterMat);
            slat.position.set(cs + sx * 0.78, ry2 - gy0 - 0.62 + k * 0.24, 0.09);
            slat.rotation.y = sx * 0.18;
            fg.add(slat);
          }
        }
      }
      // Contrafuertes blancos inclinados en la planta baja
      for (const bs of [-14.92, -9.58, -4.23, 1.13, 6.48]) {
        const p = F(bs, 3.4);
        const yb = relief.heightAt(p[0], p[1]) - gy0;
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 2.5, 0.5), white);
        body.position.set(bs, yb + 1.25, 0.25); body.castShadow = true; body.receiveShadow = true; fg.add(body);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.22, 0.82), white);
        cap.position.set(bs, yb + 2.52, 0.16); cap.rotation.x = 0.62; cap.castShadow = true; fg.add(cap);
      }
      // Zócalo de piedra claro en la base
      const plinthMat = stdMat(0xded6c8, { roughness: 0.95 });
      for (const [pc, pl2] of [[-13.0, 8.5], [-4.45, 8.5], [4.2, 9.0]]) {
        const p = F(pc, 3.4);
        const yb = relief.heightAt(p[0], p[1]) - gy0;
        const pl = new THREE.Mesh(new THREE.BoxGeometry(pl2, 0.55, 0.07), plinthMat);
        pl.position.set(pc, yb + 0.22, 0.035); pl.receiveShadow = true; fg.add(pl);
      }
      // Cornisa blanca que marca la azotea del bloque norte (2 plantas)
      {
        const corn = new THREE.Mesh(new THREE.BoxGeometry(26.0, 0.55, 0.35), white);
        corn.position.set(-4.25, 6.3 - gy0, 0.17); corn.castShadow = true; corn.receiveShadow = true; fg.add(corn);
        const lip = new THREE.Mesh(new THREE.BoxGeometry(26.4, 0.12, 0.15), white);
        lip.position.set(-4.25, 6.85 - gy0, 0.22); lip.castShadow = true; fg.add(lip);
      }
      group.add(fg);
    }

    // -- Hueco acristalado de dos plantas en el ala sur, junto al porche --
    {
      const gx = 13.0; const gd = 4.2;
      const gp = F(gx, gd);
      const gy = relief.heightAt(gp[0], gp[1]);
      const gg = new THREE.Group();
      gg.position.set(gp[0], gy, gp[1]);
      gg.rotation.y = Math.atan2(-hs.tx, -hs.tz);
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x2a3a42, roughness: 0.15, metalness: 0.35, transparent: true, opacity: 0.62, side: THREE.DoubleSide });
      const frameMat2 = white;
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.3, 0.25), frameMat2);
      plinth.position.set(0, 0.15, 0.04); plinth.castShadow = true; plinth.receiveShadow = true; gg.add(plinth);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.0, 5.0, 0.08), glassMat);
      glass.position.set(0, 2.5, 0.08); glass.castShadow = true; gg.add(glass);
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.12, 5.0, 0.1), white);
      mull.position.set(0, 2.5, 0.13); gg.add(mull);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.14, 0.16), frameMat2);
      topBar.position.set(0, 5.05, 0.1); gg.add(topBar);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.14, 0.16), frameMat2);
      botBar.position.set(0, 0.12, 0.1); gg.add(botBar);
      for (const sx of [-1, 1]) {
        const side = new THREE.Mesh(new THREE.BoxGeometry(0.14, 5.1, 0.16), frameMat2);
        side.position.set(sx * 1.0, 2.55, 0.1); gg.add(side);
      }
      // Trepadora en el borde izquierdo
      const climb = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.0, 0.15), stdMat(0x4f7a55, { roughness: 0.9, flatShading: true }));
      climb.position.set(-1.15, 2.5, -0.02); climb.castShadow = true; gg.add(climb);
      group.add(gg);
    }

    // -- Acceso asfaltado al patio desde la calle y tótem azul del hotel junto al ala sur --
    {
      const ay = (p) => [p[0], relief.heightAt(p[0], p[1]) + 0.05, p[1]];
      const a1 = setFromStreet(F(9.2, -6.0), 4.52); const a2 = setFromStreet(F(13.2, -8.0), 4.52);
      const a3 = F(13.2, -2.32); const a4 = F(9.2, -2.32);
      const apron = new THREE.Mesh(quadGeo(ay(a1), ay(a2), ay(a3), ay(a4)), stdMat(0x7b7d80, { roughness: 0.96, side: THREE.DoubleSide }));
      apron.receiveShadow = true; apron.name = 'hotel_apron'; group.add(apron);
      const tp = F(13.15, -4.85);
      const tg = new THREE.Group();
      tg.position.set(tp[0], relief.heightAt(tp[0], tp[1]), tp[1]);
      tg.rotation.y = ryOut; tg.name = 'hotel_totem';
      const pole2 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 3.1, 8), stdMat(0xf2f0ea, { roughness: 0.6 }));
      pole2.position.y = 1.55; pole2.castShadow = true; tg.add(pole2);
      const totTex = canvasTex(256, 384, (ctx, w, h) => {
        ctx.fillStyle = '#2e5f9e'; rr(ctx, 2, 2, w - 4, h - 4, 10); ctx.fill();
        ctx.strokeStyle = '#f4f7fb'; ctx.lineWidth = 5; rr(ctx, 8, 8, w - 16, h - 16, 8); ctx.stroke();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff'; ctx.font = '700 30px "Segoe UI", Arial, sans-serif'; ctx.fillText('SIRENIS', w / 2, 44);
        ctx.font = '900 58px "Segoe UI", Arial, sans-serif'; ctx.fillText('HOTEL', w / 2, 112);
        ctx.fillStyle = '#8fd0a4'; ctx.fillText('CLUB', w / 2, 178);
        ctx.fillStyle = '#ffffff'; ctx.fillText('SIESTA', w / 2, 244);
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, 288); ctx.lineTo(w - 40, 288); ctx.stroke();
        ctx.font = '600 24px "Segoe UI", Arial, sans-serif'; ctx.fillText('Puig d\'en Fita · Ibiza', w / 2, 326);
      });
      const totPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.17), new THREE.MeshStandardMaterial({ map: totTex, roughness: 0.55, side: THREE.DoubleSide }));
      totPanel.position.set(0, 2.12, 0.035); tg.add(totPanel);
      const posTex = canvasTex(256, 200, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfe3f2'); g.addColorStop(0.62, '#e8f4f4'); g.addColorStop(0.63, '#e9d3a8'); g.addColorStop(1, '#d9bc8a');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#c8553a'; ctx.beginPath(); ctx.arc(198, 40, 19, 0, 6.3); ctx.fill();
        ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(88, 172); ctx.quadraticCurveTo(74, 112, 96, 68); ctx.stroke();
        ctx.strokeStyle = '#3f7a4a'; ctx.lineWidth = 7;
        for (let k = 0; k < 7; k++) { const a = -2.6 + k * 0.62; ctx.beginPath(); ctx.moveTo(96, 68); ctx.quadraticCurveTo(96 + Math.cos(a) * 34, 54 + Math.sin(a) * 20, 96 + Math.cos(a) * 60, 64 + Math.sin(a) * 32); ctx.stroke(); }
        ctx.strokeStyle = '#2e5f9e'; ctx.lineWidth = 6; rr(ctx, 6, 6, w - 12, h - 12, 8); ctx.stroke();
      });
      const posPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.6), new THREE.MeshStandardMaterial({ map: posTex, roughness: 0.6, side: THREE.DoubleSide }));
      posPanel.position.set(0, 1.2, 0.035); tg.add(posPanel);
      group.add(tg);
      addCircleCollider(tp[0], tp[1], 0.16);
    }

    // -- Pino con alcorque redondo en la acera, junto al seto --
    {
      const pp0 = F(-2.6, -6.85);
      const py0 = relief.heightAt(pp0[0], pp0[1]);
      const ringMat = stdMat(0xd9d0bd, { roughness: 0.95, flatShading: true });
      const pit = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.92, 0.14, 14), ringMat);
      pit.position.set(pp0[0], py0 + 0.09, pp0[1]); pit.receiveShadow = true; pit.castShadow = true; group.add(pit);
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.15, 14), stdMat(0xb59a74, { roughness: 1 }));
      soil.position.set(pp0[0], py0 + 0.1, pp0[1]); soil.receiveShadow = true; group.add(soil);
      const bark = stdMat(0x8a6a4e, { roughness: 0.95, flatShading: true });
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.21, 5.6, 7), bark);
      trunk.position.set(pp0[0], py0 + 2.9, pp0[1]); trunk.rotation.z = 0.035; trunk.castShadow = true; group.add(trunk);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 4.2, 6), bark);
      top.position.set(pp0[0] + 0.22, py0 + 7.4, pp0[1] + 0.1); top.rotation.z = 0.07; top.rotation.x = -0.05; top.castShadow = true; group.add(top);
      const needles = [stdMat(0x4c7040, { roughness: 0.9, flatShading: true }), stdMat(0x587f49, { roughness: 0.9, flatShading: true })];
      const blobs = [[0.1, 7.5, 0.0, 1.75, 0.5, 0], [-1.2, 8.3, 0.5, 1.35, 0.42, 1], [1.25, 8.6, -0.4, 1.45, 0.44, 0], [0.2, 9.45, 0.2, 1.5, 0.46, 1], [0.6, 7.1, 0.9, 1.05, 0.4, 1], [-0.6, 7.0, -0.8, 0.95, 0.38, 0]];
      for (const [bx, by, bz, r, fy, mi] of blobs) {
        const c = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(r, 0), 0.16, 900 + Math.round(bx * 10)), needles[mi]);
        c.position.set(pp0[0] + bx, py0 + by, pp0[1] + bz); c.scale.y = fy; c.castShadow = true; group.add(c);
      }
      addCircleCollider(pp0[0], pp0[1], 0.3);
    }

    // -- Poste de madera con cables sobre la acera y cables que cruzan la calle --
    {
      const poleMat = stdMat(0x6d5a48, { roughness: 0.95, flatShading: true });
      const p1 = setFromStreet(F(-6.4, -6.9), 4.05);
      const p2 = setFromStreet(F(27.5, -15.6), 4.05);
      for (const pp of [p1, p2]) {
        const gy = relief.heightAt(pp[0], pp[1]);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 8.6, 7), poleMat);
        pole.position.set(pp[0], gy + 4.3, pp[1]); pole.castShadow = true; group.add(pole);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.08), poleMat);
        arm.position.set(pp[0], gy + 7.9, pp[1]); arm.rotation.y = ryOut; group.add(arm);
        addCircleCollider(pp[0], pp[1], 0.17);
      }
      const cableMat = new THREE.LineBasicMaterial({ color: 0x2b2b2b });
      const cable = (A, B, sag, n = 10) => {
        const pts = [];
        for (let i = 0; i <= n; i++) { const t = i / n; pts.push(new THREE.Vector3(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t - sag * 4 * t * (1 - t), A[2] + (B[2] - A[2]) * t)); }
        group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cableMat));
      };
      const g1 = relief.heightAt(p1[0], p1[1]); const g2 = relief.heightAt(p2[0], p2[1]);
      for (const dy of [0, -0.35]) cable([p1[0] + hs.inx * 0.5, g1 + 7.9 + dy, p1[1] + hs.inz * 0.5], [p2[0] + hs.inx * 0.5, g2 + 7.9 + dy, p2[1] + hs.inz * 0.5], 1.5);
      cable([p1[0], g1 + 7.8, p1[1]], [p1[0] - hs.inx * 9.6, 6.4, p1[1] - hs.inz * 9.6], 0.8);
      cable([p1[0], g1 + 7.4, p1[1]], [p1[0] - hs.inx * 10.4 + hs.tx * 3, 6.6, p1[1] - hs.inz * 10.4 + hs.tz * 3], 0.9);
    }

    // -- Edificio de enfrente (bloque salmón de 2 plantas): galería acristalada con barrotes
    // blancos, terraza con barandilla metálica, aires acondicionados y macetas --
    if (oppSite) {
      const mRoads = (features.roads || []).filter((r) => /margalides/i.test(r.name || '') && r.width >= 4.2);
      const nearRoad = (x, z) => {
        let bx = 0; let bz = 0; let bd = Infinity;
        for (const r of mRoads) for (let i = 0; i < r.pts.length - 1; i++) {
          const a = r.pts[i]; const b = r.pts[i + 1];
          const dx = b[0] - a[0]; const dz = b[1] - a[1]; const L2 = dx * dx + dz * dz || 1;
          let t = ((x - a[0]) * dx + (z - a[1]) * dz) / L2; t = Math.max(0, Math.min(1, t));
          const qx = a[0] + dx * t; const qz = a[1] + dz * t;
          const d = Math.hypot(x - qx, z - qz);
          if (d < bd) { bd = d; bx = qx; bz = qz; }
        }
        return { x: bx, z: bz, d: bd };
      };
      const galleryTex = canvasTex(256, 200, (ctx, w, h) => {
        ctx.fillStyle = '#f3f1ea'; ctx.fillRect(0, 0, w, h);
        for (let k = 0; k < 3; k++) {
          const x0 = 10 + k * 80;
          ctx.fillStyle = '#aebfc6'; ctx.fillRect(x0, 14, 66, h - 26);
          const g = ctx.createLinearGradient(x0, 14, x0 + 66, h - 12);
          g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(0.5, 'rgba(255,255,255,0.05)'); g.addColorStop(1, 'rgba(40,60,70,0.25)');
          ctx.fillStyle = g; ctx.fillRect(x0, 14, 66, h - 26);
          if (k !== 1) { ctx.fillStyle = '#eef0ee'; ctx.fillRect(x0, 14, 66, 46 + k * 14); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x0, 14 + 46 + k * 14, 66, 4); }
          ctx.strokeStyle = '#d9d7cf'; ctx.lineWidth = 3; ctx.strokeRect(x0 + 1.5, 15.5, 63, h - 29);
        }
      }, true);
      galleryTex.wrapS = THREE.RepeatWrapping; galleryTex.needsUpdate = true;
      const terraceTex = canvasTex(256, 200, (ctx, w, h) => {
        ctx.fillStyle = '#f4f2ec'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#b3c6cd'; ctx.fillRect(12, 12, w - 24, h - 24);
        const g = ctx.createLinearGradient(0, 12, w, h - 12);
        g.addColorStop(0, 'rgba(255,255,255,0.45)'); g.addColorStop(0.55, 'rgba(255,255,255,0.04)'); g.addColorStop(1, 'rgba(50,70,80,0.22)');
        ctx.fillStyle = g; ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#f1f2ee'; ctx.fillRect(12, 12, w - 24, 62);
        ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(12, 74, w - 24, 4);
        ctx.fillStyle = '#e3e1d9'; ctx.fillRect(w / 2 - 3, 12, 6, h - 24);
        ctx.strokeStyle = '#cfcdc5'; ctx.lineWidth = 3; ctx.strokeRect(13.5, 13.5, w - 27, h - 27);
      }, true);
      terraceTex.wrapS = THREE.RepeatWrapping; terraceTex.needsUpdate = true;
      const oppWhiteBars = []; const oppRailBars = [];
      const addGalleryEdge = (a, b, nx, nz, len, roadD) => {
        const mx = (a[0] + b[0]) / 2; const mz = (a[1] + b[1]) / 2;
        const ry = Math.atan2(nx, nz);
        const gy = relief.heightAt(mx, mz);
        // Franja de acera de ladrillo entre la acera pública y la fachada
        {
          const reach = Math.max(0.5, (roadD || 6.6) - 4.58);
          const A2 = [a[0] + nx * (reach / 2), a[1] + nz * (reach / 2)];
          const B2 = [b[0] + nx * (reach / 2), b[1] + nz * (reach / 2)];
          const g = ribbonGeometry([A2, B2], reach + 0.06, relief, 0.05, 3);
          if (g) {
            const pt2 = ribbonMats.sidewalk.map.clone(); pt2.repeat.set(1, Math.max(0.05, reach / 9.14)); pt2.needsUpdate = true;
            const ap2 = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: pt2, roughness: 0.95 }));
            ap2.receiveShadow = true; ap2.name = 'opp_pavement'; group.add(ap2);
          }
        }
        const eg = new THREE.Group();
        eg.position.set(mx, gy, mz); eg.rotation.y = ry; eg.name = 'opp_gallery';
        const addBox = (sx, sy, sz, x, y, z, mat, shadow = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; eg.add(m); return m; };
        // Zócalo salmón más oscuro
        addBox(len, 0.28, 0.06, 0, 0.14, 0.04, stdMat(0xd8957b, { roughness: 0.95 }), false);
        // Galería acristalada de la planta baja
        const g1t = galleryTex.clone(); g1t.repeat.set(Math.max(1, Math.round(len / 2.25)), 1); g1t.needsUpdate = true;
        const gal = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.68), new THREE.MeshStandardMaterial({ map: g1t, roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
        gal.position.set(0, 0.94 + 0.84, 0.052); eg.add(gal);
        // Barrotes verticales blancos delante de la galería
        for (let x = -len / 2 + 0.16; x <= len / 2 - 0.12; x += 0.3) oppWhiteBars.push({ x: mx + nz * x + nx * 0.11, y: gy + 1.78, z: mz - nx * x + nz * 0.11, ry, sx: 0.03, sy: 1.66, sz: 0.03 });
        // Losa volada: suelo de la terraza
        addBox(len, 0.14, 0.36, 0, 2.66, 0.13, stdMat(0xedc7b2, { roughness: 0.95 }));
        // Ventanales blancos de la terraza
        const g2t = terraceTex.clone(); g2t.repeat.set(Math.max(1, Math.round(len / 2.25)), 1); g2t.needsUpdate = true;
        const ter = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.2), new THREE.MeshStandardMaterial({ map: g2t, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
        ter.position.set(0, 2.76 + 1.1, 0.05); eg.add(ter);
        // Barandilla metálica de la terraza
        addBox(len, 0.05, 0.05, 0, 3.74, 0.29, stdMat(0x3b3430, { roughness: 0.6, metalness: 0.3 }), false);
        addBox(len, 0.04, 0.04, 0, 2.77, 0.29, stdMat(0x3b3430, { roughness: 0.6, metalness: 0.3 }), false);
        for (let x = -len / 2 + 0.1; x <= len / 2 - 0.06; x += 0.14) oppRailBars.push({ x: mx + nz * x + nx * 0.29, y: gy + 3.25, z: mz - nx * x + nz * 0.29, ry, sx: 0.022, sy: 0.94, sz: 0.022 });
        // Cornisa superior
        addBox(len, 0.18, 0.2, 0, oppSite.topY - gy - 0.12, 0.09, stdMat(0xf0c2aa, { roughness: 0.95 }));
        // Aparatos de aire acondicionado sobre la cornisa
        const nAC = Math.max(0, Math.floor(len / 6.2));
        for (let k = 0; k < nAC; k++) {
          const ax = -len / 2 + (k + 0.5) * (len / nAC) + ((k % 2) ? -0.6 : 0.4);
          if (ax < -len / 2 + 0.75 || ax > len / 2 - 0.75) continue;
          const bx3 = mx + nz * ax + nx * 0.22; const bz3 = mz - nx * ax + nz * 0.22;
          const acg = new THREE.Group(); acg.position.set(bx3, gy + 2.73 + 0.34, bz3); acg.rotation.y = ry;
          const ac = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.56, 0.32), stdMat(0xf1f0ea, { roughness: 0.7 })); ac.castShadow = true; acg.add(ac);
          const fan = new THREE.Mesh(new THREE.CircleGeometry(0.2, 12), stdMat(0x4d5257, { roughness: 0.6 })); fan.position.set(-0.14, 0, 0.165); acg.add(fan);
          const grille = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.5), stdMat(0xdedcd4, { roughness: 0.8 })); grille.position.set(0.2, 0, 0.165); acg.add(grille);
          group.add(acg);
        }
        // Macetas con flores en la terraza
        const nPot = Math.max(1, Math.floor(len / 4.5));
        for (let k = 0; k < nPot; k++) {
          const fx = -len / 2 + (k + 0.62) * (len / nPot);
          if (fx > len / 2 - 0.35) continue;
          const ppx = mx + nz * fx + nx * 0.24; const ppz = mz - nx * fx + nz * 0.24;
          const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.28, 7), stdMat(0xb5674a, { roughness: 0.9 }));
          pot.position.set(ppx, gy + 2.73 + 0.14, ppz); pot.castShadow = true; group.add(pot);
          const fl = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(0.26, 0), 0.15, 950 + k * 7 + Math.round(len)), stdMat(k % 2 ? 0xd6476e : 0xe46d8e, { roughness: 0.85, flatShading: true }));
          fl.position.set(ppx, gy + 2.73 + 0.42, ppz); fl.scale.y = 0.8; fl.castShadow = true; group.add(fl);
        }
        group.add(eg);
      };
      // Recorre las aristas del edificio que miran a la calle y monta la galería
      for (let i = 0; i < oppSite.ring.length; i++) {
        const a = oppSite.ring[i]; const b = oppSite.ring[(i + 1) % oppSite.ring.length];
        const ex = b[0] - a[0]; const ez = b[1] - a[1]; const len = Math.hypot(ex, ez);
        if (len < 3.0) continue;
        let nx = ez / len; let nz = -ex / len;
        const mx = (a[0] + b[0]) / 2; const mz = (a[1] + b[1]) / 2;
        if (pointInRing(mx + nx * 0.3, mz + nz * 0.3, oppSite.ring)) { nx = -nx; nz = -nz; }
        const q = nearRoad(mx, mz);
        if (!q || q.d > 13) continue;
        const tx2 = q.x - mx; const tz2 = q.z - mz; const tl2 = Math.hypot(tx2, tz2) || 1;
        if ((nx * tx2 + nz * tz2) / tl2 < 0.45) continue;
        const chunks = Math.max(1, Math.round(len / 8.5));
        for (let k = 0; k < chunks; k++) {
          const t0 = k / chunks; const t1 = (k + 1) / chunks;
          addGalleryEdge([a[0] + ex * t0, a[1] + ez * t0], [a[0] + ex * t1, a[1] + ez * t1], nx, nz, len / chunks, q.d);
        }
      }
      if (oppWhiteBars.length) { const m = instancedFromList(unitBox, stdMat(0xf4f2ea, { roughness: 0.8 }), oppWhiteBars, true, false); if (m) { m.name = 'opp_gallery_bars'; group.add(m); } }
      if (oppRailBars.length) { const m = instancedFromList(unitBox, stdMat(0x3b3430, { roughness: 0.6, metalness: 0.3 }), oppRailBars, true, false); if (m) { m.name = 'opp_terrace_rails'; group.add(m); } }
      // Jardín con balaustrada blanca, palmeras y buganvilla frente al bloque
      {
        const balPts = [setFromStreet(F(-10.5, -15.0), 4.8), setFromStreet(F(-6.5, -15.2), 4.8), setFromStreet(F(-2.6, -14.0), 4.8)];
        const balMat = stdMat(0xf6f3ea, { roughness: 0.9 });
        const posts = []; const balusters = [];
        for (let k = 0; k < balPts.length - 1; k++) {
          const a = balPts[k]; const b2 = balPts[k + 1];
          const dx = b2[0] - a[0]; const dz = b2[1] - a[1]; const ln = Math.hypot(dx, dz);
          const ry = Math.atan2(dx, dz);
          const mx = (a[0] + b2[0]) / 2; const mz = (a[1] + b2[1]) / 2;
          const gy = relief.heightAt(mx, mz);
          const base = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, ln), balMat); base.position.set(mx, gy + 0.13, mz); base.rotation.y = ry; base.castShadow = true; base.receiveShadow = true; group.add(base);
          const hand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, ln + 0.1), balMat); hand.position.set(mx, gy + 1.06, mz); hand.rotation.y = ry; hand.castShadow = true; group.add(hand);
          const nB = Math.floor(ln / 0.19);
          for (let i = 0; i < nB; i++) { const t = (i + 0.5) / nB; const px = a[0] + dx * t; const pz = a[1] + dz * t; balusters.push({ x: px, y: gy + 0.62, z: pz, ry, sx: 0.075, sy: 0.62, sz: 0.075 }); }
          const nP = Math.max(1, Math.round(ln / 2.4));
          for (let i = 0; i <= nP; i++) { const t = i / nP; const px = a[0] + dx * t; const pz = a[1] + dz * t; posts.push({ x: px, y: relief.heightAt(px, pz) + 0.6, z: pz, ry, sx: 0.34, sy: 1.2, sz: 0.34 }); }
        }
        const bm = instancedFromList(unitBox, balMat, balusters, true, true); if (bm) { bm.name = 'balustrade_balusters'; group.add(bm); }
        const pm = instancedFromList(unitBox, balMat, posts, true, true); if (pm) { pm.name = 'balustrade_posts'; group.add(pm); }
        for (const p of posts) { const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.42), balMat); cap.position.set(p.x, p.y + 0.64, p.z); cap.castShadow = true; group.add(cap); }
        addSegCollider(balPts, 0.2);
        const g1 = setFromStreet(F(-8.6, -15.2), 6.0); addPalm(g1[0], g1[1], 9.2, 11);
        const g2 = setFromStreet(F(-4.6, -14.6), 6.2); addPalm(g2[0], g2[1], 7.4, 12);
        const g3 = setFromStreet(F(-12.6, -15.4), 6.1); addPalm(g3[0], g3[1], 8.2, 13);
        const bg = setFromStreet(F(-3.4, -14.4), 5.5); addOleander(bg[0], bg[1], 0.95, 0xd2457a, 31);
        const bg2 = setFromStreet(F(-9.9, -14.6), 5.5); addOleander(bg2[0], bg2[1], 0.8, 0xda5f86, 32);
      }
    }

    // -- Árbol frondoso en el lado de enfrente (según Street View) --
    {
      const tp = setFromStreet(F(18, -16), 6.0);
      const gy = relief.heightAt(tp[0], tp[1]);
      const g = new THREE.Group(); g.position.set(tp[0], gy, tp[1]);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 4.2, 7), stdMat(0x6b4f33, { roughness: 0.95, flatShading: true }));
      trunk.position.y = 2.1; trunk.castShadow = true; g.add(trunk);
      const canopy = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(2.6, 1), 0.35, 777), stdMat(0x4f7a45, { roughness: 0.9, flatShading: true }));
      canopy.position.y = 5.6; canopy.scale.set(1.15, 0.85, 1.15); canopy.castShadow = true; canopy.receiveShadow = true; g.add(canopy);
      const canopy2 = new THREE.Mesh(jitterGeo(new THREE.IcosahedronGeometry(1.9, 1), 0.3, 781), stdMat(0x5a8a4f, { roughness: 0.9, flatShading: true }));
      canopy2.position.set(0.9, 6.2, -0.6); canopy2.castShadow = true; g.add(canopy2);
      group.add(g);
      addCircleCollider(tp[0], tp[1], 0.4);
    }

    // -- Furgoneta comercial GESCOM aparcada en el lado de enfrente (según Street View) --
    {
      const cp = setFromStreet(F(27, -17), 4.5);
      const gy = relief.heightAt(cp[0], cp[1]);
      const g = new THREE.Group(); g.position.set(cp[0], gy + 0.06, cp[1]);
      g.rotation.y = Math.atan2(hs.inx, hs.inz);
      const dark = stdMat(0x3a3d42, { roughness: 0.6, metalness: 0.25 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.5, 4.6), dark); body.position.y = 0.85; body.castShadow = true; body.receiveShadow = true; g.add(body);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.9, 1.9), dark); cabin.position.set(0, 1.95, 1.6); cabin.castShadow = true; g.add(cabin);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.08, 4.65), dark); roof.position.y = 1.62; roof.castShadow = true; g.add(roof);
      const wh = stdMat(0x26292e, { roughness: 0.85 });
      for (const sx of [-0.92, 0.92]) for (const pz of [1.6, -1.6]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 10), wh);
        w.rotation.z = Math.PI / 2; w.position.set(sx, 0.3, pz); w.castShadow = true; g.add(w);
      }
      // Rótulo GESCOM en el lateral
      const brandTex = canvasTex(256, 96, (ctx, w, h) => {
        ctx.fillStyle = '#f2efe6'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2a3a5a'; ctx.font = '900 46px ui-rounded, "Segoe UI", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('GESCOM', w / 2, h / 2);
      });
      const brand = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.9), new THREE.MeshStandardMaterial({ map: brandTex, roughness: 0.6, side: THREE.DoubleSide }));
      brand.position.set(0.96, 1.0, 0.2); brand.rotation.y = Math.PI / 2; g.add(brand);
      group.add(g);
      const outX = hs.inz; const outZ = -hs.inx;
      const hw = 1.05; const hl2 = 2.4;
      const cx = cp[0]; const cz = cp[1];
      addPolyCollider([
        [cx + outX * hw + hs.inx * hl2, cz + outZ * hw + hs.inz * hl2],
        [cx - outX * hw + hs.inx * hl2, cz - outZ * hw + hs.inz * hl2],
        [cx - outX * hw - hs.inx * hl2, cz - outZ * hw - hs.inz * hl2],
        [cx + outX * hw - hs.inx * hl2, cz + outZ * hw - hs.inz * hl2],
      ], 'car');
    }

    // -- Señales azules de nombre de calle sobre postes (según Street View) --
    {
      const makeSign = (s, d) => {
        const p = setFromStreet(F(s, d), 4.7);
        const gy = relief.heightAt(p[0], p[1]);
        const g = new THREE.Group(); g.position.set(p[0], gy, p[1]); g.name = 'street_name_sign';
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.6, 8), stdMat(0xc6ccd2, { roughness: 0.6, metalness: 0.3 }));
        pole.position.y = 1.3; pole.castShadow = true; g.add(pole);
        const signTex = canvasTex(256, 96, (ctx, w, h) => {
          ctx.fillStyle = '#2e5f9e'; rr(ctx, 2, 2, w - 4, h - 4, 8); ctx.fill();
          ctx.fillStyle = '#ffffff'; ctx.font = '700 30px ui-rounded, "Segoe UI", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('Carrer de les', w / 2, h / 2 - 14);
          ctx.fillText('Margalides', w / 2, h / 2 + 14);
        });
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.32), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6, side: THREE.DoubleSide }));
        sign.position.set(0, 2.4, 0.06); sign.castShadow = true; g.add(sign);
        group.add(g);
      };
      makeSign(23.5, -19.5);
      makeSign(-12.5, -15.8);
    }

    // -- Carretera: línea amarilla en el bordillo del hotel, plazas de aparcamiento pintadas
    // en el lado de enfrente, paso de cebra, tapas de registro y rejillas --
    {
      const mRoads = (features.roads || []).filter((r) => /margalides/i.test(r.name || '') && r.width >= 4.2);
      const whitePaintMat = stdMat(0xf2efe6, { roughness: 0.88, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
      const yellowPaintMat = stdMat(0xe2ae2e, { roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
      // pintar tiras y separadores de plazas no validados todavía vs Street View 250 — los aplico solo cuando el par lo confirme
      const paintStrip = (pts, width, lift, mat) => {
        if (pts.length < 2) return;
        const g = ribbonGeometry(pts, width, relief, lift, 3);
        if (!g) return;
        const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.name = 'road_paint'; group.add(m);
      };
      const snapRoad = (x, z) => {
        let best = null; let bd = Infinity;
        for (const r of mRoads) for (let i = 0; i < r.pts.length - 1; i++) {
          const a = r.pts[i]; const b = r.pts[i + 1];
          const dx = b[0] - a[0]; const dz = b[1] - a[1]; const L2 = dx * dx + dz * dz || 1;
          let t = ((x - a[0]) * dx + (z - a[1]) * dz) / L2; t = Math.max(0, Math.min(1, t));
          const qx = a[0] + dx * t; const qz = a[1] + dz * t;
          const d = Math.hypot(x - qx, z - qz);
          if (d < bd) { bd = d; const l = Math.sqrt(L2); best = { x: qx, z: qz, ux: dx / l, uz: dz / l, half: r.width / 2, d }; }
        }
        return best;
      };
      const nearE = (x, z) => Math.hypot(x - hotelEntrance.x, z - hotelEntrance.z) < 62;
      // Línea amarilla continua en el bordillo del hotel y línea blanca de plazas en el lado opuesto
      for (const [offset, lift, mat, sideHotel] of [[-0.2, 0.072, yellowPaintMat, true], [0.66, 0.072, whitePaintMat, false]]) {
        for (const r of mRoads) {
          const pts = r.pts; const half = r.width / 2;
          let run = [];
          const flush = () => { if (run.length > 1) paintStrip(run, 0.13, lift, mat); run = []; };
          for (let i = 0; i < pts.length; i++) {
            const p0 = pts[Math.max(0, i - 1)]; const p1 = pts[Math.min(pts.length - 1, i + 1)];
            let ux = p1[0] - p0[0]; let uz = p1[1] - p0[1]; const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul;
            const nx = uz; const nz = -ux;
            let off;
            if (sideHotel) {
              const c1 = [pts[i][0] + nx * (half + offset), pts[i][1] + nz * (half + offset)];
              const c2 = [pts[i][0] - nx * (half + offset), pts[i][1] - nz * (half + offset)];
              off = Math.hypot(c1[0] - hotelEntrance.x, c1[1] - hotelEntrance.z) < Math.hypot(c2[0] - hotelEntrance.x, c2[1] - hotelEntrance.z) ? c1 : c2;
            } else {
              const c1 = [pts[i][0] + nx * offset, pts[i][1] + nz * offset];
              const c2 = [pts[i][0] - nx * offset, pts[i][1] - nz * offset];
              off = Math.hypot(c1[0] - hotelEntrance.x, c1[1] - hotelEntrance.z) > Math.hypot(c2[0] - hotelEntrance.x, c2[1] - hotelEntrance.z) ? c1 : c2;
            }
            if (!nearE(pts[i][0], pts[i][1])) { flush(); continue; }
            run.push(off);
          }
          flush();
        }
      }
      // Separadores de plazas de aparcamiento (líneas blancas perpendiculares) en el lado de enfrente
      for (const r of mRoads) {
        const pts = r.pts; const half = r.width / 2;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i]; const b = pts[i + 1];
          const dx = b[0] - a[0]; const dz = b[1] - a[1]; const len = Math.hypot(dx, dz);
          if (len < 3) continue;
          const ux = dx / len; const uz = dz / len;
          let nx = uz; let nz = -ux;
          const mx = (a[0] + b[0]) / 2; const mz = (a[1] + b[1]) / 2;
          const dp = Math.hypot(mx + nx * 2 - hotelEntrance.x, mz + nz * 2 - hotelEntrance.z);
          const dm = Math.hypot(mx - nx * 2 - hotelEntrance.x, mz - nz * 2 - hotelEntrance.z);
          if (dp < dm) { nx = -nx; nz = -nz; }
          if (!nearE(mx, mz)) continue;
          for (let t = 2.2; t < len - 1.0; t += 5.3) {
            const px = a[0] + ux * t; const pz = a[1] + uz * t;
            paintStrip([[px + nx * 0.66, pz + nz * 0.66], [px + nx * (half - 0.18), pz + nz * (half - 0.18)]], 0.12, 0.072, whitePaintMat);
          }
        }
      }
      // Paso de cebra en el tramo sur
      {
        const zq = snapRoad(F(30.6, -16.0)[0], F(30.6, -16.0)[1]);
        if (zq) {
          for (const off of [-2.25, -1.35, -0.45, 0.45, 1.35, 2.25]) {
            const cx = zq.x + zq.uz * off; const cz = zq.z - zq.ux * off;
            paintStrip([[cx - zq.ux * 1.35, cz - zq.uz * 1.35], [cx + zq.ux * 1.35, cz + zq.uz * 1.35]], 0.5, 0.077, whitePaintMat);
          }
        }
      }
      // Tapas de registro en el asfalto y rejillas junto al bordillo
      const roadY = (x, z) => relief.heightAt(x, z) + 0.069;
      for (const [dn, lat] of [[0.7, 0.3], [-0.6, -0.2], [0.4, 0.25]]) {
        const zq = snapRoad(F(dn * 20 + 3, -10.4)[0], F(dn * 20 + 3, -10.4)[1]);
        if (!zq) continue;
        const disc = new THREE.Mesh(new THREE.CircleGeometry(0.33, 14), stdMat(0x4b4d51, { roughness: 0.7, metalness: 0.3 }));
        disc.rotation.x = -Math.PI / 2;
        disc.position.set(zq.x + zq.uz * lat, roadY(zq.x, zq.z), zq.z - zq.ux * lat); group.add(disc);
      }
      for (const fs2 of [6.5, 21.0, 37.5]) {
        const zq = snapRoad(F(fs2, -10.3)[0], F(fs2, -10.3)[1]);
        if (!zq) continue;
        let nx = zq.uz; let nz = -zq.ux;
        const dPlus = Math.hypot(zq.x + nx * 2 - hotelEntrance.x, zq.z + nz * 2 - hotelEntrance.z);
        const dMinus = Math.hypot(zq.x - nx * 2 - hotelEntrance.x, zq.z - nz * 2 - hotelEntrance.z);
        if (dMinus < dPlus) { nx = -nx; nz = -nz; }
        const grate = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.012, 0.72), stdMat(0x34363b, { roughness: 0.7, metalness: 0.3 }));
        grate.position.set(zq.x + nx * (zq.half - 0.34), roadY(zq.x, zq.z), zq.z + nz * (zq.half - 0.34));
        grate.rotation.y = Math.atan2(zq.ux, zq.uz); group.add(grate);
      }
      // Tapa cuadrada de servicios en la acera, junto al seto
      {
        const p = setFromStreet(F(-0.6, -6.6), 3.5);
        const cover = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.014, 0.56), stdMat(0x746c60, { roughness: 0.8, metalness: 0.2 }));
        cover.position.set(p[0], relief.heightAt(p[0], p[1]) + 0.036, p[1]); cover.rotation.y = ryOut; cover.receiveShadow = true; group.add(cover);
      }
    }

    // -- Coches aparcados en las plazas del lado de enfrente y señales redondas azules --
    {
      const mRoads = (features.roads || []).filter((r) => /margalides/i.test(r.name || '') && r.width >= 4.2);
      const snapRoad = (x, z) => {
        let best = null; let bd = Infinity;
        for (const r of mRoads) for (let i = 0; i < r.pts.length - 1; i++) {
          const a = r.pts[i]; const b = r.pts[i + 1];
          const dx = b[0] - a[0]; const dz = b[1] - a[1]; const L2 = dx * dx + dz * dz || 1;
          let t = ((x - a[0]) * dx + (z - a[1]) * dz) / L2; t = Math.max(0, Math.min(1, t));
          const qx = a[0] + dx * t; const qz = a[1] + dz * t;
          const d = Math.hypot(x - qx, z - qz);
          if (d < bd) { bd = d; const l = Math.sqrt(L2); best = { x: qx, z: qz, ux: dx / l, uz: dz / l }; }
        }
        return best;
      };
      const addRoadCar = (fS, fD, color, kind) => {
        const tgt = F(fS, fD);
        const q = snapRoad(tgt[0], tgt[1]);
        if (!q) return;
        let nx = q.uz; let nz = -q.ux;
        const dp = Math.hypot(q.x + nx * 2 - hotelEntrance.x, q.z + nz * 2 - hotelEntrance.z);
        const dm = Math.hypot(q.x - nx * 2 - hotelEntrance.x, q.z - nz * 2 - hotelEntrance.z);
        if (dp < dm) { nx = -nx; nz = -nz; }
        const cx = q.x + nx * 1.68; const cz = q.z + nz * 1.68;
        const gy = relief.heightAt(cx, cz);
        const g = new THREE.Group();
        g.position.set(cx, gy + 0.07, cz);
        g.rotation.y = Math.atan2(q.ux, q.uz);
        const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.25 });
        const glass = stdMat(0x2b3743, { roughness: 0.22, metalness: 0.35 });
        const dark = stdMat(0x26292e, { roughness: 0.85 });
        let W = 1.76; let L = 4.2;
        if (kind === 'van') {
          W = 1.95; L = 4.95;
          const body = new THREE.Mesh(new THREE.BoxGeometry(W, 0.9, L), paint); body.position.y = 0.85; body.castShadow = true; g.add(body);
          const box = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.86, L - 1.55), paint); box.position.set(0, 1.7, -0.72); box.castShadow = true; g.add(box);
          const ws = new THREE.Mesh(new THREE.BoxGeometry(W - 0.18, 0.52, 0.08), glass); ws.position.set(0, 1.58, 1.44); ws.rotation.x = -0.32; g.add(ws);
          for (const sx of [-(W / 2 - 0.01), W / 2 - 0.01]) { const sw = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.85), glass); sw.position.set(sx, 1.62, 1.05); g.add(sw); }
          for (const sx of [-(W / 2 - 0.06), W / 2 - 0.06]) for (const pz of [1.55, -1.6]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10), dark); wh.rotation.z = Math.PI / 2; wh.position.set(sx, 0.34, pz); wh.castShadow = true; g.add(wh); }
        } else {
          const hatch = kind === 'hatch';
          const bodyH = hatch ? 0.62 : 0.56; const cabL = hatch ? 2.2 : 2.05; const cabZ = hatch ? -0.22 : -0.08;
          W = hatch ? 1.72 : 1.76; L = hatch ? 3.9 : 4.15;
          const body = new THREE.Mesh(new THREE.BoxGeometry(W, bodyH, L), paint); body.position.y = bodyH / 2 + 0.34; body.castShadow = true; g.add(body);
          const cabin = new THREE.Mesh(new THREE.BoxGeometry(W - 0.16, 0.5, cabL), glass); cabin.position.set(0, bodyH + 0.55, cabZ); cabin.castShadow = true; g.add(cabin);
          const roof = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.09, cabL + 0.1), paint); roof.position.set(0, bodyH + 0.83, cabZ); roof.castShadow = true; g.add(roof);
          for (const sx of [-(W / 2 - 0.02), W / 2 - 0.02]) for (const pz of [cabL / 2 + cabZ - 0.05, -cabL / 2 + cabZ + 0.05]) { const pil = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.1), paint); pil.position.set(sx, bodyH + 0.55, pz); g.add(pil); }
          for (const sx of [-(W / 2 - 0.06), W / 2 - 0.06]) for (const pz of [L * 0.31, -L * 0.31]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 10), dark); wh.rotation.z = Math.PI / 2; wh.position.set(sx, 0.3, pz); wh.castShadow = true; g.add(wh); }
        }
        const bf = new THREE.Mesh(new THREE.BoxGeometry(W, 0.16, 0.14), dark); bf.position.set(0, 0.42, L / 2); g.add(bf);
        const br = new THREE.Mesh(new THREE.BoxGeometry(W, 0.16, 0.14), dark); br.position.set(0, 0.42, -L / 2); g.add(br);
        const lampF = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xffe9b0, emissiveIntensity: 0.35, roughness: 0.3 });
        const lampR = new THREE.MeshStandardMaterial({ color: 0xc0352c, emissive: 0x8f1f18, emissiveIntensity: 0.35, roughness: 0.4 });
        for (const sx of [-0.55, 0.55]) {
          const lf = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.05), lampF); lf.position.set(sx, 0.74, L / 2 + 0.06); g.add(lf);
          const lr = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.05), lampR); lr.position.set(sx, 0.76, -L / 2 - 0.06); g.add(lr);
        }
        g.name = 'street_car'; group.add(g);
        const hw = W / 2 + 0.06; const hl2 = L / 2 + 0.05;
        addPolyCollider([
          [cx + nx * hw + q.ux * hl2, cz + nz * hw + q.uz * hl2],
          [cx - nx * hw + q.ux * hl2, cz - nz * hw + q.uz * hl2],
          [cx - nx * hw - q.ux * hl2, cz - nz * hw - q.uz * hl2],
          [cx + nx * hw - q.ux * hl2, cz + nz * hw - q.uz * hl2],
        ], 'car');
      };
      addRoadCar(-9.0, -12.6, 0xb9bdc2, 'van');
      addRoadCar(-14.8, -12.3, 0xb43a30, 'hatch');
      addRoadCar(-20.4, -12.1, 0x7f858c, 'sedan');
      addRoadCar(27.5, -17.2, 0xeeeeea, 'van');
      addRoadCar(33.8, -18.4, 0x3f444a, 'hatch');
      // Señal redonda azul de paso por la derecha y otra vista de espaldas en la curva
      const signPost = (p, drawBack) => {
        const gy = relief.heightAt(p[0], p[1]);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 2.6, 7), stdMat(0x9aa1a8, { roughness: 0.5, metalness: 0.4 }));
        pole.position.set(p[0], gy + 1.3, p[1]); pole.castShadow = true; group.add(pole);
        let tex;
        if (drawBack) {
          tex = canvasTex(128, 128, (ctx, w, h) => { ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#8f969c'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 56, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#6f767c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(w / 2, h / 2, 52, 0, 6.3); ctx.stroke(); });
        } else {
          tex = canvasTex(128, 128, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#2e62b0'; ctx.beginPath(); ctx.arc(w / 2, h / 2, 58, 0, 6.3); ctx.fill();
            ctx.strokeStyle = '#f4f7fb'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(w / 2, h / 2, 54, 0, 6.3); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 12; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(40, 40); ctx.lineTo(86, 86); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(98, 98); ctx.lineTo(66, 92); ctx.lineTo(92, 66); ctx.closePath(); ctx.fill();
          });
        }
        const panel = new THREE.Mesh(new THREE.CircleGeometry(0.33, 18), new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.2, roughness: 0.6, side: THREE.DoubleSide }));
        panel.position.set(p[0], gy + 2.55, p[1]); panel.rotation.y = ryOut + (drawBack ? 2.4 : 0); group.add(panel);
        addCircleCollider(p[0], p[1], 0.1);
      };
      signPost(setFromStreet(F(23.5, -19.5), 4.7), false);
      signPost(setFromStreet(F(-12.5, -15.8), 4.7), true);
    }

    // -- Nombre de la calle pintado en el asfalto, en los dos sentidos, como en la realidad --
    {
      const paintMat = (tex) => new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
      const paintQuad = (cS, cD, ux, uz, seed) => {
        const c = F(cS, cD);
        const rx = -uz; const rz = ux;
        const pt = (x, y) => {
          const px = c[0] + rx * x * 2.35 + ux * y * 2.35; const pz = c[1] + rz * x * 2.35 + uz * y * 2.35;
          return [px, relief.heightAt(px, pz) + 0.092, pz];
        };
        const paintTex = canvasTex(640, 640, (ctx, w, h) => {
          ctx.clearRect(0, 0, w, h);
          ctx.fillStyle = 'rgba(246,244,236,0.9)';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          // La primera línea queda cerca del conductor; la segunda, más adelante.
          ctx.font = '800 150px "Arial Narrow", Arial, sans-serif';
          ctx.fillText('Carrer de les', w / 2, 430, 610);
          ctx.fillText('Margalides', w / 2, 155, 600);
          const rnd = mulberry32(seed);
          ctx.globalCompositeOperation = 'destination-out';
          for (let i = 0; i < 520; i++) {
            ctx.fillStyle = 'rgba(0,0,0,' + (0.25 + rnd() * 0.5).toFixed(2) + ')';
            ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 7, 2 + rnd() * 4);
          }
        });
        const paint = new THREE.Mesh(quadGeo(pt(-1, -1), pt(1, -1), pt(1, 1), pt(-1, 1)), paintMat(paintTex));
        paint.name = 'street_name_paint'; paint.renderOrder = 2; group.add(paint);
      };
      // Sentido sur (hacia el hotel) y sentido norte (hacia la curva)
      paintQuad(8.4, -11.37, 0.325, 0.946, 812);
      paintQuad(-11.2, -10.95, -0.32, -0.947, 813);
    }
  } // fin del frente del hotel

  // ---- Instancias: ventanas, puertas y balcones ----
  {
    const plane = new THREE.PlaneGeometry(1, 1);
    const decalMat = (tex) => new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.08, roughness: 0.62, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    const wA = instancedFromList(plane, decalMat(winTexA), winListA);
    const wB = instancedFromList(plane, decalMat(winTexB), winListB);
    if (wA) { wA.name = 'windows_a'; group.add(wA); }
    if (wB) { wB.name = 'windows_b'; group.add(wB); }
    const dm = instancedFromList(plane, decalMat(doorTex), doorList);
    if (dm) { dm.name = 'doors'; group.add(dm); }
    const box = new THREE.BoxGeometry(1, 1, 1);
    const slabs = instancedFromList(box, stdMat(0xf6f0e4, { roughness: 0.9 }), balSlabList, true, true);
    if (slabs) { slabs.name = 'balcony_slabs'; group.add(slabs); }
    const rails = instancedFromList(box, ironMat, balRailList, true, false);
    if (rails) { rails.name = 'balcony_rails'; group.add(rails); }
    const railsW = instancedFromList(box, stdMat(0xf7f4ec, { roughness: 0.85 }), balRailWList, true, false);
    if (railsW) { railsW.name = 'balcony_rails_white'; group.add(railsW); }
  }

  // ---- Muros, vallas y setos (con colisión) ----
  const barrierLists = new Map();
  for (const bar of features.barriers || []) {
    const st = BARRIER_STYLE[bar.type];
    if (!st) continue;
    const clean = densify(bar.pts, 5);
    let any = false;
    for (let i = 0; i < clean.length - 1; i++) {
      const a = clean[i]; const b = clean[i + 1];
      const dx = b[0] - a[0]; const dz = b[1] - a[1];
      const len = Math.hypot(dx, dz);
      if (len < 0.12) continue;
      const mx = (a[0] + b[0]) / 2; const mz = (a[1] + b[1]) / 2;
      if (Math.hypot(mx, mz) > playRadius + 6) continue;
      if (!barrierLists.has(bar.type)) barrierLists.set(bar.type, []);
      barrierLists.get(bar.type).push({ x: mx, y: relief.heightAt(mx, mz) + st.h / 2 - 0.05, z: mz, ry: Math.atan2(dx, dz), sx: st.thick, sy: st.h, sz: len + 0.05 });
      any = true;
    }
    if (any) {
      if (st.block) addSegCollider(bar.pts, st.thick / 2);
      stats.barriers++;
    }
  }
  {
    const box = new THREE.BoxGeometry(1, 1, 1);
    for (const [type, list] of barrierLists) {
      const st = BARRIER_STYLE[type];
      const m = instancedFromList(box, stdMat(st.color, { roughness: 0.92, flatShading: type === 'hedge' }), list, true, true);
      if (m) { m.name = `barriers_${type}`; group.add(m); }
    }
  }

  // ---- Fuentes ----
  const fountains = [];
  for (const pr of features.props || []) {
    if (pr.type !== 'fountain') continue;
    const fx = pr.x; const fz = pr.z; const fr = pr.r || 1.8;
    const fy = relief.heightAt(fx, fz) + 0.04;
    const fg = new THREE.Group();
    const stone = stdMat(0xe6dcc8, { roughness: 0.9 });
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(fr, fr + 0.12, 0.55, 8), stone);
    basin.position.y = 0.275; basin.castShadow = true; basin.receiveShadow = true; fg.add(basin);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(fr, 0.11, 8, 8), stone);
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.55; rim.castShadow = true; fg.add(rim);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(fr - 0.22, fr - 0.22, 0.05, 18), new THREE.MeshStandardMaterial({ color: 0x5cc6de, roughness: 0.2, metalness: 0.05, transparent: true, opacity: 0.9 }));
    water.position.y = 0.52; fg.add(water);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.9, 10), stone);
    stem.position.y = 0.95; stem.castShadow = true; fg.add(stem);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.3, 0.22, 14), stone);
    bowl.position.y = 1.42; bowl.castShadow = true; fg.add(bowl);
    const topBall = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), stone);
    topBall.position.y = 1.68; fg.add(topBall);
    const drops = [];
    const dropMat = new THREE.MeshStandardMaterial({ color: 0xd9f5fb, roughness: 0.2, transparent: true, opacity: 0.85 });
    for (let k = 0; k < 6; k++) {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.07, 7, 6), dropMat);
      fg.add(drop); drops.push(drop);
    }
    fg.position.set(fx, fy, fz);
    fg.name = 'fountain';
    group.add(fg);
    addCircleCollider(fx, fz, fr + 0.14);
    fountains.push({ drops, x: fx, z: fz, r: fr, top: fy + 1.75 });
  }

  // ---- Hito en la cima del puig: montón de piedras, cartel y banco ----
  let landmark = { x: relief.hill.x, z: relief.hill.z, y: relief.hill.h };
  if(!features.elevation){
    const cands = [[0, 0]];
    for (let ringI = 1; ringI <= 5; ringI++) for (let a = 0; a < 8; a++) cands.push([Math.cos((a * Math.PI) / 4) * ringI * 3.4, Math.sin((a * Math.PI) / 4) * ringI * 3.4]);
    let spot = null;
    for (const [ox, oz] of cands) {
      const x = relief.hill.x + ox; const z = relief.hill.z + oz;
      if (Math.hypot(x, z) > playRadius - 6) continue;
      if (isSpotFree(x, z, 2.2)) { spot = { x, z }; break; }
    }
    if (!spot) spot = { x: relief.hill.x, z: relief.hill.z };
    const ly = relief.heightAt(spot.x, spot.z);
    landmark = { x: spot.x, z: spot.z, y: ly };
    const lg = new THREE.Group();
    lg.position.set(spot.x, ly, spot.z);
    const rockMat = stdMat(0xbfb4a0, { roughness: 0.95, flatShading: true });
    const rockMat2 = stdMat(0xa89d8a, { roughness: 0.95, flatShading: true });
    const cairn = [[0, 0.22, 0, 0.46, 0.34], [0.05, 0.56, -0.03, 0.36, 0.26], [-0.03, 0.84, 0.03, 0.27, 0.2], [0.02, 1.04, 0, 0.17, 0.13]];
    cairn.forEach(([x, y, z, r, sy], i) => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), i % 2 ? rockMat2 : rockMat);
      m.position.set(x, y, z); m.scale.set(1, sy / r, 1); m.rotation.y = i * 1.1; m.castShadow = true; m.receiveShadow = true; lg.add(m);
    });
    const wood = stdMat(0x9a6b4a, { roughness: 0.9 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.0, 8), wood);
    post.position.set(1.35, 1.0, 0.25); post.castShadow = true; lg.add(post);
    const signTex = canvasTex(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#b9825a'; rr(ctx, 4, 4, w - 8, h - 8, 22); ctx.fill();
      ctx.strokeStyle = '#7a5236'; ctx.lineWidth = 10; ctx.stroke();
      ctx.fillStyle = 'rgba(255,240,214,0.22)'; ctx.fillRect(24, 28, w - 48, 8);
      ctx.fillStyle = '#fff6e6'; ctx.textAlign = 'center';
      ctx.font = '800 56px ui-rounded, "Segoe UI", system-ui, sans-serif';
      ctx.fillText("PUIG D'EN FITA", w / 2, 96);
      ctx.font = '600 30px ui-rounded, "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = '#ffe3b8';
      ctx.fillText('Santa Eulària des Riu · Ibiza', w / 2, 146);
      ctx.font = '600 26px ui-rounded, "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = '#f7e8d2';
      ctx.fillText(`${center.lat.toFixed(4)}° N  ${center.lon.toFixed(4)}° E`, w / 2, 192);
      ctx.font = '600 20px ui-rounded, "Segoe UI", system-ui, sans-serif';
      ctx.fillText('Vega Serena · OpenStreetMap', w / 2, 228);
    });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.85, side: THREE.DoubleSide }));
    board.position.set(1.35, 1.62, 0.25); board.rotation.y = -0.35; board.castShadow = true; lg.add(board);
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 0.48), stdMat(0xe9dcc4, { roughness: 0.9 }));
    seat.position.y = 0.46; seat.castShadow = true; seat.receiveShadow = true; bench.add(seat);
    for (const sx of [-0.52, 0.52]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.44, 0.42), rockMat2);
      leg.position.set(sx, 0.22, 0); leg.castShadow = true; bench.add(leg);
    }
    bench.position.set(-1.15, 0, -0.35); bench.rotation.y = 0.9; lg.add(bench);
    group.add(lg);
    addCircleCollider(spot.x, spot.z, 0.85);
    addCircleCollider(spot.x + 1.35, spot.z + 0.25, 0.36);
    addCircleCollider(spot.x - 0.95, spot.z - 0.5, 0.7);
  }

  // ---- Consultas de espacio libre (colisiones, calles y zonas) ----
  function hitsCollider(x, z, clearance) {
    for (const c of colGrid.query(x, z, clearance + 1)) {
      if (c.type === 'poly') {
        if (c.bbox.minX - clearance > x || c.bbox.maxX + clearance < x || c.bbox.minZ - clearance > z || c.bbox.maxZ + clearance < z) continue;
        if (pointInRing(x, z, c.ring)) return true;
        const pts = c.ring;
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i]; const b = pts[(i + 1) % pts.length];
          const q = closestOnSegment(x, z, a[0], a[1], b[0], b[1]);
          if (Math.sqrt(q.d2) < clearance) return true;
        }
      } else if (c.type === 'seg') {
        const q = closestOnSegment(x, z, c.ax, c.az, c.bx, c.bz);
        if (Math.sqrt(q.d2) < clearance + c.half) return true;
      } else if (Math.hypot(x - c.x, z - c.z) < clearance + c.r) return true;
    }
    return false;
  }
  function roadClear(x, z, extra) {
    for (const s of roadGrid.query(x, z, 14)) {
      const q = closestOnSegment(x, z, s.ax, s.az, s.bx, s.bz);
      if (Math.sqrt(q.d2) < s.width / 2 + (s.sidewalk || 0) + extra) return false;
    }
    return true;
  }
  function inZones(zones, x, z) {
    for (const zn of zones) {
      const bb = zn.bbox;
      if (x < bb.minX || x > bb.maxX || z < bb.minZ || z > bb.maxZ) continue;
      if (pointInRing(x, z, zn.ring)) return zn;
    }
    return null;
  }
  function isSpotFree(x, z, clearance) {
    if (Math.hypot(x, z) > playRadius - clearance - 2) return false;
    if (hitsCollider(x, z, clearance)) return false;
    if (inZones(hardZones, x, z)) return false;
    if (!roadClear(x, z, 0.9)) return false;
    return true;
  }

  // ---- Vegetación mediterránea: pinos, cipreses y olivos en zonas libres ----
  function jitterGeo(geo, amount, seed) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i); const y = p.getY(i); const z = p.getZ(i);
      const h = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719 + seed) * 43758.5453;
      const f = 1 + ((h - Math.floor(h)) - 0.5) * 2 * amount;
      p.setXYZ(i, x * f, y * f, z * f);
    }
    g.computeVertexNormals();
    return g;
  }
  function blobGeo(r, sx, sy, sz, x, y, z, seed) {
    const g = new THREE.IcosahedronGeometry(r, 0);
    const gi = g.index ? g.toNonIndexed() : g;
    gi.scale(sx, sy, sz); gi.translate(x, y, z);
    return jitterGeo(gi, 0.07, seed);
  }
  const pineCanopyGeo = mergeNonIndexed([
    blobGeo(2.35, 1, 0.52, 1, 0, 3.95, 0, 101),
    blobGeo(1.65, 1, 0.58, 1, 1.05, 4.4, 0.35, 102),
    blobGeo(1.5, 1, 0.56, 1, -0.95, 4.25, -0.45, 103),
  ]);
  const pineTrunkGeo = new THREE.CylinderGeometry(0.16, 0.27, 3.4, 6);
  pineTrunkGeo.translate(0, 1.7, 0);
  const cypressCanopyGeo = (() => {
    const profile = [[0.05, 0.35], [0.5, 0.75], [0.74, 1.7], [0.66, 3.1], [0.46, 4.5], [0.2, 5.6], [0.02, 6.3]];
    const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 7);
    const gi = g.index ? g.toNonIndexed() : g;
    return jitterGeo(gi, 0.04, 205);
  })();
  const cypressTrunkGeo = new THREE.CylinderGeometry(0.1, 0.16, 0.9, 5);
  cypressTrunkGeo.translate(0, 0.45, 0);
  const oliveCanopyGeo = mergeNonIndexed([
    blobGeo(1.4, 1, 0.62, 1, 0, 2.05, 0, 301),
    blobGeo(1.05, 1, 0.66, 1, 0.95, 1.9, 0.3, 302),
    blobGeo(0.95, 1, 0.62, 1, -0.8, 1.95, -0.35, 303),
  ]);
  const oliveTrunkGeo = new THREE.CylinderGeometry(0.17, 0.3, 1.45, 6);
  oliveTrunkGeo.translate(0, 0.72, 0);
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, flatShading: true });
  const trunkMat = stdMat(0x8a6a4e, { roughness: 0.95, flatShading: true });

  const treeRand = mulberry32(90210);
  const placedTrees = [];
  const areaScale = clamp((playRadius / 250) ** 2, 0.28, 1.5);
  function treeSpot(x, z, clearance, spacing) {
    if (Math.hypot(x, z) > playRadius - clearance - 0.8) return false;
    if (hitsCollider(x, z, clearance)) return false;
    if (inZones(hardZones, x, z)) return false;
    if (inZones(plazaZones, x, z)) return false;
    if (!roadClear(x, z, Math.max(0.9, clearance - 0.5))) return false;
    if (Math.hypot(x - landmark.x, z - landmark.z) < 4.6 + clearance) return false;
    for (const t of placedTrees) {
      const sp = Math.max(spacing, t.space);
      if ((t.x - x) * (t.x - x) + (t.z - z) * (t.z - z) < sp * sp) return false;
    }
    return true;
  }
  function scatterTrees(count, clearance, spacing, sizeMin, sizeMax, trunkR, openProb) {
    const out = []; let tries = 0; const maxTries = count * 70 + 400;
    while (out.length < count && tries < maxTries) {
      tries++;
      let x; let z;
      if (greenZones.length && treeRand() < 0.74) {
        const bb = greenZones[Math.floor(treeRand() * greenZones.length)].bbox;
        x = bb.minX + treeRand() * (bb.maxX - bb.minX);
        z = bb.minZ + treeRand() * (bb.maxZ - bb.minZ);
        if (!inZones(greenZones, x, z)) continue;
      } else {
        const ang = treeRand() * Math.PI * 2;
        const d = Math.sqrt(treeRand()) * (playRadius - 4);
        x = Math.cos(ang) * d; z = Math.sin(ang) * d;
        if (inZones(greenZones, x, z)) continue;
        if (treeRand() > openProb) continue;
        // los árboles sueltos prefieren laderas y bordes, no el pavimento
        if (inZones(plazaZones, x, z)) continue;
      }
      if (!treeSpot(x, z, clearance, spacing)) continue;
      const s = sizeMin + treeRand() * (sizeMax - sizeMin);
      const item = { x, y: relief.heightAt(x, z) + 0.02, z, ry: treeRand() * Math.PI * 2, sx: s, sy: s * (0.9 + treeRand() * 0.25), sz: s, tint: 0.86 + treeRand() * 0.26, space: spacing };
      out.push(item); placedTrees.push(item);
      addCircleCollider(x, z, trunkR * s + 0.08);
    }
    return out;
  }
  const pines = scatterTrees(Math.round(88 * areaScale), 2.5, 4.4, 0.8, 1.28, 0.3, 0.055);
  const cypresses = scatterTrees(Math.round(74 * areaScale), 1.4, 2.1, 0.72, 1.18, 0.26, 0.03);
  const olives = scatterTrees(Math.round(96 * areaScale), 2.0, 3.3, 0.7, 1.15, 0.3, 0.08);
  stats.trees = placedTrees.length;
  {
    const addTrees = (trunkGeo, canopyGeo, list, baseColor, name) => {
      if (!list.length) return;
      const trunks = instancedFromList(trunkGeo, trunkMat, list, true, true);
      if (trunks) { trunks.name = `${name}_trunks`; group.add(trunks); }
      const canopy = instancedFromList(canopyGeo, canopyMat, list, true, true);
      if (canopy) {
        const c = new THREE.Color();
        for (let i = 0; i < list.length; i++) { c.copy(baseColor).multiplyScalar(list[i].tint); canopy.setColorAt(i, c); }
        if (canopy.instanceColor) canopy.instanceColor.needsUpdate = true;
        canopy.name = `${name}_canopy`;
        group.add(canopy);
      }
    };
    addTrees(pineTrunkGeo, pineCanopyGeo, pines, new THREE.Color(0x5c7f4b), 'pines');
    const cyp = cypresses.map((t) => ({ ...t, sy: t.sy * 1.05 }));
    addTrees(cypressTrunkGeo, cypressCanopyGeo, cyp, new THREE.Color(0x4d7347), 'cypresses');
    addTrees(oliveTrunkGeo, oliveCanopyGeo, olives, new THREE.Color(0x8d9c64), 'olives');
  }

  // ---- Farolas en las calles con acera ----
  const lampList = [];
  {
    const maxLamps = 46;
    for (const r of features.roads || []) {
      if (!(r.sidewalk > 0) || !(r.width >= 4.2)) continue;
      if (['footway', 'path', 'steps', 'pedestrian', 'cycleway', 'bridleway'].includes(r.kind)) continue;
      let acc = 9; let side = 1;
      for (let i = 0; i < r.pts.length - 1 && lampList.length < maxLamps; i++) {
        const a = r.pts[i]; const b = r.pts[i + 1];
        const dx = b[0] - a[0]; const dz = b[1] - a[1]; const len = Math.hypot(dx, dz);
        if (len < 1e-3) continue;
        const ux = dx / len; const uz = dz / len;
        let d = acc;
        while (d < len && lampList.length < maxLamps) {
          const off = r.width / 2 + (r.sidewalk || 1.5) * 0.62;
          const x = a[0] + ux * d + uz * off * side;
          const z = a[1] + uz * d - ux * off * side;
          if (Math.hypot(x, z) < playRadius - 1.5 && !hitsCollider(x, z, 0.35) && !inZones(plazaZones, x, z)) {
            lampList.push({ x, z });
            addCircleCollider(x, z, 0.17);
          }
          d += 26; side = -side;
        }
        acc = d - len;
      }
    }
    if (lampList.length) {
      const poleGeo = new THREE.CylinderGeometry(0.055, 0.09, 3.3, 6);
      poleGeo.translate(0, 1.65, 0);
      const headGeo = new THREE.BoxGeometry(0.3, 0.34, 0.3);
      const lanternMat = new THREE.MeshStandardMaterial({ color: 0xfff1c9, emissive: 0xffd98a, emissiveIntensity: 0.5, roughness: 0.5 });
      const poles = instancedFromList(poleGeo, stdMat(0x3c4a43, { roughness: 0.6, metalness: 0.3 }), lampList.map((l) => ({ x: l.x, y: relief.heightAt(l.x, l.z), z: l.z })), true, false);
      const heads = instancedFromList(headGeo, lanternMat, lampList.map((l) => ({ x: l.x, y: relief.heightAt(l.x, l.z) + 3.44, z: l.z })), true, false);
      if (poles) { poles.name = 'lamp_poles'; group.add(poles); }
      if (heads) { heads.name = 'lamp_heads'; group.add(heads); }
      stats.lamps = lampList.length;
    }
  }

  // ---- Nubes bajas que pasean sobre la isla ----
  const clouds = [];
  {
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, emissive: 0xdcecf4, emissiveIntensity: 0.35, flatShading: true });
    const cloudRand = mulberry32(777);
    const span = radius + 130;
    for (let i = 0; i < 6; i++) {
      const cg = new THREE.Group();
      const n = 3 + Math.floor(cloudRand() * 3);
      for (let k = 0; k < n; k++) {
        const m = new THREE.Mesh(new THREE.IcosahedronGeometry(3.2 + cloudRand() * 2.2, 0), cloudMat);
        m.position.set((k - (n - 1) / 2) * 3.4 + cloudRand(), cloudRand() * 1.2, (cloudRand() - 0.5) * 2.4);
        m.scale.set(1.25 + cloudRand() * 0.5, 0.55 + cloudRand() * 0.15, 1);
        cg.add(m);
      }
      cg.position.set((cloudRand() * 2 - 1) * span, 46 + cloudRand() * 16, (cloudRand() * 2 - 1) * span * 0.8);
      cg.scale.setScalar(0.8 + cloudRand() * 0.8);
      group.add(cg);
      clouds.push({ group: cg, speed: 0.9 + cloudRand() * 1.1 });
    }
  }

  // ---- Punto de aparición: primer hueco libre cerca del centro ----
  function findSpawn() {
    const ok = (x, z) => isSpotFree(x, z, 1.5) && Math.hypot(x - landmark.x, z - landmark.z) > 5.5;
    if (ok(0, 0)) return { x: 0, z: 0 };
    for (let rr = 3; rr <= 150; rr += 3) {
      const n = Math.max(8, Math.round(rr * 0.9));
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        const x = Math.cos(a) * rr; const z = Math.sin(a) * rr;
        if (ok(x, z)) return { x, z };
      }
    }
    return { x: landmark.x + 6, z: landmark.z };
  }
  // Si se pide una calle concreta, el Mii aparece en su acera más cercana al centro,
  // mirando calle abajo y con la colina a la vista.
  function findStreetSpawn(street) {
    const needle = String(street || '').toLowerCase();
    if (!needle) return null;
    let best = null;
    for (const r of features.roads || []) {
      if (!r.name || !r.name.toLowerCase().includes(needle)) continue;
      if (['footway', 'path', 'steps', 'cycleway', 'bridleway'].includes(r.kind)) continue;
      for (let i = 0; i < r.pts.length - 1; i++) {
        const a = r.pts[i]; const b = r.pts[i + 1];
        const q = closestOnSegment(0, 0, a[0], a[1], b[0], b[1]);
        const d = Math.sqrt(q.d2);
        if (d > playRadius - 4) continue;
        if (!best || d < best.d) {
          const dx = b[0] - a[0]; const dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1;
          best = { d, x: q.x, z: q.z, ux: dx / l, uz: dz / l, road: r };
        }
      }
    }
    if (!best) return null;
    const { x, z, road } = best;
    let ux = best.ux; let uz = best.uz;
    if ((relief.hill.x - x) * ux + (relief.hill.z - z) * uz < 0) { ux = -ux; uz = -uz; }
    const half = (road.width || 5) / 2;
    const sw = road.sidewalk || 0;
    const nx = uz; const nz = -ux;
    const tries = [];
    if (sw > 0.4) {
      const off = half + sw * 0.55;
      tries.push([x + nx * off, z + nz * off], [x - nx * off, z - nz * off]);
    }
    tries.push([x, z]);
    let spot = null;
    for (const [px, pz] of tries) {
      const res = resolvePosition(px, pz, 0.34);
      if (Math.hypot(res.x - px, res.z - pz) < 0.2) { spot = res; break; }
    }
    if (!spot) spot = resolvePosition(x, z, 0.34);
    return { x: spot.x, z: spot.z, yaw: Math.atan2(ux, uz), onStreet: true };
  }
  // Si el centro está en la entrada del hotel, el Mii empieza allí mismo, mirando
  // calle abajo (la marquesina y la fachada del hotel quedan a su lado).
  let sp = null;
  if (hotelEntrance && Math.hypot(hotelEntrance.x, hotelEntrance.z) < 24) {
    const ex = hotelEntrance.x + hotelEntrance.nx * 6.6;
    const ez = hotelEntrance.z + hotelEntrance.nz * 6.6;
    const res = resolvePosition(ex, ez, 0.34);
    sp = { x: res.x, z: res.z, yaw: Math.atan2(hotelEntrance.tx, hotelEntrance.tz), atEntrance: true };
  }
  if (!sp) sp = findStreetSpawn(opts.focusStreet) || findSpawn();
  const atOrigin = Math.hypot(sp.x, sp.z) < 0.5;
  const spawnYaw = Number.isFinite(sp.yaw) ? sp.yaw : (atOrigin ? 0 : Math.atan2(-sp.x, -sp.z));
  const spawn = { x: sp.x, z: sp.z, y: relief.heightAt(sp.x, sp.z), yaw: spawnYaw, onStreet: !!sp.onStreet, atEntrance: !!sp.atEntrance };

  // ---- Colisiones del personaje: polígonos (casas), segmentos (muros) y círculos ----
  // Empuja la posición fuera de todo obstáculo y la mantiene dentro del radio jugable.
  function resolvePosition(x, z, r = 0.34) {
    let px = x; let pz = z;
    for (let pass = 0; pass < 3; pass++) {
      let moved = false;
      const cands = colGrid.query(px, pz, r + 0.8);
      for (const c of cands) {
        if (c.type === 'poly') {
          const bb = c.bbox;
          if (px < bb.minX - r || px > bb.maxX + r || pz < bb.minZ - r || pz > bb.maxZ + r) continue;
          const ring = c.ring;
          const inside = pointInRing(px, pz, ring);
          let bestD2 = Infinity; let qx = 0; let qz = 0;
          for (let i = 0; i < ring.length; i++) {
            const a = ring[i]; const b = ring[(i + 1) % ring.length];
            const q = closestOnSegment(px, pz, a[0], a[1], b[0], b[1]);
            if (q.d2 < bestD2) { bestD2 = q.d2; qx = q.x; qz = q.z; }
          }
          if (inside) {
            let dx = qx - px; let dz = qz - pz;
            let dl = Math.hypot(dx, dz);
            if (dl < 1e-4) {
              const cc = ringCentroid(ring);
              dx = qx - cc[0]; dz = qz - cc[1]; dl = Math.hypot(dx, dz) || 1;
            }
            px = qx + (dx / dl) * (r + 0.02); pz = qz + (dz / dl) * (r + 0.02);
            moved = true;
          } else if (bestD2 < r * r) {
            const d = Math.sqrt(bestD2) || 1;
            px = qx + ((px - qx) / d) * (r + 0.02); pz = qz + ((pz - qz) / d) * (r + 0.02);
            moved = true;
          }
        } else if (c.type === 'seg') {
          const q = closestOnSegment(px, pz, c.ax, c.az, c.bx, c.bz);
          const min = r + c.half;
          if (q.d2 < min * min) {
            const d = Math.sqrt(q.d2);
            if (d < 1e-4) {
              const ex = c.bx - c.ax; const ez = c.bz - c.az; const el = Math.hypot(ex, ez) || 1;
              px = q.x + (ez / el) * min; pz = q.z + (-ex / el) * min;
            } else {
              px = q.x + ((px - q.x) / d) * min; pz = q.z + ((pz - q.z) / d) * min;
            }
            moved = true;
          }
        } else {
          let dx = px - c.x; let dz = pz - c.z;
          const dl = Math.hypot(dx, dz); const min = r + c.r;
          if (dl < min) {
            if (dl < 1e-4) { dx = 1; dz = 0; }
            const l = Math.hypot(dx, dz) || 1;
            px = c.x + (dx / l) * min; pz = c.z + (dz / l) * min;
            moved = true;
          }
        }
      }
      if (!moved) break;
    }
    const d = Math.hypot(px, pz);
    const lim = playRadius - 0.25;
    if (d > lim) { px = (px / d) * lim; pz = (pz / d) * lim; }
    return { x: px, z: pz };
  }

  function collides(x, z, r = 0.34) {
    const got = resolvePosition(x, z, r);
    return Math.hypot(got.x - x, got.z - z) > 0.03;
  }

  // Calle, acera o plaza sobre la que está un punto.
  function roadAt(x, z) {
    let best = null; let bestD2 = Infinity; let bestScore = Infinity;
    for (const s of roadGrid.query(x, z, 12)) {
      const q = closestOnSegment(x, z, s.ax, s.az, s.bx, s.bz);
      const lim = s.width / 2 + (s.sidewalk || 0) + (s.name ? 6.5 : 3.2);
      if (q.d2 >= lim * lim) continue;
      // Las calles con nombre ganan a los viales de servicio sin nombre que quedan al lado.
      const score = q.d2 + (s.name ? 0 : 120);
      if (score < bestScore) { bestScore = score; bestD2 = q.d2; best = s; }
    }
    let plaza = null;
    for (const pz of plazaZones) if (pointInRing(x, z, pz.ring)) { plaza = pz; break; }
    if (best) {
      const half = best.width / 2;
      const onRoad = bestD2 <= half * half;
      return { name: best.name || '', kind: best.kind || '', surface: onRoad ? 'calzada' : 'acera', plaza: plaza ? (plaza.name || 'Plaza') : '' };
    }
    if (plaza) return { name: plaza.name || 'Plaza', kind: 'pedestrian', surface: 'plaza', plaza: plaza.name || 'Plaza' };
    return null;
  }

  // ---- Animación ligera: sol pegado al personaje, nubes y fuentes ----
  function update(dt, t, focus) {
    const fx = focus ? focus.x : 0; const fz = focus ? focus.z : 0;
    sun.target.position.set(fx, 0, fz);
    sun.target.updateMatrixWorld();
    sun.position.set(fx + sunDir.x * 90, sunDir.y * 90, fz + sunDir.z * 90);
    for (const c of clouds) {
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > radius + 150) c.group.position.x = -radius - 150;
    }
    for (const f of fountains) {
      f.drops.forEach((d, i) => {
        const a = t * 1.9 + (i / f.drops.length) * Math.PI * 2;
        const rad = f.r * 0.6 * (0.65 + 0.35 * Math.sin(t * 1.3 + i));
        d.position.set(Math.cos(a) * rad, 1.0 + 0.5 * Math.sin(t * 2.6 + i * 1.7), Math.sin(a) * rad);
      });
    }
  }

  function dispose() {
    scene.remove(group);
    group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m.map && typeof m.map.dispose === 'function') m.map.dispose();
          m.dispose();
        }
      }
    });
    for (const m of matCache.values()) m.dispose();
    for (const m of terraceMatCache.values()) m.dispose();
    matCache.clear();
    terraceMatCache.clear();
    if (scene.fog) scene.fog = null;
  }

  scene.add(group);

  return {
    group, center, radius, playRadius, source, relief, proj, stats,
    spawn, landmark, features, entrance: hotelEntrance,
    heightAt: (x, z) => relief.heightAt(x, z),
    toLatLon: (x, z) => proj.toLatLon(x, z),
    toXZ: (lat, lon) => proj.toXZ(lat, lon),
    resolvePosition, collides, roadAt, update, dispose,
    colliders: { polygons: polyCols.length, segments: segCols.length, circles: circCols.length },
  };
}

// ---------------------------------------------------------------------------
// Carga de la ciudad: Overpass primero, manzana de ejemplo si falla o tarda
// ---------------------------------------------------------------------------
let dataset
async function geodata(features,lat,lon,radius){
 dataset ||= await (await fetch('../vendor/puig.json')).json()
 const {grid:g,parts,photos,date}=dataset
 const [west,south,east,north]=g.bounds
 const projection=makeProjection(lat,lon)
 const [left,down]=projection.toXZ(south,west),[right,up]=projection.toXZ(north,east)
 if(Math.min(-left,right,down,-up)<radius+5)return null
 const sample=(x,z)=>{
 const u=clamp((x-left)/(right-left)*g.w-.5,0,g.w-1.001)
 const v=clamp((z-up)/(down-up)*g.h-.5,0,g.h-1.001)
 const j=Math.floor(v)*g.w+Math.floor(u),a=u%1,b=v%1
 const val=(g.z[j]*(1-a)+g.z[j+1]*a)*(1-b)+(g.z[j+g.w]*(1-a)+g.z[j+g.w+1]*a)*b
 return val>-100&&val<600?val:0
 }
 const offset=sample(0,0)
 features.elevation=(x,z)=>sample(x,z)-offset
 const zones=[]
 for(const [levels,ring] of parts){
 const [x,z]=projection.toXZ(ring[0][1],ring[0][0])
 if(Math.hypot(x,z)>radius+150)continue
 const pts=ring.map(([lo,la])=>projection.toXZ(la,lo))
 const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1])
 zones.push({levels,pts,l:Math.min(...xs),r:Math.max(...xs),t:Math.min(...zs),b:Math.max(...zs)})
 }
 const info={offset,date,meters:0,levels:0,cadastre:0,unknown:0,photos:photos.filter(p=>Math.hypot(...projection.toXZ(p.lat,p.lon))<radius+100)}
 for(const item of features.buildings){
 const tags=item.tags
 const raw=String(tags.height||'').trim().replace(',','.')
 if(/^\d+(\.\d+)?\s*m?$/.test(raw)&&parseFloat(raw)>1.5){
 item.height=parseFloat(raw);item.verifiedHeight=true;info.meters++;continue
 }
 if(Number(tags['building:levels'])>0){info.levels++;continue}
 const [cx,cz]=ringCentroid(item.ring)
 const points=[[cx,cz],...item.ring.map(([x,z])=>[(cx+x)/2,(cz+z)/2])].filter(([x,z])=>pointInRing(x,z,item.ring)&&!item.holes.some(h=>pointInRing(x,z,h)))
 const counts=new Map()
 for(const [x,z] of points){
 const part=zones.find(p=>x>=p.l&&x<=p.r&&z>=p.t&&z<=p.b&&pointInRing(x,z,p.pts))
 if(part)counts.set(part.levels,(counts.get(part.levels)||0)+1)
 }
 const best=[...counts].sort((a,b)=>b[1]-a[1])[0]
 if(best&&best[1]>=Math.max(2,points.length/2)){
 item.height=computeBuildingHeight({'building:levels':best[0]})
 item.catLevels=best[0];info.cadastre++
 }else info.unknown++
 }
 return info
}

export async function loadCityWorld(scene, opts = {}) {
  const lat = clamp(Number.isFinite(opts.lat) ? opts.lat : DEFAULT_CENTER.lat, -85, 85);
  const lon = clamp(Number.isFinite(opts.lon) ? opts.lon : DEFAULT_CENTER.lon, -180, 180);
  const radius = clamp(Number.isFinite(opts.radius) ? opts.radius : DEFAULT_RADIUS, MIN_RADIUS, MAX_RADIUS);
  const mode = opts.mode === 'fallback' ? 'fallback' : 'auto';
  const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : () => {};
  const meta = { lat, lon, radius, source: 'osm', fallbackReason: '', attempts: [] };
  let features = null;

  if (mode === 'fallback') {
    features = generateFallbackFeatures();
    meta.source = 'fallback';
    meta.fallbackReason = opts.fallbackReason || 'Has elegido el mapa de ejemplo';
    onStatus({ phase: 'fallback', message: 'Preparando la manzana de ejemplo…' });
  } else {
    onStatus({ phase: 'fetch', message: 'Descargando edificios y calles reales de OpenStreetMap…' });
    try {
      const query = buildOverpassQuery(lat, lon, radius);
      const res = await fetchOverpassJson(query, { endpoints: opts.endpoints, timeoutMs: opts.timeoutMs, fetchImpl: opts.fetchImpl });
      meta.endpoint = hostOf(res.url);
      const parsed = parseOsmFeatures(res.json, lat, lon, radius);
      if (!parsed.buildings.length && !parsed.roads.length) throw new Error('Overpass no devolvió edificios ni calles para este punto');
      features = parsed;
      onStatus({ phase: 'build', message: `Datos recibidos: ${parsed.buildings.length} edificios y ${parsed.roads.length} calles` });
    } catch (err) {
      features = generateFallbackFeatures();
      meta.source = 'fallback';
      meta.fallbackReason = (err && err.message) ? err.message : 'No se pudo conectar con Overpass';
      onStatus({ phase: 'fallback', message: 'Overpass no responde; cargando la manzana de ejemplo…' });
    }
  }

  if(meta.source==="osm"){try{meta.geo=await geodata(features,lat,lon,radius)}catch(e){console.warn("Sin datos locales",e)}}
  // Un respiro para que el navegador pinte el estado antes de construir la escena.
  await new Promise((res) => setTimeout(res, 30));
  const focusStreet = meta.source === 'osm' ? (opts.focusStreet === undefined ? DEFAULT_STREET : opts.focusStreet) : '';
  const world = createCityWorld(scene, features, { lat, lon, radius, source: meta.source, anisotropy: opts.anisotropy, focusStreet });
  world.source = meta.source;
  world.meta = meta;
  world.fallbackReason = meta.fallbackReason;
  onStatus({ phase: 'ready', message: meta.source === 'osm' ? 'Ciudad real lista' : 'Manzana de ejemplo lista', source: meta.source });
  return world;
}





