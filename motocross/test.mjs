// Vérifie que chaque circuit est finissable, avec et sans nitro : node motocross/test.mjs
import { readFileSync } from 'node:fs';
const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
(0, eval)(page.match(/<script id="moteur">([\s\S]*?)<\/script>/)[1]);
const M = globalThis.Moto;

const pilote = M.pilote;
let ok = true;
M.CIRCUITS.forEach((c, n) => {
  for (const [nom, relance] of [['sans nitro', false], ['nitro', true]]) {
    const j = M.course(n, 0); j.temps = 1e9;
    let i = 0, haut = 0; while (!j.fini && i++ < 30000) { haut += j.s !== c.surfaces[0]; M.step(j, pilote(j, relance)); if (!Number.isFinite(j.x + j.y + j.a)) throw new Error('position invalide'); }
    const s = j.images / 60, bon = j.fini && (s < M.LIMITES[n][0]);
    ok &&= bon;
    console.log(bon ? 'ok   ' : 'ÉCHEC', c.nom.padEnd(10), nom.padEnd(11), s.toFixed(1) + ' s', 'chutes', j.chutes, 'nitros', j.nitros, 'en hauteur', Math.round(100 * haut / i) + ' %', 'objets', j.pris.size + '/' + c.objets.length, 'x', Math.round(j.x) + '/' + c.arrivee, 'limites', M.LIMITES[n].join('/'));
  }
});
// Plateformes bien séparées : du terrain, entre elles, des grandes boucles et de leur couloir d'accès
M.CIRCUITS.forEach(c => {
  const [sol, ...dalles] = c.surfaces, pb = [], LIBRE = 28;
  dalles.forEach((d, n) => {
    const nom = 'dalle ' + (n + 1) + ' (x ' + d.x0 + ')'; let m = 1e9, v = 1e9;
    for (let x = d.x0; x < d.x0 + d.h.length - 1; x++) {
      const y = M.alt(d, x); m = Math.min(m, y - M.alt(sol, x));
      dalles.forEach((e, k) => { if (k > n && M.dans(e, x)) v = Math.min(v, Math.abs(M.alt(e, x) - y)); });
      for (const b of c.arcs) if (x > b.x - b.r - 20 && x < b.x + b.r + 20) v = Math.min(v, 0);
    }
    if (m < LIBRE) pb.push(nom + ' à ' + Math.round(m) + ' px du sol');
    if (v < 36) pb.push(nom + ' trop près d\'une autre piste');
  });
  for (const o of c.objets) for (const s of c.surfaces) if (M.dans(s, o.x)) { const e = o.y - M.alt(s, o.x); if (e < 8 && e > -16) pb.push('bonus ' + o.type + ' (x ' + o.x + ') dans une piste'); }
  ok &&= !pb.length;
  console.log(pb.length ? 'ÉCHEC' : 'ok   ', c.nom.padEnd(10), pb.length ? pb.join(' ; ') : dalles.length + ' plateformes bien séparées');
});

// Un saut à 45° doit être une parabole : même vitesse horizontale partout, retour à 45° à la hauteur de départ
{
  const c = { ...M.CIRCUITS[0], surfaces: [{ x0: 0, h: Array(2000).fill(0) }], sable: [], pierres: [], objets: [], ressorts: [], arcs: [], arrivee: 1e9 };
  const j = M.course(0, 0); Object.assign(j, { c, s: c.surfaces[0], etat: 'air', x: 100, y: 0.01, vx: 2, vy: 2, a: 0 });
  let sommet = 0, xs = 0; while (j.etat === 'air') { M.step(j, {}); if (j.y > sommet) { sommet = j.y; xs = j.x; } if (j.etat === 'air' && j.vx !== 2) ok = false; }
  const montee = xs - 100, descente = j.x - xs, bon = Math.abs(montee - descente) <= 4 && Math.abs(j.vy + 2) < 0.15; ok &&= bon;
  console.log(bon ? 'ok   ' : 'ÉCHEC', 'parabole : montée', montee.toFixed(0), 'px, descente', descente.toFixed(0), 'px, angle de retour', (Math.atan2(-j.vy, j.vx) * 180 / Math.PI).toFixed(0) + '°');
}

// Un salto, avec ou sans nitro, ne doit rien changer à la trajectoire
{
  const h = [...Array(300).fill(60), ...Array.from({ length: 50 }, (_, i) => 61 + i), ...Array(3000).fill(0)];
  const portee = (tir, sens) => {
    const c = { ...M.CIRCUITS[0], surfaces: [{ x0: 0, h }], sable: [], pierres: [], objets: [], ressorts: [], arcs: [], arrivee: 1e9 };
    const j = M.course(0, 0); Object.assign(j, { c, s: c.surfaces[0], x: 200, y: 60, v: 2, images: 99 });
    let vol = 0, x0 = 0;
    for (let i = 0; i < 600; i++) {
      const k = { a: true }; if (tir === 'décollage' && j.x > 340 && j.etat === 'sol' && !j.pousse) k.b = true;
      if (j.etat === 'air') { if (!vol++) x0 = j.x; if (tir === 'vol' && vol === 1) k.b = true; if (sens) k[sens] = true; }
      M.step(j, k); if (vol && j.etat !== 'air') break;
    }
    return j.x - x0;
  };
  for (const tir of ['sans', 'décollage', 'vol']) {
    const p = [null, 'gauche', 'droite'].map(s => portee(tir, s)), bon = Math.max(...p) - Math.min(...p) < 8; ok &&= bon;
    console.log(bon ? 'ok   ' : 'ÉCHEC', 'portée, nitro', tir.padEnd(9), ': à plat', p[0].toFixed(0), ', salto arrière', p[1].toFixed(0), ', salto avant', p[2].toFixed(0));
  }
}

