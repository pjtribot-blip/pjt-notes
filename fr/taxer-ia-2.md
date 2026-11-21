---
title: "Taxer l'IA : les pistes pragmatiques et pourquoi elles échouent"
subtitle: "Deuxième volet d'une série de trois. Sur les mécanismes fiscaux que les gouvernements envisagent réellement — abonnement, compute, API, données d'entraînement, datacenters — et pourquoi ils butent tous sur la même complexité."
slug: taxer-ia-2
date: "12 août 2026"
number: 44
lang: fr
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#taxer-ia-2
license: CC-BY-4.0
---

# Taxer l'IA : les pistes pragmatiques et pourquoi elles échouent

*Deuxième volet d'une série de trois. Sur les mécanismes fiscaux que les gouvernements envisagent réellement — abonnement, compute, API, données d'entraînement, datacenters — et pourquoi ils butent tous sur la même complexité.*

*Ce texte est le deuxième d'une série de trois. Le premier — « [Taxer l'IA : une question juste, une réponse impossible](#taxer-ia-1) » — posait le problème de fond : la question de la propriété du dividende de l'IA est légitime, mais les mécanismes classiques de redistribution s'y brisent. Le troisième — « [Les nouvelles Compagnies des Indes et le retour des cowboys](#taxer-ia-3) » — élargira la question à sa dimension géopolitique.*

Ce second article examine les pistes dites pragmatiques, celles que les gouvernements et les institutions internationales envisagent réellement. Elles sont moins ambitieuses. Elles sont aussi moins impossibles. Mais elles butent toutes sur la même complexité fondamentale : l'IA ne ressemble à rien de ce qu'on a taxé avant.

C'est déjà fait. Les abonnements aux plateformes d'IA — ChatGPT Plus, Claude Pro, Gemini Advanced, Copilot — sont soumis à la TVA au taux local depuis les règles TVA-MOSS/OSS de l'UE[1](#note-taxer2-1). On pourrait imaginer ajouter une surtaxe spécifique sur les abonnements IA, particuliers et professionnels confondus. Mais qu'elle soit générale ou spécifique, la taxe reste calée sur le prix de l'abonnement — 20 euros pour Claude Pro, 100 à 200 euros pour Claude Max, plusieurs centaines d'euros par mois pour un opérateur augmenté qui cumule Claude, ChatGPT et accès API. La valeur économique qu'il en tire peut être dix, cent, mille fois supérieure. Même à l'échelle d'une grande entreprise, le nombre linéaire d'abonnements n'a aucun lien avec la productivité qui en découle : une société qui distribue 500 licences Claude à ses juristes ne paye pas plus parce que ces juristes traitent chacun cinq fois plus de dossiers, elle paye pour 500 accès à un outil.

Taxer l'abonnement, c'est taxer l'accès à l'outil, pas la valeur produite — comme si l'on taxait le prix d'une perceuse plutôt que la valeur des maisons qu'elle contribue à construire. C'est exactement, du reste, ce que fait la Wallonie avec le précompte immobilier sur le matériel et l'outillage ou la taxe communale sur la force motrice — des taxes patrimoniales sur l'outil, calées sur la puissance installée ou la valeur d'achat, jamais sur la valeur produite en aval. Un précédent qui confirme la ligne d'échec plutôt qu'il ne l'infirme. Et une fraction croissante de l'usage professionnel passe de toute façon par des API, qui appellent leur propre démonstration.

C'est précisément là que toute tentative de taxation proportionnelle à la valeur produite devient techniquement insoluble dans l'état actuel des outils.

Un workflow professionnel réel en 2026 ressemble à ceci : on utilise un modèle chinois léger — Qwen, DeepSeek — pour les tâches de traitement de données massif à bas coût, un modèle intermédiaire pour la structuration et la synthèse, et un modèle frontier — Claude Opus, GPT-5, Fable — pour les tâches à haute valeur ajoutée nécessitant le meilleur raisonnement disponible. Chaque étape du workflow mobilise un outil différent, souvent d'une entreprise différente, dans une juridiction différente.

Comment attribuer la valeur finale à chacun des contributeurs de ce pipeline ? Si le résultat est un rapport stratégique qui permet à une entreprise de prendre une décision valant dix millions d'euros, quelle fraction de cette valeur est attribuable au modèle chinois qui a traité les données brutes, quelle fraction au modèle intermédiaire qui a structuré l'analyse, quelle fraction au modèle frontier qui a produit la synthèse finale, et quelle fraction à l'humain qui a formulé les questions et validé les résultats ?

Il n'existe pas de méthode d'attribution de la valeur dans un pipeline multi-agents qui soit à la fois juste, mesurable et non manipulable. Chaque acteur du pipeline a intérêt à minimiser sa contribution déclarée pour minimiser sa charge fiscale. L'humain au bout de la chaîne a intérêt à maximiser sa contribution déclarée pour justifier la valeur ajoutée humaine. Le résultat serait une comptabilité de la contribution IA aussi fiable que les prix de transfert intra-groupe dans la fiscalité internationale — c'est-à-dire un terrain de jeu pour les optimiseurs fiscaux.

Une approche différente consiste à taxer non pas la valeur produite mais les ressources consommées — le compute, mesuré en heures de GPU ou en tokens traités. C'est mesurable, traçable, et difficile à délocaliser entièrement puisque les datacenters ont une localisation physique.

Cette piste est sérieusement discutée dans les milieux de la politique technologique. Elle a l'avantage de la simplicité : on taxe l'infrastructure, pas l'usage. Les grandes entreprises de cloud — AWS, Azure, Google Cloud — qui hébergent les modèles sont des entités identifiables avec des revenus déclarés.

Mais elle se heurte à deux problèmes. Le premier est la délocalisation des datacenters vers des juridictions non taxantes — ce qui est déjà en cours, les Émirats, Singapour et certains États américains se livrant une concurrence féroce pour attirer les infrastructures de calcul. Le second est l'effet d'efficacité : les modèles deviennent exponentiellement plus efficaces en compute pour une performance donnée. DeepSeek a montré début 2025 qu'on pouvait obtenir des performances comparables aux meilleurs modèles américains avec dix fois moins de compute[2](#note-taxer2-2). Taxer le compute, c'est taxer une ressource dont le coût par unité de valeur produite s'effondre — le rendement fiscal décroît mécaniquement à mesure que l'efficacité des modèles augmente.

Les abonnements grand public — Claude Pro, ChatGPT Plus — ne représentent qu'une fraction marginale du chiffre d'affaires des entreprises d'IA. L'essentiel de la valeur économique réelle passe par les API : les entreprises qui intègrent les modèles dans leurs produits, leurs workflows, leurs systèmes de production. C'est là que se joue le vrai marché. Taxer les API plutôt que les abonnements semble donc plus cohérent avec la réalité des flux de valeur.

La piste a des avantages apparents. La facturation API est traçable — chaque appel est enregistré, horodaté, associé à une clé d'identification. Le volume est mesurable en tokens consommés. Et les entreprises qui utilisent les API sont des entités légales identifiables, contrairement aux utilisateurs individuels.

Elle est même, intellectuellement, la piste la plus cohérente. Contrairement à la TVA sur l'abonnement, calée sur un prix d'accès fixe, la facturation API est proportionnelle au trafic — plus une entreprise sollicite l'API, plus elle produit de valeur en aval, et plus elle paye. Le lien entre consommation de la ressource et création de valeur est imparfait mais réel : c'est la moins mauvaise approximation dont disposent aujourd'hui les fiscalistes pour capter la valeur d'usage.

Mais trois problèmes la rendent aussi illusoire que les précédentes.

Le premier est la cascade d'intermédiaires. Entre OpenAI et l'utilisateur final, il peut y avoir trois ou quatre couches : un revendeur d'API, une plateforme SaaS qui intègre le modèle, une agence qui déploie la solution, et l'entreprise cliente. Chaque couche peut être domiciliée dans une juridiction différente. Taxer l'émetteur de l'API — américain ou chinois — revient à lui permettre de répercuter le coût sur le prix, pénalisant tous les utilisateurs européens. Taxer le consommateur final européen pénalise les entreprises européennes face à leurs concurrentes mondiales qui ne paient pas la même taxe.

Le deuxième est la substituabilité immédiate. Si l'API d'OpenAI est taxée en Europe, rien n'empêche une entreprise de basculer vers une API chinoise non taxée — DeepSeek, Qwen — pour les tâches où la différence de qualité est acceptable. La taxe déplace l'usage vers les concurrents non taxés plutôt que de capturer la valeur. Elle accélère précisément la dépendance aux modèles chinois que les gouvernements européens prétendent vouloir éviter.

Le troisième est le routage technique. Une entreprise qui veut éviter la taxe peut faire transiter ses appels API par une entité domiciliée hors de la juridiction taxante. C'est trivial à implémenter — une ligne de code change l'endpoint. La taxe sur l'API est contournable en quelques heures par n'importe quel développeur un peu motivé.

Une troisième approche consiste à remonter à la source : taxer non pas l'usage de l'IA mais l'entraînement des modèles sur des données produites par des humains. C'est la logique des procès intentés par les éditeurs de presse, les auteurs et les artistes contre OpenAI, Anthropic et Google — l'idée que l'utilisation de leurs œuvres sans consentement ni rémunération constitue une violation de droits qui doit être compensée.

Cette piste est la plus cohérente avec la logique du dividende collectif. Si la valeur des modèles vient en partie des données sur lesquelles ils ont été entraînés, ceux qui ont produit ces données ont un droit sur une fraction de cette valeur. C'est le principe des droits voisins, étendu à l'IA.

Le problème est double. D'abord, l'entraînement est un processus irréversible : les modèles déjà entraînés ne peuvent pas être « désappris » de données spécifiques. La compensation ne peut être que prospective — elle ne récupère pas la valeur déjà captée. Ensuite, la mesure de la contribution d'une œuvre spécifique à un modèle entraîné sur des milliards de documents est techniquement non résolue. Comment quantifier ce que Proust a apporté à GPT-4 ? La réponse honnête est qu'on ne sait pas, et que toute méthode d'attribution serait arbitraire.

Il y a une dimension que toutes les pistes de taxation ignorent : l'infrastructure de l'IA est conçue structurellement pour être apatride. Non pas par intention malveillante, mais par logique d'optimisation technique et économique.

Quand un prompt est envoyé depuis Bruxelles, le token est traité sur un serveur qui peut être en Irlande, en Virginie ou en Oregon selon la charge du réseau à cet instant. La réponse est générée là où le compute est disponible et le moins cher à cette milliseconde précise. La valeur est créée nulle part et partout simultanément. Taxer au token suppose de répondre à trois questions sans réponse satisfaisante : dans quelle juridiction le token est-il produit — là où est le serveur, là où est l'utilisateur, là où est le siège de l'entreprise, là où est domiciliée l'entité qui facture l'API ? Quel est le taux applicable quand le même token traverse trois juridictions en quelques millisecondes ? Et comment empêche-t-on l'entreprise de router ses tokens vers la juridiction la moins taxante — ce qui est techniquement trivial à implémenter ?

La taxe sur les datacenters est en théorie la piste la plus solide : un datacenter est physique, difficile à déplacer rapidement, visible. Mais le précédent GAFAM dit tout sur ce qui va se passer. Apple a payé pendant des années un taux effectif d'imposition inférieur à 1 % en Europe grâce à ses structures irlandaises[3](#note-taxer2-3).

Le cas est encore plus parlant en Belgique. Google a implanté à Saint-Ghislain, près de Mons, son premier datacenter hors des États-Unis en 2007. Sa filiale belge, Crystal Computing, dégageait en 2011 un chiffre d'affaires de 107 millions d'euros facturé à sa maison mère Google Irlande, pour un bénéfice de 8,6 millions et un impôt effectivement payé en Belgique de zéro euro, grâce notamment au mécanisme belge des intérêts notionnels[4](#note-taxer2-4). Le site a depuis pris une ampleur considérable — Crystal Computing dépasse les 773 millions d'euros de chiffre d'affaires en 2023, et Google a annoncé en octobre 2025 un investissement supplémentaire de 5 milliards d'euros pour l'infrastructure IA sur 2026-2027[5](#note-taxer2-5). La visibilité fiscale du site n'a jamais suivi son ampleur physique.

L'Union européenne a mis plus de dix ans à obtenir un accord multilatéral sur un taux minimum global de 15 % — qui reste en deçà de ce que paient les PME européennes[6](#note-taxer2-6). Et pour les datacenters spécifiquement, la concurrence intra-européenne est déjà à l'œuvre : l'Irlande, les pays nordiques, les Pays-Bas se livrent une guerre silencieuse pour attirer les infrastructures avec des conditions fiscales et énergétiques favorables. Chaque État a intérêt individuellement à offrir des conditions avantageuses. Le résultat collectif est une course vers le bas.

Mais la trajectoire la plus radicale n'est pas la délocalisation vers une juridiction favorable — c'est la sortie pure et simple de toute juridiction.

Des projets de datacenters sous-marins ont déjà été expérimentés. Microsoft a immergé un prototype au large des côtes écossaises entre 2018 et 2020 — le projet Natick — avec des résultats techniques remarquables : le refroidissement naturel par l'eau de mer élimine 30 à 40 % de la consommation électrique d'un datacenter terrestre, la fiabilité est supérieure (défaillance divisée par huit selon Microsoft), et le foncier en eaux internationales ne coûte rien. Microsoft a finalement arrêté le programme en 2024, jugeant le modèle non scalable pour les demandes cloud/IA actuelles[7](#note-taxer2-7). Mais la Chine a repris le flambeau à l'échelle commerciale : la société Highlander a déployé en 2024 un datacenter sous-marin de 1 433 tonnes au large de l'île de Hainan[8](#note-taxer2-8). L'idée n'est pas morte, elle a changé de mains.

Le projet de datacenters orbitaux est encore plus radical. En orbite basse, l'énergie solaire est disponible en continu sans les cycles jour/nuit terrestres — un panneau solaire en orbite capte environ huit fois plus d'énergie qu'au sol. Le refroidissement est assuré par le vide spatial. La connectivité est mondiale par définition grâce à des constellations comme Starlink. Et l'infrastructure est littéralement hors de portée de tout État terrestre.

Ceux qui qualifient ces projets de science-fiction devraient se souvenir de ce qu'on disait il y a quinze ans de la récupération d'étages orbitaux — impossible techniquement, pour la quasi-totalité de la communauté aérospatiale institutionnelle. Résultat : SpaceX lance aujourd'hui plus de charges utiles en une semaine qu'Arianespace en une année. Les premiers essais de datacenters sous-marins et orbitaux pourront être des catastrophes. On rira. Et puis ça marchera.

Elles taxent toutes une approximation de la valeur, non la valeur elle-même. L'abonnement est une approximation de l'usage. Le compute est une approximation de la puissance déployée. Les droits sur les données sont une approximation de la contribution au modèle. Aucune ne capture la valeur économique réelle créée par l'IA dans un workflow professionnel, qui est diffuse, contextuelle, non linéaire et souvent invisible dans les statistiques conventionnelles.

Et toutes partagent la même vulnérabilité fondamentale : elles peuvent être contournées par la fragmentation géographique et organisationnelle que l'IA elle-même rend possible. Un workflow distribué entre des modèles de plusieurs nationalités, orchestré par une entreprise liquide domiciliée dans une juridiction favorable, utilisant des API facturées à des entités intermédiaires — c'est le schéma d'optimisation fiscale du XXIe siècle, et il est accessible à n'importe quelle PME un peu avisée, pas seulement aux multinationales.

Il n'existe pas de mécanisme de taxation de l'IA qui soit à la fois juste, mesurable, non contournable et politiquement faisable dans le cadre des États-nations existants. Cette conclusion n'est pas un argument contre la redistribution — c'est un argument contre l'illusion que la redistribution peut se faire par les outils fiscaux habituels appliqués à un objet radicalement nouveau.

Ce qui reste disponible, ce n'est pas un mécanisme fiscal — c'est la politique, au sens le plus exigeant du terme : décider collectivement ce qu'on veut construire, avec quelles ressources, pour qui. Et cette décision-là ne peut pas être déléguée à un algorithme de taxation.

*Ce texte est le deuxième d'une série de trois. Le troisième — « [Les nouvelles Compagnies des Indes et le retour des cowboys](#taxer-ia-3) » — élargit la question à sa dimension géopolitique : les entités technologiques extraterritoriales, ces nouveaux acteurs qui exercent le pouvoir d'un État sans en avoir les obligations.*

*Ce texte a été élaboré selon la méthode décrite dans « [Je travaille avec l'IA. Je le revendique.](#travailler-avec-ia) », publié en même temps sur ce site.*
