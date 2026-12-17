# CHANGELOG

El historial de versiones anteriores a la 2.0.0-beta6 está en `docs/GRIMVALLEY_CHANGELOG.md`.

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
