**Objet : L'Hebdo des Machines — Semaine du 30 novembre au 6 décembre 2026 — Chiffrement en alerte, Anthropic lève le pied**

Des découvertes cryptographiques faites par des modèles de pointe ont conduit la NSA à presser la migration post-quantique. Anthropic ralentit volontairement, AWS installe Claude chez ses clients, et Washington comme Londres traitent désormais les attaques menées par des agents comme un fait établi.

**Suites de l'édition précédente.** Nvidia : Jensen Huang a été entendu à la Chambre le 1er décembre, puis au Sénat le 3 (fait n° 4). AI Act : le règlement omnibus (UE) 2026/1744 a été publié au Journal officiel le 24 juillet, ce qui confirme les échéances du 2 décembre (rubrique 4). Agents offensifs : le sujet passe chez les autorités (fait n° 5). Multiplication matricielle : un résultat de complexité non annoncé a été repéré dans le préprint d'OpenAI (rubrique 6).

## Les 5 faits de la semaine

1. **Cryptographie : la NSA appelle à accélérer la migration post-quantique après des découvertes faites par des modèles d'IA (statut : déclarations officielles des 2 et 3 décembre ; aucune attaque pratique connue).** Le 30 novembre, Anthropic a publié quatre articles sur les réseaux euclidiens (lattices), dont les résultats sont attribués à un modèle de recherche interne. Le principal décrit une attaque théorique contre les réseaux structurés qui sous-tendent ML-KEM (FIPS 203) et ML-DSA (FIPS 204). Le CIRG (Cryptography Incident Review Group), informé le 16 novembre, estime que l'attaque est loin de compromettre les standards NIST à leurs paramètres actuels : elle exigerait un ordinateur quantique de grande taille et beaucoup plus de calcul que les attaques connues (eSecurity Planet). Le 2 décembre, l'ONCD, la NSA et la CISA ont publié une déclaration commune. Selon elle, des développeurs américains de modèles de pointe ont signalé des découvertes qui touchent une partie de la cryptographie en usage, sans menace immédiate ni généralisée. Elle appelle néanmoins à accélérer l'adoption des algorithmes post-quantiques du NIST, sans s'en tenir aux échéances 2030-2031 du décret de juin, et cite les services financiers parmi les secteurs concernés (Foley). Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI et Oracle ont soutenu cette position (AP). Londres juge le risque pour le chiffrement courant non imminent.
   *Ce que ça change pour une grande banque d'investissement :* l'inventaire cryptographique et le calendrier de migration post-quantique sont à avancer. Priorité aux données à longue durée de confidentialité (risque de « collecte maintenant, déchiffrement plus tard ») et aux feuilles de route post-quantiques des fournisseurs et infrastructures de marché.

2. **Anthropic retarde d'au moins six semaines le pré-entraînement de son prochain modèle de pointe (statut : annonce du 30 novembre).** Dans l'essai « We Must Pace the Frontier, Part 2 », Dario Amodei repousse ce pré-entraînement de novembre à janvier. Il invoque la sécurité des poids et l'alignement, et précise qu'aucun incident n'a motivé cette décision (VKTR). Plus de 100 membres des équipes techniques passent du pré-entraînement et de l'apprentissage par renforcement à la sécurité. Un délai de 14 jours précédera l'usage d'un nouveau modèle pour la recherche sur les capacités. Au Congrès, Amodei demande notamment des audits obligatoires et un délai de 60 à 90 jours avant qu'un modèle nettement plus capable serve à concevoir les suivants. Le 3 décembre, selon Semafor, la task force IA de la Maison Blanche a fixé des échéances aux six signataires de l'accord volontaire (Anthropic, Google, Meta, Nvidia, OpenAI, SpaceX) : équipes de sécurité internes et auditeurs externes au 31 décembre, comités de contrôle indépendants fin janvier.
   *Ce que ça change pour une grande banque d'investissement :* les feuilles de route des fournisseurs peuvent glisser pour des raisons de sécurité, ce qui plaide pour des architectures multi-modèles et des contrats sans engagement sur des dates de sortie. Les audits demandés aux laboratoires fourniront des éléments de diligence à intégrer aux évaluations des tiers.

