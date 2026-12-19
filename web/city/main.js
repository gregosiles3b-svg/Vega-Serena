// main.js — Puig d'en Fita: escena, Mii jugable, cámara y selector de coordenadas.
import * as THREE from '../vendor/three.module.min.js';
import { loadCityWorld, DEFAULT_CENTER, DEFAULT_RADIUS, MIN_RADIUS, MAX_RADIUS, DEFAULT_STREET, PUIG_CENTER, PUIG_RADIUS } from './world.js';
import { createCharacter } from '../creator/character.js';
import { createFaceCanvas, drawFace } from '../creator/faceTexture.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// ---------------------------------------------------------------------------
// Render básico
// ---------------------------------------------------------------------------
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa8dcf0);
const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 1400);
camera.position.set(0, 26, 38);
camera.lookAt(0, 0, 0);

// ---------------------------------------------------------------------------
// Mii del jugador (reutiliza el creador de personajes)
// ---------------------------------------------------------------------------
const LOOK = {
  skin: '#f6c9a0',
  hair: '#5b3a29',
  shirt: '#ff8f7a',
  pants: '#3d5a80',
  face: {
    eyes: { style: 'round', color: '#3b2a20', size: 1.08, y: 0 },
    brows: { style: 'arched', size: 1, y: 0.08, angle: 0 },
    nose: { style: 'round', size: 0.95, y: 0 },
    mouth: { style: 'smile', size: 1.05, y: 0 },
  },
};

const character = createCharacter();
character.setSkin(LOOK.skin);
character.setHairColor(LOOK.hair);
character.setShirtColor(LOOK.shirt);
character.setPantsColor(LOOK.pants);
character.setHairStyle('short');
character.group.rotation.order = 'YXZ';
character.group.traverse((o) => {
  if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; }
});
const faceCanvas = createFaceCanvas();
drawFace(faceCanvas, LOOK.face, { hairColor: LOOK.hair, skinColor: LOOK.skin });
const faceTex = new THREE.CanvasTexture(faceCanvas);
faceTex.colorSpace = THREE.SRGBColorSpace;
faceTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
character.setFaceTexture(faceTex);
scene.add(character.group);

// Partes del cuerpo para la animación de caminar. Orden que crea character.js:
// pierna izq, zapato izq, pierna der, zapato der, torso, cuello, brazo izq, brazo der, cabeza.
const parts = character.group.children;
const legL = parts[0];
const legR = parts[2];
const armL = parts[6];
const armR = parts[7];
const legBaseYL = legL ? legL.position.y : 0;
const legBaseYR = legR ? legR.position.y : 0;

// ---------------------------------------------------------------------------
// Estado del jugador, cámara y mandos
// ---------------------------------------------------------------------------
const player = { x: 0, y: 0, z: 0, vx: 0, vz: 0, yaw: 0, targetYaw: 0, bob: 0, walk: 0 };
const cam = { yaw: Math.PI * 0.25, pitch: 0.6, dist: 17, targetDist: 17 };
const keys = new Set();
let world = null;
let loading = false;
let clockT = 0;
let last = performance.now();

// Órbita con ratón / táctil (un dedo gira, dos dedos hacen zoom)
const pointers = new Map();
let pinchStart = 0;
let pinchDist0 = 0;
canvas.addEventListener('pointerdown', (e) => {
  try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* nada */ }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
    pinchDist0 = cam.targetDist;
  }
});
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x;
  const dy = e.clientY - p.y;
  p.x = e.clientX;
  p.y = e.clientY;
  if (pointers.size === 1) {
    cam.yaw -= dx * 0.0055;
    cam.pitch = clamp(cam.pitch + dy * 0.0045, 0.2, 1.25);
  } else if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinchStart > 0 && d > 0) cam.targetDist = clamp(pinchDist0 * (pinchStart / d), 7, 34);
  }
});
const endPointer = (e) => { pointers.delete(e.pointerId); pinchStart = 0; };
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  cam.targetDist = clamp(cam.targetDist * (1 + Math.sign(e.deltaY) * 0.09), 7, 34);
}, { passive: false });

