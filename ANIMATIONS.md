# Animaciones de Grimvalley — estado real

Última actualización: 17 de diciembre de 2026 (build 4).

Este archivo dice qué está animado, cómo, qué no, y qué arte falta. Si algo no figura como «funciona», no está hecho.

## Cómo funciona

- **Arte:** las 7 hojas de referencia que mandaste están en `arte/referencias/`, sin tocar.
  - `tools/recortar_referencias.py` detecta cada dibujo por su contorno (no supone una cuadrícula pareja) y lo guarda en `arte/recortes/<hoja>/<fila>_<col>.png`. Para revisar el corte hay una hoja de control: `arte/recortes/<hoja>_control.png`.
  - `tools/construir_arte.py` asigna cada recorte a una clave del juego y lo reduce con buen filtrado a 4 píxeles por píxel del mundo (3 para edificios). Después lo pasa a una paleta de 256 colores con transparencia. También separa las piezas móviles: las banderas, por color, y las aspas del molino, por sus ejes. Detecta las ventanas iluminadas y la paleta del dibujo, y escribe `arte/arte.json`.
  - `tools/empaquetar_arte.py` mete todo dentro de `grimvalley-pc.html`, que sigue siendo un solo archivo.
  - `tools/insertar_anim.py` vuelve a meter `arte/gvanim.js` (motor) y `arte/gvvisor.js` (visor) en el juego.
- **Motor (GVANIM):**
  - Dibuja con *nearest-neighbor* y con el reloj real, así que va igual a 30, 60 o 144 FPS.
  - Las partículas se reutilizan y tienen un tope según la opción de partículas: 0, 70, 180 o 360. Nada se dibuja fuera de cámara.
  - Si un recurso no cargó, se usa el dibujo viejo.
- **Opciones** (Configuración → Gráficos):
  - Calidad: Baja, Media, Alta y Ultra (ya existía).
  - Partículas.
  - Viento en árboles.
  - Temblor de pantalla: también apaga la vibración de los pasos de los jefes pesados.
  - **Animaciones** (nueva): Completas, Reducidas o Mínimas.
- **Visor de animaciones:** Configuración → Gráficos → «🎞 Abrir visor de animaciones». También se abre con `GVVISOR.open()`.
  - Elegís la categoría y la entidad. Las que tienen arte nuevo llevan ★.
  - Para criaturas: animación (quieto, caminar, correr, alerta, atacar, ataque especial, daño, aturdido, muerte, aparición) y dirección.
  - Para edificios: nivel.
  - Además: velocidad (×0.25 a ×2), día o noche, hitboxes y comparación con el dibujo viejo.

## Importante: qué tipo de animación es

Cada diseño de referencia es **un solo dibujo**: no hay fotogramas dibujados de caminar, atacar ni morir. Por eso la animación es **por partes y deformación**. Se recorta el dibujo en piezas y cada una se mueve por separado:

- piernas izquierda y derecha, o delanteras y traseras;
- brazos;
- alas;
- patas de araña;
- capa por franjas;
- cuerpo del gusano por columnas.

No es solo hacer rebotar la imagen, pero **tampoco reemplaza fotogramas dibujados a mano**. Por ejemplo, una pierna que se levanta no se dobla en la rodilla, y un brazo que ataca no cambia de pose.

Para llegar a la calidad de un juego comercial, el equipo de arte tiene que dibujar las hojas de fotogramas que están en «Qué arte falta». El motor ya las acepta: el formato está en ASSET_MANIFEST.md, con `anims` por fila.

## Criaturas

### Estados conectados al combate real

