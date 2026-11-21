---
title: "La sûreté sans l’avion"
subtitle: "Anatomie du rapport français sur l’alignement de l’IA"
slug: surete-sans-avion
date: "1er octobre 2026"
number: 60
lang: fr
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#surete-sans-avion
license: CC-BY-4.0
---

# La sûreté sans l’avion

*Anatomie du rapport français sur l’alignement de l’IA*

Le 29 juillet 2026, la sénatrice de l’Aube Vanina Paoli-Gagin a remis au Premier ministre le rapport de la mission parlementaire sur l’alignement des systèmes d’intelligence artificielle, commandée par décret le 27 février. Le document compte 125 pages, 40 recommandations regroupées en dix priorités, plus d’une centaine de personnes entendues et seize contributions écrites. Son sous-titre affiche l’ambition : *Pour une filière française — et européenne — de l’IA alignée*.

Le résumé exécutif condense la thèse en une phrase : il s’agit de faire en sorte que « l’alignement devienne aux SIA ce que la sûreté a été à l’aéronautique : une exigence transformée en standard de puissance industrielle exporté dans le monde entier ». La comparaison mérite d’être prise au sérieux, car elle contient, sans le savoir, la réfutation du rapport entier.

## La sûreté est née des avions

La sûreté aéronautique n’a jamais précédé l’aéronautique. Elle est née dans les bureaux d’études qui construisaient les appareils, des accidents qu’ils ont subis et des enquêtes qu’ils ont menées. Les normes de certification logicielle invoquées par le rapport lui-même — la DO-178C pour l’avionique — ont été écrites par et pour des industriels qui faisaient voler des machines. La norme est venue de la production, puis s’est exportée avec elle. Des dizaines d’autorités nationales valident aujourd’hui des appareils qu’elles seraient incapables de concevoir ; mais aucun pays n’a jamais imposé au monde une norme de certification pour des avions qu’il ne savait pas construire. C’est pourtant l’ambition affichée du rapport : un « standard exporté dans le monde entier ».

Le rapport propose l’opération inverse : produire la norme sans produire l’objet. L’alignement, au sens technique du terme, se fait dans les laboratoires qui conduisent l’entraînement et le post-entraînement des modèles de frontière — à San Francisco, à Hangzhou, à Pékin. La France compte un acteur réel, Mistral, qui entraîne ses propres modèles ; aucun d’eux ne figure parmi ceux qui fixent la frontière, et le rapport lui-même range Mistral parmi les composants d’une offre commerciale groupée à vendre sous « bannière unifiée » (recommandation n° 33), non parmi les lieux où l’alignement se fabrique. Le texte organise donc l’évaluation, la certification et l’audit de systèmes conçus ailleurs, et appelle cela une filière.

La recommandation n° 1 en donne le nom sans détour : il s’agit de faire émerger une « filière de l’AaaS (Alignement [*sic*] as a Service) ». Le projet industriel se résume à la vente de conformité.

## Le vrai modèle : le RGPD

La comparaison aéronautique est un ornement. Le modèle réel du rapport est ailleurs, et il est européen : c’est le RGPD. L’argument est connu — l’Europe ne produit pas les plateformes, mais elle a exporté sa norme ; le monde entier s’est aligné sur le règlement de 2016. Le rapport le cite d’ailleurs explicitement comme matrice de sa notification d’incident sous 72 heures.

Le précédent mérite d’être examiné jusqu’au bout. Le RGPD a exporté une contrainte, pas une industrie. Il n’a fait émerger aucun nuage informatique européen, aucune plateforme, aucun moteur de recherche. Les travaux empiriques publiés depuis 2018 ont mesuré l’effet inverse de celui qui était promis : une concentration accrue du marché au profit des acteurs capables d’absorber le coût de la conformité, au premier rang desquels Google. Une norme exigeante sans base productive ne protège pas le marché européen : elle sanctuarise ceux qui ont les moyens de s’y plier.

