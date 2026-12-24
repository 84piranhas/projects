// node --test cout-invisible/tests/*.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('../model.js'), X = require('../texts.js');
const plain = s => s.replace(/\u00a0/g, ' ');
const say = (a, l) => X.build(a, M.compute(a), l);

test('durées', () => {
  assert.equal(plain(X.dur(2.6333, 'fr')), '2 h 38'); assert.equal(plain(X.dur(2.6333, 'en')), '2 h 38 min');
  assert.equal(plain(X.dur(-2.1333, 'fr', true)), '−2 h 08'); assert.equal(plain(X.dur(0.3667, 'fr', true)), '+22 min');
  assert.equal(X.dur(0.001, 'fr', true), '0'); assert.equal(plain(X.dur(0.9999, 'fr')), '1 h');
});

test('les deux cas donnent les titres des infographies', () => {
  const r = say(M.CASES.repetition, 'fr'), s = say(M.CASES.saturation, 'fr');
  assert.equal(plain(r.verdict.title), 'Dépanner une fois est neutre. Recommencer coûte 2 h 08 par demande.');
  assert.match(plain(r.share.title), /Au-delà de 15 %/);
  assert.match(plain(s.verdict.title), /fait perdre 1 h 30/);
  assert.match(plain(s.week.text), /de 25 h à 7 h \(−72 %\)/);
});

test('dix mille saisies au hasard : pas de valeur cassée, commentaires cohérents avec le calcul', () => {
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = (lo, hi, st) => rnd() < 0.12 ? lo : lo + Math.round(rnd() * (hi - lo) / st) * st;
  for (let i = 0; i < 10000; i++) {
    const tC1 = pick(0, 8, 1 / 12);
    const a = { tC1, tC2: rnd() < 0.3 ? tC1 : Math.min(tC1, pick(0, 8, 1 / 12)), tT: pick(0, 8, 1 / 12), s: pick(0, 3, 1 / 12), q: pick(0, 3, 1 / 12),
      R: pick(0, 2, 1 / 12), U: rnd() < 0.6 ? 0 : pick(-4, 20, 1 / 6), Ddev: pick(1, 60, 1), V: pick(0, 60, 0.5), N: pick(1, 20, 1), f: pick(0.05, 1, 0.05),
      H: pick(10, 50, 0.5), n: pick(1, 60, 1), L: pick(0, 100, 1), S: pick(0, 100, 0.5), p: pick(0, 1, 0.05), g: pick(0, 2, 0.05) };
    const m = M.compute(a);
    for (const l of ['fr', 'en']) {
      const t = say(a, l), all = JSON.stringify(t);
      assert.ok(!/NaN|undefined|\bnull\b|Infinity|\[object/.test(all), all);
      assert.ok(t.advice.length >= 1 && t.advice.length <= 3);
      if (l === 'fr') {
        for (const [b, bal] of [[t.balances[0], m.first], [t.balances[1], m.next]]) if (b) {
          if (/entreprise y gagnent/.test(b.note)) assert.ok(bal > 0 && !b.gain.startsWith('−'));
          if (/entreprise y perd/.test(b.note)) assert.ok(bal < 0);
        }
        assert.equal(t.balances.length, m.learns ? 2 : 1); assert.equal(t.rules.length, m.learns ? 2 : 1);
        if (/lui-même/.test(t.rules[t.rules.length - 1].text)) assert.ok(m.next < 0);
        if (m.D < -1 / 120) assert.match(t.verdict.text, /n’a plus de temps/);
        if (m.pStar !== null && a.L > 0) assert.match(t.share.title, /Au-delà/);
        if (!m.learns) assert.ok(!/fois suivantes|récurrente /.test(t.U.title + t.tT.title));
      }
    }
  }
});
