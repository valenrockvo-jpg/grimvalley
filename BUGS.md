# BUGS: errores conocidos y corregidos

**Gravedad:**
- **P0:** impide jugar, hace perder datos o rompe la experiencia.
- **P1:** molesta mucho.
- **P2:** detalle menor.

Cada error dice cómo se encontró. Los que dicen «medido» tienen una prueba que los reproduce.

## Abiertos
| ID | Gravedad | Error | Cómo se encontró |
|---|---|---|---|
| B-07 | P1 | A 390 px (celular), en `dex` se corta «Monstruos 0/73» y en `vils` se corta el botón «Ficha» | `tVentanas.js` |
| B-08 | P2 | La ventana `vote` no abre desde la prueba. Probablemente es normal: solo existe cuando hay una votación activa | `tVentanas.js`; falta confirmarlo |
| B-09 | P1 | El P1 se ve igual con las 28 clases: `PROF.univ` está forzado a 1 | Catálogo de diseños. Es una decisión del usuario |
| B-10 | P1 | El aviso «Nueva criatura en el Grimorio» tapa el botón de abajo de la Mesa de trabajo mientras dura | Captura a 1280 |
| B-11 | P2 | 96 `setInterval` y 33 bucles de `requestAnimationFrame` actualizan el DOM aunque no cambie nada | Auditoría de código |
| B-12 | P0? | **No probado en Windows real:** que la app abra, que guarde y que se actualice | No se puede probar aquí |
| B-16 | P2 | Molino: quedan 2 o 3 píxeles dorados sueltos junto a la torre, de donde se separaron las aspas | Tira del visor |
| B-17 | P2 | Mercado: se detectan 2 de sus 3 banderas; la de la derecha no ondea | `construir_arte.py` |
| B-18 | P1 | En el pueblo conviven 20 edificios con arte nuevo y 177 con el dibujo viejo: los dos estilos se ven distintos | Capturas. Se arregla cuando llegue el resto del arte |
| B-13 | P0? | Con `file://` (HTML abierto como archivo) se pierde a veces la partida recién guardada: falló 2 o 3 veces de cada 12 en el Chromium de pruebas. Con http, 0 de 32 | `tGuardado.js`. La app de Windows usa http |

## Corregidos
| ID | Gravedad | Error | Arreglo | Verificación |
|---|---|---|---|---|
| B-01 | P0 | El límite de 60 FPS saltaba cuadros de forma desigual en monitores de 75, 120 o 144 Hz: el juego bajaba a unos 37 o 48 FPS con tirones | Ritmo con acumulador; «Monitor» por defecto | Build 2 |
| B-02 | P1 | La resolución interna llegaba a 4.7 millones de píxeles con escala de Windows de 150 % | Tope automático de 2.2 millones | Build 2 |
| B-03 | P0 | La barra de arriba necesitaba 1426 px: a 1280 o 1366 px el control de velocidad quedaba fuera de la pantalla | CSS compacto por debajo de 1500 y 1400 px | Medido: el ancho que necesita es igual al de la pantalla a 1280, 1366 y 1440 |
| B-04 | P1 | El botón «Recolectar todo», resaltado por el tutorial, quedaba encima de las ventanas abiertas | El resaltado se apaga mientras hay una ventana abierta | Captura de la Mesa de trabajo |
| B-05 | P1 | La Mesa de trabajo mostraba «m_mith» en vez del nombre del material | `costTxt` usa `MINS` | Captura: «⚪ Mithril» |
| B-06 | P1 | Al empezar se amontonaban 4 o más avisos a la derecha y tapaban el mapa | Se ven como máximo 2 tarjetas y 3 avisos | Captura |
| B-19 | P0 | El gancho nuevo de los árboles cortaba la cadena de dibujo: desaparecían los animales del corral, las parcelas, los NPC y la tienda del Errante. Lo introdujo el build 4 en desarrollo y se arregló antes de publicar | GVANIM se llama desde adentro de `drawTrees` original | `tOrden.js`: volvió a 6 elementos ordenados por cuadro (estando roto daba 0) |
| B-14 | P1 | Tiendas, monumentos, el Errante y otros personajes de la historia se dibujaban debajo o encima de los demás sin respetar la profundidad | `DRAWQ` + `s10Defer` | `tOrden.js`: 6 elementos ordenados por cuadro, 0 errores |
| B-15 | P0 | (Error mío, no llegó al juego publicado) `empaquetar_arte.py --quitar` borraba 154 líneas del juego, porque su marcador también aparecía en un comentario del código | Marcador único `<!--gvassets-->` y una revisión que se niega a cambiar algo fuera del bloque de arte | Empaquetar dos veces y quitar dejó el juego idéntico byte por byte |

## B-20 · El .exe no tiene firma digital (P0 antes de vender)
Opera y Windows SmartScreen avisan de «virus» o «editor desconocido». Probablemente es un falso positivo (Go + sin firma + se actualiza solo), pero no está comprobado. El ícono y los datos del programa (build 5) ayudan un poco y no lo arreglan. Solución real: certificado de firma de código (pago) o distribuir por itch.io o Steam. Pendiente: resultado de VirusTotal.
