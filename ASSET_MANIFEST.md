# ASSET_MANIFEST: recursos gráficos de Grimvalley

Este documento es para el equipo que va a hacer el arte nuevo. Dice qué hay que dibujar, de qué tamaño, cómo se arma cada hoja de sprites y dónde va el punto de origen.

Hoy **no hay imágenes en archivos**: todos los sprites se dibujan con código, píxel por píxel. Por eso se agregó al juego el sistema **GVART**, que funciona así:
- Si existe un PNG para una clave, el juego dibuja ese PNG.
- Si no existe, o todavía no termina de cargar, sigue usando el dibujo original.

Gracias a eso se puede cambiar el arte de a poco, sin tocar las mecánicas. Las medidas de este documento salen del juego mismo (`pruebas/tManifest.js`), dibujando cada sprite en 4 momentos de su animación.

## Cómo se entrega el arte

1. Pon los PNG en `arte/`; puedes usar subcarpetas.
2. Escribe una entrada por recurso en `arte/arte.json`. El formato completo está al principio de `tools/empaquetar_arte.py`. Ejemplo:
   ```json
   "enemigo/bat": {"file": "enemigos/bat.png", "fw": 16, "fh": 14, "ox": 8, "oy": 12,
                   "anims": {"idle": {"row": 0, "frames": 4, "fps": 6},
                             "walk": {"row": 1, "frames": 6, "fps": 10},
                             "hit":  {"row": 2, "frames": 2, "fps": 12}}, "flip": true}
   ```
3. Ejecuta `python3 tools/empaquetar_arte.py`. Mete los PNG dentro de `grimvalley-pc.html` y revisa que las medidas cuadren.
4. Para quitar todo el arte nuevo y volver a los dibujos originales: `python3 tools/empaquetar_arte.py --quitar`.
5. Para probar: `node pruebas/tArte.js`.

## Reglas comunes

- **Formato:** PNG RGBA con fondo transparente y sin suavizado (sin antialias hacia el fondo).
- **Escala:** 1 píxel del PNG = 1 píxel del juego. En pantalla el juego amplía todo unas 3 veces (zoom de cámara 2.6 a 3), con escalado *nearest neighbor*.
- **Hoja de sprites (spritesheet):**
  - Cada **fila** es una animación y cada **columna** un fotograma.
  - Todos los fotogramas miden `fw`×`fh`.
  - El fotograma `i` de la fila `r` está en `x = i·fw`, `y = r·fh`.
- **Origen (`ox`,`oy`):** es el píxel del fotograma que se pone sobre la posición del personaje en el mundo.
  - Personajes y criaturas: el punto entre los pies, en el suelo.
  - Edificios: el centro del borde de abajo.
  - Árboles: la base del tronco.
- **Dirección:** se dibuja **mirando a la derecha**. Si `flip` es `true`, el juego lo voltea solo cuando mira a la izquierda.
- **Sombra:** no se dibuja en el sprite si es de criatura, porque el juego ya pone una elipse de sombra. En los edificios la sombra sí va dibujada.
- **Paleta:** fantasía oscura. Contorno oscuro `#0b0910` de 1 píxel, luz desde arriba a la izquierda y fondos fríos y apagados. Los acentos cálidos (oro `#e8b84a`, fuego, ojos) se usan solo para lo importante.

## Animaciones que usa el juego hoy

| Nombre | Cuándo se reproduce |
|---|---|
| `idle` | Quieto. Es obligatoria: si falta otra animación, se usa esta. |
| `walk` | Mientras se mueve. |
| `hit` | Mientras recibe daño (`hit > 0`, unas décimas de segundo). |

Las animaciones `attack` (atacar), `die` (morir) y `special` (habilidad) **se pueden incluir en la hoja**, pero el motor todavía no las reproduce: falta conectarlas con el combate (está en PROGRESS.md como P1). Se recomienda entregarlas igual.

Cantidad de fotogramas recomendada por animación:

| Animación | Fotogramas | Cuadros por segundo |
|---|---|---|
| `idle` | 4 | 6 |
| `walk` | 6 | 10 |
| `hit` | 2 | 12 |
| `attack` | 4 a 6 | 12 |
| `die` | 6 | 10 |


## Enemigos (73)

Se dibujan en mazmorras, cuevas y mundos abiertos. La hoja lleva `idle`, `walk` y `hit`; se recomienda agregar `attack` y `die`. `flip: true`.

En la tabla, «Fotograma» es el tamaño recomendado: lo que mide hoy el dibujo, más 2 píxeles de margen por lado.

