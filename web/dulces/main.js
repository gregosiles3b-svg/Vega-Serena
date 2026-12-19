// main.js — Dulces: juego de combinar 3
// Tablero 9x9, 6 colores. Cambia dulces vecinos, junta 3 o más iguales.
// Especiales: rayado (4 en línea), envuelto (forma de L o T), bomba (5 en línea).

const COLS = 9;
const ROWS = 9;
const COLORS = 6;
const TAU = Math.PI * 2;
const SAVE_KEY = 'dulces.progreso';
const MOVES_PER_LEVEL = 25;

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

const els = {
  level: document.getElementById('level'),
  score: document.getElementById('score'),
  moves: document.getElementById('moves'),
  movesStat: document.getElementById('moves-stat'),
  bar: document.querySelector('.bar'),
  barFill: document.getElementById('bar-fill'),
  target: document.getElementById('target-text'),
  toast: document.getElementById('toast'),
  modal: document.getElementById('modal'),
  modalTitle: document.getElementById('modal-title'),
  modalText: document.getElementById('modal-text'),
  modalStars: document.getElementById('modal-stars'),
  modalBtn: document.getElementById('modal-btn'),
  btnHint: document.getElementById('btn-hint'),
  btnRestart: document.getElementById('btn-restart'),
  btnSound: document.getElementById('btn-sound'),
};

const PALETTE = [
  { light: '#ffb3b3', main: '#f0334f', dark: '#a80f2c' }, // rojo
  { light: '#ffd08a', main: '#ff8a1f', dark: '#c25400' }, // naranja
  { light: '#fff3a0', main: '#ffc928', dark: '#c98f00' }, // amarillo
  { light: '#b8f5a0', main: '#41c94b', dark: '#1e842b' }, // verde
  { light: '#a9d8ff', main: '#2d8df0', dark: '#0d5bb0' }, // azul
  { light: '#e3b8ff', main: '#a24df0', dark: '#6420a8' }, // morado
];

const layout = { cell: 60, ox: 0, oy: 0, size: 540, w: 540, h: 540 };

const state = {
  grid: [],
  tiles: [],
  level: 1,
  score: 0,
  moves: MOVES_PER_LEVEL,
  target: 4000,
  busy: true,
  running: false,
  selected: null,
  hint: null,
  sound: true,
  session: 0,
};

const progress = loadProgress();
state.sound = progress.sound !== false;

const tweens = [];
const fx = [];
const parts = [];
const pendingBlasts = [];
let nextId = 1;
let lastAction = performance.now();
let toastTimer = 0;

// ---------------------------------------------------------------------------
// Guardado
// ---------------------------------------------------------------------------

function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return { level: Math.max(1, raw.level | 0 || 1), stars: raw.stars || {}, sound: raw.sound !== false };
    }
  } catch (e) { /* sin almacenamiento */ }
  return { level: 1, stars: {}, sound: true };
}

function saveProgress() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (e) { /* sin almacenamiento */ }
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInQuad = (t) => t * t;
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function fmt(n) { return Math.round(n).toLocaleString('es-ES'); }
function randColor() { return Math.floor(Math.random() * COLORS); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

function levelConfig(n) {
  return { moves: MOVES_PER_LEVEL, target: 4000 + (n - 1) * 2500 };
}

// ---------------------------------------------------------------------------
// Animaciones (tweens)
// ---------------------------------------------------------------------------

function tween(obj, props, dur, ease = easeOutCubic, delay = 0) {
  return new Promise((resolve) => {
    const t = { obj, from: {}, to: props, t: 0, dur, delay, ease, resolve };
    for (const k in props) t.from[k] = obj[k];
    tweens.push(t);
  });
}

function updateTweens(dt) {
  for (let i = tweens.length - 1; i >= 0; i--) {
    const t = tweens[i];
    if (t.delay > 0) { t.delay -= dt; continue; }
    t.t = Math.min(1, t.t + dt / t.dur);
    const e = t.ease(t.t);
    for (const k in t.to) t.obj[k] = t.from[k] + (t.to[k] - t.from[k]) * e;
    if (t.t >= 1) { tweens.splice(i, 1); t.resolve(); }
  }
}

// Termina ya todas las animaciones pendientes (al reiniciar un nivel).
function cancelTweens() {
  const old = tweens.splice(0);
  for (const t of old) {
    for (const k in t.to) t.obj[k] = t.to[k];
    t.resolve();
  }
}

// ---------------------------------------------------------------------------
// Trazado de figuras
// ---------------------------------------------------------------------------

function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function roundedPoly(pts, rad) {
  const n = pts.length;
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i + n - 1) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    let v1x = p0[0] - p1[0], v1y = p0[1] - p1[1];
    let v2x = p2[0] - p1[0], v2y = p2[1] - p1[1];
    const l1 = Math.hypot(v1x, v1y) || 1;
    const l2 = Math.hypot(v2x, v2y) || 1;
    v1x /= l1; v1y /= l1; v2x /= l2; v2y /= l2;
    const ax = p1[0] + v1x * rad, ay = p1[1] + v1y * rad;
    const bx = p1[0] + v2x * rad, by = p1[1] + v2y * rad;
    if (i === 0) ctx.moveTo(ax, ay); else ctx.lineTo(ax, ay);
    ctx.arcTo(p1[0], p1[1], bx, by, rad);
  }
  ctx.closePath();
}

function starPts(R, n, ro, ri) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const rad = i % 2 === 0 ? ro : ri;
    pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  return pts;
}

// Una figura distinta por color (también sirve si no se distinguen los colores).
const SHAPES = [
  // 0 rojo: círculo
  (R) => { ctx.beginPath(); ctx.arc(0, 0, R * 0.94, 0, TAU); },
  // 1 naranja: hexágono
  (R) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 6 + (i * Math.PI) / 3;
      const x = Math.cos(a) * R * 1.02, y = Math.sin(a) * R * 1.02;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  },
  // 2 amarillo: cuadrado redondeado
  (R) => { rr(-R * 0.84, -R * 0.84, R * 1.68, R * 1.68, R * 0.44); },
  // 3 verde: triángulo redondeado
  (R) => { roundedPoly([[0, -R * 1.02], [R * 0.96, R * 0.68], [-R * 0.96, R * 0.68]], R * 0.28); },
  // 4 azul: rombo redondeado
  (R) => { roundedPoly([[0, -R * 1.04], [R * 0.94, 0], [0, R * 1.04], [-R * 0.94, 0]], R * 0.26); },
  // 5 morado: estrella de 5 puntas
  (R) => { roundedPoly(starPts(R, 5, R * 1.06, R * 0.56), R * 0.2); },
];

