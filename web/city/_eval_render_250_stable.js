const P = world.toXZ(38.9777787, 1.5266753);
const gY = world.heightAt(P[0], P[1]);
threeCamera.position.set(P[0], gY + 1.6, P[1]);
threeCamera.lookAt(-18.457564, 0.920082, 4.678117);
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    console.log('paused', threeCamera.position.toArray().map(v=>v.toFixed(4)).join(','), 'gY', gY.toFixed(4));
    window.__screenshotTarget = 'web/city/_render_250_stable.png';
  });
});
