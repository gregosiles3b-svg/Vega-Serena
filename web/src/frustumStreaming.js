import * as THREE from '../vendor/three.module.min.js';

export function createFrustumStreaming(scene, options = {}) {
  const batchSize = options.batchSize ?? 24;
  const batchInterval = options.batchInterval ?? 90;
  const leaveDelay = options.leaveDelay ?? 900;
  const frustum = new THREE.Frustum();
  const projection = new THREE.Matrix4();
  const worldPosition = new THREE.Vector3();
  const sphere = new THREE.Sphere();
  const managed = new Map();
  const active = new Set();
  let lastBatchAt = 0;
  let lastScanAt = -Infinity;

  function isParentVisible(object) {
    let current = object;
    while (current) {
      if (!current.visible) return false;
      current = current.parent;
    }
    return true;
  }

  function scan(now) {
    if (now - lastScanAt < 2000) return;
    lastScanAt = now;
    scene.updateMatrixWorld(true);
    scene.traverse((object) => {
      if (!object.isMesh && !object.isInstancedMesh) return;
      if (managed.has(object) || !isParentVisible(object) || object.visible === false) return;

      object.geometry?.computeBoundingSphere?.();
      const source = object.geometry?.boundingSphere;
      if (!source) return;
      if (source.radius > 12) {
        object.visible = true;
        return;
      }

      managed.set(object, { lastSeen: -Infinity });
      object.visible = false;
    });
  }

  function update(camera, now) {
    scan(now);
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(projection);

    const candidates = [];
    for (const [object, state] of managed) {
      if (!isParentVisible(object.parent)) continue;
      object.getWorldPosition(worldPosition);
      const source = object.geometry.boundingSphere;
      sphere.copy(source).applyMatrix4(object.matrixWorld);
      if (frustum.intersectsSphere(sphere)) {
        candidates.push(object);
        state.lastSeen = now;
      } else if (active.has(object) && now - state.lastSeen > leaveDelay) {
        active.delete(object);
        object.visible = false;
      }
    }

    if (now - lastBatchAt >= batchInterval) {
      let count = 0;
      for (const object of candidates) {
        if (active.has(object) || count >= batchSize) continue;
        active.add(object);
        object.visible = true;
        count++;
      }
      lastBatchAt = now;
    }

    for (const object of active) {
      if (!isParentVisible(object.parent)) {
        active.delete(object);
        object.visible = false;
      }
    }
  }

  return {
    update,
    stats() {
      return { managed: managed.size, active: active.size };
    },
  };
}
