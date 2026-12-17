# Grimvalley — Registro de cambios

Versión de esta entrega: **2.0.0-beta6-avance1 · La Cadena Perpetua**. Formato de guardado: **5** (compatible). Las partidas viejas se migran solas y nunca se borran.

---

## 2.0.0-beta6 · avance 1 · Rediseño (13 de diciembre)

Primer avance de la tanda de rediseño. La revisión 1 (16 de diciembre) cierra la beta6. Para elegir qué más rediseñar está el catálogo de capturas numeradas (`tCatalogo.js`), antes y después.

### Un dibujo propio para cada maestro
- **Antes:** los 11 maestros eran la misma figura de aldeano; solo cambiaba el color de la ropa.
- **Ahora** cada uno tiene la ropa y la herramienta de su oficio, con una animación corta:
  - **Herrero:** delantal de cuero, cinta en la frente y martillo que golpea y saca chispas.
  - **Agricultor:** sombrero de paja, tirantes de overol y horqueta.
  - **Comerciante:** abrigo largo morado con bordes dorados, gorro con pluma, bolsa y una moneda que tira al aire.
  - **Maestro de obras:** casco, chaleco naranja con franja y un tablón al hombro.
  - **Minero:** casco con lámpara que titila, hollín y pico.
  - **Pescador:** sombrero de lluvia amarillo, caña, sedal y boya.
  - **Cocinero:** gorro blanco, delantal, pañuelo rojo y un cucharón que revuelve.
  - **Explorador:** capucha verde, mochila con manta y un catalejo que se lleva al ojo de vez en cuando.
  - **Alquimista:** túnica larga, antiparras y un frasco verde que burbujea.
  - **Arqueólogo:** sombrero ancho, cinturón con bolsillos y una vasija.
  - **Encantador:** capucha azul, bastón con un orbe que late y runas que giran.
- El color de piel y el pelo salen del nombre de cada maestro: en un mismo mundo no cambian.
- Siguen en el mismo lugar, con el «?» o «!» encima y el mismo alcance de E.

### Los diseños de la historia
Antes eran rectángulos simples. Solo cambia el dibujo: mismo lugar, misma tecla y mismo texto.
- **El Errante:** capa con capucha, bufanda roja, un farol que titila y un bastón con una cinta del color del Corazón. Lleva corona en el desenlace que corresponde.
- **Su tienda:** lona remendada y palos cruzados, un farol en la entrada (apagado cuando él no está) y un cajón con su mapa o su cuaderno. Cuando se va, la entrada queda cerrada.
- **La puerta del Trono:** arco de piedra con runas y cinco huecos. Cada hueco se enciende con el color de su fragmento al sellarlo.
- **El Corazón de Cristal:** un corazón facetado que late dos veces y descansa, sujeto al suelo con cuatro cadenas.
- **La Cámara de las Vidas Perdidas:** cinco cristales altos y almas pálidas que suben.
- **Los monumentos de los desenlaces:** una corona sobre un cojín (Nuevo Rey Eterno), una cadena rota con un estandarte (Reino libre) y un cristal que flota (El último recuerdo).
- **Las pistas de las regiones:** cada tipo tiene su dibujo: estatua, mural, piedra con runas que brillan, atril con libro y vela, pergamino, mapa sobre un cajón, ruinas, un recuerdo cristalizado que flota y un círculo de piedras. Antes la mitad era la misma piedra gris, incluidos los recuerdos cristalizados.

### Errores que salieron al revisar los diseños (venían de antes)
- **El Errante tapado por una casa.** La tienda del Errante, la puerta del Trono y los monumentos se dibujan debajo de los edificios.
  - En 4 de 5 mundos nuevos, una casa inicial tapaba al Errante. En 3 de 5, el portal de la isla tapaba el lugar donde aparece la puerta del Trono. Con los dibujos viejos casi no se notaba.
  - **Ahora** cada uno se queda en su lugar de siempre si está libre. Si no, busca el lugar libre más cercano alrededor de la plaza: sin edificio ni techo encima, en tierra, sin árboles y alcanzable a pie. El lugar se guarda en la partida.
  - Ya no se puede construir un edificio cuyo techo los tape. Antes solo se miraba el piso del edificio.
  - En una partida guardada, el lugar se revisa al cargar. Si algo lo tapa, se mueve una vez y queda guardado.
  - Si el Errante o la puerta cambian de lugar, los maestros se vuelven a separar de ellos. Solo cambia dónde se paran, no su encargo ni su progreso.
- **El herrero dentro de una casa.** En 3 de cada 10 mundos nuevos de la beta5, el herrero quedaba parado dentro de una casa inicial y no se podía hablar con él.
  - El juego revisaba el lugar y después lo redondeaba, y ese redondeo lo metía en la casa. Como siempre salía el mismo lugar, no se corregía solo.
  - **Ahora** se revisa el lugar ya redondeado. En una partida guardada con un maestro dentro de un edificio, el maestro vuelve a la calle solo.

### Pruebas nuevas
Ver el QA de esta versión: `tCatalogo`, `tMaestros`, `tHistoria`, `tHistoriaJuego`, `tTapa`, `tLugares` y `tSinPiso4`.

---

## 2.0.0-beta5 · Tanda de errores

Primera tanda del plan de pulido hasta el 25 de diciembre. Se corrió todo sobre la versión actual, se buscó la causa de las pruebas que fallaban a veces y se arreglaron los errores que aparecieron.

### Regiones: zonas, cofres y jefes a los que no se podía llegar
- **Qué pasaba:** el generador traza caminos del portal al jefe y a los campamentos.
  - Esos caminos avanzan a pasos al azar y a veces saltan una casilla o avanzan en diagonal. Si esa casilla era árbol o roca, el camino quedaba cortado.
  - En las regiones, los árboles, las rocas y el agua honda no se pueden romper ni cruzar. Lo que quedaba del otro lado era inalcanzable.
- **Dónde se notaba más:** en las manchas de bosque de Montañas Nevadas, el 60 % de las casillas son árboles, y el bosque hace de muralla. Se medía hasta un 70 % del mapa encerrado.
- **Medido en 8 mundos (las 7 regiones):**
  - cofres alcanzables: 4081 de 4399 (93 %); en Montañas Nevadas, cerca de la mitad;
  - el jefe de Montañas Nevadas no se podía alcanzar en 2 de los 8 mundos;
  - una pista de historia quedó encerrada en 1 de los 8 mundos.
- **Con las distancias que usa el juego, en Montañas Nevadas quedaban encerrados:**
  - el 18 % de los lugares de los encargos de los maestros;
  - entre el 8 y el 15 % de las pistas;
  - el 21 % de las veces, la Cámara de las Vidas Perdidas (cuando le toca esa región).

  En las demás regiones, entre el 0 y el 3 %.
- **Ahora, al crear la región:**
  - las zonas de suelo cerradas que importan (las de 30 casillas o más, o cualquiera con cofre o jefe) se unen a la zona del portal por el paso más corto: un sendero entre árboles o rocas, o un vado de agua baja en el agua honda. La lava se evita y solo se cruza si no queda otra;
  - se abren pocas casillas: en Montañas Nevadas, unas 110 de 90 000. Los bosques siguen siendo bosques;
  - las pistas, la Cámara y los lugares de los encargos solo se ponen en sitios a los que se llega a pie;
  - si aun así un cofre quedara afuera, se mueve a la casilla libre alcanzable más cercana. En las pruebas no hizo falta nunca.
- **Las partidas guardadas no se tocan:**
  - el mapa de una región se genera desde su semilla al entrar, así que los mundos ya creados tienen los senderos la próxima vez que entres;
  - los bloques que pusiste siguen donde estaban;
  - en cooperativo, el anfitrión y el invitado generan los mismos senderos si usan la misma versión.

