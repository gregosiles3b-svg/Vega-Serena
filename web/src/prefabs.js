// Modelos 3D procedurales (low poly cozy) para el prototipo web.
import * as THREE from '../vendor/three.module.min.js';
import { FURNITURE } from './config.js';

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.88,
    metalness: 0,
    ...opts,
  });
}

function part(geo, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function shadowAll(group) {
  group.traverse((o) => {
    if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
  });
  return group;
}

// ---------- Personajes ----------

export function createAvatar(appearance = null) {
  const g = new THREE.Group();
  const skin = mat(appearance?.skin ?? 0xf6c9a8);
  const hair = mat(appearance?.hair ?? 0x6b4636);
  const shirt = mat(appearance?.shirt ?? 0xff9b8a);
  const pants = mat(appearance?.pants ?? 0x6fa8dc);
  const dark = mat(0x3b2f2f);
  const pink = mat(0xffb3b8);

  // Piernas (pivote en la cadera para animar el paso)
  const legGeo = new THREE.CapsuleGeometry(0.075, 0.25, 5, 10);
  const legL = new THREE.Group(); legL.position.set(-0.11, 0.3, 0);
  legL.add(part(legGeo, pants, 0, -0.13, 0));
  legL.add(part(new THREE.CapsuleGeometry(0.075, 0.10, 4, 8), dark, 0, -0.25, 0.035));
  const legR = new THREE.Group(); legR.position.set(0.11, 0.3, 0);
  legR.add(part(legGeo, pants, 0, -0.13, 0));
  legR.add(part(new THREE.CapsuleGeometry(0.075, 0.10, 4, 8), dark, 0, -0.25, 0.035));
  g.add(legL, legR);

  // Cuerpo (todo lo que sube y baja al caminar)
  const body = new THREE.Group(); g.add(body);
  const torso = part(new THREE.CapsuleGeometry(0.24, 0.26, 8, 16), shirt, 0, 0.64, 0);
  torso.scale.set(1.08, 1, 0.86);
  body.add(torso);
  const bib = part(new THREE.SphereGeometry(0.19, 16, 12), mat(0xfff1dc), 0, 0.58, 0.14);
  bib.scale.set(0.82, 0.82, 0.42);
  body.add(bib);
  body.add(part(new THREE.TorusGeometry(0.105, 0.018, 8, 20, Math.PI), mat(0xffffff), 0, 0.52, 0.15, Math.PI / 2, 0, 0));

  // Brazos
  const armGeo = new THREE.CapsuleGeometry(0.065, 0.18, 5, 10);
  const armL = new THREE.Group(); armL.position.set(-0.31, 0.8, 0);
  armL.add(part(armGeo, shirt, 0, -0.11, 0));
  armL.add(part(new THREE.SphereGeometry(0.075, 12, 10), skin, 0, -0.27, 0));
  armL.rotation.z = 0.22;
  const armR = new THREE.Group(); armR.position.set(0.31, 0.8, 0);
  armR.add(part(armGeo, shirt, 0, -0.11, 0));
  armR.add(part(new THREE.SphereGeometry(0.075, 12, 10), skin, 0, -0.27, 0));
  armR.rotation.z = -0.22;
  body.add(armL, armR);

  // Cabeza
  const head = new THREE.Group(); head.position.set(0, 1.08, 0); body.add(head);
  head.add(part(new THREE.SphereGeometry(0.235, 24, 18), skin));
  const hairCap = part(new THREE.SphereGeometry(0.252, 24, 16), hair, 0, 0.055, -0.035);
  hairCap.scale.set(1.02, 0.78, 1);
  head.add(hairCap);
  for (const sx of [-0.16, -0.08, 0, 0.08, 0.16]) {
    const curl = part(new THREE.SphereGeometry(0.065, 10, 8), hair, sx, 0.17, 0.115);
    curl.scale.set(1, 0.72, 0.55);
    head.add(curl);
  }
  const fringe = part(new THREE.SphereGeometry(0.2, 16, 10), hair, 0, 0.13, 0.06);
  fringe.scale.set(1.02, 0.38, 0.72);
  head.add(fringe);

  const eyeGeo = new THREE.SphereGeometry(0.031, 10, 10);
  head.add(part(eyeGeo, dark, -0.085, 0.018, 0.215));
  head.add(part(eyeGeo, dark, 0.085, 0.018, 0.215));
  head.add(part(new THREE.SphereGeometry(0.009, 8, 8), mat(0xffffff), -0.075, 0.026, 0.242));
  head.add(part(new THREE.SphereGeometry(0.009, 8, 8), mat(0xffffff), 0.095, 0.026, 0.242));
  head.add(part(new THREE.SphereGeometry(0.018, 8, 6), mat(0xd98a78), 0, -0.035, 0.23));
  const mouth = part(new THREE.TorusGeometry(0.045, 0.008, 6, 16, Math.PI), dark, 0, -0.105, 0.215, Math.PI, 0, 0);
  head.add(mouth);
  const cheekGeo = new THREE.SphereGeometry(0.04, 8, 6);
  for (const sx of [-1, 1]) {
    const cheek = part(cheekGeo, pink, sx * 0.14, -0.05, 0.185);
    cheek.scale.set(1, 0.7, 0.5);
    head.add(cheek);
  }

  // Sombrero de paja
  const straw = mat(0xf7d98c);
  head.add(part(new THREE.CylinderGeometry(0.34, 0.35, 0.035, 18), straw, 0, 0.17, -0.02));
  head.add(part(new THREE.CylinderGeometry(0.15, 0.19, 0.14, 14), straw, 0, 0.25, -0.02));
  head.add(part(new THREE.CylinderGeometry(0.195, 0.2, 0.045, 14), mat(0xff9b8a), 0, 0.2, -0.02));

  g.userData = { body, head, legL, legR, armL, armR };
  return g;
}

export function createFox() {
  const g = new THREE.Group();
  const orange = mat(0xff9a5a);
  const cream = mat(0xfff3e0);
  const dark = mat(0x4a3b33);

  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * 0.1, 0.26, 0);
    leg.add(part(new THREE.BoxGeometry(0.13, 0.26, 0.15), orange, 0, -0.12, 0));
    leg.add(part(new THREE.BoxGeometry(0.14, 0.07, 0.2), dark, 0, -0.235, 0.03));
    g.add(leg); legs.push(leg);
  }

  const body = new THREE.Group(); g.add(body);
  body.add(part(new THREE.CapsuleGeometry(0.2, 0.24, 6, 12), orange, 0, 0.58, 0));
  const belly = part(new THREE.SphereGeometry(0.17, 12, 10), cream, 0, 0.56, 0.12);
  belly.scale.set(0.82, 1, 0.55);
  body.add(belly);

  const armGeo = new THREE.CapsuleGeometry(0.055, 0.14, 4, 8);
  const armL = part(armGeo, orange, -0.25, 0.68, 0.02, 0, 0, 0.35);
  const armR = part(armGeo, orange, 0.25, 0.68, 0.02, 0, 0, -0.35);
  body.add(armL, armR);

  const head = new THREE.Group(); head.position.set(0, 1.04, 0); body.add(head);
  head.add(part(new THREE.SphereGeometry(0.22, 16, 12), orange));
  const snout = part(new THREE.SphereGeometry(0.105, 12, 9), cream, 0, -0.05, 0.19);
  snout.scale.set(1.15, 0.8, 0.95);
  head.add(snout);
  head.add(part(new THREE.SphereGeometry(0.035, 8, 6), dark, 0, -0.02, 0.295));
  const eyeGeo = new THREE.SphereGeometry(0.026, 8, 8);
  head.add(part(eyeGeo, dark, -0.09, 0.04, 0.19));
  head.add(part(eyeGeo, dark, 0.09, 0.04, 0.19));
  head.add(part(new THREE.SphereGeometry(0.008, 8, 6), mat(0xffffff), -0.082, 0.048, 0.215));
  head.add(part(new THREE.SphereGeometry(0.008, 8, 6), mat(0xffffff), 0.098, 0.048, 0.215));
  for (const sx of [-1, 1]) {
    const ear = part(new THREE.ConeGeometry(0.085, 0.2, 4), orange, sx * 0.13, 0.24, 0, 0, 0.78, sx * -0.14);
    head.add(ear);
    head.add(part(new THREE.ConeGeometry(0.048, 0.12, 4), cream, sx * 0.13, 0.235, 0.012, 0, 0.78, sx * -0.14));
  }

  // Cola
  const tail = new THREE.Group(); tail.position.set(0, 0.5, -0.18); body.add(tail);
  tail.add(part(new THREE.SphereGeometry(0.14, 10, 8), orange, 0, 0.04, -0.12));
  tail.add(part(new THREE.SphereGeometry(0.125, 10, 8), orange, 0, 0.12, -0.28));
  tail.add(part(new THREE.SphereGeometry(0.095, 10, 8), cream, 0, 0.22, -0.4));
  tail.rotation.x = -0.35;

  g.userData = { body, head, armL, armR, legs, tail };
  return shadowAll(g);
}

