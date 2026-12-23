# TESTING: pruebas hechas y resultados reales

**Dónde corren las pruebas:** en el Chromium de Playwright, dentro de un contenedor Linux sin tarjeta de video (todo se dibuja por software). El juego se sirve en `http://127.0.0.1:8765` con `python3 -m http.server 8765`.

**Lo que este entorno no puede probar:**
- Windows real.
- Rendimiento con tarjeta de video.
- Sonido real.
- Teléfonos de verdad.
- Sensación al jugar con mando.

## Revisión del 23 de diciembre (congelación, build 40 `2.0.0-beta6-navidad37`, sin cambios en el juego)
- Suite completa: tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Entrega: el zip trae solo `Grimvalley.exe`; no hay `.p12` en el repo ni en el historial; no hay scripts con claves; `publicado/grimvalley.html` es idéntico al juego y los sha256 del juego y del .exe coinciden con `publicado/version.json`.
- No se corrió (la tarea programada del 13 de diciembre lo pedía, pero sus scripts, el bot de historia, el APK y las carpetas de build eran del contenedor anterior y no existen; además la campaña lineal y el APK quedaron fuera por decisión del usuario): bot de los 3 desenlaces, partida larga tLife, rendimiento aud8/tProf contra la beta5, partidas de la beta4 a la beta7, instalación del APK encima.

## Resultados del 19 de diciembre (build 40, `2.0.0-beta6-navidad37`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Reempaquetar con `--original` deja el HTML idéntico (se comprobó antes de activar el estilo).
- Capturas: casa, capilla, aldeano y mago (original y sobrio, lado a lado); pueblo completo con el estilo sobrio.
- No probado: cómo se ven todos los enemigos y jefes uno por uno; que el usuario esté de acuerdo con el nivel de atenuado.

## Resultados del 19 de diciembre (build 39, `2.0.0-beta6-navidad36`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas: pueblo con el HUD, ficha de la Sala del Tributo, Cómo jugar y pantalla de título con la paleta nueva.
- No probado: vista de celular con la paleta nueva; todas las ventanas una por una (tVentanas sí revisa las 54 sin problemas de forma).

## Resultados del 19 de diciembre (build 38, `2.0.0-beta6-navidad35`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas: 20 armas y herramientas dibujadas con el arte viejo y el nuevo, lado a lado; espada, hacha (dos manos) y báculo en reposo y golpeando en un mundo abierto; cuadros seguidos de sacar la espada, abrir un cofre y empujar una puerta.
- No probado: las animaciones disparadas jugando de verdad (en las capturas se dispararon a mano); la caña de pescar sigue con su dibujo anterior porque no tiene ícono nuevo; las manos siguen siendo bolitas.

## Resultados del 19 de diciembre (build 37, `2.0.0-beta6-navidad34`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas: Gran salón con las telarañas nuevas (con zoom); peces nadando y saltando dibujados aparte; atril sin leer, leído y con el dibujo anterior, dibujados aparte.
- No probado: un atril dentro de una zona jugando la historia; peces del pueblo vistos jugando.

## Resultados del 19 de diciembre (build 36, `2.0.0-beta6-navidad33`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas: calavera vieja contra la nueva con zoom; Desierto de las Cenizas con las calaveras junto al cofre del jefe, el sendero empedrado y los pájaros nuevos; las 5 mariposas en sus tres poses de aleteo dibujadas aparte.
- No probado: senderos y flores de los otros biomas en captura (usan la misma regla), vista de celular de los mundos abiertos.

## Resultados del 19 de diciembre (build 35, `2.0.0-beta6-navidad32`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas: montaña con textura de roca; baldosas de montaña con veta; carpa, fogata y fuente dibujadas en un lienzo de prueba.

## Resultados del 19 de diciembre (build 34, `2.0.0-beta6-navidad31`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Captura con zoom de un mecanismo (contorno y sombreado) y baldosas sueltas de roca con veta (piedra y cobre) dibujadas aparte. No se jugó un acertijo completo.

## Resultados del 19 de diciembre (build 33, `2.0.0-beta6-navidad30`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas de 4 mundos abiertos (Bosque de los Susurros, Tierras Marchitas, Tierras del Ocaso, Bosque Otoñal): piso con textura, cada bioma con su color, caminos visibles. Portal nuevo con zoom. Hogar con un niño dibujado con sprite.
- No probado: desierto y nieve en captura (usan la misma regla que el Ocaso), rendimiento en una PC lenta.

