#!/usr/bin/env python3
"""Note, nomme et regroupe les sections détectées, puis écrit data/routes.json.

Usage : publier.py <dossier de travail> <departements.geojson>
"""
import collections, json, math, pathlib, pickle, re, sys
import numpy as np, osmium, pyproj, shapely
from rasterio.features import rasterize
from rasterio.transform import from_origin
from scipy.spatial import cKDTree

W, DEP = sys.argv[1].rstrip('/'), sys.argv[2]
SORTIE = pathlib.Path(__file__).parent / 'data'
VERS_L93 = pyproj.Transformer.from_crs(4326, 2154, always_xy=True).transform
VERS_GPS = pyproj.Transformer.from_crs(2154, 4326, always_xy=True).transform
REGIONS = {'84': 'Auvergne-Rhône-Alpes', '27': 'Bourgogne-Franche-Comté', '53': 'Bretagne', '24': 'Centre-Val de Loire',
           '94': 'Corse', '44': 'Grand Est', '32': 'Hauts-de-France', '11': 'Île-de-France', '28': 'Normandie',
           '75': 'Nouvelle-Aquitaine', '76': 'Occitanie', '52': 'Pays de la Loire', '93': "Provence-Alpes-Côte d'Azur"}
RAYON_ZONE = 12000
PLAINE = {'11', '32', '53', '24', '52', '28', '44', '27'}   # régions où l'on complète avec les sections au seuil souple

src = pickle.load(open(f'{W}/sections.pkl', 'rb')); S = src['sections']

# ---------------------------------------------------------------- départements
deps = [f for f in json.load(open(DEP))['features'] if f['properties']['region'] in REGIONS]
formes = []
for i, f in enumerate(deps):
    g = shapely.transform(shapely.from_geojson(json.dumps(f['geometry'])), lambda c: np.column_stack(VERS_L93(c[:, 0], c[:, 1])))
    formes.append((g, i + 1))
grille = rasterize(formes, out_shape=(4400, 4800), transform=from_origin(80000, 7130000, 250, 250), dtype='uint8')
def departement(x, y):
    l, c = int((7130000 - y) / 250), int((x - 80000) / 250)
    for r in (0, 4, 12, 40):
        b = grille[max(0, l-r):l+r+1, max(0, c-r):c+r+1]; b = b[b > 0]
        if len(b): return deps[np.bincount(b).argmax() - 1]['properties']
    return None

# ---------------------------------------------------------------- lieux et cols
lieux, cols = [], []
for n in osmium.FileProcessor(f'{W}/lieux.osm.pbf', osmium.osm.NODE):
    t = n.tags; nom = t.get('name:fr') or t.get('name')
    if not nom: continue
    x, y = VERS_L93(n.lon, n.lat)
    if t.get('place') in ('city', 'town', 'village'):
        try: pop = int(re.sub(r'\D', '', t.get('population', '')) or 0)
        except ValueError: pop = 0
        lieux.append((x, y, nom, pop))
    elif t.get('mountain_pass') == 'yes' or t.get('natural') == 'saddle':
        m = re.match(r'\d+', t.get('ele', '')); cols.append((x, y, nom, int(m[0]) if m else 0))
AL, AC = cKDTree([l[:2] for l in lieux]), cKDTree([c[:2] for c in cols])
proche = lambda x, y: lieux[AL.query((x, y))[1]][2]

# ---------------------------------------------------------------- note sur 100
def note(s):
    """Densité de virages 45, longueur 25, ampleur des virages 20, enchaînement gauche-droite 10."""
    v = 45 * min(1, s['n'] / s['km'] / 10)
    l = 25 * min(1, math.log(max(1, s['km'])) / math.log(25))
    a = 20 * min(1, s['angle'] / s['km'] / 800)
    e = 10 * s['alterne']
    return v + l + a + e - 40 * s['ville'] - 6 * (s['etroit'] > 0.5)

def est_petite(s):
    return s['classes'][0][0] in ('unclassified', 'road') and not any(n and l > 200 * s['km'] for n, l in s['refs'])
def retenue(s): return note(s) >= (32 if s['souple'] else 40) and not (est_petite(s) and s['km'] < 1.495)
S = [s for s in S if retenue(s)]
# Une section au seuil souple n'est écartée que par une section stricte réellement publiée.
strictes = cKDTree(np.vstack([np.column_stack((s['x'], s['y']))[::5] for s in S if not s['souple']]))

def polyligne(lat, lon):
    out = []
    for serie in (np.column_stack((lat, lon)),):
        q = np.round(serie * 1e5).astype(int); d = np.diff(np.vstack(([0, 0], q)), axis=0).ravel()
        for v in d.tolist():
            v = ~(v << 1) if v < 0 else v << 1
            while v >= 32: out.append(chr((32 | (v & 31)) + 63)); v >>= 5
            out.append(chr(v + 63))
    return ''.join(out)