| Clave | Nombre | Mide hoy (an×al) | Fotograma `fw×fh` | Origen `ox,oy` | Función |
|---|---|---|---|---|---|
| `enemigo/bat` | Murciélago | 8×10 | 12×14 | 6,9 | Enemigo · PV 3 · daño 2 · IA swarm |
| `enemigo/rat` | Rata gigante | 8×7 | 12×12 | 6,6 | Enemigo · PV 3 · daño 2 · IA chase |
| `enemigo/spider` | Araña | 9×8 | 14×12 | 6,7 | Enemigo · PV 5 · daño 3 · IA chase |
| `enemigo/slime` | Limo | 8×7 | 12×12 | 6,6 | Enemigo · PV 6 · daño 3 · IA chase |
| `enemigo/skel` | Esqueleto | 7×11 | 12×16 | 5,11 | Enemigo · PV 9 · daño 5 · IA chase |
| `enemigo/skelarch` | Arquero esqueleto | 7×11 | 12×16 | 5,11 | Enemigo · PV 7 · daño 4 · IA ranged |
| `enemigo/ghoul` | Necrófago | 7×11 | 12×16 | 5,11 | Enemigo · PV 14 · daño 7 · IA chase |
| `enemigo/ghost` | Fantasma | 6×12 | 10×16 | 5,11 | Enemigo · PV 8 · daño 5 · IA phase |
| `enemigo/imp` | Diablillo | 8×10 | 12×14 | 6,9 | Enemigo · PV 7 · daño 5 · IA ranged |
| `enemigo/golem` | Gólem | 10×12 | 14×16 | 7,11 | Enemigo · PV 30 · daño 10 · IA chase |
| `enemigo/icewolf` | Lobo de hielo | 10×9 | 14×14 | 7,8 | Enemigo · PV 12 · daño 6 · IA charge |
| `enemigo/cultist` | Sectario | 7×12 | 12×16 | 5,12 | Enemigo · PV 10 · daño 4 · IA summon |
| `enemigo/fungus` | Hongo explosivo | 6×10 | 10×14 | 5,9 | Enemigo · PV 6 · daño 8 · IA bomb |
| `enemigo/wraith` | Espectro | 7×12 | 12×16 | 5,11 | Enemigo · PV 12 · daño 7 · IA phase |
| `enemigo/mimic` | Mímico | 8×8 | 12×12 | 6,7 | Enemigo · PV 15 · daño 8 · IA chase |
| `enemigo/goblin` | Goblin | 7×11 | 12×16 | 5,11 | Enemigo · PV 5 · daño 3 · IA chase |
| `enemigo/orc` | Orco | 9×13 | 14×18 | 6,14 | Enemigo · PV 20 · daño 8 · IA chase |
| `enemigo/bandit` | Bandido | 7×11 | 12×16 | 5,11 | Enemigo · PV 8 · daño 4 · IA ranged |
| `enemigo/knightd` | Caballero oscuro | 8×11 | 12×16 | 6,11 | Enemigo · PV 26 · daño 9 · IA chase |
| `enemigo/zombie` | Esqueleto poseído | 24×32 | 28×36 | 14,26 | Enemigo · PV 15 · daño 7 · IA chase |
| `enemigo/skelwar` | Esqueleto guerrero | 8×11 | 12×16 | 6,11 | Enemigo · PV 13 · daño 6 · IA chase |
| `enemigo/cultmage` | Mago sectario | 7×12 | 12×16 | 5,12 | Enemigo · PV 11 · daño 5 · IA ranged |
| `enemigo/shroomman` | Hombre-hongo | 7×11 | 12×16 | 5,11 | Enemigo · PV 12 · daño 5 · IA chase |
| `enemigo/kobold` | Kobold | 7×14 | 12×18 | 5,14 | Enemigo · PV 6 · daño 3 · IA chase |
| `enemigo/troll` | Trol de las cavernas | 9×14 | 14×18 | 6,14 | Enemigo · PV 34 · daño 11 · IA chase |
| `enemigo/mummy` | Momia | 7×10 | 12×14 | 5,10 | Enemigo · PV 16 · daño 6 · IA chase |
| `enemigo/werewolf` | Hombre lobo | 7×12 | 12×16 | 5,12 | Enemigo · PV 22 · daño 9 · IA charge |
| `enemigo/minotaur` | Minotauro | 11×15 | 16×20 | 6,15 | Enemigo · PV 40 · daño 13 · IA charge |
| `enemigo/lich` | Lich menor | 7×12 | 12×16 | 5,12 | Enemigo · PV 18 · daño 7 · IA ranged |
| `enemigo/bloodmage` | Brujo de sangre | 7×12 | 12×16 | 5,12 | Enemigo · PV 14 · daño 6 · IA summon |
| `enemigo/darkelf` | Arquero élfico oscuro | 7×11 | 12×16 | 5,11 | Enemigo · PV 11 · daño 6 · IA ranged |
| `enemigo/ghostpirate` | Pirata fantasma | 24×32 | 28×36 | 14,26 | Enemigo · PV 14 · daño 7 · IA phase |
| `enemigo/barbarian` | Bárbaro | 11×15 | 16×20 | 6,15 | Enemigo · PV 26 · daño 10 · IA chase |
| `enemigo/specknight` | Caballero espectral | 8×11 | 12×16 | 6,11 | Enemigo · PV 28 · daño 9 · IA phase |
| `enemigo/swampwitch` | Bruja del pantano | 7×13 | 12×18 | 5,13 | Enemigo · PV 12 · daño 6 · IA ranged |
| `enemigo/toad` | Sapo venenoso | 6×6 | 10×10 | 5,6 | Enemigo · PV 7 · daño 4 · IA chase |
| `enemigo/scorpion` | Escorpión | 6×6 | 10×10 | 5,6 | Enemigo · PV 9 · daño 5 · IA chase |
| `enemigo/snake` | Serpiente | 7×5 | 12×10 | 5,5 | Enemigo · PV 6 · daño 4 · IA chase |
| `enemigo/crow` | Cuervo maldito | 6×7 | 10×12 | 5,7 | Enemigo · PV 4 · daño 3 · IA swarm |
| `enemigo/rockworm` | Gusano de roca | 7×6 | 12×10 | 5,6 | Enemigo · PV 28 · daño 9 · IA chase |
| `enemigo/treant` | Ent joven | 6×10 | 10×14 | 5,10 | Enemigo · PV 30 · daño 8 · IA chase |
| `enemigo/fireel` | Elemental de fuego | 4×8 | 8×12 | 4,8 | Enemigo · PV 14 · daño 6 · IA ranged |
| `enemigo/iceel` | Elemental de hielo | 4×8 | 8×12 | 4,8 | Enemigo · PV 16 · daño 6 · IA ranged |
| `enemigo/gargoyle` | Gárgola | 7×9 | 12×14 | 5,9 | Enemigo · PV 20 · daño 7 · IA charge |
| `enemigo/harpy` | Arpía | 6×9 | 10×14 | 5,9 | Enemigo · PV 9 · daño 5 · IA swarm |
| `enemigo/crab` | Cangrejo gigante | 8×7 | 12×12 | 6,7 | Enemigo · PV 24 · daño 8 · IA chase |
| `enemigo/vv_gobsham` | Goblin chamán | 10×24 | 14×28 | 4,25 | Enemigo · PV 6.5 · daño 3.3 · IA ranged |
| `enemigo/vv_trolmus` | Trol del musgo | 9×27 | 14×32 | 6,28 | Enemigo · PV 37.4 · daño 11 · IA chase |
| `enemigo/vv_aratej` | Araña tejedora | 8×6 | 12×10 | 6,6 | Enemigo · PV 7 · daño 3.6 · IA chase |
| `enemigo/vv_bandarq` | Bandido arquero | 9×23 | 14×28 | 6,24 | Enemigo · PV 8.8 · daño 4.4 · IA ranged |
| `enemigo/vv_cuertor` | Cuervo de tormenta | 11×7 | 16×12 | 7,7 | Enemigo · PV 5.2 · daño 3.6 · IA swarm |
| `enemigo/vv_escoro` | Escorpión dorado | 7×7 | 12×12 | 5,7 | Enemigo · PV 13.5 · daño 6.5 · IA chase |
| `enemigo/vv_faraon` | Momia faraón | 9×25 | 14×30 | 6,26 | Enemigo · PV 30.4 · daño 7.2 · IA summon |
| `enemigo/vv_gustit` | Gusano titánico | 14×11 | 18×16 | 8,11 | Enemigo · PV 58.8 · daño 12.6 · IA chase |
| `enemigo/vv_bandoas` | Bandido del oasis | 10×14 | 14×18 | 6,15 | Enemigo · PV 10.4 · daño 4.8 · IA charge |
| `enemigo/vv_barbdun` | Bárbaro de las dunas | 15×31 | 20×36 | 9,32 | Enemigo · PV 39 · daño 13.5 · IA chase |
| `enemigo/vv_saptox` | Sapo tóxico | 5×10 | 10×14 | 4,6 | Enemigo · PV 9.8 · daño 4.8 · IA ranged |
| `enemigo/vv_brujanc` | Bruja anciana | 13×28 | 18×32 | 8,29 | Enemigo · PV 21.6 · daño 7.5 · IA summon |
| `enemigo/vv_zombhin` | Zombi hinchado | 22×29 | 26×34 | 13,25 | Enemigo · PV 24 · daño 9.1 · IA chase |
| `enemigo/vv_hongcol` | Hongo colosal | 9×35 | 14×40 | 6,36 | Enemigo · PV 25.2 · daño 6.8 · IA chase |
| `enemigo/vv_serpcie` | Serpiente de ciénaga | 7×4 | 12×8 | 5,5 | Enemigo · PV 7.8 · daño 5 · IA chase |
| `enemigo/vv_loboalf` | Lobo alfa de escarcha | 10×10 | 14×14 | 7,9 | Enemigo · PV 21.6 · daño 8.1 · IA charge |
| `enemigo/vv_yeti` | Yeti | 11×15 | 16×20 | 7,12 | Enemigo · PV 48 · daño 13 · IA chase |
| `enemigo/vv_cabhel` | Caballero helado | 12×8 | 16×12 | 8,9 | Enemigo · PV 44.2 · daño 11.7 · IA chase |
| `enemigo/vv_espvent` | Espectro de ventisca | 11×15 | 16×20 | 7,12 | Enemigo · PV 16.8 · daño 8.8 · IA ranged |
| `enemigo/vv_lobblan` | Hombre lobo blanco | 7×15 | 12×20 | 5,17 | Enemigo · PV 35.2 · daño 12.2 · IA charge |
| `enemigo/vv_diabinf` | Diablillo infernal | 6×13 | 10×18 | 5,13 | Enemigo · PV 10.5 · daño 6.5 · IA ranged |
| `enemigo/vv_orcmag` | Orco de magma | 7×32 | 12×36 | 5,33 | Enemigo · PV 34 · daño 10.8 · IA chase |
| `enemigo/vv_minign` | Minotauro ígneo | 15×31 | 20×36 | 9,32 | Enemigo · PV 76 · daño 18.2 · IA charge |
| `enemigo/vv_elelav` | Elemental de lava | 6×14 | 10×18 | 5,14 | Enemigo · PV 25.2 · daño 8.1 · IA ranged |
| `enemigo/vv_magsan` | Mago de sangre mayor | 9×25 | 14×30 | 6,26 | Enemigo · PV 22.4 · daño 8.4 · IA ranged |
| `enemigo/z_bark` | Alimaña de corteza | 7×7 | 12×12 | 6,6 | Enemigo · PV 7 · daño 3 · IA chase |
| `enemigo/z_res` | Residuo de obra | 5×11 | 10×16 | 4,10 | Enemigo · PV 16 · daño 7 · IA phase |

