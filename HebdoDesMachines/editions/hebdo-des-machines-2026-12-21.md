**Objet : L'Hebdo des Machines — Semaine du 14 au 20 décembre 2026 — Quatre États veulent freiner les laboratoires**

La question de la semaine est celle du contrôle externe : quatre États américains demandent à un juge de suspendre les modèles à haut risque, OpenAI réclame une agence fédérale et le Sénat vote un durcissement des exportations de puces. Pendant ce temps, l'IA est créditée de résultats mathématiques de premier plan, dont l'un touche encore aux courbes elliptiques. Côté banques, les agents entrent chez les conseillers, mais restent à la porte des comptes clients.

**Suites de l'édition précédente.** Puces : après l'échec de la loi de défense (NDAA) à la Chambre, les textes avancent séparément (fait n° 2). Courbes elliptiques : une attaque théorique est publiée (fait n° 3). Oracle et Micron ont publié (rubrique 2). G20 de Miami : échange Trump-Xi sur les puces (fait n° 2).

## Les 5 faits de la semaine

1. **Quatre États américains assignent neuf groupes d'IA et demandent l'arrêt des modèles « à haut risque » (statut : plainte déposée le 16 décembre, aucune audience fixée).** Les procureurs généraux du Rhode Island, du Kentucky, du Nouveau-Mexique et du New Hampshire ont saisi le tribunal fédéral du district du Rhode Island. Sont visés OpenAI, Anthropic, Google/Alphabet, Meta, SpaceX, Alibaba, DeepSeek, Moonshot AI et Z.ai. Les fondements invoqués sont l'activité anormalement dangereuse, la nuisance publique, la négligence et la loi fédérale sur la vie privée des enfants (COPPA). Les États ne demandent pas d'argent, mais des contrôleurs agréés par le tribunal et payés par les entreprises, la divulgation des incidents et au moins 10 % de la puissance de calcul consacrés à la sûreté. Une requête distincte en injonction préliminaire, limitée aux cinq groupes américains, vise à bloquer l'entraînement et la sortie de nouveaux modèles à haut risque avant évaluation indépendante. La plainte ne désigne aucun modèle précis et dit ne pas viser l'IA commerciale courante (ministère de la Justice du Nouveau-Mexique, PPC Land). Des déclarations sous serment d'anciens chercheurs, versées au dossier, affirment qu'OpenAI et Anthropic ont assoupli leurs règles de sûreté avant certains lancements (TechCrunch, via AI Weekly). Aucun juge n'a encore examiné ces allégations.
   *Ce que ça change pour une grande banque d'investissement :* à court terme, rien sur les services déjà contractés. Une injonction, même partielle, toucherait toutefois simultanément les principaux fournisseurs américains : la diversification entre eux ne couvrirait pas ce risque. Le scénario « gel des nouvelles versions » mérite une place dans les plans de continuité et les clauses contractuelles.

2. **Puces : le Sénat adopte un paquet de contrôle des exportations, la Chambre pourrait voter ce lundi (statut : adopté au Sénat le 20 décembre, pas encore loi).** Le texte S.6088, porté par le sénateur Tom Cotton, a été adopté par consentement unanime. Il réunit l'AI Overwatch Act (interdiction d'exporter les puces les plus puissantes vers des pays adversaires, dont la Chine), le Chip Security Act (vérification de la localisation des puces vendues à l'étranger) et le MATCH Act (équipements de fabrication, avec pression sur les alliés pour s'aligner). La procédure accélérée prévue à la Chambre exige une majorité des deux tiers ; le gouvernement néerlandais s'oppose au MATCH Act (The Next Web). L'exécutif envoie un signal inverse : le 15 décembre, lors d'un dîner à Miami, Donald Trump se serait dit « disposé » à exporter davantage de puces vers la Chine, selon Xinhua (South China Morning Post). Par ailleurs, les sénateurs Tim Scott et Elizabeth Warren demandent au président du conseil de Nvidia, Harvey Jones, et à trois administrateurs de témoigner publiquement en janvier, sous peine d'assignation (TechCrunch, 17 décembre).
   *Ce que ça change pour une grande banque d'investissement :* une obligation de localisation concernerait aussi les GPU exploités hors des États-Unis, donc les clouds régionaux et les centres de données en propre. Pour les métiers de marché, l'écart entre Congrès et Maison Blanche entretient un risque binaire sur les semi-conducteurs et leurs équipementiers, notamment européens.

