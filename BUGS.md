# BUGS: errores conocidos y corregidos

**Gravedad:**
- **P0:** impide jugar, hace perder datos o rompe la experiencia.
- **P1:** molesta mucho.
- **P2:** detalle menor.

Cada error dice cómo se encontró. Los que dicen «medido» tienen una prueba que los reproduce.

## Abiertos
| ID | Gravedad | Error | Cómo se encontró |
|---|---|---|---|
| B-09 | P2 | Con `PROF.univ=1` el P1 usa siempre `pj/0_0`. Cada una de las 28 clases ya tiene su personaje (`gvnuevo.js`, `CL`), pero solo se ve si se desactiva el aspecto universal. Decisión del usuario | Catálogo |
| B-11 | P2 | 96 `setInterval` y 33 bucles de `requestAnimationFrame` actualizan el DOM aunque no cambie nada | Auditoría de código |
| B-12 | P0? | **No probado en Windows real:** que la app abra, que guarde y que se actualice | No se puede probar aquí |
| B-18 | P2 | (Build 6: ya no quedan edificios con dibujo viejo.) 153 edificios usan **variantes** del arte nuevo (recolor, techo o cartel con ícono): se parecen entre sí y no son dibujos únicos | Catálogo `docs/catalogo/edificios.png` |
| B-22 | P2 | Siguen viejos: efectos, telarañas de los interiores, vetas de los mundos abiertos, peces (siluetas en el agua), cadáveres, decoración por nivel, niños dentro de las casas, biomas de mundos abiertos e interiores. Los íconos de recursos del HUD siguen siendo emojis. (Build 10: ya tienen arte nuevo los charcos de veneno, la decoración de cueva, la caravana y los rebaños) | Revisión de código |
| B-23 | P2 | 67 criaturas son variantes (recolor o escala de otra criatura), no diseños únicos | `tools/construir_arte.py` (`VARIANTES`) |
| B-24 | P2 | El HTML pasó de 3.3 a 6.4 MB por el arte; los listeners al inicio subieron de 348 a 828 (los `onload` de las imágenes) | `tAudit.js` |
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
| B-21 | P1 | El piso y las paredes de las mazmorras y cuevas tenían el dibujo viejo | Build 7: losas, muros, antorchas, vetas, cofres, escalera, agua y lava con arte de las hojas, teñidos por tema | Capturas `docs/capturas/mazmorra_arte_nuevo.png`, `cueva_piedra.png`, `cueva_abismo.png` |
| B-07 | P1 | A 390 px se cortaban «Monstruos 0/73» en el Grimorio y el nombre de los aldeanos al lado de la tarea | CSS para pantallas angostas: contador debajo, tarea debajo del nombre | `tVentanas.js`: 1 de 54 (solo `vote`, B-08); capturas a 390 |
| B-10 | P1 | El aviso «Nueva criatura en el Grimorio» tapaba el botón de abajo de la Mesa de trabajo | Con una ventana abierta, el aviso va debajo de ella si entra, o en su barra de título | Captura a 1280 |
| B-27 | P0 | Una partida dañada se perdía si se empezaba otra encima; una partida «medio dañada» dejaba el juego trabado sin aviso; opciones dañadas impedían guardar opciones nuevas | Copia de los datos dañados antes de sobrescribir; vuelta al título con aviso sin tocar la ranura; reparación más fuerte; opciones dañadas se apartan | `pruebas/tDanada.js`: 10 de 10 OK |
| B-28 | P1 | Los enemigos de las cuevas caminaban en línea recta y se trababan en paredes y esquinas | Si no ven al jugador (con el ancho del cuerpo), siguen un mapa de distancias | `pruebas/tAtascados.js`: de ~7 % de muestras atascadas a ~1–4 % |
| B-29 | P1 | El tutorial resaltaba botones que ya no existen (menús viejos, velocidad ×2) y se trababa en el paso 2; con el Libro abierto la caja del tutorial quedaba escondida | El tutorial conoce el Libro, resalta la ✕ si algo tapa el paso y la caja se pone encima del Libro | `pruebas/tTutorial.js`: 0 problemas en PC y en celular emulado (build 11) |
| B-08 | P2 | La ventana `vote` «no abría» en `tVentanas.js` | No era un bug del juego: la prueba la abría sin edificio. Ahora le pasa uno | `tVentanas.js` 54 de 54; votación probada a 390 y 1280: abre, votan y aprueba con la mitad, sin errores |
| B-16 | P2 | Molino: quedaban puntitos dorados sueltos junto a la torre, de donde se separaron las aspas | `separar_aspas` tapa los dorados sueltos (fuera del emblema) con el color vecino | Sprite revisado a 6×: 17 puntos tapados, emblema intacto (build 12) |
| B-17 | P2 | Mercado: la bandera roja de la derecha no ondeaba | La franja donde se buscan banderas cortaba la bandera; se agrandó | `arte.json`: el mercado tiene 3 piezas `bandera`; armado revisado (build 12) |
| B-30 | P1 | Un enemigo podía quedar dentro de un muro (`tCombate.js` vio «rat EN MURO» en la Mazmorra 1): nadie lo alcanza y la fase no termina | Cada 0,5 s, un enemigo que no atraviesa paredes y está en un muro pasa a la casilla libre más cercana. La causa exacta (aparición o empujón) no se encontró | Prueba: zombie metido a mano en un muro, vuelve al piso en menos de 1 s (build 13) |
| B-31 | P1 | Al morir en una mazmorra no se veía ningún aviso en pantalla (solo en la campanita); a 390 px el consejo tapaba «Primeros pasos» | Tarjeta «💀 Caíste» con consejo; «Primeros pasos» se esconde mientras hay un consejo abierto en pantallas angostas | Capturas a 1280 y 390 (build 14) |
| B-32 | P2 | Dentro de un edificio, «Primeros pasos» y los avisos flotantes tapaban el nombre del interior y la barra con «Salir» | «Primeros pasos» se esconde adentro; en PC los avisos van arriba (en el celular la barra ya está arriba) | Capturas a 1280 y 390 (build 15) |
| B-33 | P1 | El tutorial decía «o pulsa B» (la B no hace nada desde que se quitó el atajo) y «Espacio» para atacar (con P1, Espacio esquiva): un jugador que seguía el texto quedaba trabado | Las teclas del tutorial salen de «Controles» (`nkKey`) | Probado: Esc abre el Libro, J ataca, Enter coloca, V/F/G funcionan (build 16) |
| B-34 | P2 | Los consejos salían en plena pelea («Agricultura» dentro de la mazmorra, en el centro de la pantalla); en el celular, dentro de un edificio, el consejo tapaba la barra del interior | Sin consejos nuevos con enemigos a menos de 160 px; «Agricultura» solo fuera de mazmorras; en pantallas angostas el consejo espera fuera del interior | `tSolapes.js` 0 choques; sonda en la Mazmorra 1 (build 16) |
| B-35 | P3 | La ayuda decía «Q/R poderes», pero Q y R no hacen nada desde que las habilidades pasaron a K y L | La ayuda muestra las teclas reales con `nkKey`; en táctil y mando ya no nombra Q/R | Sonda: `nkName(nkKey('sk1'))/…` = «K/L»; suite completa (build 17) |
| B-25 | P2 | El visor, en «comparar con dibujo viejo», mostraba un bloque gris para los edificios | Ahora dice que los edificios ya no tienen dibujo viejo | Captura del visor (build 18) |
| B-36 | P1 | En el celular, el aviso de la mazmorra o del mundo abierto tapaba los botones E y 🌀, y la tira de fases se montaba sobre «Grimorio» | El aviso se ubica encima del control más alto; la tira se corre a la derecha de la columna de botones si choca | Capturas a 412×839 (Pixel 7): mundo abierto y Mazmorra 1 (build 18) |
| B-37 | P2 | Celular: el consejo tapaba «Huir» y «Arma» y su botón «Entendido» se salía de la tarjeta; un aviso tapaba las flechas del Libro. En PC y celular la página derecha del Libro tenía el título vacío | Consejo a la derecha de la columna y botones que se acomodan; avisos arriba con el Libro abierto; página derecha con título y pista | Capturas Pixel 7 y 1280 (build 19) |
| B-38 | P2 | En inglés, unos 107 textos seguían en español o salían mezclados palabra por palabra (Ajustes, Ayuda, Libro, mundos, tutorial, tarjeta de caída) | Traducciones completas en `I18N_EN` y palabras en `WMAP`; la tarjeta de caída se arma en el idioma del juego | `tIngles.js`: de 107 a 1 («Español», correcto) (build 20). No revisa textos que solo salen jugando (diálogos de historia, misiones, combates) |
| B-39 | P2 | La Ayuda listaba atajos del pueblo que ya no existen (B construir, V aldeanos, R caminos, I investigación, H centrar…) | La línea se arma con `nkKey` | Sonda de teclas en el pueblo: M mapa, G velocidad, Tab inventario, C recolectar, 1 pestaña, F1 ayuda responden; B, V, R, X, E, N, T no cambian nada visible (build 21) |
| B-40 | P1 | En el pueblo sin P1, K demolía, L/U pintaban o borraban caminos y H abría Aldeanos (teclas viejas que la capa nueva reenviaba) | `kbmKey` corta sk1/sk2/wswap/wheel fuera de mazmorra si no se maneja a P1 | Sonda de teclas: sin P1 K/L/U/H no cambian nada; con P1 la I esquiva (heroDodge). Observación: una vez, con P1 junto a un aldeano, se abrió la ventana de hablar; no se reprodujo el porqué (build 22) |
| B-26 | P0 | `GVART.init` leía el bloque de arte mientras la página todavía cargaba: con el paquete grande daba «Unterminated string in JSON» y el juego podía quedar sin arte. Apareció en desarrollo del build 6, no llegó a publicarse | `init` espera a que la página termine de cargar | `tMecanicas.js`: 0 errores |
| B-15 | P0 | (Error mío, no llegó al juego publicado) `empaquetar_arte.py --quitar` borraba 154 líneas del juego, porque su marcador también aparecía en un comentario del código | Marcador único `<!--gvassets-->` y una revisión que se niega a cambiar algo fuera del bloque de arte | Empaquetar dos veces y quitar dejó el juego idéntico byte por byte |

## B-20 · El .exe no tiene firma digital (P0 antes de vender)
Opera y Windows SmartScreen avisan de «virus» o «editor desconocido». Probablemente es un falso positivo (Go + sin firma + se actualiza solo), pero no está comprobado. El ícono y los datos del programa (build 5) ayudan un poco y no lo arreglan. Solución real: certificado de firma de código (pago) o distribuir por itch.io o Steam. Pendiente: resultado de VirusTotal.

**Build 8 (18 dic):** para bajar las alarmas, la app 4 ya no se descarga ni se reemplaza sola (el juego sí se sigue actualizando) y el .exe ya no va despojado de símbolos (`-s -w`, que en Go suele dar falsos positivos). También se publica `descargas/Grimvalley.zip`. No se pudo comprobar si alcanza: falta que el usuario lo pruebe y el resultado de VirusTotal.
