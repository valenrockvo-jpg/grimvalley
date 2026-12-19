# CHANGELOG

El historial de versiones anteriores a la 2.0.0-beta6 está en `docs/GRIMVALLEY_CHANGELOG.md`.

## Build 40 · 2.0.0-beta6-navidad37 (19 dic 2026)

- Estilo sobrio (pedido del usuario) en construcciones, enemigos, jefes, P1, aldeanos y animales: las gemas turquesa quedan apagadas, los dorados pasan a bronce, los rosas y violetas muy fuertes se suavizan y todo baja un poco de saturación.
- Los PNG de `arte/` no cambian: el atenuado se hace al empaquetar (`tools/empaquetar_arte.py`, lista `_estilo.sobrio` en `arte/arte.json`). Para volver al original: `python3 tools/empaquetar_arte.py --original`.
- Es un primer paso tonal: la forma de los dibujos es la misma (siguen los emblemas de aro y gema y los carteles grandes).

## Build 39 · 2.0.0-beta6-navidad36 (19 dic 2026)

- Interfaz acorde al arte nuevo: los fondos, bordes y botones pasaron de tonos violetas fríos a madera y piedra oscura cálida, con el mismo dorado (142 colores del estilo, con la misma luminosidad y menos saturación). Los violetas brillantes de los detalles arcanos quedan igual.
- Los íconos de la barra de arriba y del HUD tienen tonos más sobrios; al pasar el mouse recuperan su color.
- La pantalla de título no cambió: el logo en llamas y el fondo del menú se eligen en la personalización.

## Build 38 · 2.0.0-beta6-navidad35 (19 dic 2026)

- Armas en la mano con el dibujo del arte nuevo: el mismo de los íconos y de las armas en la espalda, girado en vertical y con el agarre en la mano. Vale para las 99 armas y para las herramientas que tienen ícono nuevo (hacha y pico). Antes, en la mano se veía otro dibujo más simple.
- Animaciones de acciones de P1:
  - sacar el arma de la espalda: la mano va al hombro y el arma pasa por encima de la cabeza hasta la mano, con un destello (al equiparla, al cambiarla o al volver a mostrarla);
  - abrir un cofre: P1 mira al cofre, se agacha, estira la mano y levanta la tapa;
  - abrir una puerta (entrar o salir de un edificio, puertas y entradas de las zonas): da un paso y empuja;
  - usar un objeto (muebles de los interiores, mecanismos, atriles y demás objetos de las zonas): estira la mano.

## Build 37 · 2.0.0-beta6-navidad34 (19 dic 2026)

- Interiores: las telarañas de las esquinas tienen hilos que salen de la esquina, anillos combados y un brillo suave (antes, tres rayas).
- Peces del pueblo: la silueta en el agua es ahusada, con cola que se mueve y aleta (antes, un rectángulo con dos rayas). Al saltar se ven con cola, aleta, ojo y gotas, igual que los peces que saltan en los mundos abiertos.
- Atriles de la historia (zonas): atril de madera con poste, tablero inclinado y libro abierto que brilla mientras no se leyó (antes, una caja lisa).

## Build 36 · 2.0.0-beta6-navidad33 (19 dic 2026)

- Mundos abiertos: las calaveras de los campamentos de jefe están dibujadas a mano, con contorno, sombra y un hueso cruzado (antes, un cuadradito blanco).
- Mundos abiertos: los senderos usan la textura de empedrado teñida con el color de cada bioma y llevan un borde suave (antes, cuadrados lisos).
- Mundos abiertos: las ondas del piso son suaves y semitransparentes (antes, rayas oscuras) y las flores sueltas tienen forma de cruz, con centro claro y tallo (antes, cuadraditos de 2×2).
- Mundos abiertos: los pájaros que cruzan el cielo tienen alas en V que aletean (antes parecían rayitas) y las mariposas tienen alas de arriba y de abajo, cuerpo y sombra.

## Build 35 · 2.0.0-beta6-navidad32 (19 dic 2026)