## Resultados del 19 de diciembre (build 32, `2.0.0-beta6-navidad29`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas: retrato del inventario nítido con el arma; avatar de la tarjeta de perfil (título) y de la barra de arriba nítidos; tarjetas de consejo y Primeros pasos con marco dorado y gema. No se miró la ficha de P1 del Libro (usa la misma función).

## Resultados del 19 de diciembre (build 31, `2.0.0-beta6-navidad28`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas de 10 interiores (hogar, salón, tienda, fragua, biblioteca, nave, sala arcana, gran salón, laboratorio, baños): muebles con contorno y sombreado, P1 con sprite nuevo, sin tarjeta de consejo encima.
- Tiempo de dibujo de un interior: 1,8–2,4 ms antes, 2,5–3,6 ms ahora (120 cuadros, navegador sin GPU).
- No probado: los otros 15 tipos de interior uno por uno (usan los mismos muebles), ni en Windows real.

## Resultados del 19 de diciembre (build 30, `2.0.0-beta6-navidad27`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Música grabada offline en el navegador (24 s por escena, sin errores). Nivel: antes pico 0,13 / RMS 0,019; ahora pico 0,12–0,15 / RMS 0,027–0,035 (algo más llena, sin saturar). Revisado con espectrograma: acordes, arpegio, melodía y percusión donde corresponde.
- No probado: escucharla con oídos de verdad (solo se midió), ni en Windows real.

## Resultados del 19 de diciembre (build 29, `2.0.0-beta6-navidad26`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas con zoom en la Mazmorra 1: piernas alternadas sin raya entre cuerpo y piernas; saltos con estirón y aplaste; bastón, hacha y pico de madera en la espalda con la espada en la mano. En el pueblo P1 queda del tamaño de los aldeanos.
- No probado: cómo se ve la mano con el arma con P1 más chico en el pueblo (posición pensada para el tamaño anterior), ni la espalda con todas las combinaciones de armas.

## Resultados del 18 de diciembre (build 28, `2.0.0-beta6-navidad25`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto).
- Sonda: 6 veces la I con P1 junto a un aldeano: siempre esquiva, nunca abre la ventana de hablar.

## Resultados del 18 de diciembre (build 27, `2.0.0-beta6-navidad24`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto).
- Objetos nuevos revisados en un canvas de prueba (sin errores); no se jugó un acertijo completo.

## Resultados del 18 de diciembre (build 26, `2.0.0-beta6-navidad23`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Los objetos nuevos se revisaron dibujándolos en un canvas de prueba (sin errores). No se jugó un acertijo completo de punta a punta.

## Resultados del 18 de diciembre (build 25, `2.0.0-beta6-navidad22`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto).
- Revisión de avisos en inglés: 818 textos de `toast`/`notify`/`cmsg` pasados por `tr()`; 1 pedazo suelto sin traducir (cubierto). Los textos de la historia siguen en español (lista en `docs/INGLES_PENDIENTE.md`).

## Resultados del 18 de diciembre (build 24, `2.0.0-beta6-navidad21`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto).
- Sonda nueva (no está en `pruebas/`): los 11 Primeros pasos en inglés, sin español. Capturas en inglés de pueblo, mundo abierto y Mazmorra 1. No se revisaron en inglés los diálogos de la historia ni las misiones.

## Resultados del 18 de diciembre (build 23, `2.0.0-beta6-navidad20`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto) · tArte 0.
- Capturas: interiores (sala, mercado, puesto, casa) a 1280; Tierras Marchitas y Tierras del Ocaso a 1280; Tierras Marchitas en Pixel 7. Sonda: Espacio e I esquivan las dos en la Mazmorra 1 (Espacio quedó como tecla extra).

## Resultados del 18 de diciembre (build 22, `2.0.0-beta6-navidad19`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto).
- Sonda de teclas: en el pueblo sin P1, K/L/U/H no cambian nada; con P1 la I esquiva. No se corrió tCombate (no se tocó el combate de mazmorra).

## Resultados del 18 de diciembre (build 21, `2.0.0-beta6-navidad18`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 · tAudit 0 · tIngles 1 («Español», correcto).
- Sonda de teclas en el pueblo y en mundos abiertos (la B abre la barra de construir en el Mundo Infinito, como dice la Guía). No se pudo comprobar en la sonda que F (cámara) y N (reparar) hagan algo: no había nada que reparar y la cámara no expone su estado.

## Resultados del 18 de diciembre (build 20, `2.0.0-beta6-navidad17`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 choques · tAudit 0 errores.
- `tIngles.js` (nueva): 1 texto en español en modo inglés («Español», el botón de idioma). Solo recorre portada, nueva partida, pueblo, las 9 pestañas del Libro y las 54 ventanas; no cubre diálogos ni textos que salen jugando.

