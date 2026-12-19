# PROGRESS: Operación Navidad (beta pública del 25 de diciembre de 2026)

> **Si eres un agente que retoma el trabajo:** lee primero `docs/TRASPASO.md`, que trae las reglas, la arquitectura y cómo publicar. Después lee este archivo. La sección «Seguir desde aquí» dice exactamente dónde quedó el trabajo.

**Objetivo:** una beta pública estable y jugable para el 25 de diciembre. Se mejora lo que ya existe; no se reconstruye todo. Se mantiene la identidad sandbox y **no se vuelve a la campaña lineal**. El contenido de historia que ya está y funciona se conserva.

**Prioridades:**
- **P0:** imprescindible para publicar.
- **P1:** mejora la experiencia de forma importante.
- **P2:** queda para después de la beta.

## Calendario
| Fechas | Qué toca | Estado |
|---|---|---|
| 17–18 dic | Auditoría y errores críticos | **En curso:** auditoría hecha, primeros arreglos publicados |
| 19–20 dic | Pulido de mecánicas y *game feel* | Pendiente |
| 21–22 dic | Contenido, interfaces e integración del arte | Pendiente |
| 23–24 dic | Solo pruebas, optimización y correcciones. **No se agregan mecánicas nuevas** | Pendiente |
| 25 dic | Se compila la beta | Pendiente |

## Hecho (con evidencia en TESTING.md)
- [x] Respaldos del proyecto en GitHub como **ramas** (el entorno no deja subir etiquetas): `respaldo-antes-reconstruccion`, `respaldo-antes-animaciones` y `respaldo-build7-2026-12-18` (build 7, mazmorras con arte nuevo).
- [x] Auditoría de código, ejecución, memoria, ventanas y mecánicas (resultados en BUGS.md y TESTING.md).
- [x] **Rendimiento (build 2):**
  - el ritmo de cuadros ya no da saltos;
  - FPS «Monitor» por defecto y opción «Ilimitado» en la app de Windows;
  - resolución automática con tope de 2.2 millones de píxeles;
  - las luces y la niebla salen de una caché.
- [x] **Barra de arriba (HUD):** cabe a 1280 y 1366 px. Antes necesitaba 1426 px y el control de velocidad quedaba fuera de la pantalla.
- [x] El resaltado del tutorial ya no tapa las ventanas abiertas.
- [x] Los avisos se limitan a 2 tarjetas a la derecha y 3 abajo.
- [x] El material «m_mith» se muestra como «⚪ Mithril». «Pico/Hacha de mítico» pasó a «Pico/Hacha de mithril».
- [x] Se volvió a aplicar el arreglo del orden de dibujo (`DRAWQ`/`s10Defer`): en cada cuadro, 6 elementos se ordenan ahora por altura junto con los personajes.
- [x] **Arte reemplazable (GVART):** los PNG reemplazan a enemigos, jefes, animales, edificios y árboles sin tocar las mecánicas. Incluye la herramienta `tools/empaquetar_arte.py`, la carpeta `arte/` y `ASSET_MANIFEST.md`, con 312 recursos medidos.
- [x] Pruebas automáticas nuevas: `tMecanicas`, `tVentanas`, `tOrden`, `tArte`, `tAudit`, `tManifest`, `tMaz`.
- [x] **Arte nuevo y animaciones (build 4):** los diseños de referencia del usuario están integrados. Tienen animación por partes conectada al combate real, efectos de edificios, árboles con viento, visor de depuración y la opción «Animaciones». El detalle y lo que falta están en **ANIMATIONS.md**.

## Pendiente

### P0 (imprescindible para el 25)
- [ ] **Probar en un Windows real** con el usuario: que el .exe abra, que guarde y que se actualice solo. Hasta ahora todo se probó en el Chromium de Linux.
- [ ] **Pruebas de juego real**, no solo de humo. Hay que jugar una partida nueva unos 30 minutos con teclado: moverse, recolectar, construir, fabricar, entrar a la mazmorra, pelear sin atajos, salir, guardar y cargar. Anotar cada problema.
- [ ] **Combate sin atajos (parcial, build 10):** `tCombate.js` con un jugador robot; se suavizó la vida de monstruos y jefe en las primeras mazmorras. **Falta que el usuario lo juegue.** Texto original: pelear contra el jefe Rey Esqueleto con el equipo inicial y ver si se puede ganar, si es justo y si los golpes conectan.
- [x] ~~Colisiones y enemigos atascados~~: build 9, `tAtascados.js` (B-28).
- [x] ~~Partidas dañadas~~: build 9, `tDanada.js` (B-27).
- [x] ~~Versión en la pantalla de título~~: build 9.

### P1 (importante)
- [ ] **Game feel:**
  - congelar la pantalla un instante al golpear (*hit-stop*);
  - sacudir la cámara poco (respetando la opción «Temblor»);
  - partículas al recolectar y al minar;
  - un sonido distinto según el material.
  - Antes de tocar nada, medir qué hay hoy.