- Campamentos de los mundos abiertos: carpa, fogata (con su resplandor) y fuente con los dibujos de la hoja de edificios. Las calaveras del suelo siguen con el dibujo simple.
- Mundos abiertos: las montañas usan la textura de roca del arte nuevo teñida con el color de cada bioma (antes, bloques lisos con motas), y sus vetas de mineral usan los mismos dibujos de vetas que las mazmorras.

## Build 34 · 2.0.0-beta6-navidad31 (19 dic 2026)

- Objetos de los acertijos de las zonas (mecanismo, tablón, atril, entrada, puerta, placa, válvula, espejo, brasero, etc.) con el mismo re-pintado que los muebles: contorno oscuro, luz y sombra. Las letras de las placas se siguen escribiendo nítidas, aparte.
- Mundos abiertos: las rocas sueltas con mineral usan los dibujos de vetas del arte nuevo (los mismos de las mazmorras). Las vetas dentro de las montañas siguen con el dibujo anterior.

## Build 33 · 2.0.0-beta6-navidad30 (19 dic 2026)

- Mundos abiertos: el piso usa las mismas texturas que el pueblo (pasto y agua), teñidas con la paleta de cada bioma. Antes eran cuadrados lisos con motas. Desierto, nieve y ceniza llevan el pasto teñido del todo y más oscuro para no perder su color; los caminos se siguen viendo.
- Interiores: los niños se dibujan con su sprite chico del arte nuevo (antes eran dos rectángulos).
- Portal de vuelta al pueblo (mundos abiertos y mazmorras): ahora es el arco de piedra con enredaderas y gema turquesa de la hoja de edificios, con el remolino adentro. Antes era un cuadrado violeta de bloques.

## Build 32 · 2.0.0-beta6-navidad29 (19 dic 2026)

- Interfaz: el retrato de P1 en el inventario y en la ficha del Libro, y los avatares de la tarjeta de perfil, la barra de arriba y la ventana de perfil se dibujan con el sprite nuevo a resolución de pantalla (antes, el dibujo chico ampliado y borroso).
- Las tarjetas de consejo y «Primeros pasos» pasan del borde violeta viejo al estilo del resto (fondo oscuro, marco dorado doble) con la gema turquesa de los diseños nuevos. La barra de progreso de Primeros pasos va de dorado a turquesa.

## Build 31 · 2.0.0-beta6-navidad28 (19 dic 2026)

- Interiores con el arte nuevo: todos los muebles (camas, mesas, estantes, chimeneas, altares, barriles, tronos, calderos…) se re-pintan a la resolución de la pantalla con contorno oscuro, luz arriba a la izquierda, sombra abajo a la derecha y veta suave. Lo animado (fuego, velas, banderas, portal) sigue animado.
- P1 adentro de los edificios usa el mismo sprite nuevo y la misma animación de caminar que afuera, con el tamaño de los aldeanos (antes se veía borroso con el dibujo chico viejo).
- Los consejos ya no aparecen un instante (con su clic) al estar adentro de un edificio (B-46).

## Build 30 · 2.0.0-beta6-navidad27 (19 dic 2026)

- Música de fondo nueva (sigue generada con Web Audio, sin archivos): pad cálido con filtro, arpegio tipo laúd, bajo, campanas y percusión suave, con reverb, filtro y compresor. La melodía ya no son notas al azar: cada escena tiene dos motivos propios que se repiten y varían en secciones (tema, variación, respiro).
- Se mantienen las escenas: menú (las 5 músicas a elegir y «Silencio»), pueblo de día, de noche (más lenta, con zumbido grave) y con invasión (rápida, con tambor), y cada bioma de los mundos abiertos, cueva, isla y Luna de sangre. La lluvia suena igual que antes.
- Si el motor nuevo falla, vuelve solo a la música anterior.

## Build 29 · 2.0.0-beta6-navidad26 (19 dic 2026)

