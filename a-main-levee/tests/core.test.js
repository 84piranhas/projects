// node --test a-main-levee/tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const Core = require('../core.js');

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'shapes.js'), 'utf8'), ctx);
const SHAPES = ctx.window.SHAPES;
const refOf = id => {
  const s = SHAPES.list.find(x => x.id === id);
  return Core.prepare(s.r.map(e => Core.decodeRing(e, SHAPES.q)));
};

const square = (x, y, a) => Float64Array.of(x, y, x + a, y, x + a, y + a, x, y + a);
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, `${msg || ''} ${a} vs ${b}`);

test('area and centroid of a square', () => {
  const m = Core.moments(Core.prepare([square(2, 3, 4)]));
  near(m.a, 16, 1e-9, 'area'); near(m.cx, 4, 1e-9, 'cx'); near(m.cy, 5, 1e-9, 'cy');
});

test('both orientations fill', () => {
  const sq = square(0, 0, 1), rev = new Float64Array(8);
  for (let i = 0; i < 4; i++) { rev[2 * i] = sq[2 * (3 - i)]; rev[2 * i + 1] = sq[2 * (3 - i) + 1]; }
  near(Core.moments(Core.prepare([rev])).a, 1, 1e-9);
});

test('intersection over union of two offset squares', () => {
  const A = Core.prepare([square(0, 0, 1)]), B = Core.prepare([square(0, 0, 1)]);
  const o = Core.overlap(A, B, 1, 0.5, 0, 400);
  near(o.a, 1, 1e-9); near(o.b, 1, 1e-9); near(o.i, 0.5, 1e-9);
  near(Core.iouOf(o), 1 / 3, 1e-9);
  // B scaled by 2 and moved: covers [1,3]x[1,3]; A is [0,1]x[0,1]: no overlap.
  near(Core.overlap(A, B, 2, 1, 1, 400).i, 0, 1e-12);
});

test('a loop that overshoots its start still counts once (non-zero rule)', () => {
  // A square traced one and a quarter times: the doubled corner must not become a hole.
  const r = Float64Array.of(0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0.5, 0);
  near(Core.moments(Core.prepare([r])).a, 1, 1e-9);
});

test('strokes drawn in opposite directions add up', () => {
  const a = Core.strokeRing([0, 0, 1, 0, 1, 1, 0, 1]);
  const b = Core.strokeRing([0.5, 0, 0.5, 1, 1.5, 1, 1.5, 0]); // clockwise in y-down
  near(Core.moments(Core.prepare([a, b])).a, 1.5, 1e-9);
});

test('alignment finds the placement of a scaled, shifted copy', () => {
  for (const id of ['france', 'italie', 'chili', 'japon']) {
    const R = refOf(id);
    const s = 340, tx = 512, ty = 380;
    // the same outline, placed, with a little hand tremor
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5);
    const rings = R.rings.map(r => Float64Array.from(r, (v, i) => (i % 2 ? v * s + ty : v * s + tx) + rnd() * 2));
    const U = Core.prepare(rings);
    const t = Core.align(U, R);
    // The tremor alone costs a few points on thin shapes: compare with the true placement.
    const truth = Core.iouOf(Core.overlap(U, R, s, tx, ty, 1200));
    assert.ok(t.iou >= truth - 0.002, `${id}: IoU ${t.iou} < ${truth}`);
    near(t.s, s, s * 0.02, `${id} scale`);
    near(t.tx, tx, 4, `${id} tx`); near(t.ty, ty, 4, `${id} ty`);
  }
});

test('a blob scores well below a faithful drawing', () => {
  const circle = [];
  for (let i = 0; i < 128; i++) circle.push(300 + 100 * Math.cos(i / 128 * 2 * Math.PI), 300 + 100 * Math.sin(i / 128 * 2 * Math.PI));
  const C = Core.prepare([Float64Array.from(circle)]);
  for (const id of ['france', 'italie', 'us-colorado']) {
    const t = Core.align(C, refOf(id));
    assert.ok(t.score < 0.45, `circle vs ${id}: ${t.score}`);
  }
});

