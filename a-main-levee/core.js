/* À main levée — geometry core, shared by the page and the Node tests.
 *
 * Shapes are lists of rings; a ring is a flat array [x0, y0, x1, y1, ...], closed implicitly.
 * Filled areas follow the non-zero winding rule, so a hand-drawn loop that crosses itself
 * near its start still counts as one filled region.
 *
 * Areas are measured by horizontal scanlines: on each row the filled spans are found
 * exactly (as real-valued intervals), so the only discretisation is the row spacing.
 * That makes the overlap of two shapes a continuous function of their placement, which
 * the alignment below needs.
 *
 * The score shown to the player is a contour score (see contourScorer): the area overlap
 * (intersection over union) is lenient with compact shapes — a plain circle covers 77 % of
 * France's union — and harsh with thin ones such as Chile, whereas the contour score
 * spreads drawings of all shapes over the same range.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Core = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ------------------------------------------------------------ decoding */

  // A stored ring is [x0, y0, dx1, dy1, ...] in units of 1/q; returns absolute floats.
  function decodeRing(enc, q) {
    const out = new Float64Array(enc.length);
    let x = 0, y = 0;
    for (let i = 0; i < enc.length; i += 2) {
      x += enc[i]; y += enc[i + 1];
      out[i] = x / q; out[i + 1] = y / q;
    }
    return out;
  }

  /* ------------------------------------------------------------ preparation */

  // Edge table of a shape, sorted by lower y, plus its bounding box.
  function prepare(rings) {
    let n = 0;
    for (const r of rings) n += r.length >> 1;
    const y0 = new Float64Array(n), y1 = new Float64Array(n), x0 = new Float64Array(n),
      k = new Float64Array(n), w = new Int8Array(n);
    let m = 0, minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const r of rings) {
      const len = r.length >> 1;
      for (let i = 0; i < len; i++) {
        const j = i + 1 === len ? 0 : i + 1;
        const ax = r[2 * i], ay = r[2 * i + 1], bx = r[2 * j], by = r[2 * j + 1];
        if (ax < minX) minX = ax; if (ax > maxX) maxX = ax;
        if (ay < minY) minY = ay; if (ay > maxY) maxY = ay;
        if (ay === by) continue;
        if (ay < by) { y0[m] = ay; y1[m] = by; x0[m] = ax; k[m] = (bx - ax) / (by - ay); w[m] = 1; }
        else { y0[m] = by; y1[m] = ay; x0[m] = bx; k[m] = (ax - bx) / (ay - by); w[m] = -1; }
        m++;
      }
    }
    const order = new Int32Array(m);
    for (let i = 0; i < m; i++) order[i] = i;
    order.sort((a, b) => y0[a] - y0[b]);
    return {
      rings, n: m, y0, y1, x0, k, w, order, minX, minY, maxX, maxY,
      // sweep state and scratch buffers
      next: 0, na: 0, active: new Int32Array(m), xs: new Float64Array(m), ws: new Int8Array(m),
      spans: new Float64Array(m + 2),
    };
  }

  function resetSweep(P) { P.next = 0; P.na = 0; }

  // Filled spans of P on the row at height y (in P's own frame), mapped to x' = x * sx + tx.
  // Rows must be visited in increasing y between two resetSweep calls.
  // Writes [a0, b0, a1, b1, ...] into P.spans and returns the number of spans.
  function spansAt(P, y, sx, tx) {
    const { y0, y1, x0, k, w, order, active, xs, ws, spans } = P;
    while (P.next < P.n && y0[order[P.next]] <= y) active[P.na++] = order[P.next++];
    let c = 0;
    for (let i = 0; i < P.na;) {
      const e = active[i];
      if (y1[e] <= y) { active[i] = active[--P.na]; continue; }
      const x = (x0[e] + (y - y0[e]) * k[e]) * sx + tx, d = w[e];
      // insertion into the sorted crossing list
      let j = c++;
      while (j > 0 && xs[j - 1] > x) { xs[j] = xs[j - 1]; ws[j] = ws[j - 1]; j--; }
      xs[j] = x; ws[j] = d;
      i++;
    }
    let ns = 0, wind = 0;
    for (let i = 0; i < c; i++) {
      const before = wind;
      wind += ws[i];
      if (before === 0 && wind !== 0) spans[2 * ns] = xs[i];
      else if (before !== 0 && wind === 0) { spans[2 * ns + 1] = xs[i]; ns++; }
    }
    return ns;
  }

  /* ------------------------------------------------------------ measures */

  // Area and centroid of one shape (identity placement).
  function moments(P, rows) {
    rows = rows || 512;
    const h = (P.maxY - P.minY) / rows;
    let a = 0, mx = 0, my = 0;
    resetSweep(P);
    for (let r = 0; r < rows; r++) {
      const y = P.minY + (r + 0.5) * h;
      const n = spansAt(P, y, 1, 0);
      for (let i = 0; i < n; i++) {
        const l = P.spans[2 * i + 1] - P.spans[2 * i];
        a += l; mx += l * (P.spans[2 * i] + P.spans[2 * i + 1]) / 2; my += l * y;
      }
    }
    return a > 0 ? { a: a * h, cx: mx / a, cy: my / a } : { a: 0, cx: 0, cy: 0 };
  }

  // Areas of A, of B placed by (s, tx, ty), and of their intersection.
  function overlap(A, B, s, tx, ty, rows) {
    rows = rows || 256;
    const top = Math.min(A.minY, B.minY * s + ty), bot = Math.max(A.maxY, B.maxY * s + ty);
    const h = (bot - top) / rows;
    let a = 0, b = 0, i = 0;
    resetSweep(A); resetSweep(B);
    const sa = A.spans, sb = B.spans;
    for (let r = 0; r < rows; r++) {
      const y = top + (r + 0.5) * h;
      const na = spansAt(A, y, 1, 0), nb = spansAt(B, (y - ty) / s, s, tx);
      for (let p = 0; p < na; p++) a += sa[2 * p + 1] - sa[2 * p];
      for (let q = 0; q < nb; q++) b += sb[2 * q + 1] - sb[2 * q];
      let p = 0, q = 0;
      while (p < na && q < nb) {
        const lo = Math.max(sa[2 * p], sb[2 * q]), hi = Math.min(sa[2 * p + 1], sb[2 * q + 1]);
        if (hi > lo) i += hi - lo;
        if (sa[2 * p + 1] < sb[2 * q + 1]) p++; else q++;
      }
    }
    return { a: a * h, b: b * h, i: i * h };
  }

  function iouOf(o) { const u = o.a + o.b - o.i; return u > 0 ? o.i / u : 0; }

  /* ------------------------------------------------------------ alignment */

  function nelderMead(f, x0, step, maxIter, tol) {
    const n = x0.length;
    const pts = [x0.slice()];
    for (let i = 0; i < n; i++) { const p = x0.slice(); p[i] += step[i]; pts.push(p); }
    let vals = pts.map(f), evals = n + 1;
    const add = (a, b, t) => a.map((v, i) => v + t * (b[i] - v)); // a + t (b - a)
    for (let it = 0; it < maxIter; it++) {
      const idx = vals.map((v, i) => i).sort((p, q) => vals[p] - vals[q]);
      const P = idx.map(i => pts[i]), V = idx.map(i => vals[i]);
      for (let i = 0; i <= n; i++) { pts[i] = P[i]; vals[i] = V[i]; }
      if (vals[n] - vals[0] < tol) break;
      const c = new Array(n).fill(0);
      for (let i = 0; i < n; i++) for (let d = 0; d < n; d++) c[d] += pts[i][d] / n;
      const worst = pts[n];
      const xr = add(c, worst, -1), fr = f(xr); evals++;
      if (fr < vals[0]) {
        const xe = add(c, worst, -2), fe = f(xe); evals++;
        if (fe < fr) { pts[n] = xe; vals[n] = fe; } else { pts[n] = xr; vals[n] = fr; }
      } else if (fr < vals[n - 1]) {
        pts[n] = xr; vals[n] = fr;
      } else {
        const outside = fr < vals[n];
        const xc = outside ? add(c, xr, 0.5) : add(c, worst, 0.5), fc = f(xc); evals++;
        if (fc < (outside ? fr : vals[n])) { pts[n] = xc; vals[n] = fc; }
        else {
          for (let i = 1; i <= n; i++) { pts[i] = add(pts[0], pts[i], 0.5); vals[i] = f(pts[i]); evals++; }
        }
      }
    }
    let b = 0;
    for (let i = 1; i <= n; i++) if (vals[i] < vals[b]) b = i;
    return { x: pts[b], v: vals[b], evals };
  }

  // Placement of the reference R onto the drawing U: translation and uniform scale only
  // (north stays up, no mirroring). A first search maximises the overlap of the filled
  // areas, which finds the right neighbourhood robustly; a second one, starting there,
  // maximises the contour score below, which is the number shown to the player.
  // Returns { s, tx, ty, iou, score, precision, recall, tau } with x_screen = s * x_ref + tx,
  // or null if U is empty.
  function align(U, R, opts) {
    opts = opts || {};
    const rows = opts.rows || 200, finalRows = opts.finalRows || 1200, tolerance = opts.tolerance || TOLERANCE;
    const mu = moments(U), mr = moments(R);
    if (!(mu.a > 0) || !(mr.a > 0)) return null;
    const s0 = Math.sqrt(mu.a / mr.a), L = Math.sqrt(mu.a);
    const place = p => {
      const s = s0 * Math.exp(p[2]);
      return { s, tx: mu.cx - s * mr.cx + p[0] * L, ty: mu.cy - s * mr.cy + p[1] * L };
    };
    const fArea = p => { const t = place(p); return -iouOf(overlap(U, R, t.s, t.tx, t.ty, rows)); };
    let best = null;
    for (const start of [[0, 0, 0], [0, 0, -0.2], [0, 0, 0.2]]) {
      let r = nelderMead(fArea, start, [0.06, 0.06, 0.08], 120, 1e-6);
      r = nelderMead(fArea, r.x, [0.015, 0.015, 0.02], 120, 1e-7);
      if (!best || r.v < best.v) best = r;
    }
    const C = contourScorer(U, R, tolerance);
    const fContour = p => -C(place(p)).score;
    const refined = nelderMead(fContour, best.x, [0.02, 0.02, 0.03], 70, 1e-5);
    const x = refined.v <= fContour(best.x) ? refined.x : best.x;
    const t = place(x), c = C(t);
    return { s: t.s, tx: t.tx, ty: t.ty, iou: iouOf(overlap(U, R, t.s, t.tx, t.ty, finalRows)),
      score: c.score, precision: c.precision, recall: c.recall, tau: c.tau };
  }

  /* ------------------------------------------------------------ contour score */

  // Share of the outline that is right. Both outlines are sampled evenly along their
  // length; each sample earns 1 when it lies on the other outline, falling linearly to 0
  // at a distance tau = TOLERANCE x the larger side of the placed reference. Precision is
  // the mean over the drawing's samples (nothing drawn where there is nothing), recall
  // the mean over the reference's samples (nothing missed); the score is their harmonic
  // mean, so extra scribbles and missing parts both cost.
  const TOLERANCE = 0.05, SAMPLES = 256;

  function perimeter(r) {
    let L = 0;
    const n = r.length >> 1;
    for (let i = 0, j = n - 1; i < n; j = i++) L += Math.hypot(r[2 * i] - r[2 * j], r[2 * i + 1] - r[2 * j + 1]);
    return L;
  }

  // Points spread evenly along a set of closed rings, about `total` in all.
  function sampleRings(rings, total) {
    const lens = rings.map(perimeter), all = lens.reduce((a, b) => a + b, 0) || 1;
    const out = [];
    rings.forEach((r, k) => {
      const n = r.length >> 1;
      if (n < 2) return;
      const m = Math.max(6, Math.round(total * lens[k] / all)), step = lens[k] / m;
      let i = 0, acc = 0;
      let ax = r[0], ay = r[1], bx = r[2], by = r[3], seg = Math.hypot(bx - ax, by - ay);
      for (let q = 0; q < m; q++) {
        const target = q * step;
        while (acc + seg < target && i < n) {
          acc += seg; i++;
          ax = r[2 * (i % n)]; ay = r[2 * (i % n) + 1];
          bx = r[2 * ((i + 1) % n)]; by = r[2 * ((i + 1) % n) + 1];
          seg = Math.hypot(bx - ax, by - ay);
        }
        const u = seg > 0 ? (target - acc) / seg : 0;
        out.push(ax + u * (bx - ax), ay + u * (by - ay));
      }
    });
    return out;
  }

  // Flat segment list [ax, ay, bx, by, ...] of rings placed by t.
  function segmentsOf(rings, t) {
    const segs = [];
    for (const r of rings) {
      const len = r.length >> 1;
      for (let i = 0; i < len; i++) {
        const j = i + 1 === len ? 0 : i + 1;
        segs.push(r[2 * i] * t.s + t.tx, r[2 * i + 1] * t.s + t.ty, r[2 * j] * t.s + t.tx, r[2 * j + 1] * t.s + t.ty);
      }
    }
    return segs;
  }

  function nearest(px, py, segs) {
    let best = Infinity;
    for (let i = 0; i < segs.length; i += 4) {
      const ax = segs[i], ay = segs[i + 1], dx = segs[i + 2] - ax, dy = segs[i + 3] - ay;
      const l2 = dx * dx + dy * dy;
      let u = l2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
      u = u < 0 ? 0 : u > 1 ? 1 : u;
      const ex = ax + u * dx - px, ey = ay + u * dy - py, d2 = ex * ex + ey * ey;
      if (d2 < best) best = d2;
    }
    return Math.sqrt(best);
  }

  // Uniform grid over segments, for "nearest segment within d" queries: only credits
  // within the tolerance matter, so a query looks at a few cells instead of every segment.
  function segmentGrid(segs, cell) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < segs.length; i += 2) {
      if (segs[i] < x0) x0 = segs[i]; if (segs[i] > x1) x1 = segs[i];
      if (segs[i + 1] < y0) y0 = segs[i + 1]; if (segs[i + 1] > y1) y1 = segs[i + 1];
    }
    const nx = Math.max(1, Math.ceil((x1 - x0) / cell) + 1), ny = Math.max(1, Math.ceil((y1 - y0) / cell) + 1);
    const cells = new Array(nx * ny);
    for (let i = 0; i < segs.length; i += 4) {
      const ia = Math.floor((Math.min(segs[i], segs[i + 2]) - x0) / cell), ib = Math.floor((Math.max(segs[i], segs[i + 2]) - x0) / cell);
      const ja = Math.floor((Math.min(segs[i + 1], segs[i + 3]) - y0) / cell), jb = Math.floor((Math.max(segs[i + 1], segs[i + 3]) - y0) / cell);
      for (let j = ja; j <= jb; j++) for (let k = ia; k <= ib; k++) (cells[j * nx + k] || (cells[j * nx + k] = [])).push(i);
    }
    return { segs, cell, x0, y0, nx, ny, cells };
  }

  // Distance from (px, py) to the nearest segment of the grid, or maxd if none is closer.
  function nearestWithin(g, px, py, maxd) {
    const r = Math.ceil(maxd / g.cell);
    const ci = Math.floor((px - g.x0) / g.cell), cj = Math.floor((py - g.y0) / g.cell);
    const ia = Math.max(0, ci - r), ib = Math.min(g.nx - 1, ci + r), ja = Math.max(0, cj - r), jb = Math.min(g.ny - 1, cj + r);
    const segs = g.segs;
    let best = maxd * maxd;
    for (let j = ja; j <= jb; j++) {
      for (let k = ia; k <= ib; k++) {
        const list = g.cells[j * g.nx + k];
        if (!list) continue;
        for (let q = 0; q < list.length; q++) {
          const i = list[q], ax = segs[i], ay = segs[i + 1], dx = segs[i + 2] - ax, dy = segs[i + 3] - ay;
          const l2 = dx * dx + dy * dy;
          let u = l2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
          u = u < 0 ? 0 : u > 1 ? 1 : u;
          const ex = ax + u * dx - px, ey = ay + u * dy - py, d2 = ex * ex + ey * ey;
          if (d2 < best) best = d2;
        }
      }
    }
    return Math.sqrt(best);
  }

  // Returns t => { score, precision, recall, tau } for the drawing U and the reference R.
  // The reference is indexed in its own frame (a placement only scales distances by s),
  // the drawing in the screen frame.
  function contourScorer(U, R, tolerance) {
    const ID = { s: 1, tx: 0, ty: 0 };
    const side = Math.max(R.maxX - R.minX, R.maxY - R.minY), tauRef = tolerance * side;
    const uSamples = sampleRings(U.rings, SAMPLES), rSamples = sampleRings(R.rings, SAMPLES);
    const rGrid = segmentGrid(segmentsOf(R.rings, ID), tauRef);
    const s0 = Math.sqrt(moments(U).a / moments(R).a) || 1;
    const uGrid = segmentGrid(segmentsOf(U.rings, ID), tauRef * s0);
    return t => {
      const tau = tauRef * t.s;
      let p = 0, r = 0;
      for (let i = 0; i < uSamples.length; i += 2) {
        p += 1 - nearestWithin(rGrid, (uSamples[i] - t.tx) / t.s, (uSamples[i + 1] - t.ty) / t.s, tauRef) / tauRef;
      }
      for (let i = 0; i < rSamples.length; i += 2) {
        r += 1 - nearestWithin(uGrid, rSamples[i] * t.s + t.tx, rSamples[i + 1] * t.s + t.ty, tau) / tau;
      }
      p /= uSamples.length / 2; r /= rSamples.length / 2;
      return { score: p + r > 0 ? 2 * p * r / (p + r) : 0, precision: p, recall: r, tau };
    };
  }

  // Credit (0..1) of each point of pts (flat [x, y, ...]) against R placed by t, for display.
  function credits(pts, R, t, tolerance) {
    const side = Math.max(R.maxX - R.minX, R.maxY - R.minY);
    const tau = (tolerance || TOLERANCE) * side * t.s, segs = segmentsOf(R.rings, t);
    const out = new Float64Array(pts.length >> 1);
    for (let i = 0; i < out.length; i++) out[i] = Math.max(0, 1 - nearest(pts[2 * i], pts[2 * i + 1], segs) / tau);
    return out;
  }

  /* ------------------------------------------------------------ local accuracy */

  // Distance from each point of pts (flat [x, y, ...]) to the outline of R placed by t.
  function distances(pts, R, t) {
    const segs = segmentsOf(R.rings, t), out = new Float64Array(pts.length >> 1);
    for (let p = 0; p < out.length; p++) out[p] = nearest(pts[2 * p], pts[2 * p + 1], segs);
    return out;
  }

  /* ------------------------------------------------------------ drawings */

  // Douglas-Peucker on an open polyline (flat points); keeps both ends.
  function simplifyLine(pts, tol) {
    const n = pts.length >> 1;
    if (n < 3) return Array.from(pts);
    const keep = new Uint8Array(n); keep[0] = keep[n - 1] = 1;
    const stack = [0, n - 1];
    while (stack.length) {
      const b = stack.pop(), a = stack.pop();
      const ax = pts[2 * a], ay = pts[2 * a + 1], dx = pts[2 * b] - ax, dy = pts[2 * b + 1] - ay;
      const L = Math.hypot(dx, dy);
      let idx = -1, md = tol;
      for (let i = a + 1; i < b; i++) {
        const ex = pts[2 * i] - ax, ey = pts[2 * i + 1] - ay;
        const d = L > 0 ? Math.abs(dy * ex - dx * ey) / L : Math.hypot(ex, ey);
        if (d > md) { md = d; idx = i; }
      }
      if (idx >= 0) { keep[idx] = 1; stack.push(a, idx, idx, b); }
    }
    const out = [];
    for (let i = 0; i < n; i++) if (keep[i]) out.push(pts[2 * i], pts[2 * i + 1]);
    return out;
  }

  function signedArea(r) {
    let a = 0;
    const n = r.length >> 1;
    for (let i = 0, j = n - 1; i < n; j = i++) a += r[2 * j] * r[2 * i + 1] - r[2 * i] * r[2 * j + 1];
    return a / 2;
  }

  // A stroke (flat points) as a ring with positive orientation, so that strokes drawn
  // clockwise and anticlockwise add up instead of cancelling under the non-zero rule.
  function strokeRing(pts) {
    const r = Float64Array.from(pts);
    if (signedArea(r) >= 0) return r;
    const n = r.length >> 1, out = new Float64Array(r.length);
    for (let i = 0; i < n; i++) { out[2 * i] = r[2 * (n - 1 - i)]; out[2 * i + 1] = r[2 * (n - 1 - i) + 1]; }
    return out;
  }

  return { TOLERANCE, decodeRing, prepare, moments, overlap, iouOf, align, contourScorer, credits, distances, sampleRings,
    signedArea, strokeRing, simplifyLine, nelderMead };
});
