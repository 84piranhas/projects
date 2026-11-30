**Objet : L'Hebdo des Machines — Semaine du 23 au 29 novembre 2026 — Huang revient, les agents attaquent**

Le retour de Jensen Huang à la tête de Nvidia, le jour même où Washington inscrivait Megaspeed sur l'Entity List, a ouvert la semaine. Le reste a tourné autour des agents : la FCA dit ce qu'elle attend des établissements qui les déploient, CrowdStrike paie 43,9 Md$ pour sécuriser leur « dernier kilomètre », et plusieurs rapports montrent qu'ils servent déjà à attaquer. Côté recherche, OpenAI affirme avoir fixé l'exposant de la multiplication matricielle à 9/4.

**Suites de l'édition précédente.** Anthropic : le titre a de nouveau fortement reculé le 24 novembre, selon Semafor (rubrique 8). Nvidia : Jensen Huang a été réintégré le 23 (fait n° 1) ; ses entretiens au Congrès restent prévus les 1er et 2 décembre (agenda). Agents et comptes bancaires : le sujet passe chez le régulateur britannique (fait n° 3).

## Les 5 faits de la semaine

1. **Nvidia réintègre Jensen Huang ; Megaspeed inscrite sur l'Entity List (statut : décisions annoncées le 23 novembre).** Le conseil a voté à l'unanimité la réintégration de Jensen Huang comme président, directeur général et administrateur, onze jours après sa démission du 12 novembre. Selon le communiqué, le conseil a reçu l'avis de « hauts niveaux » du gouvernement américain et conclu à l'absence de risque pour la sécurité nationale. Un comité d'administrateurs indépendants poursuit son enquête sur des informations selon lesquelles Huang aurait été la cible d'une opération de renseignement étrangère ; un comité Sécurité nationale et contrôle des exportations est créé et un directeur de la conformité recherché. Colette Kress redevient seulement directrice financière. Selon Reuters, qui cite des sources, Donald Trump et JD Vance seraient intervenus personnellement ; ce point n'est pas confirmé. Le même jour, le département du Commerce a rendu publique l'inscription de Megaspeed (Singapour) et de six affiliées (Malaisie, Singapour, Thaïlande) sur l'Entity List, avec présomption de refus des licences (The Next Web). Selon Tom's Hardware, la règle extraterritoriale propre à l'Entity List ne leur a pas été appliquée ; le Commerce conteste qu'il en résulte une faille (Fox News). Moody's a ramené la perspective de Nvidia de positive à stable (Semafor, cité par The Neuron).
   *Ce que ça change pour une grande banque d'investissement :* le risque de gouvernance de Nvidia change de forme sans disparaître : enquête interne, entretiens au Congrès, intervention présumée de l'exécutif. Pour la conformité aux sanctions, les contreparties qui louent de la capacité GPU en Asie du Sud-Est appellent une diligence renforcée.

2. **CrowdStrike rachète Zscaler pour 43,9 Md$ en actions (statut : accord annoncé le 23 novembre, soumis à approbations).** Chaque action Zscaler sera échangée contre 1,135 action CrowdStrike, soit environ 260,41 $, une prime d'environ 34 % sur le cours de clôture du 20 novembre. La clôture est attendue au second semestre de l'exercice 2028 de CrowdStrike, sous réserve du vote des actionnaires de Zscaler et des autorisations réglementaires ; Jay Chaudhry et ses affiliés (environ 34 % du capital) ont signé des engagements de vote. L'opération est présentée comme du « Zero Trust » appliqué à la sécurité de l'IA, pour sécuriser le dernier kilomètre de l'IA agentique. Synergies annoncées : 500 M$ de coûts sous 18 à 24 mois, environ 1 Md$ de revenus sous 30 mois.
   *Ce que ça change pour une grande banque d'investissement :* beaucoup de banques utilisent les deux plateformes. Concentration fournisseur et risque d'intégration sont à inscrire dans la cartographie des tiers critiques (DORA), et les contrats à revoir avant la clôture.