3. **Mathématiques : OpenAI revendique la partie « rang » de la conjecture de Birch et Swinnerton-Dyer ; un chercheur publie une attaque théorique contre les courbes elliptiques (statut : deux résultats distincts, non évalués par les pairs).**
   - *OpenAI* : un manuscrit de 896 pages, daté du 19 décembre et mis en ligne le 20 sur GitHub, attribué à un modèle interne non publié, affirme démontrer l'égalité du rang pour toutes les courbes elliptiques sur les rationnels. La formule complète n'est pas revendiquée. Andrew Sutherland (MIT) a rejoué avec succès les preuves formelles en Lean. Cela valide l'énoncé formalisé, pas les 896 pages, et aucune évaluation publique du raisonnement par un spécialiste n'avait été repérée le 20 décembre. L'institut Clay classe toujours le problème comme non résolu (SteamDB, Ground Truth).
   - *Kaiyi Zhang (Tsinghua)* : le 16 décembre, il a présenté une attaque classique du logarithme discret sur courbes elliptiques, élaborée avec GPT-6.3 Astra. Il affirme que c'est la première attaque publique dont le coût croît moins vite que celui de la méthode de référence. Elle reste plus lente sur les clés de 256 bits : environ 2^151 opérations, contre 2^128. Il dit que l'IA a produit l'essentiel des textes et qu'aucun humain ne les a à la fois vérifiés et compris ; il a publié des preuves Lean. OpenAI avait suspendu son compte le 15 décembre, sans explication publique. Chris Peikert (université du Michigan) y voit une attaque non praticable, mais très forte en théorie (The Next Web, d'après le Financial Times).

   *Ce que ça change pour une grande banque d'investissement :* aucune urgence opérationnelle nouvelle, mais un argument de plus pour l'agilité cryptographique. Zhang recommande dès maintenant des clés plus longues (P-384, RSA-3072), puis le post-quantique. La preuve formelle, vérifiable par machine, offre aussi une piste pour contrôler du code ou des protocoles critiques produits par IA.

4. **Anthropic bloquera la recherche en pré-entraînement dans son prochain Opus (statut : annonce du 18 décembre, modèle non daté).** Le futur modèle refusera les travaux sur les données de pré-entraînement, les tokeniseurs, les architectures, les optimiseurs et les lois d'échelle des LLM, quelle que soit leur taille et pour tous les utilisateurs. Le refus sera visible ; dans les applications d'Anthropic, la demande basculera vers un modèle Claude antérieur, option que les développeurs pourront activer dans l'API. L'essentiel de l'apprentissage par renforcement reste permis pour l'instant. Le machine learning hors LLM (modèles financiers, lutte contre la fraude, recommandation) n'est pas visé, mais l'éditeur admet que des travaux légitimes pourront être bloqués par erreur. Ses modèles de recherche internes ne sont pas soumis à ces limites (Anthropic). Clem Delangue, patron de Hugging Face, y voit une concentration du pouvoir (The Next Web).
   *Ce que ça change pour une grande banque d'investissement :* les équipes qui entraînent ou adaptent leurs propres modèles de langage doivent tester ce périmètre avant toute migration. Le point de gouvernance dépasse Anthropic : un fournisseur peut retirer une capacité d'une version à l'autre. Il faut des tests de non-régression fonctionnelle et la possibilité de figer une version.

5. **JPMorgan équipe ses conseillers de plus de 25 agents ; HSBC ferme ses comptes aux agents tiers (statut : annonces des 17 et 16 décembre).** J.P. Morgan Private Bank a lancé la troisième génération de son assistant. Un coordinateur unique choisit l'agent et le modèle adaptés à chaque tâche : revue de crédit, analyse de portefeuille, trusts, fiscalité. L'outil est destiné à 10 893 conseillers, qui gèrent 5 010 Md$ d'actifs de clients. Le conseiller valide. La banque n'a publié ni calendrier de déploiement, ni nombre d'utilisateurs actifs, ni gain de temps mesuré (CTOL Digital, The Swipe Up, d'après CNBC). La veille, HSBC a indiqué ne pas autoriser les agents d'IA tiers à accéder aux comptes ni à effectuer des opérations sur ses canaux. Son directeur de l'IA, David Rice, pose des conditions préalables : identifier l'agent et son opérateur, prouver le mandat du client, et borner ses actions, ses comptes, ses plafonds et sa durée (HSBC).
   *Ce que ça change pour une grande banque d'investissement :* une architecture se dessine : coordinateur, agents spécialisés, sources affichées, validation humaine. Les conditions de HSBC forment une bonne trame de politique d'accès pour les futurs agents des clients institutionnels.

