// Escenario: isla, mar, casa (con paredes recortables), rejillas de construccion,
// luces, nubes, fondo del horizonte y ciclo dia/noche.
import * as THREE from '../vendor/three.module.min.js';
import { HOUSE, ISLAND, ZONES } from './config.js';

// Horas clave del dia. Se interpola entre ellas segun la hora real.
// top/hor = colores del cielo (arriba y horizonte); night = 0 dia, 1 noche cerrada.
const KEYFRAMES = [
  { h: 0.0, top: 0x0d1734, hor: 0x2a3a68, sun: 0x9fc0f2, sunInt: 0.94, hemiInt: 1.0, hemiSky: 0x56699b, hemiGround: 0x424e76, night: 1 },
  { h: 5.2, top: 0x1d2b55, hor: 0x565a90, sun: 0x9bb8ea, sunInt: 0.88, hemiInt: 0.96, hemiSky: 0x5c679c, hemiGround: 0x4b4f72, night: 1 },
  { h: 6.6, top: 0x8fb6df, hor: 0xffd3b2, sun: 0xffcf9e, sunInt: 1.55, hemiInt: 1.08, hemiSky: 0xffd9c2, hemiGround: 0xf6cfae, night: 0.25 },
  { h: 9.0, top: 0x7fcfee, hor: 0xe2f6fb, sun: 0xfff4dc, sunInt: 2.3, hemiInt: 1.25, hemiSky: 0xcfeeff, hemiGround: 0xffe9c6, night: 0 },
  { h: 13.0, top: 0x76c9ec, hor: 0xe6f7fc, sun: 0xffffff, sunInt: 2.55, hemiInt: 1.3, hemiSky: 0xd6f2ff, hemiGround: 0xffebc9, night: 0 },
  { h: 17.4, top: 0x8fc9e8, hor: 0xffdcae, sun: 0xffd08c, sunInt: 2.05, hemiInt: 1.18, hemiSky: 0xffe4c0, hemiGround: 0xf9cfa2, night: 0 },
  { h: 19.4, top: 0x6f7fb9, hor: 0xffa88f, sun: 0xff9f7c, sunInt: 1.18, hemiInt: 1.0, hemiSky: 0xf3b6b0, hemiGround: 0xcb9291, night: 0.5 },
  { h: 21.0, top: 0x111c3e, hor: 0x2c3c6e, sun: 0x9fc0f2, sunInt: 0.94, hemiInt: 1.0, hemiSky: 0x596da0, hemiGround: 0x434f78, night: 1 },
  { h: 24.0, top: 0x0d1734, hor: 0x2a3a68, sun: 0x9fc0f2, sunInt: 0.94, hemiInt: 1.0, hemiSky: 0x56699b, hemiGround: 0x424e76, night: 1 },
];
for (const k of KEYFRAMES) {
  k.topC = new THREE.Color(k.top);
  k.horC = new THREE.Color(k.hor);
  k.sunC = new THREE.Color(k.sun);
  k.hemiSkyC = new THREE.Color(k.hemiSky);
  k.hemiGroundC = new THREE.Color(k.hemiGround);
}

const degToRad = THREE.MathUtils.degToRad;

function createWaterTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#62cedd';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(255,255,255,0.09)';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse((i * 53 + 30) % 256, (i * 97 + 40) % 256, 42, 16, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.32)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const x = (i * 67 + 20) % 230;
    const y = (i * 103 + 35) % 240;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 16, y - 10, x + 34, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSkyDome(scene) {
  const uniforms = {
    topColor: { value: new THREE.Color(0x76c9ec) },
    horizonColor: { value: new THREE.Color(0xe6f7fc) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }`,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition).y;
        float t = smoothstep(-0.08, 0.72, h);
        vec3 sky = mix(horizonColor, topColor, t);
        gl_FragColor = vec4(sky, 1.0);
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 16), material);
  dome.renderOrder = -100;
  scene.add(dome);
  return { dome, uniforms };
}

// Halo de agua poco profunda alrededor de la isla (de turquesa claro a transparente).
function createLagoonTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0.0, 'rgba(196,248,244,0)');
  g.addColorStop(0.8, 'rgba(196,248,244,0)');
  g.addColorStop(0.86, 'rgba(200,250,246,0.6)');
  g.addColorStop(0.93, 'rgba(190,246,243,0.3)');
  g.addColorStop(1.0, 'rgba(190,246,243,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGridLines(zone) {
  const pts = [];
  for (let i = 0; i <= zone.cols; i++) pts.push(i, 0, 0, i, 0, zone.rows);
  for (let j = 0; j <= zone.rows; j++) pts.push(0, 0, j, zone.cols, 0, j);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 }));
  lines.position.set(zone.originX, zone.groundY + 0.04, zone.originZ);
  return lines;
}

export function createWorld(scene) {
  // La camara siempre mira hacia abajo: el fondo es solo el color del horizonte.
  const bgColor = new THREE.Color(0xa9e2f3);
  scene.background = bgColor;
  scene.fog = new THREE.Fog(0xa9e2f3, 48, 125);
  const sky = createSkyDome(scene);
  const sunDir = new THREE.Vector3(0.4, 0.8, 0.3).normalize();

  // ---- Luces ----
  const hemi = new THREE.HemisphereLight(0xcfeeff, 0xffe9c6, 1.25);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff4dc, 2.3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const sc = sun.shadow.camera;
  sc.left = -15; sc.right = 15; sc.top = 15; sc.bottom = -15; sc.near = 1; sc.far = 80;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.025;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(0, 0, 0);

  // ---- Nubes ----
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, emissive: 0x3a4a66, emissiveIntensity: 0.12 });
  // Nubes bajas que rodean la isla (siempre dentro del encuadre de la camara).
  const cloudDefs = [
    { x: -15, y: 3.0, z: -7, s: 2.0, sp: 0.5 },
    { x: 16, y: 2.8, z: 7, s: 1.8, sp: 0.55 },
    { x: -6, y: 3.3, z: -16, s: 2.2, sp: 0.4 },
  ];
  const clouds = cloudDefs.map((d) => {
    const g = new THREE.Group();
    const puffs = [[0, 0, 0, 1], [0.95, 0.1, 0.15, 0.72], [-0.9, 0.05, -0.1, 0.68], [0.25, 0.42, 0, 0.62], [-0.35, 0.3, 0.22, 0.52]];
    for (const [px, py, pz, pr] of puffs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(pr, 14, 10), cloudMat);
      m.position.set(px, py, pz);
      m.scale.y = 0.62;
      g.add(m);
    }
    g.position.set(d.x, d.y, d.z);
    g.scale.setScalar(d.s);
    scene.add(g);
    return { group: g, sp: d.sp };
  });

  // ---- Mar ----
  const waterTex = createWaterTexture();
  const waterUniforms = {
    time: { value: 0 },
    deepColor: { value: new THREE.Color(0x2a91a8) },
    shallowColor: { value: new THREE.Color(0x78d9d7) },
  };
  const oceanMaterial = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPosition;
      void main() {
        vUv = uv;
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPosition;
      }`,
    fragmentShader: `
      uniform float time;
      uniform vec3 deepColor;
      uniform vec3 shallowColor;
      varying vec2 vUv;
      varying vec3 vWorldPosition;
      void main() {
        vec2 p = vUv * 16.0;
        float waveA = sin(p.x * 1.35 + time * 0.62);
        float waveB = sin(p.y * 1.8 - time * 0.48);
        float shimmer = smoothstep(0.72, 1.0, sin((p.x + p.y) * 1.1 + time) * 0.5 + 0.5);
        float depth = clamp(length(vWorldPosition.xz) / 140.0, 0.0, 1.0);
        vec3 color = mix(shallowColor, deepColor, depth * 0.72);
        color += vec3(0.16, 0.22, 0.22) * shimmer * (0.18 + (waveA + waveB) * 0.035);
        gl_FragColor = vec4(color, 0.96);
      }`,
  });
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(280, 280), oceanMaterial);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = ISLAND.waterY;
  ocean.receiveShadow = true;
  scene.add(ocean);

  const lagoonGeo = new THREE.CircleGeometry(1, 72);
  lagoonGeo.rotateX(-Math.PI / 2);
  const lagoon = new THREE.Mesh(lagoonGeo, new THREE.MeshBasicMaterial({ map: createLagoonTexture(), transparent: true, depthWrite: false }));
  lagoon.scale.set(15.5, 1, 10.85);
  lagoon.position.y = ISLAND.waterY + 0.005;
  scene.add(lagoon);

  // ---- Isla ----
  const addMesh = (geo, color, x, y, z, opts = {}) => {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0, ...opts }));
    m.position.set(x, y, z);
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };

  const skirt = addMesh(new THREE.CylinderGeometry(1, 1.07, 0.5, 64), 0xe6cfa3, 0, -0.32, 0);
  skirt.scale.set(13.55, 1, 9.55);
  const sand = addMesh(new THREE.CylinderGeometry(1, 1.03, 0.6, 64), 0xfae8c2, 0, -0.3, 0);
  sand.scale.set(ISLAND.sandA, 1, ISLAND.sandB);
  const grassPatch = addMesh(new THREE.CylinderGeometry(1, 1.01, 0.6, 64), 0xb0e6a2, 0, -0.28, 0);
  grassPatch.scale.set(ISLAND.grassA, 1, ISLAND.grassB);
  grassPatch.material = grassPatch.material.clone();
  grassPatch.material.roughness = 0.82;
  grassPatch.material.emissive = new THREE.Color(0x183018);
  grassPatch.material.emissiveIntensity = 0.035;

  // Borde litoral suave y rocas costeras: mantiene el estilo low-poly pero añade lectura visual.
  const coastMat = new THREE.MeshStandardMaterial({ color: 0xf4ddb3, roughness: 0.92 });
  const coastGeo = new THREE.RingGeometry(0.95, 1.005, 64);
  coastGeo.rotateX(-Math.PI / 2);
  const coast = new THREE.Mesh(coastGeo, coastMat);
  coast.scale.set(ISLAND.sandA, 1, ISLAND.sandB);
  coast.position.y = -0.002;
  coast.receiveShadow = true;
  scene.add(coast);

  const rockMat = new THREE.MeshStandardMaterial({ color: 0x9eaaa2, roughness: 0.88, flatShading: true });
  const rockGeo = new THREE.DodecahedronGeometry(0.18, 0);
  const coastRocks = new THREE.InstancedMesh(rockGeo, rockMat, 18);
  const coastMatrix = new THREE.Matrix4();
  const coastPos = new THREE.Vector3();
  const coastQuat = new THREE.Quaternion();
  const coastScale = new THREE.Vector3();
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2;
    coastPos.set(Math.cos(angle) * (ISLAND.sandA + 0.15), -0.03, Math.sin(angle) * (ISLAND.sandB + 0.15));
    coastScale.set(0.8 + (i % 4) * 0.22, 0.5 + (i % 3) * 0.16, 0.75 + (i % 5) * 0.12);
    coastMatrix.compose(coastPos, coastQuat, coastScale);
    coastRocks.setMatrixAt(i, coastMatrix);
  }
  coastRocks.instanceMatrix.needsUpdate = true;
  coastRocks.receiveShadow = true;
  scene.add(coastRocks);

  // Juncos y arena más texturada cerca del muelle para darle profundidad a la costa.
  const reedMat = new THREE.MeshStandardMaterial({ color: 0x668b52, roughness: 0.9 });
  const reedGeo = new THREE.CylinderGeometry(0.018, 0.028, 0.58, 5);
  const reeds = new THREE.InstancedMesh(reedGeo, reedMat, 24);
  const reedMatrix = new THREE.Matrix4();
  const reedPos = new THREE.Vector3();
  const reedQuat = new THREE.Quaternion();
  const reedScale = new THREE.Vector3();
  for (let i = 0; i < 24; i++) {
    const side = i % 2 ? 1 : -1;
    reedPos.set(-3.5 + side * (1.15 + (i % 3) * 0.16), 0.28, 4.05 + (i % 8) * 0.24);
    reedScale.set(1, 0.82 + (i % 4) * 0.12, 1);
    reedMatrix.compose(reedPos, reedQuat, reedScale);
    reeds.setMatrixAt(i, reedMatrix);
  }
  reeds.instanceMatrix.needsUpdate = true;
  reeds.receiveShadow = true;
  scene.add(reeds);

  const pebbleMat = new THREE.MeshStandardMaterial({ color: 0xc7b692, roughness: 0.96, flatShading: true });
  const pebbleGeo = new THREE.DodecahedronGeometry(0.075, 0);
  const pebbles = new THREE.InstancedMesh(pebbleGeo, pebbleMat, 28);
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2;
    reedPos.set(Math.cos(angle) * (ISLAND.sandA - 0.55 + (i % 3) * 0.12), -0.02, Math.sin(angle) * (ISLAND.sandB - 0.45));
    reedScale.set(0.7 + (i % 4) * 0.18, 0.45, 0.7 + (i % 5) * 0.12);
    reedMatrix.compose(reedPos, reedQuat, reedScale);
    pebbles.setMatrixAt(i, reedMatrix);
  }
  pebbles.instanceMatrix.needsUpdate = true;
  pebbles.receiveShadow = true;
  scene.add(pebbles);

  // Espuma del agua alrededor de la isla
  const foamGeo = new THREE.RingGeometry(0.975, 1.03, 72);
  foamGeo.rotateX(-Math.PI / 2);
  const foam = new THREE.Mesh(foamGeo, new THREE.MeshBasicMaterial({ color: 0xf0fbf9, transparent: true, opacity: 0.6, depthWrite: false }));
  foam.position.y = ISLAND.waterY + 0.008;
  scene.add(foam);
  const foamOuter = new THREE.Mesh(foamGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false }));
  foamOuter.position.y = ISLAND.waterY + 0.006;
  scene.add(foamOuter);

  // ---- Casa ----
  const floor = addMesh(new THREE.BoxGeometry(5, 0.1, 4), 0xf0cfa5, -3.5, -0.01, -0.5, { roughness: 0.9 });
  floor.castShadow = false;

  // Listones del suelo interior
  const plankMat = new THREE.MeshStandardMaterial({ color: 0xe2bf92, roughness: 0.9 });
  for (const px of [-5, -4, -3, -2]) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.004, 3.96), plankMat);
    plank.position.set(px, 0.041, -0.5);
    plank.receiveShadow = true;
    scene.add(plank);
  }

  // Paredes: cada una con materiales propios para poder volverlas translucidas
  // cuando quedan entre la camara y el interior (recorte estilo Sims).
  const houseCenter = new THREE.Vector2(-3.5, -0.5);
  const wallFades = [];
  const baseWallMat = new THREE.MeshStandardMaterial({ color: 0xfff2df, roughness: 0.92 });
  const baseTrimMat = new THREE.MeshStandardMaterial({ color: 0xf0b58f, roughness: 0.9 });

  HOUSE.walls.forEach((b) => {
    const w = b.maxX - b.minX;
    const d = b.maxZ - b.minZ;
    const cx = (b.minX + b.maxX) / 2;
    const cz = (b.minZ + b.maxZ) / 2;
    const wallMatI = baseWallMat.clone();
    const trimMatI = baseTrimMat.clone();

    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, HOUSE.wallHeight, d), wallMatI);
    wall.position.set(cx, HOUSE.wallHeight / 2, cz);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.09, d + 0.04), trimMatI);
    trim.position.set(cx, HOUSE.wallHeight + 0.03, cz);
    trim.castShadow = true;
    scene.add(trim);

    wallFades.push({
      mats: [wallMatI, trimMatI],
      dir: new THREE.Vector2(cx - houseCenter.x, cz - houseCenter.y).normalize(),
      alpha: 1,
      target: 1,
      faded: false,
    });
  });

  // Ventanas (brillan de noche). Cada ventana pertenece a la pared que la sostiene.
  const windowGlowMats = [];
  const windowSpots = [
    { x: -5.0, y: 0.85, z: -2.49, ry: 0, wall: 0 },
    { x: -2.0, y: 0.85, z: -2.49, ry: 0, wall: 0 },
    { x: -5.1, y: 0.88, z: 1.705, ry: Math.PI, wall: 3 },
    { x: -1.9, y: 0.88, z: 1.705, ry: Math.PI, wall: 4 },
  ];
  for (const w of windowSpots) {
    const glow = new THREE.MeshStandardMaterial({ color: 0xbfe8f7, emissive: 0xffc978, emissiveIntensity: 0.1, roughness: 0.35 });
    const frameM = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.8 });
    const sillM = baseTrimMat.clone();
    windowGlowMats.push(glow);
    wallFades[w.wall].mats.push(glow, frameM, sillM);

    const win = new THREE.Group();
    win.position.set(w.x, w.y, w.z);
    win.rotation.y = w.ry;

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.82, 0.05), frameM);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.62, 0.06), glow);
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.08), frameM);
    const barH = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.05, 0.08), frameM);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.07, 0.14), sillM);
    sill.position.y = -0.44;
    sill.castShadow = true;
    win.add(frame, glass, barV, barH, sill);
    scene.add(win);
  }

  // Porche y camino de piedras
  const porch = addMesh(new THREE.BoxGeometry(1.9, 0.07, 1.05), 0xe7c59b, -3.5, 0.0, 2.2);
  porch.castShadow = false;
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf3e3c3, roughness: 0.95 });
  for (const [x, z, r] of [[-2.45, 2.45, 0.27], [-1.55, 2.15, 0.25], [-0.6, 2.05, 0.24], [0.2, 1.55, 0.23]]) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.035, 14), stoneMat);
    s.position.set(x, 0.02, z);
    s.receiveShadow = true;
    scene.add(s);
  }

  // Banderines sobre el porche
  const poleMat = new THREE.MeshStandardMaterial({ color: 0xb9825a, roughness: 0.9 });
  const flagColors = [0xff9b8a, 0xffd166, 0x8fd9b6, 0x8fd3e8, 0xc9b6f2];
  const flagMats = flagColors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, side: THREE.DoubleSide }));
  for (const px of [-4.45, -2.55]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.6, 8), poleMat);
    pole.position.set(px, 0.8, 2.8);
    pole.castShadow = true;
    scene.add(pole);
  }
  const line = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.025, 0.025), poleMat);
  line.position.set(-3.5, 1.52, 2.8);
  scene.add(line);
  for (let i = 0; i < 5; i++) {
    const flag = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 3), flagMats[i]);
    flag.position.set(-4.25 + i * 0.37, 1.44, 2.8);
    flag.rotation.z = Math.PI;
    flag.castShadow = true;
    scene.add(flag);
  }

  // Farolas decorativas de la isla
  const streetLights = [];
  const streetLampMat = new THREE.MeshStandardMaterial({ color: 0x52606a, roughness: 0.72, metalness: 0.18 });
  const streetGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff1bd,
    emissive: 0xffbd62,
    emissiveIntensity: 0.25,
    roughness: 0.45,
  });
  for (const [x, z] of [[-8.2, 2.8], [4.8, 5.1], [8.1, -2.8]]) {
    const lamp = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 2.15, 10), streetLampMat);
    post.position.y = 1.075;
    post.castShadow = true;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.48, 8), streetLampMat);
    arm.position.set(0.22, 2.08, 0);
    arm.rotation.z = Math.PI / 2;
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), streetGlowMat);
    globe.position.set(0.44, 2.06, 0);
    const light = new THREE.PointLight(0xffd58a, 0, 6.5, 2);
    light.position.copy(globe.position);
    lamp.add(post, arm, globe, light);
    lamp.position.set(x, 0, z);
    scene.add(lamp);
    streetLights.push({ light, glow: streetGlowMat });
  }

  // ---- Detalles del cesped (flores y matas) ----
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const flowerColors = [0xffb3c1, 0xfff0a8, 0xffffff, 0xc9b6f2, 0xffc98a];
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x79bf7f, roughness: 0.9 });
  const flowerMats = flowerColors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }));
  const tuftMat = new THREE.MeshStandardMaterial({ color: 0x8cd290, roughness: 0.9, flatShading: true });
  const stems = [];
  const heads = flowerMats.map(() => []);
  const tufts = [];
  let placed = 0;
  let guard = 0;
  while (placed < 26 && guard++ < 400) {
    const x = -9.6 + rnd() * 19.2;
    const z = -6.3 + rnd() * 12.6;
    if ((x * x) / (9.9 * 9.9) + (z * z) / (6.5 * 6.5) > 1) continue;
    if (x > -6.7 && x < -0.3 && z > -3.3 && z < 3.3) continue;
    if (x > 0.1 && x < 9.1 && z > -3.0 && z < 3.0) continue;
    if (Math.hypot(x - 1.8, z - 3.3) < 1.2 || Math.hypot(x + 8.4, z - 1.4) < 1.2) continue;
    if (Math.hypot(x - 3.5, z - 4.3) < 1.1 || Math.hypot(x - 7.4, z - 5.3) < 1.2) continue;

    if (placed % 3 === 2) {
      for (let k = 0; k < 3; k++) {
        tufts.push({
          x: x + (k - 1) * 0.09,
          y: 0.11,
          z: z + (k % 2) * 0.07,
          rz: (k - 1) * 0.25,
        });
      }
    } else {
      stems.push({ x, y: 0.08, z });
      heads[placed % flowerMats.length].push({ x, y: 0.18, z });
    }
    placed++;
  }

  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3(1, 1, 1);

  if (stems.length) {
    const instancedStems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 5), stemMat, stems.length);
    stems.forEach((p, i) => {
      position.set(p.x, p.y, p.z);
      matrix.compose(position, quaternion, scale);
      instancedStems.setMatrixAt(i, matrix);
    });
    instancedStems.instanceMatrix.needsUpdate = true;
    instancedStems.receiveShadow = true;
    scene.add(instancedStems);
  }

  heads.forEach((items, colorIndex) => {
    if (!items.length) return;
    const instancedHeads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.065, 8, 6), flowerMats[colorIndex], items.length);
    items.forEach((p, i) => {
      position.set(p.x, p.y, p.z);
      matrix.compose(position, quaternion, scale);
      instancedHeads.setMatrixAt(i, matrix);
    });
    instancedHeads.instanceMatrix.needsUpdate = true;
    instancedHeads.receiveShadow = true;
    scene.add(instancedHeads);
  });

  if (tufts.length) {
    const rotation = new THREE.Euler();
    const instancedTufts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.05, 0.22, 4), tuftMat, tufts.length);
    tufts.forEach((p, i) => {
      position.set(p.x, p.y, p.z);
      rotation.set(0, 0, p.rz);
      quaternion.setFromEuler(rotation);
      matrix.compose(position, quaternion, scale);
      instancedTufts.setMatrixAt(i, matrix);
    });
    instancedTufts.instanceMatrix.needsUpdate = true;
    instancedTufts.receiveShadow = true;
    scene.add(instancedTufts);
  }

  // ---- Rejillas de construccion ----
  const grids = new THREE.Group();
  grids.add(createGridLines(ZONES.interior), createGridLines(ZONES.exterior));
  grids.visible = false;
  scene.add(grids);

  // ---- Luciernagas ----
  const fireflies = [];
  const flyMat = new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0 });
  const flyGeo = new THREE.OctahedronGeometry(0.05, 0);
  const flyInstances = new THREE.InstancedMesh(flyGeo, flyMat, 14);
  flyInstances.visible = false;
  flyInstances.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(flyInstances);
  for (let i = 0; i < 14; i++) {
    fireflies.push({
      bx: -9 + rnd() * 18,
      bz: -5.5 + rnd() * 11,
      by: 0.7 + rnd() * 0.9,
      p1: rnd() * 6.28,
      p2: rnd() * 6.28,
      sp: 0.5 + rnd() * 0.8,
    });
  }

  // ---- Dia / noche ----
  const tmpTop = new THREE.Color();
  const tmpHor = new THREE.Color();
  const tmpSun = new THREE.Color();
  const tmpHemiSky = new THREE.Color();
  const tmpHemiGround = new THREE.Color();
  let night = 0;

  function sample(hour) {
    let i = 0;
    while (i < KEYFRAMES.length - 2 && hour >= KEYFRAMES[i + 1].h) i++;
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    const span = Math.max(0.0001, b.h - a.h);
    const t = Math.min(1, Math.max(0, (hour - a.h) / span));

    tmpTop.lerpColors(a.topC, b.topC, t);
    tmpHor.lerpColors(a.horC, b.horC, t);
    tmpSun.lerpColors(a.sunC, b.sunC, t);
    tmpHemiSky.lerpColors(a.hemiSkyC, b.hemiSkyC, t);
    tmpHemiGround.lerpColors(a.hemiGroundC, b.hemiGroundC, t);
    return {
      sunInt: a.sunInt + (b.sunInt - a.sunInt) * t,
      hemiInt: a.hemiInt + (b.hemiInt - a.hemiInt) * t,
      night: a.night + (b.night - a.night) * t,
    };
  }

  function updateDayNight(hour) {
    const k = sample(hour);

    bgColor.copy(tmpHor).lerp(tmpTop, 0.3);
    scene.fog.color.copy(bgColor);
    sky.uniforms.topColor.value.copy(tmpTop);
    sky.uniforms.horizonColor.value.copy(tmpHor);
    hemi.color.copy(tmpHemiSky);
    hemi.groundColor.copy(tmpHemiGround);
    hemi.intensity = k.hemiInt;
    sun.color.copy(tmpSun);
    sun.intensity = k.sunInt;

    // Posicion del sol (o de la luna por la noche).
    let elevDeg;
    let azimDeg;
    const dayT = (hour - 6) / 12;
    if (dayT >= 0 && dayT <= 1) {
      elevDeg = Math.sin(dayT * Math.PI) * 52 + 10;
      azimDeg = (dayT - 0.5) * 150;
    } else {
      const nt = (((hour - 18) + 24) % 24) / 12;
      elevDeg = 42;
      azimDeg = (nt - 0.5) * 150 + 180;
    }
    const el = degToRad(elevDeg);
    const az = degToRad(azimDeg);
    sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).normalize();
    sun.position.copy(sunDir).multiplyScalar(26);

    for (const m of windowGlowMats) m.emissiveIntensity = 0.12 + k.night * 1.0;
    night = k.night;
  }

  // Paredes que se recortan cuando quedan delante de la casa desde la camara.
  const camDir2 = new THREE.Vector2();
  function updateWallFade(dt, camera) {
    camDir2.set(camera.position.x - houseCenter.x, camera.position.z - houseCenter.y).normalize();
    for (const w of wallFades) {
      const dot = w.dir.x * camDir2.x + w.dir.y * camDir2.y;
      if (!w.faded && dot > 0.1) w.faded = true;
      else if (w.faded && dot < 0.03) w.faded = false;
      w.target = w.faded ? 0 : 1;
      w.alpha += (w.target - w.alpha) * (1 - Math.exp(-9 * dt));
      if (Math.abs(w.alpha - w.target) < 0.004) w.alpha = w.target;

      const faded = w.alpha < 0.985;
      const opacity = faded ? Math.max(0.1, w.alpha) : 1;
      for (const m of w.mats) {
        if (m.transparent !== faded) {
          m.transparent = faded;
          m.needsUpdate = true;
        }
        m.opacity = opacity;
        m.depthWrite = !faded;
      }
    }
  }

  function update(dt, t, hour, camera) {
    updateDayNight(hour);
    waterUniforms.time.value = t;

    if (camera) updateWallFade(dt, camera);

    // Nubes: deriva lenta alrededor de la isla.
    for (const c of clouds) {
      c.group.position.x += c.sp * dt;
      if (c.group.position.x > 56) c.group.position.x = -56;
    }

    // Mar
    waterTex.offset.x += dt * 0.006;
    waterTex.offset.y += dt * 0.003;

    // Espuma
    const pulse = Math.sin(t * 1.25) * 0.012;
    foam.scale.set((ISLAND.sandA + 0.3) * (1 + pulse), 1, (ISLAND.sandB + 0.3) * (1 + pulse));
    foamOuter.scale.set((ISLAND.sandA + 1.0) * (1 - pulse), 1, (ISLAND.sandB + 1.0) * (1 - pulse));

    // Luciernagas
    const showFlies = night > 0.35;
    flyMat.opacity = showFlies ? Math.min(1, (night - 0.35) * 2.2) : 0;
    flyInstances.visible = showFlies;
    if (showFlies) {
      const flyMatrix = new THREE.Matrix4();
      const flyPosition = new THREE.Vector3();
      const flyQuaternion = new THREE.Quaternion();
      const flyScale = new THREE.Vector3();
      fireflies.forEach((f, i) => {
        flyPosition.set(
        f.bx + Math.sin(t * f.sp + f.p1) * 1.2,
        f.by + Math.sin(t * f.sp * 1.7 + f.p2) * 0.3,
        f.bz + Math.cos(t * f.sp * 0.8 + f.p1) * 1.0,
        );
        const glow = 1 + Math.sin(t * 3 * f.sp + f.p2) * 0.35;
        flyScale.setScalar(glow);
        flyMatrix.compose(flyPosition, flyQuaternion, flyScale);
        flyInstances.setMatrixAt(i, flyMatrix);
      });
      flyInstances.instanceMatrix.needsUpdate = true;
    }

    for (const lamp of streetLights) {
      lamp.light.intensity = night * 1.9;
      lamp.glow.emissiveIntensity = 0.25 + night * 2.1;
    }

    return night;
  }

  // El tamano de la espuma debe coincidir con la isla en el primer frame.
  updateDayNight(12);

  function setQuality(profile) {
    sun.castShadow = profile.shadows;
    sun.shadow.mapSize.set(profile.shadowMapSize, profile.shadowMapSize);
    sun.shadow.needsUpdate = true;
    const limit = profile.pointLights;
    streetLights.forEach((lamp, i) => {
      lamp.light.visible = i < limit;
      lamp.glow.emissiveIntensity = i < limit ? lamp.glow.emissiveIntensity : 0.25;
    });
  }

  return { grids, update, setQuality };
}