## Jefes (14)

Se recomienda que la hoja lleve también `attack`, `special` (uno por cada ataque de la columna) y `die`. Los jefes `zb_*` son de las zonas de la historia anterior y siguen en el código.

En la tabla, «Fotograma» es el tamaño recomendado: lo que mide hoy el dibujo, más 2 píxeles de margen por lado.

| Clave | Nombre | Mide hoy (an×al) | Fotograma `fw×fh` | Origen `ox,oy` | Función |
|---|---|---|---|---|---|
| `jefe/rey` | Rey Esqueleto | 24×47 | 28×52 | 12,44 | Jefe · PV 60 · daño 8 · ataques ring, summon, charge |
| `jefe/arana` | Reina Araña | 34×26 | 38×30 | 19,23 | Jefe · PV 55 · daño 7 · ataques webfan, summon, charge |
| `jefe/golem` | Gólem de Ceniza | 32×39 | 36×44 | 18,36 | Jefe · PV 90 · daño 12 · ataques slam, rocks, slam, ring |
| `jefe/murcielago` | Señor de los Murciélagos | 44×32 | 48×36 | 24,29 | Jefe · PV 50 · daño 7 · ataques charge, summon, ring |
| `jefe/necro` | Necrófago Ancestral | 24×38 | 28×42 | 14,35 | Jefe · PV 70 · daño 9 · ataques pools, summon, charge |
| `jefe/wyrm` | Wyrm de Lava | 46×23 | 50×28 | 36,20 | Jefe · PV 85 · daño 10 · ataques breath, lavapools, ring |
| `jefe/hielo` | Reina de Hielo | 20×45 | 24×50 | 12,42 | Jefe · PV 70 · daño 8 · ataques spiral, nova, webfan |
| `jefe/ojo` | Ojo del Abismo | 34×37 | 38×42 | 18,34 | Jefe · PV 80 · daño 9 · ataques spiral, teleport, ring |
| `jefe/zb_raiz` | Guardián de las Raíces | 24×38 | 28×42 | 14,35 | Jefe · PV 70 · daño 6 · ataques pools, summon, charge |
| `jefe/zb_hielo` | Centinela de Hielo | 20×45 | 24×50 | 12,42 | Jefe · PV 70 · daño 8 · ataques spiral, nova, webfan |
| `jefe/zb_arena` | Custodio de las Arenas | 32×39 | 36×44 | 18,36 | Jefe · PV 90 · daño 12 · ataques slam, rocks, slam, ring |
| `jefe/zb_vigia` | Vigía del Silencio | 34×37 | 38×42 | 18,34 | Jefe · PV 80 · daño 9 · ataques spiral, teleport, ring |
| `jefe/zb_ciclo` | Guardián del Primer Ciclo | 46×23 | 50×28 | 36,20 | Jefe · PV 85 · daño 10 · ataques breath, lavapools, ring |
| `jefe/zb_rey` | El Errante | 21×28 | 26×32 | 12,27 | Jefe · PV 60 · daño 8 · ataques charge, webfan, charge, ring |

