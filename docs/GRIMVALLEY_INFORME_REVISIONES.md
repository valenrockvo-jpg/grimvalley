# Grimvalley — Informe de entrega 2.0.0-beta1 · La Cadena Perpetua

## Qué se hizo
- **Grimvalley ya es un único sandbox.** Se borraron los modos, los capítulos y las misiones obligatorias. Se reutilizó lo que servía: regiones, mazmorras, jefes, recuerdos, Archivo, consola del Corazón y combate final.
- **Restauración y control de versiones:** antes de empezar se creó el punto `9463126`. Hay un commit por etapa (S1–S4) en `grimvalley-proyecto`.
- **Partidas protegidas:**
  - las del antiguo Modo Historia se copian a mundos nuevos y las originales quedan intactas;
  - las pruebas usan perfiles de navegador nuevos y nunca tocan partidas reales.
- **Fases 1–12:**
  1. análisis;
  2. respaldo;
  3. quitar modos y menú nuevo;
  4. maestros;
  5. encargos;
  6. asentamiento;
  7. regiones y guardianes;
  8. Errante y narrativa ambiental;
  9. Cámara, Trono y jefe;
  10. desenlaces;
  11. cooperativo;
  12. dos revisiones y entrega.

  El detalle está en el CHANGELOG.

## Revisión 1 (técnica, varias semillas)
- **Encargos:** 300 semillas × 11 maestros × 3 maestrías sin objetivos imposibles ni dependencias cíclicas. Cada objetivo apunta a algo que existe en ese mundo: minerales que sí aparecen en esa región, edificios y objetos que existen, y cantidades dentro de lo que la región da.
- **Errores encontrados y corregidos durante la revisión:**
  - **El maestro de construcción no tenía personalidad.** Su clave interna era `constructor`, que choca con una propiedad que traen todos los objetos de JavaScript. Ahora la clave es `obras`.
  - **Los minerales salían sin nombre** en los encargos y los costos. Se buscaban en la tabla de objetos, pero sus nombres están en otra tabla aparte.
  - **La etiqueta «E · Hablar»** quedaba tapada por los edificios. Ahora es un aviso en pantalla.
  - **El invitado podía aceptar encargos** porque su bloqueo se ejecutaba después del botón. Ahora se ejecuta antes.
  - **Un maestro podía quedar en un sitio inalcanzable.** Ahora se colocan solo en casillas a las que se llega caminando desde la plaza.
- **La batería anterior** sigue pasando completa.

## Revisión 2 (jugador nuevo)
- **Un bot jugó con controles normales en mundos al azar:**
  - menú, crear mundo y tomar a P1;
  - caminar con WASD hasta el Errante y un maestro, hablar con E y aceptar con un clic;
  - abrir el libro con Esc;
  - leer una pista, activar el mecanismo y entrar a la mazmorra;
  - revisar los descubrimientos, guardar y continuar.
- **Atajos declarados:** entrar a la región (el viaje por el portal ya lo cubren las pruebas tOW*) y terminar el combate del guardián.
- **El arco completo,** de la Cámara al Trono y los tres desenlaces y otro mundo, se recorrió con `t3.js`.

## Listo para itch.io
- ✅ **Navegador:** `GRIMVALLEY.html` es un solo archivo. Sube un .zip con ese archivo renombrado a `index.html` y marca «This file will be played in the browser». Tamaño recomendado: 1280×720 con pantalla completa.
- ✅ **Descargas:** `Grimvalley.exe` (Windows), `Grimvalley.apk` (Android) y `Grimvalley-Linux.tar.gz` (Linux, se actualiza solo).
- ⚠ **Antes de publicarlo como beta:**
  - probar el online entre dos redes;
  - probar en un celular y un PC reales;
  - una sesión con jugadores para el ritmo de los encargos y el jefe final.
- ⚠ **Textos nuevos** solo en español.

