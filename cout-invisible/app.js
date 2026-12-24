/* Affichage : langue, graphiques SVG, cas et simulateur. Dépend de model.js et texts.js. */
(function () {
  'use strict';
  const { CASES, compute, weekly, alone, via, forgetful } = Model;
  const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
  const root = document.documentElement;
  let lang = 'fr';
  const T = (f, e) => lang === 'fr' ? f : e;
  const dur = (h, sg) => Texts.dur(h, lang, sg), num = (v, k) => Texts.num(v, lang, k), pct = v => Texts.pct(v, lang);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ================= Graphique en courbes ================= */
  const HSTEPS = [1 / 60, 2 / 60, 5 / 60, 10 / 60, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000];
  function ticks(lo, hi, count, hours) {
    const raw = (hi - lo) / count;
    let st;
    if (hours) st = HSTEPS.find(s => s >= raw) || raw;
    else { const e = Math.pow(10, Math.floor(Math.log10(raw))); st = [1, 2, 5, 10].map(k => k * e).find(s => s >= raw - 1e-12); }
    const out = [];
    for (let i = Math.ceil(lo / st - 1e-9); i * st <= hi + st * 1e-6; i++) out.push(i * st);
    return { list: out, st };
  }
  // cfg : x0, x1, xfmt, xhours, xlabel, series[{f, c, name, w, dash}], discrete, band, v[{x, label}], h[{y, label}], pts[{x, y, c}]
  function chart(host, cfg) {
    const W = Math.max(260, host.clientWidth), H = cfg.H || 250, L = 62, R = 18, TOP = 26, B = 46;
    const xs = [], N = cfg.discrete ? cfg.x1 - cfg.x0 : 90;
    for (let i = 0; i <= N; i++) xs.push(cfg.x0 + (cfg.x1 - cfg.x0) * i / N);
    let lo = 0, hi = 0;
    cfg.series.forEach(s => xs.forEach(x => { const y = s.f(x); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }));
    (cfg.h || []).forEach(h => { hi = Math.max(hi, h.y); });
    if (cfg.min0) lo = 0;
    if (hi - lo < 1 / 60) hi = lo + 0.5;
    const ty = ticks(lo, hi, 4, true);
    lo = Math.min(lo, Math.floor(lo / ty.st + 1e-9) * ty.st); hi = Math.max(hi, Math.ceil(hi / ty.st - 1e-9) * ty.st);
    const yl = ticks(lo, hi, 4, true).list;
    const X = x => L + (x - cfg.x0) / (cfg.x1 - cfg.x0) * (W - L - R), Y = y => TOP + (hi - y) / (hi - lo) * (H - TOP - B);
    const f1 = v => v.toFixed(1);
    let o = '';
    if (cfg.band && cfg.band[1] > cfg.band[0]) {
      const a = Math.max(cfg.x0, cfg.band[0]), b = Math.min(cfg.x1, cfg.band[1]);
      if (b > a) o += `<rect x="${f1(X(a))}" y="${TOP}" width="${f1(X(b) - X(a))}" height="${H - TOP - B}" class="band-z"/>`;
    }
    yl.forEach(t => { const z = Math.abs(t) < 1e-9; o += `<line x1="${L}" x2="${W - R}" y1="${f1(Y(t))}" y2="${f1(Y(t))}" class="${z ? 'zero' : 'grid'}"/><text x="${L - 8}" y="${f1(Y(t) + 4)}" text-anchor="end" class="tk">${dur(z ? 0 : t)}</text>`; });
    const xt = cfg.discrete ? { list: xs.filter((x, i) => W > 420 || i % 3 === 0) } : ticks(cfg.x0, cfg.x1, W > 420 ? 6 : 4, cfg.xhours);
    xt.list.forEach(t => { o += `<text x="${f1(X(t))}" y="${H - B + 19}" text-anchor="middle" class="tk">${cfg.xfmt(Math.abs(t) < 1e-9 ? 0 : t)}</text>`; });
    o += `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle" class="tk">${esc(cfg.xlabel)}</text>`;
    (cfg.h || []).forEach(h => { o += `<line x1="${L}" x2="${W - R}" y1="${f1(Y(h.y))}" y2="${f1(Y(h.y))}" class="ref"/><text x="${W - R}" y="${f1(Y(h.y) - 6)}" text-anchor="end" class="lb">${esc(h.label)}</text>`; });
    (cfg.v || []).forEach(v => {
      if (!(v.x > cfg.x0 && v.x < cfg.x1)) return;
      const px = X(v.x), an = px > W * 0.75 ? 'end' : px < W * 0.3 ? 'start' : 'middle';
      o += `<line x1="${f1(px)}" x2="${f1(px)}" y1="${TOP}" y2="${H - B}" class="ref"/><text x="${f1(px)}" y="${TOP - 9}" text-anchor="${an}" class="lb">${esc(v.label)}</text>`;
    });
    cfg.series.forEach(s => {
      const p = xs.map(x => [x, s.f(x)]).filter(q => isFinite(q[1])).map(q => f1(X(q[0])) + ',' + f1(Y(Math.max(lo, q[1])))).join(' ');
      o += `<polyline points="${p}" fill="none" style="stroke:var(--${s.c})" stroke-width="${s.w || 2.5}" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
    });
    (cfg.pts || []).forEach(p => { if (p.x >= cfg.x0 - 1e-9 && p.x <= cfg.x1 + 1e-9 && p.y >= lo - 1e-9) o += `<circle cx="${f1(X(p.x))}" cy="${f1(Y(p.y))}" r="5.5" class="pt" style="fill:var(--${p.c})"/>`; });
    o += `<line class="cross" x1="0" x2="0" y1="${TOP}" y2="${H - B}" visibility="hidden"/>`;
    const leg = cfg.series.map(s => `<span><i style="background:var(--${s.c})${s.dash ? ';opacity:.6' : ''}"></i>${esc(s.name)}</span>`).join('');
    host.innerHTML = `<div class="legend">${leg}</div><div class="plot"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.aria)}">${o}</svg><div class="tip" hidden></div></div>`;
    const plot = host.querySelector('.plot'), tip = host.querySelector('.tip'), cross = host.querySelector('.cross');
    const move = e => {
      const r = plot.getBoundingClientRect(), px = e.clientX - r.left;
      let x = cfg.x0 + (px - L) / (W - L - R) * (cfg.x1 - cfg.x0);
      x = Math.min(cfg.x1, Math.max(cfg.x0, x)); if (cfg.discrete) x = Math.round(x);
      cross.setAttribute('x1', X(x)); cross.setAttribute('x2', X(x)); cross.setAttribute('visibility', 'visible');
      tip.innerHTML = `<b>${esc((cfg.xtip || cfg.xfmt)(x))}</b>` + cfg.series.map(s => `<span><i style="background:var(--${s.c})"></i>${esc(s.name)} : ${dur(s.f(x), cfg.signed)}</span>`).join('');
      tip.hidden = false;
      const w = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(W - w, X(x) > W / 2 ? X(x) - w - 12 : X(x) + 12)) + 'px';
    };
    const out = () => { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); };
    plot.addEventListener('pointermove', move); plot.addEventListener('pointerdown', move); plot.addEventListener('pointerleave', out);
  }

  /* ================= Barres ================= */
  function costParts(a, m) {
    return [
      { v: a.q, c: 'client', t: T('Le client formule et valide', 'The client writes and validates') },
      { v: a.tT, c: 'team', t: T('L’équipe réalise et vérifie', 'The team does the work and checks it') },
      { v: a.s, c: 'team2', t: T('L’équipe s’interrompt et reprend', 'The team stops and resumes') },
      { v: m.E, c: 'team3', t: T('Les autres sont retardés', 'Others are delayed') },
      { v: a.R, c: 'team4', t: T('Ticket, accord, droits', 'Ticket, approval, access rights') }
    ].filter(p => p.v > 1 / 120);
  }
  function stack(parts, total) {
    const sum = total || parts.reduce((s, p) => s + p.v, 0) || 1;
    return `<div class="stack">${parts.map(p => `<div style="width:${(p.v / sum * 100).toFixed(3)}%;background:var(--${p.c})"></div>`).join('')}</div>`;
  }
  const keys = parts => `<ul class="keys">${parts.map(p => `<li><i style="background:var(--${p.c})"></i><span>${p.t}</span><b>${dur(p.v)}</b></li>`).join('')}</ul>`;
  const costBar = (a, m) => { const p = costParts(a, m); return stack(p) + keys(p); };

  function heroBars(a, m) {
    return `<div class="hrow"><div>${T('Ce que le client voit', 'What the client sees')}</div><b>${dur(a.q)}</b></div>${stack([{ v: a.q, c: 'client' }], m.X)}
      <div class="hrow"><div>${T('Ce que l’entreprise paie', 'What the company pays')}</div><b>${dur(m.X)}</b></div>${stack(costParts(a, m), m.X)}`;
  }
  function weekParts(a, m, load, D) {
    return [{ v: load, c: 'team', t: T('Demandes', 'Requests') }, { v: a.S, c: 'neutral', t: 'Support' }, { v: Math.max(0, D), c: 'client', t: T('Développement', 'Building') }];
  }
  // Une semaine en carrés : l'unité s'adapte à la capacité, les carrés à cheval sont partagés.
  const UNITS = [0.25, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
  const unitFor = max => UNITS.find(u => max / u <= 100) || UNITS[UNITS.length - 1];
  function squares(a, m, load, D, title, u) {
    const segs = [[load, 'team'], [a.S, 'neutral'], [Math.max(0, D), 'client']], total = Math.max(m.K, load + a.S);
    const ends = []; let at = 0; segs.forEach(([v, c]) => { if (v > 1e-9) { ends.push([at, at + v, c]); at += v; } });
    let c = '';
    for (let i = 0; i * u < total - 1e-6; i++) {
      const lo = i * u, hi = lo + u, stops = [];
      ends.forEach(([s, e, col]) => { const x = Math.max(s, lo), y = Math.min(e, hi); if (y - x > 1e-9) stops.push(`var(--${col}) ${((x - lo) / u * 100).toFixed(1)}% ${((y - lo) / u * 100).toFixed(1)}%`); });
      const end = Math.min(total, hi); if (end < hi - 1e-9) stops.push(`transparent ${((end - lo) / u * 100).toFixed(1)}% 100%`);
      c += `<i${lo >= m.K - 1e-9 ? ' class="ov"' : ''} style="background:${stops.length === 1 ? stops[0].split(' ')[0] : `linear-gradient(90deg,${stops.join(',')})`}"></i>`;
    }
    const left = dur(load) + T(' de demandes', ' of requests') + (a.S > 0 ? ', ' + dur(a.S) + T(' de support', ' of support') : '');
    const right = D < -1 / 120 ? `<span class="neg"><b>${dur(-D)}</b> ${T('de trop', 'over capacity')}</span>` : `<span><b>${dur(Math.max(0, D))}</b> ${T('pour développer', 'left to build')}</span>`;
    return `<div class="wf"><div class="wft">${title}</div><div class="cells" role="img" aria-label="${esc(left + ', ' + (D < 0 ? dur(-D) + T(' de trop', ' over capacity') : dur(D) + T(' pour développer', ' left to build')))}">${c}</div><div class="wfb"><span>${left}</span>${right}</div></div>`;
  }
  function weekSquares(a, m) {
    const u = unitFor(Math.max(m.K, m.load + a.S, a.g > 0 ? m.load2 + a.S : 0));
    const wk = T(' par semaine', ' a week'), leg = [['team', T('Demandes', 'Requests')]].concat(a.S > 0 ? [['neutral', 'Support']] : [], [['client', T('Développement', 'Building')]]);
    const over = m.D < 0 || (a.g > 0 && m.D2 < 0);
    return `<div class="legend">${leg.map(([c, t]) => `<span><i style="background:var(--${c})"></i>${t}</span>`).join('')}${over ? `<span><i class="ovk"></i>${T('Au-delà de la capacité', 'Beyond capacity')}</span>` : ''}<span>${T('Un carré = ', 'One square = ')}${dur(u)}</span></div>
      <div class="g2 sq">${squares(a, m, m.load, m.D, T('Aujourd’hui : ', 'Today: ') + Texts.reqs(a.L, lang) + wk, u)}${a.g > 0 ? squares(a, m, m.load2, m.D2, '+' + pct(a.g) + (lang === 'fr' ? '\u00a0: ' : ': ') + Texts.reqs(m.L2, lang) + wk, u) : ''}</div>`;
  }
  function cumBars(a, m) {
    const mx = Math.max(alone(a, 5), 5 * m.X, 1 / 60), wd = v => (v / mx * 100).toFixed(2);
    let o = ''; // barres : temps passé, sans déduire U
    for (let k = 1; k <= 5; k++) {
      const c = alone(a, k), v = k * m.X;
      o += `<div class="cr"><div class="ck">${k} ${T(k > 1 ? 'opérations' : 'opération', k > 1 ? 'operations' : 'operation')}</div><div class="cb">
        <div><i style="width:${wd(c)}%;background:var(--client)"></i><span>${dur(c)}</span></div>
        <div><i style="width:${wd(v)}%;background:var(--team)"></i><span>${dur(v)}</span></div></div></div>`;
    }
    return `<div class="legend"><span><i style="background:var(--client)"></i>${T('Client en autonomie', 'Client alone')}</span><span><i style="background:var(--team)"></i>${T('Passage par l’équipe transversale', 'Through the service team')}</span></div>${o}`;
  }

  /* ================= Simulateur : champs ================= */
  // [clé, symbole, unité, min, max, pas, fr, en, précision fr, précision en]
  const GROUPS = [
    { fr: 'La demande', en: 'The request', f: [
      ['tC1', 'tC', 'min', 0, 960, 5, 'Temps du client, la première fois', 'Client’s time, first occurrence', 'Lecture de la documentation, réalisation et contrôle.', 'Reading the docs, doing it and checking.'],
      ['tC2', 'tC′', 'min', 0, 960, 5, 'Temps du client, les fois suivantes', 'Client’s time, next occurrences', 'Égal au précédent si le client n’apprend pas.', 'Same as above if the client does not learn.'],
      ['tT', 'tT', 'min', 0, 960, 5, 'Temps de l’équipe transversale', 'Service team’s time', 'Hors interruption.', 'Interruption excluded.'],
      ['s', 's', 'min', 0, 480, 5, 'Interruption et reprise de l’équipe', 'Team’s interruption and resumption', '', ''],
      ['q', 'q', 'min', 0, 480, 5, 'Demande et validation par le client', 'Client’s request and validation', '', '']] },
    { fr: 'Les conséquences', en: 'The consequences', f: [
      ['R', 'R', 'min', 0, 480, 5, 'Traçabilité', 'Audit trail', 'Ticket, accord, droits à donner puis à retirer.', 'Ticket, approval, granting then removing rights.'],
      ['U', 'U', 'min', -480, 2400, 10, 'Valeur du délai gagné', 'Value of time gained', '0 si les deux tiennent l’échéance.', '0 if both would meet the deadline.'],
      ['Ddev', 'Ddev', 'h', 1, 60, 1, 'Développement par semaine de la personne sollicitée', 'Weekly build time of the person asked', '', ''],
      ['V', 'V', 'h', 0, 200, 0.5, 'Gain par semaine du développement retardé', 'Weekly gain from the delayed development', 'Temps qu’il fera gagner à tous une fois livré.', 'Time it will save everyone once shipped.']] },
    { fr: 'La semaine de l’équipe transversale', en: 'The service team’s week', f: [
      ['N', 'N', 'n', 1, 50, 1, 'Personnes', 'People', '', ''],
      ['f', 'f', '%', 5, 100, 5, 'Part de leur temps sur le service', 'Share of their time on the service', '', ''],
      ['H', 'H', 'h', 10, 60, 0.5, 'Heures par semaine et par personne', 'Hours per week per person', '', ''],
      ['L', 'L', 'n', 0, 300, 1, 'Demandes par semaine', 'Requests per week', 'Celles que les clients pourraient traiter seuls.', 'Those clients could handle alone.'],
      ['n', 'n', 'n', 1, 300, 1, 'Clients', 'Clients', '', ''],
      ['S', 'S', 'h', 0, 300, 0.5, 'Support par semaine', 'Support per week', '', ''],
      ['p', 'p', '%', 0, 100, 5, 'Part de demandes récurrentes', 'Share of recurring requests', '', ''],
      ['g', 'g', '%', 0, 200, 5, 'Hausse des demandes à simuler', 'Increase in requests to simulate', '', '']] }
  ];
  const FIELDS = {}; GROUPS.forEach(g => g.f.forEach(x => { FIELDS[x[0]] = { u: x[2], min: x[3], max: x[4], step: x[5] }; }));
  const K = { min: 60, h: 1, n: 1, '%': 100 };
  const toUi = (k, v) => Math.round(v * K[FIELDS[k].u] * 100) / 100, fromUi = (k, v) => v / K[FIELDS[k].u];
  const bi = (f, e) => `<span class="fr" lang="fr">${f}</span><span class="en" lang="en">${e}</span>`;

  let P = { ...CASES.repetition };
  function buildFields() {
    $('#fields').innerHTML = GROUPS.map(g => `<fieldset><legend>${bi(g.fr, g.en)}</legend>${g.f.map(x => {
      const F = FIELDS[x[0]], id = 'in-' + x[0], u = x[2] === 'n' ? '' : x[2];
      return `<div class="fld"><label for="${id}" id="${id}-l">${bi(x[6], x[7])} <code>${x[1]}</code></label>
        <div class="num"><input type="number" id="${id}" data-k="${x[0]}" min="${F.min}" max="${F.max}" step="${F.step}" inputmode="decimal"${x[8] ? ` aria-describedby="${id}-h"` : ''}><span>${u}</span></div>
        <input type="range" data-k="${x[0]}" min="${F.min}" max="${F.max}" step="${F.step}" aria-labelledby="${id}-l">
        <div class="hint"><span id="${id}-h">${x[8] ? bi(x[8], x[9]) : ''}</span><output data-o="${x[0]}"></output></div></div>`; }).join('')}</fieldset>`).join('');
    $('#fields').addEventListener('input', e => {
      const k = e.target.dataset.k; if (!k) return;
      const v = parseFloat(e.target.value), F = FIELDS[k];
      if (!isFinite(v) || v < F.min || v > F.max) { e.target.setAttribute('aria-invalid', 'true'); return; }
      e.target.removeAttribute('aria-invalid');
      setParam(k, fromUi(k, v)); sync(e.target); changed();
    });
    // valeur hors bornes ou vide : on revient à la borne ou à la valeur en cours
    $('#fields').addEventListener('change', e => {
      const k = e.target.dataset.k; if (!k) return;
      const v = parseFloat(e.target.value), F = FIELDS[k];
      if (isFinite(v)) setParam(k, fromUi(k, Math.min(F.max, Math.max(F.min, v))));
      e.target.removeAttribute('aria-invalid'); sync(); changed();
    });
  }
  function setParam(k, v) {
    P[k] = v;
    // une fois formé, le client ne met pas plus de temps que la première fois
    if (k === 'tC1' && P.tC2 > P.tC1) P.tC2 = P.tC1;
    if (k === 'tC2' && P.tC2 > P.tC1) P.tC1 = P.tC2;
  }
  function sync(except) {
    $$('#fields input').forEach(i => { if (i !== except) i.value = toUi(i.dataset.k, P[i.dataset.k]); });
    $$('#fields output').forEach(o => { const k = o.dataset.o, v = P[k]; o.textContent = FIELDS[k].u === 'min' && Math.abs(v) >= 1 ? '= ' + dur(v) : ''; });
  }

  /* ================= Simulateur : rendu ================= */
  const CHARTS = ['share', 'repeat', 'tC', 'tT', 'U', 'E', 'L'];
  function cfgs(a, m) {
    const D = v => dur(v), hrs = { xfmt: D, xhours: true, signed: true };
    const first = T('Première fois', 'First time'), next = T('Fois suivantes', 'Next times');
    const both = (f, g) => m.learns ? [{ f, c: 'client', name: first }, { f: g, c: 'team', name: next }] : [{ f, c: 'client', name: T('Entreprise', 'Company') }];
    const c = {};
    const Ls = [a.L / 2, a.L, a.L * 2];
    c.share = { H: 300, x0: 0, x1: 1, xfmt: v => pct(v), signed: true, xlabel: T('Part de demandes récurrentes', 'Share of recurring requests'), aria: '',
      series: [{ f: p => weekly(Ls[0], p, m.first, m.next), c: 'soft1', name: Texts.reqs(Ls[0], lang) }, { f: p => weekly(Ls[2], p, m.first, m.next), c: 'soft2', name: Texts.reqs(Ls[2], lang) },
        { f: p => weekly(Ls[1], p, m.first, m.next), c: 'team', w: 4, name: T('Votre cas : ', 'Your case: ') + Texts.reqs(Ls[1], lang) }],
      v: m.pStar !== null ? [{ x: m.pStar, label: T('Bascule : ', 'Threshold: ') + pct(m.pStar) }] : [], pts: [{ x: a.p, y: m.weekly, c: 'team' }] };
    c.repeat = { x0: 1, x1: 10, discrete: true, xfmt: v => num(v, 0), xtip: v => num(v, 0) + T(' opérations', ' operations'), xlabel: T('Nombre d’opérations', 'Number of operations'),
      series: [{ f: k => alone(a, k), c: 'client', name: T('Client en autonomie', 'Client alone') }].concat(m.learns ? [{ f: k => forgetful(a, k), c: 'neutral', name: T('Client qui oublie 1 fois sur 2', 'Client forgetting every other time') }] : [], [{ f: k => via(a, m.X, k), c: 'team', name: T('Passage par l’équipe', 'Through the team') }]) };
    const ref = m.X - a.U;
    c.tC = { ...hrs, x0: 0, x1: Math.max(1.35 * a.tC1, 1.35 * ref, 0.5), xlabel: T('Temps du client, tC', 'Client’s time, tC'), band: m.conflict,
      series: [{ f: t => t + a.U - a.q, c: 'client', name: T('Gain du client', 'Client’s gain') }, { f: t => t + a.U - m.X, c: 'team', name: T('Bilan de l’entreprise', 'Company’s balance') }],
      v: ref > 0 ? [{ x: ref, label: dur(ref) }] : [], pts: [{ x: a.tC1, y: m.gainFirst, c: 'client' }, { x: a.tC1, y: m.first, c: 'team' }] };
    c.tT = { ...hrs, x0: 0, x1: Math.max(2 * a.tT, 1.3 * m.at.tT, 0.5), xlabel: T('Temps de l’équipe transversale, tT', 'Service team’s time, tT'),
      series: both(t => m.first - (t - a.tT) * m.k, t => m.next - (t - a.tT) * m.k), v: m.at.tT > 0 ? [{ x: m.at.tT, label: dur(m.at.tT) }] : [],
      pts: [{ x: a.tT, y: m.first, c: 'client' }].concat(m.learns ? [{ x: a.tT, y: m.next, c: 'team' }] : []) };
    c.U = { ...hrs, x0: Math.min(0, a.U), x1: Math.max(1.6 * m.at.Unext, 1.6 * a.U, 1), xlabel: T('Valeur du délai gagné, U', 'Value of time gained, U'),
      series: both(u => m.first + u - a.U, u => m.next + u - a.U), v: m.at.Unext > 0 ? [{ x: m.at.Unext, label: dur(m.at.Unext) }] : [],
      pts: [{ x: a.U, y: m.first, c: 'client' }].concat(m.learns ? [{ x: a.U, y: m.next, c: 'team' }] : []) };
    const E = V => d => m.per / d * V;
    c.E = a.V > 0 && m.per > 0 ? { x0: Math.max(0.5, a.Ddev / 5), x1: Math.max(a.Ddev * 1.6, 5), min0: true, xhours: true, xfmt: D, xlabel: T('Développement par semaine, Ddev', 'Weekly build time, Ddev'),
      series: [{ f: E(a.V), c: 'client', name: 'V = ' + dur(a.V) }, { f: E(2 * a.V), c: 'team', name: 'V = ' + dur(2 * a.V) }], h: m.at.E > 0 ? [{ y: m.at.E, label: T('Seuil : ', 'Threshold: ') + dur(m.at.E) }] : [], pts: [{ x: a.Ddev, y: m.E, c: 'client' }] } : null;
    const free = m.K - a.S, D2 = m.K - 2 * a.S;
    c.L = isFinite(m.Lmax) && free > 0 ? { x0: 0, x1: Math.max(m.Lmax * 1.15, a.L * 1.2, 1), min0: true, xfmt: v => num(v), xlabel: T('Demandes par semaine', 'Requests per week'),
      series: [{ f: x => Math.max(0, free - x * m.per), c: 'client', name: a.S > 0 ? 'Support : '.replace(' :', lang === 'fr' ? ' :' : ':') + dur(a.S) : T('Temps pour développer', 'Time left to build') }].concat(a.S > 0 && D2 > 0 ? [{ f: x => Math.max(0, D2 - x * m.per), c: 'team', name: T('Support doublé : ', 'Support doubled: ') + dur(2 * a.S) }] : []),
      v: [{ x: m.Lmax, label: num(Math.floor(m.Lmax + 1e-9)) }], pts: [{ x: a.L, y: Math.max(0, m.D), c: 'client' }] } : null;
    return c;
  }
  function kpi(label, v, cls, sub) { return `<div class="kpi ${cls}"><span>${label}</span><b>${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`; }
  const tone = (v, tol) => Math.abs(v) <= tol ? 'flat' : v > 0 ? 'pos' : 'neg';

  function render() {
    const a = P, m = compute(a), t = Texts.build(a, m, lang);
    $('#strip').innerHTML = kpi(m.learns ? T('Première fois', 'First time') : T('Par demande', 'Per request'), dur(m.first, true), tone(m.first, m.tol)) +
      (m.learns ? kpi(T('Fois suivantes', 'Next times'), dur(m.next, true), tone(m.next, m.tol)) : '') +
      kpi(T('Par semaine', 'Per week'), dur(m.weekly, true), tone(m.weekly, a.L * m.tol)) +
      kpi(T('Pour développer', 'Left to build'), dur(m.D), m.D <= 0 ? 'neg' : 'flat');
    $('#v-title').textContent = t.verdict.title; $('#v-text').textContent = t.verdict.text;
    $('#v-advice').innerHTML = t.advice.map(x => `<li>${x}</li>`).join('');
    const put = (id, x) => { $(`#c-${id} h4`).textContent = x.title; $(`#c-${id} p`).textContent = x.text; };
    put('cost', t.cost); $('#c-cost .viz').innerHTML = costBar(a, m);
    put('week', t.week); $('#c-week .viz').innerHTML = weekSquares(a, m);
    put('bars', t.bars); $('#c-bars .viz').innerHTML = cumBars(a, m);
    $('#p-hero').innerHTML = heroBars(a, m);
    $('#p-bal').innerHTML = t.balances.map(b => `<div class="ruled"><h4>${b.title}</h4><div class="big"><span>${T('Gain du client', 'Client’s gain')}</span><b class="${b.gainTone}">${b.gain}</b></div><div class="big"><span>${T('Bilan de l’entreprise', 'Company’s balance')}</span><b class="${b.balTone}">${b.bal}</b></div><p class="note">${b.note}</p></div>`).join('');
    $('#p-rule').innerHTML = t.rules.map(x => `<div class="box${x.on ? ' on' : ''}"><h4>${x.title}</h4>${x.text}</div>`).join('');
    const cf = cfgs(a, m);
    CHARTS.forEach(id => {
      put(id, t[id]); const host = $(`#c-${id} .viz`);
      if (cf[id]) { cf[id].aria = t[id].title + '. ' + t[id].text; chart(host, cf[id]); }
      else host.innerHTML = `<div class="none">${T('Rien à tracer avec ces valeurs.', 'Nothing to plot with these values.')}</div>`;
    });
    $('#th-title').textContent = t.thresholds.title;
    const NAMES = {}; GROUPS.forEach(g => g.f.forEach(x => { NAMES[x[1]] = lang === 'fr' ? x[6] : x[7]; }));
    $('#th').innerHTML = t.thresholds.rows.map(r => `<div><code>${r.sym}</code> ${NAMES[r.sym]}<br>${T('Votre valeur : ', 'Your value: ')}<b>${r.val}</b><br>${T('Bascule : ', 'Threshold: ')}<b>${r.at}</b></div>`).join('');
    // incohérences de saisie, signalées sans être corrigées
    const w = [];
    if (a.Ddev > a.H) w.push(T('Le temps de développement (Ddev) dépasse la semaine d’une personne (H).', 'Build time (Ddev) exceeds one person’s week (H).'));
    if (a.S > m.K) w.push(T('Le support dépasse la capacité de l’équipe.', 'Support exceeds the team’s capacity.'));
    $('#warn').hidden = !w.length; $('#warn').textContent = w.join(' ');
  }
  // D'où viennent les valeurs affichées : déduit des valeurs elles-mêmes, donc toujours vrai.
  const caseOf = () => Object.keys(CASES).find(id => Object.keys(FIELDS).every(k => Math.abs(P[k] - CASES[id][k]) < 1e-3));
  function renderState() {
    const id = caseOf(), t = id === 'saturation' ? T('Valeurs affichées : cas 1', 'Values shown: case 1') : id === 'repetition' ? T('Valeurs affichées : cas 2', 'Values shown: case 2') : T('Valeurs affichées : les vôtres', 'Values shown: yours');
    if ($('#state').textContent !== t) $('#state').textContent = t;
    $$('.src [data-case]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.case === id)));
  }
  let raf = 0; const changed = () => { $('#toast').textContent = ''; renderState(); cancelAnimationFrame(raf); raf = requestAnimationFrame(render); save(); };

  function renderCases() {
    const a1 = CASES.saturation, m1 = compute(a1), a2 = CASES.repetition, m2 = compute(a2);
    $('#hero-viz').innerHTML = heroBars(a2, m2);
    const per = L => num(L / a1.n, 1) + T(' demande par client et par semaine', ' requests per client per week');
    $('#k1-viz').innerHTML = squares(a1, m1, m1.load, m1.D, per(a1.L), 1) + squares(a1, m1, m1.load2, m1.D2, per(m1.L2), 1);
    $('#k1-cost').innerHTML = costBar(a1, m1);
    $('#k2-viz').innerHTML = cumBars(a2, m2); $('#k2-cost').innerHTML = costBar(a2, m2);
    const wp = weekParts(a2, m2, m2.load, m2.D); $('#k2-week').innerHTML = stack(wp) + keys(wp);
  }

  /* ================= Langue, liens, mémoire ================= */
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } } };
  const save = () => store.set('ci-params', JSON.stringify(P));
  function adopt(obj) { // n'accepte que des nombres dans les bornes
    let ok = false; const Q = { ...P };
    Object.keys(FIELDS).forEach(k => { const v = Number(obj[k]); if (obj[k] === undefined || obj[k] === null || obj[k] === '' || !isFinite(v)) return; const F = FIELDS[k], u = v * K[F.u]; Q[k] = Math.min(F.max, Math.max(F.min, u)) / K[F.u]; ok = true; });
    if (Q.tC2 > Q.tC1) Q.tC2 = Q.tC1;
    if (ok) P = Q; return ok;
  }
  function setLang(l) {
    lang = l; root.lang = l; store.set('ci-lang', l);
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.title = T('Le coût invisible des sollicitations', 'The hidden cost of asking');
    $('meta[name="description"]').content = T('Quand un client fait faire son travail par une équipe transversale, qui paie ? Deux cas chiffrés et un simulateur à remplir avec vos données.', 'When a client hands its work to a shared-service team, who pays? Two worked cases and a simulator to fill in with your own data.');
    $('#toast').textContent = ''; sync(); renderCases(); renderState(); render();
  }
  function loadCase(id) { P = { ...CASES[id] }; sync(); changed(); }

  buildFields();
  const qs = new URLSearchParams(location.search);
  if (!adopt(Object.fromEntries(qs))) { try { adopt(JSON.parse(store.get('ci-params')) || {}); } catch (e) { /* mémoire illisible : cas 2 */ } }
  const ql = qs.get('lang'), sl = store.get('ci-lang'), okL = l => l === 'fr' || l === 'en';
  setLang(okL(ql) ? ql : okL(sl) ? sl : (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en');

  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $$('[data-case]').forEach(b => b.addEventListener('click', () => {
    loadCase(b.dataset.case);
    if (b.dataset.go !== undefined) $('#votre-cas').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  $('#copy').addEventListener('click', async () => {
    const u = new URL(location.href); u.hash = 'votre-cas'; u.search = '';
    u.searchParams.set('lang', lang); Object.keys(FIELDS).forEach(k => u.searchParams.set(k, String(Math.round(P[k] * 1e4) / 1e4)));
    try { await navigator.clipboard.writeText(u.href); $('#toast').textContent = T('Lien copié. Il contient vos valeurs.', 'Link copied. It contains your values.'); }
    catch (e) { history.replaceState(null, '', u); $('#toast').textContent = T('Copie impossible : le lien est dans la barre d’adresse.', 'Could not copy: the link is in the address bar.'); }
  });
  // menu : section en cours
  const links = $$('.menu a'), secs = links.map(l => $(l.getAttribute('href')));
  const mark = () => {
    let cur = -1; secs.forEach((x, i) => { if (x.getBoundingClientRect().top <= innerHeight * 0.35) cur = i; });
    links.forEach((l, i) => { if (i === cur) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
  };
  let mk = 0; addEventListener('scroll', () => { if (!mk) mk = requestAnimationFrame(() => { mk = 0; mark(); }); }, { passive: true }); mark();
  // arrivée directe (#votre-cas…) : les graphiques viennent d'être dessinés, on recale la page
  const target = /^#[a-z0-9-]+$/.test(location.hash) && $(location.hash);
  if (target) { const go = () => target.scrollIntoView(); go(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); }

  let w0 = innerWidth, rz = 0;
  addEventListener('resize', () => { if (innerWidth === w0) return; w0 = innerWidth; clearTimeout(rz); rz = setTimeout(render, 120); });
})();