- P1 camina de verdad: las piernas se alternan, el cuerpo sube, baja y se mece; al correr las zancadas son más largas y rápidas. Al recibir un golpe se aplasta y tiembla; al atacar se estira hacia adelante.
- Esquivas (salto de lado, salto atrás, dash): se estira al despegar, encoge las piernas en el aire y se aplasta al caer.
- En el pueblo P1 se dibuja más chico (×0,8), con un tamaño parecido al de los aldeanos. En mazmorras sigue igual.
- Armas y herramientas en la espalda: lo que llevás en la barra o equipado y no tenés en la mano (hasta 3) se ve colgado detrás de P1. Largas (bastón, lanza, arco, guadaña, caña, pala) y medianas (espada, hacha, martillo, picos y hachas de herramienta) por encima de los hombros; chicas (daga, varita, libro) a la cintura.
- No hay escudo como objeto en el juego (los «escudos» son poderes), así que no hay escudo para colgar.

## Build 28 · 2.0.0-beta6-navidad25 (18 dic 2026)

- Palanca de acertijo en píxeles: base con ranura, vara de madera y pomo (rojo apagada, dorado activada). Antes era una línea de vector.

## Build 27 · 2.0.0-beta6-navidad24 (18 dic 2026)

- Más arte de acertijos: válvula (rueda de hierro con rayos y marca roja de posición, antes un círculo de línea), brasero (cuenco sobre pie, apagado con brasas oscuras) y fuente de luz (piedra dorada con brillo, antes un cuadro amarillo liso).

## Build 26 · 2.0.0-beta6-navidad23 (18 dic 2026)

- Arte de los objetos de acertijo de las zonas: puerta (marco de piedra, hojas de madera y cerrojo; abierta, hueco con luz), placa (letrero con clavos), receptor de luz (marco con centro que brilla al activarse), salida (poste con cartel) y espejo (marco plateado con flecha en píxeles; antes era una letra de fuente).

## Build 25 · 2.0.0-beta6-navidad22 (18 dic 2026)

- Modo inglés: 108 avisos que salían mezclados (mensajes de `toast`, `notify` y `cmsg`: zonas, guardián, portal, cooperativo, sembrar, pescar, partida dañada…) ahora salen en inglés. De 818 textos de avisos queda 1 pedazo suelto («Expedición de», cubierto por las frases completas) (B-45).
- `docs/INGLES_PENDIENTE.md`: lista de 344 textos largos (casi todos de la historia) que todavía salen en español con el juego en inglés. No se tradujeron a propósito: conviene que el autor revise la traducción de la historia.

## Build 24 · 2.0.0-beta6-navidad21 (18 dic 2026)

- Modo inglés jugando: los textos que salían mezclados («Elige cómo seguir the level of the agua…», «Expedición of Furia: The enemigos pegan…», «New criatura in the Grimoire…») ahora salen en inglés. Se tradujeron: nombres de los 5 mundos de la historia y los 3 que faltaban, objetivos y piezas de los mecanismos de zona, encargos, recuerdos, mazmorras de la historia, modificadores de expedición, criaturas (animales, enemigos nuevos y jefes), «Huir (½ botín)», «Fase», «dificultad», «Pueblo» del portal y los 11 «Primeros pasos» (B-44).

## Build 23 · 2.0.0-beta6-navidad20 (18 dic 2026)

- Interiores: el globo de charla de los aldeanos tiene borde, colita y letra más chica (antes era una caja blanca enorme) y sale en inglés si el juego está en inglés (B-41).
- Interiores: los consejos ya no salen adentro de un edificio en PC (antes solo en el celular); vuelven al salir.
- Mundos abiertos: el minimapa tiene marco, la etiqueta «Mapa (M)» (en el celular solo «Mapa») y un punto de P1 que se ve; antes el punto medía menos de 1 px y el cuadro oscuro parecía un error (B-42).
- Mundos abiertos: arte nuevo para el mecanismo de la zona (pedestal con engranaje y runa), el tablón de encargos (con «!»), el atril del recuerdo (cristal que flota) y la entrada de la mazmorra (arco de piedra con reja o escalera). Antes eran cajas lisas.
- La etiqueta «E · …» de esos objetos se dibuja encima de P1 (antes el personaje la tapaba) y se traduce (B-43).