## Limitaciones honestas
Las limitaciones están en `GRIMVALLEY_PENDIENTES.md`. Lo principal:
- el jefe final no lo jugó una persona;
- el cooperativo no se probó entre dos casas;
- en el cooperativo, las salas de mazmorra que avance solo un invitado no se guardan en el mundo del anfitrión;
- algunos textos heredados del Trono hablan de «corona» y «ciclos».

No declaro el juego libre de errores. Lo que está arriba es lo que se verificó.

---

# Grimvalley 1.0.0-rc · Informe de las Revisiones 1 y 2

## Cómo se jugó
- **Quién jugó:** un jugador automático (Playwright + Chromium) que solo usa los controles normales:
  - **W A S D** para moverse, **Mayús** para correr, **J** para atacar, **E** para interactuar;
  - **Esc**, **1-3** y **Enter** en los diálogos;
  - clics del ratón en el menú, el libro, el banco de obra, el Archivo y la consola.
- **Lo único que lee del juego** es el estado, para decidir adónde caminar: posición, enemigos y objetos.
- **Lo que no usó:**
  - teletransporte;
  - recursos infinitos;
  - misiones marcadas a mano;
  - `__gvdbg` para cambiar el juego (solo para leer).
- **Guiones de las pruebas:** están en `GRIMVALLEY_DESARROLLO/pruebas/historia/`. Son `run_story.js`, `run_crown.js`, `run_libre.js` y `campaign.js`.

## Revisión 1

### Qué se jugó de verdad
1. **Historia, partida nueva desde el menú y hasta los créditos.**
   - Recorrido: Modo Historia → Nueva partida.
   - Orden: Bosque → **Cumbres → Desierto** → Marchitas → Ocaso → Trono.
   - **Final alcanzado desde partida nueva: «Desactivar los reinicios» (final libre).**
   - Pruebas hechas dentro de esa misma partida:
     - **Morir a propósito contra el Guardián de las Raíces.** Despierta en el nicho seco y el jefe vuelve a su fase. Lo ganó en el 2.º intento.
     - **Salir a mitad de la Fortaleza del Invierno, en la sala 2.** Al volver a entrar sigue en la sala 2.
     - **Cerrar y volver a abrir el juego en el nivel 3.** Nivel, sellos y misiones (P06 y P08) intactos.
     - **Después de los créditos, «Continuar en mi reino».** Sigue en el pueblo.
   - Hubo un **cuelgue del jugador automático** en Ocaso: 16 minutos sin respuesta. Se retomó **la misma partida** con «Continuar» y se le agregó un vigilante (watchdog) al jugador automático. No volvió a pasar en ninguna corrida.
2. **Partida protegida «Antes de la corona».**
   - Cargada desde el menú, llevó al **final del Rey («Aceptar la corona»)** sin repetir el jefe.
   - Cargada otra vez, llegó al trono **con el Recuerdo R5 pendiente**:
     - la consola no ofrece la tercera opción y «Examinar el circuito» dice qué falta;
     - salió al pueblo, fue a Ocaso y resolvió R5;
     - hizo el Archivo: A01 el cuarto, A02 las láminas y A03 el Ritual;
     - volvió al trono **sin repetir el jefe** y eligió **«Liberar el Corazón» (final verdadero)**.
   - Después siguió jugando en el pueblo, y el final quedó guardado.
3. **Modo Libre:**
   - partida nueva;
   - construir una vivienda desde el libro;
   - viajar al Valle Verde y pelear;
   - guardar, recargar y continuar.
   - Las partidas de Libre e Historia quedan separadas.
4. **Cooperativo con dos clientes independientes:** dos perfiles de navegador distintos, conectados a un servidor PeerJS local.
   - A crea la sala y B entra con el código.
   - B ve la ciudad de A, y lo que A construye le aparece a B.
   - Se ven entre sí.
   - Entran juntos a un mundo abierto con «Invitar» → «Listo» y pelean.
   - B cierra el juego: A lo detecta. B vuelve a entrar con el mismo código.
   - La partida propia de B no se pisa.

### Qué falló y qué se corrigió

