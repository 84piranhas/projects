#!/usr/bin/env python3
"""Détecte les routes sinueuses de France à partir des couches produites par extraire.sh.

Usage : detecter.py <dossier de travail>   ->  <dossier>/sections.pkl
"""
import collections, multiprocessing, os, pickle, re, sys, time
import numpy as np, osmium, pyproj, rasterio

W = sys.argv[1].rstrip('/')
PAS = 10.0          # rééchantillonnage des tracés, en mètres
R_MAX = 150.0       # au-delà de ce rayon, une courbe ne compte pas comme un virage
ANGLE_MIN = 25.0    # changement de cap minimal d'un virage, en degrés
SEUIL = 240.0       # degrés de virage par km à partir desquels une route gagne des points
L_MIN = 1000.0      # longueur minimale d'une section
DENSE = 480.0       # degrés par km exigés d'une section de moins de 2 km
SOUPLE = 0.6        # second passage, seuils réduits : sert aux régions de plaine (voir publier.py)
DIAG = [float(v) for v in sys.argv[2:5]]     # facultatif : x y rayon (Lambert-93), affiche le profil des routes proches
t0 = time.time()
def log(*a): print(f'[{time.time()-t0:6.0f}s]', *a, flush=True)

NON_REVETU = re.compile(r'unpaved|gravel|dirt|ground|earth|grass|sand|compacted|mud|pebble|rock|wood|cobble|sett')
INTERDIT = {'no', 'private', 'forestry', 'agricultural', 'delivery', 'military', 'destination', 'permit', 'customers'}

def acces(t):
    for k in ('motorcycle', 'motor_vehicle', 'vehicle', 'access'):   # du plus précis au plus général
        if k in t: return t[k] not in INTERDIT
    return True

CACHE = f'{W}/graphe.pkl'      # à supprimer si routes.osm.pbf ou les règles de lecture changent
if os.path.exists(CACHE):
    ids, X, Y, off, tags, usage, rp, chaines = pickle.load(open(CACHE, 'rb'))
else:
    # ---------------------------------------------------------------- lecture
    ids, lons, lats, off, tags = [], [], [], [0], []
    giratoire = {}                                   # nœud d'un rond-point -> identifiant commun du rond-point
    def racine(n):
        while giratoire.get(n, n) != n: n = giratoire[n]
        return n
    class Lecteur(osmium.SimpleHandler):
        def way(self, w):
            t = w.tags
            if t.get('junction') in ('roundabout', 'circular'):
                z = racine(w.nodes[0].ref); giratoire.setdefault(z, z)
                for n in w.nodes: giratoire[racine(n.ref)] = z
                return
            if t.get('area') == 'yes' or t.get('motorroad') == 'yes': return
            if not acces(t) or NON_REVETU.search(t.get('surface', '')): return
            if t.get('tracktype', 'grade1') != 'grade1': return
            if t.get('smoothness') in ('very_bad', 'horrible', 'very_horrible', 'impassable'): return
            try: p = [(n.ref, n.lon, n.lat) for n in w.nodes]
            except osmium.InvalidLocationError: return
            if len(p) < 2: return
            a, b, c = zip(*p)
            ids.append(np.array(a, np.int64)); lons.append(np.array(b, np.float64)); lats.append(np.array(c, np.float64))
            off.append(off[-1] + len(p))
            cond = ' '.join(t.get(k, '') for k in ('motorcycle:conditional', 'motor_vehicle:conditional', 'vehicle:conditional', 'access:conditional'))
            hiver = bool(re.search(r'(Nov|Dec|Oct|snow|winter)', cond)) or t.get('winter_road') == 'no' or t.get('snowplowing') == 'no' or t.get('seasonal') not in (None, 'no')
            moto = 'motorcycle:conditional' in t
            try: large = float(t.get('width', '9').split()[0].replace(',', '.'))
            except ValueError: large = 9
            etroit = t.get('lanes') == '1' or large < 4.5
            tags.append((t['highway'], t.get('ref', ''), t.get('name', ''), hiver, moto, etroit, t.get('oneway') in ('yes', '-1')))
    Lecteur().apply_file(f'{W}/routes.osm.pbf', locations=True, idx='flex_mem')
    N = len(tags); off = np.array(off)
    ids, lons, lats = map(np.concatenate, (ids, lons, lats))
    log(N, 'tronçons,', len(ids), 'points')
    X, Y = pyproj.Transformer.from_crs(4326, 2154, always_xy=True).transform(lons, lats)
    _, inv, cnt = np.unique(ids, return_inverse=True, return_counts=True)
    usage = cnt[inv]; del inv, cnt

    # ---------------------------------------------------------------- chaînage des tronçons
    # À chaque nœud d'extrémité, on apparie les bouts qui se prolongent : même numéro d'abord, puis le plus droit.
    bouts = collections.defaultdict(list)
    def cap(i, fin):
        a, b = off[i], off[i+1] - 1
        if fin: a, b = b, max(b - 2, off[i])
        else: b = min(a + 2, b)
        return np.arctan2(Y[b] - Y[a], X[b] - X[a])
    for i in range(N):
        bouts[racine(int(ids[off[i]]))].append((i, 0)); bouts[racine(int(ids[off[i+1]-1]))].append((i, 1))
    lien = {}
    for nd, bs in bouts.items():
        if len(bs) < 2: continue
        caps = [cap(*b) for b in bs]; cand = []
        for a in range(len(bs)):
            for b in range(a + 1, len(bs)):
                ta, tb = tags[bs[a][0]], tags[bs[b][0]]
                d = abs((caps[a] - caps[b] + np.pi) % (2*np.pi) - np.pi)
                dev = np.degrees(np.pi - d)                     # 0 = tout droit
                seul = len(bs) == 2
                ra, rb = set(filter(None, ta[1].split(';'))), set(filter(None, tb[1].split(';')))
                meme = bool(ra & rb) or (not ra and not rb and ta[2] and ta[2] == tb[2])
                if meme: cout = dev
                elif seul and dev < 80: cout = 200 + dev
                elif dev < 45 and not (ra and rb): cout = 400 + dev
                else: continue
                cout += 30 * (ta[6] != tb[6])                    # au bout d'un îlot, préférer la suite à double sens
                cand.append((cout, a, b))
        pris = set()
        for _, a, b in sorted(cand):
            if a in pris or b in pris: continue
            pris |= {a, b}; lien[bs[a]] = bs[b]; lien[bs[b]] = bs[a]
    del bouts
    vu = np.zeros(N, bool); chaines = []
    def suivre(i, sortie):
        out = []
        while (i, sortie) in lien:
            i, e = lien[(i, sortie)]
            if vu[i]: break
            vu[i] = True; out.append((i, e)); sortie = 1 - e     # e = bout par lequel on entre
        return out
    for i in range(N):
        if vu[i]: continue
        vu[i] = True
        avant = suivre(i, 1); arriere = suivre(i, 0)
        chaines.append([(j, 1 - e) for j, e in reversed(arriere)] + [(i, 0)] + avant)
    log(len(chaines), 'chaînes')

    rp = np.isin(ids, np.fromiter(giratoire, np.int64))
    pickle.dump((ids, X, Y, off, tags, usage, rp, chaines), open(CACHE, 'wb'), protocol=4)