export function createBear() {
  const g = new THREE.Group();
  const brown = mat(0xc99a72);
  const cream = mat(0xfff0dc);
  const dark = mat(0x45352b);

  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * 0.11, 0.24, 0);
    leg.add(part(new THREE.BoxGeometry(0.15, 0.24, 0.17), brown, 0, -0.11, 0));
    leg.add(part(new THREE.SphereGeometry(0.085, 10, 8), cream, 0, -0.21, 0.04));
    g.add(leg); legs.push(leg);
  }

  const body = new THREE.Group(); g.add(body);
  body.add(part(new THREE.CapsuleGeometry(0.24, 0.22, 6, 12), brown, 0, 0.57, 0));
  const belly = part(new THREE.SphereGeometry(0.19, 12, 10), cream, 0, 0.55, 0.13);
  belly.scale.set(0.85, 1, 0.55);
  body.add(belly);

  const armGeo = new THREE.CapsuleGeometry(0.065, 0.14, 4, 8);
  const armL = part(armGeo, brown, -0.28, 0.68, 0.02, 0, 0, 0.4);
  const armR = part(armGeo, brown, 0.28, 0.68, 0.02, 0, 0, -0.4);
  body.add(armL, armR);

  const head = new THREE.Group(); head.position.set(0, 1.04, 0); body.add(head);
  head.add(part(new THREE.SphereGeometry(0.235, 16, 12), brown));
  const snout = part(new THREE.SphereGeometry(0.11, 12, 9), cream, 0, -0.05, 0.18);
  snout.scale.set(1.1, 0.85, 0.9);
  head.add(snout);
  head.add(part(new THREE.SphereGeometry(0.04, 8, 6), dark, 0, -0.015, 0.285));
  const eyeGeo = new THREE.SphereGeometry(0.027, 8, 8);
  head.add(part(eyeGeo, dark, -0.09, 0.05, 0.195));
  head.add(part(eyeGeo, dark, 0.09, 0.05, 0.195));
  head.add(part(new THREE.SphereGeometry(0.008, 8, 6), mat(0xffffff), -0.082, 0.058, 0.218));
  head.add(part(new THREE.SphereGeometry(0.008, 8, 6), mat(0xffffff), 0.098, 0.058, 0.218));
  for (const sx of [-1, 1]) {
    head.add(part(new THREE.SphereGeometry(0.085, 10, 8), brown, sx * 0.17, 0.2, -0.01));
    head.add(part(new THREE.SphereGeometry(0.05, 8, 6), cream, sx * 0.17, 0.2, 0.04));
  }

  const tail = part(new THREE.SphereGeometry(0.09, 8, 6), brown, 0, 0.42, -0.24);
  body.add(tail);

  g.userData = { body, head, armL, armR, legs, tail };
  return shadowAll(g);
}