const isTyping = (e) => {
  const t = e.target;
  return !!t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA');
};
window.addEventListener('keydown', (e) => {
  if (isTyping(e)) return;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());

// ---------------------------------------------------------------------------
// Lógica del jugador: caminar, colisiones con el mundo y animación
// ---------------------------------------------------------------------------
function stepPlayer(dt) {
  let fwd = 0;
  let str = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) str += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) str -= 1;
  const running = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const maxSpeed = running ? 7.2 : 4.2;

  let tx = 0;
  let tz = 0;
  if (fwd || str) {
    const l = Math.hypot(fwd, str);
    const sy = Math.sin(cam.yaw);
    const cy = Math.cos(cam.yaw);
    // adelante = -dirección de la cámara; derecha = perpendicular
    tx = ((-sy * fwd) + (cy * str)) / l * maxSpeed;
    tz = ((-cy * fwd) + (-sy * str)) / l * maxSpeed;
    player.targetYaw = Math.atan2(tx, tz);
  }
  const k = Math.min(1, dt * 12);
  player.vx += (tx - player.vx) * k;
  player.vz += (tz - player.vz) * k;
  if (Math.abs(player.vx) < 0.01) player.vx = 0;
  if (Math.abs(player.vz) < 0.01) player.vz = 0;

  // Mover y resolver colisiones contra casas, muros, árboles, farolas y límite del mapa
  const res = world.resolvePosition(player.x + player.vx * dt, player.z + player.vz * dt, 0.34);
  player.x = res.x;
  player.z = res.z;

  // Altura del terreno (colina del puig) con suavizado
  const groundY = world.heightAt(player.x, player.z);
  player.y += (groundY - player.y) * Math.min(1, dt * 14);

  // Giro suave hacia la dirección de avance
  let dy = player.targetYaw - player.yaw;
  dy = Math.atan2(Math.sin(dy), Math.cos(dy));
  player.yaw += dy * Math.min(1, dt * 11);

  // Animación de caminar
  const speed = Math.hypot(player.vx, player.vz);
  const moving = speed > 0.25 ? Math.min(1, speed / 4.2) : 0;
  player.walk += (moving - player.walk) * Math.min(1, dt * 10);
  if (speed > 0.2) player.bob += dt * (5.2 + speed * 1.75);
  const w = player.walk;
  const sw = Math.sin(player.bob) * w;
  const sw2 = Math.cos(player.bob) * w;
  if (legL) { legL.rotation.x = sw * 0.62; legL.position.y = legBaseYL + Math.max(0, sw2) * 0.03; }
  if (legR) { legR.rotation.x = -sw * 0.62; legR.position.y = legBaseYR + Math.max(0, -sw2) * 0.03; }
  if (armL) armL.rotation.x = -sw * 0.55;
  if (armR) armR.rotation.x = sw * 0.55;

  character.group.position.set(player.x, player.y + Math.abs(sw2) * 0.03 * w, player.z);
  character.group.rotation.y = player.yaw;
  character.group.rotation.z = Math.sin(player.bob * 0.5) * 0.02 * w;
  character.group.rotation.x = 0.06 * w * (speed > 5 ? 1.25 : 0.75);
}

function updateCamera(dt) {
  cam.dist += (cam.targetDist - cam.dist) * Math.min(1, dt * 7);
  const cp = Math.cos(cam.pitch);
  const tx = player.x;
  const ty = player.y + 1.15;
  const tz = player.z;
  const cx = tx + Math.sin(cam.yaw) * cp * cam.dist;
  const cz = tz + Math.cos(cam.yaw) * cp * cam.dist;
  let cy = ty + Math.sin(cam.pitch) * cam.dist;
  const ground = world ? world.heightAt(cx, cz) : 0;
  if (cy < ground + 1.4) cy = ground + 1.4;
  camera.position.set(cx, cy, cz);
  camera.lookAt(tx, ty + 0.15, tz);
}

