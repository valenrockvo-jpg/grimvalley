# Grimvalley: documento de traspaso

> **Para el agente que recibe esto:** aquí está todo para seguir trabajando en Grimvalley sin preguntar de nuevo lo que ya se decidió. Léelo completo antes de tocar nada. Al final, en «Por dónde seguir», está el orden de trabajo.
>
> Actualizado el 17 de diciembre de 2026, con la build publicada número 2 (`2.0.0-beta6-avance2`).

---

## 1. Qué es Grimvalley

- Es un juego sandbox de fantasía oscura, en pixel art, todo en español (tiene también un inglés completo).
- Mezcla tres cosas:
  - **Ciudad:** construir edificios y manejar aldeanos y la economía.
  - **Aventura:** el personaje del jugador se llama **P1**. Explora mazmorras, mundos abiertos y el Mundo Infinito, que se genera por pedazos (chunks).
  - **Historia:** se llama *La Cadena Perpetua*.
- **El juego es un solo archivo HTML**, `grimvalley-pc.html`, de unos 2.3 MB y unas 13 900 líneas. El código no está separado en archivos: todo vive ahí adentro.
- **Plataformas:**
  - Navegador.
  - App de Windows (`app-windows/`).
  - APK de Android: existió, pero hay que rehacerlo (ver la sección 7).
  - Mac quedó descartado. Steam queda para más adelante.
- **Lanzamiento público:** marzo de 2027.

## 2. Cómo trabajar con el usuario

- **Escríbele siempre en español informal.** Él dice «bro» y escribe rápido, con faltas.
- Mándale **avisos cortos de avance** mientras trabajas, por ejemplo «Bro, voy por…». No te quedes callado mucho rato.
- **Explica las cosas en simple.** No es programador experto.
- **Sé honesto:**
  - Nunca digas que el juego está «perfecto» ni «sin bugs».
  - Di qué se probó y qué no; por ejemplo, la app de Windows no se ha probado en un Windows real.
  - No inventes sistemas ni resultados de prueba.
- **Protege las partidas** en cada cambio. No cambies claves de `localStorage` sin migrar los datos.
- **ChatGPT y los amigos del usuario solo opinan.** Cualquier código que propongan se revisa antes de entrar al juego.
- **Seguridad:**
  - Nunca pongas contraseñas ni llaves en el repositorio ni en zips. Eso incluye scripts con contraseñas y archivos `*.p12`; al hacer zips usa `-x "*.p12"`.
  - No compartas datos personales del usuario (su correo, por ejemplo).

## 3. Dónde está todo

Repositorio **público**: `https://github.com/valenrockvo-jpg/grimvalley`, rama `main`.

| Ruta | Qué es |
|---|---|
| `grimvalley-pc.html` | **El juego.** Es el único archivo que se edita para cambiar el juego. |
| `app-windows/` | El lanzador para Windows, escrito en Go con WebView2. |
| `app-windows/publicar.sh` | Publica una versión nueva (lee la sección 5). |
| `publicado/` | Lo que descargan las apps: `grimvalley.html` y `version.json`. |
| `descargas/Grimvalley.exe` | El .exe que se descarga y que la app usa para actualizarse sola. |
| `pruebas/` | Pruebas con Playwright (lee la sección 6). |
| `docs/GRIMVALLEY_CHANGELOG.md` | Historial de cambios. |
| `docs/GRIMVALLEY_INFORME_REVISIONES.md` | Informes de las revisiones anteriores. |
| `docs/catalogo/*.png` | Catálogo del arte actual (criaturas, personajes, edificios, íconos, mundo). Se genera con `tools/catalogo_arte.py`. |
| `respaldos/` | Versiones viejas que mandó el usuario. No se editan. |
| Ramas `respaldo-*` en GitHub | Copias fijas del proyecto (`respaldo-antes-reconstruccion`, `respaldo-antes-animaciones`, `respaldo-build7-2026-12-18`). Se usan ramas porque el entorno no deja subir etiquetas. No se borran. |

- **Enlace de descarga para el usuario:** `https://github.com/valenrockvo-jpg/grimvalley/raw/main/descargas/Grimvalley.exe`
- **Catálogo de diseños publicado:** `https://claude.ai/artifact/JceraPVfxT8wdUPnSvnQLZ`. Es privado, del usuario.
- **Commits:** usa `git -c user.name=Grimvalley -c user.email=dev@grimvalley.local commit …`.

**Importante:** el contenedor de la nube se puede reiniciar y borrar todo, como ya pasó el 16 de diciembre. **Todo lo que valga la pena hay que hacerle commit y push a GitHub enseguida.**

## 4. Cómo está hecho el código del juego (lo que hay que saber)

