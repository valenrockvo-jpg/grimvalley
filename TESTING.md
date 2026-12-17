# TESTING: pruebas hechas y resultados reales

**Dónde corren las pruebas:** en el Chromium de Playwright, dentro de un contenedor Linux sin tarjeta de video (todo se dibuja por software). El juego se sirve en `http://127.0.0.1:8765` con `python3 -m http.server 8765`.

**Lo que este entorno no puede probar:**
- Windows real.
- Rendimiento con tarjeta de video.
- Sonido real.
- Teléfonos de verdad.
- Sensación al jugar con mando.

## Resultados del 17 de diciembre (build 3, `2.0.0-beta6-navidad1`)

| Prueba | Qué revisa | Resultado |
|---|---|---|
| `tGuardado.js … 5` | Partida nueva, guardar, recargar y que «Continuar» la cargue | **0 fallas de 5** (http) |
| `tMecanicas.js` | Fabricar por la interfaz, construir, comprar, generar los 7 mundos, mazmorra completa, jefe, inventario después de recargar | **7 de 7 OK**, 0 errores de juego y 0 de página |
| ↳ fabricar | Botón «Fabricar» de la Mesa de trabajo | Clavos: 12 → 18 |
| ↳ construir | `startPlace('house')` + `confirmPlace()` | Edificios: 12 → 13 |
| ↳ comercio | Botón «Comprar» del comerciante | Se cobró el oro |
| ↳ mundos | `owStart(0..6)` | Los 7 se generan en 300×300, en 26 a 65 ms |
| ↳ mazmorra | Fases 1 a 10 y salida | 1…9, 10 con jefe, salida; queda marcada como superada |
| ↳ jefe | Aparece en la fase 10 y se puede derrotar | Rey Esqueleto, 234 PV → 0 enemigos vivos |
| ↳ guardado-inventario | +777 de madera, guardar, recargar, continuar | 777 → 777 |
| `tVentanas.js` | 54 ventanas × 3 tamaños (1280, 1920 y 390 px): que abran, que no se salgan de la pantalla, sin texto cortado ni errores | **51 de 54 sin problemas.** Las 3 que quedan están en BUGS.md: B-07 y B-08 |
| `tOrden.js` | Orden de dibujo | 120 cuadros, 6 elementos ordenados por cuadro, 0 errores |
| `tArte.js` | Que un PNG reemplace al dibujo original | Enemigo (2 fotogramas animados), animal, casa y árbol reemplazados; sin PNG se usa el original; 0 errores |
| `empaquetar_arte.py` | Empaquetar, volver a empaquetar, cargar en el juego y quitar | El recurso carga en el juego; al quitarlo, el archivo queda **idéntico byte por byte** |
| `tAudit.js … 60` | 60 s de pueblo a velocidad ×16 más una mazmorra con ataques | **0 errores.** Memoria: 9.2 MB → 11.2 → 11.5 MB, sin fuga a la vista. 256 listeners estables |
| `tMetr.js` | Tiempo del hilo principal por segundo | Build 1: 484 ms. Build 2: 384 ms (script 249 → 198 ms) |
| HUD | Ancho de `.hudrow` (lo que necesita / lo que hay) | 1280: 1280/1280 · 1366: 1366/1366 · 1440: 1440/1440. Antes: 1280/1426 |

**Ojo con lo que no cubren:**
- Las pruebas de humo usan atajos: `mzx.kill()` mata a todos los enemigos y `S.gold` se sube para poder construir.
- Comprueban que el sistema funciona, no que sea divertido ni justo.
- El combate real, las colisiones y los enemigos atascados todavía no tienen prueba propia (están en PROGRESS.md como P0).

## Cómo correr todo
```bash
cd ~/grimvalley && python3 -m http.server 8765 &
cd pruebas
node tGuardado.js http://127.0.0.1:8765/grimvalley-pc.html 5
node tMecanicas.js
node tVentanas.js
node tOrden.js
node tArte.js
node tAudit.js http://127.0.0.1:8765/grimvalley-pc.html 60
```