- [ ] **Tutorial más práctico:** hoy son 12 pasos de texto. Hay que guiar con acciones (ir a X, golpear Y) y revisar que esté al día.
- [x] ~~Conectar `attack` y `die`~~: hecho en GVANIM para el arte nuevo (build 4). Las hojas de fotogramas con `anims.attack` y `anims.die` todavía no se reproducen: hoy no hay ninguna.
- [ ] **Arte que falta para animar bien:** hojas de fotogramas reales. La lista por prioridad está en ANIMATIONS.md.
- [ ] **Usuario:** revisar las asignaciones «elegidas por parecido» de ANIMATIONS.md (por ejemplo, el trol del musgo usa el gólem de musgo).
- [x] ~~Hacer reemplazables el P1, aldeanos, Errante, íconos, suelos~~: hecho en build 6 (`arte/gvnuevo.js`).
- [x] ~~Piso y paredes de mazmorras y cuevas, cofres, vetas~~: build 7 (`GVMZ` en `arte/gvnuevo.js`).
- [ ] Efectos, telarañas, veneno y vetas de mundos abiertos con arte nuevo (B-22).
- [ ] **Usuario:** si quiere diseños únicos en vez de variantes, generar hojas nuevas (esqueletos, ratas, arañas, pisos de mazmorra) y pasar la clave de `VARIANTES` a `CRIATURAS`.
- [ ] **Decisión del usuario:** si se reviven los 28 diseños de clase del P1 (hoy `PROF.univ=1` es forzado).
- [x] ~~Textos cortados a 390 px en `dex` y `vils`~~: build 9 (B-07).
- [ ] Reducir los 96 `setInterval` y 33 bucles de `requestAnimationFrame`. Muchos actualizan el DOM aunque no haga falta.
- [x] ~~`drawAvatar` con `getImageData` 3 veces por cuadro~~: ya no aplica desde el build 6 (el P1 se dibuja con el sprite de `arte/gvnuevo.js`; el dibujo viejo solo corre si falta la imagen).

### P2 (después de la beta)
- [ ] Separar `grimvalley-pc.html` en módulos. Hoy tiene 13 900 líneas y 514 envolturas `var o=f;f=function`.
- [ ] Rediseñar todos los biomas y mazmorras con el arte nuevo.
- [ ] APK de Android con una llave nueva (avisar al usuario que exporte sus partidas primero).
- [ ] Steam.

## Seguir desde aquí
1. ✅ Publicado: build 4 (`2.0.0-beta6-navidad2`): arte nuevo y animaciones. Antes, el build 3 (c745d77).
   - Para cambiar el arte: `python3 tools/construir_arte.py && python3 tools/empaquetar_arte.py`.
   - Para cambiar el motor: editar `arte/gvanim.js` y correr `python3 tools/insertar_anim.py`.
2. Seguir con los P0 en el orden de la lista. Lo siguiente es una prueba automática de enemigos atascados y otra de partidas dañadas.
3. Antes de publicar, correr siempre: `tGuardado` (0 fallas), `tMecanicas` (todo OK), `tVentanas`, `tOrden`, `tArte` y `tAudit`.

### 17 dic · build 5
Portada de la app, ícono y datos del .exe. Pendiente P0: firma del .exe (B-20) y decidir dónde se distribuye (recomendado: itch.io para la beta, Steam para marzo).
Decisión del usuario (17 dic): la beta se distribuye solo como .exe (no itch.io por ahora). Por lo tanto B-20 (firma / falsos positivos) es lo que más afecta a la distribución.

### 17 dic · build 6
Pedido del usuario: borrar todos los diseños viejos y crear los faltantes inspirándose en las hojas nuevas. Hecho con variantes (ver CHANGELOG y ASSET_MANIFEST). El motor de arte nuevo está en `arte/gvnuevo.js` (lo inserta `tools/insertar_anim.py`). Falta: mazmorra `mzx`, cofres, efectos (B-21, B-22).

### 17 dic · build 7
Mazmorras y cuevas con arte nuevo (`window.GVMZ` en `arte/gvnuevo.js`, ganchos en `dunDraw` de las cuevas). Sprites `mz/*` y textura `suelo/muro` en `tools/construir_arte.py` (lista `MZ`).

### 18 dic · respaldo
Respaldo del build 7 en la rama `respaldo-build7-2026-12-18`. Las etiquetas viejas solo existían en el contenedor; ahora también están como ramas en GitHub. Para volver: `git checkout respaldo-build7-2026-12-18`. No borrar esas ramas.

### 18 dic · build 8 (app 4)
El usuario sigue viendo «virus» al descargar. Se quitó la auto-actualización del .exe y el despojo de símbolos, y se agregó el .zip (B-20). Pendiente: que el usuario confirme si sigue el aviso; si sigue, la única solución de fondo es firmar el .exe (pago) o distribuir por itch.io/Steam.