// ---------- Naturaleza ----------

export function createFruitTree() {
  const g = new THREE.Group();
  const trunk = mat(0xc99366);
  const leafA = mat(0x8fd28f, { flatShading: true });
  const leafB = mat(0xb3e6a6, { flatShading: true });

  g.add(part(new THREE.CylinderGeometry(0.17, 0.27, 1.2, 10), trunk, 0, 0.6, 0));
  g.add(part(new THREE.SphereGeometry(0.78, 12, 9), leafA, 0, 1.78, 0));
  g.add(part(new THREE.SphereGeometry(0.55, 10, 8), leafB, 0.52, 1.52, 0.12));
  g.add(part(new THREE.SphereGeometry(0.5, 10, 8), leafA, -0.52, 1.5, -0.06));
  g.add(part(new THREE.SphereGeometry(0.46, 10, 8), leafB, 0.05, 1.45, 0.5));

  const fruitMat = mat(0xff6f6f, { emissive: 0x551111, emissiveIntensity: 0.15 });
  const fruitGeo = new THREE.SphereGeometry(0.12, 10, 8);
  const fruits = [];
  const spots = [
    [0.42, 1.86, 0.52], [-0.38, 1.62, 0.62], [0.1, 2.2, 0.45],
    [-0.55, 1.95, 0.28], [0.62, 1.48, 0.22],
  ];
  for (const [x, y, z] of spots) {
    const f = part(fruitGeo, fruitMat, x, y, z);
    f.castShadow = false;
    fruits.push(f);
    g.add(f);
  }

  g.userData.fruits = fruits;
  return shadowAll(g);
}