## Animales (25)

La hoja lleva `idle` y `walk`. El pez (`fish`) se dibuja aparte, en el agua, y todavía no se puede reemplazar.

En la tabla, «Fotograma» es el tamaño recomendado: lo que mide hoy el dibujo, más 2 píxeles de margen por lado.

| Clave | Nombre | Mide hoy (an×al) | Fotograma `fw×fh` | Origen `ox,oy` | Función |
|---|---|---|---|---|---|
| `animal/deer` | Ciervo | 17×14 | 22×18 | 9,13 | Fauna del pueblo y mundos |
| `animal/boar` | Jabalí | 19×14 | 24×18 | 10,13 | Fauna del pueblo y mundos |
| `animal/rabbit` | Conejo | 10×14 | 14×18 | 6,13 | Fauna del pueblo y mundos |
| `animal/goat` | Cabra | 14×14 | 18×18 | 8,13 | Fauna del pueblo y mundos |
| `animal/wolf` | Lobo | 17×13 | 22×18 | 10,13 | Fauna del pueblo y mundos |
| `animal/dog` | Perro | 13×12 | 18×16 | 8,12 | Fauna del pueblo y mundos |
| `animal/cat` | Gato | 13×12 | 18×16 | 8,12 | Fauna del pueblo y mundos |
| `animal/horse` | Caballo | 17×18 | 22×22 | 9,18 | Fauna del pueblo y mundos |
| `animal/chicken` | Gallina | 10×10 | 14×14 | 7,10 | Fauna del pueblo y mundos |
| `animal/fox` | Zorro | 19×12 | 24×16 | 12,11 | Fauna del pueblo y mundos |
| `animal/stag` | Venado | 19×23 | 24×28 | 9,22 | Fauna del pueblo y mundos |
| `animal/bear` | Oso | 20×18 | 24×22 | 10,17 | Fauna del pueblo y mundos |
| `animal/squirrel` | Ardilla | 13×13 | 18×18 | 9,12 | Fauna del pueblo y mundos |
| `animal/hedgehog` | Erizo | 12×9 | 16×14 | 8,8 | Fauna del pueblo y mundos |
| `animal/badger` | Tejón | 15×10 | 20×14 | 8,9 | Fauna del pueblo y mundos |
| `animal/owl` | Búho | 12×14 | 16×18 | 8,13 | Fauna del pueblo y mundos |
| `animal/duck` | Pato | 14×12 | 18×16 | 8,11 | Fauna del pueblo y mundos |
| `animal/frog` | Rana | 12×8 | 16×12 | 8,7 | Fauna del pueblo y mundos |
| `animal/turtle` | Tortuga | 13×8 | 18×12 | 8,7 | Fauna del pueblo y mundos |
| `animal/lynx` | Lince | 15×17 | 20×22 | 9,16 | Fauna del pueblo y mundos |
| `animal/moose` | Alce | 21×26 | 26×30 | 10,25 | Fauna del pueblo y mundos |
| `animal/bison` | Bisonte | 18×17 | 22×22 | 10,16 | Fauna del pueblo y mundos |
| `animal/sheep` | Oveja | 14×13 | 18×18 | 8,12 | Fauna del pueblo y mundos |
| `animal/pig` | Cerdo | 14×10 | 18×14 | 8,9 | Fauna del pueblo y mundos |
| `animal/butterfly` | Mariposa | 12×15 | 16×20 | 8,14 | Fauna del pueblo y mundos |

## Edificios (197)

El tamaño tiene que ser **exacto**: el edificio ocupa su huella de casillas (16 px cada una) más 16 px de techo. Se puede entregar uno por nivel visual con la clave `edif/<tipo>_<nivel>`:
- niveles 1 a 4 para todos los edificios;
- niveles 1 a 10 para `hall` (la Sala del Tributo).

Si solo existe `edif/<tipo>`, ese se usa para todos los niveles. Una sola fila, `idle`, de 1 fotograma; el humo, la luz y el fuego los pone el motor.