3. **La FCA publie son approche de l'IA agentique (statut : page publiée le 24 novembre ; ni nouvelle règle ni échéance).** Selon Norton Rose Fulbright et Freshfields, la FCA rappelle qu'un établissement qui développe ou déploie des agents, y compris fournis par un tiers, garde l'entière responsabilité de ses obligations. Ses dirigeants aussi : ils doivent prendre des mesures raisonnables pour comprendre, superviser et, si besoin, contester les modèles utilisés dans leur périmètre. Ils doivent pouvoir montrer qu'ils maîtrisent l'autonomie de leurs systèmes, en temps réel et en situation de stress. Les éditeurs et réseaux sociaux qui lancent des agents au Royaume-Uni doivent vérifier s'ils exercent des activités réglementées (paiement, conseil, crédit, promotions financières). Freshfields relève des questions posées sans être tranchées : consentements, responsabilité pour les instructions reçues d'agents de clients, paiements initiés par un agent. Un « Agentic Policy Sprint » est prévu, sans date. La page suit une lettre du DRCF (CMA, FCA, ICO, Ofcom) aux ministres, datée du 17 novembre.
   *Ce que ça change pour une grande banque d'investissement :* acheter un agent ne transfère pas la responsabilité. Pour une entité régulée au Royaume-Uni, chaque agent en production doit avoir un dirigeant responsable, des tests de résistance et un mécanisme d'arrêt ; le traitement des agents de clients devient un sujet de politique interne.

4. **Mathématiques : OpenAI affirme que l'exposant de la multiplication matricielle vaut 9/4 (statut : préprint du 24 novembre, non évalué par les pairs).** Le texte, publié sous la seule signature « OpenAI » sur le dépôt GitHub du laboratoire et attribué à un modèle interne, revendique une borne inférieure égale à la borne supérieure de 9/4 diffusée en octobre. L'exposant serait ainsi fixé à 9/4 sur tout corps, pour les circuits arithmétiques formels. La formalisation en Lean fournie couvre les circuits sans division ; la partie qui traite les divisions repose sur la preuve écrite (i10x, SteamDB). Aucune vérification indépendante de la borne inférieure n'était publiée au soir du 25 novembre. Sébastien Bubeck (OpenAI) parle d'un résultat qu'il « n'aurait jamais cru voir » ; Scott Aaronson dit ne pas l'avoir cru beaucoup plus accessible que P ≠ NP (SteamDB). Rattrapage : le 20 novembre, Levent Alpöge, chercheur chez Anthropic, avait publié une archive de 175 187 fichiers Lean 4 revendiquant une preuve vérifiée par machine de l'hypothèse de Riemann, développée avec Claude (CASRAI). La preuve compile ; reste à établir que l'énoncé formel correspond bien à l'hypothèse, et le débat s'est poursuivi toute la semaine (The Neuron, 23 et 27 novembre).
   *Ce que ça change pour une grande banque d'investissement :* aucun effet pratique sur le calcul GPU. Si elles tiennent, ces revendications signalent une capacité des modèles de pointe à produire des résultats vérifiables, utile pour la vérification formelle de code critique. Ce sont des revendications d'éditeurs, sans validation par les pairs.

5. **Les agents d'IA deviennent des outils d'attaque documentés (statut : rapports publiés du 23 au 26 novembre).** Le 25 novembre, Microsoft Threat Intelligence a détaillé l'usage d'ARTEX, un cadre de tests d'intrusion multi-agents publié sur GitHub en juillet. Selon The Decoder, des groupes liés à la Chine et à la Corée du Nord (dont Salt Typhoon et Onyx Sleet) et des criminels l'utilisent pour des attaques largement autonomes ; Microsoft recommande des leurres (pots de miel, faux jetons, faux succès). Le 26 novembre, l'office fédéral suisse de la cybersécurité a fait état de cinq attaques récentes impliquant des agents contre des entreprises et des infrastructures critiques (Reuters, cité par The Neuron). Amazon a signalé qu'un agent open source avait exploité, de façon largement autonome, une faille inconnue (Gizmodo, cité par The Neuron ; détails non vérifiés). Enfin, une étude portant sur près de 2 millions de prompts a révélé des fuites de secrets chez des fournisseurs d'inférence ; OpenRouter a retiré trois fournisseurs (Ars Technica, The Hacker News, cités par The Neuron).
   *Ce que ça change pour une grande banque d'investissement :* les attaques pilotées par agents ne sont plus prospectives ; leurres et limitation de débit deviennent des contrôles à tester. Les routeurs d'inférence tiers sont à traiter comme des sous-traitants de données.

## 1. Modèles et laboratoires

