// node --test cout-invisible/tests/*.test.js
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const M = require('../model.js');

const near = (a, b, msg, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${msg || ''} ${a} vs ${b}`);
const min = h => Math.round(h * 60);

test('cas 1, saturation : chiffres de l’infographie', () => {
  const a = M.CASES.saturation, m = M.compute(a);
  near(m.K, 70); near(m.load, 45); near(m.D, 25); near(m.load2, 63); near(m.D2, 7);
  near(m.gainFirst, 1.5); near(m.first, -1.5);
  near(1 - m.D2 / m.D, 0.72);
  // une vraie urgence change le résultat
  near(M.compute({ ...a, tC1: 4, tC2: 4, U: 10 }).first, 10.5);
});

test('cas 2, répétition : chiffres de l’infographie', () => {
  const a = M.CASES.repetition, m = M.compute(a);
  near(m.E, 0.3); assert.equal(min(m.X), 158);
  assert.equal(min(m.first), 22); assert.equal(min(m.next), -128);
  near(m.gainFirst, 2.5); near(m.gainNext, 0);
  near(m.K, 63); near(m.load, 7.5); near(m.D, 38);
  assert.equal(min(m.weekly), -640);
  near(m.pStar, 0.14667, 'bascule', 1e-4);
  assert.equal(m.kStar, 2);
  assert.deepEqual([1, 2, 3, 4, 5].map(k => min(M.via(a, m.X, k))), [158, 316, 474, 632, 790]);
  assert.deepEqual([1, 2, 3, 4, 5].map(k => min(M.alone(a, k))), [180, 210, 240, 270, 300]);
  assert.ok(Math.abs(m.first) < m.tol, 'la première fois est neutre');
});

test('chaque seuil annule bien le bilan de la première fois', () => {
  const a = M.CASES.repetition, m = M.compute(a);
  for (const key of ['tC1', 'tT', 's', 'q', 'R', 'U', 'Ddev', 'V'])
    near(M.compute({ ...a, [key]: m.at[key] }).first, 0, key);
  near(M.compute({ ...a, tT: m.at.tTnext }).next, 0, 'tTnext');
  near(M.compute({ ...a, U: m.at.Unext }).next, 0, 'Unext');
  near(M.compute({ ...a, p: m.pStar }).weekly, 0, 'pStar');
  near(M.compute({ ...a, L: m.Lmax }).D, 0, 'Lmax');
});

test('kStar est le premier nombre d’opérations où l’autonomie gagne', () => {
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 3000; i++) {
    const tC1 = Math.round(rnd() * 48) / 6;
    const a = { ...M.CASES.repetition, tC1, tC2: Math.round(rnd() * tC1 * 6) / 6, tT: Math.round(rnd() * 18) / 6,
      q: rnd(), U: rnd() < 0.3 ? rnd() * 3 : 0, V: rnd() * 20 };
    const m = M.compute(a);
    let k = Infinity;
    for (let j = 1; j <= 400; j++) if (M.alone(a, j) < M.via(a, m.X, j) - 1e-9) { k = j; break; }
    if (m.kStar <= 400) assert.equal(m.kStar, k, JSON.stringify(a)); else assert.equal(k, Infinity);
  }
});

test('valeurs limites : aucun NaN', () => {
  const zero = Object.fromEntries(Object.keys(M.CASES.repetition).map(k => [k, 0]));
  const m = M.compute({ ...zero, Ddev: 1 });
  for (const [k, v] of Object.entries(m)) if (typeof v === 'number') assert.ok(!Number.isNaN(v), k);
  assert.equal(m.Lmax, Infinity); assert.equal(m.pStar, null);
});