### Dos pistas de historia en el mismo lugar
- **Dos pistas de una misma región podían caer en el mismo claro**, una encima de la otra. E usa el objeto más cercano y, en un empate, gana siempre el primero, así que **la segunda pista no se podía leer nunca**. En las pruebas de la beta4 pasó en 2 de 45 regiones revisadas.
- **Ahora** cada pista, la Cámara y cada lugar de encargo quedan a 2,5 casillas o más de cualquier otro objeto de historia.

### Online: «? salió.»
- **Cuando el anfitrión se iba, su despedida llegaba dos veces:**
  - la primera escribía «Ana salió.» y borraba su ficha;
  - la segunda llegaba cuando ya no se sabía quién era, creaba una ficha nueva llamada «?» y escribía «? salió.».
- **Ahora** se ignora la despedida de alguien que ya no está en la sala. La migración de anfitrión sigue igual, porque la dispara la conexión por su lado.

### Cooperativo: aviso de versiones distintas
- **El saludo al entrar a una sala ahora lleva la versión del juego.** Si alguien entra con otra versión, se avisa una vez en el registro del cooperativo y en pantalla. Por ejemplo: «⚠ Beto usa una versión anterior a la 2.0.0-beta5 y tú la 2.0.0-beta5…».
- **Por qué importa desde esta beta:** con los senderos nuevos, una región de la beta5 no es igual a la de una versión anterior, y un invitado podría no pasar por donde pasa el anfitrión. Conviene que todos actualicen juntos.
- **El que tiene la versión vieja no ve el aviso**, porque su juego todavía no lo trae. Lo ve el que tiene la beta5, sea anfitrión o invitado.

### «🆘 Te movimos a un lugar libre» sin estar atascado
- **Qué pasaba:** un vigilante revisa cada 0,7 s si P1 está «dentro de algo». A los 3 avisos seguidos, unos 2 s, lo mueve al suelo libre más cercano. Pero contaba como «dentro de algo» todo lo que no fuera suelo normal, también:
  - el agua baja;
  - la arena movediza;
  - la ciénaga.

  En las tres se puede caminar. Bastaba con quedarse 2 s en el agua o cruzar un vado largo para que el juego te sacara, a veces de vuelta a la orilla de la que venías.
- **Medido:** con P1 quieto 3,5 s en cada suelo, el rescate lo movía entre 45 y 91 px en los 4: agua baja, arena movediza, ciénaga y lava.
- **Por qué importaba más en esta beta:** los pasos nuevos de las regiones abren vados de agua baja. Lo encontró el bot del jugador nuevo: el juego lo sacaba de su ruta en medio de un vado.
- **Ahora el rescate solo actúa si P1 está dentro de algo sólido o sobre lava.** La lava quema rápido, así que ahí el rescate sigue ayudando.
  - En el agua baja y la arena movediza caminas más lento, como ya estaba pensado.
  - La ciénaga quita 3 de vida por segundo.
  - A dónde te lleva el rescate no cambia: suelo normal con espacio alrededor.
  - El «Desatascar a P1» del Libro funciona igual que antes.
- Vale igual en las regiones, el Mundo Infinito y las mazmorras, que marcan el suelo de la misma forma.

### Maestros casi encimados en el pueblo
- **Qué pasaba:** cada maestro elige su lugar en un anillo alrededor de la plaza y solo evitaba quedar a menos de 16 px de otro.
  - E habla con el maestro más cercano a menos de 22 px, y un maestro gana antes que el Errante. Con maestros a 16–23 px, era fácil abrir al que no querías.
  - En 3 de 6 pueblos nuevos medidos, dos de los 4 primeros maestros quedaban así.
  - Con los 11 maestros, un maestro llegaba a quedar a 12 px de donde se habla con el Errante o con la puerta del Trono. Parado a 16 px de un maestro, E abría a otro el 30 % de las veces (19 de 63).
- **Ahora** cada maestro queda a 44 px o más (el doble del alcance de E) de los otros maestros, del Errante y de la puerta del Trono. Si no encuentra lugar en su parte del anillo, busca en un círculo más amplio.
- **Medido con los 11 maestros en 5 pueblos:**
  - E abre siempre al maestro correcto (326 de 326 posiciones);
  - ningún maestro quedó en el lugar de reserva;
  - el maestro más cercano al Errante o a la puerta del Trono está a 46 px.
- **Partidas guardadas:** los maestros que ya estaban demasiado cerca se reubican una sola vez. Solo cambia dónde se paran, no su encargo ni su progreso.

### Pruebas que fallaban sin ser errores del juego
- **Varias pruebas corrían sobre copias viejas del juego:**
  - las auditorías `aud1`, `aud2`, `aud5` y `aud8`, y las pruebas `tWin` y `tInfo`, usaban una copia del 20 de noviembre (0.9.x);
  - `tCut.t`, `tMob5` y `tT2t` usaban copias del 17 al 19 de noviembre;
  - `tRoom` usaba la 0.9.2.

  **Por eso, el «auditorías: 0 errores» que se informó en la beta2 y la beta3 era de esas copias, no de la versión entregada.** Ahora todas cargan la versión actual (PC o celular). Las mediciones de rendimiento (`tProf`) sí usaban la versión actual.
- **`tCut.t` (tala) esperaba 6 s**, pero con el hacha de piedra talar tarda 7,8 s a propósito: desde la tanda Y, talar y picar tardan bastante más. Ahora espera lo que corresponde.
- **`tReach` («mazmorra sin mapa») encadenaba mazmorras sin curar al héroe.** Llegaba a la 15 o a la 18 con 5 a 30 de vida y moría antes de que la prueba mirara el mapa. Ahora lo cura antes de cada entrada: 6 de 6 corridas limpias.
- **`t6` (el bot del jugador nuevo) fallaba de vez en cuando.** Al buscar por qué, salieron dos errores reales del juego (los dos de arriba: el rescate en el agua y los maestros encimados) y varios problemas del propio bot:
  - **la ventana de «Controles»:** la primera vez que tomas el control, el juego la abre 0,4 s después. El bot ya había cerrado las ventanas y, con la máquina cargada, esa ventana salía cuando ya caminaba y lo dejaba quieto. Los «87 px» que se repetían eran la distancia inicial al Errante. Ahora el bot cierra las ventanas que se abren solas, como haría una persona. La ventana en sí quedó anotada en los pendientes;
  - **el radio para hablar:** el bot exigía llegar a 14 px del Errante y el juego deja hablar a menos de 22. Ahora usa 18;
  - en las regiones caminaba en línea recta. Ahora sigue una ruta;
  - se caía si una ventana se cerraba entre dos lecturas, o si P1 moría en la región. P1 es nivel 1 y el bot no pelea. Ahora vuelve a entrar y anota la muerte;
  - ahora dice por qué se traba y saca una captura.
- **`tT2t`, `tMob5`, `tU1t`, `aud1` y `aud2` se adaptaron a cambios hechos a propósito o a problemas de la máquina de pruebas:**
  - la barra de construir nueva;
  - las granjas ocultas en el menú del pueblo;
  - los medidores que solo se ven en el mundo abierto;
  - Esc, que abre el Libro;
  - pasos de simulación realistas;
  - el servidor local del online, que no estaba encendido.

### Barrido de interfaz
- **Los 80 menús y el libro, en PC y en celular, en el pueblo y en una región, sobre la versión final:** 0 problemas y las 81 X cierran, en las 4 combinaciones.
- **Antes, sobre una versión anterior de la beta5,** PC/pueblo marcó 1 problema en la primera corrida. Coincidió con el armado del `.exe` y el APK, y el script no guardaba el detalle. Se repitió 7 veces, 3 de ellas a la vez para cargar la máquina, y salió 0 en todas. El script ahora guarda el detalle por si vuelve a salir.