// ---------------------------------------------------------------------------
// Tablero: utilidades
// ---------------------------------------------------------------------------

function inBounds(r, c) { return r >= 0 && r < ROWS && c >= 0 && c < COLS; }
function tileAt(r, c) { return inBounds(r, c) ? state.grid[r][c] : null; }
function cellX(c) { return layout.ox + (c + 0.5) * layout.cell; }
function cellY(r) { return layout.oy + (r + 0.5) * layout.cell; }

function makeTile(color, r, c) {
  return { id: nextId++, color, type: 'normal', r, c, x: cellX(c), y: cellY(r), scale: 1, alpha: 1, inert: false };
}

function removeTile(t) {
  if (tileAt(t.r, t.c) === t) state.grid[t.r][t.c] = null;
  const i = state.tiles.indexOf(t);
  if (i >= 0) state.tiles.splice(i, 1);
}

function swapInGrid(ta, tb) {
  const ra = ta.r, ca = ta.c;
  state.grid[ra][ca] = tb;
  state.grid[tb.r][tb.c] = ta;
  ta.r = tb.r; ta.c = tb.c;
  tb.r = ra; tb.c = ca;
}

function isSpecial(t) { return t && t.type !== 'normal'; }

// ---------------------------------------------------------------------------
// Tamaño del lienzo
// ---------------------------------------------------------------------------

function resize() {
  const host = canvas.parentElement;
  const w = Math.max(240, host.clientWidth);
  const h = Math.max(240, host.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const pad = Math.max(4, Math.min(w, h) * 0.015);
  const size = Math.min(w, h) - pad * 2;
  layout.cell = size / COLS;
  layout.size = size;
  layout.ox = (w - size) / 2;
  layout.oy = (h - size) / 2;
  layout.w = w;
  layout.h = h;

  for (const t of state.tiles) {
    t.x = cellX(t.c);
    t.y = cellY(t.r);
  }
}

// ---------------------------------------------------------------------------
// Búsqueda de jugadas y mezcla
// ---------------------------------------------------------------------------

function findRuns() {
  const runs = [];
  for (let r = 0; r < ROWS; r++) {
    let c = 0;
    while (c < COLS) {
      const t = state.grid[r][c];
      if (!t || t.color < 0) { c++; continue; }
      let e = c + 1;
      while (e < COLS) {
        const u = state.grid[r][e];
        if (!u || u.color !== t.color) break;
        e++;
      }
      if (e - c >= 3) runs.push({ dir: 'h', r, c, len: e - c, color: t.color });
      c = e;
    }
  }
  for (let c = 0; c < COLS; c++) {
    let r = 0;
    while (r < ROWS) {
      const t = state.grid[r][c];
      if (!t || t.color < 0) { r++; continue; }
      let e = r + 1;
      while (e < ROWS) {
        const u = state.grid[e][c];
        if (!u || u.color !== t.color) break;
        e++;
      }
      if (e - r >= 3) runs.push({ dir: 'v', r, c, len: e - r, color: t.color });
      r = e;
    }
  }
  return runs;
}

// Devuelve una jugada válida {a:{r,c}, b:{r,c}} o null.
function findValidMove() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const t = state.grid[r][c];
      if (!t) continue;
      // Una bomba siempre se puede cambiar con un vecino.
      if (t.type === 'bomb') {
        const nb = tileAt(r, c + 1) || tileAt(r, c - 1) || tileAt(r + 1, c) || tileAt(r - 1, c);
        if (nb) return { a: { r, c }, b: { r: nb.r, c: nb.c } };
      }
      for (const [dr, dc] of [[0, 1], [1, 0]]) {
        const nr = r + dr, nc = c + dc;
        const u = tileAt(nr, nc);
        if (!u) continue;
        if (isSpecial(t) && isSpecial(u)) return { a: { r, c }, b: { r: nr, c: nc } };
        state.grid[r][c] = u;
        state.grid[nr][nc] = t;
        const ok = findRuns().length > 0;
        state.grid[r][c] = t;
        state.grid[nr][nc] = u;
        if (ok) return { a: { r, c }, b: { r: nr, c: nc } };
      }
    }
  }
  return null;
}

function wouldMatch(r, c, color) {
  const l1 = tileAt(r, c - 1), l2 = tileAt(r, c - 2);
  if (l1 && l2 && l1.color === color && l2.color === color) return true;
  const u1 = tileAt(r - 1, c), u2 = tileAt(r - 2, c);
  if (u1 && u2 && u1.color === color && u2.color === color) return true;
  return false;
}

// Cambia los colores para que no haya tríos. Mantiene las bombas.
function reassignColors() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const t = state.grid[r][c];
      if (!t || t.color < 0) continue;
      const banned = new Set();
      const l1 = tileAt(r, c - 1), l2 = tileAt(r, c - 2);
      if (l1 && l2 && l1.color === l2.color) banned.add(l1.color);
      const u1 = tileAt(r - 1, c), u2 = tileAt(r - 2, c);
      if (u1 && u2 && u1.color === u2.color) banned.add(u1.color);
      let color;
      let guard = 0;
      do { color = randColor(); } while (banned.has(color) && guard++ < 30);
      t.color = color;
    }
  }
}

function fillBoard() {
  state.grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  state.tiles = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      let color;
      let guard = 0;
      do { color = randColor(); } while (wouldMatch(r, c, color) && guard++ < 50);
      const t = makeTile(color, r, c);
      state.grid[r][c] = t;
      state.tiles.push(t);
    }
  }
  let guard = 0;
  while (!findValidMove() && guard++ < 30) reassignColors();
}