// ---------------------------------------------------------------------------
// Interfaz: HUD, velo de carga, avisos
// ---------------------------------------------------------------------------
const badge = $('source-badge');
const posLatLon = $('pos-latlon');
const posAlt = $('pos-alt');
const posPlace = $('pos-place');
const loader = $('loader');
const loaderTitle = $('loader-title');
const loaderText = $('loader-text');
const toastEl = $('toast');
let toastTimer = 0;
let hudAt = 0;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 5200);
}
function showLoader(title, text) {
  loaderTitle.textContent = title;
  loaderText.textContent = text || '';
  loader.classList.remove('hidden');
}
function hideLoader() { loader.classList.add('hidden'); }

function updateHud(now) {
  if (!world || now - hudAt < 120) return;
  hudAt = now;
  const ll = world.toLatLon(player.x, player.z); // [lat, lon]
  posLatLon.textContent = `${ll[0].toFixed(5)}°, ${ll[1].toFixed(5)}°`;
  posAlt.textContent = (player.y+(world.meta?.geo?.offset||0)).toFixed(1)+" m";
  $("panorama").href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint="+ll.join(",");
  const road = world.roadAt(player.x, player.z);
  const lm = world.landmark;
  const dLm = Math.hypot(player.x - lm.x, player.z - lm.z);
  let place;
  const ent = world.entrance;
  if (ent && Math.hypot(player.x - ent.x, player.z - ent.z) < 7.5) place = '🏨 Sirenis Hotel Club Siesta';
  else if (!world.meta?.geo && dLm < 14) place = '⛰️ Cima del puig';
  else if (road && road.name) place = `${road.name} · ${road.surface}`;
  else if (road && road.plaza) place = `${road.plaza} · plaza`;
  else place = 'Zona libre';
  posPlace.textContent = place;
}

function setBadge(w) {
 const g=w.meta?.geo
 $('pictures').replaceChildren()
 $('coverage').textContent=g?'Terreno IGN · malla de 5 m. Alturas OSM en metros: '+g.meters+'. Estimadas por plantas: '+g.cadastre+' del Catastro y '+g.levels+' de OSM. Sin dato confirmado: '+g.unknown+'. Fotos cercanas: '+g.photos.length+'.':'Sin cobertura local. Relieve simulado.'
 for(const p of g?.photos||[]){
 const a=document.createElement('a'),img=new Image()
 a.href=p.link;a.target='_blank';a.rel='noopener noreferrer'
 img.loading='lazy';img.src=p.url;img.alt='Foto de KartaView';img.referrerPolicy='no-referrer'
 a.append(img,'KartaView · '+p.day+' ↗');$('pictures').append(a)
 }

  badge.classList.remove('badge-wait', 'badge-osm', 'badge-fallback');
  if (w.source === 'osm') {
    badge.classList.add('badge-osm');
    badge.textContent = `Datos reales de OpenStreetMap · ${w.stats.buildings} edificios · ${w.stats.roads} calles · ${w.stats.trees} árboles`;
    badge.title = badge.textContent;
  } else {
    badge.classList.add('badge-fallback');
    badge.textContent = `Mapa de ejemplo (sin conexión): ${w.fallbackReason || 'Overpass no disponible'}`;
    badge.title = badge.textContent;
  }
}