export function createBlossomTree() {
  const g = new THREE.Group();
  const trunk = mat(0xc99366);
  const pinkA = mat(0xf7b6c8, { flatShading: true });
  const pinkB = mat(0xfbd3de, { flatShading: true });

  g.add(part(new THREE.CylinderGeometry(0.16, 0.25, 1.1, 10), trunk, 0, 0.55, 0));
  g.add(part(new THREE.SphereGeometry(0.74, 12, 9), pinkA, 0, 1.68, 0));
  g.add(part(new THREE.SphereGeometry(0.52, 10, 8), pinkB, 0.48, 1.44, 0.1));
  g.add(part(new THREE.SphereGeometry(0.48, 10, 8), pinkA, -0.5, 1.42, -0.05));
  g.add(part(new THREE.SphereGeometry(0.42, 10, 8), pinkB, 0.04, 1.38, 0.46));
  return shadowAll(g);
}

export function createPalm() {
  const g = new THREE.Group();
  const trunk = mat(0xcf9a6b);
  const leafA = mat(0x7fcb8a, { flatShading: true });
  const leafB = mat(0x9fdc9a, { flatShading: true });

  g.add(part(new THREE.CylinderGeometry(0.13, 0.19, 2.1, 9), trunk, 0, 1.05, 0, 0, 0, 0.07));

  const crown = new THREE.Group();
  crown.position.set(0.15, 2.12, 0);
  g.add(crown);

  const leafGeo = new THREE.SphereGeometry(0.5, 10, 6);
  for (let i = 0; i < 6; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i / 6) * Math.PI * 2 + 0.3;
    const droop = new THREE.Group();
    droop.rotation.x = 0.55 + (i % 2) * 0.12;
    const leaf = part(leafGeo, i % 2 ? leafA : leafB, 0, 0, 0.52);
    leaf.scale.set(0.55, 0.1, 1.1);
    droop.add(leaf);
    pivot.add(droop);
    crown.add(pivot);
  }
  const nutMat = mat(0xa8774f);
  crown.add(part(new THREE.SphereGeometry(0.1, 8, 6), nutMat, 0.12, -0.12, 0.06));
  crown.add(part(new THREE.SphereGeometry(0.09, 8, 6), nutMat, -0.1, -0.14, -0.04));

  return shadowAll(g);
}