### Batería completa sobre la versión final
- **48 de 48 pruebas bien**, sin errores de página; auditorías en 0; regiones: todos los cofres, jefes, pistas, mecanismos y Cámaras alcanzables a pie. El detalle está en `GRIMVALLEY_QA.md`.

### APK: la versión se ve en Android
- **En la información de la app, Android ahora muestra «2.0.0-beta5».** Antes mostraba «1.» y un número largo, y eso confunde al reportar errores.
- **El número interno sigue subiendo solo y la llave de firma es la misma,** así que la beta5 se instala encima de la anterior sin borrar la partida.

---

## 2.0.0-beta4 · Bloques visibles en las regiones y lagos de agua

Dos errores que aparecieron al grabar el tráiler nuevo con el juego real.

### Los bloques puestos en las regiones no se veían
- **Con gráficos normales o altos, los bloques que ponías en las 7 regiones no se dibujaban.** Estaban puestos (contaban, chocabas con ellos y se guardaban), pero en pantalla solo se veía la luz de antorchas y fogatas.
- **La causa:** el suelo «estilo aldea» de las regiones dibujaba el pasto y los caminos y terminaba ahí, sin pasar por la capa de bloques. Con gráficos bajos ese suelo no se usa, por eso ahí sí se veían.
- **Ahora** los bloques se dibujan encima del suelo, con el mismo dibujo y el mismo rebote al colocarlos. Con gráficos bajos no se pintan dos veces.
- **Cómo se comprobó:**
  - `tblkvis.js` pone 5 bloques en cada una de las 7 regiones, con gráficos altos y bajos, y mira en la imagen que cada uno se vea. También revisa el Mundo Infinito.
    - Antes: en las 7 regiones con gráficos altos se veían solo 1 o 2 de 5.
    - Ahora: 15 de 15 casos bien, en PC y en celular, sin errores.
  - `tblk28.js` prueba los bloques uno por uno.

### Lagos de lava en el Bosque Otoñal y la Jungla
- **El Bosque Otoñal y la Jungla generaban lagos de lava** en vez de agua. Venía de que el generador de las regiones nuevas reutilizaba el lago de lava del Ocaso.
- **Ahora** esos lagos son de agua:
  - la orilla es poco profunda y se puede cruzar;
  - el centro es hondo;
  - una casilla de lava suelta pasa a pasto.

  La forma del terreno es la misma y no cambia nada más. El Ocaso conserva su lava.
- **Las partidas guardadas no se tocan:** el mapa de una región se genera desde su semilla al entrar, así que los mundos ya creados también ven agua.
- **Regresión:** barra de construcción (PC, celular y Mundo Infinito), `tVt`, `tOWt` y `tblkvis` pasan sin errores.

---

## 2.0.0-beta3 · La X de los menús y construir en el mundo abierto

### La X de los menús
- **En el celular, la X de 16 menús no cerraba** y en otros 5 estaba medio tapada:
  - no cerraban: logros, clima, cocina, mesa de trabajo, guía, ayuda, dos de teclas, construir, mejoras de P1, personaje, objetivos, camino del líder, manual, tutorial y aldeanos;
  - medio tapados: controles, diario, ajustes, gremio y santuario.

  Los botones de arriba a la derecha (mochila, zoom, velocidad, guardar, pantalla completa) quedaban encima del menú y el toque les llegaba a ellos. Ahora los menús van por encima de todo.
- **En las regiones del celular**, los botones de acción quedaban un momento por encima de algunos menús (hablar con aldeanos). Arreglado igual.
- **Los botones 🛒 «Abrir la tienda» y 🚪 «Ver el interior»** de la cabecera de un edificio cerraban la ventana en vez de hacer su función, porque tenían la misma clase que la X. Ahora solo la X cierra.
- **Al abrirse, los menús hacían un «pop»** (crecían desde 94% con rebote) y la X viajaba hasta 23 px. En el Grimorio el primer toque fallaba. Ahora aparecen con un fundido corto.
- **La cabecera se queda quieta:** si el contenido crece o cambias de pestaña, la X no se mueve.
- **Un menú que salía vacío** dejaba una capa invisible imposible de cerrar. Ahora se cierra solo.
- **Botones de las regiones que a veces no respondían:** el botón 🧱 Construir se borraba y se volvía a crear 4 veces por segundo, y algunos toques caían justo en el cambio. Ahora se actualiza en su sitio: en 3 segundos se recrea 1 vez en vez de 11. Además, un botón de poción que otro bloque quitaba al instante ya no se crea.
- **Cómo se comprobó:** una auditoría abre los 80 menús del juego, mira que la X se vea, que nada la tape y que no se mueva, y la pulsa de verdad (clic en PC, toque en celular). Se hizo en el pueblo y en una región, en PC y en celular: los 80 cierran en las cuatro combinaciones.

### Otros arreglos de interfaz (barrido de los 80 menús)
- **Cooperativo:** el aviso de «Portadores de la Marca» estaba metido al final, dentro de «Conexión avanzada», y tapaba los campos del servidor de relevo. Ahora va arriba.
- **El recuerdo de un instrumento** daba error si se abría sin pasar por el instrumento. Ahora prepara su estado.
- **El barrido revisa cada menú en PC y en celular:**
  - que quepa en la pantalla;
  - que ningún botón quede tapado;
  - que nada se desborde de lado;
  - que Esc lo cierre (PC);
  - que no dé errores;
  - además, cada pestaña del libro.

### Construir en el mundo abierto
- **El botón 🧱 Construir (o la tecla B)** abre una barra para elegir qué poner. Antes abría una ventana que tapaba toda la pantalla (en el celular se veían 4 cosas) y se cerraba al elegir.
  - Tiene categorías: Básico, Cocina, Dormir, Taller, Granja y Decorar.
  - Cada bloque muestra cuántos puedes poner con lo que tienes, y un candado si necesita martillo.
  - Abajo dice qué elegiste, cuánto cuesta y cómo colocarlo.
- **La barra se queda abierta mientras construyes:** eliges otro bloque o cambias de categoría sin salir.
- **Vista previa:** un cuadro verde muestra dónde va a quedar. Si es rojo, ahí no se puede o te falta material o martillo.
- **Colocar:** clic (donde apunta el mouse), J o ⚔ en el celular.
- **Salir:** ✖, «Terminar», B o Esc.
- **En el celular** la barra va entre el stick y los botones, y la barra rápida se esconde mientras construyes.
- **Funciona en las 5 regiones y en el Mundo Infinito.**
- **La tecla B** estaba anunciada pero no hacía nada: la acción «construir» no tenía tecla asignada y el juego se tragaba la B. Ahora abre y cierra la barra.

---

## 2.0.0-beta2 · Arreglos de números, cuadros, stick y armas

### Números
- **Los números de daño se encimaban** y se leían como «-7117» cuando golpeabas seguido. Ahora:
  - los golpes seguidos al mismo enemigo se suman en un solo número («-49»);
  - los demás se apilan hacia arriba;
  - todos tienen borde oscuro para leerse sobre cualquier fondo.

  Pasa en las regiones, las mazmorras y las cuevas.
- **En el pueblo el daño salía con decimales** («-2.6»). Ahora sale entero.
- **Barra rápida:** las armas y armaduras ya no muestran «1» encima de la barra de desgaste, y lo que se te acabó ya no muestra «0».

### Cuadros del celular (todo medido, nada encimado)
- **El tutorial («Paso 1 de 12» y «Primeros pasos»)** era una franja que tapaba la barra de iconos y los botones de arriba. Ahora es una tarjeta chica arriba a la izquierda.
- **Los avisos** se volvían una sola línea que cruzaba toda la pantalla encima del stick y la barra. Ahora van arriba al centro, angostos y con salto de línea, como mucho 2 a la vez.
- **El aviso corto (toast)** aparecía corrido a la izquierda o encima del stick. Ahora va centrado, debajo de los avisos.
  - Causa: el acomodador automático de la 1.0 no conocía los botones del celular. En el celular ahora solo oculta esos paneles mientras hay un menú abierto.