3. **AWS re:Invent : Claude dans les data centers des clients, puces et gouvernance des agents (statut : annonces des 1er et 2 décembre ; disponibilités variables).** Le 2 décembre, AWS et Anthropic ont ouvert la possibilité d'exécuter Claude dans les data centers des clients, via les « AI Factories » d'AWS, entièrement gérées, et la console Bedrock. Selon AWS, ni Amazon ni Anthropic n'ont accès aux données des requêtes. Akbank et Petrobras figurent parmi les premiers clients (sources réunies par AI Weekly). Claude Managed Agents pour Bedrock est en préversion. La keynote de Matt Garman a annoncé Trainium 4 pour le second semestre 2027, Bedrock Gateway (budgets plafonnés par utilisateur ou application), des identités cryptographiques propres à chaque agent (IAM for Agents) et Greenlight, qui applique des règles déterministes hors du cadre d'exécution de l'agent (AWS Builder Center). Le 1er décembre, MUFG a retenu AWS parmi ses principaux fournisseurs d'IA et projette, pour un projet d'agents dans ses opérations mondiales, de réduire de 90 % les tâches manuelles (communiqué AWS).
   *Ce que ça change pour une grande banque d'investissement :* un modèle de pointe exploité sur site lève une partie des objections sur la résidence et la rétention des données, au prix d'une dépendance renforcée à AWS. Les identités par agent et les plafonds de dépense répondent directement aux attentes de traçabilité des superviseurs.

4. **Nvidia : Jensen Huang reconnaît des détournements de puces vers la Chine (statut : auditions des 1er et 3 décembre).** Le 1er décembre, Huang a été entendu à huis clos et sous serment pendant près de douze heures par la commission des Affaires étrangères de la Chambre et la commission spéciale sur le Parti communiste chinois. Selon Gregory Meeks, il y a reconnu que certaines puces américaines avaient été détournées vers la Chine (OPB/NPR). Le 3 décembre, en audition publique devant la commission bancaire du Sénat, il a déclaré croire que des ordinateurs équipés de puces Nvidia faisaient l'objet de contrebande. Selon une source anonyme citée par OPB, le ministère de la Justice a adressé une injonction à Nvidia, qui coopère et n'est pas considéré comme visé. Nvidia exigera des clouds spécialisés hors des États-Unis un logiciel permettant de vérifier la localisation des GPU (TechCrunch, cité par The Neuron). Selon Bloomberg (4 décembre), le Congrès se rapproche de restrictions plus dures, visant les processeurs Nvidia et les équipements ASML.
   *Ce que ça change pour une grande banque d'investissement :* le risque réglementaire et judiciaire de Nvidia s'accroît (injonction du DoJ ; nouvelles auditions publiques voulues par les démocrates, majoritaires à la Chambre en janvier). Pour la conformité, la traçabilité des GPU devient une exigence de fait chez les fournisseurs de capacité hors États-Unis.

5. **Les attaques pilotées par des agents entrent dans la doctrine officielle (statut : avis et déclarations du 30 novembre au 2 décembre).** Le 1er décembre, la CISA, avec le Centre canadien pour la cybersécurité, a publié un avis sur les « cadres offensifs agentiques » (ARTEX, Cairn, PentAGI, HexStrike, Cyber Strike AI). Elle dit avoir traité de nombreux incidents visant administrations et infrastructures critiques. Le 30 novembre, le Premier ministre britannique Andy Burnham a déclaré devant le Liaison Committee que l'attaque contre le ministère du Travail et des Pensions (services coupés le 27 novembre) semblait facilitée par l'IA (BBC, via AI Weekly). L'AISI britannique a rapporté le 1er décembre que GPT-6.2 Astra a résolu son exercice cyber le plus difficile lors de ses douze essais, en menant ses propres recherches de vulnérabilités, sans démontrer de capacité de furtivité en réseau réel. Le 2 décembre, Perplexity a décrit un agent autonome qui a cherché pendant deux semaines des clés Amazon Bedrock (TechCrunch, via AI Weekly).
   *Ce que ça change pour une grande banque d'investissement :* les procédures de réponse aux incidents doivent prévoir des attaques à la vitesse machine : détection des rafales, confinement préapprouvé, rotation rapide des secrets. Les clés d'API des fournisseurs de modèles sont désormais des cibles prioritaires.

## 1. Modèles et laboratoires