async function shuffleBoard() {
  const s = state.session;
  state.busy = true;
  state.selected = null;
  state.hint = null;
  toast('No hay jugadas posibles. Mezclando…');
  let i = 0;
  await Promise.all(state.tiles.map((t) => tween(t, { scale: 0 }, 0.16, easeInQuad, (i++) * 0.003)));
  if (s !== state.session) return;

  let guard = 0;
  do { reassignColors(); } while (!findValidMove() && guard++ < 60);

  sfx('swap');
  i = 0;
  const anims = [];
  for (const t of state.tiles) {
    t.scale = 0;
    anims.push(tween(t, { scale: 1 }, 0.26, easeOutBack, (i++) * 0.004));
  }
  await Promise.all(anims);
}

// ---------------------------------------------------------------------------
// Detección de combinaciones
// ---------------------------------------------------------------------------

function runCells(run) {
  const cells = [];
  for (let i = 0; i < run.len; i++) {
    cells.push(run.dir === 'h' ? { r: run.r, c: run.c + i } : { r: run.r + i, c: run.c });
  }
  return cells;
}

// Decide qué dulces se limpian y qué especiales se crean.
function planRuns(runs, swapped) {
  const matched = new Set();
  const creationAt = new Map(); // tile -> tipo de especial
  const inIntersection = new Set();

  for (const run of runs) {
    for (const p of runCells(run)) {
      const t = tileAt(p.r, p.c);
      if (t) matched.add(t);
    }
  }

  // Cruce de un trío horizontal y otro vertical (forma de L o T) -> envuelto.
  const hs = runs.filter((r) => r.dir === 'h');
  const vs = runs.filter((r) => r.dir === 'v');
  for (const h of hs) {
    for (const v of vs) {
      if (h.color !== v.color) continue;
      if (v.c >= h.c && v.c < h.c + h.len && h.r >= v.r && h.r < v.r + v.len) {
        const t = tileAt(h.r, v.c);
        if (t) {
          creationAt.set(t, 'wrapped');
          inIntersection.add(h);
          inIntersection.add(v);
        }
      }
    }
  }

  // Líneas de 4 o más -> rayado o bomba.
  for (const run of runs) {
    if (inIntersection.has(run) || run.len < 4) continue;
    const cells = runCells(run);
    const type = run.len >= 5 ? 'bomb' : (run.dir === 'h' ? 'stripedH' : 'stripedV');
    let chosen = null;
    if (swapped) {
      for (const p of cells) {
        if ((p.r === swapped.a.r && p.c === swapped.a.c) || (p.r === swapped.b.r && p.c === swapped.b.c)) {
          chosen = tileAt(p.r, p.c);
          break;
        }
      }
    }
    if (!chosen) {
      const mid = cells[Math.floor(cells.length / 2)];
      chosen = tileAt(mid.r, mid.c);
    }
    if (chosen && !creationAt.has(chosen)) creationAt.set(chosen, type);
  }

  const seeds = [];
  for (const t of matched) {
    if (!creationAt.has(t) && !t.inert) seeds.push(t);
  }
  const creations = [];
  for (const [t, type] of creationAt) {
    creations.push({ r: t.r, c: t.c, type, tile: t, color: t.color });
  }
  return { seeds, creations };
}

function mostCommonColor() {
  const count = new Array(COLORS).fill(0);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const t = state.grid[r][c];
      if (t && t.color >= 0) count[t.color]++;
    }
  }
  let best = 0;
  for (let i = 1; i < COLORS; i++) if (count[i] > count[best]) best = i;
  return best;
}

// Amplía la lista de dulces a limpiar activando los especiales que toque.
function collectClear(seeds) {
  const clear = new Set();
  const effects = [];
  const queue = [];
  const queued = new Set();
  const addTile = (t) => {
    if (t && !queued.has(t)) { queued.add(t); queue.push(t); }
  };
  for (const t of seeds) addTile(t);

  while (queue.length) {
    const t = queue.shift();
    if (clear.has(t)) continue;
    clear.add(t);
    const addCell = (r, c) => addTile(tileAt(r, c));

    if (t.type === 'stripedH') {
      effects.push({ kind: 'beam', dir: 'h', r: t.r, c: t.c, color: t.color });
      for (let c = 0; c < COLS; c++) addCell(t.r, c);
    } else if (t.type === 'stripedV') {
      effects.push({ kind: 'beam', dir: 'v', r: t.r, c: t.c, color: t.color });
      for (let r = 0; r < ROWS; r++) addCell(r, t.c);
    } else if (t.type === 'wrapped') {
      effects.push({ kind: 'blast', r: t.r, c: t.c, radius: 1.7, color: t.color });
      for (let r = t.r - 1; r <= t.r + 1; r++) {
        for (let c = t.c - 1; c <= t.c + 1; c++) addCell(r, c);
      }
      pendingBlasts.push({ r: t.r, c: t.c });
    } else if (t.type === 'bomb') {
      const color = mostCommonColor();
      effects.push({ kind: 'bomb', r: t.r, c: t.c, color });
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const u = state.grid[r][c];
          if (u && u.color === color) addCell(r, c);
        }
      }
    }
  }
  return { clear, fx: effects };
}

// ---------------------------------------------------------------------------
// Limpieza, caída y nuevo relleno
// ---------------------------------------------------------------------------