- **En las regiones:**
  - hambre y sed tapaban «Construir»;
  - los botones de la izquierda tenían tamaños distintos;
  - el mensaje de la región tapaba los números del combate.

  Ahora los botones forman una columna pareja debajo de hambre y sed, con su nombre (Mochila, Grimorio, Arma). El mensaje va abajo al centro, encima de la barra rápida.
- **Barra de iconos del pueblo:** ya no se mete debajo de los botones de la derecha.
- **Consejos y brújula:** arriba al centro.
- **Botones de habilidad:** ya no se pisan entre sí.
- **Cómo se comprobó:** un detector de cuadros encimados recorre el pueblo, el modo P1, un aviso largo y una región en celular y en PC (1366×768 y 1920×1080), y no encuentra choques.

### Stick
- **Ahora es fijo:** la base se queda abajo a la izquierda y solo se mueve la perilla. La dirección se mide desde el centro de la base.
  - Antes la base aparecía donde tocabas. Al ir a un lado y luego al otro había que regresar el dedo hasta el punto inicial: por eso «se bugeaba».
- **En las regiones, si volvías el dedo al centro, P1 seguía caminando.** Ahora se detiene.
- **En el pueblo** el stick tiene 8 direcciones con margen, así que no tiembla entre recto y diagonal.
- **Probado con toques reales:**
  - cambio brusco al otro lado;
  - dedo fuera del círculo;
  - una vuelta completa en 16 direcciones;
  - soltar.

### Armas
- **Solo las varitas y los báculos lanzan bolas mágicas.**
  - Antes, en el pueblo, cualquier arma (daga, espada, hacha, lanza e incluso el arco) lanzaba el «Rayo de báculo» del poder básico.
  - Ahora en el pueblo cada arma ataca como en las regiones: las de cuerpo a cuerpo golpean, los arcos tiran flechas y los puños pegan.
- **Los tomos** lanzan un rayo directo que salta a otros enemigos cercanos, en vez de una bola.
- **La habilidad «Bola de fuego» (☄)** necesita una varita o un báculo en la mano. Sin uno, el botón se ve apagado y un aviso lo explica.

  Las demás habilidades funcionan con cualquier arma: Paso sombrío, Nova de hielo, Cadena de rayos, Drenar vida, Escudo, Meteorito y Lobo.

---

## 2.0.0-beta1 · La Cadena Perpetua (reestructuración sandbox)

### Un solo juego, sin modos
- **Se eliminaron:**
  - el Modo Historia y el Modo Libre;
  - el selector de modos;
  - las misiones obligatorias, los capítulos y el objetivo fijo arriba a la izquierda;
  - los bloqueos por capítulo de los mecanismos y las regiones;
  - la escena obligatoria del inicio;
  - el guardado especial «Antes de la corona».
- **Nuevo menú principal:** Un jugador · Multijugador · Configuración · Créditos · Salir.
- **Administrador de mundos:**
  - crear, jugar, renombrar y borrar (con confirmación);
  - semilla propia (número o palabra) o aleatoria;
  - dificultad;
  - hasta 8 mundos independientes.
- **Migración:** las partidas del antiguo Modo Historia se copian como mundos nuevos y las originales quedan intactas. Cada partida se copia una sola vez, aunque recargues el juego.

### El Gremio: 11 maestros con progresión
- **Los maestros:**
  - herrería, labranza, comercio y construcción;
  - minería, pesca y cocina;
  - exploración y alquimia;
  - arqueología y encantamiento.
- Cada maestro tiene **nombre, personalidad, charla sin repeticiones, 3 maestrías y servicios permanentes**. Llegan al pueblo según crezca la Sala del Tributo, la población, las regiones visitadas o los fragmentos.
- **Encargos semiprocedurales por semilla:**
  - Se generan una sola vez por mundo y se guardan: no cambian al cargar.
  - Mezclan un objetivo principal con uno o dos de otro tipo, de 17 tipos posibles: entregas, minerales por región, caza por región, jefes de región, guardianes, regiones, reliquias, restauraciones y exploraciones en lugares del mapa, cosechas, pesca, cocina, ventas, obras, edificios, nivel de la Sala, población, investigación y maestría de otro maestro.
  - Las dependencias entre maestros siempre piden una maestría menor, así que no hay ciclos.
  - Se comprobaron 300 semillas: ningún objetivo imposible.
- **Servicios:**
  - refinado de armas I–V;
  - temple con materiales de guardián;
  - alquimia (vida, fuerza, rapidez, aleación arcana);
  - tiendas de semillas, materiales y minerales raros;
  - descuentos y obras más rápidas;
  - más cosecha y Hierba lunar;
  - más pesca y Escama abisal;
  - más mineral;
  - brújula y menos daño en regiones;
  - lectura de inscripciones y el Archivo Antiguo;
  - raciones dobles, comida más nutritiva y banquetes;
  - encantamientos más largos, más rápidos y permanentes.
- **Los maestros se ven en la plaza:** «?» si tienen un encargo nuevo, «!» si ya puedes entregarlo y «E · Hablar con…» al acercarte. Se colocan solo en sitios a los que P1 puede llegar caminando.

### La Cadena Perpetua (misterio opcional)
- **Cinco guardianes** (Origen, Historia, Posibilidades, Secretos y Conexión temporal), sin escenas obligatorias.
  - Al vencerlos dan un fragmento, un material exclusivo y equipo.
  - Se pueden volver a enfrentar.
  - Cada fragmento da +15 de vida máxima.
- **Pistas en las cinco regiones:** estatuas, murales, inscripciones, libros, ruinas y mapas.
  - Aparecen en todos los mundos, en posiciones que cambian con la semilla.
  - Algunas solo se entienden con la arqueología.
  - También hay recuerdos cristalizados y la Corona sin dueño.
- **El Errante:**
  - Es un consejero útil: consejos según tu situación, adónde ir, qué maestro falta y cómo atraerlo, y los jefes.
  - Tiene charlas por etapa. Las frases extrañas aparecen como mucho una por día de juego.
  - Desaparece solo cuando hay 3 fragmentos y 3 mecanismos, mientras exploras: sin aviso, sin misión y sin cuenta atrás.
  - Deja su tienda vacía con un cuaderno, un mapa incompleto, símbolos y notas.
  - Los maestros reaccionan de formas distintas.
  - Sus consejos quedan en el **Manual del caminante**.
- **Cámara de las Vidas Perdidas:** es opcional y aparece en una región que depende de la semilla. El mapa del Errante la señala y la brújula del explorador (maestría 3) también.
- **Trono del Olvido:** su puerta aparece junto a la plaza con los 5 fragmentos.
  - Dentro esperan el Corazón de Cristal y el Errante con su oferta.
  - **Aceptar** da el desenlace sin combate.
  - **Desafiar** inicia el combate de 3 fases, con reintentos que no borran nada.
- **Tres desenlaces que no terminan el juego:**
  - Nuevo Rey Eterno;
  - Reino libre;
  - El último recuerdo: requiere recuerdos, Archivo, registro y Ritual, y después el Errante vuelve como viajero.

  Cada uno tiene una recompensa equilibrada, monumentos en la plaza y frases nuevas de los aldeanos. Se puede volver a la consola para ver los demás.

### Cooperativo
- El anfitrión comparte con los invitados el estado de su mundo: maestros, encargos, fragmentos, el Errante y los desenlaces.
- Los avances de los invitados se suman al mundo del anfitrión.
- Solo el anfitrión acepta y entrega encargos y decide el desenlace.
- Se probó en local (BroadcastChannel) y con PeerJS (servidor local).

---

## 1.0.0-rc3 · Optimización para celular

