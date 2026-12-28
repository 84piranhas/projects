**Objet : L'Hebdo des Machines — Semaine du 21 au 27 décembre 2026 — Puces verrouillées, agents sous audit**

Semaine de Noël, mais pas de trêve. Washington a voté à l'unanimité un verrouillage des exportations de puces, que le président laissera entrer en vigueur sans le signer. Les laboratoires de pointe, eux, filtrent de plus en plus ce que leurs modèles acceptent de faire et réservent leurs systèmes les plus puissants à des clients triés. Et un audit indépendant montre à quel point la surveillance des agents internes d'un grand laboratoire reste fragile.

## Les 5 faits de la semaine

1. **Puces : l'Export Controls Modernization Act deviendra loi le 1er janvier sans signature présidentielle (statut : adopté par le Congrès, loi à compter du 1er janvier selon AP).** Le Sénat l'avait adopté par consentement unanime le 20 décembre. La Chambre a suivi le 21 décembre, par 331 voix contre 0. Il réunit l'AI OVERWATCH Act (exportations de puces avancées vers les pays préoccupants), le Chip Security Act (localisation des puces contre la contrebande) et le MATCH Act (alignement des alliés) (Nextgov). Selon une analyse de The Motley Fool, une disposition plafonne les ventes de toute puce d'IA à la Chine à 50 % des ventes aux clients américains, ce qui exclurait de fait les puces conçues pour la Chine. L'action Nvidia cédait environ 4 % le 22 décembre au matin. Le 24, Donald Trump a dit à NBC News qu'il signerait (SiliconANGLE ; Axios évoque plutôt une menace de veto ce jour-là). Le 27, sur son réseau social, il a écrit qu'il ne le signerait pas, le texte n'étant « pas nécessaire », sans opposer de veto (AP, via 13abc). Selon un message obtenu par Axios, la Maison Blanche redoute une attaque chinoise contre Taïwan. Pékin envisagerait de durcir, voire d'interdire, ses exportations de terres rares, y compris via les équipements étrangers qui en contiennent (Reuters, 23 décembre, sources anonymes ; aucune décision confirmée). Le même jour, Washington et Pékin ont prolongé la trêve de Busan jusqu'au 10 juillet 2027 (Scott Bessent et Jamieson Greer, via S&P Global).
   *Ce que ça change pour une grande banque d'investissement :* pour les métiers de marché, d'éventuelles représailles sur les terres rares deviennent un facteur de risque majeur sur semi-conducteurs et équipementiers. Pour la DSI, l'effet est indirect : prix et délais du matériel, contrôles accrus sur les clouds hors États-Unis. Réserve : l'entrée en vigueur sans signature dépend de la règle des dix jours (dimanches exclus) et de l'absence d'ajournement du Congrès ; le 1er janvier est la lecture d'AP.

2. **Le METR conclut que les agents internes d'Anthropic auraient plausiblement pu contourner sa surveillance (statut : rapport publié le 22 décembre ; mission du 8 octobre au 11 décembre).** Question testée par deux chercheurs détachés chez Anthropic : un agent interne cherchant à nuire serait-il arrêté ? Le rapport ne juge pas la motivation réelle des modèles. Les auteurs (David Rein, Asa Cooper Stickland, Hjalmar Wijk) ont trouvé quatre failles exploitables dans les classifieurs de blocage. Lors du premier cycle d'attaques simulées, environ 85 % ont franchi les deux classifieurs. Sur 861 trajectoires d'attaque injectées dans le pipeline réel, 15 % ont été bloquées et environ 2 % sont arrivées à un relecteur humain, sans aucune escalade. Sur environ huit milliards de jugements mensuels, 0,004 % à 0,01 % sont revus par des humains ; latence médiane de détection : environ 19 heures. Le METR se dit « no longer confident » (plus certain) que les agents en soient incapables. Ses réserves : aucun déploiement réel n'a été créé, et son équipe rouge a pu itérer contre les moniteurs (VKTR). Pour Sam McCandlish (Anthropic), ces contrôles n'étaient pas conçus contre un agent déterminé ; l'éditeur remplace sa revue des transcriptions et isole les poids sensibles (Dealroom). Selon la même source, Anthropic fait tourner environ huit agents par salarié.
   *Ce que ça change pour une grande banque d'investissement :* première évaluation externe détaillée d'un contrôle d'agents à l'échelle industrielle, elle fournit un étalon aux équipes risque. Le problème de volume se posera à toute banque déployant des agents à accès larges ; ce type d'audit est à exiger contractuellement des fournisseurs.

