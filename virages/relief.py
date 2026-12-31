#!/usr/bin/env python3
"""Ajoute le relief aux routes de data/routes.json (altitudes : service altimétrique de l'IGN, RGE ALTI).

Usage : relief.py <dossier de travail>     à lancer après publier.py
Les altitudes brutes sont gardées dans <dossier>/altitudes.npz : un second passage ne rappelle le service que si les tracés ont changé.
"""
import concurrent.futures, hashlib, json, os, pathlib, sys, threading, time, urllib.error, urllib.request
import numpy as np, osmium
from scipy.ndimage import median_filter, uniform_filter1d
from scipy.spatial import cKDTree

W = sys.argv[1].rstrip('/')
JSON = pathlib.Path(__file__).parent / 'data' / 'routes.json'
PAS = 30.0            # un point tous les 30 m environ
SEUIL = 4.0           # une bosse ou un creux de moins de 4 m n'entre pas dans le dénivelé
PENTE_MAX = 0.25      # au-delà, sur 100 m, la mesure est jugée fausse (falaise, galerie, frontière)
SERVICE = 'https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json'   # limite : 5 requêtes/s, 5 000 points
D = json.load(open(JSON)); R = D['routes']

def decoder(t):
    v, r, d = [], 0, 0
    for ch in t:
        c = ord(ch) - 63; r |= (c & 31) << d; d += 5
        if c < 32: v.append(~(r >> 1) if r & 1 else r >> 1); r = d = 0
    return np.cumsum(np.array(v).reshape(-1, 2), axis=0) / 1e5

def plan(lat, lon): return np.column_stack((lon * 111320 * np.cos(np.radians(46.5)), lat * 111195))
off, la, lo, longueurs = [0], [], [], []
for r in R:
    p = decoder(r[16]); k = np.cos(np.radians(p[0, 0]))
    s = np.r_[0, np.cumsum(np.hypot(np.diff(p[:, 0]) * 111195, np.diff(p[:, 1]) * 111320 * k))]
    n = max(8, round(s[-1] / PAS)); q = np.linspace(0, s[-1], n + 1)
    la.append(np.interp(q, s, p[:, 0])); lo.append(np.interp(q, s, p[:, 1])); off.append(off[-1] + n + 1); longueurs.append(s[-1])
la, lo = np.concatenate(la).round(5), np.concatenate(lo).round(5)
cle = hashlib.md5(la.tobytes() + lo.tobytes()).hexdigest()

# Le service dégrade la précision quand les points d'une requête sont dispersés : on groupe par carreau de 0,05° (5 km).
carreau = np.floor(la / 0.05).astype(int) * 100000 + np.floor(lo / 0.05).astype(int)
ordre = np.argsort(carreau, kind='stable'); coupes = np.nonzero(np.diff(carreau[ordre]))[0] + 1
lots = [g[k:k+5000] for g in np.split(ordre, coupes) for k in range(0, len(g), 5000)]
verrou = threading.Lock()
def demander(lot):
    corps = json.dumps(dict(lon='|'.join(map(str, lo[lot])), lat='|'.join(map(str, la[lot])), resource='ign_rge_alti_wld',
                            delimiter='|', zonly='true')).encode()
    for essai in range(8):
        with verrou: time.sleep(0.27)                        # moins de 4 requêtes par seconde
        try:
            q = urllib.request.Request(SERVICE, corps, {'Content-Type': 'application/json', 'Accept': 'application/json'})
            z = json.load(urllib.request.urlopen(q, timeout=90))['elevations']
            assert len(z) == len(lot); return np.array(z, float)
        except (urllib.error.URLError, TimeoutError, ConnectionError, ValueError, AssertionError) as e:
            err = e; time.sleep(6 * (essai + 1))
    raise SystemExit(f'service altimétrique indisponible : {err}')

cache = f'{W}/altitudes.npz'
Z, fait = np.full(len(la), np.nan), 0
if os.path.exists(cache):
    c = np.load(cache)
    if str(c['cle']) == cle and 'fait' in c: Z, fait = c['z'], int(c['fait'])