async function detonate(clear, effectList, creations, cascade, s) {
  if (!clear.size && !effectList.length && !creations.length) return;
  const list = [...clear];

  for (const f of effectList) pushFx(f);
  if (effectList.length) sfx('special');

  if (list.length) {
    const gained = list.length * 60 * Math.max(1, cascade);
    state.score += gained;
    let cx = 0, cy = 0;
    for (const t of list) { cx += t.x; cy += t.y; }
    cx /= list.length;
    cy /= list.length;
    pushFx({
      kind: 'text', x: cx, y: cy,
      text: `+${fmt(gained)}${cascade > 1 ? '  x' + cascade : ''}`,
      dur: 0.9, size: Math.max(17, layout.cell * 0.36),
    });
    sfx('match', cascade);
  }

  const anims = [];
  let k = 0;
  const stagger = list.length > 14 ? 0.004 : 0.012;
  for (const t of list) {
    spawnParticles(t.x, t.y, t.color);
    anims.push(tween(t, { scale: 0, alpha: 0 }, 0.15, easeInQuad, Math.min(0.18, k++ * stagger)));
  }
  await Promise.all(anims);
  if (s !== state.session) return;

  for (const t of list) removeTile(t);

  for (const cr of creations) {
    const t = tileAt(cr.r, cr.c);
    if (!t) continue;
    if (cr.type === 'bomb') t.color = -1;
    t.type = cr.type;
    t.scale = 1.5;
    tween(t, { scale: 1 }, 0.24, easeOutBack);
    pushFx({ kind: 'sparkle', r: cr.r, c: cr.c });
  }
  updateHud();
}

async function collapseAndRefill(s) {
  if (s !== state.session) return;
  const anims = [];
  for (let c = 0; c < COLS; c++) {
    let write = ROWS - 1;
    for (let r = ROWS - 1; r >= 0; r--) {
      const t = state.grid[r][c];
      if (!t) continue;
      if (write !== r) {
        state.grid[r][c] = null;
        state.grid[write][c] = t;
        t.r = write;
        anims.push(tween(t, { x: cellX(c), y: cellY(write) }, 0.2 + 0.03 * (write - r), easeOutCubic));
      }
      write--;
    }
    if (write >= 0) {
      const count = write + 1;
      for (let r = write; r >= 0; r--) {
        const t = makeTile(randColor(), r, c);
        t.y = cellY(r) - count * layout.cell;
        state.grid[r][c] = t;
        state.tiles.push(t);
        anims.push(tween(t, { y: cellY(r) }, 0.24 + 0.035 * count, easeOutCubic));
      }
    }
  }
  await Promise.all(anims);
}

// Resuelve tríos, cascadas y segundas explosiones hasta que el tablero queda estable.
async function resolveBoard(swapped) {
  const s = state.session;
  let cascade = 0;
  let first = true;
  let guard = 0;

  while (guard++ < 120) {
    if (pendingBlasts.length) {
      const blasts = pendingBlasts.splice(0);
      cascade++;
      const seeds = [];
      for (const b of blasts) {
        const ct = tileAt(b.r, b.c);
        pushFx({ kind: 'blast', r: b.r, c: b.c, radius: 1.7, color: ct ? Math.max(0, ct.color) : -1 });
        for (let r = b.r - 1; r <= b.r + 1; r++) {
          for (let c = b.c - 1; c <= b.c + 1; c++) {
            const u = tileAt(r, c);
            if (u) seeds.push(u);
          }
        }
      }
      const res = collectClear(seeds);
      await detonate(res.clear, res.fx, [], cascade, s);
      if (s !== state.session) return;
      await collapseAndRefill(s);
      if (s !== state.session) return;
      first = false;
      continue;
    }

    const runs = findRuns();
    if (!runs.length) break;
    cascade++;

    const plan = planRuns(runs, first ? swapped : null);
    const res = collectClear(plan.seeds);
    // Los dulces que se convierten en especial no se limpian.
    for (const cr of plan.creations) res.clear.delete(cr.tile);

    await detonate(res.clear, res.fx, plan.creations, cascade, s);
    if (s !== state.session) return;
    await collapseAndRefill(s);
    if (s !== state.session) return;
    first = false;
  }
  updateHud();
}

// ---------------------------------------------------------------------------
// Combinaciones de especiales
// ---------------------------------------------------------------------------

function getCombo(ta, tb) {
  const a = ta.type, b = tb.type;
  if (a === 'bomb' && b === 'bomb') return { kind: 'bomb+bomb' };
  for (const [x, y] of [[ta, tb], [tb, ta]]) {
    if (x.type !== 'bomb') continue;
    if (y.type === 'normal') return { kind: 'bomb+normal', color: y.color };
    if (y.type === 'stripedH' || y.type === 'stripedV') return { kind: 'bomb+striped', color: y.color };
    if (y.type === 'wrapped') return { kind: 'bomb+wrapped', color: y.color };
  }
  const aS = a === 'stripedH' || a === 'stripedV';
  const bS = b === 'stripedH' || b === 'stripedV';
  if (aS && bS) return { kind: 'striped+striped' };
  if ((aS && b === 'wrapped') || (bS && a === 'wrapped')) return { kind: 'striped+wrapped' };
  if (a === 'wrapped' && b === 'wrapped') return { kind: 'wrapped+wrapped' };
  return null;
}

async function detonateCombo(ta, tb, combo, s) {
  pendingBlasts.length = 0;
  // Los dos dulces cambiados dejan de ser especiales: su efecto lo pone la combinación.
  ta.type = 'normal'; tb.type = 'normal';
  ta.inert = true; tb.inert = true;

  const seeds = new Set([ta, tb]);
  const effectList = [];
  const r0 = ta.r, c0 = ta.c;
  const add = (r, c) => { const u = tileAt(r, c); if (u) seeds.add(u); };
  const each = (fn) => { for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) fn(state.grid[r][c], r, c); };

  switch (combo.kind) {
    case 'bomb+normal': {
      effectList.push({ kind: 'bomb', r: r0, c: c0, color: combo.color });
      each((u, r, c) => { if (u && u.color === combo.color) add(r, c); });
      break;
    }
    case 'bomb+striped': {
      effectList.push({ kind: 'bomb', r: r0, c: c0, color: combo.color });
      each((u, r, c) => {
        if (u && u.color === combo.color && !u.inert) {
          if (u.type === 'normal') u.type = Math.random() < 0.5 ? 'stripedH' : 'stripedV';
          add(r, c);
        }
      });
      break;
    }
    case 'bomb+wrapped': {
      effectList.push({ kind: 'bomb', r: r0, c: c0, color: combo.color });
      each((u, r, c) => {
        if (u && u.color === combo.color && !u.inert) {
          if (u.type === 'normal') u.type = 'wrapped';
          add(r, c);
        }
      });
      break;
    }
    case 'bomb+bomb': {
      effectList.push({ kind: 'bomb', r: r0, c: c0, color: -2 });
      each((u, r, c) => { if (u) add(r, c); });
      break;
    }
    case 'striped+striped': {
      effectList.push({ kind: 'beam', dir: 'h', r: r0, c: c0 }, { kind: 'beam', dir: 'v', r: r0, c: c0 });
      for (let c = 0; c < COLS; c++) add(r0, c);
      for (let r = 0; r < ROWS; r++) add(r, c0);
      break;
    }
    case 'striped+wrapped': {
      effectList.push({ kind: 'blast', r: r0, c: c0, radius: 2.8 });
      for (let d = -1; d <= 1; d++) {
        for (let c = 0; c < COLS; c++) add(r0 + d, c);
        for (let r = 0; r < ROWS; r++) add(r, c0 + d);
      }
      break;
    }
    case 'wrapped+wrapped': {
      effectList.push({ kind: 'blast', r: r0, c: c0, radius: 2.8 });
      for (let r = r0 - 2; r <= r0 + 2; r++) {
        for (let c = c0 - 2; c <= c0 + 2; c++) add(r, c);
      }
      break;
    }
  }

  const res = collectClear([...seeds]);
  await detonate(res.clear, effectList.concat(res.fx), [], 1, s);
  if (s !== state.session) return;
  await collapseAndRefill(s);
}

