import * as THREE from '../vendor/three.module.min.js';

export const PET_CATALOG = [
  { id: 'cat', name: 'Misu', species: 'Gatita', emoji: '🐱', color: 0xffb26b },
  { id: 'dog', name: 'Nube', species: 'Perrito', emoji: '🐶', color: 0xb98a64 },
  { id: 'bunny', name: 'Lulu', species: 'Conejita', emoji: '🐰', color: 0xe9d8c8 },
];

function material(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.82 });
}

export function createPet(speciesId = 'cat', name = 'Mascota') {
  const catalog = PET_CATALOG.find((p) => p.id === speciesId) || PET_CATALOG[0];
  const group = new THREE.Group();
  group.name = name;
  const fur = material(catalog.color);
  const cream = material(speciesId === 'bunny' ? 0xffffff : 0xffead8);
  const dark = material(0x3d3530);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.34, 5, 10), fur);
  body.position.y = 0.46;
  body.scale.z = 0.78;
  body.castShadow = true;
  group.add(body);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 10), fur);
  head.position.set(0, 0.82, 0.08);
  head.castShadow = true;
  group.add(head);

  if (speciesId === 'cat') {
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 3), fur);
      ear.position.set(side * 0.15, 1.02, 0.02);
      ear.rotation.z = side * -0.12;
      group.add(ear);
    }
  } else if (speciesId === 'dog') {
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), fur);
      ear.scale.set(0.72, 1.2, 0.45);
      ear.position.set(side * 0.22, 0.88, 0.02);
      group.add(ear);
    }
  } else {
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.26, 4, 8), fur);
      ear.position.set(side * 0.1, 1.12, 0.02);
      ear.rotation.z = side * 0.12;
      group.add(ear);
    }
  }

  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), dark);
    eye.position.set(side * 0.09, 0.84, 0.278);
    group.add(eye);
  }
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), cream);
  snout.scale.set(1.05, 0.75, 0.55);
  snout.position.set(0, 0.76, 0.29);
  group.add(snout);

  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.32, 4, 8), fur);
  tail.position.set(0, 0.48, -0.28);
  tail.rotation.x = -0.75;
  group.add(tail);

  group.userData.petName = name;
  group.userData.petSpecies = speciesId;
  group.traverse((object) => {
    if (object.isMesh) object.castShadow = true;
  });
  return group;
}

export function createDelivery(scene, speciesId, name, onDelivered) {
  const catalog = PET_CATALOG.find((pet) => pet.id === speciesId) || PET_CATALOG[0];
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.7, 5, 12), new THREE.MeshStandardMaterial({ color: 0xb76543, roughness: 0.8 }));
  hull.rotation.z = Math.PI / 2;
  hull.position.y = 0.18;
  hull.castShadow = true;
  boat.add(hull);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.65, 0.65), new THREE.MeshStandardMaterial({ color: 0xfff1dc, roughness: 0.85 }));
  cabin.position.set(-0.35, 0.62, 0);
  cabin.castShadow = true;
  boat.add(cabin);

  const courier = new THREE.Group();
  const courierBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.34, 5, 8), new THREE.MeshStandardMaterial({ color: 0x57a9b8 }));
  courierBody.position.y = 0.72;
  courier.add(courierBody);
  const courierHead = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), new THREE.MeshStandardMaterial({ color: 0xf1c6a6 }));
  courierHead.position.y = 1.12;
  courier.add(courierHead);
  courier.position.set(0.42, 0.18, 0);
  boat.add(courier);

  const pet = createPet(speciesId, name);
  pet.visible = false;
  scene.add(boat, pet);
  boat.position.set(14.5, 0.1, 8.2);
  pet.position.set(9.7, 0, 7.2);

  let elapsed = 0;
  let delivered = false;
  boat.userData.delivery = true;
  return {
    update(dt) {
      elapsed += dt;
      if (elapsed < 5.2) {
        const k = elapsed / 5.2;
        boat.position.x = 14.5 + (9.7 - 14.5) * k;
        boat.position.y = 0.1 + Math.sin(k * Math.PI * 5) * 0.08;
      } else if (!delivered) {
        pet.visible = true;
        pet.position.set(9.55 + Math.sin(elapsed * 5) * 0.08, 0.05 + Math.max(0, 1.1 - (elapsed - 5.2) * 1.7) * 0.35, 7.15);
        if (elapsed >= 7.1) {
          delivered = true;
          pet.position.set(9.55, 0, 7.15);
          scene.remove(boat);
          if (onDelivered) onDelivered(catalog, pet);
        }
      }
    },
    isDelivered() { return delivered; },
  };
}
