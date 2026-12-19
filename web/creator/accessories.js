// accessories.js
// Gorras/sombreros, pendientes y piercings. Todo cuelga de headGroup y se
// recoloca automaticamente segun la forma de la cabeza (redonda/cuadrada/alargada).
import * as THREE from '../vendor/three.module.min.js';
import { HEAD_SHAPES, HEAD_CENTER_Y } from './character.js';

export const HATS = [
  { id: 'none', name: 'Ninguno', coversTop: false },
  { id: 'cap', name: 'Gorra de béisbol', coversTop: true },
  { id: 'capBack', name: 'Gorra hacia atrás', coversTop: true },
  { id: 'beanie', name: 'Gorro de lana (Beanie)', coversTop: true },
  { id: 'fedora', name: 'Sombrero Fedora', coversTop: true },
  { id: 'beret', name: 'Gorra plana / Boina', coversTop: true },
  { id: 'tophat', name: 'Sombrero de copa', coversTop: true },
  { id: 'cowboy', name: 'Sombrero vaquero', coversTop: true },
  { id: 'bucket', name: 'Gorro de pescador (Bucket)', coversTop: true },
  { id: 'visor', name: 'Visera deportiva', coversTop: false },
  { id: 'pilot', name: 'Gorra de piloto', coversTop: true },
  { id: 'headband', name: 'Cinta de pelo / Bandana', coversTop: false },
];

export const EARRINGS = [
  { id: 'none', name: 'Sin pendientes' },
  { id: 'hoopSmall', name: 'Aro pequeño' },
  { id: 'hoopLarge', name: 'Aro grande' },
  { id: 'gem', name: 'Botón / diamante' },
  { id: 'cross', name: 'Cruz' },
  { id: 'feather', name: 'Pluma colgante' },
];

export const EARRING_SIDES = [
  { id: 'left', name: 'Izquierda' },
  { id: 'right', name: 'Derecha' },
  { id: 'both', name: 'Ambas' },
];

export const METALS = [
  { id: 'gold', name: 'Oro', color: '#f5c542', metalness: 0.85, roughness: 0.24 },
  { id: 'silver', name: 'Plata', color: '#dfe4ec', metalness: 0.88, roughness: 0.2 },
  { id: 'black', name: 'Negro', color: '#34343e', metalness: 0.8, roughness: 0.35 },
  { id: 'neon', name: 'Neón', color: '#9dff3d', metalness: 0.2, roughness: 0.35, emissive: '#86ff24', emissiveIntensity: 0.9 },
];

// Lados: -1 = izquierda del espectador (derecha del personaje), +1 = derecha.
const SIDES = { none: [], left: [-1], right: [1], both: [-1, 1] };

// ---------------------------------------------------------------------------
// Ajuste a la forma de la cabeza
// ---------------------------------------------------------------------------
function makeFit(shapeKey) {
  const s = HEAD_SHAPES[shapeKey] || HEAD_SHAPES.round;
  const cy = HEAD_CENTER_Y;
  const w = (t) => Math.pow(Math.max(1e-4, 1 - Math.pow(Math.min(1, Math.abs(t)), s.exp)), 1 / s.exp);
  const fit = {
    shape: shapeKey,
    rx: s.rx,
    ry: s.ry,
    rz: s.rz,
    exp: s.exp,
    cy,
    topY: cy + s.ry,
    topT: 1,
    // altura (y local de headGroup) para t en [-1, 1] (0 = centro, 1 = arriba)
    heightAt: (t) => cy + s.ry * t,
    // semiancho / semiprofundidad de la cabeza a la altura t
    widthAt: (t) => s.rx * w(t),
    depthAt: (t) => s.rz * w(t),
    zr: s.rz / s.rx,
    // radio (en x; en z se multiplica por zr) que envuelve toda la rebanada de la
    // cabeza a la altura t, incluidas las esquinas diagonales de la forma cuadrada
    crownR(t) {
      const k = Math.pow(Math.min(1, Math.abs(t)), s.exp);
      return s.rx * Math.SQRT2 * Math.pow(Math.max(1e-4, (1 - k) / 2), 1 / s.exp);
    },
    // punto de la superficie frontal para coordenadas visuales de la cara
    faceSurface(fx, fy, out = 0) {
      const fz = Math.sqrt(Math.max(0.0001, 1 - fx * fx - fy * fy));
      const k = Math.pow(Math.pow(Math.abs(fx), s.exp) + Math.pow(Math.abs(fy), s.exp) + Math.pow(fz, s.exp), 1 / s.exp) || 1;
      return new THREE.Vector3((fx / k) * s.rx, cy + (fy / k) * s.ry, (fz / k) * s.rz + out);
    },
    earAnchor(sd) {
      return { x: sd * (s.rx + 0.03), y: cy - 0.045, z: 0.035 };
    },
  };
  return fit;
}