## 1. Modèles et laboratoires

- **Google, Gemini Helium** : 1,50 $ par million de jetons en entrée, 7,50 $ en sortie, contexte d'un million de jetons ; disponible dans l'API Gemini et AI Studio. Rattrapage : sortie datée du 8 décembre par ByMachine, reprise cette semaine.
- **OpenAI** retire la famille GPT-5.2 de ChatGPT, au profit de GPT-5.5 (AI Weekly, 15 décembre).
- **Anthropic** propose, en bêta publique, la non-conservation des données aux entreprises éligibles, avec une surveillance automatisée des abus (The Neuron, 18 décembre).

## 2. Infrastructure et compute

- **Oracle** (14 décembre, deuxième trimestre fiscal) : chiffre d'affaires de 22,1 Md$ (+38 %), dont 10,0 Md$ d'infrastructure cloud (+146 %). Le carnet atteint 638 Md$, avec 42 Md$ de nouveaux contrats d'infrastructure signés avec Google, Meta et d'autres clients. Le flux de trésorerie disponible est négatif de 24,4 Md$ ; le capex annuel reste prévu entre 90 et 95 Md$ (Oracle).
- **Marché du GPU** : Oracle dit avoir reloué en 6 h 30, avec une prime de 12 %, une grappe rendue par Microsoft (TechCrunch, via AI Weekly). *So what :* la capacité reste rare.
- **Micron** (17 décembre, premier trimestre fiscal) : chiffre d'affaires de 63,61 Md$, contre 13,64 Md$ un an plus tôt ; prévision de 68,0 Md$, à 1,5 Md$ près, pour le trimestre suivant (Micron, dépôt SEC).

## 3. Adoption en entreprise (focus banque et finance)

- **JPMorgan et HSBC** : voir fait n° 5.
- **ATLAS-Finance-AA** (14 décembre) : Artificial Analysis évalue des agents sur 100 tâches de banquier, dont la construction de modèles Excel. GPT-6.3 Astra arrive en tête, avec seulement 29,3 % de réussite complète et 73,6 % des critères pondérés remplis en moyenne (AI Weekly). *So what :* une aide utile, pas un livrable sans relecture.

## 4. Régulation et politique publique

- **UE, DORA** (16 décembre) : les autorités européennes de surveillance ont publié la liste 2026 des prestataires informatiques critiques. Elle compte toujours 19 noms ; deux entités changent, Oracle EMEA remplaçant Oracle Nederland, et Digital Realty Trust remplaçant InterXion (Paul Hastings, GRC Report ; communiqué des autorités non consulté). *So what :* AWS, Google Cloud et Microsoft y figurent, mais aucun laboratoire de modèles comme OpenAI, Anthropic ou Mistral. La surveillance de ces dépendances repose donc encore sur chaque banque.
- **États-Unis, OpenAI** (15 décembre) : Sam Altman et Greg Brockman ont défendu à Washington une agence fédérale capable d'inspecter les développeurs, de limiter des capacités et d'interrompre des travaux. Donald Trump reste opposé à un encadrement strict (AP, via ABC News).
- **États-Unis, Congrès** (16 décembre) : le représentant démocrate Greg Landsman a présenté un texte créant une commission de cinq membres, avec licence pour les modèles de pointe et amendes jusqu'à 10 M$ (communiqué de l'élu).
- **AI Act** : aucun développement daté de la semaine n'a été identifié.

