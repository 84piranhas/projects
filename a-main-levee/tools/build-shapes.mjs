// Builds shapes.js: every subject's outline, projected, simplified and normalised.
//
//   node build-shapes.mjs <work-dir> <out-file>
//
// <work-dir> holds node_modules (world-atlas, us-atlas, topojson-client) and the
// france-geojson files departements.geojson and regions.geojson (see build-shapes.sh).
//
// Each subject is projected with an orthographic projection centred on itself (the
// shape as seen on a globe from straight above it, north up), only the outer ring of
// each polygon is kept (lakes and enclaves are filled), small or distant pieces are
// dropped, and the coordinates are scaled so that the larger side of the bounding box
// is Q units, then delta-encoded as integers.

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const [work, outFile] = process.argv.slice(2);
if (!work || !outFile) { console.error('usage: node build-shapes.mjs <work-dir> <out-file>'); process.exit(1); }
const require = createRequire(path.join(path.resolve(work), 'index.js'));
const topojson = require('topojson-client');
const world = require('world-atlas/countries-10m.json');
const usStates = require('us-atlas/states-10m.json');
const usCounties = require('us-atlas/counties-10m.json');
const frDeps = JSON.parse(fs.readFileSync(path.join(work, 'departements.geojson'), 'utf8'));
const frRegs = JSON.parse(fs.readFileSync(path.join(work, 'regions.geojson'), 'utf8'));

const Q = 4000;            // larger bbox side, in stored units
const TOL = 0.0012;        // simplification tolerance, fraction of the larger side
const MAX_POINTS = 480;    // per subject, after simplification
const MIN_PART = 0.03;     // a piece is kept if its area >= MIN_PART x the largest piece
const MAX_GAP = 0.25;      // ... and it lies within MAX_GAP x the largest piece's diagonal

// ---------------------------------------------------------------- sources

const worldByName = new Map();
for (const g of world.objects.countries.geometries) worldByName.set(g.properties.name, g);
function worldGeom(names) {
  const gs = names.map(n => { const g = worldByName.get(n); if (!g) throw new Error('unknown country ' + n); return g; });
  return gs.length === 1 ? topojson.feature(world, gs[0]).geometry : topojson.merge(world, gs);
}
function usGeom(topo, object, id) {
  const g = topo.objects[object].geometries.find(x => x.id === id);
  if (!g) throw new Error('unknown ' + object + ' ' + id);
  return topojson.feature(topo, g).geometry;
}
function frGeom(fc, code) {
  const f = fc.features.find(x => x.properties.code === code);
  if (!f) throw new Error('unknown code ' + code);
  return f.geometry;
}
function geometryOf(src) {
  if (src.world) return worldGeom([].concat(src.world));
  if (src.state) return usGeom(usStates, 'states', src.state);
  if (src.county) return usGeom(usCounties, 'counties', src.county);
  if (src.dep) return frGeom(frDeps, src.dep);
  if (src.reg) return frGeom(frRegs, src.reg);
  throw new Error('no source');
}

// ---------------------------------------------------------------- subjects

const CATS = [
  ['pays', 'Pays'], ['continents', 'Continents'], ['iles', 'Îles'], ['villes', 'Villes'],
  ['regions', 'Régions françaises'], ['departements', 'Départements'], ['etats', 'États américains'],
];

const S = [];
const add = (id, nom, cats, src, opt = {}) => S.push({ id, nom, cats, src, ...opt });

