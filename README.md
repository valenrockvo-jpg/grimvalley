# Grimvalley

Juego sandbox de fantasía oscura en pixel art, en español.

- `grimvalley-pc.html`: el juego (un solo HTML).
- `app-windows/`: lanzador para Windows (Go + WebView2). Sirve el juego desde `127.0.0.1:47317`, copia las partidas a `%LOCALAPPDATA%\Grimvalley\respaldos` y se actualiza solo leyendo `publicado/version.json` de este repositorio.
- `publicado/`: la versión que descargan las apps. Se genera con `app-windows/publicar.sh <build> "<version>"`; el build siempre tiene que subir.
- `pruebas/`: pruebas con Playwright.
- `docs/`: changelog e informe de revisiones.
