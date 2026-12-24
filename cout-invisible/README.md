# Le coût invisible des sollicitations

Quand un client fait faire son travail par une équipe transversale, qui paie ? Page bilingue (FR / EN)
avec deux cas chiffrés et un simulateur : on change une valeur, l'infographie du lecteur (les mêmes dessins
que pour les deux cas), les courbes et leurs commentaires se recalculent.

Page statique, sans serveur ni dépendance : `index.html` + `model.js` (calculs) + `texts.js`
(commentaires dans les deux langues) + `app.js` (affichage).

## Modèle

```
Le client demande si :       tC + U > q
L'entreprise y gagne si :    tC + U > q + tT + s + E + R      avec E = (tT + s) / Ddev × V
Temps pour développer =      N × f × H − L × (tT + s) − S
```

Les symboles sont définis dans la section « Le modèle » de la page. Un bilan inférieur à 15 % du coût
est présenté comme neutre (`NEUTRAL` dans `model.js`) : c'est une convention.

## Les deux cas

- **Cas 1, saturation** : exemple fictif.
- **Cas 2, répétition** : durées estimées, non mesurées.

Leurs valeurs sont dans `CASES` (`model.js`). Les phrases des sections « Cas 1 » et « Cas 2 » sont
écrites en dur dans `index.html` : les relire si `CASES` change.

## Langue, liens et données

- `?lang=fr` ou `?lang=en` ; sinon le dernier choix, sinon la langue du navigateur.
- `#votre-cas` ouvre directement le simulateur, `#votre-infographie` son infographie (aussi : `#cas-1`, `#cas-2`, `#agir`, `#modele`).
- « Copier le lien avec mes valeurs » place les valeurs dans l'adresse (durées en heures, parts de 0 à 1).
- Les valeurs saisies sont gardées dans le `localStorage` du navigateur, rien n'est envoyé.

## Tests

```
node --test cout-invisible/tests/*.test.js
```