## Build 22 · 2.0.0-beta6-navidad19 (18 dic 2026)

- En el pueblo, sin manejar a P1, las teclas de combate (K, L, U, H) ya no hacen nada. Antes K demolía, L/U pintaban o borraban caminos y H abría Aldeanos (B-40).

## Build 21 · 2.0.0-beta6-navidad18 (18 dic 2026)
- Ayuda → «Atajos de teclado»: nombraba teclas que ya no hacen nada en el pueblo (B, V, R, X, T, I, H, Ctrl+S). Ahora la lista sale de las teclas reales de Ajustes → Controles (Esc Libro, Tab inventario, P ficha, M mapa, C recolectar, G velocidad, N reparar, F cámara) y cambia si el jugador las cambia; también en inglés (B-39).

## Build 20 · 2.0.0-beta6-navidad17 (18 dic 2026)
- Inglés: 112 textos que seguían en español o salían mezclados («Tu partida, ajustes and logros») ahora están traducidos: portada, mundos de la nueva partida, tutorial («STEP 1 OF 12», «Next ›»), Libro, Ajustes, Ayuda, Guía, cocina, cooperativo, registro y otros (B-38).
- La tarjeta «💀 Caíste» sale en inglés si el juego está en inglés.
- Nueva prueba `pruebas/tIngles.js`: juega en inglés y lista lo que sigue en español (ahora solo queda «Español», el botón de idioma).

## Build 19 · 2.0.0-beta6-navidad16 (18 dic 2026)
- Libro: la página derecha, cuando no elegiste nada, ahora tiene título y dice «Elige una opción de la página izquierda» (antes el título estaba vacío). En el celular esa página repetida se esconde y quedan solo las flechas (B-37).
- Celular: con el Libro abierto, los avisos salen arriba (tapaban las flechas del Libro) (B-37).
- Celular, mazmorras y mundos abiertos: el consejo se corre a la derecha de la columna de botones (tapaba «Huir» y «Arma»), y sus botones «Entendido / No más consejos» ya no se salen de la tarjeta (B-37).

## Build 18 · 2.0.0-beta6-navidad15 (18 dic 2026)
- Botones de poder de la mazmorra (PC): la letra chiquita decía Q/R; ahora muestra la tecla real (K/L de fábrica) (B-35).
- Celular, mazmorras y mundos abiertos: el aviso de abajo («Desierto de las Cenizas…», «Expedición de…») ya no tapa los botones E y 🌀; sube por encima de los controles (B-36).
- Celular, mazmorra: la tira de fases (? ? ?) ya no se monta sobre «Grimorio» (B-36).
- Un consejo abierto se esconde mientras hay enemigos cerca, y «Agricultura» se esconde dentro de la mazmorra; vuelve después (B-34).
- Tutorial en el celular: 🕹 y 💾 están «en la columna de la derecha» (decía «arriba a la derecha»).
- Charcos de veneno: más oscuros y con burbujas que suben; antes parecían pasto.
- Visor de animaciones: «Comparar con el dibujo viejo» en edificios explica que ese dibujo se borró, en vez de un bloque gris (B-25).

## Build 17 · 2.0.0-beta6-navidad14 (18 dic 2026)
- Textos con teclas viejas (B-35): la ayuda de la mazmorra decía «Q/R poderes» y ahora muestra las teclas reales (K/L de fábrica, o las que pongas); la ayuda táctil dice «botones redondos de la derecha»; la ayuda del mando ya no dice «(Q y R)»; el creador de personaje dice «Poder básico» (con traducción al inglés).