| Clave | Nombre | Tamaño exacto | Origen `ox,oy` | Función |
|---|---|---|---|---|
| `edif/hall` | Sala del Tributo | 64×80 | 32,80 | Edificio · categoría hall · ocupa 4x4 casillas |
| `edif/market` | Mercado Negro | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/tavern` | Taberna del Cuervo | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/potion` | Tienda de Pociones | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/forge` | Forja Infernal | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/armory` | Armería Negra | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/arena` | Coliseo de Sangre | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/crypt` | Cripta de Diezmos | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/alchemy` | Torre de Alquimia | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/mine` | Mina de la Montaña | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/port` | Puerto del Río Mineral | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/navalport` | Puerto Naval | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/library` | Biblioteca Prohibida | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/carriage` | Mercado de Carruajes | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/portal` | Portal Interdimensional | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/bank` | Banco de las Sombras | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/casino` | Casino del Dragón | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/observatory` | Observatorio | 32×48 | 16,48 | Edificio · categoría res · ocupa 2x2 casillas |
| `edif/castle` | Castillo del Líder | 96×96 | 48,96 | Edificio · categoría prod · ocupa 6x5 casillas |
| `edif/farm` | Granja Lunar | 64×64 | 32,64 | Edificio · categoría food · ocupa 4x3 casillas |
| `edif/hunt` | Cabaña de Caza | 48×48 | 24,48 | Edificio · categoría food · ocupa 3x2 casillas |
| `edif/stall` | Tienda de Alimentos Rápidos | 32×48 | 16,48 | Edificio · categoría food · ocupa 2x2 casillas |
| `edif/well` | Pozo | 32×48 | 16,48 | Edificio · categoría food · ocupa 2x2 casillas |
| `edif/smokehouse` | Ahumadero | 48×48 | 24,48 | Edificio · categoría food · ocupa 3x2 casillas |
| `edif/fish` | Pescadería del Río | 48×64 | 24,64 | Edificio · categoría food · ocupa 3x3 casillas |
| `edif/ranch` | Establo Ganadero | 64×64 | 32,64 | Edificio · categoría food · ocupa 4x3 casillas |
| `edif/bar` | Bar La Última Copa | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/butcher` | Carnicería | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/music` | Tienda de Música | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/restaurant` | Restaurante Nocturno | 64×64 | 32,64 | Edificio · categoría shop · ocupa 4x3 casillas |
| `edif/fastfood` | Freiduría | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/carpenter` | Carpintería | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/seeds` | Tienda de Semillas | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/toolfarm` | Herramientas de Agricultura | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/toolhunt` | Herramientas de Caza | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/toolfish` | Herramientas de Pesca | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/granary` | Granero | 48×64 | 24,64 | Edificio · categoría food · ocupa 3x3 casillas |
| `edif/house` | Casa de Barro | 32×48 | 16,48 | Edificio · categoría home · ocupa 2x2 casillas |
| `edif/villa` | Casa de Piedra | 48×48 | 24,48 | Edificio · categoría home · ocupa 3x2 casillas |
| `edif/mansion` | Mansión Espeluznante | 64×64 | 32,64 | Edificio · categoría home · ocupa 4x3 casillas |
| `edif/lab` | Gabinete del Sabio | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/watchtower` | Torre de Vigía | 32×48 | 16,48 | Edificio · categoría def · ocupa 2x2 casillas |
| `edif/guardpost` | Puesto de Guardia | 32×48 | 16,48 | Edificio · categoría def · ocupa 2x2 casillas |
| `edif/arcanum` | Taller Arcano | 48×64 | 24,64 | Edificio · categoría mil · ocupa 3x3 casillas |
| `edif/cemetery` | Cementerio | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/school` | Colegio | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/chapel` | Capilla de las Velas | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/hospital` | Hospital Mayor | 64×64 | 32,64 | Edificio · categoría civ · ocupa 4x3 casillas |
| `edif/barracks` | Cuartel General | 64×64 | 32,64 | Edificio · categoría def · ocupa 4x3 casillas |
| `edif/pool` | Piscina Municipal | 64×64 | 32,64 | Edificio · categoría civ · ocupa 4x3 casillas |
| `edif/airbase` | Fuerza Aérea Militar | 64×64 | 32,64 | Edificio · categoría civ · ocupa 4x3 casillas |
| `edif/lamp` | Farola Ámbar | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/grave` | Tumba | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/tree` | Árbol Espectral | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/garden` | Jardín de Rosas Negras | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/fountain` | Fuente Arcana | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/rod` | Pararrayos | 16×32 | 8,32 | Edificio · categoría civ · ocupa 1x1 casillas |
| `edif/mason` | Gremio de Albañiles | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/woodcut` | Leñería | 48×48 | 24,48 | Edificio · categoría mat · ocupa 3x2 casillas |
| `edif/greenhouse` | Invernadero | 64×64 | 32,64 | Edificio · categoría food · ocupa 4x3 casillas |
| `edif/augur` | Torre del Augur | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/toolwood` | Herramientas de Leñador | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/bench` | Banco de Piedra | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/pumpkin` | Farol de Calabaza | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/banner` | Estandarte de la Ciudad | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/bush` | Arbusto Sombrío | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/fence` | Cerca de Madera | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/barrel` | Barriles | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/scare` | Espantapájaros | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/bonfire` | Hoguera | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/skull` | Calavera en Pica | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/cage` | Jaula de Cuervos | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/shrooms` | Setas Brillantes | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/cauldron` | Caldero Burbujeante | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/gargoyle` | Gárgola | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/crystal` | Cristal Flotante | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/obelisk` | Obelisco Rúnico | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/altar` | Altar de Velas | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/wishwell` | Pozo de los Deseos | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/ruin` | Columnas en Ruinas | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/arch` | Arco de Piedra | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/bellt` | Campanario de las Ánimas | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/statue` | Estatua del Líder | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/quarry` | Cantera | 48×48 | 24,48 | Edificio · categoría mat · ocupa 3x2 casillas |
| `edif/ironmine` | Mina de Hierro | 48×64 | 24,64 | Edificio · categoría mat · ocupa 3x3 casillas |
| `edif/pawnshop` | Casa de Empeños | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/jeweler` | Joyería de Ónice | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/mint` | Ceca Real | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/guildhall` | Gremio de Mercaderes | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/dragonlair` | Guarida del Dragón Dorado | 64×80 | 32,80 | Edificio · categoría prod · ocupa 4x4 casillas |
| `edif/astralbank` | Tesoro Astral | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/obsidian` | Ciudadela de Obsidiana | 64×80 | 32,80 | Edificio · categoría prod · ocupa 4x4 casillas |
| `edif/orchard` | Huerto de Manzanas Negras | 64×64 | 32,64 | Edificio · categoría food · ocupa 4x3 casillas |
| `edif/apiary` | Colmenar de Abejas Grises | 32×48 | 16,48 | Edificio · categoría food · ocupa 2x2 casillas |
| `edif/mushroom` | Cueva de Hongos | 48×64 | 24,64 | Edificio · categoría food · ocupa 3x3 casillas |
| `edif/bakery` | Horno del Panadero | 48×64 | 24,64 | Edificio · categoría food · ocupa 3x3 casillas |
| `edif/vineyard` | Viñedo Sangriento | 64×64 | 32,64 | Edificio · categoría food · ocupa 4x3 casillas |
| `edif/tailor` | Sastrería Fúnebre | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/herbalist` | Herbolario | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/inn` | Posada del Viajero | 64×64 | 32,64 | Edificio · categoría shop · ocupa 4x3 casillas |
| `edif/perfumery` | Perfumería de Humo | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/auction` | Casa de Subastas | 64×64 | 32,64 | Edificio · categoría shop · ocupa 4x3 casillas |
| `edif/cottage` | Cabaña del Bosque | 32×48 | 16,48 | Edificio · categoría home · ocupa 2x2 casillas |
| `edif/manor` | Casona Señorial | 64×64 | 32,64 | Edificio · categoría home · ocupa 4x3 casillas |
| `edif/magetowerh` | Torre de los Magos | 48×64 | 24,64 | Edificio · categoría home · ocupa 3x3 casillas |
| `edif/firebrigade` | Brigada de Cubos | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/bathhouse` | Casa de Baños | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/orphanage` | Orfanato | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/theater` | Teatro de Sombras | 64×64 | 32,64 | Edificio · categoría civ · ocupa 4x3 casillas |
| `edif/courthouse` | Tribunal | 64×64 | 32,64 | Edificio · categoría civ · ocupa 4x3 casillas |
| `edif/monument` | Monumento a los Caídos | 32×48 | 16,48 | Edificio · categoría civ · ocupa 2x2 casillas |
| `edif/cathedral` | Catedral de Ceniza | 64×80 | 32,80 | Edificio · categoría civ · ocupa 4x4 casillas |
| `edif/archive` | Archivo Arcano | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/alchlab` | Laboratorio Alquímico | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/stargazer` | Torre del Astrólogo | 32×48 | 16,48 | Edificio · categoría res · ocupa 2x2 casillas |
| `edif/archery` | Campo de Tiro | 48×48 | 24,48 | Edificio · categoría def · ocupa 3x2 casillas |
| `edif/ballista` | Balista | 32×48 | 16,48 | Edificio · categoría def · ocupa 2x2 casillas |
| `edif/magetower` | Torre de Hechiceros | 32×48 | 16,48 | Edificio · categoría def · ocupa 2x2 casillas |
| `edif/fortress` | Fortaleza Negra | 64×80 | 32,80 | Edificio · categoría def · ocupa 4x4 casillas |
| `edif/warehouse` | Almacén de Materiales | 48×48 | 24,48 | Edificio · categoría mat · ocupa 3x2 casillas |
| `edif/sawmill` | Aserradero | 64×64 | 32,64 | Edificio · categoría mat · ocupa 4x3 casillas |
| `edif/deepquarry` | Cantera Profunda | 48×64 | 24,64 | Edificio · categoría mat · ocupa 3x3 casillas |
| `edif/goldmine` | Mina de Oro | 48×64 | 24,64 | Edificio · categoría mat · ocupa 3x3 casillas |
| `edif/smelter` | Fundición | 48×64 | 24,64 | Edificio · categoría mat · ocupa 3x3 casillas |
| `edif/crystalmine` | Mina de Cristales Arcanos | 48×64 | 24,64 | Edificio · categoría mat · ocupa 3x3 casillas |
| `edif/brazier` | Brasero | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/skulls` | Pila de Calaveras | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/hedge` | Seto Podado | 32×32 | 16,32 | Edificio · categoría deco · ocupa 2x1 casillas |
| `edif/mausoleum` | Mausoleo | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/dragonst` | Estatua del Dragón | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/eternalflame` | Llama Eterna | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/smithy` | Armería del Pueblo | 48×64 | 24,64 | Edificio · categoría mil · ocupa 3x3 casillas |
| `edif/candlemaker` | Cerería | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/brewery` | Cervecería | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/glassworks` | Vidriería | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/printshop` | Imprenta | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/silkhouse` | Casa de la Seda | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/gemcutter` | Tallador de Gemas | 48×64 | 24,64 | Edificio · categoría prod · ocupa 3x3 casillas |
| `edif/distillery` | Destilería de Sombras | 64×64 | 32,64 | Edificio · categoría prod · ocupa 4x3 casillas |
| `edif/hen` | Gallinero | 32×48 | 16,48 | Edificio · categoría food · ocupa 2x2 casillas |
| `edif/fishpond` | Estanque de Peces | 48×64 | 24,64 | Edificio · categoría food · ocupa 3x3 casillas |
| `edif/mill` | Molino de Viento | 32×64 | 16,64 | Edificio · categoría food · ocupa 2x3 casillas |
| `edif/pigsty` | Pocilga | 48×48 | 24,48 | Edificio · categoría food · ocupa 3x2 casillas |
| `edif/cheese` | Quesería | 48×64 | 24,64 | Edificio · categoría food · ocupa 3x3 casillas |
| `edif/barber` | Barbería | 32×48 | 16,48 | Edificio · categoría shop · ocupa 2x2 casillas |
| `edif/bookstore` | Librería | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/toyshop` | Juguetería | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/spice` | Especiería | 64×64 | 32,64 | Edificio · categoría shop · ocupa 4x3 casillas |
| `edif/magicshop` | Tienda de Magia | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/tent` | Tienda de Campaña | 32×48 | 16,48 | Edificio · categoría home · ocupa 2x2 casillas |
| `edif/rowhouse` | Casas Adosadas | 64×48 | 32,48 | Edificio · categoría home · ocupa 4x2 casillas |
| `edif/library0` | Biblioteca del Pueblo | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/clinic` | Curandero | 32×48 | 16,48 | Edificio · categoría civ · ocupa 2x2 casillas |
| `edif/park` | Parque | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/clocktower` | Torre del Reloj | 32×48 | 16,48 | Edificio · categoría civ · ocupa 2x2 casillas |
| `edif/lighthouse` | Faro | 32×48 | 16,48 | Edificio · categoría civ · ocupa 2x2 casillas |
| `edif/temple` | Templo de la Luna | 64×64 | 32,64 | Edificio · categoría civ · ocupa 4x3 casillas |
| `edif/herbgarden` | Jardín Botánico | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/scriptorium` | Scriptorium | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/mageacademy` | Academia de Magia | 64×64 | 32,64 | Edificio · categoría res · ocupa 4x3 casillas |
| `edif/archertower` | Torre de Arqueros | 32×48 | 16,48 | Edificio · categoría def · ocupa 2x2 casillas |
| `edif/catapult` | Catapulta | 32×48 | 16,48 | Edificio · categoría def · ocupa 2x2 casillas |
| `edif/wardtotem` | Tótem Protector | 16×32 | 8,32 | Edificio · categoría def · ocupa 1x1 casillas |
| `edif/claypit` | Barrero | 48×48 | 24,48 | Edificio · categoría mat · ocupa 3x2 casillas |
| `edif/lumberyard` | Maderería | 64×64 | 32,64 | Edificio · categoría mat · ocupa 4x3 casillas |
| `edif/bigstore` | Gran Almacén | 64×64 | 32,64 | Edificio · categoría mat · ocupa 4x3 casillas |
| `edif/saltmine` | Mina de Sal | 48×64 | 24,64 | Edificio · categoría mat · ocupa 3x3 casillas |
| `edif/flowerbed` | Macizo de Flores | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/ironlamp` | Farol de Hierro | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/barrels` | Barriles | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/haystack` | Pajar | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/wagon` | Carreta Vieja | 32×32 | 16,32 | Edificio · categoría deco · ocupa 2x1 casillas |
| `edif/birdbath` | Bebedero de Cuervos | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/sundial` | Reloj de Sol | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/stonecircle` | Círculo de Piedras | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/gazebo` | Glorieta | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/ravenstatue` | Estatua del Cuervo | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/moonfountain` | Fuente de Luna | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/runepillars` | Pilares Rúnicos | 32×32 | 16,32 | Edificio · categoría deco · ocupa 2x1 casillas |
| `edif/irongate` | Portal de Hierro | 32×32 | 16,32 | Edificio · categoría deco · ocupa 2x1 casillas |
| `edif/dragonskull` | Cráneo de Dragón | 32×48 | 16,48 | Edificio · categoría deco · ocupa 2x2 casillas |
| `edif/angel` | Ángel Llorón | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/candles` | Velas Rituales | 16×32 | 8,32 | Edificio · categoría deco · ocupa 1x1 casillas |
| `edif/wallwood` | Muralla de Madera | 16×32 | 8,32 | Edificio · categoría def · ocupa 1x1 casillas |
| `edif/wallstone` | Muralla de Piedra | 16×32 | 8,32 | Edificio · categoría def · ocupa 1x1 casillas |
| `edif/cartographer` | Casa del Cartógrafo | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/anatomy` | Sala de Anatomía | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/curiosities` | Gabinete de Curiosidades | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/runeforge` | Forja Rúnica | 48×64 | 24,64 | Edificio · categoría res · ocupa 3x3 casillas |
| `edif/engineers` | Instituto de Ingenieros | 64×64 | 32,64 | Edificio · categoría res · ocupa 4x3 casillas |
| `edif/university` | Universidad Oscura | 64×80 | 32,80 | Edificio · categoría res · ocupa 4x4 casillas |
| `edif/dragonlab` | Cripta del Dragón | 64×64 | 32,64 | Edificio · categoría res · ocupa 4x3 casillas |
| `edif/taskhouse` | Casa de Tareas | 48×64 | 24,64 | Edificio · categoría civ · ocupa 3x3 casillas |
| `edif/weaponshop` | Tienda de Armas | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/powershop` | Tienda de Poderes | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |
| `edif/mzportal` | Portal de las Mazmorras | 48×48 | 24,48 | Edificio · categoría civ · ocupa 3x2 casillas |
| `edif/toolshop` | Taller de Herramientas | 48×64 | 24,64 | Edificio · categoría shop · ocupa 3x3 casillas |

## Árboles (3)

El lienzo mide 22×28. El juego lo inclina con el viento moviendo la copa, y eso no hay que dibujarlo. Variante con nieve: `arbol/<v>_nieve`.

| Clave | Nombre | Tamaño exacto | Origen `ox,oy` | Función |
|---|---|---|---|---|
| `arbol/0` | Árbol variante 0 | 22×28 | 11,27 | Árbol del pueblo (se mece con el viento); también arbol/0_nieve |
| `arbol/1` | Árbol variante 1 | 22×28 | 11,27 | Árbol del pueblo (se mece con el viento); también arbol/1_nieve |
| `arbol/2` | Árbol variante 2 | 22×28 | 11,27 | Árbol del pueblo (se mece con el viento); también arbol/2_nieve |

## Arte en alta resolución y animación por partes (build 4)

Además de las hojas de fotogramas de arriba, el motor acepta **un solo dibujo en alta resolución** y lo anima por partes. Así entraron los diseños de referencia (ver ANIMATIONS.md).

Campos extra en `arte/arte.json` (los genera `tools/construir_arte.py`):

| Campo | Qué es |
|---|---|
| `sc` | Píxeles del PNG por píxel del mundo. Con `sc: 4`, un PNG de 48×56 ocupa 12×14 en el juego y conserva el detalle, porque la cámara amplía unas 3 veces y la pantalla puede tener el doble de densidad. Sin `sc`, vale 1, como en las hojas de arriba. |
| `fam` | Familia de animación: `bipedo`, `agil`, `mago`, `pesado`, `espectro`, `limo`, `salta`, `vuela`, `ave`, `arana`, `gusano`, `ojo`, `cuadrupedo`, `edif` o `arbol`. |
| `mira` | Hacia dónde mira el dibujo: `1` derecha, `-1` izquierda, `0` de frente (no se voltea). |
| `pal` | Colores principales del dibujo; se usan para las partículas al morir. |
| `alias` | Usa la imagen de otra clave. Ejemplo: `edif/smithy` → `edif/forge`. Con `esc` se achica si la casilla es más chica. |
| `parts` | Piezas móviles separadas del dibujo, cada una en su propio PNG: `bandera` (ondea, sujeta del lado del mástil) o `aspas` (gira sobre `cx`,`cy`). |
| `fx` | Efectos por edificio en coordenadas de 0 a 1 del dibujo: `humo`, `fuego`, `chispas`, `vapor`, `burbujas`, `pulso`, `runas`, `aserrin` o `portal`. |
| `luces` | Ventanas iluminadas (x, y, radio). Se detectan solas en el dibujo y se encienden de noche. |

Si el equipo de arte entrega **hojas de fotogramas de verdad** para una clave, tienen prioridad: se pone `fam` vacío y `anims` con las filas, y el motor reproduce esos fotogramas.

## Arte nuevo conectado (build 6, 17-dic)

Todo el arte visible sale ahora de las 7 hojas de referencia. Lo que no tenía dibujo propio se cubre con **variantes** (recolor, escala, color de techo o cartel con ícono). Las variantes NO son dibujos únicos: si llega una hoja nueva, basta con pasar la clave de `VARIANTES`/`EDIF_VAR` a `CRIATURAS`/`EDIF` en `tools/construir_arte.py`.

| Qué | Clave | Cuántos | Origen |
|---|---|---|---|
| Enemigos y animales sin dibujo propio | `enemigo/*`, `animal/*`, `jefe/zb_hielo` | 67 | variante (recolor/escala) |
| Edificios sin dibujo propio | `edif/*` | 153 | variante (techo, recolor o cartel) |
| Íconos de objetos, minerales y herramientas | `icono/*` | 233 (con alias) | derivados de las hojas, teñidos por material |
| Protagonista (28 clases) | `pj/*`, `aldeano/*` | 36 + 14 | hoja 7 y hoja 2 |
| Aldeanos, niños, vecinos con oficio, tendero | `aldeano/*`, `pj/*` | 14 | hoja 2 |
| El Errante, carpa, monumentos, puerta del trono | `jefe/zb_rey`, `edif/*` | — | hojas 1 y 6 |
| Suelos: pasto, agua, piedra, tablas, roca | `suelo/*` | 5 | hojas 4 y 5 (texturas sin costura) |
| Flora del pueblo | `flora/*` | 18 | hojas 4 y 5 |
| Mazmorras y cuevas: piso, muros, antorcha, 16 vetas, 4 cofres, escalera | `suelo/roca`, `suelo/muro`, `mz/*` | 23 | hojas 3, 4 y 5, teñidos por tema |

Catálogo visual: `docs/catalogo/*.png` (se regenera con `tools/catalogo_arte.py`).

## Todavía con dibujo viejo

| Qué | Dónde |
|---|---|
| Telarañas, veneno y decoración de cueva (salvo rocas, cristales, setas) | `dunDraw`, `DECOD` |
| Efectos y partículas | `D.fx`, `drawFX`, `glowSpr` |
| Caravana, rebaños, peces, cadáveres, decoración por nivel | `drawCaravan`, `drawHerd`, `drawFish`, `drawCorpse`, `drawLvDeco` |
| Niños dentro de las casas | dibujo en línea en el interior |
| Íconos de recursos del HUD | siguen siendo emojis |
| Biomas de los mundos abiertos, interiores | `owTile`, `mwTile`, `intDraw` |

El código de dibujo viejo de criaturas y personajes queda solo como respaldo si falta una imagen. Los dibujos viejos de edificios (`DRAW`), `drawPersonOld`, `drawWiz`, `drawAvatarChibi` y el cuerpo de `icoDraw` se borraron.

## Archivos relacionados
- `docs/catalogo/*.png`: catálogo visual del arte actual (`tools/catalogo_arte.py`).
- `pruebas/tManifest.js`: vuelve a medir todo. Se usa si cambia un dibujo.
- `pruebas/tArte.js`: prueba que los PNG reemplacen a los originales.

## Estilo sobrio (build 40)

`arte/arte.json` tiene `_estilo.sobrio` con las familias (`edif`, `enemigo`, `jefe`, `aldeano`, `pj`, `animal`) que `tools/empaquetar_arte.py` atenúa al meterlas en el juego. Los PNG no se tocan. `--original` empaqueta sin el estilo. `tools/construir_arte.py` conserva `_estilo` al regenerar `arte.json`.
