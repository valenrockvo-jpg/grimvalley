# CHANGELOG

El historial de versiones anteriores a la 2.0.0-beta6 está en `docs/GRIMVALLEY_CHANGELOG.md`.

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
