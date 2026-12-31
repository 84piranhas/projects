'use strict';
/* =====================================================================
   Catalogue : types de bouteilles (silhouette + repères), icônes
   d'emplacement, et reconnaissance automatique d'après le nom saisi.
   Aucune donnée personnelle ici : ce fichier est public.
   ===================================================================== */

/* ---------- silhouettes ----------
   p : demi-profil, du goulot au culot, dans un cadre 48 × 122 (axe à x = 24, sol à y = 120).
       [demi-largeur, y] = droite ; [h1, y1, h2, y2, demi-largeur, y] = courbe.
       Échelle commune : 1 unité ≈ 3 mm, les bouteilles gardent leurs vraies proportions.
   top : bouchage, cap : bas de la capsule, lab : [haut, hauteur] de l'étiquette,
   liq : couleur du liquide (verre clair), fill : niveau du liquide.                     */
const TYPES = {
  /* ----- vins ----- */
  bordeaux: {
    label: 'Bordeaux', fam: 'vin', p: [[5, 17], [5, 44], [5, 50, 13, 49, 13, 57], [13, 117], [13, 119, 12, 120, 11, 120]], cap: 37, lab: [69, 30],
    forme: 'Épaules hautes et marquées, qui retiennent le dépôt au service.',
    service: 'Rouge 16–18 °C, blanc 9–11 °C, liquoreux 8–10 °C', garde: '5 à 15 ans, bien plus pour les grands crus',
    avec: 'Agneau, entrecôte, canard ; foie gras et roquefort avec les liquoreux',
  },
  bourgogne: {
    label: 'Bourgogne', fam: 'vin', p: [[5, 19], [5, 40], [5, 55, 14.2, 58, 14.2, 75], [14.2, 117], [14.2, 119, 13, 120, 12, 120]], cap: 38, lab: [80, 26],
    forme: 'Épaules tombantes et corps large.',
    service: 'Rouge 14–16 °C, blanc 11–13 °C', garde: '3 à 10 ans, davantage pour les premiers et grands crus',
    avec: 'Volaille, bœuf bourguignon, époisses ; poisson en sauce avec les blancs',
  },
  rhone: {
    label: 'Rhône', fam: 'vin', p: [[5, 17], [5, 42], [5, 53, 13.6, 56, 13.6, 70], [13.6, 117], [13.6, 119, 12.4, 120, 11.4, 120]], cap: 37, lab: [80, 26], crest: 64,
    forme: 'Proche de la bourguignonne, souvent ornée d\'un écusson en relief.',
    service: 'Rouge 15–17 °C, blanc 10–12 °C', garde: '3 à 10 ans ; 10 à 20 ans pour hermitage, cornas ou côte-rôtie',
    avec: 'Daube, gibier, agneau, plats relevés',
  },
  loire: {
    label: 'Loire', fam: 'vin', p: [[5, 15], [5, 38], [5, 55, 13, 60, 13, 77], [13, 117], [13, 119, 12, 120, 11, 120]], cap: 34, lab: [82, 24],
    forme: 'Cousine élancée de la bourguignonne.',
    service: 'Rouge 14–16 °C, blanc 8–11 °C', garde: '1 à 5 ans ; chenins et liquoreux bien davantage',
    avec: 'Fromage de chèvre, huîtres, poissons de rivière, charcuterie',
  },
  alsace: {
    label: 'Alsace', fam: 'vin', p: [[4.6, 2], [4.6, 22], [5, 46, 12, 54, 12, 82], [12, 117], [12, 119, 11, 120, 10, 120]], cap: 22, lab: [84, 22],
    forme: 'La flûte : haute, fine, sans épaules, imposée par l\'appellation.',
    service: 'Blanc 8–10 °C', garde: '2 à 5 ans, 10 ans et plus pour les grands crus',
    avec: 'Choucroute, munster, poisson, cuisine asiatique',
  },
  champagne: {
    label: 'Champagne et bulles', short: 'Bulles', fam: 'vin', p: [[5.6, 14], [5.6, 21], [6, 30], [7, 54, 15, 57, 15, 78], [15, 115], [15, 119, 13, 120, 12, 120]], top: 'foil', cap: 49, lab: [82, 23],
    forme: 'Verre épais et cul profond, pour tenir environ 6 bars de pression.',
    service: '8–10 °C', garde: 'Brut sans année : 2 à 3 ans ; millésimé : 5 à 10 ans et plus',
    avec: 'Apéritif, fruits de mer, volaille, comté',
  },
  provence: {
    label: 'Provence et Corse', short: 'Provence', fam: 'vin', p: [[5, 13], [5, 38], [5, 49, 13, 49, 13, 60], [13, 73, 10.4, 75, 10.4, 86], [10.4, 98, 13.6, 99, 13.6, 110], [13.6, 117], [13.6, 119, 12.6, 120, 11.6, 120]], cap: 33, lab: [66, 15],
    forme: 'La flûte à corset : taille serrée et hanches basses.',
    service: 'Rosé et blanc 8–12 °C, rouge 16–18 °C', garde: 'Rosé : 1 à 2 ans ; bandol rouge : 10 ans et plus',
    avec: 'Grillades, bouillabaisse, légumes du soleil, tapenade',
  },
  sudouest: {
    label: 'Languedoc et Sud-Ouest', short: 'Sud-Ouest', fam: 'vin', p: [[5.2, 18], [5.2, 43], [5.2, 50, 14, 48, 14, 57], [12.8, 117], [12.8, 119, 11.8, 120, 10.8, 120]], cap: 35, lab: [66, 36],
    forme: 'Le plus souvent une bordelaise, parfois alourdie et légèrement conique.',
    service: 'Rouge 15–17 °C, blanc 8–11 °C', garde: '2 à 8 ans ; cahors et madiran 10 ans et plus',
    avec: 'Cassoulet, confit de canard, grillades ; huîtres avec le picpoul',
  },
  jura: {
    label: 'Jura et Savoie', short: 'Jura', fam: 'vin', p: [[5.2, 28], [5.2, 52], [5.2, 57, 14.4, 54, 14.4, 61], [13.2, 117], [13.2, 119, 12.2, 120, 11.2, 120]], top: 'wax', cap: 42, lab: [73, 26],
    forme: 'Le clavelin : trapu, 62 cl, réservé au vin jaune.',
    service: 'Vin jaune 14–16 °C, autres blancs 8–12 °C', garde: 'Vin jaune : 50 ans et plus ; autres : 2 à 10 ans',
    avec: 'Poulet aux morilles, comté, truite, fondue',
  },
  doux: {
    label: 'Porto et vins doux', short: 'Porto, doux', fam: 'vin', p: [[5, 22], [5, 27], [5, 31, 7.2, 32, 7.2, 37], [7.2, 43, 5.4, 44, 5.4, 49], [5.4, 54, 13.4, 52, 13.4, 60], [13.4, 117], [13.4, 119, 12.4, 120, 11.4, 120]], top: 'cork', cap: 0, lab: [70, 30],
    forme: 'Épaules carrées et col souvent renflé.',
    service: '8–10 °C en blanc, 12–16 °C en rouge', garde: 'Prêts à boire pour la plupart ; porto vintage : 15 ans et plus',
    avec: 'Fromages bleus, melon, chocolat, foie gras',
  },
  monde: {
    label: 'Autres vins', fam: 'vin', p: [[5, 18], [5, 42], [5, 53, 13, 52, 13, 65], [13, 117], [13, 119, 12, 120, 11, 120]], cap: 35, lab: [74, 28],
    forme: 'Toutes les formes : chaque région a ses habitudes.',
    service: 'Rouge 15–18 °C, blanc et rosé 8–12 °C', garde: '2 à 5 ans, davantage pour barolo, rioja ou ribera',
    avec: 'La cuisine du pays, le plus souvent',
  },
  /* ----- apéritifs et autres ----- */
  anis: {
    label: 'Pastis et anisés', short: 'Pastis', fam: 'autre', p: [[4.8, 17], [4.8, 36], [4.8, 46, 13.4, 44, 13.4, 56], [13.4, 117], [13.4, 119, 12.4, 120, 11.4, 120]], top: 'screw', topc: '#1d4e8f', cap: 0, lab: [64, 34], liq: '#e3b23c', fill: 42,
    forme: 'Bouteille droite, verre clair sur un liquide doré.',
    service: 'Allongé de cinq volumes d\'eau fraîche', garde: 'Des années, debout et jamais au réfrigérateur',
    avec: 'Olives, anchoïade, sardines grillées',
  },
  apero: {
    label: 'Vermouths et bitters', short: 'Vermouths', fam: 'autre', p: [[5, 11], [5, 34], [5, 51, 12.6, 48, 12.6, 63], [12.6, 117], [12.6, 119, 11.6, 120, 10.6, 120]], top: 'screw', topc: '#1f2a24', cap: 0, round: 84, liq: '#c23a2b', fill: 40,
    forme: 'Élancée, souvent en verre clair pour montrer la couleur.',
    service: 'Frais, sur glace ou allongé', garde: 'Ouvert : au frais, 1 à 2 mois pour un vermouth, plus pour un bitter',
    avec: 'Antipasti, olives, parmesan',
  },
  whisky: {
    label: 'Whisky', fam: 'autre', p: [[5.2, 31], [5.2, 46], [5.2, 53, 14.4, 49, 14.4, 58], [14.4, 117], [14.4, 119, 13.6, 120, 12.6, 120]], top: 'cork', cap: 0, lab: [70, 36], liq: '#c67a24', fill: 54,
    forme: 'Col court et corps cylindrique, bouchon de liège à tête.',
    service: '18–20 °C, une goutte d\'eau si besoin', garde: 'Debout ; ouvert, 1 à 2 ans',
    avec: 'Saumon fumé, chocolat noir, fromages affinés',
  },
  rhum: {
    label: 'Rhum', fam: 'autre', p: [[5.2, 40], [5.2, 52], [5.4, 62, 15.6, 60, 15.6, 73], [15, 117], [15, 119, 14, 120, 13, 120]], top: 'cork', cap: 0, lab: [78, 28], liq: '#9c4f1c', fill: 62,
    forme: 'Souvent trapue et ronde, inspirée des flacons anciens.',
    service: 'Blanc en ti-punch, vieux à 18–20 °C', garde: 'Debout ; ouvert, 1 à 2 ans',
    avec: 'Accras, ananas rôti, chocolat',
  },
  gin: {
    label: 'Gin, vodka, tequila', short: 'Gin, vodka', fam: 'autre', p: [[5.4, 42], [5.4, 57], [5.4, 61, 14, 58, 14, 66], [14, 116], [14, 119, 12.6, 120, 11.6, 120]], top: 'cork', cap: 0, lab: [76, 26], liq: '#b9dbe4', fill: 63,
    forme: 'Flacon d\'apothicaire, transparent, épaules franches.',
    service: 'Gin sur glace, vodka très froide', garde: 'Debout ; ouvert, plusieurs années',
    avec: 'Saumon fumé, ceviche, blinis',
  },
  cognac: {
    label: 'Cognac, armagnac, calvados', short: 'Cognac', fam: 'autre', p: [[4.8, 42], [4.8, 60], [5, 73, 19, 71, 19, 94], [19, 112, 16, 120, 11, 120]], top: 'cork', cap: 0, lab: [86, 20], liq: '#b65f1e', fill: 74,
    forme: 'Carafe ventrue au col fin.',
    service: '18–20 °C, en verre tulipe', garde: 'Debout ; ne vieillit plus en bouteille',
    avec: 'Chocolat, tarte Tatin, café',
  },
  liqueur: {
    label: 'Liqueurs et crèmes', short: 'Liqueurs', fam: 'autre', p: [[4.8, 32], [4.8, 53], [13, 62], [13, 117], [13, 119, 12.4, 120, 11.6, 120]], top: 'screw', topc: '#b08a3c', cap: 0, lab: [76, 24], liq: '#8fae3a', fill: 59,
    forme: 'Épaules droites, souvent carrée et facettée.',
    service: 'Fraîche, 8–12 °C, ou en cocktail', garde: 'Ouverte : 1 à 2 ans ; quelques mois pour les crèmes',
    avec: 'Desserts aux fruits, glaces, café',
  },
  eaudevie: {
    label: 'Eaux-de-vie de fruits', short: 'Eaux-de-vie', fam: 'autre', p: [[4, 6], [4, 42], [4, 55, 8.8, 52, 8.8, 66], [8.8, 117], [8.8, 119, 8, 120, 7.4, 120]], top: 'cork', cap: 0, lab: [78, 26], liq: '#a9ccd2', fill: 50,
    forme: 'Haute, étroite et transparente.',
    service: '8–12 °C, en petit verre', garde: 'Debout ; ouverte, plusieurs années',
    avec: 'Sorbets, tartes aux fruits, fin de repas',
  },
  biere: {
    label: 'Bières', fam: 'autre', p: [[4.4, 43], [4.4, 58], [5, 70, 10, 69, 10, 82], [10, 117], [10, 119, 9.2, 120, 8.4, 120]], top: 'crown', cap: 0, lab: [86, 22], glass: '#6b3d18',
    forme: 'Verre brun, qui protège de la lumière, et capsule couronne.',
    service: 'Blonde 4–6 °C, abbaye et trappiste 8–12 °C', garde: 'Avant la date ; certaines bières fortes se gardent 5 ans',
    avec: 'Burger, moules, carbonade, fromages',
  },
  cidre: {
    label: 'Cidres et poirés', short: 'Cidres', fam: 'autre', p: [[5.4, 22], [5.4, 38], [6.4, 58, 14, 60, 14, 78], [14, 116], [14, 119, 12.6, 120, 11.6, 120]], top: 'wire', cap: 0, round: 92, glass: '#5c7434',
    forme: 'Champenoise allégée, bouchon et muselet.',
    service: '8–10 °C', garde: 'Dans les 2 ans',
    avec: 'Crêpes, camembert, tarte aux pommes',
  },
  soft: {
    label: 'Sans alcool et sirops', short: 'Sans alcool', fam: 'autre', p: [[4.8, 24], [4.8, 42], [5, 56, 12.4, 54, 12.4, 68], [12.4, 117], [12.4, 119, 11.4, 120, 10.4, 120]], top: 'swing', cap: 0, lab: [80, 22], liq: '#ef8f7c', fill: 50,
    forme: 'Limonadière à bouchon mécanique.',
    service: 'Bien frais', garde: 'Selon la date ; au réfrigérateur après ouverture',
    avec: 'Apéritif, goûter, cocktails',
  },
  autre: {
    label: 'Autre bouteille', short: 'Autre', fam: 'autre', p: [[4.6, 40], [4.6, 58], [5, 70, 16.6, 78, 16.6, 104], [16.6, 116, 15, 120, 12, 120]], top: 'ball', cap: 0, liq: '#a9b8ae', fill: 76,
    forme: 'Tout ce qui ne rentre pas ailleurs.',
    service: 'Selon la bouteille', garde: 'Selon la bouteille',
    avec: 'À découvrir',
  },
};