export function createRock() {
  const g = new THREE.Group();
  const rock = part(new THREE.DodecahedronGeometry(0.5, 0), mat(0xb9c3d0, { flatShading: true }), 0, 0.3, 0);
  rock.scale.set(1.15, 0.75, 1.0);
  rock.rotation.y = 0.4;
  g.add(rock);

  const pebble = part(new THREE.DodecahedronGeometry(0.18, 0), mat(0xa8b3c2, { flatShading: true }), 0.45, 0.1, 0.28);
  pebble.scale.y = 0.7;
  g.add(pebble);

  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });
  const sparkles = [];
  for (const [x, y, z] of [[0.1, 0.62, 0.16], [-0.26, 0.5, -0.1], [0.3, 0.48, -0.2]]) {
    const s = part(new THREE.OctahedronGeometry(0.055, 0), sparkMat, x, y, z);
    s.castShadow = false;
    sparkles.push(s);
    g.add(s);
  }
  g.userData.sparkles = sparkles;
  return g;
}

export function createShell(variant = 0) {
  const g = new THREE.Group();
  const colors = [0xffdbe3, 0xfff0cf, 0xd9ecff];
  const shell = part(new THREE.ConeGeometry(0.15, 0.34, 9), mat(colors[variant % colors.length], { flatShading: true }), 0, 0.1, 0);
  shell.rotation.set(1.05, 0.5, 0.4);
  shell.scale.set(1, 1, 0.85);
  g.add(shell);
  return g;
}

export function createDriftwood() {
  const g = new THREE.Group();
  const bark = mat(0xa8774f);
  g.add(part(new THREE.CylinderGeometry(0.12, 0.13, 0.8, 9), bark, 0, 0.13, 0, 0, 0.5, Math.PI / 2));
  g.add(part(new THREE.CylinderGeometry(0.05, 0.07, 0.46, 7), bark, 0.18, 0.22, -0.2, 0.7, 0.3, 0.7));
  g.add(part(new THREE.SphereGeometry(0.11, 8, 6), mat(0x8fcf9a, { flatShading: true }), -0.28, 0.25, -0.04));
  g.add(part(new THREE.SphereGeometry(0.08, 8, 6), mat(0xb3e6a6, { flatShading: true }), 0.24, 0.3, -0.26));
  return shadowAll(g);
}

// ---------- Estructuras fijas ----------

