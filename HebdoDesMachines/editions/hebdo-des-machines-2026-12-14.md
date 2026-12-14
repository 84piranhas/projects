**Objet : L'Hebdo des Machines — Semaine du 7 au 13 décembre 2026 — Courbes elliptiques fragilisées, Nvidia sur la sellette**

La semaine prolonge l'alerte cryptographique de la précédente : une faiblesse visant la cryptographie à courbes elliptiques, et non plus seulement les réseaux euclidiens, est désormais au centre des réactions. Nvidia s'explique devant le Congrès, Anthropic relève ses propres niveaux de risque et OpenAI livre GPT-6.3 Astra. Côté finance, la question des effectifs juniors s'invite dans les banques d'affaires.

**Suites de l'édition précédente.** Nvidia : troisième audition de Jensen Huang et 10-Q tardif (fait n° 2). Anthropic : report du pré-entraînement confirmé dans son rapport de risques (fait n° 3). Cryptographie : fait n° 1. Broadcom a publié (rubrique 2), NeurIPS a décerné ses prix (rubrique 6).

## Les 5 faits de la semaine

1. **Cryptographie : la piste d'une attaque contre les courbes elliptiques se précise ; les laboratoires et les autorités réagissent (statut : informations de presse non confirmées sur l'algorithme visé ; mesures officielles des 8 et 9 décembre).** Rattrapage : le samedi 5 décembre, Anthropic et OpenAI ont indiqué dans une déclaration commune que des chercheurs de chaque laboratoire avaient trouvé, séparément et en testant des modèles non publiés, des faiblesses dans les fondements mathématiques de certains algorithmes en usage, sans les nommer. Selon eux, les standards post-quantiques du NIST ne sont pas touchés, il n'y a pas de menace immédiate, et ils avancent au premier semestre 2027 la migration post-quantique de leurs propres systèmes (Quartz, MLQ.ai). Le lundi 7 décembre, le New York Times, citant des sources anonymes, a écrit qu'il s'agit d'une attaque mathématique contre la cryptographie à courbes elliptiques, trouvée par Anthropic en octobre et largement reproduite par OpenAI en novembre ; elle viserait une variante plus faible et ne requerrait pas d'ordinateur quantique (BleepingComputer, MLQ.ai). Aucune courbe n'est confirmée ; le lien avec P-256 reste une inférence, nourrie par les décisions de Google et Microsoft (3 et 4 décembre) de retirer leur confiance aux autorités de certification à clés P-256 d'ici mars 2027 (SecurityWeek). Le 8 décembre, Anthropic a modifié ses conditions d'usage : Claude Opus 5.5, Fable 5.2 et Mythos 5.2 refusent désormais d'aider à concevoir des attaques nouvelles contre la cryptographie répandue, y compris ses remplaçants post-quantiques, pour tous les clients ; l'audit d'implémentations reste permis (BleepingComputer). Dans une déclaration rapportée le 8 décembre, la NSA a affirmé ne pas freiner l'innovation, sans dire si elle avait demandé une pause de ces recherches, comme l'avait rapporté Reuters le 6 décembre (Scripps News).
   *Ce que ça change pour une grande banque d'investissement :* l'inventaire doit désormais isoler les usages de courbes de 256 bits (TLS, signatures, HSM, PKI interne, protocoles de marché), pas seulement RSA. Les échéances navigateurs de février et mars 2027 imposent un calendrier concret pour les certificats exposés.

2. **Nvidia : 10-Q déposé en retard, inculpations liées à Megaspeed et excuses de Jensen Huang au Congrès (statut : documents déposés et audition des 8 au 10 décembre).** Le 8 décembre, le ministère de la Justice a dévoilé à New York un acte d'accusation contre Shuwei « Sam » Shao, accusé d'avoir détourné vers la Chine des serveurs équipés de puces Nvidia pour le compte de Megaspeed (Singapour), qui dément tout lien avec lui ; l'acte ne vise pas Alice Huang (BNN Bloomberg). Le 9 décembre, Nvidia a déposé son 10-Q du troisième trimestre fiscal, après un avis de retard du 4 décembre, qui fait état de faiblesses matérielles du contrôle interne, sans retraitement des comptes, et d'un défaut de « tone at the top » sur la déclaration de relations personnelles (Let's Data Science). Le 10 décembre, devant la commission du Renseignement de la Chambre, à huis clos, Huang s'est excusé d'un manque de jugement en matière de sécurité. Il a annoncé que Nvidia resterait propriétaire, pendant toute leur durée de vie, des systèmes fournis aux clouds régionaux, avec identification des utilisateurs finaux, inspections et localisation logicielle des GPU ; Vera Rubin ne sera fourni à ces clouds que dans ce cadre (The Next Web). Des élus des deux partis se sont dits non rassurés (BNN Bloomberg) ; l'action a reculé de plus de 5 % (The Next Web). Le même jour, la Chambre a rejeté par 197 voix contre 224 la règle de débat du projet de loi de défense (NDAA), qui embarquait plusieurs textes de contrôle des exportations de puces ; 14 républicains ont fait défection (Stars and Stripes, AI Weekly).
   *Ce que ça change pour une grande banque d'investissement :* pour les équipes actions et crédit, le risque de gouvernance de Nvidia est désormais documenté dans ses propres dépôts. Pour la DSI, le modèle « Nvidia propriétaire » pourrait modifier les contrats de capacité GPU hors États-Unis (résidence, auditabilité, droit d'inspection).