log('graphe prêt')

# ---------------------------------------------------------------- mesure des virages
with rasterio.open(f'{W}/bati.tif') as r: bati = r.read(1).astype(bool); T = r.transform
def en_ville(x, y):
    c = ((x - T.c) / 25).astype(int); l = ((T.f - y) / 25).astype(int)
    ok = (c >= 0) & (l >= 0) & (c < bati.shape[1]) & (l < bati.shape[0])
    o = np.zeros(len(x), bool); o[ok] = bati[l[ok], c[ok]]; return o

def lisse(v, k):
    p = k // 2; return np.convolve(np.pad(v, p, mode='edge'), np.ones(k) / k, 'valid')

def ruzzo(v):
    """Sous-suites de somme maximale (Ruzzo-Tompa) : [(début, fin)]."""
    I = []; cum = 0.0
    for i, s in enumerate(v):
        prec = cum; cum += s
        if s <= 0: continue
        l, r, a, b = prec, cum, i, i + 1
        while True:
            j = len(I) - 1
            while j >= 0 and I[j][0] >= l: j -= 1
            if j < 0 or I[j][1] >= r: I.append((l, r, a, b)); break
            l, a = I[j][0], I[j][2]; del I[j:]
    return [(a, b) for _, _, a, b in I]

def mesurer(lot):
    sections, km = [], 0.0
    for ch in chaines[lot::200]:
        idx = np.concatenate([np.arange(off[i], off[i+1])[::-1] if e else np.arange(off[i], off[i+1]) for i, e in ch])
        qui = np.concatenate([np.full(off[i+1] - off[i], i) for i, _ in ch])
        x, y = X[idx], Y[idx]
        d = np.hypot(np.diff(x), np.diff(y)); g = np.r_[True, d > 0.01]
        idx, qui, x, y = idx[g], qui[g], x[g], y[g]
        if len(x) < 3: continue
        s = np.r_[0, np.cumsum(np.hypot(np.diff(x), np.diff(y)))]
        km += s[-1] / 1000
        if s[-1] < L_MIN: continue
        n = int(s[-1] // PAS); si = np.arange(n + 1) * PAS
        xi, yi = np.interp(si, s, x), np.interp(si, s, y)
        xl, yl = lisse(xi, 3), lisse(yi, 3)
        th = np.unwrap(np.arctan2(np.diff(yl), np.diff(xl)))
        k = lisse(np.r_[0, np.diff(th), 0], 3)                   # radians par pas de 10 m
        # Angle vif à un carrefour : c'est un changement de route, pas un virage.
        cs = np.arctan2(np.diff(y), np.diff(x)); dv = np.abs((np.diff(cs) + np.pi) % (2*np.pi) - np.pi)
        for q in np.nonzero((dv > np.radians(50)) & (usage[idx[1:-1]] >= 3))[0] + 1:
            c = int(s[q] / PAS); k[max(0, c-4):c+5] = 0
        # Traversée d'un rond-point : saut entre deux tronçons, sans virage compté.
        for q in np.nonzero((np.diff(qui) != 0) & (np.diff(s) > 0.01) & rp[idx[:-1]] & rp[idx[1:]])[0]:
            k[max(0, int(s[q] / PAS) - 4):int(s[q+1] / PAS) + 5] = 0
        ville = en_ville(xi, yi); k[ville] = 0
        # Virages : suites de même sens, plus serrées que R_MAX
        sg = np.where(np.abs(k) > PAS / R_MAX / 1.6, np.sign(k), 0)
        br = np.nonzero(np.diff(sg))[0] + 1
        deb, fin = np.r_[0, br], np.r_[br, len(sg)]
        cum = np.r_[0, np.cumsum(np.abs(k))]
        ang = np.degrees(cum[fin] - cum[deb])
        vir = []
        pts = np.zeros(n + 1)
        for a, b, an in zip(deb, fin, ang):
            if sg[a] == 0 or an < ANGLE_MIN: continue
            r = PAS / np.abs(k[a:b]).max()
            if r > R_MAX: continue
            vir.append((a, b, an, r, sg[a]))
            pts[a:b] += min(an, 180) / (b - a)
        if DIAG and np.hypot(xi - DIAG[0], yi - DIAG[1]).min() < DIAG[2]:
            c = pts[:(n+1)//10*10].reshape(-1, 10).sum(1).round().astype(int)
            i0 = int(np.hypot(xi - DIAG[0], yi - DIAG[1]).argmin()) // 10
            log('DIAG', tags[ch[0][0]][:3], 'cellule', i0, 'deg/100 m :', c[max(0, i0-40):i0+40].tolist())
        if len(vir) < 6: continue
        m = (n + 1) // 10
        cel = pts[:m*10].reshape(m, 10).sum(1)
        for f, a, b in [(f, a, b) for f in (1, SOUPLE) for a, b in ruzzo(cel - f * SEUIL / 10)]:
            if (b - a) * 100 < L_MIN: continue
            # Un virage à cheval sur une limite appartient à la section : on l'étend pour le contenir en entier.
            v = [z for z in vir if z[1] > a * 10 and z[0] < b * 10]
            A = min([a * 10] + [z[0] for z in v]); B = max([b * 10] + [z[1] for z in v])
            long_km = (B - A) * PAS / 1000
            if len(v) < 6: continue
            # Section courte : exigence de densité, avec ou sans les virages de bord (ils ne doivent pas l'éliminer).
            somme = lambda vs: sum(min(z[2], 180) for z in vs)
            coeur = somme(z for z in v if z[0] >= a * 10 and z[1] <= b * 10 + 1) / ((b - a) / 10)
            if (b - a) < 20 and max(coeur, somme(v) / long_km) < f * DENSE: continue
            dans = (s >= A * PAS - 1) & (s <= B * PAS + 1)
            lg = collections.Counter(); ds = np.r_[np.diff(s), 0]
            for w, l in zip(qui[dans], ds[dans]): lg[w] += l
            tot = sum(lg.values())
            def maj(f):
                c = collections.Counter()
                for w, l in lg.items(): c[f(tags[w])] += l
                return c.most_common()
            if sum(l for w, l in lg.items() if tags[w][6]) > 0.4 * tot: continue     # chaussées séparées
            sens = [z[4] for z in v]
            sections.append(dict(souple=f < 1,
                x=xi[A:B+1], y=yi[A:B+1], km=long_km,
            virages=[(z[0] - A, z[1] - A, 0 if z[3] < 30 else 1 if z[3] < 70 else 2) for z in v],   # début, fin (pas de 10 m), type
                n=len(v), angle=sum(min(z[2], 180) for z in v),
                epingles=sum(z[2] >= 130 and z[3] < 30 for z in v), serres=sum(z[3] < 30 for z in v),
                moyens=sum(30 <= z[3] < 70 for z in v), larges=sum(z[3] >= 70 for z in v),
                alterne=sum(p != q for p, q in zip(sens, sens[1:])) / max(1, len(v) - 1),
                ville=float(ville[A:B].mean()), refs=maj(lambda t: t[1]), noms=maj(lambda t: t[2]), classes=maj(lambda t: t[0]),
                hiver=sum(l for w, l in lg.items() if tags[w][3]) / tot, moto=sum(l for w, l in lg.items() if tags[w][4]) / tot,
                etroit=sum(l for w, l in lg.items() if tags[w][5]) / tot))
    return sections, km

sections, km = [], 0.0
with multiprocessing.get_context('fork').Pool(6) as pool:
    for a, b in pool.imap(mesurer, range(200)): sections += a; km += b
log(f'{km:.0f} km analysés, {len(sections)} sections, {sum(s["km"] for s in sections):.0f} km retenus')
pickle.dump(dict(km=km, sections=sections), open(f'{W}/sections.pkl', 'wb'))