// ---------------------------------------------------------------------------
// Utilidades de construccion
// ---------------------------------------------------------------------------
function makeMat(color, opts = {}) {
  const m = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color || '#ffffff'),
    roughness: opts.roughness ?? 0.8,
    metalness: opts.metalness ?? 0,
    side: opts.side ?? THREE.DoubleSide,
  });
  if (opts.emissive) {
    m.emissive = new THREE.Color(opts.emissive);
    m.emissiveIntensity = opts.emissiveIntensity ?? 0.8;
  }
  return m;
}

function metalMat(id) {
  const def = METALS.find((m) => m.id === id) || METALS[0];
  return makeMat(def.color, {
    metalness: def.metalness,
    roughness: def.roughness,
    emissive: def.emissive,
    emissiveIntensity: def.emissiveIntensity,
    side: THREE.FrontSide,
  });
}

function put(parent, geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.scale.set(sx, sy, sz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function disposeGroup(g) {
  g.traverse((o) => {
    if (o.isMesh) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
        else o.material.dispose();
      }
    }
  });
  g.clear();
}

const domeGeo = () => new THREE.SphereGeometry(1, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2);

// Radio que envuelve cabeza + pelo (el pelo va un 5.5% por fuera) a la altura t.
const wrapR = (fit, t) => fit.crownR(t) * 1.06 + 0.012;

// Copa semiesferica que arranca en la altura rimT (t normalizado) y llega hasta arriba.
// Se calcula numericamente para que envuelva cabeza y pelo en todas las alturas.
function capFit(fit, rimT, margin = 0.04, topMargin = 0.06) {
  const rimY = fit.heightAt(rimT);
  const topY = fit.topY + Math.max(topMargin, fit.ry * 0.05 + 0.03);
  const h = topY - rimY;
  let rx = 0;
  for (let i = 0; i <= 24; i++) {
    const t = rimT + (1 - rimT) * (i / 24);
    const frac = Math.min(0.999, ((t - rimT) * fit.ry) / h);
    const need = (wrapR(fit, t) + margin) / Math.sqrt(1 - frac * frac);
    if (need > rx) rx = need;
  }
  return { rimY, topY, h, rx, rz: rx * fit.zr };
}

// Banda/aro que rodea la cabeza a la altura tCenter (cubre toda su altura).
function addBand(g, material, fit, tCenter, height, margin = 0.03, tilt = 0, yShift = 0) {
  const halfT = (height / 2 + Math.abs(yShift)) / fit.ry;
  let r = 0;
  for (let i = 0; i <= 8; i++) {
    r = Math.max(r, wrapR(fit, tCenter + halfT * ((i / 8) * 2 - 1)));
  }
  r += margin;
  return put(
    g, new THREE.CylinderGeometry(1, 1, height, 44, 1, true), material,
    0, fit.heightAt(tCenter) + yShift, 0, tilt, 0, 0,
    r, 1, r * fit.zr,
  );
}