| Estado | De dónde sale (dato real del juego) | Qué se ve |
|---|---|---|
| idle | Quieto | Respira; cada familia tiene su gesto propio. |
| walk | Movimiento real, medido por cuadro | Ciclo de pasos por partes. La velocidad del paso depende de la velocidad real. |
| run | Velocidad mayor a 30 px/s | El mismo ciclo, más rápido y con el cuerpo inclinado. |
| alert | Pasa de quieto a moverse | Se estira y da un saltito (0.3 s). |
| attack: preparación | `e.cd` menor a 0.3 con el jugador al alcance. El juego pega cuando `cd` llega a 0. | Se echa atrás, se agacha y brilla en rojo. |
| attack: golpe | `e.cd` recién puesto en 1, en el mismo cuadro en que el juego aplica el daño | Se lanza hacia el jugador. |
| special (jefes) | `e.atkT` menor a 0.6 s antes del ataque especial | Se carga, se ilumina en rojo y aparece un aura en el piso. |
| hurt | `e.hit > 0` | Destello blanco, sacudida y aplastamiento. |
| stun | `e.stun`, `e.frz` o `e.frozen` | Se tambalea y le giran estrellitas encima. Ojo: hoy casi no hay efectos que aturdan, así que se ve poco. |
| death | Desaparece del mapa con `hp ≤ 0` o `dead` | Cae o se disuelve según la familia, suelta pedazos del color del dibujo y se desvanece (0.8 s, jefes 1.6 s). |
| spawn | Primera vez que se dibuja | Sale del suelo y aparece con polvo (0.5 s). |

Las colisiones y el daño no cambiaron: la animación solo lee los temporizadores. Los efectos visuales no tocan las hitboxes.

### Familias

| Familia | Movimiento propio | Usada por |
|---|---|---|
| bipedo | Piernas alternadas, balanceo del torso y respiración | Hombre-hongo, caballero oscuro, caballero espectral, Ent joven, Rey Esqueleto, El Errante |
| agil | Igual que el bípedo, pero más rápido y agachado | Goblin, kobold |
| mago | Túnica que ondea, chispas mágicas y canalización al preparar el ataque | Sectario, goblin chamán, hongo colosal |
| pesado | Pasos pesados, brazos que se balancean, polvo en cada paso y temblor (solo jefes, si está activado) | Gólem, trol del musgo, Gólem de Ceniza, Guardián de las Raíces, Custodio de las Arenas |
| espectro | Flota, la capa ondula de abajo hacia arriba y es semitransparente | Espectro, fantasma, pirata fantasma, Reina de Hielo, Necrófago Ancestral |
| limo | Se comprime y se estira, salta elástico y se deforma al caer | Limo, hongo explosivo |
| salta | Saltos con estiramiento | Sapo, conejo |
| vuela | Alas separadas del cuerpo que aletean y movimiento aéreo | Murciélago, Señor de los Murciélagos, polilla (`animal/butterfly`) |
| ave | Saltitos y picoteo | Cuervo, gallina, búho |
| arana | Las patas de cada lado se mueven coordinadas | Reina Araña |
| gusano | Ondula por columnas | Wyrm de Lava |
| ojo | Flota, gira un poco, pulsa y suelta chispas | Ojo del Abismo, Vigía del Silencio |
| cuadrupedo | Patas delanteras y traseras alternadas | Zorro, lobo, venado, ciervo, jabalí, caballo, oveja, perro, gato y Guardián del Primer Ciclo |

### Direcciones

El juego mira de costado, de arriba hacia abajo y en 3/4: solo existen izquierda y derecha, y el dibujo se voltea. Los dibujos que miran de frente no se voltean.

**Falta arte:** no hay vistas de espalda ni de frente para caminar hacia arriba o hacia abajo.

## Edificios