// ---------------------------------------------------------------------------
// Cambio de dulces
// ---------------------------------------------------------------------------

function animateSwap(ta, tb) {
  const ax = cellX(ta.c), ay = cellY(ta.r);
  const bx = cellX(tb.c), by = cellY(tb.r);
  return Promise.all([
    tween(ta, { x: bx, y: by }, 0.16, easeOutCubic),
    tween(tb, { x: ax, y: ay }, 0.16, easeOutCubic),
  ]);
}

async function trySwap(a, b) {
  if (state.busy || !state.running) return;
  if (Math.abs(a.r - b.r) + Math.abs(a.c - b.c) !== 1) return;
  const ta = tileAt(a.r, a.c);
  const tb = tileAt(b.r, b.c);
  if (!ta || !tb) return;

  const s = state.session;
  state.busy = true;
  state.selected = null;
  state.hint = null;
  pendingBlasts.length = 0;
  state.moves--;
  updateHud();
  sfx('swap');

  await animateSwap(ta, tb);
  if (s !== state.session) return;

  swapInGrid(ta, tb);
  const combo = getCombo(ta, tb);

  if (combo) {
    await detonateCombo(ta, tb, combo, s);
    if (s !== state.session) return;
    await resolveBoard(null);
    if (s !== state.session) return;
  } else if (findRuns().length) {
    await resolveBoard({ a: { r: ta.r, c: ta.c }, b: { r: tb.r, c: tb.c } });
    if (s !== state.session) return;
  } else {
    // No hay trío: se devuelven los dulces y no gasta movimiento.
    state.moves++;
    updateHud();
    sfx('bad');
    swapInGrid(ta, tb);
    await animateSwap(ta, tb);
    if (s !== state.session) return;
    state.busy = false;
    lastAction = performance.now();
    return;
  }

  state.busy = false;
  afterMove();
}

function afterMove() {
  updateHud();
  if (state.moves <= 0) {
    endLevel();
    return;
  }
  if (!findValidMove()) {
    const s = state.session;
    shuffleBoard().then(() => {
      if (s !== state.session) return;
      state.busy = false;
      lastAction = performance.now();
    });
  } else {
    lastAction = performance.now();
  }
}

// ---------------------------------------------------------------------------
// Entrada (ratón y táctil)
// ---------------------------------------------------------------------------

let pointer = null;

function cellFromEvent(e) {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const c = Math.floor((x - layout.ox) / layout.cell);
  const r = Math.floor((y - layout.oy) / layout.cell);
  return inBounds(r, c) ? { r, c } : null;
}

canvas.addEventListener('pointerdown', (e) => {
  if (state.busy || !state.running) return;
  const p = cellFromEvent(e);
  if (!p) return;
  e.preventDefault();
  pointer = { r: p.r, c: p.c, x: e.clientX, y: e.clientY };
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* opcional */ }
});

canvas.addEventListener('pointermove', (e) => {
  if (!pointer || state.busy || !state.running) return;
  const dx = e.clientX - pointer.x;
  const dy = e.clientY - pointer.y;
  const th = layout.cell * 0.38;
  if (Math.abs(dx) < th && Math.abs(dy) < th) return;
  const from = { r: pointer.r, c: pointer.c };
  pointer = null;
  const to = Math.abs(dx) > Math.abs(dy)
    ? { r: from.r, c: from.c + Math.sign(dx) }
    : { r: from.r + Math.sign(dy), c: from.c };
  lastAction = performance.now();
  if (inBounds(to.r, to.c)) trySwap(from, to);
});

canvas.addEventListener('pointerup', (e) => {
  if (!pointer || state.busy || !state.running) { pointer = null; return; }
  const p = { r: pointer.r, c: pointer.c };
  pointer = null;
  lastAction = performance.now();
  const sel = state.selected;
  if (!sel) {
    state.selected = p;
    state.hint = null;
    sfx('tap');
  } else if (sel.r === p.r && sel.c === p.c) {
    state.selected = null;
  } else if (Math.abs(sel.r - p.r) + Math.abs(sel.c - p.c) === 1) {
    state.selected = null;
    trySwap(sel, p);
  } else {
    state.selected = p;
    state.hint = null;
    sfx('tap');
  }
});

canvas.addEventListener('pointercancel', () => { pointer = null; });

// ---------------------------------------------------------------------------
// Nivel: inicio, fin y marcador
// ---------------------------------------------------------------------------

function updateHud() {
  els.level.textContent = state.level;
  els.score.textContent = fmt(state.score);
  els.moves.textContent = Math.max(0, state.moves);
  els.movesStat.classList.toggle('low', state.moves <= 5 && state.moves > 0);
  const pct = clamp((state.score / (state.target * 2)) * 100, 0, 100);
  els.barFill.style.width = pct + '%';
  els.bar.classList.toggle('reached', state.score >= state.target);
  els.target.textContent = `Meta ${fmt(state.target)} · ★★★ ${fmt(state.target * 2)}`;
}