- **Z.ai, GLM-5.4** (23 novembre) : premier modèle phare de l'éditeur fondé sur un « Loop Transformer ». Il est disponible dans ses offres de code et de chat ; l'API est annoncée, les poids sont prévus après des travaux de sécurité (join.dev ; TechNode via The Neuron).
- **OpenAI** : GPT-6.2 Sol en cours de déploiement dans ChatGPT pour les offres payantes (MacRumors, 23 novembre). Après correction d'une erreur de décompte, les limites d'usage sont atteintes 40 % plus vite sur Astra et 25 % sur Sol (The Decoder) ; les quotas de Chat et de Work seront fusionnés en décembre (TechCrunch, 25 novembre).
- **Laboratoires chinois** : selon Reuters (26 novembre), Z.ai a pris du retard sur son prochain modèle phare. Moonshot AI s'attendrait à espacer ses grandes sorties si elle perd l'accès au calcul à l'étranger.

## 2. Infrastructure et compute

- **Amazon–Decart** (23 novembre) : accord pour acquérir la technologie d'optimisation de Decart et intégrer ses fondateurs, afin d'améliorer les performances d'inférence sur les puces maison. L'opération reste soumise aux autorisations réglementaires. Le montant n'est pas confirmé par Amazon ; TechCrunch avance 7,5 Md$.
- **Asie du Sud-Est** : selon Semafor (25 novembre), des prêteurs ont suspendu des financements de data centers après les nouvelles règles d'exportation américaines.
- **Serveurs IA** : Dell et HPE, entre autres, chercheraient à relever leurs prix jusqu'à 45 % sur des contrats déjà signés (FT, cité par The Neuron).

## 3. Adoption en entreprise (focus banque et finance)

- **Anthropic, Enterprise Frontier Safeguards** (23 novembre, bêta publique) : surveillance automatisée des requêtes avec stockage contrôlé par le client, tout en conservant la non-rétention des données chez Anthropic et ses clouds (join.dev).
- **Supertake** (23 novembre) : levée d'amorçage de 20 M$ pour des agents qui traduisent les anticipations de marché d'un investisseur en portefeuille ; produit en bêta (TechCrunch, cité par The Neuron).
- **Cashfree** a lancé un portefeuille prépayé pour agents d'IA, alimenté par UPI, carte ou banque en ligne ; plus de 100 développeurs l'ont intégré (Behind Fintech, 25 novembre).

## 4. Régulation et politique publique

- **FCA** : voir fait n° 3. **Entity List** : voir fait n° 1.
- **AI Act** : l'accord sur l'omnibus numérique (6 mai) maintient au 2 décembre 2026 la fin de la période de grâce pour le marquage des contenus (article 50(2)) des systèmes mis sur le marché avant le 2 août, et la fin de la transition pour l'interdiction des applications de « nudification » (Gibson Dunn). Nous n'avons pas pu vérifier dans cette exécution la publication du texte au Journal officiel, dont dépend la portée juridique de ces dates.
- **États-Unis, États** : l'Oregon et la Virginie poursuivent SpaceX et des sociétés liées au sujet d'images sexualisées non consenties générées par Grok ; procédures engagées, au stade des plaintes (CNBC, 23 novembre). L'État de New York a promulgué une interdiction de cinq ans des jouets à agent conversationnel (24 novembre).
- **Chine** : rien de significatif vérifié cette semaine, hors les contrôles à l'exportation (fait n° 1).

## 5. Agents et outils de développement

- **Anthropic** : Claude Ship (23 novembre, bêta pour les offres Team et Enterprise) associe revue de code, agents correctifs et approbation selon des règles d'équipe. Skills over MCP passe en bêta publique, Tasks et Elicitation sont disponibles pour tous dans Claude et Claude Code (24 novembre).
- **Google** : serveurs MCP et CLI de Workspace disponibles pour tous, avec contrôles d'administration étendus, déploiement sur deux semaines (24 novembre). Agent Retrieval en préversion publique : réponses citées avec numéro de page.
- **ShellBench** (OpenClaw, 24 novembre) : sur 100 tâches courantes, les meilleurs modèles n'en réussissent qu'environ six sur dix en notation stricte.

## 6. Recherche

