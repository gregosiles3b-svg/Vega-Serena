// Input y cámara para Vega Serena (isla).
// Extraído de web/src/main.js.
// Se importa en main.js y se inicializa pasando referencias del DOM y callbacks.

import { MathUtils } from '../vendor/three.module.min.js';

const degToRad = MathUtils.degToRad;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const pressed = new Set();
const keys = { x: 0, y: 0 };

export function updateKeys() {
  keys.x = (pressed.has('KeyD') || pressed.has('ArrowRight') ? 1 : 0) - (pressed.has('KeyA') || pressed.has('ArrowLeft') ? 1 : 0);
  keys.y = (pressed.has('KeyW') || pressed.has('ArrowUp') ? 1 : 0) - (pressed.has('KeyS') || pressed.has('ArrowDown') ? 1 : 0);
}

export function setupKeyboard() {
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    pressed.add(e.code);
    updateKeys();
  });
  window.addEventListener('keyup', (e) => {
    pressed.delete(e.code);
    updateKeys();
  });
  window.addEventListener('blur', () => {
    pressed.clear();
    updateKeys();
  });
}

export { pressed, keys, clamp };

// Joystick
export const joy = { active: false, pointerId: null, originX: 0, originY: 0, x: 0, y: 0, strength: 0, radius: 62 };

export function isInJoystickZone(x, y) {
  return x <= window.innerWidth * 0.42 && y >= window.innerHeight * 0.1;
}

