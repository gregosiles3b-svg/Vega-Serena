// Jugador y navegación para Vega Serena (isla).
// Extraído de web/src/main.js (secciones de avatar, movimiento, colisiones, camino).
// Se importa en main.js y se inicializa pasando las referencias necesarias.

import { clamp } from './input.js';

const degToRad = (d) => d * (Math.PI / 180);

export const WALK_SPEED = 3.6;
export const PLAYER_RADIUS = 0.27;

export function createPlayer(PLAYER_START) {
  return {
    x: PLAYER_START.x,
    z: PLAYER_START.z,
    facing: PLAYER_START.facing,
    targetFacing: PLAYER_START.facing,
    path: [],
    pending: null,
    walkPhase: 0,
    speedNow: 0,
  };
}

export function pushOutCircle(x, z, cx, cz, radius) {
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

export function resolvePosition(x, z, HOUSE, furnitureBoxes, staticCircles, neighbors, ISLAND) {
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

  for (const c of staticCircles) [x, z] = pushOutCircle(x, z, c.x, c.z, c.r);

  for (const n of neighbors) [x, z] = pushOutCircle(x, z, n.mesh.position.x, n.mesh.position.z, 0.4);

  const e = (x * x) / (ISLAND.walkA * ISLAND.walkA) + (z * z) / (ISLAND.walkB * ISLAND.walkB);
  if (e > 1) {
    const s = 1 / Math.sqrt(e);
    x *= s;
    z *= s;
  }
  return [x, z];
}

export function isInsideHouse(x, z, HOUSE) {
  const r = HOUSE.rect;
  return x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
}

export function footprintSize(def, rotation) {
  const [w, d] = def.size;
  return ((rotation | 0) & 1) ? [d, w] : [w, d];
}

export function interiorRoute(ax, az, bx, bz, ZONES, placedEntries, FURNITURE) {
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

  if (bestIdx === -1) return [{ x: bx, z: bz }];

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
    const cx = bestIdx % cols;
    const cy = (bestIdx - cx) / cols;
    pts.push({ x: zone.originX + cx + 0.5, z: zone.originZ + cy + 0.5 });
  }
  return pts;
}

export function setDestination(x, z, ISLAND, HOUSE, ZONES, placedEntries, FURNITURE, pending = null) {
  const e = (x * x) / (ISLAND.walkA * ISLAND.walkA) + (z * z) / (ISLAND.walkB * ISLAND.walkB);
  if (e > 1) {
    const s = 0.98 / Math.sqrt(e);
    x *= s;
    z *= s;
  }

  const nowInside = isInsideHouse(0, 0, HOUSE); // se actualiza desde fuera
  const targetInside = isInsideHouse(x, z, HOUSE);

  const path = [];
  path.pending = pending;

  if (false || targetInside) {
    // Simplificado: se completa desde main.js con el estado real del jugador
    path.push({ x, z });
    return path;
  }

  path.push({ x, z });
  return path;
}

export function cameraRelative(ix, iy, camYaw) {
  const fx = -Math.sin(camYaw);
  const fz = -Math.cos(camYaw);
  const rx = Math.cos(camYaw);
  const rz = -Math.sin(camYaw);
  const dx = fx * iy + rx * ix;
  const dz = fz * iy + rz * ix;
  const len = Math.hypot(dx, dz);
  return len > 1e-4 ? { x: dx / len, z: dz / len } : null;
}