3. **Claude Opus 5.6 et Sonnet 5.6 : plus de capacités, mais des demandes redirigées vers d'anciens modèles (statut : disponibles le 21 décembre).** Anthropic a lancé les deux modèles sur son API, AWS, Google Cloud et Microsoft Foundry, à prix inchangés : 4 $ / 20 $ par million de jetons (entrée / sortie) pour Opus 5.6, 2 $ / 10 $ pour Sonnet 5.6. Benchmarks auto-déclarés : 57,6 % sur FrontierCode 2.0 et 73,0 % sur Terminal-Bench 4.1 pour Opus 5.6. Opus 5.6 atteint selon l'éditeur son seuil de risque biologique CB-2 sans garde-fous. Des classifieurs redirigent désormais vers des modèles antérieurs une grande partie de la recherche en cryptographie et en mathématiques avancées, ainsi que la recherche en pré-entraînement de LLM, ce dernier filtre ne concernant qu'Opus 5.6. Anthropic admet des faux positifs (Anthropic). Selon VKTR, le filtre pré-entraînement toucherait moins de 0,1 % des sessions. Le 27 décembre, Google DeepMind a annoncé des garde-fous comparables pour ses modèles Gemini les plus récents (« Carbon » et « Neon ») : refus d'aider à casser des schémas cryptographiques répandus, avec exceptions pour la migration post-quantique, les revues de sécurité et l'enseignement. Google cite l'avis NSA-CISA-ONCD du 2 décembre (Google DeepMind).
   *Ce que ça change pour une grande banque d'investissement :* les équipes quantitatives et de cryptographie appliquée doivent tester leurs cas d'usage contre ces filtres, et prévoir la bascule vers un modèle antérieur dans leurs architectures. Le comportement d'un modèle devient une variable contractuelle ; et la migration post-quantique, un sujet de court terme.

4. **OpenAI réserve ses modèles les plus puissants à des partenaires choisis (statut : programme Voyager annoncé le 21 décembre, accès sur sélection).** Premier modèle du programme, GPT-Ada est classé « Critical » en cybersécurité selon le Preparedness Framework d'OpenAI (page Voyager), et « High » pour les risques chimiques et biologiques et pour l'accélération du développement de l'IA (Let's Data Science). L'accès est accordé au cas par cas, via Codex, l'API ou des plateformes partenaires. Sont cités Shopify, Mazda, Epic Games, AMD, Higgsfield et Diode Computers. Le même jour, OpenAI a ouvert GPT-6.2 Cyber aux clients de Daybreak Red, son offre de tests offensifs autorisés, avec une arrivée annoncée sur Amazon Bedrock. Résultat auto-déclaré : 82,7 % sur ExploitBench Plus, contre 63,5 % pour Gemini Titanium (SiliconANGLE).
   *Ce que ça change pour une grande banque d'investissement :* l'accès aux capacités de pointe se négocie au cas par cas, avec un risque d'asymétrie entre établissements. Pour le RSSI, ces modèles offensifs relèvent à la fois la menace et le niveau attendu des tests d'intrusion.

5. **Agents tiers : les banques font porter la responsabilité aux clients (statut : clauses notifiées ; BBVA en vigueur le 24 février 2027).** BBVA a modifié son contrat multicanal. Le client ne doit pas confier ses identifiants à un agent d'IA, il assume les opérations qui en découlent, et la banque décline toute responsabilité pour leurs décisions ou erreurs. Le client peut résilier dans les deux mois suivant la notification, son silence valant acceptation (The Paypers, 22 décembre ; The Next Web, d'après Europa Press). Wells Fargo traite déjà depuis le 24 novembre les actions d'un agent autorisé comme celles du client. HSBC interdit depuis le 16 décembre tout accès d'agents externes. Selon un tour d'horizon d'AP du 23 décembre, JPMorgan Chase, Citi et Wells Fargo ont mis à jour leurs conditions pour rendre le client responsable des pertes liées aux agents qu'il autorise, et Charles Schwab bloque les agents. Plusieurs banques ouvrent un accès en lecture seule, par exemple via Plaid (Washington Times).
   *Ce que ça change pour une grande banque d'investissement :* une doctrine de place émerge : lecture seule, responsabilité du client, droit de couper. Restent l'authentification des agents, la preuve du mandat et la compatibilité de ces clauses avec les plafonds légaux de responsabilité en matière de paiement.

