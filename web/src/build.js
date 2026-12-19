// Modo construcción para Vega Serena (isla).
// Extraído de web/src/main.js.
// Se importa en main.js y se inicializa pasando las referencias necesarias.

import { clamp } from './input.js';
import { footprintSize } from './player.js';

export const build = {
  active: false,
  itemId: 'silla',
  rotation: 0,
  zone: null,
  gx: 0,
  gy: 0,
  valid: false,
  hasPoint: false,
  ghost: null,
  lastX: 0,
  lastY: 0,
  hold: null,
};

let highlightMesh = null;
let highlightMat = null;

export function getBuild() { return build; }
export function setHighlightMesh(mesh, mat) { highlightMesh = mesh; highlightMat = mat; }

export function disposeGhost() {
  if (!build.ghost) return;
  build.ghost.traverse((o) => {
    if (o.isMesh && o.material && o.material.dispose) o.material.dispose();
  });
  if (highlightMesh && highlightMesh.parent) highlightMesh.parent.remove(highlightMesh);
  build.ghost = null;
}

export function selectBuildItem(itemId, FURNITURE, createFurniture, scene, onGhostCreated) {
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
  if (highlightMesh) highlightMesh.visible = false;
  if (hadPoint && build.active && onGhostCreated) onGhostCreated(build.lastX, build.lastY);
}

export function hideGhost() {
  build.hasPoint = false;
  build.valid = false;
  if (build.ghost) build.ghost.visible = false;
  if (highlightMesh) highlightMesh.visible = false;
}

export function rotateBuild() {
  if (!build.active) return;
  build.rotation = (build.rotation + 1) % 4;
}

export function costText(cost, RESOURCES) {
  return Object.entries(cost).map(([id, n]) => `${RESOURCES[id].name} x${n}`).join(', ');
}