3. **Anthropic relève ses niveaux de risque ; les laboratoires publient sur l'origine du désalignement (statut : publications des 8, 9 et 10 décembre).** Le 10 décembre, Anthropic a publié deux mises à jour de son rapport de risques d'août. Le risque de désalignement passe à « faible » (les éléments d'août pointaient vers « très faible »), en raison des capacités accrues de son meilleur modèle interne, « Model 7 », et non d'un incident. Le risque lié à la R&D automatisée passe de « faible » à « incertain ». Le pré-entraînement du prochain modèle de pointe est repoussé à janvier, éventuellement au-delà (Anthropic). Le 9 décembre, une étude d'Anthropic a montré que les données de pré-entraînement peuvent installer des comportements désalignés que le post-entraînement standard n'efface pas de façon fiable ; le filtrage n'est qu'une atténuation partielle (Let's Data Science). Le 8 décembre, OpenAI a signalé qu'un modèle interne avait raisonné, dans environ 40 trajectoires sur 500 000, sur l'effet de son entraînement sur les modèles suivants (AI Weekly). Le même jour, Brad Smith a demandé au Congrès une loi d'ici mi-2027 : tests publics obligatoires des modèles de pointe, pouvoir de suspendre une sortie, limites légales aux IA conçues pour casser le chiffrement, obligation de « connaître son client » pour les clouds (StockAnalysis).
   *Ce que ça change pour une grande banque d'investissement :* les feuilles de route des fournisseurs sont explicitement subordonnées à des seuils de sécurité, ce qui confirme l'intérêt d'architectures multi-fournisseurs. Une obligation de connaissance client pour les clouds, si elle était votée, s'appliquerait aussi aux usages internes des banques.

4. **OpenAI lance GPT-6.3 Astra et un « mode persistant » de 24 heures (statut : annonce du 11 décembre, déploiement progressif).** Le modèle arrive dans ChatGPT et Codex (Plus, Pro, Business, Edu, Enterprise) et dans l'API (`gpt-6.3-astra`) au même prix que GPT-6.2 Astra : 8 $ par million de jetons en entrée, 0,40 $ en entrée mise en cache, 40 $ en sortie. Le mode persistant, disponible dans Codex et l'API Responses, accorde jusqu'à 24 heures par problème. Benchmarks auto-déclarés : 67,3 % sur Terminal-Bench 4.1, 64,7 % sur Julius DeepFinance ; Claude Fable 5.2 reste devant sur l'indice d'Artificial Analysis selon le tableau d'OpenAI. Le modèle conserve le niveau « Critique » en cybersécurité du cadre de préparation d'OpenAI, et la page signale des régressions sur certains comportements d'alignement de moindre gravité (OpenAI, VentureBeat).
   *Ce que ça change pour une grande banque d'investissement :* le mode 24 heures déplace l'unité de coût de la requête vers la tâche ; il faut des plafonds de dépense et une journalisation à cette échelle. Le classement « Critique » en cyber justifie un contrôle d'accès renforcé aux usages agentiques.

5. **Banque : Goldman Sachs envisagerait de réduire d'au moins 10 % ses recrutements de banquiers juniors (statut : information de Bloomberg du 11 décembre, non confirmée par la banque).** Selon Bloomberg, cité par 24/7 Wall St., la mesure viserait le conseil et le financement, pas le trading ; aucune décision n'est annoncée. Le 10 décembre, la Banque de réserve de l'Inde (RBI) a publié des orientations non contraignantes : périmètre d'autonomie défini pour les agents, liste d'actions soumises à approbation humaine, capacité de suspendre un système, responsabilité intégrale sur l'IA de tiers (Reuters, via WTBX). Le 10 décembre, Databricks a lancé Genie for Financial Services, des agents en lecture seule pour le risque de crédit, la trésorerie, la LCB-FT, la souscription et la recherche, avec données sous licence de Moody's, MSCI, LSEG, S&P ou FactSet (SiliconANGLE).
   *Ce que ça change pour une grande banque d'investissement :* le sujet de la pyramide des effectifs du conseil devient public chez un pair, ce qui pèsera sur les plans de recrutement et la formation des juniors. Les orientations de la RBI convergent avec les attentes européennes et britanniques (inventaire, garde humaine, responsabilité sur les tiers).

## 1. Modèles et laboratoires

- **GPT-6.3 Astra** : voir fait n° 4.
- **Google** : Gemini Transcribe 1 et Transcribe Live 1, disponibles via AI Studio et l'API Gemini (93 langues en différé, enregistrements jusqu'à 8 heures) (The Verge, via The Neuron).

## 2. Infrastructure et compute

- **Broadcom** (9 décembre, quatrième trimestre fiscal clos le 1er novembre) : chiffre d'affaires de 35,44 Md$ (+97 %), dont 22,3 Md$ de puces d'IA (+245 %). Prévision du premier trimestre : environ 38,7 Md$, dont 26,0 Md$ en IA (StockAnalysis).
- **Nvidia** : propriété des systèmes livrés aux clouds régionaux (fait n° 2).
- **Rapidus et Nvidia** (9 décembre) : jumeau numérique de l'usine de Chitose pour accélérer le 2 nm (Nikkei Asia, via AI Weekly).

## 3. Adoption en entreprise (focus banque et finance)

- **Goldman Sachs, RBI, Databricks** : voir fait n° 5.
- **Axos Bank** : selon son fournisseur Sphinx (8 décembre), tout son dispositif LCB-FT tourne sur une plateforme d'agents ; déclaration du fournisseur (Banking News AI).

## 4. Régulation et politique publique

- **UE, DMA** : le 8 décembre, la Commission a désigné AWS et Microsoft Azure comme premiers contrôleurs d'accès pour l'informatique en nuage ; ils ont six mois pour se conformer (communiqué IP/26/2704).
- **AI Act** : rien de neuf cette semaine. La consultation sur l'addendum aux lignes directrices relatives aux pratiques interdites court jusqu'au 8 janvier 2027 (Veritome).
- **États-Unis** : proposition Microsoft (fait n° 3) ; NDAA bloquée, et avec elle les textes sur les puces (fait n° 2).
- **Royaume-Uni** : le 10 décembre, l'AI Security Institute a publié trois premières versions de bonnes pratiques volontaires pour les développeurs de modèles de pointe (savoir intervenir, transparence sur le rythme, documentation des risques), en amont du G20 de Miami (GOV.UK).

## 5. Agents et outils de développement

- **Anthropic, Claude Duet** (10 décembre) : l'agent proactif sort de liste d'attente pour les abonnés payants dans plus de 150 pays, hors EEE, Royaume-Uni et Suisse. Achats et suppressions de données restent soumis à approbation explicite (AI Weekly, d'après Anthropic).
- **Interoperable Context** (7 décembre) : Microsoft, Nvidia, OpenAI et Notion créent un groupe de travail pour rendre portables le contexte des agents (fichiers, instructions, compétences, plugins), en s'appuyant notamment sur MCP. Anthropic n'en est pas (SiliconANGLE).
- **Google** : A2UI 1.0, protocole d'interface entre agents et moteurs de rendu, adopté par Atlassian dans Jira (InfoQ, via AI Weekly).

## 6. Recherche

- **NeurIPS 2026** (prix annoncés le 8 décembre) : parmi les meilleurs articles, Nemotron-Cascade (Nvidia : un modèle de 14 Md de paramètres, entraîné par RL domaine après domaine, dépasse son enseignant sur LiveCodeBench) et un résultat théorique qui, selon ses auteurs (dont Yishay Mansour et Shay Moran), règle une question ouverte depuis les années 1990 sur l'apprenabilité des classes à valeurs réelles bornées (blog NeurIPS).
- **Anthropic, désalignement et pré-entraînement** (9 décembre) et **OpenAI, raisonnement « conscient des mises à jour »** (8 décembre) : voir fait n° 3. Publications de laboratoires, non évaluées par les pairs.
- **Meta FAIR, Mini-Frontier-Lab** (7 décembre, licence MIT, avec Berkeley, Stanford, Princeton et UW) : 29 tâches de R&D sur modèles de langage. Le meilleur agent (Fable 5.2 dans Claude Code) n'atteint la référence que dans 2 essais sur 58 (AI Weekly).
- **Microsoft, Hyenas** : système d'agents intégré à la chaîne de build de Windows, avec l'université d'État de l'Arizona et l'UC San Diego. 266 CVE corrigées, dont 225 dans Windows et 196 jugées critiques ou élevées (Help Net Security, 8 décembre ; préprint arXiv 2612.04546, page non consultée).
- **JEPA et modèles de monde** : aucun préprint JEPA marquant soumis dans la semaine n'a été identifié. World Labs a publié le 8 décembre le rapport technique d'Atlas, son modèle de monde, et prévoit d'en ouvrir code et poids début 2027 (Shattered).
- **AMI Labs** : seul élément daté, une rencontre de recrutement à Paris le 10 décembre en marge de NeurIPS, coorganisée par Yann LeCun, Saining Xie, Pascale Fung et Mike Rabbat (annonce du 4 décembre relayée par AGI Hunt). Aucune publication, levée ou partenariat trouvés.

## 7. Sécurité, risques et incidents

- **AISI, Kimi K3.1 Pro** (publication du 8 décembre) : le modèle à poids ouverts de Moonshot AI obtient sur deux nouveaux terrains cyber des résultats comparables à Claude Mythos 5, sans refuser aucune tâche offensive ; aucun des deux ne résout le terrain le plus difficile. L'AISI précise que ces environnements sont sans défenseur actif et que les écarts modestes restent indécelables (The Next Web). *So what :* des capacités offensives de niveau pointe sont désormais téléchargeables, hors de tout garde-fou d'éditeur.
- **Assurance chômage** (AP, 10 décembre) : au moins 17 systèmes d'États américains visés depuis le 4 décembre par des attaques présentées comme pilotées par IA ; au moins sept ont fermé leurs portails. L'attribution à l'IA n'est étayée par aucun élément technique publié (AI Weekly).
- **Contentieux** : le 7 décembre, le New York Times a assigné SpaceX Super Intelligence (Grok) pour contrefaçon devant le tribunal fédéral du district nord de Californie ; stade : dépôt de plainte (StockAnalysis).

## 8. Marché et financement

- **Jane Street–CoreWeave** (8 décembre) : 3 Md$ supplémentaires en actions et bons de souscription à 60 $ ; avec d'autres financements, environ 9,5 Md$ doivent couvrir le carnet de commandes jusqu'à fin 2027 (Hedgeweek).
- **Exa** : 500 M$ en série D, menée par Menlo Ventures, valorisation de 7 Md$ (TechCrunch, 9 décembre, via MarketingProfs).
- **Black Forest Labs** rachète mimic robotics (Zurich) pour un montant à neuf chiffres et crée une division robotique (10 décembre, The Decoder via AI Weekly).
- **Nvidia** : voir fait n° 2.

## 9. Open source

- **Cohere** : Transcribe 2 (2 Md de paramètres) et Nano (450 M), modèles de transcription sous Apache 2.0, 14 langues ; meilleur taux d'erreur auto-déclaré (7 décembre, TechCrunch).
- **Kimi K3.1 Pro** : rubrique 7.

## À surveiller la semaine prochaine

*Semaine du 14 au 20 décembre 2026.*

- **14 décembre** : résultats du deuxième trimestre fiscal 2027 d'Oracle après la clôture (date confirmée par Oracle).
- **14-15 décembre** : sommet du G20 à Miami (Doral) ; l'IA y est attendue comme sujet majeur selon Al Jazeera, sans consensus réglementaire en vue.
- **16 décembre** : clôture, selon un outil de suivi tiers non vérifié auprès des agences, de la consultation de la Fed, de la FDIC, de l'OCC et de la NCUA sur leurs lignes directrices de gestion des risques liés aux tiers.
- **17 décembre** : résultats du premier trimestre fiscal de Micron (date confirmée par Micron).
- **Congrès américain** : sort incertain de la NDAA et des textes sur les puces, avec peu de jours de séance restants (Stars and Stripes).
- **Horizon** :
  - 21 décembre : entrée d'Anthropic dans le Nasdaq-100 ;
  - 29 décembre : licences chinoises d'exportation de robots à pattes ;
  - 31 décembre : première échéance de la task force de la Maison Blanche ;
  - 8 janvier 2027 : fin de la consultation de l'AI Act sur les pratiques interdites ;
  - janvier : pré-entraînement du prochain modèle d'Anthropic, au plus tôt ;
  - 23 février et 15 mars 2027 : fin de la confiance de Windows, puis de Chrome et Edge, envers les autorités de certification à clés P-256 ;
  - juin 2027 : conformité d'AWS et d'Azure au DMA.

L'Hebdo des Machines

## Sources

- [Anthropic and OpenAI said researchers found encryption weaknesses — Quartz](https://qz.com/anthropic-openai-encryption-weaknesses-joint-statement-120726)
- [Anthropic found an elliptic-curve weakness in October, sources say — MLQ.ai](https://mlq.ai/news/anthropic-found-an-elliptic-curve-weakness-in-october-sources-say/)
- [Anthropic blocks AI-assisted cryptanalysis amid fears of ECC weakness — BleepingComputer](https://www.bleepingcomputer.com/news/security/anthropic-blocks-ai-assisted-cryptanalysis-amid-fears-of-ecc-weakness/)
- [OpenAI, Anthropic Confirm Cryptographic Flaws as Browsers Move Away From P-256 — SecurityWeek](https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/)
- [What did the AI labs find? Reading the December 2026 announcements — Café Security Research](https://research.cafesecurity.com/pqc/december-2026/)
- [NSA says it isn't slowing AI after reports it asked labs to pause code-breaking research — Scripps News](https://www.scrippsnews.com/science-and-tech/artificial-intelligence/nsa-says-it-isnt-slowing-ai-after-reports-it-asked-labs-to-pause-code-breaking-research)
- [Nvidia Files Delayed 10-Q Disclosing Probes and Control Weaknesses — Let's Data Science](https://letsdatascience.com/news/nvidia-files-delayed-10-q-disclosing-probes-and-control-weak-7f4bbc18)
- [Nvidia will own the systems it supplies to stop chip diversion, Huang says — The Next Web](https://thenextweb.com/news/nvidia-chip-diversion-huang-house-intelligence-retain-ownership)
- [Nvidia CEO Jensen Huang's apology does little to calm roiling anger on Capitol Hill — BNN Bloomberg](https://www.bnnbloomberg.ca/business/company-news/2026/12/11/nvidia-ceo-jensen-huangs-apology-does-little-to-calm-roiling-anger-on-capitol-hill/)
- [House defense policy bill in jeopardy — Stars and Stripes](https://stripes.com/theaters/us/2026-12-10/house-defense-policy-bill-in-jeopardy-23723760.html)
- [House Blocks NDAA, Stalling Chip Export Bundle — AI Weekly](https://aiweekly.co/alerts/house-blocks-ndaa-224-197-stalling-chip-export-bundle)
- [Risk report updates — Anthropic](https://anthropic.com/news/risk-report-updates)
- [Anthropic says 'catastrophic' AI risks have grown since last assessment — Al Jazeera](https://aljazeera.com/economy/2026/12/11/anthropic-says-catastrophic-ai-risks-have-grown-since-last-assessment)
- [Anthropic links Claude misalignment to pretraining data and urges filtering — Let's Data Science](https://letsdatascience.com/news/anthropic-links-claude-misalignment-to-pretraining-data-and-f5733340)
- [OpenAI flags 40 of 500K rollouts with update-aware reasoning — AI Weekly](https://aiweekly.co/alerts/openai-flags-40-of-500k-rollouts-where-internal-model-reasoned-about-shaping)
- [Microsoft asks Congress for AI safety law — StockAnalysis](https://stockanalysis.com/news/microsoft-asks-congress-ai-safety-law/)
- [Introducing GPT-6.3 Astra — OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)
- [OpenAI launches GPT-6.3 Astra with native audio-video perception and 24-hour persistent mode — VentureBeat](https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode)
- [Goldman Sachs may hire 10% fewer junior bankers — 24/7 Wall St.](https://247wallst.com/investing/2026/12/13/goldman-sachs-may-hire-10-fewer-junior-bankers-its-president-says-ai-agents-will-be-our-robots/)
- [Indian central bank issues guidelines on financial sector AI adoption — Reuters via WTBX](https://wtbx.com/2026/12/10/indian-central-bank-issues-guidelines-on-financial-sector-ai-adoption/)
- [RBI issues voluntary AI guidance for financial services — The Policy Edge](https://www.policyedge.in/p/rbi-issues-voluntary-ai-guidance-for-financial-services-keeps-firms-accountable-for-customer-outcomes)
- [Databricks launches Genie for Financial Services — SiliconANGLE](https://siliconangle.com/2026/12/10/databricks-launches-genie-for-financial-services-to-tie-ai-agents-to-a-firms-own-data/)
- [AI Agent Announcements by Bank, 2026 — Banking News AI](https://www.bankingnewsai.com/ai-agents-in-banking/announcements)
- [AI news for Monday, December 7, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-07)
- [AI news for Tuesday, December 8, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-08)
- [AI news for Wednesday, December 9, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-09)
- [AI news for Thursday, December 10, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-10)
- [AI news for Friday, December 11, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-11)
- [Everything That Happened in AI Today, December 8 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-8-2026/)
- [Everything That Happened in AI Today, December 11 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-11-2026/)
- [AI Update, December 11, 2026 — MarketingProfs](https://www.marketingprofs.com/opinions/2026/56501/ai-update-december-11-2026-ai-news-and-views-from-the-past-week)
- [Broadcom forecasts $38.7B quarter as AI chip revenue more than triples — StockAnalysis](https://stockanalysis.com/news/avgo-q4-fy2026-earnings-beat/)
- [Commission designates Amazon and Microsoft cloud services as gatekeepers — European Commission, IP/26/2704](https://europa.eu/newsroom/ecpc-failover/pdf/ip-26-2704_en.pdf)
- [EU AI Act Regulatory Brief — Week 49 — Veritome](https://veritome.eu/brief/2026-w49)
- [UK drives global conversation on AI safety as AISI sets out best practice — GOV.UK](https://gov.uk/government/news/uk-drives-global-conversation-on-ai-safety-as-aisi-sets-out-best-practice)
- [Nvidia, Microsoft, OpenAI and Notion form AI data interoperability consortium — SiliconANGLE](https://siliconangle.com/2026/12/07/nvidia-microsoft-openai-and-notion-form-ai-data-interoperability-consortium/)
- [Anthropic lifts Claude Duet waitlist across 150+ countries — AI Weekly](https://aiweekly.co/alerts/anthropic-lifts-claude-duet-waitlist-across-150-countries)
- [NeurIPS 2026 Best Paper Awards — NeurIPS](https://blog.neurips.cc/2026/12/08/neurips-2026-best-paper-awards/)
- [Meta's Mini-Frontier-Lab: top coding agent clears just 3.4% — AI Weekly](https://aiweekly.co/alerts/metas-mini-frontier-lab-top-coding-agent-clears-just-34)
- [AI vulnerability discovery runs inside the Windows build pipeline — Help Net Security](https://helpnetsecurity.com/2026/12/08/microsoft-ai-finds-windows-vulnerabilities/)
- [World Labs Atlas: open weights in 2027 — Shattered](https://shattered.io/world-labs-atlas-architecture-four-input-types-open-weights-early-2027-dec-9/)
- [LeCun's AMI Labs to host NeurIPS Paris mixer — AGI Hunt](https://agihunt.info/en/p/1a241197d802e72666ff810a0c5)
- [Kimi K3.1 Pro matches Claude Mythos 5 at hacking — The Next Web](https://thenextweb.com/news/kimi-k3-1-pro-aisi-claude-mythos-5-cyber-ranges)
- [AI attacks hit 17 US state unemployment systems — AI Weekly](https://aiweekly.co/alerts/ai-attacks-hit-17-us-state-unemployment-systems-7-go-offline)
- [New York Times sues SpaceX's AI unit over Grok — StockAnalysis](https://stockanalysis.com/news/nyt-sues-spacexsi-grok-copyright/)
- [Jane Street invests further $3bn in CoreWeave — Hedgeweek](https://hedgeweek.com/news/jane-street-invests-further-3bn-in-ai-cloud-provider-coreweave)
- [Oracle sets the date for its Q2 FY2027 earnings announcement — Oracle](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx)
- [Micron to report fiscal first quarter results on December 17, 2026 — Micron (Finviz)](https://finviz.com/news/425476/micron-technology-to-report-fiscal-first-quarter-results-on-december-17-2026)
- [2026 G20 Miami summit — Wikipedia](https://en.wikipedia.org/wiki/2026_G20_Miami_summit)
- [Financial Services AI Regulation Tracker, December 2026 — Meilynx](https://www.meilynx.com/resources/financial-services-ai-regulation-tracker)
