---
title: "L'Art déco, notice par notice"
subtitle: "Depuis octobre, je construis avec des agents un corpus ouvert de l'Art déco en Belgique et dans les Hauts-de-France : 1 905 bâtiments, chacun établi à partir d'une notice d'inventaire officielle. Ce qu'il contient, comment il est fait, ce que sa règle lui coûte, et ce qu'il a fini par rendre à ses propres sources."
slug: art-deco-belgique
date: "2 décembre 2026"
number: 85
lang: fr
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#art-deco-belgique
license: CC-BY-4.0
---

# L'Art déco, notice par notice

*Depuis octobre, je construis avec des agents un corpus ouvert de l'Art déco en Belgique et dans les Hauts-de-France : 1 905 bâtiments, chacun établi à partir d'une notice d'inventaire officielle. Ce qu'il contient, comment il est fait, ce que sa règle lui coûte, et ce qu'il a fini par rendre à ses propres sources.*

J'écris beaucoup ici sur ce que l'intelligence artificielle fait aux institutions culturelles, et assez peu sur ce que je construis moi-même avec elle. Ce texte répare en partie cet oubli. Il porte sur art-deco-belgique.be, le plus vaste des projets que je mène en ce moment. J'en ai parlé dans *La couche oubliée*, mais seulement sous un angle : ce qu'il montrait de la manière dont un agent lit, ou ne lit pas, une couche éditoriale signée. Je voudrais ici le présenter en entier : pourquoi il existe, ce qu'il contient, comment il est fabriqué, et ce que deux mois de travail ont appris.

## Un patrimoine sans adresse commune

L'Art déco belge est partout et nulle part. Partout, parce qu'il a façonné des quartiers entiers de Bruxelles, d'Anvers, de Gand ou de Courtrai dans les années 1920 et 1930. Nulle part, parce qu'il n'existe aucun endroit où il soit rassemblé. Il est documenté, et souvent très bien, mais dans trois inventaires régionaux qui ne se parlent pas : celui de la Région de Bruxelles-Capitale, celui d'Onroerend Erfgoed en Flandre, celui de l'Agence wallonne du patrimoine. Trois institutions, deux langues de rédaction, trois manières de dater, de nommer les styles et de relier un bâtiment à son architecte.

Pour un lecteur, cela veut dire qu'on ne peut pas répondre simplement à une question pourtant simple : où voir de l'Art déco à Charleroi, qu'a construit tel architecte, combien de maisons de 1930 subsistent à Forest ? Pour un agent, c'est pire. Interrogé sur l'Art déco belge, un modèle répond avec aisance, à partir de ce que le web lui a appris : quelques monuments célèbres, des attributions approximatives, des dates arrondies, et, comme je l'écrivais dans *Le patrimoine et la machine*, des images de façades qui n'ont jamais existé. Le savoir existe, mais il n'est pas là où les agents le cherchent.

Le projet est parti de ce constat. Il a commencé au printemps comme une carte ; il est devenu en octobre un corpus, avec une ambition plus précise : rassembler en un seul endroit ce que disent les inventaires officiels, sous une forme lisible à la fois par les humains et par les machines, et en répondre fiche par fiche.

## Ce que contient le corpus

Il compte aujourd'hui 1 905 bâtiments : 888 en Flandre, 860 à Bruxelles, 113 en Wallonie, et 44 dans les Hauts-de-France, ajoutés parce que la frontière n'en a jamais été une pour l'architecture du Nord. S'y ajoutent 1 037 architectes, ingénieurs, sculpteurs et entrepreneurs, 77 biographies et 102 parcours, le tout en français, en néerlandais et en anglais.

Les chiffres disent déjà quelque chose de l'Art déco belge, qui n'est pas celui des cartes postales. Anvers compte à elle seule 415 bâtiments, davantage que la commune de Bruxelles. Et sur les 1 905 fiches, 1 621 sont des immeubles résidentiels : des maisons de ville et des immeubles de rapport, construits pour la plupart entre 1925 et 1939, par des architectes dont beaucoup n'ont laissé de trace que dans les permis de bâtir et les notices d'inventaire. Les grands monuments existent, mais l'Art déco de ce pays est d'abord une affaire de rues.

Chaque fiche donne le nom du bâtiment, son adresse et sa position, son année, ses auteurs, son statut de protection vérifié sur le registre officiel, une description, la notice d'inventaire qui la fonde et un lien vers Wikidata. Les 1 905 bâtiments y sont tous reliés, souvent par des éléments que le projet a lui-même créés. Pour les photographies, la règle est simple : 741 fiches en ont une, toutes issues de Wikimedia Commons, sous licence libre et avec leur auteur. Les autres n'en ont pas. Je préfère une fiche sans image à une image qui ne montre pas le bâtiment, et je n'en produis pas.