// ---------------------------------------------------------------------------
// Gorras y sombreros
// ---------------------------------------------------------------------------
function buildCap(g, fit, P, S, backwards) {
  const cf = capFit(fit, 0.55, 0.045, 0.06);
  put(g, domeGeo(), P, 0, cf.rimY, 0, 0, 0, 0, cf.rx, cf.h, cf.rz);
  put(g, new THREE.SphereGeometry(0.048, 16, 12), S, 0, cf.topY + 0.01, 0, 0, 0, 0, 1, 0.8, 1);
  const dir = backwards ? -1 : 1;
  // visera
  put(
    g, new THREE.SphereGeometry(1, 26, 12), S,
    0, cf.rimY + 0.01, dir * (cf.rz * 0.86 + fit.rz * 0.3), dir * 0.17, 0, 0,
    cf.rx * 0.74, 0.026, fit.rz * 0.52,
  );
  if (backwards) {
    // correa/abertura delante
    put(g, new THREE.BoxGeometry(cf.rx * 0.46, 0.05, 0.035), S, 0, cf.rimY + 0.05, cf.rz * 0.97, -0.15, 0, 0);
  } else {
    // boton de ajuste atras
    put(g, new THREE.SphereGeometry(0.032, 12, 10), S, 0, cf.rimY + 0.02, -cf.rz * 1.0);
  }
}

function buildBeanie(g, fit, P, S) {
  const cf = capFit(fit, 0.36, 0.04, 0.075);
  put(g, domeGeo(), P, 0, cf.rimY, 0, 0, 0, 0, cf.rx, cf.h, cf.rz);
  addBand(g, S, fit, 0.36, 0.125, 0.055, 0, -0.02);
  put(g, new THREE.SphereGeometry(0.105, 18, 14), S, 0, cf.topY + 0.065, 0);
}

function buildFedora(g, fit, P, S) {
  const rimY = fit.heightAt(0.4);
  const zr = fit.zr;
  const baseY = rimY + 0.03;
  const bot = wrapR(fit, 0.4) + 0.035;
  const top = bot * 0.8;
  const h = fit.ry * 0.74 + 0.1;
  const brim = bot * 1.56;
  // ala
  put(g, new THREE.CylinderGeometry(1, 1, 0.036, 46), P, 0, rimY + 0.022, 0, 0, 0, 0, brim, 1, brim * zr);
  // copa
  put(g, new THREE.CylinderGeometry(top, bot, h, 32), P, 0, baseY + h / 2, 0, 0, 0, 0, 1, 1, zr);
  put(g, new THREE.SphereGeometry(1, 30, 14), P, 0, baseY + h, 0, 0, 0, 0, top, 0.06, top * zr);
  // cinta
  put(g, new THREE.CylinderGeometry(bot * 0.995, bot * 1.015, 0.095, 32, 1, true), S, 0, baseY + 0.07, 0, 0, 0, 0, 1.005, 1, zr * 1.005);
}

function buildBeret(g, fit, P, S) {
  const y = fit.topY - fit.ry * 0.02;
  const sx = Math.max(fit.rx * 1.34, wrapR(fit, 0.72) * 1.18);
  const sy = fit.ry * 0.52;
  // boina esponjosa, ligeramente ladeada
  put(g, new THREE.SphereGeometry(1, 36, 18), P, -0.02, y + 0.02, -0.015, 0.05, 0, 0.14, sx, sy, sx * fit.zr);
  // banda inferior ceñida
  addBand(g, S, fit, 0.62, 0.09, 0.05, 0.08, 0.015);
  // rabillo superior
  put(g, new THREE.SphereGeometry(0.035, 10, 8), P, -0.05, y + sy + 0.02, -0.01);
}