- **Módulos que envuelven funciones:** el código se fue agregando por capas. Muchas funciones se envuelven varias veces con el patrón `(function(){var o=drawAvatar;drawAvatar=function(){…o.apply(this,arguments)…}})()`; por ejemplo, `drawHero` tiene unas 12 capas y `drawTrees` unas 7. Si cambias una función base, revisa también sus envolturas.
- **Para leer o ejecutar cosas del juego desde una prueba:**
  - `window.__gvdbg("código")` evalúa código dentro del juego.
  - `window.dreamcity.ow('new',0)` y luego un clic en `[data-act=startnew]` empiezan una partida nueva.
  - `window.dreamcity.state()` devuelve el estado de la partida.
- **Guardado:**
  - `PFX='dreamtown-slot-'` y `LASTK='dreamtown-last'`.
  - `writeSlot(i)` y `save()` escriben en `localStorage`; también se guarda en `pagehide` y en `visibilitychange`.
  - Hay copias en IndexedDB y la opción de exportar la partida desde Ajustes.
  - **Ojo:** con `file://` en Chromium de pruebas se pierden datos guardados (falló de 2 a 3 veces de cada 12). Con `http://` no se perdió nada (0 de 32). Por eso la app de Windows sirve el juego por http.
- **Bucle de dibujo:**
  - `window.requestAnimationFrame` está reemplazado por una cola que pasa por `pump` (busca «LÍMITE DE FPS»), que aplica el límite de FPS.
  - El bucle principal es `loop()`, que llama a `draw(t)` para el pueblo y a `dunFrame` para las mazmorras.
- **Opciones de gráficos:**
  - Se guardan en `YGX`, dentro de la clave `grim-opt.gx`.
  - `devicePixelRatio` está redefinido para controlar la resolución interna.
- **Catálogos de datos:**
  - `T`: 197 edificios.
  - `MON2`: 73 enemigos.
  - `BOSS2`: 14 jefes.
  - `CLS`: 28 clases.
  - `OWM`: 7 mundos.
  - Dibujo de edificios: `DRAW[tipo]` y `sprite(tipo,nivel)`.

### Ojo con `tools/insertar_anim.py` (aprendido el 18 dic)
- Reemplaza TODO lo que hay entre `/* ============ ANIMACIONES (GVANIM) ============` y la marca `FIN DEL BLOQUE INSERTADO` con `arte/gvanim.js` + `arte/gvvisor.js` + `arte/gvnuevo.js`.
- **No escribas código del juego en esa zona**: se borra la próxima vez que se corra el script. Pasó una vez (se recuperó desde git). Ahora el script se frena si detecta código ajeno.
- Los arreglos nuevos van después de la línea `(function(){var oDD=dunDraw;…`, en el bloque «Arreglos del build 9 en adelante».

## 5. App de Windows y actualización automática

- **Qué hace el lanzador:**
  - Está escrito en Go 1.24 con `github.com/jchv/go-webview2`, así que se compila sin cgo.
  - Sirve el juego en `http://127.0.0.1:47317`. **Ese puerto no se cambia nunca:** si cambia, `localStorage` cambia de origen y se pierden las partidas.
  - Los datos van en `%LOCALAPPDATA%\Grimvalley\`: `navegador/` (datos de WebView2), `juego/` (la versión descargada), `respaldos/` (copias de partidas, las últimas 20), `config.json` y `registro.txt`.
- **El script `scriptRespaldo`, dentro de `main.go`:**
  - Se inyecta en la página.
  - Cada minuto, al ocultar la ventana y al cerrarla, manda todas las claves `dreamtown-*` a `/__respaldo`.
  - Si al abrir no hay ninguna partida, las recupera de la última copia.
  - Pone `window.__gvApp=1` y manda la opción «FPS ilimitado» a `/__cfg`. Si está activa, el lanzador abre WebView2 con `--disable-gpu-vsync --disable-frame-rate-limit`.
- **Cómo se actualiza:**
  - Al abrir, lee `publicado/version.json` desde raw.githubusercontent.com.
  - Si `build` es mayor que el actual, baja el HTML, revisa su sha256 y lo usa la próxima vez que se abra el juego.
  - Si `app` es mayor que `versionApp` (en `main.go`, hoy 4), desde la app 4 **solo lo anota en el registro**: ya no baja ni reemplaza el .exe, porque eso hacía que los antivirus lo marcaran como «descargador». Las apps 3 o anteriores sí se reemplazan solas una última vez, a la 4. El juego (HTML) sigue actualizándose solo.
- **Para publicar una versión nueva:**
  1. Edita `grimvalley-pc.html` y sube `GV_VERSION`.
  2. Ejecuta las pruebas (sección 6).
  3. Corre `app-windows/publicar.sh <build> "<version>"`. **El número de build siempre tiene que subir**; el siguiente es **3**.
  4. Haz `git add -A && git add -f descargas/Grimvalley.exe`, luego commit y push.
  5. Si cambiaste el código Go, sube también `versionApp` en `main.go`.
- **Para probar en Linux:** `go build -o gv . && GRIMVALLEY_DATOS=/tmp/x ./gv` levanta el mismo servidor, pero sin ventana (lo hace `servidor_otro.go`).
- **Lo que no está probado:** nunca se ha probado en un Windows real. El .exe no está firmado, así que Windows SmartScreen o Defender pueden bloquearlo; hay que darle «Más información» y luego «Ejecutar de todas formas».

## 6. Pruebas

- **Preparación:** primero levanta un servidor con `cd ~/grimvalley && python3 -m http.server 8765`. Playwright y Chromium ya vienen instalados.

| Prueba | Para qué sirve |
|---|---|
| `node pruebas/tGuardado.js http://127.0.0.1:8765/grimvalley-pc.html 5` | Guardar, recargar y continuar. **Siempre tiene que dar «fallas 0».** |
| `node pruebas/tAppRespaldo.js respaldo.js` | Copia de partidas y recuperación de la app. Hay que extraer `scriptRespaldo` a un archivo y tener corriendo el servidor Go con `DATOS=…`. |
| `node pruebas/tMetr.js` | Mide el tiempo del hilo principal. Build 2: unos 384 ms por segundo (antes 484). |
| `node pruebas/tPerf.js`, `tIncl.js`, `tStacks.js`, `tInfo.js` | Perfiles: FPS, funciones que más tardan y llamadas de canvas por cuadro. |
| `node pruebas/tExport.js <carpeta>` | Saca todos los diseños a `catalogo.json`, que usa el catálogo. |

