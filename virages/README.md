# Virages

Carte des routes sinueuses de France métropolitaine et de Corse, pour la moto, avec les principaux
circuits asphaltés. Site statique : `index.html` lit `data/routes.json`, calculé d'avance.

## Méthode

1. **Lecture** (`extraire.sh`, `detecter.py`) : routes OpenStreetMap de `trunk` à `unclassified`. Sont
   écartés les autoroutes, voies privées ou interdites, routes non revêtues et chaussées séparées.
2. **Chaînage** : les tronçons sont recollés en routes continues, d'abord par numéro, puis par la suite la
   plus droite, à travers les ronds-points et les îlots.
3. **Virages** : tracé rééchantillonné tous les 10 m, courbure lissée. Un virage est une suite de même sens,
   de rayon minimal inférieur à 150 m et d'au moins 25°. Les angles vifs aux carrefours et les zones
   bâties (`landuse=residential`) ne comptent pas.
4. **Sections** : l'algorithme de Ruzzo-Tompa découpe chaque route là où les virages dépassent 240° par km
   (480° pour une section de 1 à 2 km). Un virage à cheval sur une limite est rattaché en entier à la section. Un second passage à 60 % de ces seuils complète les régions de plaine.
5. **Note** (`publier.py`) : virages par km (45), longueur (25), ampleur (20), alternance gauche-droite (10),
   moins une pénalité pour les zones bâties et les routes étroites.
   Sont publiées les sections d'au moins 1 km (1,5 km pour les petites routes locales et les ajouts en plaine), d'au moins
   6 virages, et notées 40 ou plus (32 pour les ajouts en plaine). Seule la partie sinueuse d'une route est donc affichée.
6. **Position des virages** : début, fin et type (serré, moyen, ample) de chaque virage sont enregistrés pour colorer
   la route sélectionnée.
7. **Zones** : disques de 12 km choisis un à un, du plus riche en virages au moins riche.

Témoin : la route des 17 tournants (D 91, Yvelines) doit sortir première d'Île-de-France, sans règle particulière.

## Relief

`relief.py` complète `data/routes.json` après `publier.py` : un point tous les 30 m, ponts et tunnels interpolés, lissage, ondulations de moins
de 4 m ignorées. Les points sont demandés par carreaux de 5 km, car le service de l'IGN perd en précision quand ils sont dispersés. Contrôles :
17 tournants 63 m, Alpe d'Huez (La Garde – Huez) +636 m, Iseran 2 764 m. Une pente de plus de 25 % sur 100 m fait écarter la mesure.
Le relief ne compte pas dans la note.
Le sens des tracés dans les données est celui d'OpenStreetMap, donc arbitraire : la page les retourne pour partir du bout le plus bas.

## Recherche de ville

`communes.py` écrit `data/communes.json` : communes de métropole et de Corse (API geo.api.gouv.fr), placées à leur mairie et triées par population.
La page ne charge ce fichier qu'au premier usage du champ, et la recherche se fait dans le navigateur.

## Limites

La note ne connaît ni l'état du bitume, ni le trafic, ni le paysage. Le nombre de virages dépend de la
définition ci-dessus et de la finesse du tracé OSM : 13 pour la route des « 17 tournants ». La liste des
circuits est tenue à la main dans `circuits.json` : statut moto (`oui`, `a_confirmer`, `non`), note et source, vérifiés en
ligne à la date indiquée dans le fichier, sans contact avec les exploitants. Leur position vient d'OSM.

## Régénérer

```bash
brew install osmium-tool gdal
python3 -m venv venv && venv/bin/pip install numpy scipy osmium pyproj rasterio shapely
mkdir travail && curl -L -o travail/france.osm.pbf https://download.geofabrik.de/europe/france-latest.osm.pbf
curl -L https://etalab-datasets.geo.data.gouv.fr/contours-administratifs/latest/geojson/departements-100m.geojson.gz | gunzip > travail/departements.geojson
./extraire.sh travail
venv/bin/python detecter.py travail
venv/bin/python publier.py travail travail/departements.geojson AAAA-MM-JJ
```

Relief (altitudes IGN, RGE ALTI, environ 45 minutes à 4 requêtes par seconde ; reprise possible) :

```bash
venv/bin/python relief.py travail
```

Environ 5 Go à télécharger, puis moins de 5 minutes de calcul. Supprimer `travail/graphe.pkl` après une mise à jour des données.

Données © contributeurs OpenStreetMap (ODbL), contours © IGN / Etalab (Licence Ouverte).