### Menús más chicos (en pantallas táctiles)
- **La barra de arriba del pueblo:** ahora es una sola fila fina (antes ocupaba casi la mitad de la pantalla en apaisado). El mapa se ve mucho más grande.
- **Paneles achicados para que entren completos:**
  - la barra de botones, la de abajo, las ventanas y el libro;
  - la ventanita de P1, el tutorial, los consejos y los avisos;
  - la caja de diálogo, la barra de las mazmorras y los botones del lateral.

  Antes el libro se salía por la derecha y el botón «Controlar» de P1 quedaba fuera de la pantalla.
- **Menú principal apaisado:** el logo y el menú entran sin desplazarse, y el logo ya no tapa el perfil.
- **Ajustes → 📱 Celular:** tamaño de menús y botones (Chico / Normal / Grande).

### Botones nuevos para el celular
- **En el pueblo:**
  - 🕹 controlar a P1 / 🏰 volver a la vista del pueblo;
  - 🎒 mochila;
  - ＋ / － zoom;
  - ⏩ velocidad (x1 / x4 / x16);
  - 💾 guardar;
  - ⛶ pantalla completa, que intenta fijar el apaisado.
- **En mundos y mazmorras:** 🎒 mochila, ＋ / − zoom y ⛶ pantalla completa.
- **Barra rápida en mundos y mazmorras:** aparece compacta entre el stick y los botones (antes no se veía en el celular, así que no se podía cambiar de arma ni comer sin abrir la mochila).

### Arreglos
- **El zoom del pueblo** (＋, rueda o pellizco hacia adentro) no funcionaba desde la 1.0.0-rc. La campaña usaba el mismo nombre interno que la tabla de niveles de zoom y la pisaba. Ahora tienen nombres distintos.
- **La primera vez que controlabas a P1 en el celular** se abría la ayuda del teclado (WASD), tapando el stick. Ahora sale un aviso corto con los controles táctiles.
- **La ventanita de P1** quedaba abierta tapando medio juego al empezar a controlarlo, e incluso seguía en los mundos abiertos. Ahora se cierra sola.
- **La ventanita de la barra** se ubica bien bajo su botón y se puede desplazar si no entra.
- **Tres botones del menú principal** («Controles con mando», «Créditos», «Privacidad») salían sin estilo.
- **«Primeros pasos»** en el celular explica el stick y los botones en vez de WASD y teclas.

---

## 1.0.0-rc2 · Cinemáticas y cajas de diálogo nuevas

### Cinemáticas (pixel art dibujado por el juego, se saltan con Esc y se avanzan con E o Enter)
- **Prólogo**, al empezar una partida nueva de Historia:
  - el valle de noche y el castillo apagado;
  - las casas sin nombre;
  - P1, con su propio aspecto, despertando junto al fuego, con el Errante;
  - el título «GRIMVALLEY · El último recuerdo».
- **Un sello por región:** el círculo se dibuja con su runa y su color. Después vuela hacia el castillo y se ve cuántos de 5 llevas.
- **La llamada:** los cinco sellos se unen en haces de luz, se enciende la puerta del castillo y el Errante mira la puerta.
- **El Trono del Olvido** (la corona flotando) y **el rostro del rey** (P1 frente a sí mismo coronado).
- **Un cierre distinto para cada final, antes de los créditos:**
  - el rey en el trono;
  - el amanecer sin reinicios;
  - el Corazón liberado con las cinco luces.
- **Presentación del jefe** al entrar a su sala: nombre grande y franjas de cine.
- **Volver a verlas:** Diario → Cinemáticas.
- **Apagarlas:** Ajustes → «🎬 Historia».

### Cajas de diálogo
- **Diseño:** caja de pergamino abajo de la pantalla, con franjas negras de cine arriba y abajo. El juego queda a la vista.
- **Retrato y nombre:** retrato pixelado y animado de quien habla, más una placa con su nombre en su color. El retrato de P1 usa tu aspecto personalizado. Hay retratos para el Errante, la Voz de piedra, la Impresión, el Margen y el Instrumento.
- **Texto:**
  - aparece letra a letra: E completa la línea y otra E pasa a la siguiente;
  - «Texto instantáneo» en Ajustes;
  - la narración va centrada y en cursiva, sin retrato.
- **Botones de la caja:**
  - **📜 Registro**, con las líneas anteriores de la escena;
  - **⏩ Auto**, que pasa solo las líneas según su largo;
  - **Saltar**.
- **Elecciones:** botones grandes numerados (1-3).

---

## 1.0.0-rc · El último recuerdo (campaña dentro del juego)

### Menú con dos modos
- **📜 Modo Historia** y **🏗 Modo Libre**, cada uno con sus 3 ranuras. Las partidas viejas quedan en Libre.
- En Historia aparece «👑 Cargar Antes de la corona» cuando existe esa partida protegida.

### Modo Historia: «El último recuerdo»
- **Misiones:** 21 (P00 a P20), siempre con el objetivo arriba a la izquierda y un **Diario** que muestra sellos, recuerdos, hechos y escenas para volver a ver.
- **Escenas:** C00 a C18 con los diálogos del documento, variantes y elecciones (E avanza, 1-3 eligen, Esc salta).
- **Pueblo y Ayuntamiento:**
  - se empieza solo con el Ayuntamiento;
  - en la plaza están el fuego, el Errante, el tazón, el banco de obra, el montón, el pozo, el castillo y el estribo;
  - el Ayuntamiento se certifica del nivel 0 al 5 en el banco de obra;
  - las obras son herramienta, banco de taller, mesa de lectura y estribo;
  - los niveles 3, 4 y 5 cobran un derecho de certificación (300 / 700 / 1.200 de oro).
- **Mazmorras y jefes:**
  - **Cinco regiones:** Bosque, Cumbres, Desierto, Marchitas y Ocaso, cada una con su mecanismo regional.
  - **Seis mazmorras:** Santuario de las Raíces, Fortaleza del Invierno, Templo de los Ecos, Catedral del Silencio, Cripta del Primer Rey y Trono del Olvido.
  - **Salas con acertijos:** válvulas, trabas dobles, secuencias, braseros, espejos con rayo, placas, eco entre épocas, salas de combate, la losa, los atriles y el umbral.
  - **Jefes regionales:** tienen escudo y se abren con dos palancas a la vez.
  - **Jefe final en 3 fases:** el Errante, el Rey Eterno (palancas de maniobra) y el Reflejo (copia tus ataques; se usan cuñas).
- **Contenido opcional:**
  - **5 Recuerdos Primordiales**, con mecanismos propios;
  - **5 encargos** de la plaza;
  - el **Archivo Antiguo**: A01 el cuarto, A02 las láminas y A03 el Ritual del Origen.
- **Orden y finales:**
  - Cumbres y Desierto se pueden hacer en cualquier orden.
  - El quinto sello trae la llamada del Errante.
  - **Tres finales con sus requisitos:** Aceptar la corona, Desactivar los reinicios y Liberar el Corazón (este pide los 5 recuerdos, el Archivo y el Ritual).
  - Después vienen los créditos y «Continuar en mi reino».
- **Si caes:**
  - en una mazmorra de la historia, reapareces en la entrada de la sala con la vida máxima real;
  - el jefe vuelve a empezar su fase;
  - lo resuelto se conserva.

### Modo Libre y cooperativo
- El cooperativo en línea se juega solo en el Modo Libre.
- **Arreglos:**
  - con salas PeerJS el invitado ahora recibe los enemigos del mundo compartido;
  - quien cae en un mundo abierto en cooperativo reaparece en la entrada, sin expulsar al otro.