## Build 16 · 2.0.0-beta6-navidad13 (18 dic 2026)
- **Tutorial:** mostraba teclas equivocadas: «o pulsa B» para Construir (la B se quitó antes a propósito) y «Espacio» para atacar (con P1, Espacio esquiva). Ahora muestra la tecla real de «Controles»: Esc para abrir el Libro y J para atacar, y cambia si el jugador las reasigna.
- **Consejos:** ya no aparecen en plena pelea (enemigos a menos de 10 casillas) y «Agricultura» no sale dentro de las mazmorras. En el celular, el consejo espera a que salgas de un edificio (tapaba la barra del interior).
- **Pruebas:** `tSolapes.js` busca paneles que se pisan en 6 estados del juego y 3 tamaños de pantalla: 0 choques.

## Build 15 · 2.0.0-beta6-navidad12 (18 dic 2026)
- **Interiores:** «Primeros pasos» ya no tapa el nombre del lugar y, en PC, los avisos flotantes salen arriba en vez de encima de la barra con «Salir».
- **Pruebas:** `tMundos.js` (los 7 mundos abiertos). Se probó cerrar el juego dentro de una mazmorra o un mundo abierto: al volver, la partida carga en el pueblo con el oro guardado.

## Build 14 · 2.0.0-beta6-navidad11 (18 dic 2026)
- **Al caer en una mazmorra o cueva** sale una tarjeta clara «💀 Caíste» que dice qué pasó (vuelves malherido y sin el botín) y da un consejo (esquivar y pociones). Antes solo llegaba un aviso a la campanita y se perdía entre los demás.
- **Celular:** mientras hay un consejo abierto se esconde «Primeros pasos», que quedaba debajo y se tapaban.

## Build 13 · 2.0.0-beta6-navidad10 (18 dic 2026)
- **Mazmorras y cuevas:** si un enemigo (que no sea fantasma) queda dentro de un muro, por una aparición o un empujón, pasa a la casilla libre más cercana. Antes podía quedar ahí y la fase no se podía terminar (B-30).

## Build 12 · 2.0.0-beta6-navidad9 (18 dic 2026)
- **Arte:** la bandera roja de la derecha del Mercado ahora ondea (B-17); al Molino ya no le quedan puntitos dorados sueltos de las aspas (B-16).
- **Sonido:** «Recolectar todo» suena como una cascada corta de monedas (antes sonaban todas a la vez y saturaba con muchos edificios).
- **Pruebas:** `tVentanas.js` abre la votación con un edificio: 54 de 54 (B-08 no era un bug del juego).

## Build 11 · 2.0.0-beta6-navidad8 (18 dic 2026)
- **Tutorial arreglado:** 4 de los 12 pasos resaltaban botones que ya no existen desde que los menús pasaron al Libro (Construir, Aldeanos, velocidad ×2). Ahora el tutorial te lleva por el Libro paso a paso (Libro → pestaña → apartado → estructura → Construir).
- Si una ventana o el Libro tapan lo que hay que tocar, brilla su ✕ para cerrarlo. «Controlar» y «Soltar» a P1 resaltan el botón correcto. Al construir la Biblioteca se resalta «Colocar».
- Con el Libro abierto, la caja del tutorial se ve encima y se aparta de lo que brilla (antes quedaba escondida o tapaba el botón «Construir» en el celular).
- Prueba nueva: `pruebas/tTutorial.js` (hace el tutorial completo tocando solo lo que brilla, en PC y en celular).

## Build 10 · 2.0.0-beta6-navidad7 (18 dic 2026)
- **Combate:** «hit-stop», una pausa cortísima al golpear fuerte o al matar, para que el golpe se sienta (se apaga con «Temblor: no» o «Animaciones: Mínimas»).
- **Balance de las primeras mazmorras de 20 pisos:** el +30 % de vida extra de los monstruos ahora crece de a poco (0 % en la mazmorra 1, completo desde la 10) y el jefe de las mazmorras 1 a 4 tiene un poco menos de vida (80 % en la 1). Motivo: con el equipo inicial, un jugador robot nunca le sacaba más del 30 % al Rey Esqueleto.
- **Arte:** caravana con la carreta y el caballo de las hojas; ovejas y cabras en el establo; charcos de veneno con textura; barriles, lápidas, braseros, carretas y estalagmitas de cueva con arte nuevo.
- **Herramienta:** `tools/insertar_anim.py` ya no puede borrar código ajeno (marca de fin y control). Prueba nueva: `tCombate.js`.