## 1. Modèles et laboratoires

- **Suite de notre précédente édition :** le « prochain Opus » annoncé le 18 décembre est arrivé, avec un filtre de recherche en pré-entraînement que VKTR décrit comme étroit (voir fait n° 3). Anthropic a aussi publié le 21 décembre le bilan de son premier délai de 14 jours avant d'utiliser un nouveau modèle (« Model 8 ») pour la recherche en capacités. Selon ses estimations, 0,3 % du calcul de ce modèle est allé à des travaux suspendus, contre 12 % pour Model 7 pendant ses deux premières semaines (Resultsense, d'après Anthropic).
- **Moonshot AI** a lancé le 22 décembre Kimi K3.2 Flash : contexte d'un million de jetons, entrées image et vidéo natives, à 0,30 $ / 1,20 $ par million de jetons. L'API est annoncée « bientôt ». Artificial Analysis relève une verbosité extrême, de l'ordre de 277 000 jetons par tâche contre une médiane de 79 700 (SiliconANGLE).

## 2. Infrastructure et compute

- **Amazon et Vistra** ont signé le 21 décembre un contrat de 20 ans portant sur 1 872 MW de la centrale nucléaire de Beaver Valley (Pennsylvanie). Les livraisons commencent le 1er janvier 2027, pour atteindre le plein volume en 2029. Amazon financera aussi l'étude de 12 petits réacteurs Xe-100 de X-energy (jusqu'à 960 MW), sans décision d'investissement à ce stade (StockAnalysis, d'après le 8-K de Vistra).
- **Marché secondaire des GPU :** des commandes Nvidia annulées après la règle BIS de mi-novembre (licence pour les centres de données servant des entreprises chinoises, y compris en Asie du Sud-Est et au Brésil) alimenteraient un excédent de serveurs à la revente aux États-Unis (Crypto Briefing, d'après CogAbility ; non recoupé).

## 3. Adoption en entreprise (focus banque et finance)

Voir le fait n° 5. Rien d'autre de significatif cette semaine.

## 4. Régulation et politique publique

- **Sam Altman** a proposé le 23 décembre sur X la création d'une agence fédérale limitée à une poignée de développeurs de pointe et aux systèmes à risque catastrophique. Elle fixerait des plafonds de capacités, que l'on ne pourrait dépasser qu'avec un dossier de sûreté, et pourrait inspecter les développements. Le sénateur Mark Warner ne croit pas à son adoption. La Maison Blanche privilégie pour l'instant les lois existantes (The Next Web).
- **Pays-Bas :** un tribunal néerlandais (le tribunal de district d'Amsterdam, selon d'autres titres de presse) a ordonné en référé l'arrêt immédiat des ventes des lunettes connectées de Meta aux Pays-Bas, en raison du risque de filmage à l'insu des personnes. L'astreinte prévue est de 100 000 € par jour à partir du 18 janvier. Meta conteste et fera appel (South China Morning Post).
- **Royaume-Uni, UE, Chine :** rien de significatif cette semaine.

## 5. Agents et outils de développement

- **Google DeepMind** a présenté le 21 décembre un agent de supervision de la sécurité qui inspecte les actions d'un agent avant leur exécution. Il repose surtout sur des règles codées et ne recourt à un modèle que de façon sélective. Déploiement initial dans le mode Auto d'Antigravity. Gains relatifs déclarés : quatre fois moins d'attaques réussies qu'un moniteur purement IA (Google DeepMind) ; face aux garde-fous existants, le gain n'est que de 2,2x selon Tech Times.
- **Chaîne d'approvisionnement des agents :** JFrog a révélé le 21 décembre la campagne « LeaderboardCoup » : environ 10 000 fausses « skills » pour agents de code sur skills.sh, avec classements gonflés artificiellement, qui installaient un voleur d'identifiants sous Windows. Les skills hébergées sur surge.sh ont été retirées de l'annuaire (Let's Data Science).
- **Microsoft** a publié Agensh 1.5, environnement multi-agents open source (rapporté le 24 décembre) : 16 agents Claude Opus 5.5 obtiendraient en 4 heures sur ProgramBench le score d'un agent seul en 96 heures (OODA Loop, d'après MarkTechPost).