Le rapport propose de rejouer exactement cette séquence, avec un étage supplémentaire. Là où le RGPD encadrait des usages de données, l’alignement prétend encadrer le comportement de modèles dont l’État évaluateur ne maîtrise ni la conception, ni l’entraînement, ni l’infrastructure.

## Qui parle

La liste des personnes entendues, publiée en fin de volume, explique la forme du résultat mieux que le corps du texte.

On y trouve d’abord l’appareil de sécurité nationale : le SGDSN, Viginum, l’ANSSI, la DGA, l’Agence ministérielle pour l’IA de défense. Puis l’appareil de contrôle et de normalisation : la DGCCRF, la CNIL, l’Arcom, l’AMF, le Laboratoire national de métrologie et d’essais, l’AFNOR dans ses deux branches, les commissaires aux comptes. Puis les comités d’éthique, le Conseil de l’IA et du numérique, les organismes publics de recherche représentés par leurs directions. Vingt et une des personnes entendues occupent des fonctions d’affaires publiques, de relations institutionnelles ou de communication, dont douze côté entreprises : Google, OpenAI, Nvidia, IBM, Airbus, EDF ou OVH ont délégué ceux dont le métier est de parler à l’État, rarement ceux qui construisent les produits. Mistral est représenté par son vice-président des opérations scientifiques et deux chargés d’affaires publiques. La seule séance de travail tenue hors de Paris, au Parlement européen le 23 mars 2026, a été organisée par SaferAI, organisation non gouvernementale spécialisée dans la sûreté de l’IA, sur le thème des « moonshots » de l’IA sûre — thème que reprend la recommandation n° 2.

Ce qui manque est plus instructif encore. Aucun enseignant du primaire ou du secondaire. Aucun représentant des usagers, aucun syndicat. Les administrations qui déploient déjà l’IA — la DGFiP, la Dinum — sont entendues par leurs directions de projet, jamais par les agents qui s’en servent. Les entreprises entendues sont des fournisseurs, non des utilisatrices. Les sciences humaines sont représentées par la philosophie, la psychiatrie, les neurosciences cognitives, les sciences de l’éducation et le droit ; l’économie, par une seule spécialiste de la concurrence ; la sociologie du travail, par personne.

Un dispositif de consultation construit de cette manière ne peut produire qu’une chose : l’inventaire des missions que chaque institution auditionnée se sent légitime à revendiquer.

## L’inventaire des guichets

Vingt-deux des quarante recommandations ont pour objet principal l’évaluation, de la certification, de la notation, de l’audit, de l’assurance ou la normalisation¹ : définition juridique de « l’incident d’alignement », assurance obligatoire à primes modulées, notations publiques « à l’image de la notation financière », organismes notifiés accrédités par le Cofrac, liste noire des fournisseurs non coopératifs sur le modèle du Groupe d’action financière, référents éthiques dans les ministères et les collectivités. L’Institut national pour l’évaluation et la sécurité de l’IA (Inesia) recevrait un statut propre, un budget sanctuarisé et un secrétariat général rattaché au seul SGDSN ; la nouvelle Autorité nationale du numérique et de l’IA de l’État (Ariane), annoncée le 11 mai comme refonte de la Dinum, hériterait de la délibération éthique et de la sobriété numérique.

Rien n’est retiré. La recommandation n° 28 exige le maintien obligatoire, pour tout service public dématérialisé, d’un accompagnement par guichet, téléphone et courrier. Le principe d’un accès non numérique pour les publics fragiles est légitime ; c’est la parenthèse qui le suit qui change tout : « de qualité équivalente (y compris dans les délais de traitement) ». Exiger que le canal papier tienne les délais du canal outillé revient à interdire au second d’aller plus vite que le premier. Le rapport ne se contente pas d’ajouter ; il garantit que rien ne pourra être soustrait. Chaque institution entendue retrouve dans le texte une mission, un budget ou une norme à produire. La rente est distribuée entre les guichets avant que l’outil existe.