export function createPier() {
  const group = new THREE.Group();
  const wood = mat(0xc99366);
  const woodDark = mat(0xa8774f);

  // Muelle amplio: desde la costa hasta aguas profundas.
  for (let i = 0; i < 18; i++) {
    const z = 4.55 + i * 0.34;
    const plank = part(new THREE.BoxGeometry(1.48, 0.07, 0.29), i % 2 ? wood : mat(0xd6a377), 0, 0.05, z);
    group.add(plank);
  }
  // Plataforma final y travesanos de embarque.
  for (const z of [4.72, 6.8, 8.88, 10.45]) {
    group.add(part(new THREE.BoxGeometry(1.82, 0.08, 0.16), woodDark, 0, 0.01, z));
  }
  group.add(part(new THREE.BoxGeometry(2.05, 0.09, 1.18), wood, 0, 0.07, 10.42));
  for (let i = 0; i < 6; i++) {
    const z = 9.92 + i * 0.19;
    group.add(part(new THREE.BoxGeometry(2.01, 0.06, 0.15), i % 2 ? wood : mat(0xd6a377), 0, 0.13, z));
  }
  group.add(part(new THREE.BoxGeometry(0.09, 0.09, 6.1), woodDark, -0.69, 0.02, 7.25));
  group.add(part(new THREE.BoxGeometry(0.09, 0.09, 6.1), woodDark, 0.69, 0.02, 7.25));
  for (const z of [4.9, 6.15, 7.4, 8.65, 9.9, 10.65]) {
    group.add(part(new THREE.CylinderGeometry(0.075, 0.085, 0.85, 8), woodDark, -0.69, 0.35, z));
    group.add(part(new THREE.CylinderGeometry(0.075, 0.085, 0.85, 8), woodDark, 0.69, 0.35, z));
  }
  for (const z of [5.52, 6.77, 8.02, 9.27, 10.25]) {
    group.add(part(new THREE.TorusGeometry(0.09, 0.018, 6, 12, Math.PI), mat(0xead0a1), -0.69, 0.55, z, Math.PI / 2, 0, 0));
  }

  // Salvavidas decorativo
  const ring = part(new THREE.TorusGeometry(0.17, 0.055, 8, 18), mat(0xff8a6b), 0.88, 0.52, 9.55);
  group.add(ring);

  // Anillo de agua donde se pesca
  const waterRingMat = new THREE.MeshBasicMaterial({ color: 0xf2fdff, transparent: true, opacity: 0.8, depthWrite: false });
  const ripple = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 8, 28), waterRingMat);
  ripple.rotation.x = -Math.PI / 2;
  ripple.position.set(0, 0.025, 9.1);
  group.add(ripple);

  const rippleInner = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.025, 8, 24), waterRingMat);
  rippleInner.rotation.x = -Math.PI / 2;
  rippleInner.position.set(0, 0.025, 9.1);
  group.add(rippleInner);

  group.userData.ripple = ripple;
  group.userData.rippleInner = rippleInner;
  return shadowAll(group);
}

export function createHammock() {
  const g = new THREE.Group();
  const wood = mat(0xb9825a);
  const fabric = mat(0xffd166);
  const stripe = mat(0xff9b8a);

  for (const sx of [-1, 1]) {
    g.add(part(new THREE.CylinderGeometry(0.055, 0.07, 1.1, 8), wood, sx * 1.0, 0.55, 0));
    g.add(part(new THREE.SphereGeometry(0.08, 8, 6), wood, sx * 1.0, 1.12, 0));
  }

  const bed = part(new THREE.SphereGeometry(0.8, 16, 10), fabric, 0, 0.58, 0);
  bed.scale.set(1.12, 0.2, 0.48);
  g.add(bed);
  const stripeMesh = part(new THREE.SphereGeometry(0.8, 16, 10), stripe, 0, 0.585, 0);
  stripeMesh.scale.set(1.02, 0.205, 0.22);
  g.add(stripeMesh);

  const rope = mat(0xf3e3c8);
  for (const sx of [-1, 1]) {
    g.add(part(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 6), rope, sx * 0.78, 0.86, 0, 0, 0, sx * 0.85));
  }
  return shadowAll(g);
}

export function createBoombox() {
  const g = new THREE.Group();
  const teal = mat(0x62b6c9);
  const navy = mat(0x2f4858);
  const cream = mat(0xfff1dc);

  g.add(part(new THREE.CylinderGeometry(0.86, 0.86, 0.025, 24), mat(0xf3c6e0), 0, 0.015, 0));
  g.add(part(new THREE.CylinderGeometry(0.58, 0.58, 0.022, 24), cream, 0, 0.03, 0));

  const box = new THREE.Group();
  box.position.set(0, 0.26, 0);
  box.rotation.x = -0.12;
  box.add(part(new THREE.BoxGeometry(0.62, 0.36, 0.2), teal, 0, 0, 0));
  for (const sx of [-1, 1]) {
    box.add(part(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 16), navy, sx * 0.17, 0, 0.105, Math.PI / 2, 0, 0));
    box.add(part(new THREE.CylinderGeometry(0.045, 0.045, 0.055, 12), cream, sx * 0.17, 0, 0.112, Math.PI / 2, 0, 0));
  }
  box.add(part(new THREE.BoxGeometry(0.2, 0.1, 0.02), cream, 0, 0.07, 0.105));
  box.add(part(new THREE.BoxGeometry(0.44, 0.045, 0.06), navy, 0, 0.225, -0.02));
  box.add(part(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), navy, 0.26, 0.36, -0.04, 0, 0, -0.3));
  g.add(box);

  return shadowAll(g);
}