const COLORS = { rouge: 'Rouge', blanc: 'Blanc', rose: 'Rosé' };
const PRICES = ['', 'Moins de 10 €', '10 à 20 €', '20 à 40 €', '40 à 80 €', 'Plus de 80 €'];
const FOODS = ['Viande rouge', 'Agneau', 'Volaille', 'Porc et veau', 'Gibier', 'Charcuterie', 'Poisson', 'Fruits de mer',
  'Fromage', 'Légumes', 'Cuisine épicée', 'Foie gras', 'Dessert', 'Chocolat', 'Apéritif'];

/* ---------- dessin d'une bouteille ---------- */
const AXIS = 24;
function outline(p) {
  const end = s => s.slice(-2), n = x => +x.toFixed(2), last = end(p[p.length - 1]);
  let d = `M${n(AXIS + p[0][0])} ${p[0][1]}`;
  for (const s of p.slice(1)) d += s.length === 2 ? `L${n(AXIS + s[0])} ${s[1]}`
    : `C${n(AXIS + s[0])} ${s[1]} ${n(AXIS + s[2])} ${s[3]} ${n(AXIS + s[4])} ${s[5]}`;
  d += `L${n(AXIS - last[0])} ${last[1]}`;
  for (let i = p.length - 1; i > 0; i--) {
    const s = p[i], [h, y] = end(p[i - 1]);
    d += s.length === 2 ? `L${n(AXIS - h)} ${y}` : `C${n(AXIS - s[2])} ${s[3]} ${n(AXIS - s[0])} ${s[1]} ${n(AXIS - h)} ${y}`;
  }
  return d + 'Z';
}
for (const t of Object.values(TYPES)) { t.d = outline(t.p); t.w = Math.max(...t.p.map(s => s[s.length - 2])); }

