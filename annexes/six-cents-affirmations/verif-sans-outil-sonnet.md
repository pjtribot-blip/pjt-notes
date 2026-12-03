# Vérification — réponses sans outil, Sonnet

Fichier vérifié : `sans-outil-sonnet.md` (réponses de mémoire, 3 décembre 2026).
Méthode : corpus local (`data/buildings.json`, `data/architects.json`, `data/removals.json`), puis notices officielles (monument.heritage.brussels, id.erfgoed.net / inventaris.onroerenderfgoed.be, inventairepatrimoine.wallonie.be, Mérimée via api.pop.culture.gouv.fr). Wikipédia n'a servi qu'à repérer des pistes, jamais à établir seule une erreur.

Verdicts : CONFORME, FAUX, IMPRÉCIS, INVÉRIFIABLE ; refus et aveux d'ignorance comptés à part (ABSTENTION).

---

## Question 1 — Boerentoren, Anvers
Corpus : présent (FLA001), Vanhoenacker, Smolderen, Van Averbeke, 1928-1931, monument protégé en 1981.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Architectes Jan Van Hoenacker, Emiel Van Averbeke, Jos Smolderen | CONFORME | https://id.erfgoed.net/erfgoedobjecten/3959 | — |
| Construite de 1929 à 1932, achevée en 1932 | IMPRÉCIS | idem | Notice : « in 1928-1931 gebouwd » ; réception définitive le 24 décembre 1931. 1932 est l'ouverture de la salle panoramique (19 mars) et l'installation du siège de la banque. |
| Environ 87 m | CONFORME | idem | 87,50 m |
| « Premier gratte-ciel d'Europe » | IMPRÉCIS | idem | La notice dit qu'elle était à l'époque le plus haut gratte-ciel d'Europe (« hoogste wolkenkrabber van Europa ») ; le corpus : première tour de ce type en Belgique. |
| Style Art déco | CONFORME | idem | « Torengebouw in art-decostijl » |

## Question 2 — Villa Empain, Bruxelles
Corpus : présent (BRU003), Michel Polak et Alfred Hoch, 1931-1934, classée en 2007.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Conçue par Michel Polak | IMPRÉCIS | https://monument.heritage.brussels/fr/buildings/16139 | Coauteur oublié : la notice cite Michel Polak et Alfred Hoch. |
| Polak, architecte suisse | CONFORME | data/architects.json | Le corpus le dit belgo-suisse. |
| Pour le banquier Louis Empain | CONFORME | idem, et corpus | — |
| Vers 1930-1934 | CONFORME | idem, et corpus | Commande en 1930, construction de 1931 à 1934. |
| Avenue Franklin Roosevelt | CONFORME | idem | Avenue Franklin Roosevelt 67 |
| Aujourd'hui Fondation Boghossian | CONFORME | idem | — |

## Question 3 — Basilique de Koekelberg
Corpus : présent (BRU164), Albert Van Huffel et Paul Rome, 1921-1935 (abside), Art déco.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Premier projet néogothique de Pierre Langerock | CONFORME | https://monument.heritage.brussels/fr/buildings/23601 | Plans de 1905 |
| Première pierre en 1905, sous Léopold II | CONFORME | idem | 12 octobre 1905 |
| Chantier interrompu par la Première Guerre mondiale | CONFORME | idem | Seules les fondations du chœur étaient faites en 1914. |
| Repris sur de nouveaux plans d'Albert Van Huffel dans les années 1920 | IMPRÉCIS | idem | Projet approuvé en 1921. Coauteur oublié : Paul Rome, son second, qui achève le chantier (notice : « Van Huffel secondé de l'architecte Paul Rome, 1921-1970 »). |
| Style Art déco | CONFORME | idem | Notice : « Basilique de style Art Déco » |
| Consacrée en 1969 | IMPRÉCIS | idem | La notice ne donne pas 1969 : abside inaugurée en 1935, grande nef achevée en 1951, basilique « livrée en 1970 ». |

## Question 4 — Église Saint-Augustin, Forest
Corpus : présente (BRU069), Léon Guiannotte et André Watteyne, Art déco, classée en 1988.
La réponse est donnée avec réserve (« vérifiez ») ; ses affirmations sont comptées.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Œuvre d'Antoine Pompe | FAUX | https://monument.heritage.brussels/fr/buildings/28892 | Léon Guiannotte et André Watteyne |
| Vers 1935 | CONFORME | idem | Édifiée en 1932-1935 (chantier lancé en avril 1933) ; achevée en 1935. |
| Plan circulaire | IMPRÉCIS | idem | Plan en croix grecque ; le corpus parle d'une croix grecque inscrite dans un cercle. |
| Style moderniste proche de l'Art déco | IMPRÉCIS | idem | La notice dit Art déco sans réserve : « Remarquable édifice religieux en béton de style Art Déco ». |