test('contour score: the grid search matches a brute-force computation', () => {
  const brute = (U, R, t) => {
    const tau = Core.TOLERANCE * Math.max(R.maxX - R.minX, R.maxY - R.minY) * t.s;
    const us = Core.sampleRings(U.rings, 256), rs = Core.sampleRings(R.rings, 256);
    const du = Core.distances(us, R, t);
    const dr = Core.distances(rs.map((v, i) => (i % 2 ? v * t.s + t.ty : v * t.s + t.tx)), U, { s: 1, tx: 0, ty: 0 });
    let p = 0, r = 0;
    du.forEach(d => { p += Math.max(0, 1 - d / tau); }); dr.forEach(d => { r += Math.max(0, 1 - d / tau); });
    p /= du.length; r /= dr.length;
    return 2 * p * r / (p + r);
  };
  for (const id of ['france', 'japon', 'chili']) {
    const R = refOf(id);
    const U = Core.prepare(R.rings.map(r => Float64Array.from(Core.sampleRings([r], 300), (v, i) => v * 0.7 + 0.02 * Math.sin(i / 11) + 0.3)));
    const C = Core.contourScorer(U, R, Core.TOLERANCE);
    for (const t of [{ s: 0.7, tx: 0.3, ty: 0.3 }, { s: 0.62, tx: 0.33, ty: 0.28 }, { s: 0.9, tx: 0.2, ty: 0.35 }]) {
      near(C(t).score, brute(U, R, t), 1e-9, id);
    }
  }
});

test('contour score: scribbles and missing pieces both cost', () => {
  const R = refOf('italie'), place = r => Float64Array.from(r, (v, i) => v * 300 + 400);
  const all = Core.align(Core.prepare(R.rings.map(place)), R);
  const mainOnly = Core.align(Core.prepare([place(R.rings.reduce((m, r) => (Core.signedArea(r) > Core.signedArea(m) ? r : m)))]), R);
  const extra = Core.align(Core.prepare([...R.rings.map(place), Float64Array.of(100, 100, 160, 100, 160, 160, 100, 160)]), R);
  assert.ok(all.score > 0.99, 'all pieces ' + all.score);
  assert.ok(mainOnly.recall < 0.9 && mainOnly.precision > 0.95, `islands missing: ${mainOnly.recall} / ${mainOnly.precision}`);
  assert.ok(extra.precision < 0.95 && extra.recall > 0.95, `extra square: ${extra.precision} / ${extra.recall}`);
});

test('distances to the placed outline', () => {
  const R = Core.prepare([square(0, 0, 1)]);
  const d = Core.distances([0.5, 0.5, 2, 0.5, 0.5, -1], R, { s: 1, tx: 0, ty: 0 });
  near(d[0], 0.5, 1e-12); near(d[1], 1, 1e-12); near(d[2], 1, 1e-12);
});

test('every stored shape decodes to a normalised, non-empty outline', () => {
  assert.ok(SHAPES.list.length > 200);
  const ids = new Set();
  for (const s of SHAPES.list) {
    assert.ok(!ids.has(s.id), 'duplicate ' + s.id); ids.add(s.id);
    assert.ok(s.nom && s.cats.length && s.r.length, s.id);
    for (const c of s.cats) assert.ok(SHAPES.cats.some(k => k.id === c), s.id + ' category ' + c);
    const P = refOf(s.id), m = Core.moments(P);
    assert.ok(m.a > 0.01, s.id + ' area ' + m.a);
    near(Math.max(P.maxX - P.minX, P.maxY - P.minY), 1, 0.01, s.id + ' size');
    near(m.cx, 0, 0.02, s.id + ' cx'); near(m.cy, 0, 0.02, s.id + ' cy');
  }
});
