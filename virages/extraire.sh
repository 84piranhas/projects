#!/bin/bash
# Prépare les couches utiles à partir de l'extrait France d'OpenStreetMap.
# Usage : extraire.sh <dossier de travail contenant france.osm.pbf>
set -euo pipefail
cd "$1"
osmium tags-filter france.osm.pbf \
  w/highway=trunk,primary,secondary,tertiary,unclassified,road \
  -O -o routes.osm.pbf
osmium tags-filter france.osm.pbf \
  n/place=city,town,village n/mountain_pass=yes n/natural=saddle \
  -O -o lieux.osm.pbf
osmium tags-filter france.osm.pbf \
  w/highway=raceway nwr/sport=motor,motorcycle,motocross,karting nwr/leisure=motorsport \
  -O -o circuits.osm.pbf
osmium tags-filter france.osm.pbf wr/landuse=residential -O -o bati.osm.pbf
osmium export bati.osm.pbf --geometry-types=polygon -f geojsonseq -x print_record_separator=false -O -o bati.geojsonl
rm -f bati.gpkg bati.tif
ogr2ogr -f GPKG bati.gpkg bati.geojsonl -t_srs EPSG:2154 -nln bati -select ""
# Grille de 25 m en Lambert-93 : 1 = zone bâtie
gdal_rasterize -q -burn 1 -ot Byte -co COMPRESS=LZW -co TILED=YES \
  -te 90000 6040000 1250000 7120000 -tr 25 25 -l bati bati.gpkg bati.tif
ls -la
