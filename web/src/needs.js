// Sistema de las 4 necesidades. Misma logica que PlayerNeedsController.cs.
import { NEED_TUNING, NEED_ORDER } from './config.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

export class NeedsSystem {
  constructor() {
    this.values = { ...NEED_TUNING.start };
    this.decay = { ...NEED_TUNING.decayPerMinute };
    this.critical = { energy: false, hunger: false, fun: false, social: false };
    this.mood = 2;
    this.onCritical = null;
  }

  get speedMultiplier() {
    const low = NEED_TUNING.low;
    const minF = NEED_TUNING.minSpeedFactor;
    const e = this.values.energy;
    const h = this.values.hunger;
    const ef = e >= low ? 1 : lerp(minF, 1, e / low);
    const hf = h >= low ? 1 : lerp(minF, 1, h / low);
    return clamp(ef * hf, NEED_TUNING.minCombinedSpeed, 1);
  }

  get average() {
    let sum = 0;
    for (const key of NEED_ORDER) sum += this.values[key];
    return sum / NEED_ORDER.length;
  }

  update(dtSeconds) {
    this.applyDecay(dtSeconds);
    this.evaluate(false);
  }

  applyDecay(seconds) {
    const factor = seconds / 60;
    for (const key of NEED_ORDER) {
      const v = this.values[key];
      if (v <= 0) continue;
      this.values[key] = Math.max(0, v - this.decay[key] * factor);
    }
  }

  modify(key, delta) {
    if (!(key in this.values)) return;
    this.values[key] = clamp(this.values[key] + delta, 0, NEED_TUNING.max);
    this.evaluate(false);
  }

  isCritical(key) {
    return !!this.critical[key];
  }

  evaluate(silent = false) {
    for (const key of NEED_ORDER) {
      const v = this.values[key];
      if (silent) {
        this.critical[key] = v <= NEED_TUNING.critical;
        continue;
      }
      if (!this.critical[key] && v <= NEED_TUNING.critical) {
        this.critical[key] = true;
        if (this.onCritical) this.onCritical(key);
      } else if (this.critical[key] && v >= NEED_TUNING.criticalRecover) {
        this.critical[key] = false;
      }
    }

    let anyCritical = false;
    for (const key of NEED_ORDER) {
      if (this.critical[key]) { anyCritical = true; break; }
    }

    if (anyCritical) {
      this.mood = 0;
      return;
    }
    const avg = this.average;
    if (avg >= 75) this.mood = 3;
    else if (avg >= 50) this.mood = 2;
    else if (avg >= 30) this.mood = 1;
    else this.mood = 0;
  }

  toSaveData() {
    return {
      energy: this.values.energy,
      hunger: this.values.hunger,
      fun: this.values.fun,
      social: this.values.social,
      lastUpdateUtc: new Date().toISOString(),
    };
  }

  loadFromSaveData(data) {
    if (!data) {
      this.evaluate(true);
      return;
    }

    for (const key of NEED_ORDER) {
      const raw = Number(data[key]);
      this.values[key] = clamp(Number.isFinite(raw) ? raw : NEED_TUNING.start[key], 0, NEED_TUNING.max);
    }

    // Tiempo fuera de la app: con tope y a ritmo reducido.
    if (data.lastUpdateUtc) {
      const then = Date.parse(data.lastUpdateUtc);
      if (Number.isFinite(then)) {
        const elapsed = Math.max(0, (Date.now() - then) / 1000);
        const capped = Math.min(elapsed, NEED_TUNING.offlineCapHours * 3600);
        this.applyDecay(capped * NEED_TUNING.offlineFactor);
      }
    }

    this.evaluate(true);
  }
}