// ---------------------------------------------------------------------------
// Carga / recarga del mundo
// ---------------------------------------------------------------------------
async function loadWorld(opts) {
  if (loading) return false;
  const lat = Number(opts.lat);
  const lon = Number(opts.lon);
  const radius = Number.isFinite(Number(opts.radius)) ? clamp(Number(opts.radius), MIN_RADIUS, MAX_RADIUS) : DEFAULT_RADIUS;
  const mode = opts.mode === 'fallback' ? 'fallback' : 'auto';
  if (!Number.isFinite(lat) || lat < -85 || lat > 85) { showToast('La latitud debe estar entre -85 y 85.'); return false; }
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) { showToast('La longitud debe estar entre -180 y 180.'); return false; }

  loading = true;
  badge.className = 'badge badge-wait';
  badge.textContent = mode === 'fallback' ? 'Preparando la manzana de ejemplo…' : 'Buscando datos reales de OpenStreetMap…';
  showLoader("Construyendo Puig d'en Fita…", mode === 'fallback' ? 'Colocando calles, casas y plazas de ejemplo' : 'Conectando con Overpass…');
  try {
    if (world) { world.dispose(); world = null; }
    // Deja que el velo de carga se pinte antes de la descarga o de construir la escena
    await new Promise((r) => setTimeout(r, 50));
    const w = await loadCityWorld(scene, {
      lat, lon, radius, mode,
      focusStreet: mode === 'auto' ? DEFAULT_STREET : '',
      anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()),
      onStatus: (st) => {
        if (st.phase === 'fetch') {
          showLoader('Buscando en OpenStreetMap…', 'Edificios, calles y parcelas reales · si tarda o falla, entra el mapa de ejemplo');
        } else if (st.phase === 'build') {
          loaderTitle.textContent = 'Dando color a la ciudad…';
          loaderText.textContent = st.message;
        } else if (st.phase === 'fallback') {
          loaderTitle.textContent = mode === 'fallback' ? 'Preparando la manzana de ejemplo…' : 'Overpass no responde…';
          loaderText.textContent = st.message;
        }
      },
    });
    world = w;

    // Colocar al Mii en el punto de aparición libre
    player.x = w.spawn.x;
    player.z = w.spawn.z;
    player.y = w.spawn.y;
    player.vx = 0;
    player.vz = 0;
    player.yaw = w.spawn.yaw;
    player.targetYaw = w.spawn.yaw;
    player.bob = 0;
    player.walk = 0;
    if (legL) { legL.rotation.x = 0; legL.position.y = legBaseYL; }
    if (legR) { legR.rotation.x = 0; legR.position.y = legBaseYR; }
    if (armL) armL.rotation.x = 0;
    if (armR) armR.rotation.x = 0;
    character.group.position.set(player.x, player.y, player.z);
    character.group.rotation.set(0, player.yaw, 0);
    cam.yaw = w.spawn.yaw + Math.PI + (w.spawn.atEntrance ? 0.88 : 0);
    cam.pitch = w.spawn.atEntrance ? 0.5 : 0.6;
    cam.targetDist = w.source === 'fallback' ? 18 : (w.spawn.atEntrance ? 15 : 16);
    cam.dist = cam.targetDist;

    setBadge(w);
    world.update(0.016, clockT, player);
    updateCamera(1);
    updateHud(0);
    await new Promise((r) => setTimeout(r, 90));
    hideLoader();
    if (w.source === 'fallback') showToast(`Mapa de ejemplo activo · ${w.fallbackReason || 'Overpass no disponible'}`);
    return true;
  } catch (err) {
    console.error('[ciudad] Error al cargar el mundo:', err);
    hideLoader();
    badge.className = 'badge badge-fallback';
    badge.textContent = 'No se pudo cargar la ciudad';
    showToast(`No se pudo cargar la ciudad: ${(err && err.message) || err}`);
    return false;
  } finally {
    loading = false;
  }
}

const readInputs = () => ({
  lat: parseFloat($('lat-input').value),
  lon: parseFloat($('lon-input').value),
  radius: parseFloat($('radius-select').value) || DEFAULT_RADIUS,
});

function applyFromInputs(mode) {
  const v = readInputs();
  if (!Number.isFinite(v.lat) || v.lat < -85 || v.lat > 85) { showToast('La latitud debe estar entre -85 y 85.'); $('lat-input').focus(); return; }
  if (!Number.isFinite(v.lon) || v.lon < -180 || v.lon > 180) { showToast('La longitud debe estar entre -180 y 180.'); $('lon-input').focus(); return; }
  loadWorld({ lat: v.lat, lon: v.lon, radius: v.radius, mode });
}