| # | Fallo encontrado | Corrección |
|---|---|---|
| 1 | Las salas de **eco** (Desierto D4, Marchitas M2, Ocaso V2) **nunca se daban por resueltas**: la campaña se trababa. | La sala se resuelve al cruzar la última barrera. Si la barrera aparece encima de P1, lo empuja a la casilla libre. |
| 2 | La historia guardaba su progreso en `S.st`, que el juego base ya usaba para estadísticas. Salía un error de página (`reading 'push'`) y en Libre parecía haber historia. | El progreso de la historia pasa a `S.zs`, con migración de las partidas ya empezadas. |
| 3 | Al ganar un set, la recompensa **equipaba el arma nueva pero perdía la vieja y contaba la nueva dos veces**. La barra seguía apuntando al arma perdida, así que **J no atacaba** («No tienes espada de cobre»). En Ocaso el jugador automático murió unas 90 veces sin poder dañar al jefe. | Se equipa con la rutina normal: la vieja vuelve a la mochila y la casilla de la barra pasa al arma nueva. Si la casilla apunta a un arma que no tienes, J ataca con la equipada. |
| 4 | Al reaparecer, la vida volvía a 140 en vez del máximo real (316), y los sellos no contaban. | Reaparece con la vida máxima real. |
| 5 | **Trono:** el estado de la losa de T3 pasaba a la sala siguiente, así que **T4 y T5 se resolvían solas**. Se saltaban los atriles y la jamba (escena C13) y **P18 nunca se cumplía**: tras los créditos el objetivo volvía a «Bajo el castillo». | Cada sala empieza con su propio estado de acertijo. Las partidas afectadas se reparan solas al cargar. |
| 6 | **Cooperativo:** en salas PeerJS el invitado **no recibía los enemigos** del mundo compartido, porque faltaba la marca del mundo en que está cada uno. | La marca se pone antes de cualquier envío. Ahora ambos ven los mismos enemigos cerca del invitado. |
| 7 | **Cooperativo:** si el anfitrión caía en el mundo abierto, **el invitado era expulsado** al pueblo. | Quien cae reaparece en la entrada del mismo mundo, con 60% de vida y pierde el 5% del oro. Nadie es expulsado. |
| 8 | El cooperativo podía abrirse desde Historia. | Solo está en el Modo Libre (aviso en Historia). |
| 9 | Quien ya tenía partidas viejas no veía «Continuar» hasta elegir un modo. | Si hay partidas viejas, el Modo Libre viene elegido (se puede cambiar). |
| 10 | Un **Trol del musgo de 213 de vida** aparecía junto a un P1 de nivel 1 en el primer mundo. | Variante bajada: vida ×1,7 → ×1,1 y daño ×1,3 → ×1,0. |

### Repetición
- Las corridas afectadas se repitieron con la versión corregida:
  - Trono desde la partida justo antes de Ocaso: T4 y T5 se juegan, sale C13, P18 se cumple y tras los créditos el objetivo es «Grimvalley sigue en pie»;
  - el jefe de Ocaso: 1-2 intentos;
  - el cooperativo: 0 fallos;
  - las salas de eco.
- Todo pasó.
- **Batería de regresión** (pruebas de versiones anteriores): **52 de 52** y 0 errores atrapados.
  - Las 2 que fallaron al principio (tW1s, tVt) fallaban por el punto 9 y por carga de la máquina. Pasaron al repetirlas.

## Revisión 2

### Qué se jugó de verdad (todo desde cero, con perfiles nuevos)
1. **Historia, partida nueva hasta los créditos.**
   - Orden: **Desierto antes que Cumbres**.
   - **Final alcanzado desde partida nueva: «Aceptar la corona» (final del Rey).**
   - Se repitieron, con 0 errores de página o consola:
     - morir y reintentar;
     - salir a mitad de mazmorra (Cumbres, sala 2);
     - cerrar y recargar;
     - seguir después de los créditos.
   - Las seis mazmorras se recorrieron sala por sala; las del Trono, en orden T1 → T5 → jefe.
