import * as THREE from '../vendor/three.module.min.js';

export const PET_NEEDS = [
  { key: 'hunger', label: 'Hambre', icon: '🍓' },
  { key: 'fun', label: 'Diversión', icon: '🎾' },
  { key: 'hygiene', label: 'Higiene', icon: '🛁' },
];

export function normalizePetNeeds(pet) {
  pet.needs ||= { hunger: 80, fun: 80, hygiene: 80 };
  for (const need of PET_NEEDS) pet.needs[need.key] = THREE.MathUtils.clamp(Number(pet.needs[need.key] ?? 80), 0, 100);
  return pet.needs;
}

export function decayPetNeeds(pet, dt) {
  const needs = normalizePetNeeds(pet);
  needs.hunger = THREE.MathUtils.clamp(needs.hunger - dt * 0.055, 0, 100);
  needs.fun = THREE.MathUtils.clamp(needs.fun - dt * 0.035, 0, 100);
  needs.hygiene = THREE.MathUtils.clamp(needs.hygiene - dt * 0.025, 0, 100);
}

export function interactPetNeeds(pet, action) {
  const needs = normalizePetNeeds(pet);
  if (action === 'feed') needs.hunger = THREE.MathUtils.clamp(needs.hunger + 28, 0, 100);
  if (action === 'play') needs.fun = THREE.MathUtils.clamp(needs.fun + 24, 0, 100);
  if (action === 'clean') needs.hygiene = THREE.MathUtils.clamp(needs.hygiene + 30, 0, 100);
  if (action === 'pet') needs.fun = THREE.MathUtils.clamp(needs.fun + 8, 0, 100);
  if (action === 'dig') needs.fun = THREE.MathUtils.clamp(needs.fun + 18, 0, 100);
}
