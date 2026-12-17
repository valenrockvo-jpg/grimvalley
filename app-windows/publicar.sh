#!/bin/bash
# Prepara una versión nueva para que la app de Windows la descargue sola.
# uso: app-windows/publicar.sh <build> "<version>"   (build = número que siempre sube)
set -e
cd "$(dirname "$0")/.."
B="$1"; V="$2"; [ -n "$B" ] && [ -n "$V" ] || { echo "uso: $0 <build> <version>"; exit 1; }
mkdir -p publicado
cp grimvalley-pc.html publicado/grimvalley.html
H=$(sha256sum publicado/grimvalley.html | cut -d' ' -f1)
printf '{"build":%s,"version":"%s","sha256":"%s"}\n' "$B" "$V" "$H" > publicado/version.json
cat publicado/version.json