Le site se parcourt comme une carte, fiche par fiche ou par parcours. Les parcours thématiques sont écrits et signés ; un générateur peut aussi composer un parcours sur mesure, à partir des fiches du corpus.

## Pour les humains et pour les agents

La moitié du travail ne se voit pas. Le corpus n'est pas seulement un site : c'est un jeu de données ouvert, sous licence CC BY 4.0. Il est publié en JSON, en GeoJSON et en CSV, avec un schéma versionné et un dictionnaire des champs. Il se lit aussi dans un fichier llms.txt, qui le décrit aux modèles de langage, et par un serveur MCP, inscrit au registre officiel du protocole, qu'un agent peut interroger directement pour chercher des bâtiments, en trouver autour d'un point ou compter par décennie. Chaque bâtiment, architecte et commune a une adresse stable. Le jeu de données est déposé sur Zenodo, avec un identifiant DOI ; quatre versions s'y sont succédé entre le 20 octobre et le 4 novembre.

C'est l'application, à une échelle plus grande, de ce que j'ai appelé un socle : une base que les agents peuvent consulter plutôt que deviner, et dont chaque affirmation renvoie à sa source. Le corpus a d'ailleurs une base sœur, consacrée à l'architecture des pays baltes et de la Finlande, construite selon la même méthode.

## Comment il est fait

Je ne l'ai pas rédigé seul. Il a été construit avec des agents, et c'est précisément pourquoi la méthode compte plus que tout le reste.

Chaque fiche part d'une notice officielle. Un agent la lit et rédige la fiche ; un second, qui ne connaît pas le premier jugement, la relit contre la notice ; les citations sont contrôlées mot pour mot. Un fait absent de la notice n'est écrit que si une autre source citée sur la fiche l'atteste. Les adresses sont vérifiées sur les registres officiels, les positions sur le contour des notices.

Cette méthode n'est pas née parfaite. Le 14 octobre, j'ai fait comparer cinquante fiches tirées au hasard à leur source par un vérificateur qui ne connaissait pas la méthode : vingt-trois étaient conformes, vingt-quatre comportaient des imprécisions, trois des erreurs. Des biens simplement inscrits aux monuments historiques étaient dits classés ; des sculpteurs et des entrepreneurs étaient devenus architectes. La revérification des 333 fiches alors publiées a trouvé au moins une erreur dans 55 d'entre elles. C'est à partir de là que la double lecture est devenue systématique, et que chaque correction a été consignée, datée, dans un journal public. Il compte aujourd'hui quinze entrées.

La même exigence a changé la manière de collecter. Les moteurs de recherche des inventaires s'arrêtent souvent aux cent premiers résultats, ou ne cherchent pas dans tout le texte. Se fier à eux, c'était laisser de côté une partie du patrimoine sans le savoir. Les bases ont donc été relues en entier : les 1 175 notices bruxelloises déclarées Art déco et datées de 1915 à 1950, une par une ; 4 544 notices flamandes ; les 1 004 notices wallonnes qui mentionnent l'Art déco ; 17 204 notices de la base Mérimée pour cinq départements des Hauts-de-France. C'est à cette échelle qu'un agent change réellement le travail : non pas en écrivant à la place de quelqu'un, mais en rendant possible une lecture exhaustive que personne n'aurait entreprise à la main.

## Ce que la règle coûte

Lire tout, c'est aussi devoir décider de ce qui entre. La règle que j'ai fixée est stricte : un bâtiment n'entre que si sa notice officielle décrit elle-même son Art déco, s'il a une année de construction ferme et s'il est conservé. Un style seulement « teinté », « d'esprit » ou « d'inspiration » Art déco ne suffit pas, ni une datation « vers 1930 », ni une grille ou un vitrail isolés.

Le 28 octobre, cette règle appliquée à tout ce qui avait été publié a fait sortir 337 fiches. Parmi elles, des monuments que tout le monde associe à l'Art déco : le palais Stoclet, la villa Cavrois, la Boekentoren de Gand, Flagey. Non parce qu'ils ne le seraient pas, mais parce que leur notice ne le dit pas dans les termes que la règle exige. La liste des retraits est publiée, avec le motif de chacun.