// Countries: [Natural Earth name, French name, slug, options]
const COUNTRIES = [
  ['France', 'France', 'france', { note: 'Métropole continentale (la Corse est un sujet à part)' }],
  ['Spain', 'Espagne', 'espagne', { note: 'Péninsule' }],
  ['Portugal', 'Portugal', 'portugal', { note: 'Continental' }],
  ['Italy', 'Italie', 'italie', { note: 'Avec la Sicile et la Sardaigne' }],
  ['Germany', 'Allemagne', 'allemagne'],
  ['United Kingdom', 'Royaume-Uni', 'royaume-uni', { note: 'Grande-Bretagne et Irlande du Nord' }],
  ['Ireland', 'Irlande', 'irlande', { note: 'L’État, sans l’Irlande du Nord' }],
  ['Belgium', 'Belgique', 'belgique'],
  ['Netherlands', 'Pays-Bas', 'pays-bas', { note: 'Partie européenne' }],
  ['Switzerland', 'Suisse', 'suisse'],
  ['Austria', 'Autriche', 'autriche'],
  ['Poland', 'Pologne', 'pologne'],
  ['Czechia', 'Tchéquie', 'tchequie'],
  ['Hungary', 'Hongrie', 'hongrie'],
  ['Romania', 'Roumanie', 'roumanie'],
  ['Bulgaria', 'Bulgarie', 'bulgarie'],
  ['Greece', 'Grèce', 'grece', { note: 'Continent, Eubée et Crète' }],
  ['Croatia', 'Croatie', 'croatie'],
  ['Norway', 'Norvège', 'norvege', { note: 'Sans le Svalbard' }],
  ['Sweden', 'Suède', 'suede'],
  ['Finland', 'Finlande', 'finlande'],
  ['Denmark', 'Danemark', 'danemark', { note: 'Jutland et grandes îles, sans le Groenland' , minPart: 0.08 }],
  ['Iceland', 'Islande', 'islande', { cats: ['pays', 'iles'] }],
  ['Ukraine', 'Ukraine', 'ukraine'],
  ['Turkey', 'Turquie', 'turquie', { note: 'Anatolie et Thrace', minPart: 0.02 }],
  ['Egypt', 'Égypte', 'egypte'],
  [['Somalia', 'Somaliland'], 'Somalie', 'somalie'],
  ['South Africa', 'Afrique du Sud', 'afrique-du-sud'],
  ['Algeria', 'Algérie', 'algerie'],
  ['Tunisia', 'Tunisie', 'tunisie'],
  ['Libya', 'Libye', 'libye'],
  ['Nigeria', 'Nigeria', 'nigeria'],
  ['Ethiopia', 'Éthiopie', 'ethiopie'],
  ['Kenya', 'Kenya', 'kenya'],
  ['Dem. Rep. Congo', 'RD Congo', 'rd-congo'],
  ['Namibia', 'Namibie', 'namibie'],
  ['Mozambique', 'Mozambique', 'mozambique'],
  ['Mali', 'Mali', 'mali'],
  ['Senegal', 'Sénégal', 'senegal'],
  ['Madagascar', 'Madagascar', 'madagascar', { cats: ['pays', 'iles'] }],
  ['United States of America', 'États-Unis', 'etats-unis', { note: 'Les 48 États contigus', maxGap: 0.05 }],
  ['Canada', 'Canada', 'canada', { note: 'Continent et terre de Baffin', minPart: 0.05 }],
  ['Mexico', 'Mexique', 'mexique'],
  ['Cuba', 'Cuba', 'cuba', { cats: ['pays', 'iles'] }],
  ['Brazil', 'Brésil', 'bresil'],
  ['Argentina', 'Argentine', 'argentine', { note: 'Continentale' }],
  ['Chile', 'Chili', 'chili', { note: 'Avec sa partie de la Terre de Feu' }],
  ['Peru', 'Pérou', 'perou'],
  ['Colombia', 'Colombie', 'colombie'],
  ['Venezuela', 'Venezuela', 'venezuela'],
  ['Bolivia', 'Bolivie', 'bolivie'],
  ['China', 'Chine', 'chine', { note: 'Continentale' }],
  ['India', 'Inde', 'inde'],
  ['Japan', 'Japon', 'japon', { note: 'Les quatre grandes îles' }],
  ['South Korea', 'Corée du Sud', 'coree-du-sud'],
  ['Vietnam', 'Viêt Nam', 'viet-nam'],
  ['Thailand', 'Thaïlande', 'thailande'],
  ['Nepal', 'Népal', 'nepal'],
  ['Pakistan', 'Pakistan', 'pakistan'],
  ['Afghanistan', 'Afghanistan', 'afghanistan'],
  ['Iran', 'Iran', 'iran'],
  ['Iraq', 'Irak', 'irak'],
  ['Saudi Arabia', 'Arabie saoudite', 'arabie-saoudite'],
  ['Kazakhstan', 'Kazakhstan', 'kazakhstan'],
  ['Mongolia', 'Mongolie', 'mongolie'],
  ['Sri Lanka', 'Sri Lanka', 'sri-lanka', { cats: ['pays', 'iles'] }],
  ['Taiwan', 'Taïwan', 'taiwan', { cats: ['pays', 'iles'] }],
  ['Australia', 'Australie', 'australie', { note: 'Avec la Tasmanie', minPart: 0.005 }],
  ['New Zealand', 'Nouvelle-Zélande', 'nouvelle-zelande', { note: 'Île du Nord et île du Sud' }],
];
for (const [ne, nom, id, opt = {}] of COUNTRIES) add(id, nom, opt.cats || ['pays'], { world: ne }, opt);

