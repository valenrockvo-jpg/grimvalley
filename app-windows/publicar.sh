#!/bin/bash
# Publica una versión nueva para que la app de Windows la descargue sola.
# uso: app-windows/publicar.sh <build> "<version>"   (build = número que siempre sube)
# Compila también Grimvalley.exe y lo deja en descargas/ (la app se actualiza a sí misma
# cuando versionApp en main.go sube).
set -e
cd "$(dirname "$0")/.."
B="$1"; V="$2"; [ -n "$B" ] && [ -n "$V" ] || { echo "uso: $0 <build> <version>"; exit 1; }
RAW=https://raw.githubusercontent.com/valenrockvo-jpg/grimvalley/main
mkdir -p publicado descargas
# la versión que se ve en el juego (pantalla de inicio, errores) es la que se publica
sed -i "s/^var GV_VERSION='[^' ]*/var GV_VERSION='$V/" grimvalley-pc.html
grep -q "^var GV_VERSION='$V " grimvalley-pc.html || { echo "no se pudo poner la versión en el juego"; exit 1; }
cp grimvalley-pc.html publicado/grimvalley.html
# el juego que viaja dentro del .exe es siempre el último (sirve la primera vez, aunque no haya internet)
chmod u+w app-windows/juego/grimvalley.html 2>/dev/null || true
cp grimvalley-pc.html app-windows/juego/grimvalley.html
printf '{"build":%s,"version":"%s"}\n' "$B" "$V" > app-windows/juego/version.json
(cd app-windows && GOOS=windows GOARCH=amd64 go build -trimpath -ldflags "-H windowsgui -X main.urlActualizacion=$RAW/publicado/version.json" -o ../descargas/Grimvalley.exe .)
APP=$(grep -o 'const versionApp = [0-9]*' app-windows/main.go | grep -o '[0-9]*$')
H=$(sha256sum publicado/grimvalley.html | cut -d' ' -f1)
HA=$(sha256sum descargas/Grimvalley.exe | cut -d' ' -f1)
printf '{"build":%s,"version":"%s","sha256":"%s","app":%s,"app_url":"%s/descargas/Grimvalley.exe","app_sha256":"%s"}\n' "$B" "$V" "$H" "$APP" "$RAW" "$HA" > publicado/version.json
cat publicado/version.json