## 5. Agents et outils de développement

- **Google Workspace** : à partir du 1er février, les outils d'IA tiers devront passer par les serveurs MCP de Google ou son interface en ligne de commande pour accéder à Gmail et Drive. Ils ne pourront pas conserver plus de 30 jours les mémoires ou représentations vectorielles tirées des comptes (Android Authority, via AI Weekly). *So what :* un précédent utile pour les clauses de conservation.
- **OpenAI Skydive** (14 décembre) : pilotage vocal du poste de travail dans l'application macOS de ChatGPT. Les sources divergent sur les abonnements concernés ; l'EEE est exclu (ByMachine, AI Weekly).

## 6. Recherche

- **OpenAI (BSD) et Kaiyi Zhang (courbes elliptiques)** : voir fait n° 3. OpenAI a aussi déposé sur GitHub une preuve revendiquée de la conjecture de Beal (AI Weekly, 16 décembre) ; vérification indépendante : n/c.
- **« JEPA résolu » : une affirmation virale sans preuve.** Rattrapage : le 13 décembre, Junhan Sun, doctorant de première année à l'université du Zhejiang, a écrit sur X avoir complètement résolu JEPA et promis d'ouvrir son code. La presse s'en est emparée à partir du 14. Au 18 décembre, ni données ni code n'étaient publiés, et Yann LeCun n'avait répondu que par un émoji (TWIRL). Ses préprints antérieurs, INTACT (arXiv 2607.26056) et SADL (arXiv 2611.21596), ont une portée plus limitée (suivi GitHub hhxpoint ; pages arXiv non consultées).
- **Planification longue avec JEPA** : Tal Oved et Lior Wolf (université de Tel-Aviv) proposent un planificateur sans entraînement supplémentaire. Selon les auteurs, le succès sur la tâche PushT passe de 29 % à 70 % à 50 pas, et de 15 % à 63 % à 75 pas. Préprint non évalué par les pairs (arXiv 2612.11606 ; date exacte de soumission : n/c).
- **AMI Labs** : aucune publication, levée, embauche ou alliance datée de la semaine n'a été trouvée.

## 7. Sécurité, risques et incidents

- **Assureurs américains** : dans un document déposé à la SEC le 15 décembre, Allstate attribue à des cyberattaques « pilotées par l'IA » l'activité suspecte détectée le 18 novembre, sans préciser le rôle de l'IA. Devis, souscription et paiements ont été perturbés pendant environ trois semaines. MetLife et Athene ont aussi signalé des incidents touchant des données, sans les attribuer à l'IA ; aucun lien entre les trois cas n'est établi (Insurance Business).
- **Vite, CVE-2026-140097** (CVSS 9.1) : une faille déjà corrigée sert à implanter un code qui cherche les identifiants de Claude Code, Codex, Antigravity et Gemini CLI (The Hacker News, via AI Weekly).
- **Azure Storage** : panne commencée le 13 décembre à 17 h 30 UTC, dans plus de 35 régions. Microsoft invoque une mise à jour défectueuse, pas une attaque (The Register, via AI Weekly). *So what :* la redondance multirégion chez un seul fournisseur ne protège pas d'une erreur de déploiement globale.

## 8. Marché et financement

- **Anthropic** a clôturé le 18 décembre à 155,07 $, en hausse de plus de 12 %, et dépasse pour la première fois 2 000 Md$ de capitalisation (Yahoo Finance). Le groupe négocierait un emprunt de 17 Md$ pour acheter des puces Nvidia (Semafor, via The Neuron ; non confirmé).
- **OpenAI** n'aurait bouclé que 11 Md$ d'un tour de 20 Md$, et sa valorisation cible serait ramenée d'au moins 1 400 à 1 250 Md$ (Fortune, via AI Weekly ; non confirmé).
- **Databricks** (16 décembre) : 4 Md$ levés à 236 Md$ de valorisation, tour mené par TPG ; revenus annualisés supérieurs à 8 Md$ (The Next Web).