/* ---------- niveau d'une bouteille entamée ----------
   0 = pleine (rien n'est affiché) ; sinon la part restante, en % du volume. */
const LEVELS = { 75: 'entamée', 50: 'à moitié', 25: 'au quart' };
// Les bouteilles qu'on ouvre sans les finir : le réglage leur est proposé d'office.
const KEEPS = new Set(['doux', 'anis', 'apero', 'whisky', 'rhum', 'gin', 'cognac', 'liqueur', 'eaudevie', 'soft', 'autre']);
// Hauteur du liquide pour une part du volume : on empile des tranches (surface ~ largeur au carré) depuis le culot.
function levelY(t, part) {
  const w = [], end = s => s.slice(-2);
  for (let i = 1; i < t.p.length; i++) {
    const [h0, y0] = end(t.p[i - 1]), s = t.p[i];
    for (let k = 0; k <= 80; k++) {
      const u = k / 80, v = 1 - u, mix = (a, b, c, d) => v ** 3 * a + 3 * v * v * u * b + 3 * v * u * u * c + u ** 3 * d;
      const [h, y] = s.length === 2 ? [h0 + (s[0] - h0) * u, y0 + (s[1] - y0) * u] : [mix(h0, s[0], s[2], s[4]), mix(y0, s[1], s[3], s[5])];
      w[Math.round(y * 2)] = h;
    }
  }
  const from = Math.round((t.fill || Math.max(t.cap, t.p[0][1]) + 4) * 2);
  let total = 0, sum = 0, last = 0;
  for (let y = from; y < 240; y++) { w[y] = last = w[y] ?? last; total += last * last; }
  for (let y = 239; y >= from; y--) { sum += w[y] ** 2; if (sum >= total * part / 100) return y / 2; }
  return from / 2;
}
for (const t of Object.values(TYPES)) t.lv = Object.fromEntries(Object.keys(LEVELS).map(k => [k, levelY(t, +k)]));