## 7. Historia del proyecto y lo que se perdió

- **Hasta el 13 de diciembre:** se llegó a la versión 2.0.0-beta6. El changelog y el informe de revisiones están en `docs/`.
- **El 16 de diciembre se reinició el contenedor y se perdió todo lo que no se había entregado:**
  - **La llave de firma del APK de Android.** Por eso:
    - El próximo APK se firma con una llave nueva y **no se puede instalar encima del APK viejo.**
    - Hay que desinstalar el APK viejo, y eso **borra las partidas.**
    - **Antes de mandar un APK nuevo, avísale al usuario que exporte sus partidas** desde Ajustes.
    - La contraseña de la llave nueva no se guarda en el repositorio.
  - **El avance 2**, que nunca se entregó. Hay que rehacerlo; está en la sección 8.
  - **El arreglo del orden de dibujo.** Hay que volver a aplicarlo; está en la sección 8.
  - **Los scripts del APK y la versión de celular** (`grimvalley-movil.html`). Antes eran builds aparte.
- **El 17 de diciembre:**
  - Se recuperó la beta6-avance1 desde los archivos del usuario.
  - Se hizo la app de Windows que se actualiza sola.
  - Se creó este repositorio.
  - Se publicó la **build 2**: menos lag y FPS ilimitado.
  - Se hizo el catálogo de diseños.

## 8. Pendientes (en orden)

### Pedido actual del usuario: «MEJORAS DE GRIMVALLEY»
1. ~~Hay lag en todo~~ y ~~soporte para FPS ilimitado~~: **hecho en la build 2.**
   - Cambios:
     - el reparto de cuadros de `pump` ahora usa un acumulador;
     - FPS «Monitor» por defecto, con migración `fpsv2`;
     - `loop()` usa `performance.now`;
     - la resolución automática no pasa de 2.2 millones de píxeles;
     - las luces y la niebla salen de una caché (`glowSpr`).
   - **Falta confirmar con el usuario si en su PC ya no hay lag.** Pídele los Hz de su monitor, su tarjeta de video y lo que marca el contador de FPS (Ajustes → Gráficos).
   - Otras mejoras posibles:
     - Hay unos 93 `setInterval` y 18 bucles de `requestAnimationFrame` que hacen consultas al DOM.
     - `drawAvatar` llama a `getImageData` 3 veces por cuadro (en `spriteShade` y `scale2x`).
2. **Encuadrar todos los marcos y ventanas.**
   - Hay que revisar todas las ventanas y paneles a 1280, 1920 y 390 px.
   - Ya se vio un problema: los avisos (toasts) se amontonan en una columna encima del mapa y tapan el juego al empezar.
3. **Un tutorial más práctico y actualizado.**
   - Hoy son 12 «Pasos» de texto (por ejemplo «Paso 1 de 12 · Recoge el oro»).
   - Hay que hacerlo más guiado y con acciones, y que esté al día con lo que el juego tiene ahora.