function buildTopHat(g, fit, P, S) {
  const rimY = fit.heightAt(0.4);
  const zr = fit.zr;
  const baseY = rimY + 0.03;
  const bot = wrapR(fit, 0.4) + 0.035;
  const top = bot * 1.04;
  const h = fit.ry * 1.18 + 0.22;
  const brim = bot * 1.36;
  // ala
  put(g, new THREE.CylinderGeometry(1, 1, 0.036, 46), P, 0, rimY + 0.022, 0, 0, 0, 0, brim, 1, brim * zr);
  // copa alta
  put(g, new THREE.CylinderGeometry(top, bot, h, 34), P, 0, baseY + h / 2, 0, 0, 0, 0, 1, 1, zr);
  put(g, new THREE.SphereGeometry(1, 30, 10), P, 0, baseY + h, 0, 0, 0, 0, top * 1.005, 0.05, top * 1.005 * zr);
  // cinta
  put(g, new THREE.CylinderGeometry(bot * 0.99, bot * 1.02, 0.1, 34, 1, true), S, 0, baseY + 0.075, 0, 0, 0, 0, 1.005, 1, zr * 1.005);
}

function buildCowboy(g, fit, P, S) {
  const rimY = fit.heightAt(0.4);
  const zr = fit.zr;
  const baseY = rimY + 0.03;
  const bot = wrapR(fit, 0.4) + 0.035;
  const top = bot * 0.74;
  const h = fit.ry * 0.82 + 0.1;
  const brim = bot * 1.7;
  const brimZ = brim * zr * 0.9;
  // ala ancha
  put(g, new THREE.CylinderGeometry(1, 1, 0.034, 48), P, 0, rimY + 0.02, 0, 0, 0, 0, brim, 1, brimZ);
  // bordes laterales levantados
  const wsx = bot * 0.28;
  for (const sd of [-1, 1]) {
    put(g, new THREE.SphereGeometry(1, 22, 12), P, sd * (brim - wsx * 0.55), rimY + 0.072, 0, 0, 0, 0, wsx, 0.075, brimZ * 0.97);
  }
  // copa
  put(g, new THREE.CylinderGeometry(top, bot, h, 32), P, 0, baseY + h / 2, 0, 0, 0, 0, 1, 1, zr);
  // tapa con pinzado central
  for (const sd of [-1, 1]) {
    put(g, new THREE.SphereGeometry(1, 18, 12), P, sd * top * 0.36, baseY + h + 0.03, 0, 0, 0, 0, top * 0.42, 0.06, top * 0.62 * zr);
  }
  // cinta y hebilla
  put(g, new THREE.CylinderGeometry(bot * 0.99, bot * 1.015, 0.085, 32, 1, true), S, 0, baseY + 0.065, 0, 0, 0, 0, 1.005, 1, zr * 1.005);
  put(g, new THREE.BoxGeometry(0.075, 0.062, 0.03), metalMat('gold'), 0, baseY + 0.068, bot * 1.01);
}

function buildBucket(g, fit, P, S) {
  const rimT = 0.46;
  const rimY = fit.heightAt(rimT);
  const zr = fit.zr;
  const r = wrapR(fit, rimT) + 0.045;
  const topR = r * 0.82;
  const crownH = fit.ry * 0.46 + 0.02;
  // copa
  put(g, new THREE.CylinderGeometry(topR, r, crownH, 34), P, 0, rimY + crownH / 2 - 0.015, 0, 0, 0, 0, 1, 1, zr);
  put(g, domeGeo(), P, 0, rimY + crownH - 0.018, 0, 0, 0, 0, topR, fit.ry * 0.34, topR * zr);
  // falda inclinada hacia abajo
  put(g, new THREE.CylinderGeometry(r * 1.02, r * 1.46, 0.17, 36, 1, true), P, 0, rimY - 0.045, 0, 0, 0, 0, 1, 1, zr);
  // cinta
  put(g, new THREE.CylinderGeometry(r * 1.0, r * 1.02, 0.06, 34, 1, true), S, 0, rimY + 0.045, 0, 0, 0, 0, 1.01, 1, zr * 1.01);
}