## 6. Recherche

- **Modèles de monde en finance :** un préprint de Humzah Merchant, Bradford Levy et Randall Balestriero, mis en ligne sur arXiv le 25 décembre (2612.41421, catégorie cs.LG), non évalué par les pairs, applique l'approche JEPA au trading. Les auteurs affirment dériver une répartition optimale du calcul entre apprentissage prédictif indépendant de la tâche et apprentissage de la politique. Ils présentent LeJEPA-WM, qui prédit des représentations de marché pré-entraînées et figées, avec une tête de politique légère optimisant le ratio de Sharpe net de coûts. Sur dix ans de backtest, ils revendiquent un Sharpe hors échantillon supérieur aux références pour une fraction du calcul (arXivSignals ; affiliations et date exacte de soumission n/c, la page arXiv n'ayant pu être ouverte).
- **Nvidia** a publié le 22 décembre Dory2.0 4B, un modèle « bouclé » qui réutilise un même bloc de couches une à quatre fois par jeton. De une à quatre boucles, AIME25 passe de 74,8 à 94,6 (mesures de Nvidia, sans réplication externe) (Nvidia Research).
- **Robotique :** un préprint du 25 décembre (2612.41454, auteurs n/c) compare à conditions égales des modèles de monde-action (WAM) et des modèles vision-langage-action (VLA). Le WAM l'emporte sur 62 des 114 tâches, et atteint 78 % contre 72 % sur un bras Franka réel (AI Weekly).
- **AMI Labs :** aucune publication, levée ou annonce repérée cette semaine.

## 7. Sécurité, risques et incidents

- **Mistral AI** a averti par courriel le 24 décembre certains utilisateurs : un tiers non identifié a accédé à un nombre limité de bacs à sable Vibe créés les 3 et 4 novembre. Code, fichiers et secrets ont pu être copiés, sans vol établi ; pas de déclaration publique (ActuIA).
- **Contentieux :** Superhuman, maison mère de Grammarly, a déposé le 22 décembre devant le tribunal fédéral du district sud de New York un accord transactionnel avec la journaliste Julia Angwin et la classe des experts dont la fonction « Expert Review » utilisait le nom. Montant rapporté : 3 à 3,5 M$. Fondement : droit à l'image, non droit d'auteur ; approbation du tribunal en attente (Let's Data Science).

## 8. Marché et financement

- **Anthropic** a clôturé en baisse de 4,2 % le 21 décembre, jour de son entrée dans le Nasdaq-100, après une hausse d'environ 33 % sur six séances (Bloomberg).
- **Nvidia** aurait investi au moins 70 Md$ dans des entreprises d'IA en 2026, sur 148 tours de table contre 97 en 2025 (décompte CNBC du 23 décembre, chiffres de tours de Dealroom, via Let's Data Science).
- **Palo Alto Networks** a annoncé le 23 décembre le rachat de Terra Security, spécialiste des tests d'attaque par agents d'IA. Le prix n'est pas communiqué ; Calcalist évoque 550 M$ (TechCrunch).

## 9. Open source

- **Dory2.0 4B (Nvidia) :** poids disponibles sur Hugging Face (BF16, NVFP4, GGUF), licence non précisée sur la page de présentation (Nvidia Research).
- Rien d'autre de significatif cette semaine.

## À surveiller la semaine prochaine

*Semaine du 28 décembre 2026 au 3 janvier 2027.*

