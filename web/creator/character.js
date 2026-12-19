// character.js
// Cuerpo, cabeza y peinados 3D del personaje (geometrias suaves estilo Mii).
import * as THREE from '../vendor/three.module.min.js';
import { FACE_PATCH } from './faceTexture.js';

export const HEAD_CENTER_Y = 0.40; // centro de la cabeza dentro de headGroup

// Formas de cabeza: radios y exponente del "superball" (2 = esfera, mas alto = mas cuadrado).
export const HEAD_SHAPES = {
  round: { label: 'Redonda', rx: 0.47, ry: 0.45, rz: 0.45, exp: 2.35 },
  square: { label: 'Cuadrada', rx: 0.48, ry: 0.44, rz: 0.45, exp: 4.2 },
  long: { label: 'Alargada', rx: 0.4, ry: 0.53, rz: 0.41, exp: 2.4 },
};

export const HAIR_STYLES = [
  { id: 'bald', name: 'Calvo' },
  { id: 'short', name: 'Corto' },
  { id: 'long', name: 'Largo' },
  { id: 'curly', name: 'Rizado' },
  { id: 'pony', name: 'Coleta' },
  { id: 'spiky', name: 'De punta' },
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Punto del superball (direccion unitaria -> punto en la superficie con radios rx, ry, rz).
function superballPoint(x, y, z, rx, ry, rz, exp) {
  const k = Math.pow(Math.pow(Math.abs(x), exp) + Math.pow(Math.abs(y), exp) + Math.pow(Math.abs(z), exp), 1 / exp) || 1;
  return [(x / k) * rx, (y / k) * ry, (z / k) * rz];
}

// Deforma una geometria esferica para que siga la forma de la cabeza.
export function morphToHead(geo, shapeKey, inflate = 1) {
  const s = HEAD_SHAPES[shapeKey] || HEAD_SHAPES.round;
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const len = Math.hypot(x, y, z) || 1;
    x /= len; y /= len; z /= len;
    const p = superballPoint(x, y, z, s.rx, s.ry, s.rz, s.exp);
    pos.setXYZ(i, p[0] * inflate, p[1] * inflate, p[2] * inflate);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: opts.roughness ?? 0.85,
    metalness: 0,
    side: opts.side ?? THREE.FrontSide,
  });
}