const AFRICA = ['Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cameroon',
  'Central African Rep.', 'Chad', 'Congo', 'Dem. Rep. Congo', "Côte d'Ivoire", 'Djibouti', 'Egypt',
  'Eq. Guinea', 'Eritrea', 'eSwatini', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea',
  'Guinea-Bissau', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Malawi', 'Mali', 'Mauritania', 'Morocco',
  'Mozambique', 'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'S. Sudan', 'Senegal', 'Sierra Leone',
  'Somalia', 'Somaliland', 'South Africa', 'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda',
  'W. Sahara', 'Zambia', 'Zimbabwe', 'Madagascar'];
const SOUTH_AMERICA = ['Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador', 'Guyana',
  'Paraguay', 'Peru', 'Suriname', 'Uruguay', 'Venezuela', 'France'];
const NORTH_AMERICA = ['Canada', 'United States of America', 'Mexico', 'Guatemala', 'Belize',
  'Honduras', 'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama'];
add('afrique', 'Afrique', ['continents'], { world: AFRICA }, { note: 'Avec Madagascar', minPart: 0.015 });
add('amerique-du-sud', 'Amérique du Sud', ['continents'], { world: SOUTH_AMERICA }, { at: [-60, -15], note: 'Partie continentale' });
add('amerique-du-nord', 'Amérique du Nord', ['continents'], { world: NORTH_AMERICA }, { at: [-100, 45], note: 'Partie continentale, jusqu’au Panama' });
add('antarctique', 'Antarctique', ['continents'], { world: 'Antarctica' }, { centre: [0, -90], note: 'Vue du pôle Sud, méridien de Greenwich en haut, avec les plates-formes de glace' });