function buildVisor(g, fit, P, S) {
  const rimT = 0.42;
  const rimY = fit.heightAt(rimT);
  const bandR = wrapR(fit, rimT) + 0.04;
  // banda elastica (deja ver el pelo de arriba)
  addBand(g, P, fit, rimT, 0.1, 0.04, 0.07, 0);
  // visera
  put(g, new THREE.SphereGeometry(1, 26, 12), S, 0, rimY + 0.005, bandR * fit.zr * 0.97 + fit.rz * 0.38, 0.17, 0, 0, bandR * 0.7, 0.028, fit.rz * 0.52);
}

function buildPilot(g, fit, P, S) {
  const cf = capFit(fit, 0.44, 0.035, 0.05);
  put(g, domeGeo(), P, 0, cf.rimY, 0, 0, 0, 0, cf.rx, cf.h, cf.rz);
  // orejeras
  const fx = fit.rx + 0.045;
  for (const sd of [-1, 1]) {
    put(g, new THREE.SphereGeometry(1, 18, 14), P, sd * fx, fit.heightAt(0.05) - 0.06, 0.02, 0, 0, 0, 0.105, 0.19, 0.12);
  }
  // correa de las gafas
  addBand(g, S, fit, 0.34, 0.06, 0.05, 0.05, 0);
  // gafas de aviador
  const lensMat = makeMat('#bfe9ff', { roughness: 0.15, metalness: 0.25, emissive: '#8fd8ff', emissiveIntensity: 0.18, side: THREE.FrontSide });
  const frameOut = 0.082;
  const tube = 0.026;
  for (const sd of [-1, 1]) {
    const p = fit.faceSurface(sd * 0.29, 0.34, 0.05);
    put(g, new THREE.TorusGeometry(frameOut, tube, 12, 26), S, p.x, p.y, p.z);
    put(g, new THREE.CylinderGeometry(frameOut - 0.005, frameOut - 0.005, 0.03, 22), lensMat, p.x, p.y, p.z, Math.PI / 2, 0, 0);
  }
  const mid = fit.faceSurface(0, 0.34, 0.05);
  put(g, new THREE.BoxGeometry(0.085, 0.034, 0.036), S, 0, mid.y, mid.z - 0.005);
}

function buildHeadband(g, fit, P, S) {
  const t = 0.36;
  addBand(g, P, fit, t, 0.085, 0.03, 0.08, 0);
  // nudo lateral con dos puntas
  const kx = wrapR(fit, t) + 0.035;
  const ky = fit.heightAt(t);
  const kz = -kx * fit.zr * 0.35;
  put(g, new THREE.SphereGeometry(0.055, 14, 12), S, kx * 0.97, ky, kz);
  put(g, new THREE.SphereGeometry(1, 14, 10), S, kx + 0.02, ky + 0.025, kz - 0.055, 0.4, 0, -0.55, 0.035, 0.09, 0.052);
  put(g, new THREE.SphereGeometry(1, 14, 10), S, kx + 0.012, ky - 0.03, kz - 0.07, 0.5, 0, -0.85, 0.03, 0.085, 0.048);
}

function buildHat(id, g, fit, P, S) {
  switch (id) {
    case 'cap': buildCap(g, fit, P, S, false); break;
    case 'capBack': buildCap(g, fit, P, S, true); break;
    case 'beanie': buildBeanie(g, fit, P, S); break;
    case 'fedora': buildFedora(g, fit, P, S); break;
    case 'beret': buildBeret(g, fit, P, S); break;
    case 'tophat': buildTopHat(g, fit, P, S); break;
    case 'cowboy': buildCowboy(g, fit, P, S); break;
    case 'bucket': buildBucket(g, fit, P, S); break;
    case 'visor': buildVisor(g, fit, P, S); break;
    case 'pilot': buildPilot(g, fit, P, S); break;
    case 'headband': buildHeadband(g, fit, P, S); break;
    default: break;
  }
}

