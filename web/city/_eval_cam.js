// eval-helper para la ciudad tab: pone cámara en el punto de Street View 250/-8
// punto: 38.9777787,1.5266753  -> juego P=world.toXZ(...), ojo gY+1.6, rumbo 250, pitch -8
const P = world.toXZ(38.9777787, 1.5266753);
const gY = world.heightAt(P[0], P[1]);
const px = P[0], pz = P[1], py = gY + 1.6;
threeCamera.position.set(px, py, pz);
threeCamera.lookAt(-18.457564, 0.920082, 4.678117);
window.__debugCam = { px, py, pz, lookAt: [-18.457564, 0.920082, 4.678117] };
console.log('cam set', threeCamera.position.toArray(), 'gY', gY);