// Islands
add('corse', 'Corse', ['iles', 'regions'], { reg: '94' });
add('sicile', 'Sicile', ['iles'], { world: 'Italy' }, { at: [14.2, 37.5] });
add('sardaigne', 'Sardaigne', ['iles'], { world: 'Italy' }, { at: [9, 40] });
add('crete', 'Crète', ['iles'], { world: 'Greece' }, { at: [24.9, 35.2] });
add('chypre', 'Chypre', ['iles'], { world: ['Cyprus', 'N. Cyprus', 'Cyprus U.N. Buffer Zone', 'Dhekelia', 'Akrotiri'] }, { at: [33, 35] });
add('majorque', 'Majorque', ['iles'], { world: 'Spain' }, { at: [2.95, 39.6] });
add('malte', 'Malte', ['iles'], { world: 'Malta' }, { at: [14.43, 35.88], note: 'L’île principale' });
add('grande-bretagne', 'Grande-Bretagne', ['iles'], { world: 'United Kingdom' }, { at: [-2, 53] });
add('irlande-ile', 'Irlande (l’île)', ['iles'], { world: ['Ireland', 'United Kingdom'] }, { at: [-8, 53] });
add('groenland', 'Groenland', ['iles'], { world: 'Greenland' });
add('tasmanie', 'Tasmanie', ['iles'], { world: 'Australia' }, { at: [146.5, -42] });
add('borneo', 'Bornéo', ['iles'], { world: ['Indonesia', 'Malaysia', 'Brunei'] }, { at: [114, 1] });
add('nouvelle-guinee', 'Nouvelle-Guinée', ['iles'], { world: ['Indonesia', 'Papua New Guinea'] }, { at: [140, -5] });
add('hispaniola', 'Hispaniola', ['iles'], { world: ['Haiti', 'Dominican Rep.'] }, { at: [-71, 19], note: 'Haïti et République dominicaine' });
add('reunion', 'La Réunion', ['iles'], { world: 'France' }, { at: [55.5, -21.1] });
add('martinique', 'Martinique', ['iles'], { world: 'France' }, { at: [-61, 14.65] });
add('guadeloupe', 'Guadeloupe', ['iles'], { world: 'France' }, { bbox: [-61.85, 15.9, -61.15, 16.55], minPart: 0.3, note: 'Basse-Terre et Grande-Terre' });
add('nouvelle-caledonie', 'Nouvelle-Calédonie', ['iles'], { world: 'New Caledonia' }, { at: [165.5, -21.5], note: 'La Grande Terre' });
add('tahiti', 'Tahiti', ['iles'], { world: 'Fr. Polynesia' }, { at: [-149.4, -17.65] });

// Cities
add('paris', 'Paris', ['villes', 'departements'], { dep: '75' }, { note: 'La commune, bois de Boulogne et de Vincennes compris' });
add('washington', 'Washington', ['villes'], { state: '11' }, { note: 'Le district de Columbia' });
add('manhattan', 'Manhattan', ['villes'], { county: '36061' }, { at: [-73.97, 40.78], note: 'L’île' });

// French régions (metropolitan; Corse is listed with the islands)
for (const f of frRegs.features) {
  if (f.properties.code === '94') continue;
  add('region-' + f.properties.code, f.properties.nom, ['regions'], { reg: f.properties.code });
}
// French départements (metropolitan)
for (const f of [...frDeps.features].sort((a, b) => a.properties.code.localeCompare(b.properties.code))) {
  if (f.properties.code === '75') continue; // Paris is listed with the cities
  add('dep-' + f.properties.code.toLowerCase(), f.properties.nom, ['departements'], { dep: f.properties.code }, { code: f.properties.code });
}
// US states (French names where usage differs)
const STATE_FR = {
  California: 'Californie', Florida: 'Floride', Georgia: 'Géorgie', Hawaii: 'Hawaï', Louisiana: 'Louisiane',
  'New Mexico': 'Nouveau-Mexique', 'North Carolina': 'Caroline du Nord', 'South Carolina': 'Caroline du Sud',
  'North Dakota': 'Dakota du Nord', 'South Dakota': 'Dakota du Sud', Pennsylvania: 'Pennsylvanie',
  Virginia: 'Virginie', 'West Virginia': 'Virginie-Occidentale', 'New York': 'État de New York',
  Washington: 'État de Washington',
};
const STATE_OPT = {
  Michigan: { note: 'Les deux péninsules' },
  Hawaii: { note: 'Les cinq plus grandes îles', minPart: 0.05, maxGap: 3 },
  Alaska: { note: 'Sans les îles Aléoutiennes', minPart: 0.03 },
};
for (const g of usStates.objects.states.geometries) {
  const fips = +g.id;
  if (fips > 56 || fips === 11) continue;
  const name = g.properties.name;
  add('us-' + name.toLowerCase().replace(/ /g, '-'), STATE_FR[name] || name, ['etats'], { state: g.id }, STATE_OPT[name] || {});
}

// ---------------------------------------------------------------- geometry

const RAD = Math.PI / 180;

