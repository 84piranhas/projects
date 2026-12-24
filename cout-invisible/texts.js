/* Commentaires des graphiques, recalculés à chaque changement de valeur, en français et en anglais.
   Fonctions pures : (paramètres, résultats, langue) → { title, text }. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./model.js'));
  else root.Texts = factory(root.Model);
})(typeof self !== 'undefined' ? self : this, function (Model) {
  'use strict';
  const NB = '\u00a0', EPS = 1 / 120; // une demi-minute

  function num(v, lang, digits) {
    return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: digits === undefined ? 1 : digits })
      .format(v).replace(/^-/, '−').replace(/\s/g, NB);
  }
  // 2.633 → « 2 h 38 » / “2 h 38 min”. signed : préfixe + ou −.
  function dur(h, lang, signed) {
    if (!isFinite(h)) return '∞';
    const t = Math.round(h * 60), a = Math.abs(t);
    const sg = t < 0 ? '−' : signed && t > 0 ? '+' : '';
    if (a === 0) return '0';
    if (a < 60) return sg + a + NB + 'min';
    if (a >= 6000) return sg + num(Math.round(a / 60), lang, 0) + NB + 'h';
    const r = a % 60;
    return sg + Math.floor(a / 60) + NB + 'h' + (r ? NB + String(r).padStart(2, '0') + (lang === 'fr' ? '' : NB + 'min') : '');
  }
  function pct(f, lang) {
    const v = f * 100;
    const s = v > 0 && v < 1 ? (lang === 'fr' ? 'moins de 1' : 'under 1') : num(Math.round(v), lang, 0);
    return s + (lang === 'fr' ? NB : '') + '%';
  }
  const reqs = (v, lang) => num(v, lang) + NB + (lang === 'fr' ? (v >= 2 ? 'demandes' : 'demande') : (v === 1 ? 'request' : 'requests'));

  function build(a, m, lang) {
    const fr = lang === 'fr', T = (f, e) => fr ? f : e;
    const d = (h) => dur(h, lang), ds = (h) => dur(h, lang, true), P = (f) => pct(f, lang), n = (v, k) => num(v, lang, k);
    const neutralFirst = Math.abs(m.first) <= m.tol, neutralNext = Math.abs(m.next) <= m.tol;
    const o = {};

    /* ---- Bilan général ---- */
    o.verdict = (() => {
      let title;
      if (!m.learns) {
        title = neutralFirst ? T('Passer par l’équipe transversale est neutre pour l’entreprise', 'Going through the service team is neutral for the company')
          : m.first > 0 ? T(`Passer par l’équipe transversale fait gagner ${d(m.first)} par demande`, `Going through the service team saves ${d(m.first)} per request`)
          : T(`Chaque demande fait perdre ${d(-m.first)} à l’entreprise`, `Every request costs the company ${d(-m.first)}`);
      } else {
        const A = neutralFirst ? T('Dépanner une fois est neutre.', 'Helping once is neutral.')
          : m.first > 0 ? T(`Dépanner une fois fait gagner ${d(m.first)}.`, `Helping once saves ${d(m.first)}.`)
          : T(`Dépanner coûte déjà ${d(-m.first)} la première fois.`, `Helping already costs ${d(-m.first)} the first time.`);
        const B = neutralNext ? T('Recommencer l’est aussi.', 'So is helping again.')
          : m.next > 0 ? T(`Recommencer fait gagner ${d(m.next)} par demande.`, `Helping again saves ${d(m.next)} per request.`)
          : T(`Recommencer coûte ${d(-m.next)} par demande.`, `Helping again costs ${d(-m.next)} per request.`);
        // « l’est aussi » n’a de sens qu’après une première phrase neutre
        title = A + ' ' + (neutralNext && !neutralFirst ? T('Recommencer est neutre.', 'Helping again is neutral.') : B);
      }
      let text = Math.abs(m.D) < EPS ? T('L’équipe transversale n’a plus aucun temps pour développer.', 'The service team has no time left to build.')
        : m.D < 0
        ? T(`L’équipe transversale n’a plus de temps pour développer : il lui manque ${d(-m.D)} par semaine.`, `The service team has no time left to build: it is ${d(-m.D)} short every week.`)
        : T(`Il reste ${d(m.D)} par semaine à l’équipe transversale pour développer.`, `The service team has ${d(m.D)} a week left to build.`);
      if (neutralFirst) text += ' ' + T('« Neutre » signifie que l’écart est inférieur à 15 % du coût, donc à la précision d’une estimation.', '“Neutral” means the gap is under 15% of the cost, which is within the margin of an estimate.');
      return { title, text };
    })();

    /* ---- Coût d'une demande ---- */
    o.cost = {
      title: T(`Le client voit ${d(a.q)}, l’entreprise en paie ${d(m.X)}`, `The client sees ${d(a.q)}, the company pays ${d(m.X)}`),
      text: a.q > EPS && m.per > EPS
        ? T(`Pour ${d(a.q)} que le client passe à demander, l’équipe transversale y passe ${d(m.per)}, interruption comprise.`, `For the ${d(a.q)} the client spends asking, the service team spends ${d(m.per)}, interruption included.`)
        : T(`Une demande prend ${d(m.per)} à l’équipe transversale, interruption comprise.`, `One request takes the service team ${d(m.per)}, interruption included.`)
    };

    /* ---- Semaine de l'équipe ---- */
    o.week = (() => {
      const share = m.K > 0 ? m.load / m.K : 0;
      const title = m.K <= 0 ? T('L’équipe transversale n’a aucune capacité', 'The service team has no capacity')
        : m.D <= 0 ? T('L’équipe transversale est saturée', 'The service team is saturated')
        : a.S > m.load ? T('Le support pèse plus que les demandes', 'Support weighs more than requests')
        : share >= 0.5 ? T('Les demandes prennent plus de temps que tout le reste', 'Requests take more time than everything else')
        : T(`Les demandes prennent ${P(share)} de la capacité`, `Requests take ${P(share)} of capacity`);
      let text = T(`Capacité : ${d(m.K)} par semaine. Demandes : ${d(m.load)}, soit ${P(share)}. Support : ${d(a.S)}.`, `Capacity: ${d(m.K)} a week. Requests: ${d(m.load)}, or ${P(share)}. Support: ${d(a.S)}.`);
      if (a.g > 0 && a.L > 0 && m.D > EPS) text += ' ' + (m.D2 > 0
        ? T(`Avec ${P(a.g)} de demandes en plus, le temps de développement passerait de ${d(m.D)} à ${d(m.D2)} (−${P(1 - m.D2 / m.D)}).`, `With ${P(a.g)} more requests, build time would go from ${d(m.D)} to ${d(m.D2)} (−${P(1 - m.D2 / m.D)}).`)
        : T(`Avec ${P(a.g)} de demandes en plus, il ne resterait plus rien pour développer.`, `With ${P(a.g)} more requests, nothing would be left to build.`));
      return { title, text };
    })();

    /* ---- Part de demandes récurrentes ---- */
    o.share = (() => {
      const year = T(`${ds(m.weekly)} par semaine, soit environ ${ds(m.weekly * 45)} par an (45 semaines)`, `${ds(m.weekly)} a week, or about ${ds(m.weekly * 45)} a year (45 weeks)`);
      if (!(a.L > 0)) return { title: T('Aucune demande, donc aucun coût', 'No requests, so no cost'), text: T('Indiquez un nombre de demandes par semaine pour tracer ces courbes.', 'Enter a number of requests per week to draw these lines.') };
      if (!m.learns) return { title: T('Sans apprentissage, la récurrence ne change rien', 'Without learning, recurrence makes no difference'), text: T(`Le client met autant de temps chaque fois. Bilan : ${year}.`, `The client takes just as long every time. Balance: ${year}.`) };
      const at = T(`À ${P(a.p)} de demandes récurrentes, le bilan est de ${year}.`, `At ${P(a.p)} recurring requests, the balance is ${year}.`);
      if (m.pStar !== null) return {
        title: T(`Au-delà de ${P(m.pStar)} de demandes récurrentes, dépanner fait perdre du temps`, `Above ${P(m.pStar)} recurring requests, helping wastes time`),
        text: at + ' ' + T('Le volume amplifie l’écart, il ne déplace pas le seuil.', 'Volume widens the gap, it does not move the threshold.') };
      if (m.next >= 0) return { title: T('Dépanner reste rentable, même pour des demandes récurrentes', 'Helping pays off, even for recurring requests'), text: at };
      return { title: T('Dépanner fait perdre du temps dès la première demande', 'Helping wastes time from the very first request'), text: at };
    })();

    /* ---- Répétition : barres de 1 à 5 opérations, puis courbe jusqu'à 10 ---- */
    o.bars = (() => {
      const k = m.kStar;
      const text = k === 1 ? T('Le client fait mieux seul dès la première opération.', 'The client does better alone from the first operation.')
        : !isFinite(k) ? T('L’autonomie ne devient jamais plus rapide.', 'Doing it alone never becomes faster.')
        : T(`Le client fait mieux seul à partir de ${n(k, 0)} opérations.`, `The client does better alone from ${n(k, 0)} operations.`);
      return { title: T('Temps total passé par l’entreprise', 'Total time spent by the company'),
        text: text + (a.U ? ' ' + T('Cette conclusion tient compte du délai gagné ; les barres ne montrent que le temps passé.', 'This conclusion includes the time gained; the bars show time spent only.') : '') };
    })();
    o.repeat = (() => {
      const own = Model.alone(a, 10), via = Model.via(a, m.X, 10), gap = via - own;
      const text = T(`Après dix opérations : ${d(own)} en autonomie, ${d(via)} en passant par l’équipe`, `After ten operations: ${d(own)} on their own, ${d(via)} through the team`) + (a.U ? T(', délai gagné déduit.', ', net of time gained.') : '.');
      const title = m.learns
        ? (Model.forgetful(a, 10) < via - EPS ? T('Même en oubliant une fois sur deux, le client fait mieux seul', 'Even forgetting every other time, the client does better alone')
          : T('S’il oublie une fois sur deux, le client ne fait pas mieux seul', 'If they forget every other time, the client does no better alone'))
        : Math.abs(gap) < EPS ? T('Les deux solutions prennent autant de temps', 'Both routes take the same time')
        : gap > 0 ? T(`Dix opérations par l’équipe coûtent ${d(gap)} de plus`, `Ten operations through the team cost ${d(gap)} more`)
        : T(`Dix opérations par l’équipe font gagner ${d(-gap)}`, `Ten operations through the team save ${d(-gap)}`);
      return { title, text };
    })();

    /* ---- Les deux bilans d'une demande ---- */
    o.balances = (() => {
      const one = (title, gain, bal) => ({ title, gain: ds(gain), bal: ds(bal), gainTone: gain > EPS ? 'pos' : gain < -EPS ? 'neg' : '', balTone: Math.abs(bal) <= m.tol ? '' : bal > 0 ? 'pos' : 'neg',
        note: Math.abs(bal) <= m.tol ? T('Pour l’entreprise, un écart trop faible pour conclure.', 'For the company, a gap too small to call.')
          : bal > 0 ? T('Le client et l’entreprise y gagnent.', 'Client and company both gain.')
          : gain > EPS ? T('Le client y gagne, l’entreprise y perd.', 'The client gains, the company loses.')
          : gain < -EPS ? T('Le client et l’entreprise y perdent.', 'Client and company both lose.')
          : T('Le client n’y gagne rien, l’entreprise y perd.', 'The client gains nothing, the company loses.') });
      return m.learns ? [one(T('Première fois', 'First time'), m.gainFirst, m.first), one(T('Fois suivantes, si le client avait appris', 'Next times, had the client learned'), m.gainNext, m.next)]
        : [one(T('Chaque demande', 'Every request'), m.gainFirst, m.first)];
    })();

    /* ---- La règle qui en découle ---- */
    o.rules = (() => {
      const busy = m.D <= 0 ? ' ' + T('Mais elle n’en a pas le temps aujourd’hui.', 'But it has no time for it today.') : '';
      const once = m.first >= -m.tol
        ? T('L’équipe transversale peut dépanner le client, avec un ticket et des droits temporaires.', 'The service team can help the client out, with a ticket and temporary access rights.') + busy
        : T(`Le client la fait lui-même, sauf si le délai gagné vaut plus de ${d(m.at.U)}.`, `The client does it themselves, unless the time gained is worth more than ${d(m.at.U)}.`);
      const again = m.next < -m.tol
        ? T('Le client la fait lui-même, sous sa propre identité. L’équipe lui fournit un modèle prêt à l’emploi.', 'The client does it themselves, under their own identity. The team provides a ready-made template.')
        : neutralNext ? T('Les deux solutions se valent en temps. La traçabilité et la charge de l’équipe peuvent départager.', 'Both routes take about the same time. The audit trail and the team’s workload can decide.')
        : T(`L’équipe transversale peut la prendre en charge : l’entreprise y gagne ${d(m.next)} par demande.`, `The service team can take it on: the company gains ${d(m.next)} per request.`) + busy;
      return m.learns ? [{ title: T('Opération unique', 'One-off operation'), text: once }, { title: T('Opération récurrente', 'Recurring operation'), text: again, on: true }]
        : [{ title: T('Votre opération', 'Your operation'), text: m.first < -m.tol ? once : again, on: true }];
    })();

    /* ---- tC ---- */
    o.tC = (() => {
      const [lo, hi] = m.conflict;
      if (hi <= EPS) return { title: T('Le délai gagné justifie la demande dans tous les cas', 'The time gained justifies the request in every case'), text: T('Le temps du client ne change pas la conclusion.', 'The client’s own time does not change the conclusion.') };
      const conflict = hi - lo > EPS;
      const here = T(`Première fois : ${ds(m.gainFirst)} pour le client, ${ds(m.first)} pour l’entreprise.`, `First time: ${ds(m.gainFirst)} for the client, ${ds(m.first)} for the company.`);
      return {
        title: !conflict ? T('Le client et l’entreprise ont le même intérêt', 'Client and company have the same interest')
          : lo <= EPS ? T(`Sous ${d(hi)}, le client gagne et l’entreprise perd`, `Under ${d(hi)}, the client gains and the company loses`)
          : T(`Entre ${d(lo)} et ${d(hi)}, le client gagne et l’entreprise perd`, `Between ${d(lo)} and ${d(hi)}, the client gains and the company loses`),
        text: here + (lo > EPS ? ' ' + T(`Sous ${d(lo)}, le client n’a plus intérêt à demander.`, `Under ${d(lo)}, the client no longer has a reason to ask.`) : '')
      };
    })();

    /* ---- tT ---- */
    o.tT = (() => {
      const z = m.at.tTnext, w = m.at.tT, who = m.learns ? T('une demande récurrente', 'a recurring request') : T('la demande', 'the request');
      const title = z <= EPS ? T(`Même instantanée, l’équipe transversale ne rend pas ${who} rentable`, `Even if instant, the service team cannot make ${who} pay off`)
        : T(`Sous ${d(z)}, l’équipe transversale rend ${who} rentable`, `Under ${d(z)}, the service team makes ${who} pay off`);
      const text = !m.learns ? T(`Aujourd’hui, elle y consacre ${d(a.tT)}, hors interruption.`, `Today it spends ${d(a.tT)} on it, interruption excluded.`)
        : w <= EPS ? T('Même la première fois est perdante, quel que soit ce temps.', 'Even the first time loses, whatever this time is.')
        : T(`Pour une première fois, elle doit rester sous ${d(w)}.`, `For a first time, it must stay under ${d(w)}.`);
      return { title, text };
    })();

    /* ---- U ---- */
    o.U = (() => {
      const un = m.at.Unext, uf = m.at.U;
      const first = uf > EPS ? T(`Pour une première fois, il faut ${d(uf)}.`, `For a first time, it takes ${d(uf)}.`) : T('La première fois se justifie sans urgence.', 'The first time is justified without urgency.');
      return un <= EPS
        ? { title: T('Aucune urgence n’est nécessaire pour justifier la demande', 'No urgency is needed to justify the request'), text: m.learns ? T('C’est vrai même pour une demande récurrente.', 'This holds even for a recurring request.') : T('Le bilan est déjà positif.', 'The balance is already positive.') }
        : { title: m.learns ? T(`Il faut un délai gagné valant ${d(un)} pour justifier une demande récurrente`, `Time gained must be worth ${d(un)} to justify a recurring request`)
            : T(`Il faut un délai gagné valant ${d(un)} pour justifier la demande`, `Time gained must be worth ${d(un)} to justify the request`),
          text: (m.learns ? first + ' ' : '') + T('Si le client et l’équipe tiennent tous deux l’échéance, cette valeur est nulle.', 'If client and team would both meet the deadline, this value is zero.') };
    })();

    /* ---- E ---- */
    o.E = (() => {
      if (!(a.V > 0)) return { title: T('Aucun retard n’est compté pour les autres', 'No delay is counted for others'), text: T('Indiquez ce que ferait gagner le développement retardé pour tracer cette courbe.', 'Enter what the delayed development would save to draw this curve.') };
      const th = m.at.Ddev;
      return {
        title: T(`Une demande retarde les autres de ${d(m.E)}, et de ${d(2 * m.E)} si le temps de développement est divisé par deux`, `One request delays others by ${d(m.E)}, and by ${d(2 * m.E)} if build time is halved`),
        text: th === null ? T('Même sans ce retard, la première fois est perdante.', 'Even without this delay, the first time loses.')
          : m.first >= 0 ? T(`Sous ${d(th)} de développement par semaine, même la première fois devient perdante.`, `Under ${d(th)} of build time a week, even the first time becomes a loss.`)
          : T(`Il faudrait plus de ${d(th)} de développement par semaine pour que la première fois soit rentable.`, `It would take more than ${d(th)} of build time a week for the first time to pay off.`)
      };
    })();

    /* ---- L ---- */
    o.L = (() => {
      const reg = T('Ce calcul suppose un flux régulier : en pratique, les retards apparaissent avant.', 'This assumes a steady flow: in practice, delays appear earlier.');
      if (!isFinite(m.Lmax)) return { title: T('Les demandes ne prennent aucun temps à l’équipe', 'Requests take the team no time'), text: reg };
      if (m.Lmax <= EPS) return { title: T('Le support absorbe déjà toute la capacité', 'Support already uses up all capacity'), text: T(`Il prend ${d(a.S)} sur ${d(m.K)} par semaine.`, `It takes ${d(a.S)} out of ${d(m.K)} a week.`) };
      const max = Math.floor(m.Lmax + 1e-9), per = a.n > 0 ? a.L / a.n : 0;
      return {
        title: m.D < 0 ? T(`La limite est de ${reqs(max, lang)} par semaine, vous en recevez ${n(a.L)}`, `The limit is ${reqs(max, lang)} a week, you receive ${n(a.L)}`)
          : T(`L’équipe garde du temps pour développer jusqu’à ${reqs(max, lang)} par semaine`, `The team keeps time to build up to ${reqs(max, lang)} a week`),
        text: T(`Vous en recevez ${n(a.L)}, soit ${n(per, 2)} par client.`, `You receive ${n(a.L)}, or ${n(per, 2)} per client.`) + ' ' + reg
      };
    })();

    /* ---- Par où commencer ---- */
    o.advice = (() => {
      const r = [];
      if (m.D <= 0) r.push(T('<b>Rendre du temps à l’équipe.</b> La capacité est dépassée : réservez un temps de développement et arbitrez les demandes au-delà.', '<b>Give the team time back.</b> Capacity is exceeded: ring-fence build time and arbitrate requests beyond it.'));
      if (m.next < -m.tol && m.learns) r.push(T(`<b>Aider le client à faire lui-même.</b> Un modèle prêt à l’emploi réduit les ${d(a.tC1)} de la première fois, qui l’incitent à demander.`, `<b>Help the client do it themselves.</b> A ready-made template cuts the ${d(a.tC1)} of the first time, which is what drives them to ask.`));
      if (m.next < -m.tol && !m.learns) r.push(T('<b>Rendre l’opération plus simple pour le client.</b> Il y gagne à demander et n’apprend pas : améliorez l’outil, l’exemple ou la documentation.', '<b>Make the operation easier for the client.</b> Asking pays off for them and they do not learn: improve the tool, the example or the documentation.'));
      if (a.S > m.load && a.S > 0) r.push(T(`<b>Examiner le support.</b> Il prend ${d(a.S)} par semaine, contre ${d(m.load)} pour les demandes.`, `<b>Look at support.</b> It takes ${d(a.S)} a week, against ${d(m.load)} for requests.`));
      if (m.per > 0 && a.s >= a.tT && a.s > 0) r.push(T('<b>Réduire les interruptions.</b> Elles coûtent au moins autant que le travail lui-même : une permanence tournante les regroupe.', '<b>Cut interruptions.</b> They cost at least as much as the work itself: a rotating duty slot groups them.'));
      if (m.learns && m.pStar !== null) r.push(T(`<b>Mesurer la part de demandes récurrentes.</b> C’est elle qui décide : la bascule est à ${P(m.pStar)}.`, `<b>Measure the share of recurring requests.</b> It decides the outcome: the threshold is ${P(m.pStar)}.`));
      if (!r.length) r.push(m.next >= -m.tol
        ? T('<b>Garder ce fonctionnement.</b> Avec ces valeurs, passer par l’équipe transversale ne fait pas perdre de temps à l’entreprise.', '<b>Keep working this way.</b> With these values, going through the service team does not waste the company’s time.')
        : T('<b>Mesurer avant d’agir.</b> Notez pendant quelques semaines les demandes que le client aurait pu traiter seul.', '<b>Measure before acting.</b> For a few weeks, log the requests the client could have handled alone.'));
      return r.slice(0, 3);
    })();

    /* ---- Seuils de la première fois ---- */
    o.thresholds = (() => {
      const good = m.first >= 0;
      const under = (v, neg) => v === null || (v <= EPS && !neg) ? null : T('sous ', 'under ') + d(v), over = (v, neg) => v === null || (v <= EPS && !neg) ? null : T('au-delà de ', 'above ') + d(v);
      // up : augmenter ce paramètre aggrave le bilan
      const row = (sym, val, at, up, neg) => ({ sym, val: d(val), at: ((up === good) ? over(at, neg) : under(at, neg)) || T('aucune valeur', 'no value') });
      return {
        title: good ? T('Ce qui suffirait à rendre la première fois perdante', 'What it would take for the first time to lose')
          : T('Ce qui suffirait à rendre la première fois rentable', 'What it would take for the first time to pay off'),
        rows: [row('tC', a.tC1, m.at.tC1, false), row('tT', a.tT, m.at.tT, true), row('q', a.q, m.at.q, true), row('s', a.s, m.at.s, true),
          row('R', a.R, m.at.R, true), row('Ddev', a.Ddev, m.at.Ddev, false), row('V', a.V, m.at.V, true), row('U', a.U, m.at.U, false, true)]
      };
    })();
    return o;
  }

  return { build, dur, num, pct, reqs };
});