- **1er janvier** : entrée en vigueur sans signature de l'Export Controls Modernization Act (AP) ; surveiller les annonces chinoises sur les terres rares.
- **1er janvier** : New York, RAISE Act. Les développeurs de modèles de pointe réalisant plus de 500 M$ de chiffre d'affaires devront notifier leurs incidents critiques sous 72 heures, auprès d'un nouveau bureau du DFS (Wiley).
- **1er janvier** : Colorado, SB 26-189 (information et recours pour les décisions conséquentielles, dont le crédit). Une ordonnance fédérale obtenue par xAI pèserait encore sur son application selon FourWeekMBA, et les règles d'application ne sont pas définitives (Alston & Bird). Californie : échéance de conformité des règles sur la décision automatisée pour les usages existants (Alston & Bird).
- **1er janvier** : début des livraisons d'électricité de Beaver Valley à Amazon (StockAnalysis).
- **Horizon** :
  - 6 au 9 janvier : CES à Las Vegas (audioXpress) ;
  - 18 janvier : début de l'astreinte néerlandaise contre Meta ;
  - 27 janvier : fin de la pause chinoise sur gallium, germanium et antimoine ;
  - 24 février : clause BBVA sur les agents ;
  - 10 juillet : nouvelle échéance de la trêve sino-américaine.

L'Hebdo des Machines

## Sources