function outerRings(geom) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.type === 'MultiPolygon' ? geom.coordinates : [];
  return polys.map(p => p[0]);
}
function pointInRing(pt, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
// Spherical mean direction of a set of lon/lat rings, as [lon, lat].
function centreOf(rings) {
  let x = 0, y = 0, z = 0;
  for (const r of rings) for (const [lo, la] of r) {
    const l = lo * RAD, p = la * RAD;
    x += Math.cos(p) * Math.cos(l); y += Math.cos(p) * Math.sin(l); z += Math.sin(p);
  }
  return [Math.atan2(y, x) / RAD, Math.atan2(z, Math.hypot(x, y)) / RAD];
}
// Orthographic projection centred on c; y grows downwards (screen convention).
// A ring with a point on the far side of the globe comes back as null.
function project(rings, c) {
  const l0 = c[0] * RAD, p0 = c[1] * RAD, sp0 = Math.sin(p0), cp0 = Math.cos(p0);
  return rings.map(r => {
    const out = [];
    for (const [lo, la] of r) {
      if (la < -89.5) continue; // Antarctica's closing edge along the pole
      const l = lo * RAD - l0, p = la * RAD;
      const cosc = sp0 * Math.sin(p) + cp0 * Math.cos(p) * Math.cos(l);
      if (cosc < 0.05) return null;
      out.push([Math.cos(p) * Math.sin(l), -(cp0 * Math.sin(p) - sp0 * Math.cos(p) * Math.cos(l))]);
    }
    return out;
  });
}
function signedArea(r) {
  let a = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]);
  return a / 2;
}
function bboxOf(rings) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const r of rings) for (const [x, y] of r) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}
function minGap(a, b) {
  // Sampled nearest-vertex distance; good enough to tell "nearby island" from "overseas".
  const sa = Math.max(1, Math.floor(a.length / 400)), sb = Math.max(1, Math.floor(b.length / 400));
  let d = Infinity;
  for (let i = 0; i < a.length; i += sa) for (let j = 0; j < b.length; j += sb) {
    d = Math.min(d, Math.hypot(a[i][0] - b[j][0], a[i][1] - b[j][1]));
  }
  return d;
}
// Douglas-Peucker on a closed ring.
function simplify(r, tol) {
  const n = r.length;
  if (n < 5) return r;
  // Anchor at vertex 0 and the vertex farthest from it.
  let far = 0, fd = -1;
  for (let i = 1; i < n; i++) { const d = Math.hypot(r[i][0] - r[0][0], r[i][1] - r[0][1]); if (d > fd) { fd = d; far = i; } }
  const keep = new Uint8Array(n); keep[0] = keep[far] = 1;
  const stack = [[0, far], [far, n]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const A = r[a], B = r[b % n];
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1e-12;
    let idx = -1, md = tol;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * (r[i][0] - A[0]) - dx * (r[i][1] - A[1])) / L;
      if (d > md) { md = d; idx = i; }
    }
    if (idx >= 0) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return r.filter((_, i) => keep[i]);
}