2. **«Antes de la corona» de esta partida:**
   - final **libre**;
   - después, con R5 pendiente, salir, hacer R5 y el Archivo A01-A03, volver sin repetir el jefe y ver el **final verdadero**.
   - Resultado: 17 de 17.
3. **Modo Libre y cooperativo,** de nuevo con dos clientes y la versión final: **19 de 19**.

**Finales comprobados:**
- **Desde partida nueva:** libre (Revisión 1) y Rey (Revisión 2).
- **Desde la partida protegida:** Rey, libre y verdadero (los tres).

### Datos de equilibrio (equipo que se consigue jugando, sin trucos)

| Encuentro | Rev. 1: intentos / tiempo del jugador automático | Rev. 2: intentos / tiempo | Vida mínima de P1 en Rev. 2 |
|---|---|---|---|
| Guardián de las Raíces (inicio) | 2* / 4,5 min | 1 / 2,0 min | 32 |
| Custodio de las Arenas (medio) | 2 / 3,1 min | 2 / 4,2 min | murió una vez |
| Centinela de Hielo (medio) | 1 / 1,4 min | 1 / 1,0 min | 43 |
| Vigía del Silencio (tardío) | 1 / 1,4 min | 2 / 1,9 min | 13 |
| Guardián del Primer Ciclo (tardío) | imposible por el fallo 3 → 2 tras arreglarlo | 2 / 3,8 min | 32 |
| Jefe final, 3 fases | 1 / 34-38 s (demasiado fácil) | 2 / ~1 min | 9 |

\* Uno de los intentos fue la muerte a propósito.

**Costo de las obras y certificaciones obligatorias, y cuándo llegaron** (segundos de partida del jugador automático en Rev. 2):

| Obra | Costo | Momento |
|---|---|---|
| Herramienta | 2 piedras | 18 s |
| Niveles 1 y 2 | gratis | 38 s y 51 s |
| Banco de taller | 30 de madera, 20 de piedra | 232 s |
| Nivel 3 | 300 de oro | 233 s |
| Mesa de lectura | 40 de madera, 30 de piedra, 120 de oro | 654 s |
| Nivel 4 | 700 de oro | 655 s |
| Estribo | 40 de piedra, 15 de hierro, 250 de oro | 895 s |
| Nivel 5 | 1.200 de oro | 898 s |

De partida nueva a créditos, el jugador automático tardó 21 minutos. Una persona que lee los diálogos y explora tardará bastante más.

### Ajustes hechos con esos datos, y cómo quedaron al repetir

| Problema medido | Ajuste | Resultado al repetir |
|---|---|---|
| **Acaparamiento de oro:** en Rev. 1 el oro subió de 350 a 4.660 antes del castillo y las obras obligatorias solo gastaban 370. | **Derecho de certificación** del Ayuntamiento: nivel 3 → 300, nivel 4 → 700, nivel 5 → 1.200 de oro. Aparece como requisito en el banco de obra. | En Rev. 2 el gasto obligatorio fue 2.570 de oro. El oro bajó de 3.724 a 2.274 al certificar el nivel 5, y nunca faltó. |
| **El final era trivial:** 34-38 s y 1 intento, con el equipo de diamante de Ocaso. | Vida de las fases: 420/620/480 → **700/1000/800**. | 2 intentos y unos 60 s. Ahora es el combate más exigente del cierre, sin bloquear. |
| **Pico de dificultad en Ocaso.** | Era el fallo 3, no un número. | 2 intentos y 3,8 min, en línea con los otros jefes tardíos. |
| **Inicio del Modo Libre duro:** con daga y nivel 1, P1 perdía unos 75 de 100 de vida en un minuto en el Valle Verde. | En el Valle Verde del Modo Libre, con P1 de nivel 1-4, se recibe **20% menos de daño**. Además, el ajuste del Trol del punto 10. | En la última corrida perdió 25 de 100 en el mismo minuto de caza. Varía según qué enemigos aparecen. |
| **Esperas tediosas.** | No se encontraron. La espera más larga es la losa de T3, unos 20-40 s de combate sobre la losa. | Sin cambios. |
| **Estrategias que trivializan.** | No hay ventanas de jefe infinitas ni palancas que se puedan repetir para siempre: cada palanca tiene su tiempo y las cuñas tienen enfriamiento. El final trivial se ajustó arriba. | — |