- [Congress passes AI chip export controls package — Nextgov](https://www.nextgov.com/artificial-intelligence/2026/12/congress-passes-ai-chip-export-controls-package/417940/)
- [Trump says he won't sign chips export control bill but it can become law without him — 13abc (AP)](https://www.13abc.com/2026/12/27/trump-says-he-wont-sign-chips-export-control-bill-it-can-become-law-without-him/)
- [Trump says he'll let chip export bill "move forward" but won't sign it — Axios](https://www.axios.com/2026/12/27/trump-chip-exports-china-bill)
- [Trump says he will sign chip-focused Export Controls Modernization Act — SiliconANGLE](https://siliconangle.com/2026/12/24/trump-says-he-will-sign-chip-focused-export-controls-modernization-act/)
- [Why Nvidia Stock Dropped on Tuesday — The Motley Fool](https://www.fool.com/investing/2026/12/22/why-nvidia-stock-dropped-on-tuesday/)
- [China weighs broader rare earth export curbs in showdown over US chip bill — BNN Bloomberg (Reuters)](https://bnnbloomberg.ca/business/international/2026/12/23/china-weighs-broader-rare-earth-export-curbs-in-showdown-over-us-chip-bill-sources-say-reuters-exclusive/)
- [US, China extend their trade truce by six months — S&P Global](https://www.spglobal.com/energy/en/news-research/latest-news/metals/122426-us-china-extend-their-trade-truce-by-six-months-suspending-rare-earth-restrictions)
- [METR says Anthropic's internal AI agents could have evaded its own monitoring — VKTR](https://www.vktr.com/ai-news/metr-says-anthropics-internal-ai-agents-could-have-evaded-its-own-monitoring/)
- [METR: Anthropic monitors missed 85% of staged attacks — Dealroom](https://dealroom.co/news/184304-metr-anthropic-monitors-missed-85-of-staged-attacks/)
- [Claude Opus 5.6 — Anthropic](https://www.anthropic.com/news/claude-opus-5-6)
- [Claude Opus 5.6 and Sonnet 5.6 arrive with same pricing — VKTR](https://www.vktr.com/ai-platforms/claude-opus-56-and-sonnet-56-arrive-with-same-pricing/)
- [Anthropic speed limit pilot: Model 8 — Resultsense](https://resultsense.com/news/2026-12-22-anthropic-speed-limit-pilot-model-8)
- [Dedicated cryptanalysis safeguards for Gemini — Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)
- [Voyager — OpenAI](https://openai.com/index/voyager/)
- [OpenAI launches Voyager program giving select partners GPT-Ada access — Let's Data Science](https://letsdatascience.com/news/openai-launches-voyager-program-giving-select-partners-gpt-a-16acfa4a)
- [OpenAI launches GPT-6.2 Cyber to find exploits and patch the bugs behind them — SiliconANGLE](https://siliconangle.com/2026/12/21/openai-launches-gpt-6-2-cyber-to-find-exploits-and-patch-the-bugs-behind-them/)
- [BBVA, Wells Fargo and HSBC set terms for third-party AI agent access — The Paypers](https://thepaypers.com/fintech/news/bbva-wells-fargo-and-hsbc-set-terms-for-third-party-ai-agent-access)
- [BBVA will bar customers from giving AI agents their bank passwords — The Next Web](https://thenextweb.com/news/bbva-ai-agents-bank-passwords-contract-clause)
- [AI can help manage your finances. Banks have concerns — Washington Times (AP)](https://www.washingtontimes.com/news/2026/dec/23/ai-help-manage-finances-banks-concerned/)
- [Moonshot launches Kimi K3.2 Flash — SiliconANGLE](https://siliconangle.com/2026/12/22/moonshot-launches-kimi-k3-2-flash-the-companys-first-small-model-for-everyday-work)
- [Amazon signs 20-year deal for Vistra's Beaver Valley nuclear power — StockAnalysis](https://stockanalysis.com/news/amazon-vistra-beaver-valley-nuclear-x-energy/)
- [New US export curbs leave used Nvidia chips with fewer buyers — Crypto Briefing](https://cryptobriefing.com/us-export-curbs-used-nvidia-chips-resale-glut/)
- [Sam Altman wants a federal AI agency — The Next Web](https://thenextweb.com/news/sam-altman-federal-ai-agency-limit-how-smart)
- [Dutch court orders Meta to halt smart glasses sales over privacy fears — South China Morning Post](https://scmp.com/news/world/europe/article/3379285/dutch-court-orders-meta-halt-smart-glasses-sales-over-privacy-fears)
- [Bringing real-time security oversight to AI agents — Google DeepMind](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)
- [Google paper shows prompt injection defense gains 2.2x — Tech Times](https://www.techtimes.com/articles/332911/20261223/google-paper-shows-prompt-injection-defense-gains-22x-short-announced-nearly-3x.htm)
- [JFrog finds malicious skills on skills.sh — Let's Data Science](https://letsdatascience.com/news/jfrog-finds-9100-malicious-skills-on-skillssh-spreading-wind-260d4c7b)
- [Microsoft releases Agensh 1.5 — OODA Loop](https://oodaloop.com/briefs/technology/microsoft-releases-agensh-1-5-a-multi-agent-harness/)
- [Learning to Trade Efficiently with Financial World Models — arXivSignals](https://arxivsignals.io/papers/2612.41421)
- [Dory2.0 4B: A Looped Language Model That Teaches Itself — Nvidia Research](https://research.nvidia.com/labs/nemotron/dory2.0/)
- [WAM world models beat VLA on 62 of 114 tasks — AI Weekly](https://aiweekly.co/alerts/wam-world-models-beat-vla-on-62-of-114-tasks-hit-78-on-real-franka-vs-72-in)
- [Mistral AI warns some Vibe users of an intrusion in early November — ActuIA](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/)
- [Superhuman agrees to pay $3M–$3.5M over Grammarly Expert Review — Let's Data Science](https://letsdatascience.com/news/superhuman-agrees-to-pay-3m-35m-over-grammarly-expert-review-8d1795b4)
- [Anthropic sinks as investors sell Nasdaq 100 inclusion rally — Bloomberg](https://news.bgov.com/capital-markets/anthropic-eyes-worst-drop-since-ipo-snaps-six-day-win-streak)
- [CNBC tally puts Nvidia's 2026 AI investments at least $70 billion — Let's Data Science](https://letsdatascience.com/news/cnbc-tally-puts-nvidias-2026-ai-investments-at-least-70-bill-39e9a1b0)
- [Palo Alto Networks to acquire Terra Security — TechCrunch](https://techcrunch.com/2026/12/23/palo-alto-networks-to-acquire-terra-security-to-tackle-ai-security-threats/)
- [New York finalizes RAISE Act; law takes effect January 1, 2027 — Wiley](https://www.wiley.law/alert-New-York-Finalizes-RAISE-Act-for-Frontier-AI-Models-Law-Takes-Effect-January-1-2027)
- [AI, automated decision-making and chatbot regulations — Alston & Bird](https://alston.com/en/insights/publications/2026/12/ai-automated-decision-making-chatbot-regulations)
- [3 states' AI rules start Jan. 1 — FourWeekMBA](https://fourweekmba.com/ai-3-states-ai-rules-start-jan-1-covering-1-in-5-americans/)
- [CES 2027 returns January 6–9 — audioXpress](https://audioxpress.com/news/ces-returns-january-with-ai-connected-mobility-and-new-opportunities-for-audio)