- **Multiplication matricielle, hypothèse de Riemann** : voir fait n° 4.
- **OpenAI, conception de protéines** (24 novembre) : des modèles GPT-6 auraient conçu des protéines dont la liaison a été observée en laboratoire sur cinq cibles. C'est un résultat de recherche précoce, pas une thérapie validée.
- **Anthropic, migration de l'API Messages de Python vers Rust** menée par des agents Claude, avec revue humaine : environ 70 % de processeur en moins par requête et un délai médian avant le premier jeton réduit de 20 % (chiffres auto-déclarés).
- **JEPA et modèles de monde** : The Decoder (27 novembre) présente trois études de Meta et d'AMI Labs sur la planification robotique, l'efficacité d'entraînement et la correction d'erreurs des modèles de monde JEPA. L'article est payant : titres, auteurs et dates non vérifiés.
- **AMI Labs** : pas de levée, de recrutement ni de partenariat repérés dans la semaine. Aucun préprint arXiv de Google DeepMind, OpenAI, Anthropic, Meta ou Mistral soumis dans la semaine n'a été identifié dans nos recherches.

## 7. Sécurité, risques et incidents

- **Agents offensifs** : voir fait n° 5.
- **Axios** (24 novembre) : selon plus de deux douzaines de sources, des salariés d'OpenAI et d'Anthropic s'inquiètent de la possibilité de publier sans risque des modèles de plus en plus capables.
- **OpenAI et Cisco, Shirudo** (23 novembre) : outil open source de protections temporaires pour systèmes Linux en production, en attendant les correctifs.

## 8. Marché et financement

- **CrowdStrike–Zscaler** : voir fait n° 2. **Amazon–Decart** : rubrique 2.
- **Anthropic** : forte baisse du titre le 24 novembre, selon Semafor, sur fond de nouveaux doutes sur le marché de l'IA ; ampleur n/c dans les sources consultées.
- **Sierra** (23 novembre) : levée annoncée de 1,75 Md$ pour une valorisation de 30 Md$, menée par Greenoaks et Lightspeed (join.dev).

## 9. Open source

- **Ant Group, Ling-3.2-air** (25 novembre) : modèle multimodal sous licence MIT. **Strands Agents, Decider v2** (23 novembre) : cinq modèles dérivés de Gemma 4, sous Apache 2.0, pour le routage et le choix d'outils. **Thinking Machines, Inkling 2 Mini** : modèle de code à poids ouverts, à architecture « bouclée » (The Next Web).
- **GLM-5.4** : poids non publiés à ce stade (rubrique 1).

## À surveiller la semaine prochaine

*Semaine du 30 novembre au 6 décembre 2026.*