export function startJoystick(id, x, y, ui) {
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

export function updateJoystick(x, y) {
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
  joy.uiKnobTransform = `translate(calc(-50% + ${dx * joy.radius}px), calc(-50% + ${dy * joy.radius}px))`;
}

export function endJoystick(ui) {
  joy.active = false;
  joy.pointerId = null;
  joy.x = 0;
  joy.y = 0;
  joy.strength = 0;
  ui.joystick.classList.add('hidden');
}

export function cancelJoystick(ui) {
  if (joy.active) endJoystick(ui);
}

// Cámara
export const PITCH_MIN = degToRad(33);
export const PITCH_MAX = degToRad(62);
export const DIST_MIN = 9;
export const DIST_MAX = 26;

export function createCamera() {
  return {
    yaw: degToRad(45),
    pitch: degToRad(40),
    dist: 17,
    targetYaw: degToRad(45),
    targetPitch: degToRad(40),
    targetDist: 17,
    pivot: { x: 0, y: 0.55, z: 0 },
  };
}

export function updateCamera(dt, cam, player, camera) {
  const k = 1 - Math.exp(-8 * dt);
  cam.pivot.x += (player.x - cam.pivot.x) * k;
  cam.pivot.z += (player.z - cam.pivot.z) * k;
  cam.pivot.y += (0.55 - cam.pivot.y) * (1 - Math.exp(-6 * dt));

  const k2 = 1 - Math.exp(-10 * dt);
  cam.yaw += (cam.targetYaw - cam.yaw) * k2;
  cam.pitch += (cam.targetPitch - cam.pitch) * k2;
  cam.dist += (cam.targetDist - cam.dist) * k;

  const cp = Math.cos(cam.pitch);
  const sp = Math.sin(cam.pitch);
  camera.position.set(
    cam.pivot.x + Math.sin(cam.yaw) * cp * cam.dist,
    cam.pivot.y + sp * cam.dist,
    cam.pivot.z + Math.cos(cam.yaw) * cp * cam.dist,
  );
  camera.lookAt(cam.pivot);
}

// Eventos táctiles y ratón (puntero)
export const pointers = new Map();
export const gesture = { active: false, prevDist: 0, prevMidX: 0, prevMidY: 0, startMidX: 0, startMidY: 0, passedDead: false };
export let tapState = null;
export const mouseState = { down: false, orbiting: false, ghosting: false, startX: 0, startY: 0, startT: 0, lastX: 0, lastY: 0 };

export function onPointerDown(e, ui, onJoystickStart, onJoystickMove, onTapStart) {
  const p = {
    id: e.pointerId, x: e.clientX, y: e.clientY,
    startX: e.clientX, startY: e.clientY, startT: performance.now(), role: 'none',
  };
  pointers.set(p.id, p);

  if (pointers.size >= 2) {
    tapState = null;
    if (ui && ui.joystick && joy.active) endJoystick(ui);
    const pts = [...pointers.values()];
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

  if (isInJoystickZone(p.x, p.y)) {
    p.role = 'joystick';
    if (onJoystickStart) onJoystickStart(p.id, p.x, p.y, ui);
  } else {
    p.role = 'tap';
    tapState = { pointerId: p.id, startX: p.x, startY: p.y, startT: p.startT };
    if (onTapStart) onTapStart(p);
  }
}

export function onPointerMove(e, onJoystickUpdate, onCameraGesture) {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  p.x = e.clientX;
  p.y = e.clientY;

  if (gesture.active) {
    if (pointers.size >= 2 && onCameraGesture) {
      const pts = [...pointers.values()];
      const a = pts[0];
      const b = pts[1];
      onCameraGesture(Math.hypot(a.x - b.x, a.y - b.y), (a.x + b.x) / 2, (a.y + b.y) / 2);
    }
    return;
  }

  if (p.role === 'joystick' && joy.pointerId === p.id && onJoystickUpdate) {
    onJoystickUpdate(p.x, p.y);
  }
}

export function onPointerUp(e, onJoystickEnd, onTapEnd) {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  pointers.delete(p.id);

  if (gesture.active) {
    if (pointers.size < 2) {
      gesture.active = false;
      for (const q of pointers.values()) q.role = 'none';
    }
    return;
  }

  if (p.role === 'joystick' && joy.pointerId === p.id) {
    if (onJoystickEnd) onJoystickEnd();
    return;
  }

  if (p.role === 'tap' && tapState && tapState.pointerId === p.id) {
    tapState = null;
    const dur = performance.now() - p.startT;
    const moved = Math.hypot(e.clientX - p.startX, e.clientY - p.startY);
    if (onTapEnd && dur <= 300 && moved <= 14) onTapEnd(e.clientX, e.clientY);
  }
}

export function onPointerCancel(e) {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  pointers.delete(p.id);
  if (p.role === 'joystick' && joy.pointerId === p.id) endJoystick({ joystick: { classList: { add: () => {} } } });
  if (p.role === 'tap' && tapState && tapState.pointerId === p.id) tapState = null;
  if (gesture.active && pointers.size < 2) gesture.active = false;
}

// Ratón (escritorio)
export function onMouseDown(e) {
  if (e.button === 2 || e.button === 1) {
    mouseState.orbiting = true;
    mouseState.lastX = e.clientX;
    mouseState.lastY = e.clientY;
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
}

export function onMouseMove(e, onOrbit) {
  if (mouseState.orbiting && onOrbit) {
    const dx = e.clientX - mouseState.lastX;
    const dy = e.clientY - mouseState.lastY;
    mouseState.lastX = e.clientX;
    mouseState.lastY = e.clientY;
    onOrbit(dx, dy);
    return;
  }
  if (!mouseState.down) return;
}

export function onMouseUp(e) {
  if (mouseState.orbiting && (e.button === 2 || e.button === 1)) {
    mouseState.orbiting = false;
    return;
  }
  if (e.button !== 0 || !mouseState.down) return;
  mouseState.down = false;
  mouseState.ghosting = false;
}

export function onWheel(e, cam) {
  e.preventDefault();
  cam.targetDist = clamp(cam.targetDist + Math.sign(e.deltaY) * 1.1, DIST_MIN, DIST_MAX);
}

export function applyCameraGesture(dist, midX, midY, gesture, cam) {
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