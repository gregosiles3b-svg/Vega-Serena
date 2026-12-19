export const QUALITY_PROFILES = {
  low: { pixelRatio: 0.75, shadowMapSize: 512, shadows: false, pointLights: 2, antialias: false },
  medium: { pixelRatio: 1, shadowMapSize: 1024, shadows: true, pointLights: 4, antialias: true },
  high: { pixelRatio: 1.25, shadowMapSize: 2048, shadows: true, pointLights: 8, antialias: true },
};

export function resolveQuality() {
  try {
    return localStorage.getItem('vega-serena-quality') || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 ? 'low' : 'medium');
  } catch {
    return 'medium';
  }
}

export function applyRendererQuality(renderer, profile) {
  const ratio = Math.min(profile.pixelRatio, window.devicePixelRatio || 1);
  renderer.setPixelRatio(ratio);
  renderer.shadowMap.enabled = profile.shadows;
  return ratio;
}