def positions(s, c):
    """Virages le long du tracé simplifié c, en unités de 5 m : total, puis (écart depuis le précédent, longueur * 3 + type)."""
    pts = np.column_stack((s['x'], s['y'])); garde, i = [], 0
    for p in c:                                              # les sommets simplifiés sont des points d'origine
        while not np.array_equal(pts[i], p): i += 1
        garde.append(i)
    arc = np.interp(np.arange(len(pts)), garde, np.r_[0, np.cumsum(np.hypot(*np.diff(c, axis=0).T))])
    q = np.round(arc / 5).astype(int); n = len(pts) - 1; val, fin = [int(q[-1])], 0
    for d, f, t in s['virages']:
        d, f = max(int(q[min(d, n)]), fin), int(q[min(f, n)]); f = max(f, d + 1)
        val += [d - fin, (f - d) * 3 + t]; fin = f
    out = []
    for v in val:
        while v >= 32: out.append(chr((32 | (v & 31)) + 63)); v >>= 5
        out.append(chr(v + 63))
    return ''.join(out)

routes = []
for s in S:
    mx, my = s['x'][len(s['x'])//2], s['y'][len(s['y'])//2]
    d = departement(mx, my)
    if d is None: continue
    if s['souple'] and (d['region'] not in PLAINE or s['km'] < 1.5 or
                        (strictes.query(np.column_stack((s['x'], s['y']))[::5])[0] < 40).mean() > 0.2): continue
    tot = s['km'] * 1000
    refs = [r.replace(';', ' / ') for r, l in s['refs'] if r and l > 0.2 * tot][:2]
    nom = next((n for n, l in s['noms'] if l > 0.35 * tot and re.match(r'(Route|Strada|Corniche|Lacets|Montée|Col|Côte)\b', n)
                and not re.match(r'Route (Départementale|Nationale|Forestière|Communale)?\s*[DNRC]?\s*\d*$', n)), '')
    a, b = proche(s['x'][0], s['y'][0]), proche(s['x'][-1], s['y'][-1])
    if (s['x'][0], s['y'][0]) > (s['x'][-1], s['y'][-1]): a, b = b, a
    pc = {}
    for i in {j for l in AC.query_ball_point(np.column_stack((s['x'], s['y']))[::5], 80) for j in l}: pc[cols[i][2]] = cols[i][3]
    pc = sorted(pc.items(), key=lambda c: -c[1])[:4]
    g = shapely.simplify(shapely.linestrings(np.column_stack((s['x'], s['y']))), 2.5)
    c = shapely.get_coordinates(g); lon, lat = VERS_GPS(c[:, 0], c[:, 1])
    petite = est_petite(s)
    routes.append(dict(note=note(s), dep=d['code'], reg=d['region'], ref=' · '.join(refs), nom=nom, a=a, b=b, km=s['km'], n=s['n'],
        ep=s['epingles'], serres=s['serres'], moyens=s['moyens'], larges=s['larges'], cols=pc, petite=petite,
        hiver=s['hiver'] > 0.1, moto=s['moto'] > 0.02, trace=polyligne(lat, lon), virages=positions(s, c), s=s))
routes.sort(key=lambda r: -r['note'])
rang = collections.Counter()
for r in routes:
    if not r['petite']: rang[r['reg']] += 1; r['rang'] = rang[r['reg']]
print(len(routes), 'routes,', round(sum(r['km'] for r in routes)), 'km ; petites :', sum(r['petite'] for r in routes))

# ---------------------------------------------------------------- zones : disques de 12 km les plus riches en virages
P, poids, qui = [], [], []
for i, r in enumerate(routes):
    if r['petite']: continue
    x, y = r['s']['x'][25::50], r['s']['y'][25::50]
    P += list(zip(x, y)); poids += [r['n'] / max(1, len(x))] * len(x); qui += [i] * len(x)
P, poids, qui = np.array(P), np.array(poids), np.array(qui)
arbre = cKDTree(P); regp = np.array([routes[i]['reg'] for i in qui])
libre = np.ones(len(P), bool); zones = []; parreg = collections.Counter()
voisins = arbre.query_ball_point(P, RAYON_ZONE)
total = np.array([poids[v].sum() for v in voisins])
while True:
    besoin = np.array([parreg[r] < 4 for r in regp]) if len(zones) >= 60 else np.ones(len(P), bool)
    t = np.where(libre & besoin, total, 0); i = int(t.argmax())
    if t[i] < (25 if len(zones) < 60 else 12): break
    v = [j for j in voisins[i] if libre[j]]
    cx, cy = np.average(P[v], axis=0, weights=poids[v])
    rs = sorted(set(qui[v].tolist()))
    cand = [lieux[j] for j in AL.query_ball_point((cx, cy), 9000)] or [lieux[AL.query((cx, cy))[1]]]
    nom = max(cand, key=lambda l: math.sqrt(l[3] + 300) * math.exp(-math.hypot(l[0]-cx, l[1]-cy) / 5000))
    d = departement(*nom[:2]); nom = nom[2]; lon, lat = VERS_GPS(cx, cy)
    zones.append(dict(nom=nom, dep=d['code'], reg=d['region'], lat=round(lat, 4), lon=round(lon, 4),
                      n=round(float(poids[v].sum())), km=round(len(v) * 0.5), routes=rs))
    parreg[d['region']] += 1
    libre[v] = False
    for j in v:
        for q in voisins[j]: total[q] -= poids[j]
    # pas de disques qui se chevauchent franchement
    libre[[j for j in arbre.query_ball_point((cx, cy), 1.5 * RAYON_ZONE)]] = False
zones.sort(key=lambda z: -z['n'])
print(len(zones), 'zones', dict(parreg))

# ---------------------------------------------------------------- circuits asphaltés
liste = json.load(open(pathlib.Path(__file__).parent / 'circuits.json'))    # nom, motif du nom dans OSM, statut moto, note, source
objets, pistes = [], []
class C(osmium.SimpleHandler):
    def node(self, n):
        if n.tags.get('name') and 'motor' in n.tags.get('sport', ''): objets.append((n.tags['name'], n.lon, n.lat))
    def way(self, w):
        try: p = np.array([(n.lon, n.lat) for n in w.nodes])
        except osmium.InvalidLocationError: return
        t = w.tags
        if t.get('name') and ('motor' in t.get('sport', '') or t.get('highway') == 'raceway'): objets.append((t['name'], *p.mean(0)))
        if t.get('highway') == 'raceway' and len(p) > 1 and not re.search('kart|rc_car|cross|bmx|model', t.get('sport', '')) \
           and t.get('surface', 'asphalt') in ('asphalt', 'paved', 'concrete'): pistes.append(p)
C().apply_file(f'{W}/circuits.osm.pbf', locations=True)
circuits = []
for f in liste['circuits']:
    nom = f['nom']
    t = [('', *f['position'][::-1])] if 'position' in f else [o for o in objets if re.search(f['motif'], o[0], re.I)]
    if not t: print('  circuit absent d’OSM :', nom); continue
    lon, lat = np.median([o[1:] for o in t], axis=0); x, y = VERS_L93(lon, lat)
    tr = []
    for p in pistes:
        px, py = VERS_L93(p[:, 0], p[:, 1])
        if np.hypot(px - x, py - y).min() < f.get('rayon', 1500): tr.append(polyligne(p[:, 1], p[:, 0]))
    d = departement(x, y); circuits.append([nom, round(float(lat), 5), round(float(lon), 5), d['code'], d['region'], tr, f['statut'], f['note'], f['source']])
print(len(circuits), 'circuits ; sans tracé :', [c[0] for c in circuits if not c[5]])

SORTIE.mkdir(exist_ok=True)
json.dump(dict(date=sys.argv[3] if len(sys.argv) > 3 else '', analyse=round(src['km']), regions=REGIONS,
    departements={d['properties']['code']: d['properties']['nom'] for d in deps},
    routes=[[round(r['note']), r['dep'], r['reg'], r['ref'], r['nom'], r['a'], r['b'], round(r['km'], 1), r['n'], r['ep'], r['serres'], r['moyens'], r['larges'],
             r['cols'], int(r['petite']) | r['hiver'] << 1 | r['moto'] << 2 | r['s']['souple'] << 3, r.get('rang', 0), r['trace'], r['virages']] for r in routes],
    zones=[[z['nom'], z['dep'], z['reg'], z['lat'], z['lon'], z['n'], z['km'], z['routes']] for z in zones], circuits=circuits, circuits_verifies=liste['verifie']),
    open(SORTIE / 'routes.json', 'w'), ensure_ascii=False, separators=(',', ':'), default=int)

# ---------------------------------------------------------------- aperçu
def lig(r): return f"{r['note']:.0f} {r['ref'] or '-'} {r['nom']} | {r['a']} → {r['b']} ({r['dep']}) {r['km']:.1f} km {r['n']} vir. {[c[0] for c in r['cols']]}"
for reg, n in REGIONS.items():
    t = [r for r in routes if r['reg'] == reg and not r['petite']]; print('##', n, len(t)); [print('  ', lig(r)) for r in t[:4]]
print('## 17 tournants'); [print('  ', r['rang'], lig(r)) for r in routes if '17 Tournants' in r['nom']]
print('## Zones'); [print('  ', z['nom'], z['dep'], z['n'], 'vir.', z['km'], 'km') for z in zones[:25]]; print([z['nom'] for z in zones if z['reg'] == '11'])
