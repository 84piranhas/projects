#!/usr/bin/env python3
"""Écrit data/communes.json : communes de métropole et de Corse, de la plus peuplée à la moins peuplée.

Source : API Découpage administratif (geo.api.gouv.fr, données IGN et INSEE, Licence Ouverte).
"""
import json, pathlib, urllib.request
URL = 'https://geo.api.gouv.fr/communes?fields=nom,code,codeDepartement,centre,mairie,population&format=json'
L = json.load(urllib.request.urlopen(urllib.request.Request(URL, headers={'Accept': 'application/json'}), timeout=120))
L = [c for c in L if len(c['codeDepartement']) == 2 and (c.get('mairie') or c.get('centre'))]
lieu = lambda c: (c.get('mairie') or c['centre'])['coordinates']      # la mairie : le centre du territoire peut être loin du bourg
L.sort(key=lambda c: (-(c.get('population') or 0), c['nom']))
S = pathlib.Path(__file__).parent / 'data' / 'communes.json'
json.dump([[c['nom'], c['codeDepartement'], round(lieu(c)[1], 3), round(lieu(c)[0], 3)] for c in L],
          open(S, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(L), 'communes,', S.stat().st_size // 1024, 'Ko')