Le prix le plus lourd est payé par la Wallonie. Son inventaire date presque toujours ses notices par période, « entre-deux-guerres » ou « premier tiers du XXe siècle », rarement par année. Sur les 1 004 notices wallonnes qui mentionnent l'Art déco, 26 seulement ont pu être ajoutées au dernier dépouillement. La Wallonie n'a donc que 113 bâtiments dans le corpus, contre 888 pour la Flandre. Cet écart ne mesure pas la richesse du patrimoine wallon. Il mesure la manière dont il a été inventorié, et le choix de ne pas inventer une précision que la source ne donne pas.

J'aurais pu faire l'inverse et publier un corpus plus complet, plus séduisant, avec ses monuments célèbres. Il aurait été moins vrai. La règle rend le corpus incomplet d'une manière connue : on sait ce qu'il exclut, et pourquoi.

## Ce qu'il a rendu à ses sources

C'est peut-être la leçon la plus inattendue. À force de lire les notices par milliers, puis de les croiser, on finit par voir ce qu'aucune notice, prise seule, ne montre.

À Courtrai, des maisons de 1929 à 1932 sont attribuées par leur notice à « Alphonse Vandenberghe (Kortrijk) ». La lecture ne révèle rien d'anormal. Mais l'inventaire relie ce nom à la fiche d'un architecte né en 1873 et mort en 1923. Chaque texte est juste ; c'est le lien entre eux qui est faux. Un contrôle sur les 888 fiches flamandes, qui cherche les auteurs morts avant le bâtiment qu'on leur attribue, a donné vingt-sept alertes. Vingt-quatre s'expliquaient en lisant la notice jusqu'au bout : une phase plus ancienne, une transformation plus récente. Deux restaient. L'une à Courtrai, l'autre à Berchem, où une maison de 1929 était reliée à un architecte mort en 1914, lien que j'avais moi-même repris dans le corpus et dans Wikidata. L'erreur de la source était devenue la mienne.

Début novembre, j'ai écrit aux inventaires dont le corpus dépend. L'inventaire flamand a répondu dans l'heure et demandé la liste complète des écarts ; je l'ai envoyée, avec les vingt-quatre cas écartés et leurs raisons, et en reconnaissant ma part de l'erreur. L'Inventaire général des Hauts-de-France a corrigé le jour même la géolocalisation d'un dossier d'Arras que j'avais signalée. Le 24 novembre, l'inventaire flamand a demandé que le corpus pointe vers ses identifiants permanents plutôt que vers ses pages de consultation : 1 777 liens vers des notices et 138 vers des arrêtés de protection ont été changés le jour même.

Une institution qui demande à un tiers de la citer par ses identifiants stables le traite en usager de ses données, pas en concurrent. C'est l'inverse de la crainte qui freine souvent l'ouverture, celle d'être repris et déformé. Ici, la reprise est devenue un canal de retour. Mais elle n'a fonctionné que parce que le tri avait été fait avant l'envoi, et parce que l'erreur propre du corpus était dite dans le même message. Un corpus qui veut corriger ses sources doit d'abord montrer qu'il se corrige lui-même.

## Ce qui reste à faire

Le corpus a des limites que je connais. Plus de la moitié des fiches n'ont pas de photographie, et n'en auront que lorsque des images libres seront versées sur Commons. Les dates sont celles des sources, qui ne s'accordent pas toujours. La Wallonie restera sous-représentée tant que ses notices ne seront pas datées plus finement. Et le corpus ne dit, par construction, que ce que disent les inventaires : il n'est pas une histoire de l'Art déco belge, il en est l'index vérifié. Une veille mensuelle contrôle les sources et les protections, et le journal continue de s'allonger.

Il reste aussi à faire connaître ce travail au-delà des inventaires : aux contributeurs de Wikimedia, aux archives, à ceux qui organisent des visites. C'est aussi pour cela que j'écris ce texte.

Ce projet m'a appris une chose que je n'aurais pas su formuler avant de le mener. Les agents ne rendent pas un corpus fiable ; ils le rendent possible à une échelle qui, sans eux, aurait demandé des années. Ce qui le rend fiable, c'est autre chose : une règle écrite, une double lecture, un journal public, et quelqu'un qui en répond. Dans *Se rendre recoupable*, j'écrivais que se rendre lisible, c'est se rendre vérifiable. Un corpus de 1 905 bâtiments en est la démonstration la plus concrète que je connaisse : vérifiable par ses lecteurs, et, on l'a vu, utile en retour à ceux dont il tient son savoir.
