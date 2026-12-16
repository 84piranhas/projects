# À main levée

Jeu de mémoire : dessiner, au doigt ou à la souris, le contour d’un pays, d’une île, d’une ville,
d’une région, d’un département ou d’un État américain. Le vrai contour se pose ensuite sur le
dessin, à la bonne échelle, avec un pourcentage. On recommence autant qu’on veut : les traces
restent, la moyenne des essais s’affiche, et on s’arrête quand on veut (Terminer → bilan).

Page statique, sans serveur ni dépendance : `index.html` + `core.js` (géométrie et score) +
`shapes.js` (contours, généré). Un sujet s’ouvre directement par son identifiant : `#italie`,
`#dep-29`, `#us-texas`…

## Déroulement

- Un trait fermé suffit pour un sujet d’un seul tenant : il est noté au lever du doigt. Pour un
  sujet en plusieurs morceaux (Italie, Japon, Hawaï…), on trace chaque morceau puis **Valider**.
  Un trait resté ouvert se reprend depuis son extrémité ; à la validation il est refermé.
- Au nouvel essai, le contour réel se cache et les traces précédentes restent. Toucher un essai
  dans la liste remontre le contour réel posé sur ce dessin-là.
- Réglage « Montrer le contour réel » (menu) : *après chaque essai* (par défaut), ou *quand je le
  demande* — seul le pourcentage s’affiche, le contour réel attend le bouton **Voir la réponse**
  (touche R, ou depuis le bilan) et se cache de nouveau à l’essai suivant.
- Le pourcentage et la moyenne s’affichent sous la zone de dessin. Le pourcentage s’affiche aussi
  en grand sur la feuille, dans un espace libre à côté du dessin : tout ce qui est visible (traces,
  avec leur intérieur, et contour réel s’il est montré) est peint au quart de la résolution avec une
  marge de 14 px, et la place libre la plus proche du dessin est retenue, de préférence hors de son
  rectangle englobant, au-dessus ou à droite à égalité. Il se replace quand le contour réel apparaît
  ou disparaît, quand on choisit un autre essai ou qu’on redimensionne, et se cache pendant le tracé.
  Les messages (trait ouvert, morceaux tracés) prennent la place de la liste des essais.
- Trois affichages des traces :
  - **Récents** : l’opacité décroît avec l’âge (× 0,55 par essai) ;
  - **Meilleurs** : même décroissance, selon le rang du pourcentage ;
  - **Local** : chaque trace est nette là où elle suit le vrai contour et pâle ailleurs (l’opacité
    suit le crédit de chaque point, défini ci-dessous).
- Le meilleur score par sujet est gardé dans le navigateur (`localStorage`).

## Placement et pourcentage (`core.js`)

1. **Placement** : translation et mise à l’échelle uniforme du contour réel, sans rotation ni miroir
   (nord en haut). Une première recherche (Nelder-Mead, trois départs) maximise le recouvrement des
   surfaces (intersection sur union, mesurée par lignes de balayage exactes) ; une seconde, partant
   de là, maximise le pourcentage affiché.
2. **Pourcentage** : les deux contours sont échantillonnés régulièrement sur leur longueur. Un point
   vaut 1 s’il est sur l’autre contour, puis décroît linéairement jusqu’à 0 à une distance τ = 5 % du
   plus grand côté du contour réel posé. *Précision* = moyenne sur le dessin (rien d’inventé),
   *rappel* = moyenne sur le contour réel (rien d’oublié) ; le pourcentage est leur moyenne
   harmonique.

Pourquoi pas l’intersection sur union seule : elle est indulgente pour les formes compactes (un cercle
couvre 77 % de l’union avec la France ou le Colorado) et sévère pour les formes fines (un Chili exact
mais tremblé de ± 1 px, pour 340 px de haut, tombe à 90 %). Mesures sur dix sujets (France, Italie,
Chili, Norvège, Grèce, Espagne, États-Unis, Colorado, Paris, Afrique) avec des dessins synthétiques :
le contour réel lissé en ne gardant que K harmoniques de Fourier, morceau principal seulement.

| Dessin | Surface (IoU, au placement qui la maximise) | Score retenu (contour) |
|---|---|---|
| Cercle | 15–77 % | 23–51 % |
| Forme grossière (K = 3) | 54–95 % | 45–81 % |
| Forme adoucie (K = 6) | 63–96 % | 56–84 % |
| Forme fidèle (K = 12) | 71–99 % | 69–94 % |

Le score reste plus haut pour les formes simples à résumer (Chili, Colorado) que pour les côtes
découpées (Grèce, Norvège) : c’est voulu, la difficulté varie d’un sujet à l’autre.

## Contours (`shapes.js`, 252 sujets)

| Catégorie | Source | Licence |
|---|---|---|
| Pays (69), continents (4), îles (24, sauf la Corse) | Natural Earth 4.1, 1/10 M, via world-atlas 2.0.2 | domaine public |
| Régions (13, dont la Corse), départements métropolitains (96, dont Paris) | IGN Admin Express COG 2018, via [france-geojson](https://github.com/gregoiredavid/france-geojson) | Licence ouverte Etalab |
| États américains (50), Washington, Manhattan | US Census Bureau, limites cartographiques 2017, via us-atlas 3.0.1 | domaine public |

Traitements (`tools/build-shapes.mjs`) :

- projection orthographique centrée sur le sujet (la forme vue du dessus sur un globe), nord en haut ;
  l’Antarctique est vu du pôle Sud, méridien de Greenwich en haut ;
- seul l’anneau extérieur de chaque polygone est gardé : lacs et enclaves (Lesotho, San Marin…)
  sont remplis ;
- un morceau est gardé s’il fait au moins 3 % du plus grand et s’il en est proche (au plus 25 % de
  sa diagonale) : la Sicile et la Sardaigne restent, la Corse (1,6 % de la France continentale) et
  la Guyane non. Seuils ajustés à la main pour quelques sujets (Australie avec la Tasmanie,
  États-Unis sans l’Alaska, Hawaï à cinq îles…) ; les îles sont tirées de leur pays par un point
  intérieur ;
- simplification de Douglas-Peucker (au plus 480 points par sujet), coordonnées entières
  (1/4000 du plus grand côté) codées en différences.

Limites connues : Manhattan est grossier (source au 1/10 M, une dizaine de sommets) ; la Russie,
l’Indonésie et les Philippines ne sont pas proposées (projection ou archipel peu adaptés au dessin
de mémoire) ; les frontières suivent Natural Earth (par exemple Maroc sans le Sahara occidental,
non proposé).

## Reconstruire et tester

```bash
a-main-levee/tools/build-shapes.sh            # télécharge les sources, régénère shapes.js
node --test a-main-levee/tests/core.test.js   # 11 tests : surfaces, placement, score, données
```