function toast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

function hideModal() { els.modal.classList.add('hidden'); }

async function startLevel(n) {
  state.session++;
  cancelTweens();
  pendingBlasts.length = 0;
  fx.length = 0;
  parts.length = 0;

  state.level = n;
  const cfg = levelConfig(n);
  state.score = 0;
  state.moves = cfg.moves;
  state.target = cfg.target;
  state.selected = null;
  state.hint = null;
  state.busy = true;
  state.running = false;

  hideModal();
  updateHud();
  fillBoard();
  progress.level = Math.max(progress.level, n);
  saveProgress();

  const s = state.session;
  const anims = [];
  for (const t of state.tiles) {
    t.x = cellX(t.c);
    t.y = cellY(t.r) - layout.size - layout.cell * 2;
    anims.push(tween(t, { y: cellY(t.r) }, 0.36, easeOutCubic, 0.04 + (t.r + t.c) * 0.02));
  }
  toast(`Nivel ${n}: consigue ${fmt(cfg.target)} puntos en ${cfg.moves} movimientos`);

  await Promise.all(anims);
  if (s !== state.session) return;
  state.busy = false;
  state.running = true;
  lastAction = performance.now();
}

function endLevel() {
  state.running = false;
  state.selected = null;
  state.hint = null;
  const won = state.score >= state.target;
  const ratio = state.score / state.target;
  const stars = !won ? 0 : ratio >= 2 ? 3 : ratio >= 1.5 ? 2 : 1;

  if (won) {
    progress.level = Math.max(progress.level, state.level + 1);
    progress.stars[state.level] = Math.max(progress.stars[state.level] || 0, stars);
    saveProgress();
    sfx('win');
  } else {
    sfx('lose');
  }

  els.modalStars.innerHTML = [0, 1, 2].map((i) => `<span class="${i < stars ? 'on' : ''}">★</span>`).join('');
  els.modalTitle.textContent = won ? '¡Nivel superado!' : 'Sin movimientos';
  els.modalText.textContent = won
    ? `Has hecho ${fmt(state.score)} puntos · Meta ${fmt(state.target)}.`
    : `Te han faltado ${fmt(state.target - state.score)} puntos para la meta. ¡Inténtalo otra vez!`;
  els.modalBtn.textContent = won ? 'Siguiente nivel' : 'Reintentar';
  els.modalBtn.dataset.action = won ? 'next' : 'retry';
  els.modal.classList.remove('hidden');
  updateHud();
}

els.modalBtn.addEventListener('click', () => {
  if (els.modalBtn.dataset.action === 'next') startLevel(state.level + 1);
  else startLevel(state.level);
});

els.btnRestart.addEventListener('click', () => {
  cancelTweens();
  startLevel(state.level);
});

els.btnHint.addEventListener('click', () => {
  if (state.busy || !state.running) return;
  const mv = findValidMove();
  state.hint = mv ? { ...mv, since: performance.now() } : null;
  lastAction = performance.now();
  if (!mv) toast('No hay jugadas posibles. Mezclando…');
});

els.btnSound.addEventListener('click', () => {
  state.sound = !state.sound;
  progress.sound = state.sound;
  saveProgress();
  els.btnSound.textContent = state.sound ? '🔊 Sonido' : '🔇 Silencio';
  els.btnSound.setAttribute('aria-pressed', String(state.sound));
  if (state.sound) sfx('tap');
});

// ---------------------------------------------------------------------------
// Sonido (sintetizado con WebAudio)
// ---------------------------------------------------------------------------

let actx = null;

function sfx(kind, n = 1) {
  if (!state.sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!actx) actx = new AC();
    if (actx.state === 'suspended') actx.resume();
    const t0 = actx.currentTime;
    const play = (freq, at, dur, type = 'sine', vol = 0.1) => {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t0 + at);
      g.gain.exponentialRampToValueAtTime(vol, t0 + at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
      o.connect(g);
      g.connect(actx.destination);
      o.start(t0 + at);
      o.stop(t0 + at + dur + 0.03);
    };
    if (kind === 'tap') play(540, 0, 0.07, 'triangle', 0.05);
    else if (kind === 'swap') { play(420, 0, 0.07, 'triangle', 0.07); play(580, 0.05, 0.08, 'triangle', 0.07); }
    else if (kind === 'bad') { play(190, 0, 0.11, 'sawtooth', 0.05); play(150, 0.1, 0.13, 'sawtooth', 0.05); }
    else if (kind === 'match') {
      const base = 460 * Math.pow(1.09, Math.min(n - 1, 10));
      play(base, 0, 0.12, 'sine', 0.1);
      play(base * 1.5, 0.05, 0.14, 'sine', 0.07);
    } else if (kind === 'special') { play(720, 0, 0.11, 'square', 0.04); play(1000, 0.06, 0.2, 'triangle', 0.07); }
    else if (kind === 'win') { [523, 659, 784, 1047].forEach((f, i) => play(f, i * 0.11, 0.26, 'triangle', 0.09)); }
    else if (kind === 'lose') { [392, 330, 262].forEach((f, i) => play(f, i * 0.14, 0.3, 'sine', 0.08)); }
  } catch (e) { /* sin audio */ }
}

// ---------------------------------------------------------------------------
// Partículas y efectos visuales
// ---------------------------------------------------------------------------

const FX_DUR = { beam: 0.34, blast: 0.44, bomb: 0.5, text: 0.9, sparkle: 0.42 };

function pushFx(f) {
  f.age = 0;
  f.dur = f.dur || FX_DUR[f.kind] || 0.4;
  fx.push(f);
}

function updateFx(dt) {
  for (let i = fx.length - 1; i >= 0; i--) {
    fx[i].age += dt;
    if (fx[i].age >= fx[i].dur) fx.splice(i, 1);
  }
}