## Resultados del 18 de diciembre (build 19, `2.0.0-beta6-navidad16`)
- tGuardado 0/10 · tMecanicas OK · tOrden 0 · tDanada 0 · tTutorial 0 (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 choques · tAudit 0 errores.
- Capturas: Libro (1280 y Pixel 7), mochila y mundo abierto con consejo (Pixel 7). El aviso con el Libro abierto se comprobó por estilo calculado (top 6px), no en captura: no salió ningún aviso justo en ese momento.

## Resultados del 18 de diciembre (build 18, `2.0.0-beta6-navidad15`)
- tGuardado 0/10 fallas · tMecanicas OK · tOrden 0 errores · tDanada 0 fallas · tTutorial 0 problemas (1280 y 390) · tVentanas 0 de 54 · tMundos sin errores · tSolapes 0 choques · tAudit 0 errores · tArte 0 errores.
- Capturas en Pixel 7 emulado (mundo abierto Desierto, Mazmorra 1) y a 1280 (Mazmorra 1, visor, charco de veneno forzado).
- No se volvió a correr tCombate ni tAtascados (no se tocó el combate).

## Resultados del 18 de diciembre (build 17, `2.0.0-beta6-navidad14`)
- tGuardado 0/10 fallas · tMecanicas OK · tOrden 0 errores · tDanada 0 fallas · tTutorial 0 problemas (1280 y 390) · tVentanas 0 de 54 · tMundos 7 mundos sin errores ni enemigos en muros · tSolapes 0 choques · tAudit 0 errores.
- No se volvió a correr tCombate ni tAtascados (el cambio solo toca textos).

## Resultados del 18 de diciembre (build 16, `2.0.0-beta6-navidad13`)
- `tSolapes.js` (nuevo): 6 estados (pueblo con y sin tutorial, controlando a P1, interior, mazmorra, mundo abierto) × 3 tamaños (1280, 1366 y 390 táctil). Primero dio 38 choques; casi todos eran falsos (el HUD del pueblo queda tapado en la mazmorra). Se corrigió la prueba y quedó 1 real (consejo sobre la barra del interior en el celular), que se arregló: 0 choques.
- Teclas del tutorial probadas en el juego: Esc abre el Libro, 2 abre Construir → Alimento, Enter coloca, V abre Aldeanos, F toma a P1, J ataca (Espacio esquiva), G cambia la velocidad.
- Consejos: con enemigos cerca, ninguno; «Agricultura» no sale en la Mazmorra 1.
- `tGuardado` 0 de 10 · `tMecanicas` OK · `tOrden` 0 errores · `tDanada` 0 · `tTutorial` 0 (1280 y 390) · `tVentanas` 54/54 · `tMundos` 0 errores · `tAudit` 0 errores.

## Resultados del 18 de diciembre (build 15, `2.0.0-beta6-navidad12`)
- Cerrar y reabrir dentro de la Mazmorra 1 y dentro de un mundo abierto: «Continuar» carga en el pueblo, con el oro y la vida bien y 0 errores.
- Interiores (Sala, Mercado, Tienda, Casa) a 1280 y una Casa a 390 táctil: nada tapa la barra.
- `tGuardado` 0 de 10 · `tMecanicas` OK · `tOrden` 0 errores · `tDanada` 0 · `tTutorial` 0 (1280 y 390) · `tVentanas` 54/54 · `tMundos` 0 errores · `tAudit` 0 errores.

## Resultados del 18 de diciembre (build 14, `2.0.0-beta6-navidad11`)
- `tMundos.js` (nuevo): los 7 mundos abiertos (incluye el Mundo Infinito) cargan, P1 camina, 0 enemigos dentro de muros, 0 errores. Rendimiento en el pueblo a 1280: 60 FPS, peor cuadro 17 ms, ninguna tarea larga (máquina de pruebas, no un PC lento).
- Muerte forzada en la Mazmorra 1 (vida a 0): vuelve al pueblo con 31 de vida y sale la tarjeta «Caíste» (capturas a 1280 y a 390 táctil). No se probó la muerte en el mundo compartido online ni en el modo de supervivencia (`zRespawn`), que tienen su propio camino.
- `tGuardado` 0 de 10 · `tMecanicas` OK · `tOrden` 0 errores · `tDanada` 0 · `tTutorial` 0 problemas (1280 y 390) · `tVentanas` 54/54 · `tAudit` 0 errores.

## Resultados del 18 de diciembre (build 13, `2.0.0-beta6-navidad10`)
- Enemigo metido a mano dentro de un muro: vuelve al piso en menos de 1 s.
- `tAtascados` (3 cuevas, 40 s): **0 de 179** muestras atascadas (antes entre 1 y 4 %).
- `tCombate` (3 corridas): 2 salieron en la fase 1 y 1 en la fase 6. Mirando segundo a segundo, en la fase 1 de la Mazmorra 1 llegan 2 oleadas (la segunda con un fantasma de 57 de vida y un bárbaro de 78). El robot, que no esquiva bien, baja de 100 a 25 en unos 45 s después de usar 3 pociones. **No se tocó el balance**: hace falta una persona jugando para decidir.
- `tGuardado` 0 de 10 · `tMecanicas` OK · `tOrden` 0 errores · `tDanada` 0 · `tTutorial` 0 problemas · `tVentanas` 54/54 · `tAudit` 0 errores.

## Resultados del 18 de diciembre (build 12, `2.0.0-beta6-navidad9`)
- `tGuardado` 0 fallas de 10 · `tMecanicas` OK · `tOrden` 0 errores · `tDanada` 0 fallas · `tArte` 601 cargados · `tTutorial` 0 problemas (1280 y 390) · `tVentanas` **54/54** · `tAudit` 0 errores.
- Cascada de monedas: con 2 edificios produciendo, 2 sonidos separados 62 ms, sin errores. Con muchos edificios no se probó con oído humano.
- `tCombate` (3 corridas con el jefe al 80 %): las 3 murieron, en las fases 1, 2 y 6. El robot se traba con enemigos quietos (hongos) y camina en línea recta, así que **no sirve para medir la dificultad**: falta que una persona juegue la Mazmorra 1.

## Resultados del 18 de diciembre (build 11, `2.0.0-beta6-navidad8`)
- `tTutorial.js` (nuevo): tutorial completo tocando solo lo que brilla. Antes del arreglo, se trababa en el paso 2. Ahora llega al final con 0 problemas a 1280 px y en celular emulado de 390 px. El paso 11 («Lee tu primer libro») se salta con «Siguiente» porque necesita que la biblioteca termine de construirse; ese paso no se probó.
- `tGuardado` 0 fallas de 10 · `tMecanicas` OK · `tOrden` 0 errores · `tDanada` 0 fallas · `tVentanas` 54/54 (la prueba ahora abre `vote` con un edificio; B-08 no era bug del juego) · `tAudit` 0 errores.
- Falta: que una persona haga el tutorial en un celular de verdad (con el dedo y el stick).

## Resultados del 18 de diciembre (build 10, `2.0.0-beta6-navidad7`)

| Prueba | Resultado |
|---|---|
| `tMecanicas.js`, `tOrden.js`, `tDanada.js`, `tArte.js` | OK, 0 errores |
| `tCombate.js` (nueva, jugador robot) | Mazmorra 1 nivel 1 con el equipo inicial. **Antes** del ajuste: 6 de 6 corridas murieron entre la fase 1 y la 6. **Después:** el robot llega al jefe en 2 de 3 corridas y muere contra el Rey Esqueleto (le saca 25–30 %); en otras corridas muere en la fase 1–4. El robot camina en línea recta y no rodea muros (se traba; la prueba salta la fase a los 60 s). Ningún enemigo quedó dentro de una pared. **Conclusión honesta:** falta que una persona lo juegue; el robot pelea peor que alguien que esquiva. |

## Resultados del 18 de diciembre (build 9, `2.0.0-beta6-navidad6`)

| Prueba | Resultado |
|---|---|
| `tGuardado.js <http> 10` | **0 fallas de 10** |
| `tMecanicas.js` | Todo OK; 0 errores |
| `tOrden.js` | 120 cuadros, 6 por cuadro, 0 errores |
| `tVentanas.js` | **53 de 54** (antes 51): solo `vote`, que no abre sin votación (B-08) |
| `tDanada.js` (nueva) | 10 de 10 OK: datos rotos, opciones rotas, ranura dañada copiada antes de sobrescribir, partida que no abre vuelve al título sin tocar la ranura |
| `tAtascados.js` (nueva) | Antes ~7 % de muestras con enemigos atascados (7 de 101); después 1–4 % en 4 corridas (cuevas de piedra, fuego, abismo, cripta, telarañas). Pocas muestras: es una medida aproximada |
| `tAudit.js` | 0 errores |

**No probado:** Windows real; combate largo sin atajos.

## Resultados del 17 de diciembre (build 7, `2.0.0-beta6-navidad5`: mazmorras con arte nuevo)

| Prueba | Resultado |
|---|---|
| `tGuardado.js <http> 10` | **0 fallas de 10** |
| `tMecanicas.js` | Todo OK; 0 errores de juego y de página |
| `tOrden.js` | 120 cuadros, 6 por cuadro, 0 errores |
| `tArte.js` | 597 cargadas, 0 errores |
| `tAnim.js` | 654 claves; ~60 FPS pueblo, ~62 mazmorra (software); 0 errores |
| `tAudit.js` | 0 errores de juego y de página |
| Capturas | `docs/capturas/mazmorra_arte_nuevo.png`, `cueva_piedra.png`, `cueva_abismo.png` |

**No probado:** Windows real; todos los temas de cueva uno por uno (se vieron piedra, abismo y la mazmorra de 20 pisos).

## Resultados del 17 de diciembre (build 6, `2.0.0-beta6-navidad4`: arte viejo reemplazado)

| Prueba | Resultado |
|---|---|
| `tGuardado.js <http> 10` | **0 fallas de 10**, corrido 2 veces |
| `tMecanicas.js` | Todo OK (mundos, mazmorra, jefe, inventario 777 → 777); 0 errores de juego y de página |
| `tOrden.js` | 120 cuadros, 6 elementos ordenados por cuadro, 0 errores |
| `tArte.js` | 574 imágenes cargadas, 0 errores |
| `tAnim.js` | 631 claves, 570 cargadas; ~58 FPS en el pueblo y ~61 en la mazmorra (software, sin GPU); 0 errores |
| `tVentanas.js` | 51 de 54, las mismas 3 de antes (B-07, B-08) |
| `tAudit.js` | 0 errores; 13.1 MB de memoria al inicio, 1348 nodos, 828 listeners (antes 348) |
| Capturas | `docs/capturas/pueblo_arte_nuevo.png` y `mazmorra_arte_nuevo.png` |

**No probado:** Windows real, `tPortada` con este build, 144 FPS con GPU.

## Resultados del 17 de diciembre (build 4, `2.0.0-beta6-navidad2`: arte nuevo y animaciones)

| Prueba | Resultado |
|---|---|
| `tGuardado.js <http> 10` | **0 fallas de 10.** Con `file://` falló 1 de 10, igual que la versión anterior (1 de 10): es B-13 y no lo causó este build. Esperando 1.5 s antes de recargar: 0 de 10 |
| `tMecanicas.js` | 7 de 7 OK; 0 errores de juego y 0 de página |
| `tOrden.js` | 120 cuadros, 6 elementos ordenados por cuadro, 0 errores. Mientras estuvo B-19 daba 0 elementos: así se encontró |
| `tArte.js` | Reemplazos correctos y vuelta al dibujo original correcta; 0 errores |
| `tVentanas.js` | 51 de 54, las mismas 3 de antes (B-07 y B-08) |
| `tAudit.js … 60` | 0 errores. Memoria: 10.3 → 12.6 → 12.4 MB, estable. 348 listeners, estables durante la prueba (antes 256; la diferencia probablemente son los `onload` de las 91 imágenes nuevas; falta confirmarlo) |
| `tAnim.js` (nueva) | 91 imágenes y 101 claves. Pueblo con 10 edificios nuevos: 53 a 55 FPS. Mazmorra: 61 FPS. Muerte detectada y animada. **52 enemigos animados: 2.9 a 3.2 ms por dibujo.** 0 errores |
| `tTiras.js` (nueva) | 16 casos × 8 cuadros revisados a ojo; se corrigieron el polvo del gólem y el exceso de chispas |

Todo esto es en Chromium sin GPU. **Falta medirlo en la PC del usuario** (meta: 144 FPS a 2560×1440).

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
node tAnim.js http://127.0.0.1:8765/grimvalley-pc.html /tmp
node tTiras.js http://127.0.0.1:8765/grimvalley-pc.html /tmp/tiras.png
```

### Build 5 (17 dic 2026)
- `tPortada` con el servidor Linux en 47317: la portada muestra la versión, pasa al juego (`GV_VERSION` cargado) y no da errores.
- `tGuardado` por http: 10 de 10 bien. `tMecanicas`: OK, sin errores.
- `GOOS=windows go vet`: OK. No probado en Windows real: el ícono, la portada dentro de WebView2 y la actualización de la app 2 a la 3.