$('apply-btn').addEventListener('click', () => applyFromInputs('auto'));
$('demo-btn').addEventListener('click', () => applyFromInputs('fallback'));
$('reset-btn').addEventListener('click', () => {
  $('lat-input').value = DEFAULT_CENTER.lat.toFixed(5);
  $('lon-input').value = DEFAULT_CENTER.lon.toFixed(5);
  $('radius-select').value = String(DEFAULT_RADIUS);
  loadWorld({ lat: DEFAULT_CENTER.lat, lon: DEFAULT_CENTER.lon, radius: DEFAULT_RADIUS, mode: 'auto' });
});
$('old').onclick=()=>{$('lat-input').value='38.9864';$('lon-input').value='1.54';$('radius-select').value='250';applyFromInputs('auto')}
$('puig-btn').addEventListener('click', () => {
  $('lat-input').value = PUIG_CENTER.lat.toFixed(5);
  $('lon-input').value = PUIG_CENTER.lon.toFixed(5);
  $('radius-select').value = String(PUIG_RADIUS);
  loadWorld({ lat: PUIG_CENTER.lat, lon: PUIG_CENTER.lon, radius: PUIG_RADIUS, mode: 'auto' });
});
for (const id of ['lat-input', 'lon-input']) {
  $(id).addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); applyFromInputs('auto'); }
  });
}
$('radius-select').addEventListener('change', () => applyFromInputs('auto'));

// ---------------------------------------------------------------------------
// Bucle de render y redimensionado
// ---------------------------------------------------------------------------
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
  last = now;
  if (world) {
    clockT += dt;
    stepPlayer(dt);
    world.update(dt, clockT, player);
    updateCamera(dt);
    updateHud(now);
  }
  renderer.render(scene, camera);
}

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
}
window.addEventListener('resize', onResize);

// ---------------------------------------------------------------------------
// Gancho de depuración / pruebas
// ---------------------------------------------------------------------------
window.__city = {
  get world() { return world; },
  get ready() { return !!world && !loading; },
  get loading() { return loading; },
  get player() {
    const p = { x: player.x, y: player.y, z: player.z, yaw: player.yaw, vx: player.vx, vz: player.vz };
    if (world) { const ll = world.toLatLon(p.x, p.z); p.lat = ll[0]; p.lon = ll[1]; }
    return p;
  },
  get camera() { return { yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist }; },
  setKeys(list) { keys.clear(); for (const k of list || []) keys.add(k); },
  clearKeys() { keys.clear(); },
  teleport(x, z) {
    if (!world) return null;
    const r = world.resolvePosition(x, z, 0.34);
    player.x = r.x; player.z = r.z; player.y = world.heightAt(r.x, r.z);
    player.vx = 0; player.vz = 0; player.bob = 0;
    return { x: player.x, z: player.z, y: player.y };
  },
  face(yaw) { player.yaw = yaw; player.targetYaw = yaw; },
  orbit(yaw, pitch) { cam.yaw = yaw; if (Number.isFinite(pitch)) cam.pitch = clamp(pitch, 0.2, 1.25); },
  zoom(d) { cam.targetDist = clamp(d, 7, 34); cam.dist = cam.targetDist; },
  collides(x, z) { return world ? world.collides(x, z) : null; },
  resolve(x, z) { return world ? world.resolvePosition(x, z, 0.34) : null; },
  roadAt(x, z) { return world ? world.roadAt(x, z) : null; },
  heightAt(x, z) { return world ? world.heightAt(x, z) : null; },
  stats() {
    if (!world) return null;
    return {
      ...world.stats, source: world.source, fallbackReason: world.fallbackReason,
      spawn: world.spawn, landmark: world.landmark, colliders: world.colliders,
      endpoint: world.meta && world.meta.endpoint, center: world.center, radius: world.radius, playRadius: world.playRadius,
    };
  },
  reload(opts) {
    const o = opts || {};
    return loadWorld({
      lat: Number.isFinite(o.lat) ? o.lat : (world ? world.center.lat : DEFAULT_CENTER.lat),
      lon: Number.isFinite(o.lon) ? o.lon : (world ? world.center.lon : DEFAULT_CENTER.lon),
      radius: Number.isFinite(o.radius) ? o.radius : (world ? world.radius : DEFAULT_RADIUS),
      mode: o.mode,
    });
  },
  scene, renderer, threeCamera: camera, character,
};

// ---------------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------------
requestAnimationFrame(frame);
loadWorld({ lat: DEFAULT_CENTER.lat, lon: DEFAULT_CENTER.lon, radius: DEFAULT_RADIUS, mode: 'auto' });