// Mini-motards : un par salto complet réussi, quatre au plus, aucun sans salto, tous perdus à la chute
{
  const c = { ...M.CIRCUITS[0], surfaces: [{ x0: 0, h: Array(3000).fill(0) }], sable: [], pierres: [], objets: [], ressorts: [], arcs: [], arrivee: 1e9 };
  const j = M.course(0, 0); Object.assign(j, { c, s: c.surfaces[0], temps: 1e9 });
  const poser = (rot, a) => { Object.assign(j, { etat: 'air', x: 100, y: 1, vx: 2, vy: -1, a, rot, av: 0, pousse: 0 }); for (let i = 0; i < 5 && j.etat === 'air'; i++) M.step(j, {}); return j.motards; };
  const r = [poser(0, 0), poser(200, 0), poser(360, 0), poser(-360, 0), poser(720, 0), poser(360, 0), poser(0, 180)], attendu = [0, 0, 1, 2, 4, 4, 0];
  const bon = r.join() === attendu.join(); ok &&= bon;
  console.log(bon ? 'ok   ' : 'ÉCHEC', 'mini-motards :', r.join(' → '));
}

// Chaque grande boucle doit s'attraper avec une seule nitro tirée juste avant le sommet
M.CIRCUITS.forEach((c, n) => c.arcs.forEach(b => {
  let largeur = 0; const pic = b.x - 42;
  for (let o = -40; o <= 0; o++) {
    const j = M.course(n, 0); j.x = pic - 160; j.y = M.alt(j.s, j.x); j.v = 2; j.images = 99;
    let tir = false, pris = false;
    for (let i = 0; i < 500 && j.x < pic + 150; i++) {
      const k = pilote(j, false); if (!tir && j.x >= pic + o) k.b = tir = true;
      M.step(j, k); pris ||= j.etat === 'arc';
    }
    largeur += pris;
  }
  ok &&= largeur >= 12;
  console.log(largeur >= 12 ? 'ok   ' : 'ÉCHEC', c.nom.padEnd(10), 'grande boucle', b.x, 'fenêtre', largeur, 'px');
}));
// Toute arrivée en vol sur une grande boucle doit accrocher, quels que soient l'angle et la vitesse
{
  const b = { x: 600, y: 300, r: 42 }, c = { ...M.CIRCUITS[0], surfaces: [{ x0: 0, h: Array(3000).fill(0) }], sable: [], pierres: [], objets: [], ressorts: [], arcs: [b], arrivee: 1e9 };
  let g = 1, pris = 0, rate = 0; const alea = () => (g = g * 16807 % 2147483647) / 2147483647;
  for (let n = 0; n < 10000; n++) {
    const a = (alea() * 130 - 50) * Math.PI / 180, v = 1.5 + alea() * 1.8, j = M.course(0, 0);
    Object.assign(j, { c, s: c.surfaces[0], etat: 'air', x: 480 + alea() * 110, y: 170 + alea() * 130, vx: v * Math.cos(a), vy: v * Math.sin(a), a: a * 57.3, axe: a * 57.3, pousse: alea() < .6 ? 20 : 0, images: 99 });
    for (let i = 0; i < 150; i++) {
      const d0 = Math.hypot(j.x - b.x, j.y + 7 - b.y); M.step(j, {});
      if (j.etat !== 'air') { if (j.etat === 'arc') pris++; break; }
      const dx = j.x - b.x, dy = j.y + 7 - b.y, p = (Math.atan2(dx, -dy) + 2 * Math.PI) % (2 * Math.PI);
      if (p > .45 && p < 1.5 * Math.PI && d0 < b.r && Math.hypot(dx, dy) >= b.r) { rate++; break; }
    }
  }
  ok &&= !rate && pris > 1000;
  console.log(rate ? 'ÉCHEC' : 'ok   ', 'grandes boucles :', pris, 'contacts accrochés,', rate, 'traversés');
}
// Équité : sans nitro, l'adversaire ne va jamais plus vite qu'un joueur aux réceptions parfaites, et il part avec le même stock
M.CIRCUITS.forEach((c, n) => [0, 1, 2].forEach(v => {
  const j = M.course(n, v), r = M.rival(n, v); j.temps = 1e9;
  for (let i = 0; i < 600; i++) { M.step(j, pilote(j, false)); M.step(r, pilote(r, false)); }
  const bon = r.bride <= 1 && M.course(n, v).nitros === M.rival(n, v).nitros && (v < 2 || Math.abs(r.x - j.x) < 0.01); ok &&= bon;
  if (!bon) console.log('ÉCHEC', c.nom, 'niveau', 'ABC'[v], 'adversaire avantagé');
}));
// L'adversaire doit être plus rapide du niveau A au niveau C
M.CIRCUITS.forEach((c, n) => {
  const t = [0, 1, 2].map(v => { const j = M.rival(n, v); let i = 0; while (!j.fini && i++ < 9000) M.step(j, M.champion(j, j.prix)); return j.fini ? j.images / 60 : 999; });
  const bon = t[0] > t[1] && t[1] > t[2] && t[0] < 99; ok &&= bon;
  console.log(bon ? 'ok   ' : 'ÉCHEC', c.nom.padEnd(10), 'adversaire A / B / C :', t.map(x => x.toFixed(1)).join(' / '), 's');
});
process.exit(ok ? 0 : 1);