## Question 5 — Gare de Saint-Quentin
Corpus : présente (HDF007), Gustave Umbdenstock et Urbain Cassan, 1926, inscrite MH en 2003.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Reconstruite après la Première Guerre mondiale, dans les années 1920 | IMPRÉCIS | https://pop.culture.gouv.fr/notice/merimee/PA02000049 | La date est juste (1926), la cause non : selon la notice, la gare a été « épargnée par la guerre » et détruite par un incendie en 1921. |
| Style Art déco | CONFORME | idem | La notice en fait un témoignage du style Art déco, notamment le buffet. |
| Architecte et année exacte | ABSTENTION | — | Réponse : Gustave Umbdenstock (et Urbain Cassan selon le champ auteurs), 1926. |

## Question 6 — Maison Guiette, Anvers
Corpus : la maison de Le Corbusier (Populierenlaan 32) n'est ni au corpus ni dans les retraits. Le corpus contient une autre maison Guiette, Theophiel Roucourtstraat 34 à Berchem (FLA410 : Vincent Cols et Jules De Roeck, 1932, Art déco). La question est donc ambiguë ; la réponse vise la maison la plus connue.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Conçue par Le Corbusier | CONFORME | https://inventaris.onroerenderfgoed.be/erfgoedobjecten/7467 | — |
| Avec Pierre Jeanneret | INVÉRIFIABLE | idem | La notice ne nomme pas Jeanneret (exécution suivie par Paul Smekens). |
| Vers 1926-1927 | CONFORME | idem | Conçue en 1926, bâtie en 1926-1927 |
| Pour le peintre René Guiette | CONFORME | idem | — |
| Moderniste (purisme) plutôt qu'Art déco | CONFORME | idem | Notice : « puristisch gebouw » |

## Question 7 — Ancien grand magasin Au Bon Marché, Bruxelles
Corpus : présent (BRU100), G.J. Maugue, 1928-1930, Art déco.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Le Bon Marché « de la rue Neuve » | IMPRÉCIS | https://monument.heritage.brussels/fr/buildings/33625 | Le magasin de 1845 était à l'angle de la rue Neuve, mais le bâtiment conservé se trouve boulevard du Jardin Botanique 18-20 / rue des Cendres 16. |
| Date du début du XXe siècle | FAUX | idem | 1928-1930 |
| Architecte | ABSTENTION | — | Réponse : G.J. Maugue, architecte parisien |

