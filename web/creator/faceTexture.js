// faceTexture.js
// Dibuja la cara del personaje en un <canvas> 2D transparente.
// El canvas se proyecta sobre la parte frontal de la cabeza (ver FACE_PATCH).

export const FACE_SIZE = 512;

// Porcion de esfera que cubre la "calcomania" de la cara (radianes).
// phiHalf: mitad del ancho angular alrededor del frente (+Z).
// thetaStart / thetaEnd: desde el polo norte (0) hacia abajo.
export const FACE_PATCH = {
  phiHalf: 0.82,
  thetaStart: 0.62,
  thetaEnd: 2.36,
};

export const EYE_STYLES = [
  { id: 'round', name: 'Redondos' },
  { id: 'big', name: 'Grandes' },
  { id: 'sleepy', name: 'Dormilones' },
  { id: 'happy', name: 'Alegres' },
  { id: 'cat', name: 'Gatito' },
];

export const BROW_STYLES = [
  { id: 'straight', name: 'Rectas' },
  { id: 'arched', name: 'Arqueadas' },
  { id: 'thick', name: 'Gruesas' },
  { id: 'thin', name: 'Finas' },
  { id: 'sharp', name: 'Puntiagudas' },
];

export const NOSE_STYLES = [
  { id: 'small', name: 'Pequeña' },
  { id: 'round', name: 'Redonda' },
  { id: 'wide', name: 'Ancha' },
  { id: 'button', name: 'Respingona' },
  { id: 'pointy', name: 'Puntiaguda' },
];