function spawnParticles(x, y, color) {
  const pal = color >= 0 ? PALETTE[color] : { main: '#ffffff', light: '#ffe9a8' };
  const count = 5;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * TAU;
    const sp = layout.cell * (1.2 + Math.random() * 2.4);
    const life = 0.38 + Math.random() * 0.25;
    parts.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - layout.cell * 0.9,
      g: layout.cell * 5.5,
      life, max: life,
      size: layout.cell * (0.06 + Math.random() * 0.08),
      color: Math.random() < 0.35 ? pal.light : pal.main,
    });
  }
}

function updateParts(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += p.g * dt;
    p.life -= dt;
    if (p.life <= 0) parts.splice(i, 1);
  }
}

// ---------------------------------------------------------------------------
// Dibujo
// ---------------------------------------------------------------------------

function fillGrad(R, c1, c2) {
  const g = ctx.createRadialGradient(-R * 0.35, -R * 0.4, R * 0.08, 0, 0, R * 1.3);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  return g;
}

function drawCandy(color, R) {
  const pal = PALETTE[color];
  SHAPES[color](R);
  ctx.fillStyle = fillGrad(R, pal.light, pal.main);
  ctx.fill();
  ctx.lineWidth = Math.max(1.4, R * 0.09);
  ctx.strokeStyle = pal.dark;
  ctx.stroke();

  // Brillos
  ctx.beginPath();
  ctx.ellipse(-R * 0.3, -R * 0.44, R * 0.33, R * 0.18, -0.55, 0, TAU);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(R * 0.34, -R * 0.12, R * 0.08, 0, TAU);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fill();
}

function drawStripes(type, color, R) {
  const pal = PALETTE[color];
  ctx.save();
  SHAPES[color](R);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.84)';
  const bw = R * 0.22;
  for (let i = -1; i <= 1; i++) {
    if (type === 'stripedH') ctx.fillRect(-R * 1.3, i * R * 0.5 - bw / 2, R * 2.6, bw);
    else ctx.fillRect(i * R * 0.5 - bw / 2, -R * 1.3, bw, R * 2.6);
  }
  ctx.restore();
  SHAPES[color](R);
  ctx.lineWidth = Math.max(1.4, R * 0.09);
  ctx.strokeStyle = pal.dark;
  ctx.stroke();
}

function drawWrapped(color, R) {
  const pal = PALETTE[color];
  rr(-R * 0.56, -R * 0.56, R * 1.12, R * 1.12, R * 0.32);
  ctx.lineWidth = R * 0.17;
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.stroke();
  rr(-R * 0.47, -R * 0.47, R * 0.94, R * 0.94, R * 0.26);
  ctx.lineWidth = R * 0.07;
  ctx.strokeStyle = pal.dark;
  ctx.stroke();
}

function drawBomb(R, time) {
  const g = ctx.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.1, 0, 0, R);
  g.addColorStop(0, '#7a66a0');
  g.addColorStop(0.55, '#2c2140');
  g.addColorStop(1, '#120b1e');
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.98, 0, TAU);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = Math.max(1.4, R * 0.09);
  ctx.strokeStyle = '#0b0712';
  ctx.stroke();

  const cols = ['#ff5d73', '#ffa63d', '#ffe14d', '#5fe26b', '#54b6ff', '#c07cff'];
  for (let i = 0; i < 6; i++) {
    const a = time * 1.8 + (i * TAU) / 6;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * R * 0.56, Math.sin(a) * R * 0.56, R * 0.16, 0, TAU);
    ctx.fillStyle = cols[i];
    ctx.fill();
  }
  ctx.beginPath();
  ctx.ellipse(-R * 0.34, -R * 0.42, R * 0.3, R * 0.16, -0.6, 0, TAU);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fill();
}

function drawTile(t, time) {
  const R = layout.cell * 0.43;
  ctx.save();
  ctx.translate(t.x, t.y);
  ctx.globalAlpha = t.alpha;
  ctx.scale(t.scale, t.scale);
  if (t.color < 0) {
    drawBomb(R, time);
  } else {
    drawCandy(t.color, R);
    if (t.type === 'stripedH' || t.type === 'stripedV') drawStripes(t.type, t.color, R);
    else if (t.type === 'wrapped') drawWrapped(t.color, R);
  }
  ctx.restore();
}

function drawBoardBg() {
  const { ox, oy, size, cell } = layout;
  rr(ox, oy, size, size, cell * 0.4);
  ctx.fillStyle = 'rgba(36, 8, 66, 0.42)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.stroke();

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const inset = Math.max(1, cell * 0.035);
      rr(ox + c * cell + inset, oy + r * cell + inset, cell - inset * 2, cell - inset * 2, cell * 0.18);
      ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(255,255,255,0.075)' : 'rgba(255,255,255,0.035)';
      ctx.fill();
    }
  }
}

