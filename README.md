# Vega Serena — README

Juego cozy/social tipo *Animal Crossing* (prototipo web, isla). Incluye herramientas de desarrollo con IA local y módulos adicionales (ciudad real, creador de personajes, juegos casuales).

---

## Requisitos

- **Node.js** (v18 o superior)
- **Microsoft Edge** (para las pruebas automatizadas con Playwright y para el estudio de IA)
- **Ollama** instalado con el modelo `qwen2.5-coder:7b` (solo necesario para el asistente de edición automática en el estudio)
- **Windows** (los scripts `.cmd` están escritos para PowerShell/CMD de Windows)

---

## Variables de entorno

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `GAME_PORT` | `8137` | Puerto del servidor del juego (`juego.mjs`) |
| `STUDIO_PORT` | `8138` | Puerto del servidor del estudio (`estudio.mjs`) |
| `EDGE_PATH` | *(vacío)* | Ruta personalizada al ejecutable de Microsoft Edge |

---

## Cómo ejecutar el juego

### Opción A: Script rápido (Windows)

Doble clic en `Jugar.cmd` o desde la terminal:

```powershell
.Jugar.cmd
```

Esto lanza `juego.mjs` (servidor HTTP en `http://127.0.0.1:8137`) y abre el navegador automáticamente.

### Opción B: Manual

```powershell
node juego.mjs
```

Luego abre `http://127.0.0.1:8137/` en tu navegador.

> Deja la ventana de la consola abierta mientras juegas; el servidor debe seguir ejecutándose.

Controles de cámara: rueda para acercar/alejar, clic derecho para orbitar y `Q`/`E` para girar la cámara 15 grados. `B` abre el modo construcción.
Pulsa el móvil (📱) para adoptar mascotas. La entrega llega acompañada por un cuidador en barco y el animal queda colocado en la isla; el estado se guarda en la partida.
El móvil incluye launcher estilo iOS con Adopción, Mascotas, Bolsa, Mapa, Construir y Ajustes. El botón Inicio vuelve al launcher; desde una aplicación, el botón Inicio vuelve al escritorio y una segunda pulsación cierra el móvil.
La app Mapa muestra una vista ilustrada de Vega Serena, puntos de interés y la posición actual; "Marcar destino" inicia el camino hasta el POI seleccionado.
El muelle se extiende hacia aguas profundas y el punto de pesca está al final.
Pulsa 🐾 para ver las necesidades de la mascota y sus cuidados. Desde su panel puede iniciarse un paseo con correa; toca el suelo para elegir el destino. Los botones inferiores permiten soltar la correa, lanzar pelota/frisbee y cavar.
`X` tala el árbol frutal más cercano cuando estás a menos de 3.2 unidades. Pesca tocando el punto de pesca del muelle. Los huertos se colocan en Construcción; tócalos para plantar semillas o cosechar fruta madura.

---

## Cómo ejecutar el estudio de IA

### Opción A: Script rápido (Windows)

```powershell
.IA.cmd
```

Esto lanza `estudio.mjs` (servidor en `http://127.0.0.1:8138`), inicia el servidor del juego en segundo plano y abre Edge con la interfaz de estudio.

### Opción B: Manual

```powershell
node estudio.mjs
```

Luego abre `http://127.0.0.1:8138/` en tu navegador.

> El estudio requiere que Ollama esté corriendo en `http://127.0.0.1:11434` con el modelo `qwen2.5-coder:7b`. Si no está instalado, el asistente de edición automática no funcionará, aunque el estudio sigue siendo usable para ver el juego en vivo.

---

## Estructura principal

| Carpeta / Archivo | Descripción |
|---|---|
| `web/` | Código del juego y módulos web (Three.js, sin build) |
| `web/src/` | Motor del isla: `main.js`, `world.js`, `prefabs.js`, `config.js`, `needs.js`, `save.js`, `icons.js` |
| `web/src/hud.js` | Módulo de HUD e interfaz (separado de main.js) |
| `web/src/input.js` | Módulo de entrada y cámara (separado de main.js) |
| `web/src/player.js` | Módulo de jugador y navegación (separado de main.js) |
| `web/src/build.js` | Módulo de modo construcción (separado de main.js) |
| `web/city/` | Módulo de ciudad real 1:1 (Puig d'en Fita, OpenStreetMap) |
| `web/creator/` | Creador de personajes estilo Mii |
| `web/dulces/` | Juego casual match-3 "Dulces" |
| `web/dulcenova/` | Lanzador de juegos casuales (Dulces + Tetro Nova) |
| `juego.mjs` | Servidor HTTP del juego (puerto 8137, configurable con GAME_PORT) |
| `estudio.mjs` | Servidor del estudio de IA (puerto 8138, configurable con STUDIO_PORT) |
| `asistente.mjs` | Agente de edición automática con IA local |
| `diagnostico.mjs` | Pruebas automatizadas con Playwright (Edge) |
| `fuentes.mjs` | Descarga de datos geográficos reales (IGN, Catastro, KartaView) |
| `verificar.mjs` | Ejecuta pruebas de diagnóstico y guarda base verificada |
| `Assets/_Project/` | Esqueleto de proyecto Unity (sin código C# aún) |
| `test/` | Tests unitarios (`config.test.mjs`, `needs.test.mjs`, `save.test.mjs`) |
| `GDD.md` | Documento de diseño del juego (MVP) |

---

## Dependencias de red

El módulo de ciudad (`web/city/world.js`) depende de servicios externos para obtener datos reales:

- **Overpass API** (OpenStreetMap): edificios, calles, árboles, aceras
- **IGN MDT05**: modelo digital de terreno (relieve)
- **Dirección General del Catastro**: datos de edificios y alturas
- **KartaView**: fotos callejeras del barrio

Si estos servicios no están disponibles, el módulo usa un **mapa de ejemplo offline** (fallback). El diagnóstico (`verificar.mjs`) intenta obtener datos reales y puede fallar sin conexión a internet.

---

## Pruebas automatizadas

```powershell
node verificar.mjs
```

Ejecuta `diagnostico.verify()` sobre el código actual de `web/` usando Playwright con Edge. Verifica que la isla y la ciudad cargan sin errores y que los datos reales de la ciudad se obtienen.

Tests unitarios:

```powershell
node test/config.test.mjs
node test/needs.test.mjs
node test/save.test.mjs
```

---

## Notas de desarrollo

- Los puertos por defecto son `8137` (juego) y `8138` (estudio). Configurables con `GAME_PORT` y `STUDIO_PORT`.
- El asistente de edición automática usa Ollama local. Si no está disponible, puedes editar los archivos de `web/` manualmente y recargar con F5.
- El asistente ignora automáticamente archivos que empiezan con `_` (como `_eval_*.js`) y la carpeta `vendor/`.
- El guardado del juego usa `localStorage` (clave `vega-serena-save-v1`), una sola partida por navegador.
- Para reiniciar la partida, usa el botón "Reiniciar partida" en el panel de Ayuda dentro del juego.

---

**Fin del README.**