// ---------------------------------------------------------------------------
// Pendientes
// ---------------------------------------------------------------------------
function buildEarrings(g, fit, cfg) {
  const style = cfg.style || 'none';
  if (style === 'none') return;
  const metalId = cfg.metal || 'gold';
  const sides = SIDES[cfg.side || 'both'] || [];
  const M = metalMat(metalId);

  for (const sd of sides) {
    const a = fit.earAnchor(sd);
    const eg = new THREE.Group();
    eg.position.set(a.x, a.y, a.z);
    g.add(eg);

    if (style === 'hoopSmall') {
      eg.position.y -= 0.075;
      put(eg, new THREE.TorusGeometry(0.044, 0.012, 10, 24), M);
    } else if (style === 'hoopLarge') {
      eg.position.y -= 0.13;
      put(eg, new THREE.TorusGeometry(0.105, 0.013, 10, 30), M);
    } else if (style === 'gem') {
      put(eg, new THREE.SphereGeometry(0.016, 10, 8), M, 0, -0.012, 0.02);
      put(eg, new THREE.OctahedronGeometry(0.046, 0), M, 0, -0.072, 0.025, 0, 0, 0, 1, 1.18, 0.62);
    } else if (style === 'cross') {
      put(eg, new THREE.TorusGeometry(0.02, 0.007, 8, 16), M, 0, -0.01, 0.02, 0, Math.PI / 2, 0);
      put(eg, new THREE.BoxGeometry(0.028, 0.1, 0.022), M, 0, -0.096, 0.03);
      put(eg, new THREE.BoxGeometry(0.068, 0.028, 0.022), M, 0, -0.078, 0.03);
    } else if (style === 'feather') {
      put(eg, new THREE.TorusGeometry(0.02, 0.007, 8, 16), M, 0, -0.01, 0.02, 0, Math.PI / 2, 0);
      const neon = metalId === 'neon';
      const featherMat = makeMat(neon ? '#c8ff7a' : '#f2ede2', {
        roughness: 0.55,
        side: THREE.FrontSide,
        emissive: neon ? '#9dff3d' : undefined,
        emissiveIntensity: 0.7,
      });
      put(eg, new THREE.CylinderGeometry(0.007, 0.007, 0.08, 6), M, 0, -0.048, 0.025);
      put(eg, new THREE.ConeGeometry(0.032, 0.27, 10), featherMat, sd * 0.02, -0.19, 0.03, 0, 0, Math.PI + sd * 0.2, 1, 1, 0.45);
    }
  }
}