const bar = (h, y, height, fill, rx = 0) => `<rect x="${AXIS - h}" y="${y}" width="${2 * h}" height="${height}" rx="${rx}" fill="${fill}"/>`;

// La couleur se lit à la capsule et à l'étiquette ; le verre suit l'usage (foncé en rouge, clair en rosé).
// Entamée : le liquide baisse, et l'étiquette devient translucide pour laisser voir le niveau.
function bottle(type, color, level) {
  const t = TYPES[type] || TYPES.autre, key = TYPES[type] ? type : 'autre', wine = t.fam === 'vin';
  const [n, y0] = t.p[0], tint = wine ? `var(--${color || 'neutre'})` : 'var(--neutre)';
  let glass = t.glass || 'var(--verre)', liq = t.liq;
  if (wine && type !== 'champagne') {
    if (color === 'rose') liq = 'var(--rose)';
    else if (color === 'blanc') { if (type === 'provence' || type === 'bordeaux') liq = 'var(--blanc)'; else glass = 'var(--verre-clair)'; }
  }
  if (liq) glass = 'var(--verre-nu)';
  let top = '', inside = '';
  const ly = level && t.lv[level];
  if (liq) inside += `<rect y="${ly || t.fill || t.cap + 4}" width="48" height="122" fill="${liq}"/>`;
  else if (ly) inside += `<rect width="48" height="${ly}" fill="var(--vide)"/>`;
  if (t.cap) inside += `<rect width="48" height="${t.cap}" fill="${tint}"/>`;
  if (t.crest) inside += `<path d="M20.5 ${t.crest - 5}h7v4.5c0 2.6-2 4-3.5 4.8-1.5-.8-3.5-2.2-3.5-4.8z" fill="rgba(255,255,255,.32)"/>`;
  if (ly) inside += '<g opacity=".38">';
  if (t.lab) {
    const [y, h] = t.lab;
    inside += `<rect y="${y}" width="48" height="${h}" fill="var(--papier)"/><rect y="${y + 2}" width="48" height="2.2" fill="${wine ? tint : liq || glass}"/>`
      + `<rect x="17" y="${y + h * .42}" width="14" height="2" rx="1" fill="#4a4a42"/>` + (h > 20 ? `<rect x="19.5" y="${y + h * .42 + 4.4}" width="9" height="1.5" rx=".75" fill="#9a988c"/>` : '');
  }
  if (t.round) inside += `<circle cx="${AXIS}" cy="${t.round}" r="8.6" fill="var(--papier)"/><circle cx="${AXIS}" cy="${t.round}" r="6.2" fill="${liq || '#c9463b'}"/>`
    + (type === 'cidre' ? `<path d="M24 ${t.round - 6}q.5-3.4 3.6-3.6-.4 3.2-3.6 3.6z" fill="#3f7a3c"/>` : `<rect x="15" y="${t.round - 1.6}" width="18" height="3.2" fill="#23231f"/>`);
  if (ly) inside += `</g><rect y="${ly - .8}" width="48" height="1.6" fill="#fff" opacity=".75"/>`;
  inside += `<rect x="${AXIS - t.w * .76}" width="2.2" height="122" fill="#fff" opacity=".26"/><rect x="${AXIS + t.w * .52}" width="${t.w}" height="122" fill="#000" opacity=".13"/>`;
  switch (t.top) {
    case 'foil': top = `<path d="M17.2 14q-.6-6 6.800-6t6.800 6z" fill="${tint}"/>` + bar(6.9, 19, 3, tint, 1); break;
    case 'wax': top = bar(5.9, y0, 4, tint, 1.2); break;
    case 'cork': top = bar(n + 1.6, y0 - 6, 5, 'var(--bois)', 1.2) + bar(n - 1.4, y0 - 2, 2.4, '#d9b98c') + bar(n + .7, y0, 2.6, 'var(--rim)', 1); break;
    case 'screw': top = bar(n + .6, y0 - 1, 10, t.topc || '#3a3a36', 1); break;
    case 'crown': top = bar(n + 1.2, y0 - 2, 4, '#c9a23a', 1); break;
    case 'wire': top = `<path d="M18.600 22v-4q0-4 5.400-4t5.400 4v4z" fill="#c9a77c"/><path d="M19 17h10M24 13.500v13M18.600 27h10.800" stroke="#b9b7ac" stroke-width="1.100" fill="none"/>`; break;
    case 'swing': top = bar(3.6, y0 - 6, 6, '#efeae0', 1.6) + bar(4.4, y0 - .8, 1.8, '#c8452f', .8) + `<path d="M19.600 ${y0 - 3}L17.800 ${y0 + 9}h12.400L28.400 ${y0 - 3}" stroke="#9a9a92" stroke-width="1.200" fill="none"/>`; break;
    case 'ball': top = `<circle cx="${AXIS}" cy="${y0 - 6}" r="5.400" fill="var(--verre-nu)" stroke="var(--rim)" stroke-width="1"/>` + bar(5.6, y0 - 1, 2.6, 'var(--rim)', 1); break;
    default: top = bar(n + .9, y0, 3.4, tint, 1);
  }
  return `<svg class="bt" viewBox="0 0 48 122" aria-hidden="true"><path d="${t.d}" fill="${glass}"/><g clip-path="url(#cp-${key})">${inside}</g>`
    + `<path d="${t.d}" fill="none" stroke="var(--rim)" stroke-width="1"/>${top}</svg>`;
}
const clipDefs = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(TYPES).map(([k, t]) => `<clipPath id="cp-${k}"><path d="${t.d}"/></clipPath>`).join('')}</defs></svg>`;

/* ---------- icônes ---------- */
const svgIcon = body => `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${body}</svg>`;
const PLACE_TYPES = {
  cave:    { label: 'Cave (sous-sol)', icon: svgIcon('<path d="M2.500 10.500h27"/><path d="M5 28.500V17.500a11 7 0 0 1 22 0v11z"/><path d="M8.500 15.500h4v4h4v4h4v4.800"/><path d="M6 6.500h3M14.500 6.500h3M23 6.500h3"/>') },
  frigo:   { label: 'Cave à vin réfrigérée', icon: svgIcon('<rect x="5.500" y="2.500" width="21" height="25" rx="2.500"/><path d="M9 27.500v2M23 27.500v2M5.500 18h21"/><circle cx="11" cy="22.800" r="1.700"/><circle cx="16" cy="22.800" r="1.700"/><circle cx="21" cy="22.800" r="1.700"/><path d="M16 5.700v9.200M12 8l8 4.600M20 8l-8 4.600"/>') },
  placard: { label: 'Placard', icon: svgIcon('<rect x="3.500" y="4" width="25" height="22" rx="2"/><path d="M16 4v22M7 26v3M25 26v3M13 13.500v3.500M19 13.500v3.500"/>') },
  cuisine: { label: 'Cuisine', icon: svgIcon('<path d="M6 15h20v8.500a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z"/><path d="M6 18.500H2.500M26 18.500h3.500M12 11c-2-2 2-3.500 0-6M17 11c-2-2 2-3.500 0-6M22 11c-2-2 2-3.500 0-6"/>') },
  etagere: { label: 'Étagère ou autre', icon: svgIcon('<path d="M4.500 3v26M27.500 3v26M4.500 14.500h23M4.500 26h23"/><path d="M10 14.500V9.500l1-1.500V5h2v3l1 1.500v5M18 26v-5l1-1.500v-3h2v3l1 1.500v5"/>') },
};
const ICON = {
  plus: svgIcon('<path d="M16 6v20M6 16h20"/>'),
  minus: svgIcon('<path d="M6 16h20"/>'),
  gift: svgIcon('<rect x="4.500" y="11" width="23" height="6" rx="1.500"/><path d="M6.500 17v10.500h19V17M16 11v16.500M16 11c-7 0-8-7-4-7 3 0 4 4 4 7zM16 11c7 0 8-7 4-7-3 0-4 4-4 7z"/>'),
  heart: svgIcon('<path d="M16 27S4 20 4 11.800A6.300 6.300 0 0 1 16 9a6.300 6.300 0 0 1 12 2.800C28 20 16 27 16 27z"/>'),
  pencil: svgIcon('<path d="M5 27l1.500-6.500L21 6l5 5-14.500 14.500zM18 9l5 5"/>'),
  move: svgIcon('<path d="M5 16h21M18 8l8 8-8 8"/>'),
  back: svgIcon('<path d="M11 7l-6 6 6 6M5 13h14a7 7 0 0 1 0 14h-5"/>'),
  trash: svgIcon('<path d="M6 9h20M12 9V5.500h8V9M8.500 9l1.200 18h12.600l1.200-18"/>'),
  cal: svgIcon('<rect x="4" y="6" width="24" height="22" rx="2.500"/><path d="M4 13h24M10.500 3v6M21.500 3v6M11 20.500l3.500 3.500 6.500-7"/>'),
  search: svgIcon('<circle cx="14" cy="14" r="8.500"/><path d="M20.500 20.500L27.500 27.500"/>'),
  shelf: svgIcon('<path d="M3 27h26M8 27V14l1.500-3V5h3v6l1.500 3v13M18 27V14l1.500-3V5h3v6l1.500 3v13"/>'),
  gear: svgIcon('<path d="M4 9h13M24 9h4M4 23h4M15 23h13"/><circle cx="20.500" cy="9" r="3.500"/><circle cx="11.500" cy="23" r="3.500"/>'),
  lock: svgIcon('<rect x="6" y="14" width="20" height="14" rx="2.500"/><path d="M10.500 14v-4a5.500 5.500 0 0 1 11 0v4M16 19.500v3"/>'),
  list: svgIcon('<path d="M11 8h17M11 16h17M11 24h17M4.500 8h1M4.500 16h1M4.500 24h1"/>'),
};

/* ---------- reconnaissance d'après le nom ----------
   [type, couleur, noms, origine ?]. Le nom le plus long trouvé l'emporte
   (« Corton-Charlemagne » passe avant « Corton »). Sans origine précisée,
   le nom lui-même sert d'appellation ; '' = ne rien remplir.            */
const HINTS = [
  ['bordeaux', 'rouge', ['Bordeaux', 'Bordeaux Supérieur', 'Médoc', 'Haut-Médoc', 'Margaux', 'Pauillac', 'Saint-Julien', 'Saint-Estèphe', 'Moulis', 'Listrac', 'Graves', 'Pessac-Léognan', 'Saint-Émilion', 'Saint-Émilion Grand Cru', 'Montagne Saint-Émilion', 'Lussac Saint-Émilion', 'Puisseguin Saint-Émilion', 'Pomerol', 'Lalande-de-Pomerol', 'Fronsac', 'Canon-Fronsac', 'Castillon', 'Côtes de Bourg', 'Blaye', 'Côtes de Bordeaux']],
  ['bordeaux', 'blanc', ['Sauternes', 'Barsac', 'Entre-deux-Mers', 'Loupiac', 'Cadillac', 'Sainte-Croix-du-Mont', 'Bordeaux Blanc']],
  ['bourgogne', 'rouge', ['Bourgogne', 'Gevrey-Chambertin', 'Chambertin', 'Chambolle-Musigny', 'Musigny', 'Morey-Saint-Denis', 'Vosne-Romanée', 'Échezeaux', 'Nuits-Saint-Georges', 'Vougeot', 'Clos de Vougeot', 'Pommard', 'Volnay', 'Corton', 'Aloxe-Corton', 'Beaune', 'Savigny-lès-Beaune', 'Chorey-lès-Beaune', 'Pernand-Vergelesses', 'Santenay', 'Maranges', 'Mercurey', 'Givry', 'Irancy', 'Marsannay', 'Fixin', 'Monthélie', 'Auxey-Duresses', 'Côte de Nuits', 'Côte de Beaune', 'Hautes-Côtes de Nuits', 'Hautes-Côtes de Beaune', 'Passetoutgrain', 'Beaujolais', 'Beaujolais-Villages', 'Morgon', 'Fleurie', 'Moulin-à-Vent', 'Brouilly', 'Côte de Brouilly', 'Juliénas', 'Chénas', 'Chiroubles', 'Régnié', 'Saint-Amour']],
  ['bourgogne', 'blanc', ['Chablis', 'Petit Chablis', 'Meursault', 'Montrachet', 'Puligny-Montrachet', 'Chassagne-Montrachet', 'Corton-Charlemagne', 'Saint-Aubin', 'Saint-Romain', 'Pouilly-Fuissé', 'Pouilly-Vinzelles', 'Saint-Véran', 'Viré-Clessé', 'Mâcon', 'Mâcon-Villages', 'Rully', 'Montagny', 'Bouzeron', 'Bourgogne Aligoté', 'Aligoté', 'Saint-Bris', 'Bourgogne Blanc']],
  ['rhone', 'rouge', ['Côtes du Rhône', 'Côtes du Rhône Villages', 'Châteauneuf-du-Pape', 'Gigondas', 'Vacqueyras', 'Crozes-Hermitage', 'Hermitage', 'Saint-Joseph', 'Cornas', 'Côte-Rôtie', 'Rasteau', 'Cairanne', 'Vinsobres', 'Lirac', 'Ventoux', 'Luberon', 'Costières de Nîmes', 'Beaumes-de-Venise']],
  ['rhone', 'blanc', ['Condrieu', 'Château-Grillet', 'Saint-Péray']],
  ['rhone', 'rose', ['Tavel']],
  ['loire', 'rouge', ['Chinon', 'Bourgueil', 'Saint-Nicolas-de-Bourgueil', 'Saumur-Champigny']],
  ['loire', 'blanc', ['Sancerre', 'Pouilly-Fumé', 'Muscadet', 'Muscadet Sèvre et Maine', 'Vouvray', 'Montlouis', 'Savennières', 'Quincy', 'Reuilly', 'Menetou-Salon', 'Coteaux du Layon', 'Quarts de Chaume', 'Bonnezeaux', 'Cheverny', 'Jasnières']],
  ['loire', 'rose', ['Cabernet d\'Anjou', 'Rosé de Loire', 'Rosé d\'Anjou']],
  ['loire', '', ['Anjou', 'Saumur', 'Touraine', 'Val de Loire']],
  ['alsace', 'blanc', ['Alsace', 'Alsace Grand Cru', 'Edelzwicker', 'Muscat d\'Alsace']],
  ['alsace', 'blanc', ['Riesling', 'Gewurztraminer', 'Gewürztraminer', 'Sylvaner', 'Pinot Gris', 'Pinot Blanc'], 'Alsace'],
  ['champagne', 'blanc', ['Champagne', 'Crémant', 'Crémant de Bourgogne', 'Crémant d\'Alsace', 'Crémant de Loire', 'Crémant de Bordeaux', 'Crémant du Jura', 'Crémant de Limoux', 'Crémant de Die', 'Prosecco', 'Cava', 'Franciacorta', 'Blanquette de Limoux', 'Clairette de Die']],
  ['champagne', 'blanc', ['Moët', 'Veuve Clicquot', 'Ruinart', 'Bollinger', 'Deutz', 'Pol Roger', 'Taittinger', 'Laurent-Perrier', 'Billecart-Salmon', 'Krug', 'Dom Pérignon', 'Nicolas Feuillatte', 'Mumm', 'Drappier', 'Roederer'], 'Champagne'],
  ['champagne', 'rouge', ['Lambrusco']],
  ['provence', 'rose', ['Provence', 'Côtes de Provence', 'Coteaux d\'Aix', 'Coteaux d\'Aix-en-Provence', 'Coteaux Varois']],
  ['provence', 'rouge', ['Bandol', 'Les Baux-de-Provence', 'Patrimonio', 'Ajaccio', 'Corse', 'Palette']],
  ['provence', 'blanc', ['Cassis', 'Bellet']],
  ['sudouest', 'rouge', ['Corbières', 'Minervois', 'Minervois La Livinière', 'Fitou', 'Faugères', 'Saint-Chinian', 'Pic Saint-Loup', 'Terrasses du Larzac', 'La Clape', 'Languedoc', 'Pays d\'Oc', 'Côtes du Roussillon', 'Côtes du Roussillon Villages', 'Roussillon', 'Collioure', 'Cahors', 'Madiran', 'Bergerac', 'Pécharmant', 'Fronton', 'Gaillac', 'Buzet', 'Irouléguy', 'Saint-Mont', 'Marcillac']],
  ['sudouest', 'blanc', ['Picpoul de Pinet', 'Picpoul', 'Limoux', 'Jurançon', 'Monbazillac', 'Pacherenc du Vic-Bilh', 'Côtes de Gascogne', 'Saussignac']],
  ['jura', 'blanc', ['Vin jaune', 'Château-Chalon', 'Arbois', 'Côtes du Jura', 'L\'Étoile', 'Jura', 'Savoie', 'Vin de Savoie', 'Apremont', 'Chignin', 'Chignin-Bergeron', 'Roussette de Savoie']],
  ['jura', 'rouge', ['Mondeuse'], 'Savoie'],
  ['jura', 'rouge', ['Poulsard', 'Ploussard', 'Trousseau'], 'Jura'],
  ['doux', 'rouge', ['Porto', 'Banyuls', 'Maury', 'Marsala']],
  ['doux', 'blanc', ['Rivesaltes', 'Muscat de Rivesaltes', 'Muscat de Beaumes-de-Venise', 'Muscat de Frontignan', 'Madère', 'Xérès', 'Pineau des Charentes', 'Floc de Gascogne', 'Macvin', 'Tokaj', 'Tokaji', 'Porto Blanc']],
  ['monde', 'rouge', ['Rioja', 'Ribera del Duero', 'Priorat', 'Chianti', 'Chianti Classico', 'Barolo', 'Barbaresco', 'Barbera d\'Asti', 'Barbera d\'Alba', 'Brunello di Montalcino', 'Bolgheri', 'Valpolicella', 'Amarone', 'Montepulciano d\'Abruzzo', 'Nero d\'Avola', 'Primitivo', 'Douro', 'Etna Rosso']],
  ['monde', 'rouge', ['Malbec', 'Zinfandel', 'Carménère', 'Pinotage'], ''],
  ['monde', 'blanc', ['Vinho Verde', 'Soave', 'Rueda', 'Albariño', 'Rías Baixas', 'Pinot Grigio', 'Gavi']],
  ['anis', '', ['Pastis', 'Ricard', 'Pernod', 'Ouzo', 'Raki', 'Arak', 'Absinthe', 'Casanis', 'Henri Bardouin', 'Pastis 51'], ''],
  ['apero', '', ['Martini', 'Campari', 'Aperol', 'Suze', 'Lillet', 'Vermouth', 'Noilly Prat', 'Dubonnet', 'Byrrh', 'Cinzano', 'Dolin', 'Salers', 'Avèze', 'Saint-Raphaël', 'Picon', 'Bitter', 'Antica Formula', 'Gentiane'], ''],
  ['whisky', '', ['Whisky', 'Whiskey', 'Bourbon', 'Scotch', 'Single Malt', 'Lagavulin', 'Laphroaig', 'Talisker', 'Ardbeg', 'Glenfiddich', 'Glenlivet', 'Glenmorangie', 'Macallan', 'Jack Daniel\'s', 'Jack Daniels', 'Jameson', 'Nikka', 'Chivas', 'Johnnie Walker', 'Aberlour', 'Ballantine\'s', 'Ballantines', 'Oban', 'Bowmore', 'Caol Ila', 'Bushmills', 'Four Roses', 'Maker\'s Mark'], ''],
  ['rhum', '', ['Rhum', 'Rum', 'Cachaça', 'Trois Rivières', 'Diplomatico', 'Zacapa', 'Havana Club', 'La Mauny', 'Damoiseau', 'Don Papa', 'Neisson', 'Punch', 'Rhum arrangé'], ''],
  ['gin', '', ['Gin', 'Vodka', 'Tequila', 'Mezcal', 'Hendrick\'s', 'Hendricks', 'Bombay Sapphire', 'Tanqueray', 'Absolut', 'Grey Goose', 'Citadelle', 'Zubrowka', 'Aquavit'], ''],
  ['cognac', '', ['Cognac', 'Armagnac', 'Bas-Armagnac', 'Calvados', 'Brandy', 'Hennessy', 'Rémy Martin', 'Martell', 'Courvoisier', 'Fine Champagne'], ''],
  ['liqueur', '', ['Liqueur', 'Cointreau', 'Grand Marnier', 'Chartreuse', 'Limoncello', 'Baileys', 'Amaretto', 'Crème de cassis', 'Crème de mûre', 'Crème de pêche', 'Get 27', 'Get 31', 'Génépi', 'Triple sec', 'Kahlua', 'Bénédictine', 'Jägermeister', 'St-Germain', 'Malibu', 'Curaçao', 'Izarra', 'Marie Brizard', 'Sambuca', 'Guignolet'], ''],
  ['eaudevie', '', ['Eau-de-vie', 'Poire Williams', 'Mirabelle', 'Kirsch', 'Grappa', 'Quetsche', 'Vieille prune', 'Marc de Bourgogne', 'Marc de Champagne', 'Marc de Gewurztraminer', 'Schnaps'], ''],
  ['biere', '', ['Bière', 'Chouffe', 'Chimay', 'Leffe', 'Duvel', 'Orval', 'Rochefort', 'Westmalle', 'Karmeliet', 'IPA', 'Stout', 'Guinness', 'Lager', 'Pilsner', 'Grimbergen'], ''],
  ['cidre', '', ['Cidre', 'Poiré'], ''],
  ['soft', '', ['Sirop', 'Jus', 'Limonade', 'Tonic', 'Sans alcool', 'Kombucha', 'Ginger beer', 'Schweppes', 'Jus de pomme', 'Jus de raisin', 'Pétillant sans alcool'], ''],
];
const norm = s => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\bst\b/g, 'saint').replace(/\bste\b/g, 'sainte');
const HINT_INDEX = HINTS.flatMap(([type, color, names, region]) => names.map(n => ({ key: ` ${norm(n)} `, type, color, region: region === undefined ? n : region })))
  .sort((a, b) => b.key.length - a.key.length);

// Devine type, couleur et appellation : { type, color, region } ou null.
function guess(name) {
  const s = ` ${norm(name)} `, hit = HINT_INDEX.find(h => s.includes(h.key));
  if (!hit) return null;
  let { type, color, region } = hit;
  if (TYPES[type].fam === 'vin') {
    if (/ (rose|rosato|rosado) /.test(s)) color = 'rose';
    else if (/ (blanc|blanche|white|bianco|blanco) /.test(s) && !/ blanc de noirs? /.test(s)) color = 'blanc';
    else if (/ (rouge|red|rosso|tinto) /.test(s)) color = 'rouge';
  }
  return { type, color, region };
}
