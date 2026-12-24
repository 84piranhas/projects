/* Le coût invisible des sollicitations — modèle de calcul, sans dépendance ni accès au DOM.
   Toutes les durées sont en heures. p et f sont des fractions (0 à 1), g aussi. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Model = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* tC1, tC2 : temps du client, première fois puis une fois formé
     tT : temps de réalisation par l'équipe transversale ; s : interruption et reprise
     q : demande et validation par le client ; R : traçabilité ; U : valeur du délai gagné
     Ddev, V : temps de développement hebdomadaire de la personne sollicitée, et gain
     hebdomadaire du développement retardé (E = (tT + s) / Ddev × V)
     N, f, H : effectif, part de temps, heures par semaine ; n : clients
     L : demandes par semaine, tous clients confondus ; S : support ; p : part récurrente
     g : hausse des demandes à simuler */
  const CASES = {
    // Exemple fictif : les demandes saturent l'équipe.
    saturation: { tC1: 2, tC2: 2, tT: 2, s: 1, q: 0.5, R: 0, U: 0, Ddev: 25, V: 0,
      N: 5, f: 0.4, H: 35, n: 30, L: 15, S: 0, p: 0, g: 0.4 },
    // Durées estimées : modifier une propriété sur des milliers d'objets par API.
    repetition: { tC1: 3, tC2: 0.5, tT: 1, s: 0.5, q: 0.5, R: 1 / 3, U: 0, Ddev: 25, V: 5,
      N: 3, f: 0.6, H: 35, n: 20, L: 5, S: 17.5, p: 1, g: 0.4 }
  };

  const EPS = 1e-9;
  const NEUTRAL = 0.15; // un bilan inférieur à 15 % du coût est jugé neutre

  function compute(a) {
    const per = a.tT + a.s;                       // temps pris à l'équipe par demande
    const E = a.V > 0 ? per / a.Ddev * a.V : 0;   // retard causé aux autres
    const X = a.q + per + E + a.R;                // coût complet d'un passage par l'équipe
    const first = a.tC1 + a.U - X, next = a.tC2 + a.U - X;
    const learns = a.tC1 - a.tC2 > EPS;
    const K = a.N * a.f * a.H, load = a.L * per, D = K - load - a.S;
    const L2 = a.L * (1 + a.g), load2 = L2 * per, D2 = K - load2 - a.S;
    const k = 1 + a.V / a.Ddev;                   // une heure de l'équipe coûte aussi du retard
    const Emax = E + first;                       // retard qui annule le bilan de la première fois
    return {
      per, E, X, first, next, learns, K, load, D, L2, load2, D2, k,
      gainFirst: a.tC1 + a.U - a.q, gainNext: a.tC2 + a.U - a.q,
      tol: NEUTRAL * X,
      weekly: weekly(a.L, a.p, first, next),
      // part récurrente à partir de laquelle le bilan devient négatif (null : pas de bascule)
      pStar: learns && first > EPS && next < -EPS ? first / (first - next) : null,
      kStar: kStar(a, X),
      Lmax: per > 0 ? Math.max(0, (K - a.S) / per) : Infinity,
      // valeur de chaque paramètre qui annule le bilan de la première fois, les autres étant fixes
      at: {
        tC1: X - a.U, tT: a.tT + first / k, tTnext: a.tT + next / k, s: a.s + first / k,
        q: a.q + first, R: a.R + first, U: a.U - first, Unext: a.U - next, E: Emax,
        Ddev: a.V > 0 && Emax > EPS ? per * a.V / Emax : null,
        V: per > 0 && Emax > EPS ? Emax * a.Ddev / per : null
      },
      // zone où le client gagne à demander alors que l'entreprise y perd, en fonction de tC
      conflict: [Math.max(0, a.q - a.U), Math.max(0, X - a.U)]
    };
  }

  function weekly(L, p, first, next) { return L * ((1 - p) * first + p * next); }

  // Temps cumulé après k opérations.
  function alone(a, k) { return a.tC1 + (k - 1) * a.tC2; }
  function via(a, X, k) { return k * (X - a.U); }
  function forgetful(a, k) { return Math.ceil(k / 2) * a.tC1 + Math.floor(k / 2) * a.tC2; }

  // Plus petit nombre d'opérations pour lequel l'autonomie coûte strictement moins.
  function kStar(a, X) {
    const c = X - a.U;
    if (a.tC1 < c - EPS) return 1;
    if (c - a.tC2 <= EPS) return Infinity;
    return Math.floor((a.tC1 - a.tC2) / (c - a.tC2) + EPS) + 1;
  }

  return { CASES, compute, weekly, alone, via, forgetful };
});
