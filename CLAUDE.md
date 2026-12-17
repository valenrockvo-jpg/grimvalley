# Grimvalley

Antes de hacer cualquier cosa, lee `docs/TRASPASO.md` y luego `PROGRESS.md` (sección «Seguir desde aquí»). También están BUGS.md, TESTING.md, CHANGELOG.md y ASSET_MANIFEST.md.

Reglas mínimas:
- Escríbele al usuario en español informal y mándale avisos cortos de avance.
- Sé honesto:
  - no digas que el juego está «perfecto» ni «sin bugs»;
  - di qué se probó y qué no.
- Protege las partidas:
  - no cambies claves de `localStorage` sin migrar los datos;
  - `tGuardado.js` siempre tiene que dar 0 fallas.
- Nunca subas contraseñas, llaves (`*.p12`) ni datos personales del usuario.
- El juego es `grimvalley-pc.html`. Para publicar, usa `app-windows/publicar.sh <build> "<version>"`, donde el build siempre sube. Después haz commit y push enseguida, porque el contenedor se puede borrar.
- No cambies nunca el puerto `47317` de la app de Windows: si cambia, se pierden las partidas.