## Build 9 · 2.0.0-beta6-navidad6 (18 dic 2026)
- **Partidas dañadas:** si una ranura está dañada y empiezas otra partida encima, los datos dañados se copian antes (en las copias de seguridad y en `dreamtown-danada-N`). Una partida que no se puede abrir ya no traba el juego: vuelve al inicio con un aviso y no se toca la ranura. Opciones dañadas vuelven a las de fábrica.
- **Pantalla de inicio:** versión, aviso de «BETA» y botón «🐞 Reportar un error». La versión del juego ahora la pone `publicar.sh` sola (antes decía navidad2).
- **Enemigos de cueva:** rodean paredes y esquinas para llegar al jugador en vez de quedarse empujando el muro.
- **Interfaz:** el aviso de criatura nueva ya no tapa el botón de la Mesa de trabajo; a 390 px el Grimorio y la lista de aldeanos se leen completos.
- Pruebas nuevas: `tDanada.js` y `tAtascados.js`.

## Build 8 · app 4 (18 dic 2026)
- Para reducir los avisos falsos de virus: la app ya no descarga ni reemplaza su propio .exe (el juego se sigue actualizando solo) y el .exe ya no va despojado de símbolos. Datos del programa: versión 0.4.0.
- Nueva descarga en .zip: `descargas/Grimvalley.zip`.
- El juego no cambió respecto del build 7.

## Build 7 · 2.0.0-beta6-navidad5 (17 dic 2026)
- **Mazmorras y cuevas con arte nuevo:** piso de losas y muros de piedra de la hoja 4, teñidos con el color de cada tema (piedra, fuego, hielo, cripta, telarañas, mina, abismo).
- Antorchas en las paredes con luz que titila, 16 vetas de mineral con su dibujo (cobre, plata, esmeralda, diamante…), cofres chicos y grandes (cerrados y abiertos), escalera, agua y lava con textura en movimiento.
- Rocas, cristales y setas de las cuevas con el arte de las hojas.
- Siguen viejos: telarañas y charcos de veneno, el resto de la decoración de cueva y las vetas de los mundos abiertos.

## Build 6 · 2.0.0-beta6-navidad4 (17 dic 2026)
- **Arte viejo borrado y reemplazado:** todo lo visible del pueblo usa ahora el arte de las hojas de referencia.
  - 153 edificios sin dibujo propio usan variantes (techo recoloreado, recolor o cartel con ícono). Se borraron los dibujos viejos de edificios (~34 KB de código).
  - 67 enemigos y animales sin diseño propio son variantes (recolor o escala) de criaturas de las hojas.
  - El P1: cada una de las 28 clases tiene personaje (hoja 7). Aldeanos, niños, vecinos con oficio, tendero y el Errante usan la hoja 2 y la hoja 1.
  - 233 íconos de objetos, armas, minerales y herramientas derivados de las hojas.
  - Suelos (pasto, agua, montaña), caminos, puentes y la flora del pueblo con texturas de las hojas 4 y 5.
- Borrados también: `drawPersonOld`, `drawWiz`, `drawAvatarChibi`, el cuerpo de `icoDraw`, `docs/disenos/`, las hojas de diseños viejas y sus scripts. Catálogo nuevo en `docs/catalogo/`.
- **Arreglo:** el arte podía no cargar si se leía antes de que terminara de cargar la página (B-26).
- **Sigue viejo:** piso y paredes de la mazmorra, cofres, efectos y algunos dibujos sueltos (B-21, B-22).
- El HTML pesa 6.4 MB.