| Edificio | Qué se mueve | Estado |
|---|---|---|
| Molino de Viento (`mill`) | Las aspas son una pieza separada y giran de verdad; la velocidad varía con el viento | Funciona. Quedan 2 o 3 píxeles dorados sueltos junto a la torre, de donde se separaron las aspas. |
| Castillo (`castle`), Fortaleza (`fortress`), Torre de Vigía (`watchtower`), Gremio (`guildhall`), Mercado (`market`) | Las banderas de arriba son piezas separadas que ondean, cada una con su fase | Funciona. En el mercado se detectan 2 de las 3 banderas. Los estandartes grandes que cuelgan de las paredes no se mueven: no se pueden separar sin redibujar la pared de atrás. |
| Forja (`forge`), también usada para la armería y la tienda de armas | Humo de la chimenea, fuego que parpadea en la boca del horno y chispas | Funciona. **Falta:** el martillo que golpea y el metal incandescente necesitan fotogramas. |
| Fundición (`smelter`) | Humo de 2 chimeneas, fuego y chispas | Funciona |
| Laboratorio Alquímico (`alchlab`, también `alchemy`) | Vapor de colores del matraz, burbujas en la cúpula y cristal que pulsa | Funciona. **Falta:** líquidos que se muevan dentro de los frascos, porque están en el dibujo fijo. |
| Torre de los Magos (`magetowerh`, también `magetower`) | Runas que giran alrededor, cristales que pulsan y partículas mágicas | Funciona. **Falta:** que los cristales floten despegados, porque están pegados al dibujo. |
| Portal (`portal`, también `mzportal`) | Remolino de energía, fragmentos que orbitan y brillo; se enciende con una transición si el edificio está activo | Funciona. **Falta:** una distorsión real, que necesitaría shaders; está descartada para la beta. |
| Taberna, granja, establo, herbolario y aserradero | Humo de chimenea (el aserradero también suelta aserrín) | Funciona. **Falta:** que la sierra gire; está tapada por la cerca del dibujo y no se pudo separar. |
| Capilla, obelisco y setas | Brillo que pulsa | Funciona |
| Hoguera, brasero, farol y altar | Fuego que parpadea, chispas y humo | Funciona |
| Todos los edificios con arte nuevo | Ventanas que se encienden de noche y parpadean (se detectan solas en el dibujo); sombra que gira con el sol y desaparece de noche; rebote y chispas al subir de nivel | Funciona |
| Puertas | Se abren cuando un aldeano entra o sale; esa animación ya existía | La de los aldeanos funciona. **Falta:** una puerta propia en cada dibujo nuevo, porque las puertas están pintadas cerradas. |
| Construcción | Los andamios de siempre | Ya existía. **Falta:** las etapas de construcción del arte nuevo. |
| Mecanismo de entrada del castillo | — | **No hecho:** necesita fotogramas del rastrillo o el puente. |
| Molino de agua | — | El dibujo está recortado (`extra/molino_agua`), pero **el juego no tiene ese edificio**. Cuando se agregue, la rueda se puede animar igual que las aspas. |

### Niveles de mejora

Hay un solo dibujo para todos los niveles. Las decoraciones de nivel del juego (`drawLvDeco`) se siguen dibujando encima. **Falta:** una versión del dibujo por cada nivel.

### Tamaño

Cada dibujo entra en el ancho real del edificio, para que no se pise con los vecinos. Algunos, como el molino (2 casillas de ancho), se ven chicos.

### Los otros 177 edificios

Usan el dibujo viejo, así que en el pueblo conviven los dos estilos hasta que llegue el resto del arte.

## Ambiente

| Elemento | Estado |
|---|---|
| Árboles (3 variantes con arte nuevo: pino, pino oscuro, roble) | Funciona. Se doblan desde la base con el viento y cada árbol tiene su fase y su espejo. |
| Hojas que caen del roble | Funciona, si están activadas «Vida ambiente» y las partículas. |
| Hierba, flores, agua, cascadas, reflejos, luciérnagas, niebla, lluvia y nieve | La hierba, el agua, la niebla, la lluvia, la nieve y las luciérnagas ya existían en el juego y no se tocaron. **Falta:** las cascadas y los caminos de la hoja 5, porque los suelos todavía no se pueden reemplazar (P1 del manifiesto). |
| Cofres que se abren | **No hecho:** los cofres no se pueden reemplazar todavía (íconos e interiores, P1). |
| Minerales y cristales que brillan | Solo con el arte nuevo del obelisco y las setas. **Falta:** las vetas de mineral del mapa. |
| Animaciones de destrucción y recolección | **No hecho** con el arte nuevo. Siguen las de siempre. |

Ningún efecto va sincronizado con otro: cada cosa usa una fase sacada de su id o al azar.

## Qué diseños de tus hojas ya están en el juego y cuáles no

- **En el juego:**
  - Hoja 1, jefes: 13 de 16.
  - Hoja 2: 31 de 49, entre enemigos y animales.
  - Hoja 5: 3 árboles y 14 objetos del mundo.
  - Hoja 6, edificios: 19 de 20.
  - Hoja 4: la hoguera, la cerca y el barril.