// ---------- Muebles colocables ----------

function buildChair() {
  const g = new THREE.Group();
  const coral = mat(0xff9b8a);
  const cream = mat(0xfff1dc);
  const legMat = mat(0xc98f66);
  g.add(part(new THREE.BoxGeometry(0.52, 0.07, 0.52), coral, 0, 0.42, 0));
  g.add(part(new THREE.BoxGeometry(0.44, 0.05, 0.44), cream, 0, 0.47, 0.01));
  g.add(part(new THREE.BoxGeometry(0.52, 0.5, 0.07), coral, 0, 0.7, -0.225));
  const legGeo = new THREE.BoxGeometry(0.07, 0.42, 0.07);
  for (const [x, z] of [[-0.21, -0.21], [0.21, -0.21], [-0.21, 0.21], [0.21, 0.21]]) {
    g.add(part(legGeo, legMat, x, 0.21, z));
  }
  return g;
}

function buildTable() {
  const g = new THREE.Group();
  const wood = mat(0xd9a373);
  const top = mat(0xf6dfb8);
  const cup = mat(0x8fd3e8);
  g.add(part(new THREE.CylinderGeometry(0.56, 0.56, 0.07, 22), top, 0, 0.66, 0));
  g.add(part(new THREE.TorusGeometry(0.53, 0.035, 8, 24), wood, 0, 0.66, 0, Math.PI / 2, 0, 0));
  g.add(part(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 10), wood, 0, 0.33, 0));
  g.add(part(new THREE.CylinderGeometry(0.3, 0.32, 0.06, 18), wood, 0, 0.03, 0));
  g.add(part(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 14), mat(0xfff1dc), 0.17, 0.705, 0.1));
  g.add(part(new THREE.CylinderGeometry(0.07, 0.05, 0.09, 14), cup, 0.17, 0.75, 0.1));
  return g;
}

function buildLamp() {
  const g = new THREE.Group();
  const body = mat(0xbfd8ea);
  const glow = new THREE.MeshStandardMaterial({
    color: 0xffe9a8,
    emissive: 0xffc86b,
    emissiveIntensity: 0.4,
    roughness: 0.7,
    side: THREE.DoubleSide,
  });
  g.add(part(new THREE.CylinderGeometry(0.17, 0.2, 0.05, 16), body, 0, 0.025, 0));
  g.add(part(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8), body, 0, 0.55, 0));
  g.add(part(new THREE.ConeGeometry(0.27, 0.3, 14, 1, true), glow, 0, 1.16, 0));
  const bulb = part(new THREE.SphereGeometry(0.065, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }), 0, 1.04, 0);
  g.add(bulb);
  const light = new THREE.PointLight(0xffd994, 0, 4.5, 2);
  light.position.set(0, 1.05, 0);
  light.castShadow = false;
  g.add(light);
  g.userData.glow = [glow];
  g.userData.light = light;
  return g;
}

function buildBench() {
  const g = new THREE.Group();
  const mint = mat(0xa8e0c8);
  const wood = mat(0xc98f66);
  g.add(part(new THREE.BoxGeometry(1.5, 0.08, 0.5), mint, 0, 0.42, 0));
  g.add(part(new THREE.BoxGeometry(1.5, 0.4, 0.07), mint, 0, 0.68, -0.215));
  g.add(part(new THREE.BoxGeometry(1.56, 0.07, 0.1), wood, 0, 0.9, -0.215));
  const legGeo = new THREE.BoxGeometry(0.09, 0.42, 0.09);
  for (const [x, z] of [[-0.65, -0.18], [0.65, -0.18], [-0.65, 0.18], [0.65, 0.18]]) {
    g.add(part(legGeo, wood, x, 0.21, z));
  }
  return g;
}