function addMesh(parent, geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function disposeGroup(g) {
  g.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
  g.clear();
}

export function createCharacter() {
  const group = new THREE.Group();
  group.name = 'character';

  // ---- Materiales ----
  const skinMat = makeMat('#f6c9a0', { roughness: 0.66 });
  const hairMat = makeMat('#5b3a29', { roughness: 0.62, side: THREE.DoubleSide });
  const shirtMat = makeMat('#ff8f7a', { roughness: 0.86 });
  const pantsMat = makeMat('#4f6d9a', { roughness: 0.86 });
  const shoeMat = makeMat('#6b4a3a', { roughness: 0.8 });
  const faceMat = new THREE.MeshStandardMaterial({
    map: null,
    transparent: true,
    depthWrite: false,
    roughness: 0.95,
    metalness: 0,
  });

  // ---- Cuerpo: piernas, zapatos, torso, cuello y brazos con manos ----
  for (const sd of [-1, 1]) {
    addMesh(group, new THREE.CapsuleGeometry(0.115, 0.24, 8, 18), pantsMat, sd * 0.135, 0.33, 0);
    addMesh(group, new THREE.SphereGeometry(1, 22, 14), shoeMat, sd * 0.135, 0.085, 0.055, 0, 0, 0, 0.145, 0.085, 0.2);
  }
  addMesh(group, new THREE.CapsuleGeometry(0.24, 0.24, 10, 24), shirtMat, 0, 0.78, 0, 0, 0, 0, 1, 1, 0.8);
  addMesh(group, new THREE.CylinderGeometry(0.095, 0.11, 0.14, 20), skinMat, 0, 1.14, 0);

  for (const sd of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(sd * 0.295, 1.01, 0);
    arm.rotation.z = sd * 0.32;
    addMesh(arm, new THREE.CapsuleGeometry(0.088, 0.13, 8, 16), shirtMat, 0, -0.1, 0);
    addMesh(arm, new THREE.CapsuleGeometry(0.072, 0.11, 8, 16), skinMat, 0, -0.29, 0);
    addMesh(arm, new THREE.SphereGeometry(0.082, 18, 14), skinMat, 0, -0.44, 0);
    group.add(arm);
  }

  // ---- Cabeza ----
  const headGroup = new THREE.Group();
  headGroup.name = 'headGroup';
  headGroup.position.set(0, 1.14, 0);
  group.add(headGroup);

  const hairGroup = new THREE.Group();
  hairGroup.name = 'hairGroup';
  hairGroup.position.set(0, HEAD_CENTER_Y, 0);
  headGroup.add(hairGroup);

  let shape = 'round';
  let hairStyle = 'short';
  let hatCoversTop = false;
  let headMesh = null;
  let faceMesh = null;
  let hairTop = null;
  let hairBase = null;
  const ears = [];
  for (const sd of [-1, 1]) {
    const ear = addMesh(headGroup, new THREE.SphereGeometry(0.085, 18, 14), skinMat);
    ear.scale.set(0.55, 1.05, 0.85);
    ears.push({ mesh: ear, sd });
  }

  function rebuildHead() {
    if (headMesh) {
      headGroup.remove(headMesh);
      headMesh.geometry.dispose();
    }
    if (faceMesh) {
      headGroup.remove(faceMesh);
      faceMesh.geometry.dispose();
    }
    headMesh = new THREE.Mesh(morphToHead(new THREE.SphereGeometry(1, 56, 40), shape, 1), skinMat);
    headMesh.position.set(0, HEAD_CENTER_Y, 0);
    headMesh.castShadow = true;
    headMesh.receiveShadow = true;
    headGroup.add(headMesh);

    // Parche curvo para la cara: sigue la superficie de la cabeza.
    const fg = new THREE.SphereGeometry(
      1, 48, 36,
      Math.PI / 2 - FACE_PATCH.phiHalf, FACE_PATCH.phiHalf * 2,
      FACE_PATCH.thetaStart, FACE_PATCH.thetaEnd - FACE_PATCH.thetaStart,
    );
    morphToHead(fg, shape, 1.014);
    faceMesh = new THREE.Mesh(fg, faceMat);
    faceMesh.position.set(0, HEAD_CENTER_Y, 0);
    faceMesh.renderOrder = 2;
    headGroup.add(faceMesh);
  }

  function placeEars() {
    const s = HEAD_SHAPES[shape];
    for (const e of ears) e.mesh.position.set(e.sd * (s.rx + 0.002), HEAD_CENTER_Y - 0.02, 0.035);
  }

  // ---- Peinados modulares ----
  function hairShell(phiStart, phiLen, thetaStart, thetaLen, inflate) {
    const geo = new THREE.SphereGeometry(1, 44, 26, phiStart, phiLen, thetaStart, thetaLen);
    morphToHead(geo, shape, inflate);
    const m = new THREE.Mesh(geo, hairMat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function applyHairCover() {
    if (hairTop) hairTop.visible = !hatCoversTop;
  }

  function buildHair() {
    if (hairTop) { hairGroup.remove(hairTop); disposeGroup(hairTop); }
    if (hairBase) { hairGroup.remove(hairBase); disposeGroup(hairBase); }
    hairTop = new THREE.Group();
    hairTop.name = 'hairTop';
    hairBase = new THREE.Group();
    hairBase.name = 'hairBase';
    hairGroup.add(hairBase, hairTop);

    const s = HEAD_SHAPES[shape];
    const { rx, ry, rz } = s;
    const sphere = (r = 1, w = 18, h = 14) => new THREE.SphereGeometry(r, w, h);
    const add = (g, geo, x, y, z, ax = 0, ay = 0, az = 0, sx = 1, sy = 1, sz = 1, material = hairMat) => addMesh(g, geo, material, x, y, z, ax, ay, az, sx, sy, sz);

    const backShell = (thetaLen = 1.1) => hairBase.add(hairShell(Math.PI + 0.06, Math.PI - 0.12, 0.5, thetaLen, 1.055));
    const topCap = () => hairTop.add(hairShell(0, Math.PI * 2, 0, 1.06, 1.075));
    const tieMat = makeMat('#ff8f7a', { roughness: 0.6 });

    if (hairStyle === 'short') {
      backShell(1.12);
      topCap();
      // flequillo suave en la linea del pelo
      add(hairTop, sphere(1), -0.17 * (rx / 0.47), ry * 0.62, rz * 0.72, 0.25, 0, 0.15, 0.15, 0.085, 0.12);
      add(hairTop, sphere(1), 0.02, ry * 0.66, rz * 0.78, 0.25, 0, 0, 0.18, 0.09, 0.13);
      add(hairTop, sphere(1), 0.2 * (rx / 0.47), ry * 0.6, rz * 0.7, 0.25, 0, -0.18, 0.15, 0.085, 0.12);
    } else if (hairStyle === 'long') {
      backShell(1.5);
      topCap();
      // flequillo suave que abre hacia los lados
      add(hairTop, sphere(1), -0.24 * (rx / 0.47), ry * 0.58, rz * 0.58, 0.32, 0, 0.4, 0.17, 0.09, 0.14);
      add(hairTop, sphere(1), 0.01, ry * 0.63, rz * 0.7, 0.3, 0, 0, 0.21, 0.095, 0.12);
      add(hairTop, sphere(1), 0.25 * (rx / 0.47), ry * 0.57, rz * 0.53, 0.32, 0, -0.4, 0.17, 0.09, 0.14);
      // melena trasera hasta los hombros
      add(hairBase, sphere(1, 26, 18), 0, -ry * 0.56, -rz * 0.62, 0.08, 0, 0, rx * 1.2, ry * 1.02, rz * 0.6);
      // mechones laterales
      for (const sd of [-1, 1]) {
        add(hairBase, new THREE.CapsuleGeometry(0.088, 0.34, 6, 14), sd * rx * 0.94, -ry * 0.48, rz * 0.14, 0.06, 0, sd * -0.06, 1, 1, 0.82);
      }
    } else if (hairStyle === 'curly') {
      backShell(1.05);
      topCap();
      const k = rx / 0.47;
      const curl = (g, nx, ny, nz, r) => add(g, sphere(r * k, 16, 12), nx * rx * 0.95, ny * ry, nz * rz * 0.95);
      // rizos de atras y laterales (siempre visibles, por debajo de la linea de los sombreros)
      for (const [nx, ny, nz, r] of [
        [-0.95, -0.17, -0.08, 0.14], [-0.93, -0.16, -0.46, 0.14], [-0.72, -0.17, -0.76, 0.145],
        [-0.42, -0.22, -0.9, 0.14], [-0.12, -0.24, -0.96, 0.145], [0.18, -0.22, -0.93, 0.14],
        [0.48, -0.2, -0.88, 0.145], [0.78, -0.15, -0.72, 0.145], [0.93, -0.16, -0.46, 0.14], [0.95, -0.17, -0.08, 0.14],
      ]) curl(hairBase, nx, ny, nz, r);
      // rizos de arriba (se ocultan con sombrero)
      for (const [nx, ny, nz, r] of [
        [-0.7, 0.62, 0.42, 0.17], [-0.35, 0.74, 0.6, 0.18], [0.02, 0.78, 0.62, 0.18], [0.38, 0.72, 0.58, 0.18], [0.72, 0.6, 0.4, 0.17],
        [-0.55, 0.85, 0.0, 0.17], [-0.15, 0.92, 0.22, 0.18], [0.25, 0.9, 0.2, 0.18], [0.6, 0.8, 0.02, 0.17],
        [0.0, 1.02, -0.15, 0.18], [-0.45, 0.72, -0.45, 0.17], [0.45, 0.7, -0.42, 0.17],
      ]) curl(hairTop, nx, ny, nz, r);
    } else if (hairStyle === 'pony') {
      backShell(1.1);
      topCap();
      // mechon suave en la linea del pelo
      add(hairTop, sphere(1), -0.07 * (rx / 0.47), ry * 0.65, rz * 0.72, 0.32, 0, 0.22, 0.2, 0.09, 0.13);
      add(hairTop, sphere(1), 0.17 * (rx / 0.47), ry * 0.6, rz * 0.64, 0.32, 0, -0.26, 0.14, 0.08, 0.12);
      // coleta (arranca a media altura para no chocar con los sombreros)
      add(hairBase, sphere(0.105, 16, 12), 0, -ry * 0.08, -rz * 0.99);
      add(hairBase, sphere(1, 20, 14), 0, -ry * 0.4, -rz * 1.22, 0.3, 0, 0, 0.14, 0.21, 0.14);
      add(hairBase, sphere(1, 20, 14), 0, -ry * 0.76, -rz * 1.26, 0.3, 0, 0, 0.095, 0.2, 0.095);
      add(hairBase, new THREE.TorusGeometry(0.078, 0.028, 10, 22), 0, -ry * 0.14, -rz * 1.07, -2.5, 0, 0, 1, 1, 1, tieMat);
    } else if (hairStyle === 'spiky') {
      backShell(1.08);
      topCap();
      const cone = (x, y, z, ax, az, len) => add(hairTop, new THREE.ConeGeometry(0.115, len, 10), x, y, z, ax, 0, az);
      cone(0, ry * 1.02 + 0.12, 0, 0.05, 0, 0.3);
      cone(0, ry * 0.86, rz * 0.55, 0.72, 0, 0.27);
      cone(0, ry * 0.9, -rz * 0.5, -0.66, 0, 0.27);
      cone(rx * 0.56, ry * 0.84, 0.05, 0.05, -0.62, 0.28);
      cone(-rx * 0.56, ry * 0.84, 0.05, 0.05, 0.62, 0.28);
      cone(rx * 0.42, ry * 0.8, rz * 0.42, 0.5, -0.46, 0.26);
      cone(-rx * 0.42, ry * 0.8, rz * 0.42, 0.5, 0.46, 0.26);
      cone(rx * 0.42, ry * 0.8, -rz * 0.42, -0.48, -0.46, 0.26);
      cone(-rx * 0.42, ry * 0.8, -rz * 0.42, -0.48, 0.46, 0.26);
    }
    // 'bald' no anade nada
    applyHairCover();
  }

  // ---- API ----
  function setSkin(hex) { skinMat.color.set(hex); }
  function setHairColor(hex) { hairMat.color.set(hex); }
  function setShirtColor(hex) { shirtMat.color.set(hex); }
  function setPantsColor(hex) { pantsMat.color.set(hex); }

  function setHeadShape(key) {
    if (!HEAD_SHAPES[key]) return;
    shape = key;
    rebuildHead();
    placeEars();
    buildHair();
  }

  function setHeight(h) {
    group.scale.setScalar(clamp(h, 0.8, 1.2));
  }

  function setHairStyle(key) {
    if (!HAIR_STYLES.some((h) => h.id === key)) return;
    hairStyle = key;
    buildHair();
  }

  // Oculta la parte superior del pelo cuando una gorra o sombrero la tapa.
  function setHatCoversTop(covered) {
    hatCoversTop = !!covered;
    applyHairCover();
  }

  function setFaceTexture(tex) {
    faceMat.map = tex;
    faceMat.needsUpdate = true;
  }

  // Construccion inicial
  rebuildHead();
  placeEars();
  buildHair();

  return {
    group,
    headGroup,
    hairGroup,
    setSkin,
    setHairColor,
    setShirtColor,
    setPantsColor,
    setHeadShape,
    setHeight,
    setHairStyle,
    setHatCoversTop,
    setFaceTexture,
    get headShape() { return shape; },
    get hairStyle() { return hairStyle; },
    get hairTopVisible() { return !!(hairTop && hairTop.visible); },
    getHeadMetrics() {
      const s = HEAD_SHAPES[shape];
      return { shape, ...s, cy: HEAD_CENTER_Y, topY: HEAD_CENTER_Y + s.ry };
    },
  };
}