- **Recortados pero sin lugar en el juego todavía:**
  - Espíritu ciervo, cuervo jefe y gólem campana (hoja 1).
  - Conejo blanco, gallo, goblin lancero y hada (hoja 2).
  - Molino de agua (hoja 6).
  
  Se ven en el visor, en «Extras». Hacen falta enemigos o jefes nuevos para usarlos, y eso es contenido, no animación.
- **No conectados, porque el motor todavía no deja reemplazarlos:**
  - Los 14 aldeanos (hoja 2, filas 1 y 2).
  - Las 36 clases y personajes (hoja 7).
  - Los 64 objetos y armas (hoja 3).
  - Los materiales, la comida y los muebles (hoja 4).
  - Los suelos, ríos y cascadas (hoja 5, filas 3 y 4).
  - El sendero y la puerta de mazmorra (hoja 5).
  
  Los recortes ya están en `arte/recortes/`. Conectarlos es trabajo P1: hacer reemplazables el P1, los aldeanos, los íconos y los suelos.
- **Elegidos por parecido, a revisar por vos:**
  - El trol del musgo usa el gólem de musgo.
  - El hombre-hongo colosal usa el chamán hongo.
  - El kobold usa el goblin con lanza y escudo.
  - El caballero espectral usa el caballero con hacha.
  - El Ent joven usa la dríada.
  - El fantasma usa el espíritu con cráneo de ciervo.
  - El pirata fantasma usa el espíritu ahogado.
  - La mariposa usa la polilla.
  - El Guardián del Primer Ciclo usa la salamandra.
  - El Guardián de las Raíces usa el ent.
  - El Custodio de las Arenas usa la tortuga castillo.
  - El Necrófago Ancestral usa la reina espectral.
  
  Cambiar una asignación es editar una línea en `tools/construir_arte.py`.
- **Siguen con el dibujo viejo:** 54 de los 73 enemigos, 1 de los 14 jefes (Centinela de Hielo) y 12 de los 25 animales.

## Qué arte falta (para el equipo de arte)

Prioridad para la beta (lo que más se ve):

1. **Hojas de fotogramas reales** para el goblin, el esqueleto, el murciélago, el limo y el Rey Esqueleto: `idle` 4, `walk` 6, `attack` 6, `hurt` 2 y `die` 6, en el formato de ASSET_MANIFEST.md.
2. **Esqueleto, arquero esqueleto, rata y araña:** son los enemigos de la primera mazmorra y no tienen diseño nuevo.
3. **El P1 y los aldeanos con fotogramas de caminar:** hay diseños, pero el motor todavía no deja reemplazarlos.
4. **Forja:** martillo y metal incandescente, unos 4 fotogramas.
5. **Puertas de los edificios** abiertas y cerradas, unos 3 fotogramas.

Después:

- Una variante por cada nivel de mejora de los edificios.
- Las etapas de construcción.
- Los 177 edificios que faltan.
- Los suelos y el agua animada en bloques.
- Los cofres abriéndose.
- Las vetas de mineral.

## Pruebas (resultados reales)

### `pruebas/tAnim.js`

| Qué se midió | Resultado |
|---|---|
| Recursos | 91 imágenes cargadas y 101 claves (10 son alias) |
| Pueblo | 10 edificios nuevos agregados, 53 a 55 FPS, unas 175 partículas vivas |
| Mazmorra | 61 a 62 FPS |
| Muerte | Se detectó la muerte de un goblin y se reprodujo su caída |
| Carga | 52 enemigos animados a la vista: 2.9 a 3.2 ms por dibujo de la mazmorra |
| Errores | 0 errores del juego y 0 de la página |

Todo esto es en Chromium sin pantalla, con dibujo por software, así que los FPS reales en tu PC tienen que ser más altos. **Falta medirlo en tu PC.**

### `pruebas/tTiras.js`

Saca 8 cuadros de cada caso del visor para revisarlos a ojo. Se revisaron 16 casos.

- Corregido: el polvo del gólem parecía piezas sueltas y el espectro soltaba demasiadas chispas.

### Sin probar todavía

- La meta de 144 FPS a 2560×1440 en tu PC (i7-10700F con RTX 3050). Solo se puede medir allá.
- Partidas largas de más de 30 minutos con el arte nuevo.
- Celulares.