### Arreglos de las Revisiones 1 y 2
El detalle está en `GRIMVALLEY_INFORME_REVISIONES.md`.
- Las salas de eco no se resolvían.
- Las recompensas perdían el arma vieja y J no atacaba.
- La vida al reaparecer era menor que la real.
- En el Trono, el estado de la losa resolvía solas las salas T4 y T5. Las partidas afectadas se reparan al cargar.
- El progreso de la historia chocaba con las estadísticas del juego base. Ahora se guarda en `zs`, con migración.

### Equilibrio con datos de partidas completas
- Derecho de certificación en oro (contra el acaparamiento).
- Jefe final: vida 700/1000/800.
- Trol del musgo más suave.
- 20% menos de daño en el Valle Verde del Modo Libre para P1 de nivel 1-4.

---

## 0.9.5-beta · Optimización y Ajustes → Gráficos

### Optimización (medida con el perfilador del navegador)
- **El borde negro** de animales, monstruos y objetos era lo que más frenaba: leía los píxeles de cada criatura en cada cuadro (hasta 650 ms de cada 4 s en mundos y mazmorras).
  - Ahora se arma en un lienzo chico, solo en el recorte de la criatura, y se pinta una vez, sin leer píxeles.
  - La memoria del juego bajó de 40 a 18 MB.
- **El suelo de los mundos abiertos** (estilo aldea) ya no copia cientos de imágenes por cuadro: se pinta con rectángulos de color y se ve igual.
- **Los avisos** recalculan su lugar como mucho una vez por cuadro (antes, con cada cambio de la pantalla).
- **Medido en el mapa abierto, en PC sin placa de video** (el peor caso):
  - todo prendido: de 23 a 34–49 FPS, según la corrida;
  - calidad Baja: 58;
  - celular emulado: 58–59.
  - Con placa de video debería ir mejor (no se pudo medir aquí).

### Borde negro fino (revisión)
- **Antes:** el borde medía 1 píxel del juego (4 píxeles de pantalla con zoom) y se sumaba al contorno que ya traen muchos dibujos, así que se veía doble. La sombra también recibía borde y formaba un anillo gris.
- **Ahora:** es **una sola línea de 1 píxel de pantalla**, con cualquier zoom, y la sombra no tiene borde.
- Aplica a:
  - animales, monstruos, jefes y objetos;
  - rocas, palmeras, cactus, arbustos y juncos, que ahora se guardan a 4× de resolución para que su borde también sea fino.
- La silueta se arma a tamaño real y se pinta 4 veces corrida 1 píxel de pantalla, solo en el recorte de cada criatura. Medido en PC sin placa de video, el borde cuesta cerca del 18% de los FPS del mapa abierto.

### Ajustes → Gráficos (nuevo)

| Opción | Valores |
|---|---|
| Calidad | Baja · Media · Alta · Ultra (cambia todo de una vez) |
| Resolución | 50% · 75% · Automática · 100% (nativa), y muestra la resolución interna |
| Partículas | Ninguna · Pocas · Normales · Muchas |
| Bordes negros | Sí · No |
| Viento en árboles y plantas | Sí · No |
| Vida ambiente (mariposas, luciérnagas, peces, polen, nieve, brasas) | Sí · No |
| Temblor de pantalla | Sí · No |
| Límite de FPS | 30 · 60 · Sin límite |
| Mostrar FPS | Sí · No (contador abajo a la derecha, en verde, amarillo o rojo) |

- Las opciones quedan guardadas en el navegador y se mantienen al recargar.
- La opción elegida se ve en dorado con ✔.

## 0.9.4-beta · Variantes de monstruos, mazmorras mejoradas y balance

### 25 variantes de monstruos (5 por mundo abierto)
Cada variante parte de un monstruo existente y tiene su nombre, sus colores, su tamaño, un accesorio propio, más vida y daño, y a veces otra habilidad. Están en el Grimorio.

| Mundo | Variantes |
|---|---|
| Valle Verde | Goblin chamán (lanza veneno, con báculo) · Trol del musgo · Araña tejedora (escupe veneno) · Bandido arquero · Cuervo de tormenta |
| Llanura Desértica | Escorpión dorado (veneno) · Momia faraón (corona, invoca momias) · Gusano titánico · Bandido del oasis (embiste) · Bárbaro de las dunas (cuernos) |
| Pantano Maldito | Sapo tóxico (escupe veneno) · Bruja anciana (sombrero, invoca sapos) · Zombi hinchado (revienta al morir) · Hongo colosal · Serpiente de ciénaga |
| Montañas Nevadas | Lobo alfa de escarcha (embiste) · Yeti · Caballero helado (congela) · Espectro de ventisca (dispara escarcha) · Hombre lobo blanco |
| Tierras Volcánicas | Diablillo infernal · Orco de magma (quema) · Minotauro ígneo (embiste) · Elemental de lava · Mago de sangre mayor (corona, dispara fuego) |

- Aparecen 2 en las zonas tranquilas de cada mundo y 3 en las zonas profundas.

### Mazmorras
- **Campeones de élite.** En las oleadas pueden salir hasta 3 a la vez, con aura de color, nombre arriba y 2,4 veces más vida:
  - ⚡ **veloz**: te persigue más rápido;
  - 🩸 **vampiro**: se cura con lo que te quita;
  - 🛡 **blindado**: recibe la mitad del daño;
  - 💥 **explosivo**: revienta al morir;
  - 💀 **invocador**: llama ayudantes cada 5 s.
  - Al vencerlos dan oro extra, experiencia y a veces un mineral.
- **Modificador por expedición**, que se anuncia al entrar:
  - 👹 Horda: más enemigos, +30% de oro;
  - 🔥 Furia: pegan 25% más, +40% de oro;
  - 💰 Fortuna: +50% de oro;
  - 💚 Vigor: P1 se cura solo;
  - 🌑 Sombras: más campeones y premio seguro.
- **El jefe se enfurece** a la mitad de vida: brilla en rojo, ataca más seguido y la pantalla tiembla.
- **Premio final:** al completar la mazmorra hay un 70% de chance (100% con Sombras) de una pieza de un set de mineral del nivel de esa mazmorra.

### Balance (medido con las fórmulas reales del juego)
- **Antes:** con el equipo adecuado, un esqueleto moría de 1 golpe, un jefe en 4 a 12 golpes, y P1 aguantaba de 80 a 480 golpes de esqueleto, porque la defensa restaba todo el daño de los monstruos chicos.
- **Ahora:**
  - un esqueleto aguanta 2 a 4 golpes;
  - un gólem, 8 a 12;
  - los jefes, unas 2,6 veces más que antes;
  - P1 aguanta 20 a 28 golpes de esqueleto en todas las etapas.
- **La defensa reduce un porcentaje** del daño (30 / (30 + defensa)) en lugar de restarlo entero.
- **Nivel máximo de P1: 30** (antes 10, y se llegaba en las primeras mazmorras).
  - Después del nivel 10 cada nivel rinde un 40%, así P1 no se vuelve imparable.
  - Experiencia: 50 × nivel hasta el 10 y luego un poco más por nivel (500 para el 11 y 4.338 para el 30); unas 41.500 en total.
- Los aldeanos que entran a las cuevas reciben un aumento más suave (×1,3) que P1 (×2,3).

## 0.9.3-beta (revisión 2) · Todo con forma de libro

### Construir desde el libro, sin scroll
- **Índice** en la pestaña Construir:
  - página izquierda: los 10 apartados numerados (Producción, Alimento, Comercio, Vivienda, Cívicas, Investigación, Armerías, Defensas, Decoración, Materiales), con cuántos tienes desbloqueados, más caminos, editar y recolectar;
  - página derecha: el buscador y lo que puedes construir ya.
- Al tocar un apartado, la hoja gira y llegas a sus páginas:
  - izquierda: **casillas de 3 × 4** con la imagen, el nombre y el precio de cada estructura, y «◀ Índice» para volver;
  - derecha: la **ficha** de la estructura que tocas: imagen grande, descripción, beneficios, costo (oro y materiales), cuántas tienes, nivel de Sala y el botón «Construir».
  - Si un apartado tiene más de 12, se pasa de página con ◀ ▶ y la hoja gira.