function buildPlant() {
  const g = new THREE.Group();
  g.add(part(new THREE.CylinderGeometry(0.19, 0.14, 0.3, 14), mat(0xe8936f), 0, 0.15, 0));
  g.add(part(new THREE.CylinderGeometry(0.21, 0.21, 0.06, 14), mat(0xf0a17f), 0, 0.3, 0));
  g.add(part(new THREE.CylinderGeometry(0.17, 0.17, 0.025, 14), mat(0x8a6248), 0, 0.335, 0));
  g.add(part(new THREE.CylinderGeometry(0.025, 0.03, 0.32, 6), mat(0x5f9e6e), 0, 0.48, 0));
  const leafA = mat(0x7fcb8a, { flatShading: true });
  const leafB = mat(0xa6e3a0, { flatShading: true });
  g.add(part(new THREE.SphereGeometry(0.22, 10, 8), leafA, 0, 0.6, 0));
  g.add(part(new THREE.SphereGeometry(0.16, 10, 8), leafB, 0.15, 0.74, 0.04));
  g.add(part(new THREE.SphereGeometry(0.15, 10, 8), leafA, -0.15, 0.7, -0.04));
  g.add(part(new THREE.SphereGeometry(0.13, 10, 8), leafB, 0.0, 0.83, -0.02));
  return g;
}

function buildRug() {
  const g = new THREE.Group();
  g.add(part(new THREE.CylinderGeometry(0.84, 0.84, 0.025, 28), mat(0xf5a3b5), 0, 0.0125, 0));
  g.add(part(new THREE.TorusGeometry(0.6, 0.05, 8, 30), mat(0xfff1dc), 0, 0.027, 0, Math.PI / 2, 0, 0));
  g.add(part(new THREE.CylinderGeometry(0.3, 0.3, 0.03, 22), mat(0xffd6a5), 0, 0.016, 0));
  return g;
}

function buildGarden() {
  const g = new THREE.Group();
  g.add(part(new THREE.BoxGeometry(1.85, 0.12, 1.85), mat(0x9a6848), 0, 0.06, 0));
  for (const x of [-0.62, 0, 0.62]) {
    g.add(part(new THREE.BoxGeometry(0.06, 0.09, 1.72), mat(0x76503a), x, 0.13, 0));
  }
  const crops = [];
  for (const x of [-0.62, 0, 0.62]) {
    for (const z of [-0.62, 0, 0.62]) {
      const crop = new THREE.Group();
      const stem = part(new THREE.CylinderGeometry(0.025, 0.035, 0.28, 6), mat(0x64a85d), 0, 0.14, 0);
      const leaves = part(new THREE.SphereGeometry(0.13, 8, 6), mat(0x78c66f), 0, 0.27, 0);
      leaves.scale.set(1.15, 0.55, 0.75);
      crop.add(stem, leaves);
      crop.position.set(x, 0.14, z);
      crop.visible = false;
      g.add(crop);
      crops.push(crop);
    }
  }
  g.userData.crops = crops;
  return g;
}

export function createFurniture(type) {
  let g;
  switch (type) {
    case 'mesa': g = buildTable(); break;
    case 'lampara': g = buildLamp(); break;
    case 'banco': g = buildBench(); break;
    case 'planta': g = buildPlant(); break;
    case 'alfombra': g = buildRug(); break;
    case 'huerto': g = buildGarden(); break;
    case 'silla':
    default: g = buildChair(); break;
  }
  g.userData.furnitureType = FURNITURE[type] ? type : 'silla';
  return shadowAll(g);
}