Les moyens chiffrés — 65 millions d’euros par an pour une agence européenne de recherche, 50 millions pour un institut européen d’évaluation, une cinquantaine pour la vérification formelle — sont à rapporter au modèle que le rapport cite lui-même : l’institut britannique, 240 millions de livres jusqu’en 2030, adossé à un plan national d’adoption de l’IA.

## L’aveu en incise

Une seule ligne du rapport touche à l’outillage des agents publics eux-mêmes. Les recommandations n° 15 et 25 proposent de mutualiser l’accès à des modèles de fondation auditables, notamment pour les petites collectivités, « sur le modèle de l’offre Albert de la Dinum une fois fiabilisée ».

Tout tient dans l’incise. L’outil public n’est pas opérationnel ; le rapport le sait, le note entre virgules, et passe à la certification. L’État qui se propose d’évaluer les systèmes les plus avancés du monde n’a pas encore fiabilisé l’assistant qu’il destine à ses propres agents.

Le même renversement traverse les recommandations consacrées aux usages : interdire ou restreindre l’usage du « je » par les systèmes d’IA (n° 5), faire de la sobriété et de « l’IA frugale » « l’axe différenciant de l’alignement » avec analyse de cycle de vie préalable à tout déploiement (n° 38), « accepter une moindre performance des modèles déployés dans l’éducation nationale pour restaurer la souveraineté cognitive » (n° 17). Deux souverainetés cognitives se croisent ici. Celle du rapport, empruntée à un ouvrage issu de l’Agence de l’innovation de défense, désigne la protection de l’individu contre l’outil. L’autre, structurelle et collective, désigne la maîtrise par une société de l’infrastructure qui produit et transmet sa connaissance — et se mesure à sa capacité à s’outiller². Le rapport ne règle pas la question de l’adoption : il en multiplie les conditions préalables.

## L’ordre inverse

D’autres États ont choisi l’ordre inverse. Le 28 août 2026, le ministère sud-coréen des Sciences et des TIC a désigné trois consortiums — SKT, KT, Kakao — pour opérer AI for All, un service national d’IA générative gratuit et ouvert à tout citoyen, avec 512 processeurs graphiques alloués dès cette année et une version d’essai prévue fin 2026. Le nom même du programme dit la doctrine : l’accès d’abord, la maîtrise par l’usage, l’encadrement ensuite. La Corée du Sud ne certifie pas ce qu’elle n’utilise pas ; elle déploie, puis elle apprend à régler.

La comparaison ne porte pas sur les moyens — la France et l’Europe n’en manquent pas — mais sur l’ordre des opérations. Séoul construit la route et y met des voitures ; Paris rédige le code de la route d’un pays où l’on ne conduit pas encore.

## Ce que le rapport décrit vraiment

Le rapport n’est pas mal fait. Il est documenté, sourcé, techniquement informé ; plusieurs de ses propositions — la portabilité contractuelle des données dans les marchés publics, l’accès des chercheurs aux modèles avant déploiement — sont sensées. Le problème n’est pas la qualité du travail. C’est l’objet sur lequel il porte.

Le texte s’ouvre sur La Boétie et la servitude volontaire, et convoque une « forêt intelligente » dont il faudrait faire la « (photo)synthèse ». Il se ferme sur une « coalition des alignés » qui incarnerait la « troisième voie des pays non-alignés » face à la trajectoire sino-américaine. Entre les deux, quarante recommandations décrivent avec minutie le dispositif de contrôle d’une industrie que le pays ne possède pas, rédigé à partir de la parole des institutions appelées à l’exercer.

La comparaison aéronautique, enfin, se retourne contre son auteur. Il n’existe pas de sûreté aérienne sans avions. Il n’existera pas d’alignement français sans modèles français — ni, avant cela, sans un État qui sait se servir de ceux des autres.

## Notes