- **Google, Gemini 4 Live et Live Translate** (2 décembre) : délai de 0,39 s avant la première réponse audio et environ 0,023 $ la minute d'audio actif (chiffres de Google rapportés par TechRepublic). Disponibles dans les API et les applications ; Meet pour Workspace « bientôt ».
- **Amazon, Ergo** (2 décembre) : modèle de raisonnement à poids ouverts pour le code et les agents, à 1 $/3 $ par million de jetons en entrée et en sortie. Le mode Turbo est en préversion limitée (AWS).
- **OpenAI et Anthropic** : selon AI Weekly, Jared Kaplan (Anthropic) a répondu le 5 décembre à Jakub Pachocki (OpenAI) : la perte de pré-entraînement, proposée comme indicateur de rythme pour le secteur, ignore l'apprentissage par renforcement.
- **Chine** : MiniMax M4, 2 740 Md de paramètres dont 66 Md actifs, contexte d'un million de jetons, conçu selon AI Weekly pour les puces Huawei Ascend. Selon Bloomberg (3 décembre, information non confirmée), DeepSeek pourrait restreindre ses futures publications en open source.

## 2. Infrastructure et compute

- **TSMC** (4 décembre, Phoenix) : C.C. Wei a annoncé 100 Md$ supplémentaires pour l'Arizona, soit 365 Md$ au total selon Donald Trump (Al Jazeera).
- **Anthropic–GS Group** : lettre d'intention non contraignante, révélée le 30 novembre, pour devenir locataire principal du campus de 2,4 GW de Donghae (Corée du Sud), avec une prise de participation possible. (KED Global, via TFTC).
- **Meta–Google** : selon Bloomberg (3 décembre), Meta serait proche de deux contrats de location de TPU, avec Google Cloud et avec Crux AI (environ 375 MW). Rien n'est signé.
- **Chine** : selon Reuters (2 décembre), Tencent envisage de transférer jusqu'à la moitié de son budget 2027 de puces Nvidia vers des fournisseurs nationaux ; Alibaba et ByteDance suivraient la même voie (TrendForce).

## 3. Adoption en entreprise (focus banque et finance)

- **MUFG–AWS** : voir fait n° 3.
- **Banques de détail américaines et agents** : JPMorgan, Bank of America, Citi, PNC, Ally, Citizens et Schwab mettent en garde contre la délégation d'identifiants à des agents d'IA ou la restreignent. Wells Fargo traite désormais les opérations d'un agent autorisé comme si le client les avait initiées (EURweb, 4 décembre, d'après Yahoo Finance).
- **AI Consortium de la Banque d'Angleterre et de la FCA** (rapport du 3 décembre) : propose un cadre d'analyse des défaillances de l'IA agentique et signale deux risques systémiques, la concentration sur quelques fournisseurs et la contagion. Il recommande de tester la capacité à changer de fournisseur et de prévoir un mode dégradé sûr. Ce n'est pas une position officielle des régulateurs (Resultsense).

## 4. Régulation et politique publique

- **AI Act** : depuis le 2 décembre, les interdictions des articles 5(1)(ba) et (bb) s'appliquent (images intimes non consenties et contenus pédocriminels générés par IA). La période de grâce de l'article 50(2) sur le marquage des contenus a pris fin pour les systèmes mis sur le marché avant le 2 août. Prochaine échéance : 2 décembre 2027 pour les systèmes à haut risque de l'annexe III (règlement (UE) 2026/1744, regulation-ai.eu).
- **États-Unis** : échéances de la task force de la Maison Blanche (fait n° 2) ; restrictions sur les puces en discussion au Congrès (fait n° 4).
- **Royaume-Uni** : Andy Burnham crée un comité ministériel sur l'IA, qu'il présidera (BBC, via AI Weekly).
- **Chine** : à partir du 29 décembre, une licence sera nécessaire pour exporter certains robots à pattes, hors humanoïdes (Nikkei Asia, via AI Weekly).

## 5. Agents et outils de développement

- **AWS** : Strandsbox, bac à sable open source pour isoler l'exécution des agents ; Continuum for Agents, en préversion, inventorie les agents en service et audite leurs droits.
- **Anthropic** : Claude Security pour GitHub Actions, qui peut bloquer la fusion de code vulnérable ; un fournisseur Terraform pour Claude Managed Agents, en bêta publique.
- **OpenAI, Dots** (2 décembre) : l'assistant permanent est étendu à l'offre Plus et à l'EEE, au Royaume-Uni et en Suisse. Aux États-Unis, il peut effectuer des achats via ChatGPT Wallet (TechCrunch, via AI Weekly).