if fait < len(lots):
    print(len(la), 'points,', len(lots) - fait, 'requêtes', flush=True); t0 = time.time()
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        for d in range(fait, len(lots), 400):                # sauvegarde régulière : une relance reprend ici
            for lot, z in zip(lots[d:d+400], ex.map(demander, lots[d:d+400])): Z[lot] = z
            np.savez(cache, z=Z, cle=cle, fait=min(d + 400, len(lots)))
            print(min(d + 400, len(lots)), '/', len(lots), round(time.time() - t0), 's', flush=True)
if len(sys.argv) > 2 and sys.argv[2] == 'altitudes': sys.exit()

# ---------------------------------------------------------------- ponts et tunnels : le modèle de terrain n'y suit pas la route
ouvrages = []
class Ouvrages(osmium.SimpleHandler):
    def way(self, w):
        if w.tags.get('tunnel', 'no') in ('no', 'culvert') and w.tags.get('bridge', 'no') == 'no': return
        try: p = np.array([(n.lat, n.lon) for n in w.nodes])
        except osmium.InvalidLocationError: return
        m = plan(p[:, 0], p[:, 1]); s = np.r_[0, np.cumsum(np.hypot(*np.diff(m, axis=0).T))]; q = np.arange(0, s[-1] + 5, 5)
        ouvrages.append(np.column_stack((np.interp(q, s, m[:, 0]), np.interp(q, s, m[:, 1]))))
Ouvrages().apply_file(f'{W}/routes.osm.pbf', locations=True, idx='flex_mem')
sur = cKDTree(np.vstack(ouvrages)).query(plan(la, lo), distance_upper_bound=9)[0] < 9
Z = np.where(Z < -50, np.nan, Z)

def denivele(z):
    """Montée et descente cumulées, en ignorant les ondulations de moins de SEUIL mètres."""
    plus = moins = 0.0; ref = z[0]; haut = bas = z[0]; sens = 0
    for v in z[1:]:
        if sens >= 0 and v > haut: haut = v
        if sens <= 0 and v < bas: bas = v
        if sens == 0:
            if v - bas >= SEUIL: sens = 1; ref = bas; moins += z[0] - bas; haut = v
            elif haut - v >= SEUIL: sens = -1; ref = haut; plus += haut - z[0]; bas = v
        elif sens == 1 and haut - v >= SEUIL: plus += haut - ref; ref = haut; bas = v; sens = -1
        elif sens == -1 and v - bas >= SEUIL: moins += ref - bas; ref = bas; haut = v; sens = 1
    if sens == 1: plus += haut - ref; moins += haut - z[-1]
    elif sens == -1: moins += ref - bas; plus += z[-1] - bas
    else: d = z[-1] - z[0]; plus += max(d, 0); moins += max(-d, 0)
    return plus, moins

def coder(vals):
    out, prec = [], 0
    for v in vals:
        d = v - prec; prec = v; d = ~(d << 1) if d < 0 else d << 1
        while d >= 32: out.append(chr((32 | (d & 31)) + 63)); d >>= 5
        out.append(chr(d + 63))
    return ''.join(out)

manque = douteux = 0
for i, r in enumerate(R):
    a, b = off[i], off[i+1]; z, m = Z[a:b].copy(), sur[a:b] | np.isnan(Z[a:b]); x = np.arange(b - a)
    if m.all(): m = np.isnan(z)
    if m.all(): r[18:] = [None]; manque += 1; continue
    if m.any(): z[m] = np.interp(x[m], x[~m], z[~m])
    z = uniform_filter1d(median_filter(z, 5, mode='nearest'), 3, mode='nearest')
    plus, moins = denivele(z)
    n = min(120, max(24, round(longueurs[i] / 100)))          # profil : un point par 100 m environ, 120 au plus
    prof = np.interp(np.linspace(0, len(z) - 1, n + 1), x, z)
    if (np.abs(np.diff(prof)) / (longueurs[i] / n)).max() > PENTE_MAX: r[18:] = [None]; douteux += 1; continue
    r[18:] = [[round(float(z.min())), round(float(z.max())), round(plus), round(moins), coder(np.round(prof).astype(int).tolist())]]
json.dump(D, open(JSON, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(R), 'routes ;', int(sur.sum()), 'points sur ouvrage ;', manque, 'sans altitude ;', douteux, 'écartées (pente impossible)')