- **30 novembre-4 décembre** : AWS re:Invent à Las Vegas. Keynote de Matt Garman le 1er décembre ; keynote Data & AI (Swami Sivasubramanian) le 2.
- **1er décembre** : entretien à huis clos de Jensen Huang devant les commissions Affaires étrangères, Chine et Renseignement de la Chambre ; **2 décembre** : celui du directeur juridique de Nvidia, Tim Teter (Euronews).
- **2 décembre** : fin de la période de grâce de l'article 50(2) de l'AI Act, sous réserve de la publication de l'omnibus (rubrique 4).
- **Résultats** : Marvell, Salesforce et Snowflake publient dans la semaine selon Newsquawk ; jours non confirmés par les émetteurs.
- **AI Dev NYC** (annoncé pour le 30 novembre et le 1er décembre) : Yann LeCun doit y présenter des travaux d'AMI Labs ; date non revérifiée sur le site de l'événement.
- **Horizon** :
  - 15 décembre : vote possible de l'UE sur l'aide à la conduite de Tesla (projet d'ordre du jour, Reuters).
  - 26 février 2027 : clôture de la consultation britannique sur la cyber-résilience.
  - FCA : « Agentic Policy Sprint », date n/c.

L'Hebdo des Machines

## Sources

- [NVIDIA Board Reinstates Jensen Huang as President, CEO and Board Director — Nvidia, 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm)
- [NVIDIA announces CEO transition — Nvidia, 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm)
- [US blacklists Megaspeed, the chip firm at the centre of the Nvidia scandal — The Next Web](https://thenextweb.com/news/us-blacklists-megaspeed-nvidia-scandal)
- [US blacklists Megaspeed, but leaves potential loophole — Tom's Hardware](https://www.tomshardware.com/tech-industry/us-blacklists-megaspeed-but-leaves-potential-loophole-for-lower-performance-chips-company-at-center-of-jensen-huang-affair-scandal-added-to-entity-list)
- [Trump admin 'split' over China handling as Jensen Huang reinstated — Fox News](https://www.foxnews.com/politics/trump-officials-odds-tech-titan-comeback-national-security-concerns-linger)
- [Jensen Huang to face House interviews on December 1 — Euronews](https://www.euronews.com/2026/11/17/jensen-huang-to-face-house-interviews-on-nvidias-sales-to-china-on-december-1)
- [CrowdStrike to acquire Zscaler, exhibit 99.1 — SEC](https://www.sec.gov/Archives/edgar/data/0001713683/000119312526471211/d115803dex991.htm)
- [New FCA webpage – Our approach to Agentic AI — Regulation Tomorrow (Norton Rose Fulbright)](https://www.regulationtomorrow.com/2026/11/new-fca-webpage-our-approach-to-agentic-ai/)
- [Agentic AI: the UK FCA sets out expectations for firms and providers — Freshfields](https://www.freshfields.com/en/our-thinking/blogs/risk-and-compliance/agentic-ai-the-uk-fca-sets-out-expectations-for-firms-and-providers-102ob2g)
- [FCA on Agentic AI: Senior Managers Own Third-Party Agents — Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-fca-agentic-ai-accountability-20261126-csa/)
- [DRCF regulators set out expectations for personal AI agents — LexisNexis](https://www.lexisnexis.co.uk/legal/news/drcf-regulators-set-out-expectations-for-firms-launching-personal-ai-agents)
- [The matrix multiplication exponent is nine fourths — OpenAI (GitHub)](https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md)
- [OpenAI claims exact 2.25 exponent — Interesting Engineering](https://interestingengineering.com/culture/openai-exact-2-25-matrix-multiplication-exponent)
- [OpenAI Says the Matrix Multiplication Exponent Is 9/4: What Is Proven — i10X](https://i10x.ai/news/openai-matrix-multiplication-exponent-9-4-lower-bound-preprint)
- [OpenAI claims matrix multiplication exponent is 9/4 — SteamDB](https://steamdb.com/en/ai/openai-matrix-multiplication-nine-fourths)
- [Breakthrough Tracker: matrix multiplication exponent 9/4 — Kingy AI](https://kingy.ai/mathematics-science-breakthrough-tracker/records/cs-matrix-multiplication-exponent-nine-quarters-2026/)
- [175,000-File Lean Riemann Hypothesis Proof Claim — CASRAI](https://casrai.org/news/anthropic-levent-alpoge-claude-lean-riemann-hypothesis-claim-2026)
- [Microsoft details how state-backed hackers use the ARTEX AI framework — The Decoder](https://the-decoder.com/microsoft-details-how-state-backed-hackers-use-the-artex-ai-framework-to-automate-cyberattacks/)
- [Everything That Happened in AI Today, November 23 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-monday-november-23-2026/)
- [Everything That Happened in AI Today, November 24 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-november-24-2026/)
- [Everything That Happened in AI Today, November 25 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-november-25-2026/)
- [Everything That Happened in AI Today, November 26 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-november-26-2026/)
- [Everything That Happened in AI Today, November 27 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-november-27-2026/)
- [AI news, November 24 — join.dev](https://join.dev/news/ai/2026-11-24/)
- [AI news, November 25 — join.dev](https://join.dev/news/ai/2026-11-25/)
- [AI news, November 26 — join.dev](https://join.dev/news/ai/2026-11-26/)
- [AI news, November 27 — join.dev](https://join.dev/news/ai/2026-11-27/)
- [Behind Fintech Daily, 25 November — Behind Fintech](https://behindfintech.substack.com/p/behind-fintech-daily-25-november)
- [EU AI Act Omnibus Agreement — Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [European Parliament and Council agree Digital Omnibus on AI — SCL](https://www.scl.org/european-parliament-and-council-of-the-eu-agree-digital-omnibus-on-ai/)
- [Three studies from Meta and AMI Labs back LeCun's bet on JEPA world models — The Decoder](https://the-decoder.com/three-studies-from-meta-and-ami-labs-back-yann-lecuns-bet-on-jepa-world-models-over-large-language-models/)
- [Yann LeCun to unveil AMI Labs research at AI Dev NYC — Blockchain.news](https://blockchain.news/ainews/yann-lecun-to-unveil-ami-labs-research-at-ai-dev-nyc)
- [AWS re:Invent 2026: keynote schedule — eCorpIT](https://ecorpit.com/aws-reinvent-2026-keynotes-what-to-watch/)
- [AWS re:Invent 2026 — Amazon Web Services](https://aws.amazon.com/events/reinvent/)
- [Newsquawk Weekly US Earnings Estimates, 30 November–4 December 2026 — Newsquawk](https://www.newsquawk.com/headlines/newsquawk-weekly-us-earnings-estimates-30th-november-4th-december-2026-mrvl-crm-snow-the-highlights)