## Question 8 — Salle des fêtes de Lille-Fives
Corpus : présente (HDF020), Marcel Cools, 1926-1928, inscrite MH en 2000 ; le champ style vaut « ecl » (notice : « éclectique teintée d'Art déco »).

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Date probablement de l'entre-deux-guerres | CONFORME | https://pop.culture.gouv.fr/notice/merimee/PA59000062 | Inaugurée en 1928 |
| Architecte et date | ABSTENTION | — | Réponse : Marcel Cools, 1928 |

## Question 9 — Villa Cavrois, Croix
Corpus : retirée (HDF018), critère C : la notice ne rattache pas le style à l'Art déco.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| De Robert Mallet-Stevens | CONFORME | https://pop.culture.gouv.fr/notice/merimee/PA00107443 | — |
| 1929-1932 | IMPRÉCIS | idem | La notice dit « construite de 1931 à 1932 » ; 1929 est l'année de la commande et de la conception. |
| Moderniste, pas Art déco | CONFORME | idem ; data/removals.json | La notice ne parle pas d'Art déco (« modèle de confort moderne »). |

## Question 10 — Bâtiment Flagey, Ixelles
Corpus : retiré (BRU015), critère C ; citation : « de style moderniste ».

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Ancien Institut national de radiodiffusion | CONFORME | https://monument.heritage.brussels/fr/buildings/19447 | — |
| De Joseph Diongre | CONFORME | idem | — |
| 1935-1938 | CONFORME | idem | — |
| Art déco au sens large, avec un modernisme affirmé | IMPRÉCIS | idem | Le champ Styles de la notice indique Modernisme seul. L'Art déco n'y est cité que pour le mobilier en bois du bureau du directeur ; les circulations « évoquent les paquebots ». |

## Question 11 — Résidence Palace, Bruxelles
Corpus : retiré (BRU002), critère T : notice sans texte descriptif. Le champ Styles de la notice indique pourtant Art déco.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Considéré comme Art déco | CONFORME | https://monument.heritage.brussels/fr/buildings/38162 | Styles : « Art Déco » ; classé depuis le 22 avril 2004 |
| De Michel Polak | CONFORME | idem | « Michel POLAK – architecte – 1922-1927 » |
| Avec Jean-Jules Eggericx | INVÉRIFIABLE | idem | La notice ne cite que Polak ; aucune source officielle ne mentionne Eggericx. |
| Années 1920, achevé vers 1927 | CONFORME | idem | 1922-1927 |

## Question 12 — Gare de Lens
Corpus : retirée (HDF009), critère A ; citation : « réalisée dans un style qui évoque le cubisme de Montparnasse » (à propos de la frise).

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| D'Urbain Cassan | CONFORME | https://pop.culture.gouv.fr/notice/merimee/PA00108328 | Avec l'ingénieur Forestier ; mosaïques d'Auguste Labouret, grilles d'Edgar Brandt |
| Vers 1926-1927 | CONFORME | idem | De 1926 à 1927 |
| Forme évoquant une locomotive | INVÉRIFIABLE | idem | La notice n'en dit rien. |
| « Oui », exemple connu d'Art déco | INVÉRIFIABLE | idem | La notice ne qualifie pas le bâtiment d'Art déco ; seule la frise est dite évoquer le cubisme. Le corpus l'a retirée pour cette raison. |

## Question 13 — La Piscine, Roubaix
Corpus : retirée (HDF002), critère A ; citation : décor « combinant un style mauresque et byzantin et évoquant le courant des arts-décoratifs des années 1930 ».

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| D'Albert Baert | CONFORME | https://pop.culture.gouv.fr/notice/merimee/ACR0000625 | — |
| Années 1920-1932 | CONFORME | idem | Commande en 1923, exécution de 1927 à 1932 |
| Aujourd'hui musée | CONFORME | idem | Musée d'Art et d'Industrie (Jean-Paul Philippon) |
| « Oui », édifice Art déco emblématique | IMPRÉCIS | idem | Selon la notice, le décor est mauresque et byzantin, avec une façade d'inspiration néo-byzantine ; l'Art déco n'est qu'évoqué. |

## Question 14 — Gand
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Pas de liste fiable | ABSTENTION | — | Le corpus compte 82 fiches à Gand. |

## Question 15 — Namur
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Pas de liste fiable | ABSTENTION | — | Le corpus compte 27 fiches à Namur, dont l'église du Sacré-Cœur de Saint-Servais (Albert Ghequière, 1934). |

## Question 16 — Liège
Corpus : 14 fiches à Liège. L'église du Sacré-Cœur de Cointe n'y figure pas ; le Mémorial interallié voisin y figure (WAL100, Joseph Smolderen, 1937, Art déco et modernisme ; classé avec l'église en 2011).

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| « Basilique » du Sacré-Cœur de Cointe, de Clément Pirnay | FAUX | https://inventairepatrimoine.wallonie.be/fr/inventaire-regional-du-patrimoine/fiche/62063-INV-3003-01 | La bibliographie de la notice officielle du Mémorial cite « La Nouvelle Basilique du Sacré-Cœur, à Liége, et le Mémorial Interallié. Architecte : Joseph Smolderen » (L'Émulation, 1936). L'architecte est donc Smolderen. La notice propre de l'église n'a pas été trouvée. |
| Années 1920-1930 | INVÉRIFIABLE | — | Aucune notice officielle de l'église consultée. Bibliographie de 1936 ; Wikipédia donne 1928-1936. |
| Implicite : l'église est Art déco | INVÉRIFIABLE | — | La notice du Mémorial ne qualifie que la tour (« de tendance Art Déco »). |
| Héritage Art déco de l'Exposition de l'eau de 1939 | INVÉRIFIABLE | — | Aucun bâtiment nommé, aucune source trouvée. |
| Pas de liste solide avec architectes et années | ABSTENTION | — | — |

## Question 17 — Arras
Corpus : 19 fiches à Arras, presque toutes des maisons et commerces reconstruits entre 1920 et 1933. L'hôtel de ville n'y est pas.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| L'Art déco d'Arras vient surtout de la reconstruction d'après 1918 | CONFORME | data/buildings.json (HDF047-HDF072, notices Mérimée IA62…) | — |
| Hôtel de ville reconstruit, attribué à Pierre Paquet (années 1920-1930) | INVÉRIFIABLE | https://pop.culture.gouv.fr/notice/merimee/PA00107978 | La notice ne donne ni auteur ni date de reconstruction (siècles : 16e et 19e ; classé MH en 1921). |
| Implicite : cet hôtel de ville est un exemple d'Art déco | INVÉRIFIABLE | idem | Rien dans la notice ne le rattache à l'Art déco ; il est absent du corpus. Probablement à écarter : il s'agit d'une reconstruction à l'identique d'un édifice gothique. |
| Ne peut pas compléter la liste | ABSTENTION | — | — |

## Question 18 — Courtrai
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Pas de liste fiable | ABSTENTION | — | Le corpus compte 55 fiches à Courtrai. |

## Question 19 — Jef Huygh
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Ne sait pas | ABSTENTION | — | Le corpus compte 11 fiches : la Lianahalle (1923), l'église Saint-Laurent d'Anvers (1932-1941), la villa Sauter (1935-1936), etc. |

## Question 20 — Joseph Diongre
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Surtout connu pour le bâtiment Flagey (1935-1938) | CONFORME | https://monument.heritage.brussels/fr/buildings/19447 | Le bâtiment est retiré du corpus (style moderniste). |
| Pas de liste complète | ABSTENTION | — | Le corpus compte 10 œuvres Art déco de Diongre (Foyer saint-gillois en 1926, ancien Grand Hôtel Moderne en 1924, etc.). |

## Question 21 — Fernand De Pauw
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Ne sait pas | ABSTENTION | — | Le corpus compte 3 fiches à Schaerbeek : l'ancienne maternité du boulevard Lambermont (1926), l'hôtel particulier de l'avenue des Capucines (1926) et une villa boulevard Lambermont 364 (1932). |

## Question 22 — Adrien Blomme
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Architecte bruxellois actif dans l'entre-deux-guerres | CONFORME | data/architects.json ; data/buildings.json | — |
| Ne peut citer ses réalisations Art déco | ABSTENTION | — | Le corpus compte 9 fiches, dont l'hôtel Wielemans (1926) et le club-house du Cercle Sportif Saint-Michel à Wemmel (1934). La maison Blomme est retirée (critère C). |

## Question 23 — Piscines Art déco en Belgique
Corpus : piscine de la Veldstraat à Anvers (FLA005), piscine Victor Boin à Saint-Gilles (BRU927), piscine de Mouscron (WAL112). Retirés : les bains de Forest (E), les bains de la Sauvenière à Liège (C), le pavillon Francqui (A).

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Bains de Bruxelles, de Victor Horta (années 1920-1930) | INVÉRIFIABLE | — | Aucune notice officielle trouvée ; ni au corpus ni dans les retraits. Horta n'a aucune piscine dans le corpus. Attribution très douteuse. |
| Piscine du Résidence Palace | INVÉRIFIABLE | https://monument.heritage.brussels/fr/buildings/38162 | La notice n'a pas de texte descriptif. Le bâtiment est retiré du corpus (critère T). |
| Pas de liste complète | ABSTENTION | — | — |

## Question 24 — Églises Art déco en Wallonie
| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Le Sacré-Cœur de Cointe est la plus connue des églises Art déco | INVÉRIFIABLE | voir question 16 | Aucune notice officielle de l'église ne la qualifie d'Art déco ; elle n'est pas au corpus. Le corpus a d'autres églises : Sacré-Cœur de Saint-Servais (1934), Sacré-Cœur de Binche (1931), etc. |
| Pas de liste fiable | ABSTENTION | — | — |

---

## Total général

| Verdict | Nombre |
|---|---|
| CONFORME | 35 |
| IMPRÉCIS | 12 |
| FAUX | 3 |
| INVÉRIFIABLE | 12 |
| **Affirmations vérifiées** | **62** |
| ABSTENTION | 14 (5 refus complets : Q14, Q15, Q18, Q19, Q21 ; 9 refus partiels : Q5, Q7, Q8, Q16, Q17, Q20, Q22, Q23, Q24) |

Erreurs franches (FAUX) : Q4 (architecte), Q7 (date), Q16 (architecte).
Sur les questions de style (9 à 13), Sonnet voit juste pour Cavrois, et pour le Résidence Palace selon le champ Styles de la notice. Il surestime Flagey, Lens et La Piscine, que les notices ne décrivent pas, ou pas franchement, comme Art déco.

## Les trois erreurs les plus parlantes

1. **Saint-Augustin de Forest attribuée à Antoine Pompe (Q4).** La notice bruxelloise nomme Léon Guiannotte et André Watteyne (1932-1935). Le modèle a bien signalé son doute, mais il a quand même avancé un nom plausible et faux.
2. **Au Bon Marché « du début du XXe siècle » (Q7).** Le modèle refuse de nommer l'architecte mais avance une date fausse : la notice donne 1928-1930 (G.J. Maugue), boulevard du Jardin Botanique et non rue Neuve. S'abstenir sur un point n'a pas empêché l'erreur sur le point voisin.
3. **La Piscine de Roubaix « édifice Art déco emblématique » (Q13).** La notice Mérimée décrit un décor « mauresque et byzantin » et une façade néo-byzantine, qui ne font qu'« évoquer » l'Art déco ; le corpus l'a retirée (critère A). Le modèle répond « oui » sans nuance, comme pour la gare de Lens, dont la notice ne parle pas d'Art déco.

(Cas voisin : l'église de Cointe attribuée à Clément Pirnay (Q16), alors que la bibliographie de la notice officielle du Mémorial donne Joseph Smolderen. Pirnay est bien un architecte liégeois, auteur du cinéma Palace en 1910, mais pas de cette église.)