function drawFxClipped(time) {
  const { ox, oy, size, cell } = layout;
  for (const f of fx) {
    const a = f.age / f.dur;
    if (f.kind === 'beam') {
      const fade = 1 - a;
      const x = cellX(f.c), y = cellY(f.r);
      const pal = PALETTE[f.color != null && f.color >= 0 ? f.color : 2];
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = f.dir === 'h'
        ? ctx.createLinearGradient(ox, 0, ox + size, 0)
        : ctx.createLinearGradient(0, oy, 0, oy + size);
      const w = Math.max(0.08, fade);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(Math.max(0, 0.5 - w * 0.5), 'rgba(255,255,255,0)');
      g.addColorStop(0.5, `rgba(255,255,255,${0.95 * fade})`);
      g.addColorStop(Math.min(1, 0.5 + w * 0.5), 'rgba(255,255,255,0)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      const thick = cell * (0.25 + 0.75 * fade) * 0.8;
      if (f.dir === 'h') ctx.fillRect(ox, y - thick / 2, size, thick);
      else ctx.fillRect(x - thick / 2, oy, thick, size);
      // halo de color
      ctx.fillStyle = pal.main;
      ctx.globalAlpha = 0.35 * fade;
      const halo = thick * 1.8;
      if (f.dir === 'h') ctx.fillRect(ox, y - halo / 2, size, halo);
      else ctx.fillRect(x - halo / 2, oy, halo, size);
      ctx.restore();
    } else if (f.kind === 'blast') {
      const e = easeOutCubic(a);
      const x = cellX(f.c), y = cellY(f.r);
      const rad = cell * (f.radius || 1.7) * (0.25 + 0.85 * e);
      const pal = PALETTE[f.color != null && f.color >= 0 ? f.color : 2];
      ctx.save();
      ctx.globalAlpha = 1 - a;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, TAU);
      ctx.fillStyle = `rgba(255,255,255,${0.28 * (1 - a)})`;
      ctx.fill();
      ctx.lineWidth = cell * 0.16 * (1 - a * 0.6);
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, Math.max(0.01, rad * 0.72), 0, TAU);
      ctx.lineWidth = cell * 0.09 * (1 - a * 0.6);
      ctx.strokeStyle = pal.light;
      ctx.stroke();
      ctx.restore();
    } else if (f.kind === 'bomb') {
      const x = cellX(f.c), y = cellY(f.r);
      const fade = 1 - easeOutCubic(a);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      let c1 = 'rgba(255,255,255,0.95)';
      let c2 = 'rgba(255,255,255,0)';
      if (f.color === -2) { c1 = 'rgba(255,240,200,0.95)'; c2 = 'rgba(255,120,220,0.25)'; }
      else if (f.color >= 0) { c1 = PALETTE[f.color].light; c2 = PALETTE[f.color].main; }
      const g = ctx.createRadialGradient(x, y, cell * 0.2, x, y, size * 0.9);
      g.addColorStop(0, c1);
      g.addColorStop(0.6, c2);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = fade;
      ctx.fillStyle = g;
      ctx.fillRect(ox, oy, size, size);
      ctx.restore();
    } else if (f.kind === 'sparkle') {
      const x = cellX(f.c), y = cellY(f.r);
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = 1 - a;
      ctx.strokeStyle = '#fff6c2';
      ctx.lineWidth = Math.max(2, cell * 0.06);
      ctx.lineCap = 'round';
      const r0 = cell * (0.5 + a * 0.25), r1 = cell * (0.72 + a * 0.3);
      for (let i = 0; i < 8; i++) {
        const an = (i * TAU) / 8;
        ctx.beginPath();
        ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0);
        ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}

function drawFxTop() {
  for (const f of fx) {
    const a = f.age / f.dur;
    if (f.kind === 'text') {
      const rise = 34 * easeOutCubic(a);
      const alpha = a < 0.6 ? 1 : 1 - (a - 0.6) / 0.4;
      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.font = `900 ${f.size}px ui-rounded, "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(4, f.size * 0.28);
      ctx.strokeStyle = 'rgba(48, 8, 84, 0.9)';
      ctx.strokeText(f.text, f.x, f.y - rise);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(f.text, f.x, f.y - rise);
      ctx.restore();
    }
  }
}

function drawSelection(time) {
  if (!state.selected) return;
  const t = tileAt(state.selected.r, state.selected.c);
  if (!t) return;
  const R = layout.cell * 0.5;
  ctx.save();
  ctx.translate(cellX(state.selected.c), cellY(state.selected.r));
  const pulse = 1 + Math.sin(time * 7) * 0.035;
  ctx.scale(pulse, pulse);
  rr(-R * 0.92, -R * 0.92, R * 1.84, R * 1.84, R * 0.42);
  ctx.lineWidth = Math.max(2.5, layout.cell * 0.06);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.stroke();
  ctx.lineWidth = Math.max(1, layout.cell * 0.02);
  ctx.strokeStyle = 'rgba(255, 225, 77, 0.95)';
  ctx.stroke();
  ctx.restore();
}

function drawHint(time) {
  if (!state.hint || !state.running || state.busy) return;
  const { a, b } = state.hint;
  const pulse = 0.5 + 0.5 * Math.sin(time * 6);
  const pad = layout.cell * 0.07;
  for (const p of [a, b]) {
    ctx.save();
    rr(layout.ox + p.c * layout.cell + pad, layout.oy + p.r * layout.cell + pad, layout.cell - pad * 2, layout.cell - pad * 2, layout.cell * 0.26);
    ctx.lineWidth = Math.max(2.5, layout.cell * 0.055);
    ctx.strokeStyle = `rgba(255, 236, 120, ${0.45 + 0.5 * pulse})`;
    ctx.setLineDash([layout.cell * 0.22, layout.cell * 0.14]);
    ctx.lineDashOffset = -time * layout.cell * 0.9;
    ctx.stroke();
    ctx.restore();
  }
}

function drawParticles() {
  for (const p of parts) {
    ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function draw(time) {
  const { w, h, ox, oy, size, cell } = layout;
  ctx.clearRect(0, 0, w, h);

  drawBoardBg();
  drawHint(time);
  drawSelection(time);

  ctx.save();
  rr(ox, oy, size, size, cell * 0.4);
  ctx.clip();
  for (const t of state.tiles) drawTile(t, time);
  drawFxClipped(time);
  drawParticles();
  ctx.restore();

  drawFxTop();
}

// ---------------------------------------------------------------------------
// Bucle principal
// ---------------------------------------------------------------------------

function checkIdleHint(now) {
  if (!state.running || state.busy) return;
  if (state.hint) {
    if (now - state.hint.since > 3600) {
      state.hint = null;
      lastAction = now;
    }
    return;
  }
  if (now - lastAction > 6000) {
    const mv = findValidMove();
    if (mv) state.hint = { ...mv, since: now };
    else lastAction = now;
  }
}

let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  updateTweens(dt);
  updateFx(dt);
  updateParts(dt);
  checkIdleHint(now);
  draw(now / 1000);
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Inicio
// ---------------------------------------------------------------------------

function init() {
  els.btnSound.textContent = state.sound ? '🔊 Sonido' : '🔇 Silencio';
  els.btnSound.setAttribute('aria-pressed', String(state.sound));
  resize();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(canvas.parentElement);
  } else {
    window.addEventListener('resize', resize);
  }
  requestAnimationFrame(frame);
  startLevel(progress.level || 1);
  window.__dbg = { state, findValidMove, layout, cellX, cellY, canvas };
}

init();
