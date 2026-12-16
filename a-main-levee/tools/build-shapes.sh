#!/usr/bin/env bash
# Rebuilds ../shapes.js from public datasets.
# Needs node >= 18, npm and curl. Usage: tools/build-shapes.sh [work-dir]
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
work="${1:-$(mktemp -d)}"
mkdir -p "$work"
cd "$work"

# Natural Earth 4.1 (world-atlas), US Census 2017 (us-atlas), TopoJSON reader.
if [ ! -d node_modules/world-atlas ]; then
  npm init -y >/dev/null
  npm install --no-audit --no-fund world-atlas@2.0.2 us-atlas@3.0.1 topojson-client@3.1.0 >/dev/null
fi

# IGN Admin Express COG 2018, via gregoiredavid/france-geojson (Licence ouverte).
base=https://raw.githubusercontent.com/gregoiredavid/france-geojson/master
for f in departements regions; do
  [ -s "$f.geojson" ] || curl -sSfL -o "$f.geojson" "$base/$f.geojson"
done

node "$here/build-shapes.mjs" "$work" "$here/../shapes.js"