## 9. Open source

- **Mistral 5 Nano et Flash** (17 décembre, préversion, développés avec Nvidia) : 95 et 422 Md de paramètres, dont 7 et 24 Md actifs. Flash obtient 40 sur l'indice d'Artificial Analysis et coûte 0,21 $ par million de jetons en entrée, 0,60 $ en sortie. Nano tient sur un seul GPU (VentureBeat, ByMachine). *So what :* attention à la licence. Les tests sont libres, mais une licence commerciale est exigée au-delà de 1 Md$ de revenus annuels : une grande banque est concernée.

## À surveiller la semaine prochaine

*Semaine du 21 au 27 décembre 2026.*

- **21 décembre** : entrée d'Anthropic dans le Nasdaq-100, avec les flux de rééquilibrage des fonds indiciels.
- **21 décembre** : vote attendu à la Chambre sur les contrôles d'exportation de puces ; probable, non garanti, majorité des deux tiers requise.
- **23 décembre** : PIB américain du troisième trimestre (estimation finale) et inflation PCE de novembre, à 8 h 30 (New York).
- **24 et 25 décembre** : clôture anticipée des marchés américains à 13 h (New York), puis fermeture.
- **Horizon** :
  - 31 décembre : première échéance de la task force de la Maison Blanche ;
  - 1er janvier 2027 : loi du Colorado sur l'IA (SB 26-189) et règles californiennes sur la décision automatisée ;
  - 8 janvier : fin de la consultation de l'AI Act sur les pratiques interdites ;
  - janvier : témoignages demandés aux administrateurs de Nvidia ; pré-entraînement du prochain modèle de pointe d'Anthropic, au plus tôt ;
  - 1er février : accès obligatoire par MCP ou ligne de commande à Google Workspace ;
  - 23 février et 15 mars : fin de la confiance de Windows, puis de Chrome et Edge, envers les autorités de certification à clés P-256.

L'Hebdo des Machines

## Sources

