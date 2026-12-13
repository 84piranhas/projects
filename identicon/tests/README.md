Test de fidélité : compare le noyau de index.html à identicon.js 2.3.3 (copie de référence ici, licence BSD).
1. Extraire le contenu de <script id="core"> de ../index.html dans core.js
2. node fidelite.test.js  -> attendu : "échecs 0"
Couvre : hachages MD5/SHA-1/SHA-256 (contre le module crypto de Node), sortie SVG caractère par caractère, sortie PNG pixel par pixel.