function build(sub) {
  const geom = geometryOf(sub.src);
  let rings = outerRings(geom).map(r => r.slice(0, -1)); // drop GeoJSON closing point
  if (sub.at) {
    rings = rings.filter(r => pointInRing(sub.at, r));
    if (rings.length !== 1) throw new Error(sub.id + ': ' + rings.length + ' rings contain the point');
  }
  if (sub.bbox) {
    const [a, b, c, d] = sub.bbox;
    rings = rings.filter(r => r.every(([lo, la]) => lo >= a && lo <= c && la >= b && la <= d));
  }
  // First pass: provisional centre on the largest ring (in lon/lat degrees, rough).
  const largestLL = rings.reduce((m, r) => (Math.abs(signedArea(r)) > Math.abs(signedArea(m)) ? r : m), rings[0]);
  let centre = centreOf([largestLL]);
  let proj = project(rings, centre);
  rings = rings.filter((_, i) => proj[i]);
  proj = proj.filter(Boolean);
  const keepRings = sel => {
    const areas = proj.map(r => Math.abs(signedArea(r)));
    const main = areas.indexOf(Math.max(...areas));
    const bb = bboxOf([proj[main]]), diag = Math.hypot(bb.w, bb.h);
    return proj.map((r, i) => i === main || (areas[i] >= (sub.minPart ?? MIN_PART) * areas[main] &&
      minGap(r, proj[main]) <= (sub.maxGap ?? MAX_GAP) * diag)).map((k, i) => (k ? sel[i] : null)).filter(Boolean);
  };
  rings = keepRings(rings);
  // Second pass: centre on what is kept, and project again.
  centre = sub.centre || centreOf(rings);
  proj = project(rings, centre);
  if (proj.some(r => !r)) throw new Error(sub.id + ': kept a ring beyond the horizon');
  // Normalise: area centroid at the origin, larger bbox side = 1.
  let A = 0, cx = 0, cy = 0;
  for (const r of proj) {
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const f = r[j][0] * r[i][1] - r[i][0] * r[j][1];
      A += f; cx += (r[j][0] + r[i][0]) * f; cy += (r[j][1] + r[i][1]) * f;
    }
  }
  cx /= 3 * A; cy /= 3 * A;
  const bb = bboxOf(proj), side = Math.max(bb.w, bb.h);
  let norm = proj.map(r => {
    const n = r.map(([x, y]) => [(x - cx) / side, (y - cy) / side]);
    return signedArea(n) < 0 ? n.reverse() : n;
  });
  // Simplify until the point budget is met.
  let tol = TOL, out;
  for (;;) {
    out = norm.map(r => simplify(r, tol)).filter(r => r.length >= 4);
    const pts = out.reduce((s, r) => s + r.length, 0);
    if (pts <= MAX_POINTS) break;
    tol *= 1.2;
  }
  // Quantise and delta-encode.
  const enc = out.map(r => {
    const q = r.map(([x, y]) => [Math.round(x * Q), Math.round(y * Q)]);
    const d = [q[0][0], q[0][1]];
    for (let i = 1; i < q.length; i++) {
      const dx = q[i][0] - q[i - 1][0], dy = q[i][1] - q[i - 1][1];
      if (dx || dy) d.push(dx, dy);
    }
    return d;
  });
  const o = { id: sub.id, nom: sub.nom, cats: sub.cats, r: enc };
  if (sub.note) o.note = sub.note;
  if (sub.code) o.code = sub.code;
  o.c = [+centre[0].toFixed(2), +centre[1].toFixed(2)];
  return o;
}

// ---------------------------------------------------------------- output

const ids = new Set();
const list = [];
for (const sub of S) {
  if (ids.has(sub.id)) throw new Error('duplicate id ' + sub.id);
  ids.add(sub.id);
  const o = build(sub);
  list.push(o);
  const pts = o.r.reduce((s, r) => s + r.length / 2, 0);
  console.log(sub.id.padEnd(28), String(o.r.length).padStart(2), 'pièce(s)', String(pts).padStart(4), 'points');
}

const header = `// Generated by tools/build-shapes.mjs — do not edit by hand.
// Sources: Natural Earth 4.1 via world-atlas 2.0.2 (public domain); US Census Bureau
// cartographic boundaries 2017 via us-atlas 3.0.1 (public domain); IGN Admin Express COG 2018
// via gregoiredavid/france-geojson (Licence ouverte Etalab).
// Each ring is [x0, y0, dx1, dy1, dx2, dy2, ...] in units of 1/${Q} of the larger bbox side,
// orthographic projection centred on the subject (c = [lon, lat]), y downwards.
`;
const body = 'window.SHAPES = ' + JSON.stringify({ q: Q, cats: CATS.map(([id, nom]) => ({ id, nom })), list })
  .replace(/\{"id"/g, '\n{"id"') + ';\n';
fs.writeFileSync(outFile, header + body);
console.log(list.length, 'sujets,', (Buffer.byteLength(header + body) / 1024).toFixed(0), 'Kio →', outFile);