## Build 5 · 2.0.0-beta6-navidad3 (17 dic 2026)
- La app de Windows abre con una portada sencilla: emblema, título, castillo, Rey, ojo, zorro, goblin, murciélago animado, barra de carga, aviso de beta y versión. Precarga el juego y entra sola; con una tecla o un clic se salta.
- El .exe ahora tiene ícono propio y datos del programa (nombre Grimvalley, versión 0.3.0). Sigue SIN firma digital.
- La app pasa a la versión 3 (las instaladas se actualizan solas). `publicar.sh` ahora mete en el .exe el juego más reciente.
- Prueba nueva: `pruebas/tPortada.js`.

## 2.0.0-beta6-navidad2 (build 4), 17 de diciembre de 2026
- **Arte nuevo en el juego:** se integraron los diseños de referencia del usuario: 13 jefes, 19 enemigos, 13 animales, 19 edificios (más 10 que reusan uno de ellos), 3 árboles y 14 objetos del mundo. Estado y lista completa en ANIMATIONS.md.
- **Sistema de animaciones (GVANIM):**
  - Criaturas: estados conectados al combate real (preparación, golpe, daño, aturdido, muerte, aparición, alerta, caminar y correr). Hay 13 familias, cada una con su propio movimiento por partes: piernas, alas, brazos, capa y patas.
  - Edificios: las banderas y las aspas son piezas que se mueven de verdad. Además hay humo, fuego, chispas, vapor, runas, portal, ventanas encendidas de noche, sombra que sigue al sol y rebote al subir de nivel.
  - Árboles: se doblan desde la base con el viento y el roble suelta hojas.
- **Visor de animaciones:** Configuración → Gráficos. Sirve para revisar cada entidad, animación, dirección, velocidad, nivel, día o noche y hitboxes, y para compararla con el dibujo viejo.
- **Opción nueva:** «Animaciones: Completas / Reducidas / Mínimas».
- **Peso:** el HTML pasó de 2.3 a 3.3 MB por el arte, ya reducido a paleta de 256 colores.
- **Herramientas:** `tools/recortar_referencias.py`, `tools/construir_arte.py` e `tools/insertar_anim.py`. Pruebas nuevas: `tAnim` y `tTiras`.

## 2.0.0-beta6-navidad1 (build 3), 17 de diciembre de 2026
- **Interfaz:**
  - La barra de arriba ahora cabe en pantallas de 1280 y 1366 px. Antes, el control de velocidad quedaba fuera de la pantalla.
  - El resaltado del tutorial ya no queda encima de las ventanas.
  - Se ven como máximo 2 avisos a la derecha y 3 abajo.
  - Mithril aparece con su nombre en la Mesa de trabajo.
  - «Pico/Hacha de mítico» pasó a llamarse «Pico/Hacha de mithril».
- **Dibujo:**
  - El Errante, los personajes de la historia, las tiendas, los monumentos y los animales respetan la profundidad: ya no se dibujan encima o debajo de los demás sin razón.
- **Arte reemplazable (para el equipo de arte):**
  - Ahora un PNG puede reemplazar el dibujo de enemigos, jefes, animales, edificios y árboles, sin tocar las mecánicas.
  - Se incluyen `ASSET_MANIFEST.md`, `arte/arte.json` y `tools/empaquetar_arte.py`.
  - Esta versión no trae arte nuevo, así que el juego se ve igual.
- **Pruebas nuevas:** `tMecanicas`, `tVentanas`, `tOrden`, `tArte`, `tAudit` y `tManifest`.

## 2.0.0-beta6-avance2 (build 2), 17 de diciembre de 2026
- **Menos lag:**
  - el ritmo de cuadros va parejo en monitores de 75, 120 y 144 Hz;
  - la resolución interna se ajusta sola, con un tope;
  - las luces y la niebla se guardan en caché.
- **FPS:** las opciones son 30, 60, 120, «Monitor» (la nueva por defecto) e «Ilimitado» (solo en la app de Windows).
- **App de Windows:** también se actualiza a sí misma.

## 2.0.0-beta6-avance1 (build 1)
- Es la versión recuperada del usuario después del reinicio del contenedor del 16 de diciembre.
- Primera versión de la app de Windows, con copias de las partidas en disco y actualización automática.