4. **Rediseñar los mundos y las mazmorras.**
   - Es grande, hay que hacerlo por tandas.
   - **Primero muéstrale al usuario una propuesta.**
5. **Decisión pendiente del usuario:** si se «reviven» los 28 diseños de clase del P1.
   - Hoy `PROF.univ=1` es forzado (línea de unos `var D={univ:1,…}`), así que todas las clases se ven igual.
   - Los diseños por clase existen: se dibujan con `drawAvatar` cuando `univ:0`.
6. **Completar el catálogo de diseños.**
   - Le faltan los biomas de los mundos exteriores, el interior de las mazmorras, las salas, los objetos e iconos, y los efectos.
   - Para actualizarlo, publica de nuevo el mismo artifact.

### Lo que se perdió y hay que rehacer
7. **Arreglo del orden de dibujo.** Problema: tiendas, monumentos, aldeanos y animales se dibujaban encima o debajo mal. En `draw()`:
   - Pon `var DRAWQ=null;` antes de `function draw(t){`.
   - Cambia `drawTrees(g,t);animOverlay(g,t);` por `DRAWQ=[];try{drawTrees(g,t)}finally{var dq=DRAWQ;DRAWQ=null}animOverlay(g,t);`.
   - Antes de `items.sort(function(a,b){return a.y-b.y}).forEach(function(it){it.f()});`, agrega `dq.forEach(function(q){items.push(q)});`.
   - Agrega este módulo antes de `window.__tlx=`:
   ```js
   function s10Defer(fn,dy){return function(g,x,y){if(DRAWQ){var a=arguments,self=this;DRAWQ.push({y:y+dy,f:function(){try{fn.apply(self,a)}catch(e){__gvE(e)}}});return}return fn.apply(this,arguments)}}
   (function(){if(typeof DRAWQ==='undefined')return;sDrawTent=s10Defer(sDrawTent,0);zErr=s10Defer(zErr,.01);sDrawTronoDoor=s10Defer(sDrawTronoDoor,0);sDrawMonument=s10Defer(sDrawMonument,0);sDrawFolk=s10Defer(sDrawFolk,0);var oa=drawAnimal;drawAnimal=function(g,a){if(DRAWQ&&a){var A=arguments,self=this;DRAWQ.push({y:a.y,f:function(){try{oa.apply(self,A)}catch(e){__gvE(e)}}});return}return oa.apply(this,arguments)}})();
   ```
   - Prueba: con un aldeano detrás de un objeto, contando píxeles opacos, antes cambiaban de 1300 a 1800 píxeles y con el arreglo 0.
   - Ojo: el número de línea `draw()` cambió en la build 2; ahora `glowSpr` va justo antes.
8. **Avance 2.** Incluía:
   - retratos con canvas de 40×40 en las ventanas del gremio, los errantes, el trono y los gremios;
   - dibujos para los 19 tipos de objeto de las mazmorras;
   - luz en las salas de la historia, con la condición `(D.mz||D.hub||D.sd)`;
   - decoración de las salas con `s10Dress`: alfombras, estandartes y un tipo de decoración por mazmorra.
   - Hay que rehacerlo desde cero y probarlo.
9. **Versión de celular y APK nuevo.** Necesita una llave de firma nueva y el aviso al usuario para que exporte sus partidas (sección 7).

### Calendario
- **El plan:**
  - Revisión 1 el 16 de diciembre: no se pudo hacer por el reinicio.
  - Historia del 17 al 19.
  - Revisión 2 el 20.
  - Revisión 3 (RC1) el 23.
  - Versión final el 25.
- **Las revisiones programadas del 20 y del 23 tienen rutas viejas y van a fallar:**
  - `trig_01C59sWisqtq86wZN4EUQWic` (la del 20).
  - `trig_01Gv6c2jUfNkh1KBL4uWP961` (la del 23).
  - Hay que cambiar sus instrucciones para que trabajen sobre este repositorio, o borrarlas. **Antes, pregúntale al usuario.**
- **Sobre el 25 de diciembre:** la historia, el rediseño de mundos y las revisiones no caben todos con calidad. Dile al usuario qué entra y qué no.

## 9. Por dónde seguir (lo más actual está en PROGRESS.md)
1. Clona el repositorio, o confirma que lo tienes, y corre `tGuardado.js` para ver que todo arranca.
2. Pregúntale al usuario:
   - si el .exe de la build 2 le abrió;
   - si sigue el lag;
   - qué decide con las 28 clases.
3. Sigue con «encuadrar marcos y ventanas», luego el tutorial, luego los mundos y las mazmorras. Mete los arreglos perdidos (puntos 7 y 8) cuando toque.
4. **Publica cada avance como una build nueva**, para que le llegue solo a su PC, y avísale.