- En PC las páginas del libro ya no tienen scroll; las listas largas se ponen en dos columnas.
- El buscador muestra los resultados en casillas, y al tocar uno te lleva a su página.

### Libro a la izquierda mientras construyes
- La paleta en filas se cambió por un **libro abierto a la izquierda**, con:
  - pestañas de apartado;
  - casillas de 3 × 4 con páginas;
  - el precio y lo que falta;
  - el botón «✔ Terminar de construir».
- Tocar una casilla cambia la estructura que estás poniendo. El botón ◀ cierra el libro para ver mejor el mapa, y 📖 lo vuelve a abrir.

### Hojas que giran bien
- Antes, el reverso de la hoja mostraba contenido viejo y la hoja se agrandaba y se salía del libro.
- Ahora:
  - el reverso muestra la página nueva;
  - la hoja gira dentro del libro, con sombra sobre las páginas;
  - en celular, las páginas se deslizan.

### Ventanas, menús e inventarios con el papel del libro
- Todas las ventanas tienen tapa de cuero, papel claro, lomo en el centro y botones de cuero y dorado.
- Los paneles oscuros de cualquier ventana pasan solos a papel, y los textos claros se oscurecen para leerse bien.

## 0.9.3-beta · El libro, construir seguido y mundos con estilo de aldea

### Libro y menús
- **El libro es más grande**: hasta 1240 × 820 px en PC, con letra y pestañas más grandes.
- **Hojas que pasan de verdad.** Al cambiar de pestaña, la hoja gira en 3D: se ve el reverso con la página nueva y una sombra que se mueve. En celular las páginas se deslizan. Con «Sin destellos» o movimiento reducido no hay animación.
- **Todas las ventanas parecen páginas del libro**: tapa de cuero, lomo al centro y título en cuero.
  - Cada ventana tiene un botón 📖 para volver al libro.
- **Nueva pestaña «Personaje»** en el libro. Muestra a P1 con su armadura, su vida, su arma y sus piezas, y abre:
  - inventario, ficha, mejoras y kit;
  - materiales, arsenal, forja y cocina;
  - barra rápida, compañeros, mapa y aspecto.

### Construir
- **Las construcciones se eligen desde el libro** (pestaña Construir). Hay un **buscador** (busca por nombre y por descripción) y filtros por categoría.
  - Cada estructura muestra precio, cuántas tienes y por qué no puedes ponerla (nivel de la Sala, límite, oro o materiales).
- **Al poner una estructura no te saca del modo construir.** Queda lista para poner otra igual al lado.
  - A la izquierda aparece una paleta con buscador para cambiar a otra estructura.
  - Terminas con «✔ Terminar», Esc o clic derecho.
  - En celular, la paleta va arriba para no tapar Colocar y Cancelar.
- **Se quitó el atajo B.** Construir se abre desde el libro o el botón 🧱. También se quitaron todos los textos que decían «(B)».

### P1
- **Sin arma, P1 pega con los puños**: el puño sale hacia adelante y no hay bolas de magia.
  - La varita de aprendiz ya no viene puesta: queda en la barra (casilla 3) para usarla cuando quieras.
  - En partidas viejas se saca de la mano una sola vez.
  - Se quitó «Poder básico» del aspecto de P1, y la casilla del poder de inicio desapareció de la barra.
- **El arma se ve agarrada** aunque tengas una casilla vacía elegida. Si tienes otro objeto en la mano, se ve ese objeto.
- **Armaduras rediseñadas** según el cuerpo de P1, con el color del mineral de cada pieza:
  - casco con visera, carrilleras, remaches y adorno de gema en los minerales preciosos;
  - peto con hombreras, cinturón y hebilla;
  - botas que se mueven con cada paso.
- **El panel de P1** (vida, aguante, maná; arriba en el celular) **solo aparece cuando P1 hace algo**: leer, talar, picar o pescar, o durante 3,5 s después de recibir daño.
- **Barra rápida en las cuevas del pueblo**: ahora también aparece cuando P1 entra solo a una cueva.

### Talar y picar
- En el pueblo cada golpe tarda unas **2,6 veces más**: 7,8 s con el hacha de piedra, 5,7 s con la de hierro, 4,2 s con la de acero y 2,9 s con la de mithril.
- En los mundos, árboles y rocas aguantan **unas 3 veces más golpes**. La velocidad depende del material:
  - la herramienta que llevas (madera ×1,5, piedra ×2,2, hierro ×3,2, mítica ×5);
  - el mineral del arma (+8% por nivel; un hacha rinde más con árboles, y una maza o un pico con rocas);
  - con los puños va más lento.
  - Medido con un golpe de 5: puños 1,8 · espada de roca 2,8 · hacha de hierro 4,1 · hacha de diamante 5,7.
- Mientras golpeas aparece una barra de avance sobre P1.
- **Error real corregido** (venía de antes): la lista de herramientas por nivel se pisaba con otra variable del mismo nombre. Talar o picar manteniendo E en el pueblo fallaba sin aviso.

### Mundos abiertos y Mundo Infinito
- **El mismo pixel art que la aldea**:
  - suelo de 4 tonos con motas, matas y flores;
  - orillas de tierra junto al agua;
  - el agua y los caminos de la aldea;
  - los pinos de la aldea con viento (otoño en tonos naranjas, jungla más verde, nieve con escarcha);
  - palmeras en el desierto, sauces en el pantano y árboles quemados en el volcán;
  - rocas sueltas, y las rocas juntas forman montaña con borde y cima;
  - arbustos y juncos junto al agua.
- **Más vida**:
  - hasta 46 animales a la vez (antes 26), que aparecen más rápido;
  - hasta 7 bandadas de aves;
  - de día mariposas y polen; de noche luciérnagas;
  - hojas que caen de los árboles, peces que saltan, nieve en las montañas y brasas en el volcán.
- **Bordes negros finitos** en animales, monstruos, jefes, objetos del suelo, árboles, rocas y arbustos. Las sombras no se bordean.
- Rendimiento medido: **60 FPS** en PC y en Pixel 7 emulado, en un mapa abierto y en el Mundo Infinito.

## 0.9.2-beta · Animaciones para los objetos
- **Viento:** árboles, cactus y arbustos se mecen (el suelo queda quieto, sin cortes entre casillas).
- **Bloques:**
  - aparecen con un rebote al colocarlos, en el Mundo Infinito y en los 5 mapas abiertos;
  - al romperlos o desarmarlos sueltan pedazos del color del material.
- **Cofres:** se abren con la tapa levantada y brillitos.
- **Puertas:** se abren solas cuando P1 se acerca.
- **Faroles:** halo de luz que parpadea.
- **Objetos recogidos:** cualquier cosa que entra a la mochila sube flotando sobre P1 con su ícono y la cantidad (hasta 4 a la vez).
- **Barra rápida:** la casilla da un salto cuando cambia la cantidad, y el objeto elegido flota suave.
- **Íconos de menús, inventario, forja, kit y Camino del Líder:** crecen al pasar el mouse y se achican al pulsar; los objetivos listos para reclamar se mueven.
- Todo se apaga con Calidad gráfica «baja», con «Sin destellos» o con el modo de movimiento reducido del sistema.
- **Rendimiento medido:**
  - PC: 61 FPS en un mapa abierto lleno de árboles con viento;
  - Pixel 7 emulado: 59 FPS;
  - pueblo y mundo: 55–60 FPS.

