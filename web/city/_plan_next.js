// Plan mínimo de edición para el juego (world.js), en orden.
// Cada paso se valida con un re-render desde la misma cámara:
//   P = world.toXZ(38.9777787,1.5266753), ojo = world.heightAt(P[0],P[1]) + 1.6,
//   threeCamera.lookAt(-18.457564, 0.920082, 4.678117), rumbo 250, pitch -8.
// Antes de validar cada cambio, comparo _render_*.png con _stv_250_pair.png.

// Paso 0 (ya congelado): color de pared hotel = 0xe3cfaf; línea discontinua = desactivada.
// - world.js línea 1403: wallColor isHotelBuilding = 0xe3cfaf
// - world.js línea 1060: if (r.center && r.width >= 4.6) { /* collectDashes ... */ }

// Paso 1: quitar la línea discontinua de la calle (si el par 250 no la muestra) y validar.
// - Si Street View 250 no muestra línea discontinua central oscura sobre el asfalto, ya está desactivada.
// - Si Street View 250 muestra línea discontinua pero no asfalto, revisar primer plano/vial aparte.

// Paso 2: elemento oscuro izquierda (trunk/cable/post/seto/árbol) que tapa la pared.
// - buscar en world.js el objeto que cae en el sector izquierdo del render 250 y quitarlo o moverlo.
// - no invention; si no hay objeto real que justifique, quitar lo que tape la pared.

// Paso 3: árbol que oculta la pared del bloque norte.
// - la palmera a la derecha del muro blanco en Street View 250; ajustar posición/tipo para que coincida.
// - no cambiar el conjunto de árboles reales; solo reubicar el que interfiere con la fachada vista desde 250.

// Paso 4: primer plano/vial.
// - comparar render con _stv_250_pair.png: acera + calle empedrada + coche gris (250) vs grava + dos coches (80).
// - si el juego pone asfalto + línea discontinua donde Street View pone empedrado/grava, cambiar material/geometría, no aderezar.

// Paso 5: valla/ladrillo (si aparece en primer plano y no está en Street View 250).
// - vincular a código real (barrier/fence de OSM o detalle añadido) y quitar solo si no está en Street View 250.

// Paso 6: ventanas/fachada norte (hotel_facade_north) y balcón/barandilla/potitos.
// - validar contra el par 250 + 80: si el juego pinta algo que Street View no muestra, quitarlo; si falta algo real, añadirlo.
// - no cambiar detalles que ya coinciden; tocar solo lo que el par exige.

// Validación por paso: re-render con la cámara fijada, screenshot a web/city/_render_*.png,
// comparar con _stv_250_pair.png (y _stv_80.png para validar objetos del patio/perspectiva 80).