**Otras comprobaciones de la Revisión 2:**
- **Errores de página o consola:** 0 en todas las corridas finales: dos historias, dos pruebas de corona y tres de Libre/cooperativo.
- **Controles que dejan de responder:** solo el caso de J (fallo 3). Corregido.
- **Pérdida de inventario:** solo con las recompensas (fallo 3). Corregido. Al recargar en Libre, el inventario queda igual (solo varía el oro, por el consumo normal).
- **Desincronización en cooperativo:** solo la de los enemigos (fallo 6). Corregida. En las corridas finales ambos clientes ven la misma cantidad de enemigos cerca del invitado.

## Lo que NO se pudo probar en este entorno
- **Cooperativo por internet real**, entre dos computadoras en redes distintas (NAT/TURN). Aquí los dos clientes eran perfiles de navegador independientes en la misma máquina, unidos por un servidor PeerJS local. El servidor público de PeerJS y los servidores TURN no son accesibles desde este entorno.
- **Mando físico.** Solo se jugó con teclado y ratón. El mando y la pantalla táctil solo se probaron emulados, en la batería de regresión.
- **APK en un Android real y EXE en un Windows real.** Se compilaron (el APK está firmado), pero no se pudieron ejecutar aquí.
- **Navegadores:** solo Chromium sin pantalla (headless). No se probó en Opera GX, Firefox ni Safari en esta ronda.
- **Sonido y música:** no hay salida de audio en este entorno.
- **Ritmo humano:** los tiempos son del jugador automático. No se midió cuánto tarda una persona leyendo diálogos ni cuánto le cuestan los jefes.
- **Lectura humana de todos los diálogos:** el jugador automático los recorre todos, pero no juzga si el texto se lee bien en pantalla.

---

## 1.0.0-rc2 · Prueba de las cinemáticas y las cajas de diálogo nuevas
- **Historia, partida nueva hasta los créditos (final libre).** El jugador automático vio cada cinemática en su momento, avanzándolas con E:
  - el prólogo al empezar;
  - los cinco sellos;
  - la llamada;
  - el Trono del Olvido;
  - el rostro del rey;
  - el cierre del final libre.

  Hubo 0 errores de página y, tras los créditos, el objetivo era «Grimvalley sigue en pie».
- **Desde «Antes de la corona» (17/17):** se vieron los cierres del **Rey** y del **Corazón**, sin repetir el jefe.
- **Modo Libre y cooperativo:** 19/19.
- **Batería de regresión:** 48 pruebas y 5 auditorías, sin fallos y con 0 errores atrapados.
- **Capturas a 1280×720 y en celular apaisado (844×390):** en `GRIMVALLEY_DESARROLLO/capturas/`.
- **Arreglos en esta tanda:**
  - **El retrato no se usaba a sí mismo para reaparecer:** al reaparecer en una mazmorra de la historia, ahora se vuelve con la vida máxima real que muestra la barra (antes podía volver con menos).
  - **El bono de los sellos** (+15 de vida por sello) ahora sube la vida máxima de verdad.
  - **La barra de arriba de las mazmorras de la historia** muestra su nombre y la sala. Antes salía el nombre de una cueva cualquiera.
  - **Orden:** el sello Pulso se ve antes que la llamada.
  - **Interferencias:** los consejos y la barra de objetivo ya no tapan los diálogos, las cinemáticas ni la presentación de los jefes.
- **Del jugador automático, no del juego:**
  - en las salas de eco se trababa peleando contra enemigos del otro lado de la barrera, así que se corrigió el jugador automático;
  - la partida se retomó con «Continuar» desde Ocaso.