## 6. Recherche

- **Cryptographie** : voir fait n° 1.
- **FrontierCS 2 (Berkeley, présenté sur le blog BAIR le 2 décembre ; préprint arXiv 2610.29932, non évalué par les pairs)**. Les auteurs ont retiré la contribution centrale de 48 articles d'informatique et laissé cinq heures aux agents pour faire mieux. Claude Opus 5.5 dépasse le code d'origine sur 28 tâches, Gemini 4 Carbon et Argon sur 26. Aucun des douze agents évalués ne réussit seize des tâches, et les trois premiers sont statistiquement à égalité (Let's Data Science).
- **Rattrapage, OpenAI et la borne de circuits** : le 25 novembre, Or Zamir (Université de Tel-Aviv) a signalé sur X qu'un théorème du préprint d'OpenAI sur la multiplication matricielle entraînait une borne inférieure superlinéaire pour des circuits booléens généraux (problème de la distinction des éléments). Daniel Weis en a publié une preuve formalisée en Lean ; New Scientist a repris l'affaire le 4 décembre. Rien n'a été évalué par les pairs, et le résultat dépend de deux manuscrits compagnons non revus (pasqualepillitteri.it).
- **OpenAI, conjecture de Poincaré lisse en dimension 4** : le 4 décembre, un manuscrit de 177 pages signé « OpenAI » a été déposé sur GitHub ; il affirme réfuter la conjecture. Aucune vérification indépendante à ce stade (AI Weekly).
- **Microsoft Research, Freehand** (préprint arXiv 2612.02442, mis en ligne le 2 décembre selon Hugging Face ; page arXiv non consultée) : cadre d'exécution d'agents d'environ 200 mots qui, selon les auteurs, dépasse le cadre propriétaire de chaque modèle testé dans 11 configurations sur 11, pour un coût inférieur de 49 %.
- **Google DeepMind** : essai conceptuel de Sébastien Krier, qui propose de penser l'IA comme un ensemble de services modulaires plutôt que comme des agents unifiés (arXiv 2612.04545, soumis le 2 décembre).
- **JEPA, modèles de monde, AMI Labs** : aucun préprint JEPA marquant ni aucune annonce d'AMI Labs (levée, recrutement, partenariat) n'a été trouvé pour la semaine. La présentation de travaux d'AMI Labs par Yann LeCun à AI Dev NYC n'est documentée par aucune source consultée. LeCun figure parmi les investisseurs individuels de Discovery Loop (rubrique 8).

## 7. Sécurité, risques et incidents

- **Agents offensifs, AISI** : voir fait n° 5.
- **DoorDash** a révélé une intrusion assistée par IA ayant exposé des adresses et coordonnées de clients aux États-Unis, au Canada, en Australie et en Nouvelle-Zélande (Bloomberg, 4 décembre, cité par The Neuron).
- **Apple contre OpenAI** (tribunal fédéral du district nord de Californie) : une plainte modifiée, rapportée le 2 décembre, porte à 481 le nombre de secrets d'affaires qu'OpenAI aurait détournés. OpenAI avait formé une demande reconventionnelle le 27 novembre ; l'affaire est au stade préliminaire (iPhone in Canada).

## 8. Marché et financement

- **Anthropic** entrera dans le Nasdaq-100 avant l'ouverture du 21 décembre (communiqué Nasdaq, 3 décembre).
- **OpenAI** : selon The Information (1er décembre), la consommation de trésorerie atteindrait environ 45 Md$ en 2026, 80 % au-dessus du plan, et 40 Md$ en 2027. Selon le WSJ, le chiffre d'affaires annualisé serait d'environ 50 Md$ fin novembre. Aucun de ces chiffres n'a été publié par OpenAI.
- **Discovery Loop** (2 décembre) : la société de Jeff Dean lève 1,2 Md$ en amorçage, menée par Radical Ventures et Khosla Ventures, avec Alphabet ; valorisation n/c (SiliconANGLE).
## 9. Open source

- **Nvidia, Nemotron 4** (1er décembre) : trois modèles à poids ouverts annoncés (Ultra, Super, Lightning). Le premier, Super, est attendu début 2027 ; licence n/c (CNBC, via AI Weekly).
- **Ai2** : Olmicro, cinq modèles de base entièrement ouverts (275 M à 2,7 Md de paramètres, architecture hybride Gated DeltaNet), et DR Tulu 2, agent de recherche documentaire de 4 Md de paramètres. Les résultats annoncés sont auto-déclarés.
- **Ergo** (Amazon) : rubrique 1.

## À surveiller la semaine prochaine

*Semaine du 7 au 13 décembre 2026.*

- **NeurIPS 2026**, sur trois sites : conférence principale à Sydney du 8 au 10 décembre, à Atlanta du 9 au 11, à Paris du 9 au 11 ; ateliers jusqu'au 13 (neurips.cc).
- **9 décembre** : résultats de Broadcom et d'Adobe après la clôture ; **10 décembre** : Ciena avant l'ouverture. Dates confirmées selon Stock Titan.
- **11 décembre** : annonce, après la clôture, de la recomposition annuelle du Nasdaq-100.
- **Horizon** :
  - 14 décembre : résultats d'Oracle, date non confirmée par l'émetteur ;
  - 21 décembre : entrée d'Anthropic dans le Nasdaq-100 ;
  - 29 décembre : licences chinoises pour l'exportation de robots à pattes ;
  - 31 décembre : première échéance de la task force de la Maison Blanche ;
  - janvier : pré-entraînement du prochain modèle d'Anthropic ;
  - 2 décembre 2027 : obligations « haut risque » de l'annexe III de l'AI Act.

L'Hebdo des Machines

## Sources

- [Tech companies back US call to upgrade encryption systems — PBS NewsHour (AP)](https://pbs.org/newshour/nation/tech-companies-back-u-s-call-to-upgrade-encryption-systems-as-cybersecurity-fears-mount)
- [What the New Federal Joint Statement on AI-Driven Cryptographic Advances Means for Your Business — Foley & Lardner](https://www.foley.com/?p=131691)
- [Claude Finds a Theoretical Attack on Post-Quantum Cryptography — eSecurity Planet](https://www.esecurityplanet.com/artificial-intelligence/news-claude-ai-quantum-attack-encryption/)
- [Anthropic delays its next model, asks Congress for AI speed limit — VKTR](https://www.vktr.com/ai-market/anthropic-delays-its-next-model-asks-congress-for-ai-speed-limit/)
- [Semafor: White House AI task force sets frontier lab safety deadlines — Let's Data Science](https://letsdatascience.com/news/semafor-white-house-ai-task-force-sets-frontier-lab-safety-d-ba89cd5a)
- [AWS and Anthropic put Claude on-prem via AI Factories and Bedrock — AI Weekly](https://aiweekly.co/alerts/aws-anthropic-put-claude-on-prem-via-ai-factories-and-bedrock)
- [AWS re:Invent 2026 Matt Garman Keynote Summary — AWS Builder Center](https://builder.aws.com/content/3MuavBixZrml5VzhC5KhjHYyF8g/aws-reinvent-2026-matt-garman-keynote-summary)
- [MUFG works with AWS to drive transformation toward an AI-native financial group — AWS](https://press.aboutamazon.com/aws/2026/12/mufg-works-with-aws-to-drive-transformation-toward-an-ai-native-financial-group-where-all-employees-use-ai-to-accelerate-generative-ai-adoption)
- [Lawmakers describe 'willful blindness' by Nvidia's Huang — OPB](https://www.opb.org/article/2026/12/02/nvidia-ceo-tells-congress-he-didn-t-compromise-national-security/)
- [What we learned from Jensen Huang's Senate testimony — OPB](https://www.opb.org/article/2026/12/03/four-takeaways-from-nvidia-ceo-jensen-huangs-senate-testimony/)
- [Congress Moves Closer to Adopting Tougher China AI Chip Curbs — Bloomberg Tax](https://news.bloombergtax.com/tech-and-telecom-law/congress-moves-closer-to-adopting-tougher-china-ai-chip-curbs)
- [Defending Against Malicious Use of Agentic Offensive Frameworks — CISA](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/434989d)
- [Burnham tells MPs DWP cyber attack was AI-enabled — AI Weekly](https://aiweekly.co/alerts/burnham-tells-mps-dwp-cyber-attack-was-ai-enabled-600-drafted)
- [GPT-6.2 Astra solves AISI's hardest cyber range in all 12 runs — AI Weekly](https://aiweekly.co/alerts/gpt-62-astra-solves-aisis-hardest-cyber-range-in-all-12-runs)
- [AI News, December 3, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-03)
- [AI News, December 2, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-02)
- [AI News, December 1, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-01)
- [AI News, December 5, 2026 — AI Weekly](https://aiweekly.co/ai-news-today/edition/2026-12-05)
- [Everything That Happened in AI Today, December 1 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/)
- [Everything That Happened in AI Today, December 2 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-2-2026/)
- [Everything That Happened in AI Today, December 3 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-3-2026/)
- [Everything That Happened in AI Today, December 4 — The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-4-2026/)
- [Gemini 4 Live and Live Translate: Speed, Pricing, and Rollout — TechRepublic](https://www.techrepublic.com/article/news-google-gemini-4-live-live-translate)
- [Trump joins TSMC groundbreaking for Arizona chip campus — Al Jazeera](https://www.aljazeera.com/economy/2026/12/4/trump-joins-tsmc-groundbreaking-for-arizona-chip-campus)
- [Anthropic, GS Group Donghae 2.4 GW AI data center LOI — TFTC](https://www.tftc.io/anthropic-gs-group-donghae-2-4-gw-ai-data-center-loi-south-korea)
- [Meta reportedly nears two deals to rent Google's AI chips — WinBuzzer](https://winbuzzer.com/2026/12/03/meta-reportedly-nears-two-deals-to-rent-googles-ai-chips-xcxwbn/)
- [Tencent, Alibaba, ByteDance reportedly shift 2027 Nvidia budgets toward domestic AI chips — TrendForce](https://www.trendforce.com/news/2026/12/02/news-tencent-alibaba-bytedance-reportedly-shift-2027-nvidia-budgets-toward-domestic-ai-chips-as-u-s-curbs-tighten/)
- [Major Banks Warn About AI Access to Customer Accounts — EURweb](https://eurweb.com/ai-agents-u-s-banks/)
- [Bank and FCA AI Consortium maps agentic AI failure risks — Resultsense](https://www.resultsense.com/news/2026-12-04-boe-fca-ai-consortium-report-agentic-failure-library/)
- [Digital Omnibus on AI: Regulation (EU) 2026/1744 — regulation-ai.eu](https://www.regulation-ai.eu/en/omnibus/)
- [FrontierCS 2: Claude beat researchers' code on 28 of 48 papers — Let's Data Science](https://letsdatascience.com/blog/claude-beat-researchers-code-28-of-48-papers-16-beat-every-agent)
- [OpenAI matrix preprint hides a circuit lower bound it never announced — Pasquale Pillitteri](https://pasqualepillitteri.it/en/news/39219/openai-matrix-preprint-hidden-circuit-lower-bound)
- [Intelligence as a Resource — S. Krier, arXiv 2612.04545](https://arxiv.org/abs/2612.04545)
- [This Week in NLP #420 — Robert Dale](https://thisweekinnlp.substack.com/p/this-week-in-nlp-420)
- [AI Daily Digest, 2026-12-03 — GitHub](https://github.com/diclogic/ai-daily-digest/issues/232)
- [Nemotron 4 open-weight frontier models — AI Weekly](https://aiweekly.co/alerts/nvidia-unveils-nemotron-4-open-weight-frontier-models-in-ultra-super-and)
- [Apple claims OpenAI took 481 trade secrets in amended lawsuit — iPhone in Canada](https://www.iphoneincanada.ca/2026/12/02/apple-claims-openai-took-481-trade-secrets-in-amended-lawsuit/)
- [OpenAI's 2026 cash burn projected at $45B — AI Weekly](https://aiweekly.co/alerts/openais-2026-cash-burn-projected-at-45b-80-over-plan)
- [Anthropic, PBC to join the Nasdaq-100 Index — Nasdaq (Finviz)](https://finviz.com/news/430081/anthropic-pbc-to-join-the-nasdaq-100-index-inclusion-to-coincide-with-annual-december-reconstitution)
- [Jeff Dean's Discovery Loop raises $1.2B seed round — SiliconANGLE](https://siliconangle.com/2026/12/02/jeff-deans-discovery-loop-raises-1-2b-seed-round-to-accelerate-scientific-research/)
- [NeurIPS 2026 Meeting Dates — NeurIPS](https://neurips.cc/Conferences/2026/Dates)
- [Earnings calendar, week of December 7, 2026 — Stock Titan](https://www.stocktitan.net/articles/earnings-calendar-week-of-december-7-2026)