// ---------------------------------------------------------------------------
// Piercings faciales
// ---------------------------------------------------------------------------
function buildPiercings(g, fit, cfg) {
  const M = metalMat(cfg.metal || 'silver');
  const sph = (r) => new THREE.SphereGeometry(r, 12, 10);

  // Oreja: helix / aro superior
  for (const sd of SIDES[cfg.helix || 'none'] || []) {
    const a = fit.earAnchor(sd);
    put(g, new THREE.TorusGeometry(0.03, 0.0075, 8, 22), M, sd * (a.x + 0.008), a.y + 0.068, a.z + 0.012, Math.PI / 2, 0, 0);
  }

  // Nariz: aro lateral
  for (const sd of SIDES[cfg.noseHoop || 'none'] || []) {
    const p = fit.faceSurface(sd * 0.1, -0.165, 0.012);
    put(g, new THREE.TorusGeometry(0.024, 0.007, 10, 22), M, p.x, p.y, p.z);
  }

  // Nariz: septum central
  if (cfg.septum) {
    const p = fit.faceSurface(0, -0.2, 0.014);
    put(g, new THREE.TorusGeometry(0.026, 0.008, 10, 24, Math.PI), M, p.x, p.y, p.z, 0, 0, Math.PI);
    for (const sd of [-1, 1]) put(g, sph(0.0105), M, p.x + sd * 0.025, p.y, p.z);
  }

  // Nariz: bolita lateral
  for (const sd of SIDES[cfg.noseStud || 'none'] || []) {
    const p = fit.faceSurface(sd * 0.1, -0.13, 0.006);
    put(g, sph(0.016), M, p.x, p.y, p.z);
  }

  // Ceja: barra
  for (const sd of SIDES[cfg.browBar || 'none'] || []) {
    const p0 = fit.faceSurface(sd * 0.215, 0.3, 0.012);
    const p1 = fit.faceSurface(sd * 0.15, 0.232, 0.012);
    const dir = p1.clone().sub(p0).normalize();
    const bar = put(
      g, new THREE.CylinderGeometry(0.009, 0.009, p0.distanceTo(p1), 10), M,
      (p0.x + p1.x) / 2, (p0.y + p1.y) / 2, (p0.z + p1.z) / 2,
    );
    bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    put(g, sph(0.018), M, p0.x, p0.y, p0.z + 0.004);
    put(g, sph(0.018), M, p1.x, p1.y, p1.z + 0.004);
  }

  // Ceja: aro
  for (const sd of SIDES[cfg.browHoop || 'none'] || []) {
    const p = fit.faceSurface(sd * 0.225, 0.265, 0.014);
    put(g, new THREE.TorusGeometry(0.028, 0.008, 10, 22), M, p.x, p.y, p.z);
  }

  // Labio: aro lateral
  for (const sd of SIDES[cfg.lipHoop || 'none'] || []) {
    const p = fit.faceSurface(sd * 0.15, -0.395, 0.014);
    put(g, new THREE.TorusGeometry(0.028, 0.008, 10, 22), M, p.x, p.y, p.z, 0, 0, sd * -0.25);
  }

  // Labio: labret central
  if (cfg.labret) {
    const p = fit.faceSurface(0, -0.43, 0.01);
    put(g, sph(0.02), M, p.x, p.y, p.z);
    put(g, new THREE.CylinderGeometry(0.008, 0.008, 0.026, 8), M, p.x, p.y - 0.006, p.z - 0.006, Math.PI / 2, 0, 0);
  }

  // Labio: snake bites (dos bolas por lado, ambos lados)
  if (cfg.snakeBites) {
    for (const sd of [-1, 1]) {
      for (const fy of [-0.395, -0.44]) {
        const p = fit.faceSurface(sd * 0.14, fy, 0.01);
        put(g, sph(0.019), M, p.x, p.y, p.z);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Rig de accesorios
// ---------------------------------------------------------------------------
export function createAccessoryRig(headGroup) {
  const hatGroup = new THREE.Group();
  hatGroup.name = 'hatGroup';
  const earringsGroup = new THREE.Group();
  earringsGroup.name = 'earringsGroup';
  const piercingsGroup = new THREE.Group();
  piercingsGroup.name = 'piercingsGroup';
  headGroup.add(hatGroup, earringsGroup, piercingsGroup);

  // Reconstruye todos los accesorios para la forma de cabeza indicada.
  function update(acc = {}, shapeKey = 'round') {
    const fit = makeFit(shapeKey);

    // --- Sombrero ---
    disposeGroup(hatGroup);
    const hatCfg = acc.hat || {};
    const hatDef = HATS.find((h) => h.id === hatCfg.type) || HATS[0];
    if (hatDef.id !== 'none') {
      const P = makeMat(hatCfg.primary || '#e85d5d', { roughness: 0.8 });
      const S = makeMat(hatCfg.secondary || '#fff0d6', { roughness: 0.78 });
      buildHat(hatDef.id, hatGroup, fit, P, S);
    }

    // --- Pendientes ---
    disposeGroup(earringsGroup);
    buildEarrings(earringsGroup, fit, acc.earrings || {});

    // --- Piercings ---
    disposeGroup(piercingsGroup);
    buildPiercings(piercingsGroup, fit, acc.piercings || {});

    return { coversHairTop: !!hatDef.coversTop, hatType: hatDef.id };
  }

  return { hatGroup, earringsGroup, piercingsGroup, update };
}