- [Attorney General Raúl Torrez Leads Bipartisan Lawsuit Against Major AI Companies — New Mexico Department of Justice](https://nmdoj.gov/press-release/attorney-general-raul-torrez-leads-bipartisan-lawsuit-against-major-ai-companies-seeking-independent-safety-oversight-and-safer-development-practices/)
- [Four states sue OpenAI and 8 other AI firms — PPC Land](https://ppc.land/four-states-sue-openai-and-8-other-ai-firms-to-force-outside-safety-checks/)
- [US Senate passes AI chip export curbs, and the House may vote Monday — The Next Web](https://thenextweb.com/news/senate-passes-chip-export-controls-overwatch-match-chip-security-act)
- [US 'willing' to export more chips to China, Trump tells Xi after G20 — South China Morning Post](https://www.scmp.com/news/us/diplomacy/article/3378215/xi-and-trump-take-centre-stage-final-day-g20-miami-summit)
- [Nvidia's board told to testify publicly about chip smuggling next year — TechCrunch](https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/)
- [OpenAI claims the Birch and Swinnerton-Dyer rank conjecture; its Lean proof passes an outside replay — SteamDB](https://steamdb.com/en/ai/openai-birch-swinnerton-dyer-rank-conjecture)
- [OpenAI publishes an AI-produced proof of the BSD rank equality with a Lean artifact — Ground Truth](https://groundtruth.day/news/openai-ai-bsd-rank-proof-2026-12-20.html)
- [OpenAI Birch and Swinnerton-Dyer Claim: Claimed vs Verified — explainx.ai](https://explainx.ai/blog/openai-birch-swinnerton-dyer-rank-conjecture-preprints-claimed-vs-verified-december-2026)
- [GPT-6.3 Astra helped find a theoretical attack on elliptic curve encryption — The Next Web](https://thenextweb.com/news/gpt-6-3-astra-elliptic-curve-attack-kaiyi-zhang)
- [Expanding our safeguards on AI research — Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)
- [Anthropic's next Opus will refuse pretraining research, and critics object — The Next Web](https://thenextweb.com/news/anthropic-claude-pretraining-research-block-next-opus)
- [JPMorgan gives advisers AI agents while HSBC keeps outside bots out of accounts — CTOL Digital Solutions](https://www.ctol.digital/news/jpmorgan-ai-agents-hsbc-account-access-banking-safeguards/)
- [JPMorgan deploys AI agents for 11,000 advisors — The Swipe Up](https://www.theswipeup.com/2026/12/jpmorgan-deploys-ai-agents-for-11000.html)
- [AI agents are coming: safety must come first — HSBC](https://www.hsbc.com/news-and-views/views/hsbc-views/ai-agents-are-coming-safety-must-come-first)
- [What changed in AI, December 14–20, 2026 — ByMachine](https://bymachine.news/week/2026-12-14)
- [AI news for Monday, December 14, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-14)
- [AI news for Tuesday, December 15, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-15)
- [AI news for Wednesday, December 16, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-16)
- [AI news for Thursday, December 17, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-17)
- [Everything That Happened in AI Today, December 18 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/)
- [Oracle Announces Strong Q2 Results — Oracle](https://www.oracle.com/news/announcement/q2fy27-earnings-release-2026-12-14/)
- [Micron Technology, Form 8-K, premier trimestre fiscal 2027 — SEC](https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000042/a2027q1ex991-pressrelease.htm)
- [Daily Financial Regulation Update, December 17, 2026 — Paul Hastings](https://www.paulhastings.com/thought-leadership/daily-financial-regulation-update-thursday-december-17-2026)
- [EU Regulators Designate 19 Critical ICT Third-Party Providers Under DORA — GRC Report](https://www.grcreport.com/post/eu-regulators-designate-19-critical-ict-third-party-providers-under-dora)
- [OpenAI's leaders are pushing for a new federal agency to regulate AI tech — AP via ABC News](https://abcnews.com/Technology/wireStory/openais-leaders-pushing-new-federal-agency-regulate-ai-138941939)
- [Landsman Bill Would Create Independent Federal AI Agency — Rep. Greg Landsman](https://landsman.house.gov/media/press-releases/landsman-bill-would-create-independent-federal-ai-agency)
- [Tracking the "solved JEPA" claim — GitHub, hhxpoint](https://github.com/hhxpoint/solved-jepa)
- [TWIRL #28: Is JEPA solved? — Robotic Learning](https://roboticlearning.substack.com/p/twirl-28-is-jepa-solved)
- [Short Hops, Long Plans: Training-Free Long-Horizon Planning with JEPA World Models — arXiv 2612.11606](https://arxiv.org/pdf/2612.11606)
- [News — AMI Labs Intelligence Hub](https://ami.frenchtechjournal.com/news)
- [Allstate blames AI for its outage as MetLife and Athene report breaches — Insurance Business](https://www.insurancebusinessmag.com/us/news/breaking-news/allstate-blames-ai-for-its-outage-as-metlife-and-athene-report-breaches-601369.aspx)
- [Anthropic jumps 12%, closes above $2 trillion for first time — Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/anthropic-jumps-12-closes-above-230814410.html)
- [Databricks raises $4bn at a $236bn valuation — The Next Web](https://thenextweb.com/news/databricks-valuation-236bn-4bn-tpg-revenue-8bn)
- [Mistral 5 surprises with Nano and Flash models — VentureBeat](https://venturebeat.com/ai/mistral-5-surprises-with-nano-and-flash-models-that-outperform-its-prior-flagship-at-1-11-to-2-5-the-size-and-nano-runs-on-a-single-gpu)
- [The Week Ahead: Final US Q3 GDP and November PCE — TradingKey](https://www.tradingkey.com/analysis/stocks/us-stocks/262355375-week-ahead-nov-pce-nasdaq-100-reconstitution-christmas-early-closes-tradingkey)
- [AI Weekly For Leaders, December 20, 2026 — Cezary](https://aiweeklyforleaders.substack.com/p/ai-weekly-for-leaders-dec-20-2026)