### 18 dic · build 9 (trabajo solo, el usuario no está)
Partidas dañadas (B-27), versión y beta en el inicio, enemigos que rodean paredes (B-28), B-07 y B-10. Pruebas nuevas `tDanada.js` y `tAtascados.js`. `publicar.sh` ahora escribe `GV_VERSION` en el juego.

### 18 dic · builds 10 y 11 (trabajo solo, el usuario no está)
- Build 10: hit-stop, balance de las mazmorras 1 a 4, arte de caravana, rebaño y decoración de cueva. Prueba `tCombate.js`.
- Build 11: el tutorial se trababa en el paso 2 porque resaltaba menús que ya no existen. Ahora guía por el Libro (B-29). Prueba `tTutorial.js`.
- Build 12: B-16, B-17, cascada de monedas al recolectar, `tVentanas` 54/54.
- Build 13: enemigos dentro de muros vuelven al piso (B-30). Combate: ver TESTING (la fase 1 de la Mazmorra 1 puede ser dura; decide el usuario).
- Build 14: tarjeta «Caíste» al morir en mazmorra (B-31).
- Build 15: interiores sin paneles encima (B-32), prueba `tMundos.js`.
- Build 16: teclas del tutorial (B-33), consejos fuera de las peleas (B-34), prueba `tSolapes.js`.
- Build 17: textos de ayuda con las teclas reales de habilidades (B-35).
- Build 18: celular sin avisos encima de los botones (B-36), letras K/L en los botones de poder, veneno más claro, visor (B-25).
- Build 19: Libro con página derecha útil y avisos/consejos acomodados en el celular (B-37).
- Build 20: modo inglés completo en menús y ventanas (B-38); prueba `tIngles.js` (correrla antes de publicar si se agregan textos).
- Build 21: atajos de la Ayuda con las teclas reales (B-39).
- Build 22: en el pueblo sin P1 las teclas de combate no hacen nada (B-40).
- Build 23: globo de charla de los interiores, minimapa de los mundos abiertos, arte de los objetos de zona y etiqueta «E» encima de P1 (B-41 a B-43).
- Build 24: inglés jugando sin mezclas en zonas, expediciones, criaturas y Primeros pasos (B-44).
- Build 25: 108 avisos más en inglés (B-45). Pendiente: traducir la historia (`docs/INGLES_PENDIENTE.md`, 344 textos), idealmente revisada por el autor.
- Build 26: arte de los objetos de acertijo (puerta, placa, receptor, salida, espejo).
- Build 27: válvula, brasero y fuente de luz.
- Build 28: palanca. Fin del trabajo solo del 18 dic. Falta que el usuario pruebe en Windows real (B-12, B-20) y juegue la Mazmorra 1; la historia en inglés queda pendiente (`docs/INGLES_PENDIENTE.md`).
- Build 29 (19 dic): animación de caminar/correr/esquivar de P1, P1 más chico en el pueblo y armas/herramientas en la espalda. Siguen: música de fondo y pasar interfaz, texturas e interiores al arte nuevo (B-22).
- Build 30 (19 dic): música de fondo nueva. Sigue: interfaz, texturas e interiores al arte nuevo (B-22).
- Build 31 (19 dic): interiores con el arte nuevo (muebles y P1). Sigue: interfaz y texturas que quedan viejas (B-22).
- Build 32 (19 dic): retratos de P1 en alta resolución en la interfaz y tarjetas de consejo con el estilo dorado.
- Build 33 (19 dic): piso de los mundos abiertos con textura y niños con arte nuevo en los interiores.
- Build 34 (19 dic): objetos de acertijo re-pintados y vetas nuevas en las rocas sueltas de los mundos abiertos.
- Build 35 (19 dic): montañas y vetas de montaña con arte nuevo.
- Build 36 (19 dic): calaveras, senderos, flores, ondas, pájaros y mariposas de los mundos abiertos con arte nuevo.
- Build 37 (19 dic): telarañas de los interiores, peces y atriles de la historia con arte nuevo.
- Build 38 (19 dic): armas en la mano con el arte nuevo y animaciones de sacar el arma, abrir cofres, puertas y usar objetos. Siguen: interfaz acorde al arte nuevo y rediseño más sobrio de construcciones, enemigos y personajes (pedido del usuario).
- Build 39 (19 dic): interfaz en tonos madera y piedra cálida (antes violeta). Sigue: rediseño más sobrio de construcciones, enemigos y personajes (pedido del usuario).
- Build 40 (19 dic): estilo sobrio (gemas, dorados y colores fuertes atenuados) en construcciones, enemigos y personajes. Falta la opinión del usuario: si quiere más o menos atenuado se cambian los factores de `sobrio()` en `tools/empaquetar_arte.py`.
- Antes de publicar, correr también `tTutorial.js` (a 1280 y a 390), `tMundos.js` y `tSolapes.js`.
- Lo que sigue en pulido: lo que queda de B-22 (arte viejo menor) y B-11 (rendimiento).