export const MOUTH_STYLES = [
  { id: 'smile', name: 'Sonrisa' },
  { id: 'open', name: 'Sonrisa abierta' },
  { id: 'neutral', name: 'Neutral' },
  { id: 'surprised', name: 'Sorpresa' },
  { id: 'smirk', name: 'Pícara' },
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Aclara (amount > 0) u oscurece (amount < 0) un color #rrggbb.
function shade(hex, amount) {
  if (typeof hex !== 'string' || hex[0] !== '#') return hex;
  const n = parseInt(hex.slice(1), 16);
  if (!Number.isFinite(n)) return hex;
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  r = Math.round(r + (t - r) * p);
  g = Math.round(g + (t - g) * p);
  b = Math.round(b + (t - b) * p);
  return `rgb(${r},${g},${b})`;
}

// Posicion "visual" de la cara (x = derecha del que mira, y = arriba, en
// unidades de la esfera unitaria) -> pixeles del canvas.
export function projectFace(x, y) {
  const yl = clamp(y, -0.97, 0.8);
  const cosT = Math.sqrt(Math.max(1e-4, 1 - yl * yl));
  const s = clamp(x / cosT, -0.995, 0.995);
  const phiRel = Math.asin(s);
  const theta = Math.acos(yl);
  const px = FACE_SIZE * 0.5 + (phiRel / (FACE_PATCH.phiHalf * 2)) * FACE_SIZE;
  const py = ((theta - FACE_PATCH.thetaStart) / (FACE_PATCH.thetaEnd - FACE_PATCH.thetaStart)) * FACE_SIZE;
  return { x: px, y: py };
}

// Pixeles por unidad de cara a tamano 1 (para dibujar formas).
const UNIT = 300;

function drawEyes(ctx, eyes) {
  const style = eyes.style || 'round';
  const color = eyes.color || '#3b2a20';
  const sz = clamp(eyes.size ?? 1, 0.4, 2);
  const yOff = (eyes.y ?? 0) * 0.16;
  const S = UNIT * sz;
  const dark = '#33251f';

  for (const side of [-1, 1]) {
    const p = projectFace(side * 0.175, 0.02 + yOff);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (style === 'big') {
      const rx = 0.068 * S;
      const ry = 0.088 * S;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#fffdf8'; ctx.fill();
      ctx.lineWidth = 3.2; ctx.strokeStyle = dark; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 1, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, 2, rx * 0.3, ry * 0.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1f1714'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(-rx * 0.26, -ry * 0.26, rx * 0.2, ry * 0.16, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fill();
      ctx.beginPath(); ctx.arc(rx * 0.28, ry * 0.24, rx * 0.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
    } else if (style === 'sleepy') {
      const rx = 0.06 * S;
      const ry = 0.062 * S;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI); ctx.closePath();
      ctx.fillStyle = color; ctx.fill();
      ctx.lineWidth = 4.4; ctx.strokeStyle = dark;
      ctx.beginPath(); ctx.moveTo(-rx * 1.12, -ry * 0.06); ctx.quadraticCurveTo(0, ry * 0.14, rx * 1.12, -ry * 0.06); ctx.stroke();
      ctx.beginPath(); ctx.arc(-rx * 0.3, ry * 0.22, rx * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill();
    } else if (style === 'happy') {
      const w = 0.064 * S;
      ctx.lineWidth = 0.024 * S; ctx.strokeStyle = dark;
      ctx.beginPath(); ctx.arc(0, w * 0.55, w, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    } else if (style === 'cat') {
      const rx = 0.07 * S;
      const ry = 0.07 * S;
      ctx.beginPath();
      ctx.moveTo(-rx, 0);
      ctx.quadraticCurveTo(0, -ry * 1.35, rx, 0);
      ctx.quadraticCurveTo(0, ry * 1.35, -rx, 0);
      ctx.closePath();
      ctx.fillStyle = color; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = dark; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.2, ry * 0.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1f1714'; ctx.fill();
      ctx.beginPath(); ctx.arc(-rx * 0.34, -ry * 0.28, rx * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fill();
    } else {
      const rx = 0.056 * S;
      const ry = 0.074 * S;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.lineWidth = 3.2; ctx.strokeStyle = dark; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-rx * 0.3, -ry * 0.34, rx * 0.3, ry * 0.24, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.fill();
    }
    ctx.restore();
  }
}

function drawBrows(ctx, brows, hairColor) {
  const style = brows.style || 'straight';
  const sz = clamp(brows.size ?? 1, 0.4, 2);
  const yOff = (brows.y ?? 0) * 0.18;
  const angle = (brows.angle ?? 0) * 0.5;
  const S = UNIT * sz;
  const col = hairColor || '#5b3a29';

  for (const side of [-1, 1]) {
    const p = projectFace(side * 0.175, 0.235 + yOff);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(side > 0 ? -angle : angle);
    ctx.fillStyle = col;
    ctx.strokeStyle = col;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const L = 0.1 * S;

    if (style === 'arched') {
      ctx.lineWidth = 0.036 * S;
      ctx.beginPath(); ctx.arc(0, L * 0.42, L * 0.86, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
    } else if (style === 'thick') {
      const h = 0.062 * S;
      ctx.beginPath(); ctx.roundRect(-L, -h / 2, L * 2, h, h / 2); ctx.fill();
    } else if (style === 'thin') {
      ctx.lineWidth = 0.02 * S;
      ctx.beginPath(); ctx.moveTo(-L, 1); ctx.quadraticCurveTo(0, -0.025 * S, L, 1); ctx.stroke();
    } else if (style === 'sharp') {
      const t = 0.052 * S;
      ctx.beginPath();
      ctx.moveTo(-L * 1.06, -t * 0.42);
      ctx.lineTo(L * 0.9, -t * 0.72);
      ctx.lineTo(L * 1.06, -t * 0.05);
      ctx.lineTo(-L * 0.92, t * 0.5);
      ctx.closePath(); ctx.fill();
    } else {
      const h = 0.042 * S;
      ctx.beginPath(); ctx.roundRect(-L, -h / 2, L * 2, h, h / 2); ctx.fill();
    }
    ctx.restore();
  }
}

function drawNose(ctx, nose, skin) {
  const style = nose.style || 'round';
  const sz = clamp(nose.size ?? 1, 0.4, 2);
  const yOff = (nose.y ?? 0) * 0.12;
  const p = projectFace(0, -0.14 + yOff);
  const S = UNIT * sz;
  const fill = shade(skin, -0.14);
  const line = shade(skin, -0.36);

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (style === 'small') {
    ctx.lineWidth = 0.018 * S; ctx.strokeStyle = line;
    ctx.beginPath(); ctx.arc(0, -0.016 * S, 0.03 * S, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else if (style === 'wide') {
    ctx.beginPath(); ctx.ellipse(0, 0, 0.066 * S, 0.03 * S, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = 0.008 * S; ctx.strokeStyle = line; ctx.stroke();
  } else if (style === 'button') {
    ctx.beginPath(); ctx.ellipse(0, -0.012 * S, 0.042 * S, 0.03 * S, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = 0.008 * S; ctx.strokeStyle = line; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -0.012 * S, 0.03 * S, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.lineWidth = 0.012 * S; ctx.stroke();
  } else if (style === 'pointy') {
    ctx.beginPath();
    ctx.moveTo(-0.036 * S, 0.03 * S);
    ctx.quadraticCurveTo(0, -0.07 * S, 0.036 * S, 0.03 * S);
    ctx.quadraticCurveTo(0, 0.052 * S, -0.036 * S, 0.03 * S);
    ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = 0.008 * S; ctx.strokeStyle = line; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, 0, 0.037 * S, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = 0.008 * S; ctx.strokeStyle = line; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-0.012 * S, -0.013 * S, 0.011 * S, 0.008 * S, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.fill();
  }
  ctx.restore();
}

function drawMouth(ctx, mouth) {
  const style = mouth.style || 'smile';
  const sz = clamp(mouth.size ?? 1, 0.4, 2);
  const yOff = (mouth.y ?? 0) * 0.14;
  const p = projectFace(0, -0.33 + yOff);
  const S = UNIT * sz;
  const line = '#7a3a36';
  const inner = '#6e2c30';
  const tongue = '#ea8f93';
  const teeth = '#fffaf3';

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (style === 'open') {
    const w = 0.1 * S;
    const hTop = 0.012 * S;
    const hBot = 0.14 * S;
    ctx.beginPath();
    ctx.moveTo(-w, -hTop);
    ctx.quadraticCurveTo(0, hTop * 0.7, w, -hTop);
    ctx.quadraticCurveTo(w * 0.86, hBot, 0, hBot);
    ctx.quadraticCurveTo(-w * 0.86, hBot, -w, -hTop);
    ctx.closePath();
    ctx.fillStyle = inner; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = tongue;
    ctx.beginPath(); ctx.ellipse(0, hBot * 0.95, w * 0.56, hBot * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = teeth;
    ctx.beginPath(); ctx.roundRect(-w * 0.7, -hTop * 1.4, w * 1.4, 0.038 * S, 0.014 * S); ctx.fill();
    ctx.restore();
    ctx.lineWidth = 0.014 * S; ctx.strokeStyle = line; ctx.stroke();
  } else if (style === 'neutral') {
    ctx.lineWidth = 0.026 * S; ctx.strokeStyle = line;
    ctx.beginPath(); ctx.moveTo(-0.07 * S, 0); ctx.quadraticCurveTo(0, 0.014 * S, 0.07 * S, 0); ctx.stroke();
  } else if (style === 'surprised') {
    ctx.beginPath(); ctx.ellipse(0, 0.02 * S, 0.042 * S, 0.056 * S, 0, 0, Math.PI * 2);
    ctx.fillStyle = inner; ctx.fill();
    ctx.lineWidth = 0.014 * S; ctx.strokeStyle = line; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0.036 * S, 0.022 * S, 0.028 * S, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#4a1c20'; ctx.fill();
  } else if (style === 'smirk') {
    ctx.lineWidth = 0.026 * S; ctx.strokeStyle = line;
    ctx.beginPath(); ctx.moveTo(-0.082 * S, 0.028 * S); ctx.quadraticCurveTo(0.012 * S, 0.056 * S, 0.086 * S, -0.03 * S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.086 * S, -0.03 * S); ctx.lineTo(0.098 * S, -0.052 * S); ctx.stroke();
  } else {
    ctx.lineWidth = 0.028 * S; ctx.strokeStyle = line;
    ctx.beginPath(); ctx.arc(0, -0.075 * S, 0.09 * S, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  }
  ctx.restore();
}

// Dibuja la cara completa sobre el canvas (lo limpia antes).
export function drawFace(canvas, face = {}, opts = {}) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, FACE_SIZE, FACE_SIZE);
  drawBrows(ctx, face.brows || {}, opts.hairColor);
  drawEyes(ctx, face.eyes || {});
  drawNose(ctx, face.nose || {}, opts.skinColor || '#f6c9a0');
  drawMouth(ctx, face.mouth || {});
  return canvas;
}

export function createFaceCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = FACE_SIZE;
  canvas.height = FACE_SIZE;
  return canvas;
}