## 0.9.1-beta · Interfaz ordenada y teclas
- **Nada flotante se encima con lo fijo.** Avisos, mensajes, consejos, tutorial y Primeros pasos buscan solos un lugar libre. Evitan la barra superior, la barra inferior, la barra rápida, los botones de los mundos, el minimapa, los medidores y las ventanas abiertas.
- Las pestañas del tutorial (Primeros pasos, consejos y tutorial clásico) se esconden mientras hay una ventana o el libro abiertos, y vuelven al cerrarlos.
- Con una ventana abierta, los avisos esperan (quedan en la campana 🔔) y el mensaje corto aparece como línea de estado dentro de la ventana.
- En pantallas chicas se muestran como máximo 2 avisos a la vez.
- **Esc abre y cierra el libro**:
  - si hay una ventana abierta, Esc la cierra primero;
  - al colocar edificios o caminos, Esc sigue cancelando.
- **Tab vuelve a abrir y cerrar el inventario** del jugador.
- El botón Start del mando abre el libro.
- Verificado: 0 choques en pueblo, ventana y mundo, en celular (390 px) y en PC (1280 px), incluso con 6 avisos y un mensaje al mismo tiempo.

## 0.9.0-beta · Operación «Grimvalley 1.0»

### Fase 0 — Protección del proyecto
- Copia intacta del original en `GRIMVALLEY_BACKUP.html` y del código fuente en `dreamcity.backup-antes-1.0.html`.
- Inventario de salud del código, medido con un script y no estimado:

  | Elemento | Cantidad |
  |---|---|
  | Bloques `try/catch` | 383 |
  | `catch` vacíos (se tragaban el error) | 322 |
  | `setInterval` | 57 |
  | `requestAnimationFrame` | 26 |
  | `addEventListener` | 199 |
  | Asignaciones `innerHTML=` | 46 |
  | Envoltorios de funciones | 336 |
  | IDs repetidos en el HTML | 0 |

### Fase 1 — Motor
- **Registro de errores central** (`__gvE`). Los 322 `catch` vacíos ahora anotan el error en lugar de perderlo. El comportamiento del juego no cambia.
- El registro también captura los errores globales (`window.onerror`) y las promesas rechazadas.
- Nueva ventana **Extras → Registro de errores**, con botones para copiar y limpiar.
- Con dos recorridos automáticos completos (PC y celular) se encontró **1 error real oculto**, ya corregido:
  - `byId()` fallaba antes de cargar una partida (`S` era nulo). Ahora devuelve `null`.
- Medición de los temporizadores: 2,7 ms por segundo en el pueblo y 5,7 ms por segundo en el Mundo Infinito, menos del 1% de CPU. Como el costo es bajo, no se unificaron (el riesgo de romper algo era mayor que la ganancia).

### Fase 2 — Guardado
- **Validación y reparación automática** de la partida al cargar y al guardar (`gvSanitize`):
  - números `NaN` o negativos en oro, comida y recursos;
  - cantidades de inventario negativas, decimales o mayores a 99.999;
  - aldeanos o edificios duplicados (protección contra duplicación);
  - equipo que apunta a objetos que no existen.

  Si arregla algo, avisa al jugador y lo anota en el registro de errores.
- Sello de versión en cada partida (`sfmt=5`, `gver`).
- **Autoguardado configurable** en Ajustes: apagado, 1, 2 (por defecto), 5 o 10 minutos. Se suma al guardado al cerrar o cambiar de pestaña y a las copias de seguridad cada 5 minutos que ya existían.
- Verificado:
  - una ranura con datos dañados se detecta y se ofrece recuperarla desde una copia;
  - al cerrar la pestaña y volver, la partida está;
  - exportar e importar funciona;
  - el mundo de un amigo nunca se guarda en tu partida.

### Fase 3 — Mundo
- **Nunca quedar atrapado.** Al aparecer en cualquier mundo (entrar, cambiar de capa, aparecer en la cama, unirte a un amigo), si P1 cae dentro de un bloque o en un hueco con menos de 40 casillas libres, se lo mueve al lugar abierto más cercano.
  - Además, un vigilante revisa cada 0,7 segundos.
  - Hay un botón manual: Extras → Desatascar a P1.
- Error real encontrado por la prueba y corregido: al entrar al Mundo Infinito en ciertas coordenadas, P1 aparecía dentro de árboles o paredes (7 de 15 puntos probados) o en huecos de 4 casillas (2 puntos). Ahora los 15 puntos están bien.

### Fase 4 — Combate
- Verificado con pruebas:
  - los enemigos mueren;
  - se ganan experiencia y oro;
  - al morir, P1 vuelve al pueblo con el 30% de la vida, sin el botín y sin errores;
  - el jefe del mundo y la luna de sangre funcionan;
  - el premio del jefe no se duplica.

### Fase 6 — Economía
- Simulación sin trampas de 16 días a velocidad ×16: la comida estuvo estable (370 a 465), la madera y la piedra crecieron, no hubo errores y se mantuvieron 60 FPS.
- **Problema de balance encontrado:** una sola invasión podía robar casi todo el oro (de 904 a 76). Ahora el robo por invasión tiene un tope del **40% del oro** que tenías al empezar (mínimo 60). Verificado: con 1000 de oro, tras una invasión quedan 547 (el resto se fue en apagar incendios y reparar).

### Fase 7 — IA
- Revisado: el A* de los aldeanos usa un montículo binario y arreglos tipados, con un tope de 12.000 iteraciones, y reintenta si no encuentra ruta.
- Nuevo **vigilante de aldeanos**: si uno lleva 20 segundos sin moverse a mitad de camino, vuelve a planear su ruta. En la simulación larga no hizo falta ninguna vez.

### Fase 8 — Progresión
- **Camino del Líder** (libro → Aventura): 14 objetivos en tres plazos (corto, mediano y largo), con barras de avance y un premio que se cobra una sola vez.
  - Usa solo el contenido que ya existía: la Sala del Tributo, las mazmorras, los 5 jefes, el nivel de P1, la luna de sangre, el jefe del mundo y la forja de diamante.
  - Al completarlo todo aparece el final **«Leyenda de Grimvalley»** (con estadísticas y la opción de seguir jugando) y un logro nuevo.
  - No se inventó historia nueva (ver Pendientes).

### Fases 9–12 — Interfaz, rendimiento y tutorial
- Auditoría automática de 32 ventanas a 390 px (celular) y 1280 px (PC): ninguna se sale de la pantalla ni tiene texto cortado.
- **Calidad gráfica** en Ajustes (alta, media o baja). En "baja", la resolución interna de un celular de alta densidad pasa de 618 a 412 px de ancho, sin tocar ninguna mecánica.
- **Primeros pasos**: 11 pasos que se muestran de a uno (moverse, interactuar, recolectar, construir, recursos, aldeanos, inventario, combate, explorar, objetivos y guardar). Cada uno se detecta solo, muestra las teclas actuales y también aparece en la Guía.

---

## Versiones anteriores (resumen)
- **V (minerales y equipo):**
  - 12 minerales con su set de 5 armas y 3 piezas de armadura;
  - P1 universal personalizable;
  - construir en los mundos abiertos;
  - íconos en pixel art basados en Twemoji;
  - ficha de P1;
  - controles reasignables y modo solo teclado;
  - pestaña Extras;
  - kit de inicio;
  - hambre y sed solo en los mundos abiertos;
  - aldeanos más longevos.
- **U (online y contenido):**
  - servidores de relevo (TURN), cooperativo en el Mundo Infinito y migración de anfitrión;
  - copias de seguridad en IndexedDB;
  - consejos y guía;
  - jefes del mundo, luna de sangre, ruinas, pesca, cría, encargos de aldeanos y herramientas por nivel;
  - mando, música por bioma, créditos y privacidad, inglés completo.
- **T y anteriores:**
  - ciudad, aldeanos y economía;
  - 20 mazmorras, 5 mundos abiertos y el Mundo Infinito por chunks;
  - supervivencia, agricultura, ganadería y cofres;
  - libro de menús, misiones diarias y combos.
