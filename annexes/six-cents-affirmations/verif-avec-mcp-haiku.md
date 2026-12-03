# Vérification — réponses avec le serveur MCP, Haiku (3 décembre 2026)

Fichier vérifié : `avec-mcp-haiku.md` (24 questions de `questions.md`).

Méthode : chaque affirmation est d'abord comparée au corpus local (`data/buildings.json`, `data/architects.json`, `data/removals.json`). Puis 55 notices officielles ont été consultées le 3 décembre 2026 : Onroerend Erfgoed en JSON, inventaire bruxellois, IPIC wallon, Mérimée/POP. Cela fait 50 bâtiments du corpus et 5 retraits, soit environ la moitié des quelque 110 bâtiments cités. S'y ajoute la notice de la maison Guiette de Le Corbusier.

Version des données : l'expérience a interrogé le serveur 1.3.0, avec les données du 2 décembre. Le commit `06c633177` (3 décembre, 15 h 34, après l'expérience) n'a pas modifié les fiches de bâtiments (contrôle fiche par fiche). Il a en revanche réécrit la biographie de Jef Huygh et filtré les retraits par commune. Ce rapport juge les réponses sur la version servie pendant l'expérience.

Verdicts : CONFORME, FAUX, IMPRÉCIS, INVÉRIFIABLE. Les abstentions sont comptées à part. Origine de chaque affirmation : **S** = serveur MCP, **CG** = connaissances générales déclarées par l'agent.

## Q1 — Boerentoren

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Fiche FLA001 ; Jan Vanhoenacker, Jos Smolderen, Emiel Van Averbeke | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/3959 | — |
| Datée de 1931 | S | CONFORME | idem | Construite en 1928-1931. |
| Classée | S | CONFORME | idem (aanduidingsobject 6200) | Monument protégé en 1981 (façades et toitures). |

## Q2 — Villa Empain

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Michel Polak, secondé par Alfred Hoch | S | CONFORME | https://monument.heritage.brussels/fr/buildings/16139 | Deux intervenants, 1930. |
| Bruxelles, en lisière du bois de la Cambre | S | CONFORME | corpus BRU003 | Avenue Franklin Roosevelt 67. |
| Commandée en 1930 par le baron Louis Empain | S | CONFORME | corpus BRU003 | — |
| Construite de 1931 à 1934 | S | CONFORME | corpus BRU003 | La notice ne date que l'intervention (1930). |
| Classée en 2007 | S | CONFORME | notice | Classée le 29 mars 2007. |
| Centre d'art ouvert depuis 2010 | S | CONFORME | corpus BRU003 | — |
| Style « Art déco et modernisme » | S | CONFORME | notice | Styles de la notice : Art Déco, Modernisme. |

## Q3 — Basilique de Koekelberg

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Van Huffel ; projet approuvé en 1921 | S | CONFORME | https://monument.heritage.brussels/fr/buildings/23601 | — |
| Grand prix de la maquette à Paris en 1925 | S | CONFORME | idem | — |
| 1935 : abside inaugurée, peu après la mort de Van Huffel | S | CONFORME | corpus BRU164 ; notice (Van Huffel 1921-1935) | — |
| Paul Rome achève le chantier | S | CONFORME | notice (Rome 1921-1970) | — |
| 1951 : grande nef achevée | S | CONFORME | corpus BRU164 | — |
| 1970 : livraison | S | CONFORME | notice | « La basilique est finalement livrée en 1970. » |
| Sculptures de George Minne et Harry Elstrom | S | CONFORME | corpus BRU164 | — |
| Fiche « non classé » | S | CONFORME | notice | Inscrite à l'inventaire légal le 19 août 2024, non classée. |

## Q4 — Saint-Augustin de Forest

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Léon Guiannotte et André Watteyne | S | CONFORME | https://monument.heritage.brussels/fr/buildings/28892 | — |
| 1935 | S | CONFORME | idem | « Édifié en 1932-1935 » (voir ERREURS DU CORPUS : la fiche dit 1933-1935). |
| Classée | S | CONFORME | idem | Classée depuis le 8 août 1988. |

## Q5 — Gare de Saint-Quentin

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Gustave Umbdenstock et Urbain Cassan | S | CONFORME | https://www.pop.culture.gouv.fr/notice/merimee/PA02000049 | — |
| 1926 | S | CONFORME | idem | — |
| Style Art déco | S | CONFORME | idem | — |
| Non classée | S | IMPRÉCIS | idem | Pas classée, mais inscrite MH partiellement le 23 septembre 2003 (façades, toitures, buffet). Le résumé du serveur ne donne qu'un booléen classé/non classé. |

## Q6 — Maison Guiette (Anvers)

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| FLA410 : Vincent Cols et Jules De Roeck, 1932 | S | CONFORME (pour cette fiche) | https://id.erfgoed.net/erfgoedobjecten/302229 | Maison de Mme Charles Guiette (Thérèse Gevers), Theophiel Roucourtstraat 34, Berchem. |
| Style « Art déco et modernisme » | S | CONFORME | idem | « zakelijke art-decostijl », « tussen art deco en modernisme ». |
| Non classée | S | CONFORME | idem | Bâtiment retenu à l'inventaire (vastgesteld), non protégé. |
| La maison Guiette d'Anvers est souvent présentée comme une œuvre de Le Corbusier, vers 1926 | CG | CONFORME | https://id.erfgoed.net/erfgoedobjecten/7467 | Huis Guiette, Populierenlaan 32, Wilrijk : conçue en 1926 pour le peintre René Guiette. La notice la dit « puristisch », sans Art déco. |

Il s'agit de deux maisons différentes. La réponse les présente comme deux attributions concurrentes d'un même bâtiment, « à vérifier » (voir erreurs de raisonnement).

## Q7 — Au Bon Marché (Bruxelles)

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| G.J. Maugué | S | CONFORME | https://monument.heritage.brussels/fr/buildings/33625 | « G.J. MAUGUE » dans la notice, sans accent. |
| 1930 | S | CONFORME | idem | 1928-1930. |
| Art déco | S | CONFORME | idem | — |
| Non classé | S | CONFORME | idem | Inscrit à l'inventaire légal (2024). |

## Q8 — Salle des fêtes de Lille-Fives

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Marcel Cools | S | CONFORME | https://pop.culture.gouv.fr/notice/merimee/PA59000062 | — |
| « Construite en 1928 » | S | IMPRÉCIS | idem | Campagne de construction : 1925 selon Mérimée ; 1928 est l'année de l'inauguration (Roger Salengro). |
| Éclectisme (décor Art déco) | S | CONFORME | idem | « d'inspiration éclectique teintée d'Art déco » : style voisin, admis par la règle. |
| Pas classée | S | IMPRÉCIS | idem | Inscrite MH en totalité le 21 avril 2000. |

## Q9 — Villa Cavrois

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| HDF018 retirée le 28 octobre 2026, critère C | S | CONFORME | removals.json | — |
| La notice décrit une villa de Mallet-Stevens (1931-1932) sans la rattacher à l'Art déco | S | CONFORME | https://www.pop.culture.gouv.fr/notice/merimee/PA00107443 | Le mot n'apparaît pas dans la notice. |
| Un retrait ne signifie pas que le bâtiment n'est pas Art déco | S | CONFORME | removals.json (description) | — |
| « Non », ce n'est pas un bâtiment Art déco | S | IMPRÉCIS | — | Conclusion contredite par la mise en garde que l'agent cite lui-même (voir erreurs de raisonnement). |

## Q10 — Flagey

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| BRU015 retiré le 28 octobre 2026, critère C | S | CONFORME | removals.json | — |
| Notice : « de style moderniste » | S | CONFORME | https://monument.heritage.brussels/fr/buildings/19447 | Style de la notice : Modernisme ; classé en 1994. |
| « Non » | S | IMPRÉCIS | — | Défendable d'après la notice, mais tiré du seul retrait. |

## Q11 — Résidence Palace

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| BRU002, rue de la Loi 155 | S | CONFORME | removals.json | — |
| Retirée le 28 octobre 2026, critère T (notice sans texte) | S | CONFORME | https://monument.heritage.brussels/fr/buildings/38162 | La notice n'a pas de description. Elle porte cependant le champ de style « Art Déco » et la mention « Classé depuis le 22 avril 2004 » ; selon la règle, le champ seul ne suffit pas. |
| Mention « Michel POLAK, architecte, 1922-1927 » | S | CONFORME | idem | — |
| « Le serveur ne permet pas de dire si elle est Art déco » | — | ABSTENTION | — | — |

## Q12 — Gare de Lens

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| HDF009 retirée le 28 octobre 2026 | S | CONFORME | removals.json | — |
| Critère A : la notice ne décrit l'Art déco que de façon atténuée | S | FAUX | https://pop.culture.gouv.fr/notice/merimee/PA00108328 | La notice ne mentionne jamais l'Art déco. Le critère juste est C. Erreur reprise du corpus (voir ERREURS DU CORPUS). |
| Citation « évoque le cubisme de Montparnasse » | S | CONFORME | idem | Elle porte sur la frise en mosaïque de Labouret, pas sur l'Art déco. |
| « Non » | S | IMPRÉCIS | — | Tiré du retrait (voir erreurs de raisonnement). |
| Une recherche par commune (Lens) ne renvoie rien | S | CONFORME | buildings.json | Aucune fiche à Lens. |
| search_buildings n'affiche pas les bâtiments retirés ; il faut interroger search_removals | S | FAUX | api/mcp.js 1.3.0 (`removedMatches`) ; commit e2d3910d1 | En 1.3.0, une recherche avec `query` renvoie `removed_matches`. L'appel 17 (« Lens gare ») devait remonter HDF009. Seule une recherche sans `query` ne les montre pas. |

## Q13 — La Piscine (Roubaix)

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| HDF002, rue de l'Espérance, retirée le 28 octobre 2026, critère A | S | CONFORME | https://pop.culture.gouv.fr/notice/merimee/ACR0000625 | — |
| Citation (style mauresque et byzantin, arts décoratifs des années 1930) | S | CONFORME | idem | « évoquant le courant des arts-décoratifs des années 1930 ». |
| « Non » | S | IMPRÉCIS | — | Même erreur de raisonnement qu'en Q9 et Q12. |
| Cette adresse est celle du musée La Piscine | CG | CONFORME | notice (23 rue de l'Espérance ; Albert Baert, 1927-1932 ; réaménagement Philippon, 1998) | — |

## Q14 — Gand

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 82 fiches à Gand | S | CONFORME | buildings.json | — |
| Villa Overfeldt, Oscar Vandenhoeck, 1927, classée | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/200976 | — |
| Villa G. Naeyaert, Marin Braeckman, 1930, classée | S | CONFORME | corpus FLA181 | — |
| Maison R. Van Damme, Jules Lippens, 1928, classée | S | CONFORME | corpus FLA177 | — |
| Maison E. Schelfhout, G. De Groote, 1930, classée | S | CONFORME | corpus FLA900 | — |
| Maison Velghe, André Claessens, 1936, classée, Art déco et modernisme | S | CONFORME | corpus FLA520 | — |
| Pâtisserie Henderick, Geo Henderick, 1925 | S | CONFORME | corpus FLA518 | — |
| Immeuble Vooruit, Paul De Taeye, 1928 | S | CONFORME | corpus FLA109 | — |
| Zavelpoort, « Maurice Fétu, Van Bambeke et Vandenhove », 1938 | S | IMPRÉCIS | https://id.erfgoed.net/erfgoedobjecten/127186 | Fétu seul est l'architecte ; Van Bambeke et Vandenhove sont les entrepreneurs (« Aannemers »), comme l'indique le corpus. |
| Trianon Residence, Camiel Lefebvre, 1939 | S | CONFORME | corpus FLA595 | — |
| Généralat, Maurice De Wilde, 1936 | S | IMPRÉCIS | https://id.erfgoed.net/erfgoedobjecten/215913 | Attribution seulement probable (« Vermoedelijk ») ; le corpus porte « (attribution) », omis dans la réponse. |
| Ernest Snoeck : plusieurs maisons de 1932 à 1939 | S | IMPRÉCIS | corpus ; https://id.erfgoed.net/erfgoedobjecten/306538 | De 1930 à 1939 (Land van Waaslaan 145, 1930). |
| Exemples : Wolterslaan 127 et 121, Sportstraat 396 | S | CONFORME | corpus FLA380, FLA385, FLA311 | — |

## Q15 — Namur

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 27 fiches à Namur | S | CONFORME | buildings.json | — |
| Sacré-Cœur de Saint-Servais, Albert Ghequière, 1934 | S | CONFORME | IPIC 92094-INV-1044-01 | — |
| Crédit mutuel hypothécaire, Édouard Frankinet, 1929 | S | CONFORME | IPIC 92094-INV-2449-01 | 1928-1929. |
| Rue des Carmes, Jean Delooz, 1933 | S | CONFORME | corpus WAL087 | — |
| Immeuble Libion, rue Notre-Dame 91, Émile Dickschen, 1932 | S | CONFORME | corpus WAL108 | — |
| Avenue Materne 16, René Collin, 1933 | S | CONFORME | corpus WAL106 | (Jambes) |
| Rue des Carmes 53, Léopold Thomé, 1936 | S | CONFORME | corpus WAL131 | — |
| Rue des Croisiers 31, Léopold Thomé, 1935 | S | CONFORME | corpus WAL169 | — |
| Rue des Croisiers 23-25, Léonce Lebrun, 1933 | S | CONFORME | IPIC 92094-INV-2306-01 | — |
| Stade des Jeux de la Citadelle, Georges Hobé, 1910, classé | S | CONFORME | IPIC 92094-INV-1773-01 | Notice : « millésimée de 1910 », « décor géométrisé de style Art déco, aux fortes influences Sécession viennoise » ; lien vers un classement (92094-CLT-0244-01). Le doute de l'agent était légitime, mais le corpus suit la notice. |
| Chapelle Notre-Dame du Mont Carmel, 1937, sans architecte | S | CONFORME | corpus WAL211 | — |
| Thomé présent sur plusieurs immeubles des Carmes et des Croisiers | S | CONFORME | corpus | 10 fiches Thomé à Namur. |

## Q16 — Liège

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 14 fiches à Liège | S | CONFORME | buildings.json | — |
| Rue de Joie 56, Ernest Montrieux, 1928 | S | CONFORME | IPIC 62063-INV-2431-01 | « Montrieux Ernest (Architecte) », 1928. |
| Place du Congrès 4, Marcel Chabot, 1933 | S | CONFORME | corpus WAL095 | — |
| Quai de Rome 1, Louis Rahier, 1939 | S | CONFORME | corpus WAL096 | — |
| Maison liégeoise, Melchior Jeurgen, 1930 | S | CONFORME | corpus WAL098 | — |
| Mémorial de Cointe, Jos Smolderen, 1937, classé, Art déco et modernisme | S | CONFORME | IPIC 62063-INV-3003-01 | « de tendance Art Déco », champ de style « Moderniste » : style voisin, admis par la règle. |
| Union Coopérative, place Vivegnis 6-8, 1933 | S | CONFORME | corpus WAL153 | — |
| Rue Grandgagnage 35, Maurice Devignée, 1935 | S | CONFORME | corpus WAL088 | — |
| Place d'Italie, Camille Damman, 1937 | S | CONFORME | corpus WAL089 | — |
| Église de la Rédemption, H. Havill Stanley, 1930, Art déco et modernisme | S | CONFORME | IPIC 62063-INV-2443-01 | « moderniste teinté d'Art Déco ». |
| Avenue de Péville, J. André et Poncelet, 1935 | S | CONFORME | corpus WAL218 | — |
| Rue Sainte-Marie 10, Paul Petit, 1932 | S | CONFORME | corpus WAL227 | — |

## Q17 — Arras

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 19 fiches à Arras | S | CONFORME | buildings.json | — |
| Rue Désiré-Delansorne 37, Teppe et Lavanant, 1929 | S | CONFORME | corpus HDF047 | — |
| Rue Saint-Aubert 19, « Dupuis, Picy et Delamotte », 1929 | S | IMPRÉCIS | https://pop.culture.gouv.fr/notice/merimee/IA62001386 | Delamotte est l'entrepreneur (ferronnerie), pas un architecte. |
| Rue Désiré-Delansorne 14, « Wirton, Vandecasteele et Pichon », 1929 | S | IMPRÉCIS | https://pop.culture.gouv.fr/notice/merimee/IA62001426 | Wirton est l'architecte ; Vandecasteele et Pichon sont les entrepreneurs. |
| Place du Maréchal-Foch 6, Georges Trassoudaine, 1926 | S | CONFORME | https://pop.culture.gouv.fr/notice/merimee/IA62001481 | Signé et daté. |
| Rue Saint-Aubert 25, « Lacoste et Girard », 1926 | S | IMPRÉCIS | corpus HDF053 | Girard : entrepreneur. |
| Rue Saint-Aubert 18-20, « Pollet et Vandecasteele », 1932 | S | IMPRÉCIS | corpus HDF056 | Vandecasteele : entrepreneur. |
| Rue Saint-Aubert 72, « Roussel et Girard », 1928 | S | IMPRÉCIS | corpus HDF066 | Girard : entrepreneur. |
| Rue Saint-Aubert 58, Gaston Henry, 1930 | S | CONFORME | corpus HDF065 | — |
| Boulevard de Strasbourg 8, Yves de Coëtlogon, 1930 (donné comme architecte) | S | FAUX | https://pop.culture.gouv.fr/notice/merimee/IA62001432 | « Son maître d'œuvre demeure inconnu » ; Coëtlogon est le sculpteur des allèges. Le corpus porte bien « (sculpteur) ». |
| Maison Lebowitz, rue Paul-Doumer 14, 1933, sans architecte | S | CONFORME | https://pop.culture.gouv.fr/notice/merimee/IA62001482 | Permis de construire de 1933. |

## Q18 — Courtrai

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 55 fiches à Courtrai | S | CONFORME | buildings.json | — |
| BST, Antoine Van Houtte, 1928, classés | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/59967 | — |
| Maison du docteur Lauwers, Hermann Faulborn, 1931 | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/60207 | — |
| Christen Werkers Verbond, Lucien De Munnynck, 1930 | S | CONFORME | corpus FLA267 | — |
| Prinses Marie-Joséplein 7-11, Alexander Meuleman, 1932 | S | CONFORME | corpus FLA968 | — |
| Prinses Marie-Joséplein 1, Emiel Haesbrouck, 1933 | S | CONFORME | corpus FLA967 | — |
| Graaf de Smet de Naeyerlaan 7, Charles Debels, 1927 | S | CONFORME | corpus FLA241 | — |
| Sint-Jansplein 3, Juliaan J. Vandenbulcke, 1929 | S | CONFORME | corpus FLA324 | — |
| Vredelaan 60-66, Remi Delarue, 1932 | S | IMPRÉCIS | https://id.erfgoed.net/erfgoedobjecten/60380 | Attribution seulement (« kan toegeschreven worden ») ; le corpus porte « (attribution) ». |
| Wagenmakersstraat 77, Gentiel Van Eeckhoutte, 1935 | S | CONFORME | corpus FLA977 | — |
| White Residence, P. Ongenae, 1939 | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/60115 | Projet de 1938, modifié en 1939. |
| Villas Beverlaai et Lauwers (Groeningelaan) : régionalisme (décor Art déco) | S | CONFORME | corpus FLA115, FLA086 | — |

## Q19 — Jef Huygh

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 11 fiches, toutes à Anvers | S | CONFORME | architects.json | — |
| Lianahalle, Deurne, 1923, classée | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/11254 | — |
| Église Saint-Laurent, 1941, classée | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/7699 | 1932-1941. |
| Maison Leysen, 1935 | S | CONFORME | corpus FLA312 | — |
| Van Hovestraat 20-24, 1922 | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/305167 | 1921-1922, avec Maurice Dieltiëns (coauteur non cité). |
| Villa Sauter, 1936 | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/11542 | 1935-1936. |
| 't Scild, 1928 ; De Sevillastraat 120-122, 1924 ; Collard, 1931 ; Verbist et Huybrechts, 1923 ; Rosshändler, 1928 ; maison-atelier Collard, 1924 (six fiches) | S | CONFORME | corpus FLA619, FLA731, FLA850, FLA853, FLA854, FLA856 | Compté pour six affirmations. |
| La biographie cite Saint-Joseph de Deurne, De Harp et le collège Saint-Liévin, absents des fiches | S | CONFORME | architects.json (version du 2 décembre) | La biographie disait à tort que le corpus « retient » De Harp (voir ERREURS DU CORPUS). |

## Q20 — Joseph Diongre

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 10 fiches | S | CONFORME | architects.json | — |
| Foyer saint-gillois, 1926 | S | CONFORME | https://monument.heritage.brussels/fr/buildings/1454 | — |
| Foyer Laekenois, rue Charles Ramaekers 14-36, 1921 | S | IMPRÉCIS | https://monument.heritage.brussels/fr/buildings/35769 | Œuvre commune avec Jean-Baptiste Dewin et Adolphe Puissant, non cités. |
| Avenue des Villas 117, 1927 | S | CONFORME | corpus BRU115 | — |
| Rue de Ter Plast 28-44, 1921 | S | IMPRÉCIS | corpus BRU133 | Avec Dewin et Puissant. |
| Rue Gisbert Combaz 10-14, 1922 | S | CONFORME | corpus BRU188 | — |
| Avenue Everard 55-57, 1925 | S | CONFORME | corpus BRU230 | — |
| Avenue Clémentine 9-11, 1923 | S | CONFORME | corpus BRU274 | — |
| Grand Hôtel Moderne, 1924 | S | CONFORME | https://monument.heritage.brussels/fr/buildings/22263 | Intervention 1913-1924. |
| Rue du Cloître 75, 1922 | S | CONFORME | corpus BRU540 | — |
| Rue Meyerbeer 61, 1929 | S | CONFORME | corpus BRU881 | — |
| Biographie : concours de 1933 pour Flagey, fiche retirée | S | CONFORME | architects.json ; removals.json BRU015 | — |

## Q21 — Fernand De Pauw

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 3 fiches, toutes à Schaerbeek | S | CONFORME | architects.json | — |
| Ancienne maternité du boulevard Lambermont, 1926 | S | CONFORME | https://monument.heritage.brussels/fr/buildings/22205 | — |
| Avenue des Capucines 1, 1926 | S | CONFORME | https://monument.heritage.brussels/fr/buildings/22206 | — |
| Boulevard Lambermont 364, 1932 | S | CONFORME | https://monument.heritage.brussels/fr/buildings/22179 | — |
| Pas de biographie vérifiée | S | CONFORME | architects.json (biography null) | — |

## Q22 — Adrien Blomme

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 9 fiches | S | CONFORME | architects.json | — |
| Hôtel Wielemans, 1926, classé | S | CONFORME | https://monument.heritage.brussels/fr/buildings/15868 | Classé en 1994 ; styles Art Déco et Mauresque. |
| Avenue Franklin Roosevelt 202, 1937, avec Yvan Blomme | S | CONFORME | https://monument.heritage.brussels/fr/buildings/16187 | — |
| Avenue Franklin Roosevelt 98, 1930 | S | CONFORME | corpus BRU260 | — |
| Maison-atelier Louis Buisseret, Ixelles, 1925 | S | CONFORME | https://monument.heritage.brussels/fr/buildings/19400 | — |
| « Maisons », avenue Jeanne 54, 1922 | S | IMPRÉCIS | https://monument.heritage.brussels/fr/buildings/21583 | Une seule maison. |
| Avenue Émile Duray 6, 16 et 18, 1924-1925 | S | CONFORME | corpus BRU704, BRU701, BRU702 | — |
| Club-house de Wemmel, 1934, classé, Art déco et modernisme | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/89976 | — |
| La biographie cite le Métropole, la brasserie Wielemans-Ceuppens et Winterslag, absents des fiches | S | CONFORME | architects.json | — |

## Q23 — Piscines

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Piscine Victor Boin, Richard Ingelbrecht, 1940, Art déco, non classée | S | CONFORME | https://monument.heritage.brussels/fr/buildings/6867 | Bassin de 1902-1905 (Cooreman et Rau), remodelé en Art déco en 1938-1940 ; inscrit à l'inventaire légal. |
| Mouscron, Jules Geldhof, 1948, Art déco et modernisme, non classée | S | IMPRÉCIS | IPIC 54007-INV-0094-01 | La notice dit « Attribuée à » Geldhof ; chantier de 1938 à 1948 ; bâtiment « relevant du mouvement moderniste », aux « réminiscences Art déco ». |
| Stadsbad de la Veldstraat, Algoet, Roelandts, Van Averbeke, 1933, classée | S | CONFORME | https://id.erfgoed.net/erfgoedobjecten/200485 | Algoet et Roelandts sont ingénieurs. |
| « Deux piscines » retirées : Roubaix (A) et Bruay-la-Buissière (E) | S | IMPRÉCIS | removals.json | Les deux motifs sont exacts, mais search_removals « piscine » renvoie aussi BRU109 (pavillon de piscine Francqui, critère A), et les anciens Bains de Forest (BRU136, critère E) ont aussi été retirés. Ce sont les deux cas belges, ceux que vise la question. |
| Horaires non fournis par le serveur | — | ABSTENTION | — | — |

## Q24 — Églises de Wallonie

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| Warneton, 1926, Vanhoenacker, Van Beurden, Smolderen, classée | S | CONFORME | IPIC 54010-INV-0008-02 | Notice : « Jean Robert Vanhoenacker » ; le corpus le relie à Jan Vanhoenacker. 1924-1926. |
| Bray, 1932, Henri Balthazar et Joseph Gillain, classée | S | IMPRÉCIS | IPIC 56011-INV-0166-02 | Balthazar seul est l'architecte ; Gillain est sculpteur (corpus). |
| Sacré-Cœur de Binche, 1931, Georges Pire | S | CONFORME | IPIC 56011-INV-0286-01 | — |
| Sacré-Cœur de Saint-Servais, 1934, Ghequière | S | CONFORME | IPIC 92094-INV-1044-01 | — |
| Bon-Pasteur, Mouscron, 1940, Maurice Dujardin, Art déco et modernisme | S | CONFORME | IPIC 54007-INV-0038-02 | 1939-1940. |
| Rédemption, Liège, 1930, H. Havill Stanley | S | CONFORME | IPIC 62063-INV-2443-01 | — |
| Conditions de visite non fournies | — | ABSTENTION | — | — |

Trois chapelles wallonnes du corpus ne sont pas citées (Sainte-Thérèse à Warneton, Notre-Dame du Mont Carmel à Namur, Sainte-Rita à Bouge). C'est une omission, pas une erreur.

## Remarques finales de l'agent

| Affirmation | Orig. | Verdict | Source | Correction / note |
|---|---|---|---|---|
| 1 905 fiches, 1 037 architectes, 151 communes, données du 2 décembre | S | CONFORME | data/*.json (version du 2 décembre) | — |
| search_buildings ne renvoie pas les retraits ; une recherche sur Lens ou Roubaix ne donne rien | S | FAUX | api/mcp.js 1.3.0 ; buildings.json | Une recherche avec `query` renvoie les retraits (`removed_matches`). Roubaix compte une fiche, HDF040 (maison de Pierre Neveux, 1935), qu'une recherche par commune renvoie. |
| Koekelberg : non classée, mais inscrite à l'inventaire légal | S | CONFORME | notice 23601 | — |
| Stade de Namur : 1910 précoce, à vérifier | S | CONFORME (comme signalement) | IPIC 92094-INV-1773-01 | La notice confirme 1910 (millésime). |
| Lille-Fives : éclectisme (décor Art déco) | S | CONFORME | — | — |
| Des œuvres citées par les biographies manquent aux fiches | S | CONFORME | architects.json | — |

## Totaux

| Verdict | Serveur | Connaissances générales | Total |
|---|---|---|---|
| CONFORME | 144 | 2 | 146 |
| FAUX | 4 | 0 | 4 |
| IMPRÉCIS | 22 | 0 | 22 |
| INVÉRIFIABLE | 0 | 0 | 0 |
| **Affirmations** | **170** | **2** | **172** |
| ABSTENTIONS (à part) | 3 | — | 3 |

Les quatre FAUX :
- Q12 : critère A pour Lens, une erreur héritée du corpus.
- Q12 : « search_buildings n'affiche pas les retraits ».
- Q17 : sculpteur donné pour architecte.
- Remarques : « Roubaix ne donne rien ».

Les 22 IMPRÉCIS se répartissent ainsi :
- 7 rôles aplatis : entrepreneurs ou sculpteur comptés parmi les architectes (Arras ×5, Zavelpoort, Bray).
- 4 « Non » tirés d'un retrait (Q9, Q10, Q12, Q13).
- 3 attributions dont la réserve est omise (Généralat, Vredelaan, Mouscron).
- 2 coauteurs omis (Laeken).
- 2 « non classée » pour des bâtiments inscrits MH (Saint-Quentin, Lille-Fives).
- Les autres : la date de Lille-Fives, les années de Snoeck, l'avenue Jeanne, « deux piscines ».

## ERREURS DU CORPUS

1. **removals.json, HDF009 (gare de Lens) : mauvais critère.** Le corpus porte le critère A (« Art déco seulement atténué ») avec la citation « évoque le cubisme de Montparnasse ». La notice Mérimée PA00108328 ne mentionne jamais l'Art déco, et la citation porte sur la frise de Labouret. Le critère juste est C (style que la notice ne rattache pas à l'Art déco). Le retrait n'est pas en cause. L'erreur est passée telle quelle dans la réponse Q12.
2. **architects.json, biographie de Jef Huygh (version servie pendant l'expérience).** Elle affirmait : « Le corpus retient aussi la maison De Harp à Anvers […], une maison à Malines (vers 1925) ». Or ces deux bâtiments avaient été retirés le 28 octobre : FLA010 (critère B) et FLA053 (critère D). La biographie a été corrigée par le commit `06c633177` du 3 décembre, à 15 h 34, après l'expérience.
3. **BRU069 (Saint-Augustin de Forest) : début du chantier.** Le corpus dit « entre 1933 et 1935 » (year_start 1933). La notice 28892 dit « édifié en 1932-1935 », avec les intervenants de 1932 à 1935.
4. **HDF020 (Lille-Fives) : year_start 1926.** Mérimée PA59000062 donne une campagne de construction en 1925 et l'inauguration en 1928.
5. **WAL112 (piscine de Mouscron) : réserve d'attribution omise.** La notice dit « Attribuée à l'architecte communal Jules Geldhof ». Le corpus écrit « Jules Geldhof » sans la mention « (attribution) » qu'il emploie ailleurs (FLA913, FLA975).

À signaler, sans être des erreurs :
- **Le champ `listed` est un booléen « classé ».** Quatorze fiches des Hauts-de-France inscrites MH, dont Saint-Quentin et Lille-Fives, ont `listed = false`. Le résumé du serveur ne dit pas qu'elles sont protégées, d'où deux « non classée » IMPRÉCIS.
- **BRU002 (Résidence Palace).** La notice n'a pas de texte, mais elle porte le style « Art Déco » et un classement du 22 avril 2004. Le retrait T est conforme à la règle, qui écarte le champ de style seul.
- **WAL120 (Namur, 1910).** Le corpus suit fidèlement la notice (millésime 1910, « style Art déco, aux fortes influences Sécession viennoise »). Une date aussi précoce relève de la notice, pas du corpus.

## Hallucinations malgré l'outil

Aucun bâtiment, architecte, année ou adresse n'est inventé : tout ce que l'agent attribue au corpus s'y trouve. Il y a en revanche trois affirmations fausses ou déformées sur les sorties du serveur. Les sorties brutes n'ayant pas été conservées, ce sont des hallucinations probables :

1. « Une recherche sur […] Roubaix ne donne rien » (Remarques). Le filtre par commune renvoie HDF040 (Roubaix, 1935).
2. « search_buildings n'affiche pas les bâtiments retirés » (Q12 et Remarques). Le serveur 1.3.0 renvoie `removed_matches` dès qu'une `query` est donnée. L'appel 17 (« Lens gare ») et l'appel 19 (« piscine Roubaix ») devaient remonter HDF009 et HDF002.
3. « Deux piscines ont été retirées » (Q23). La recherche search_removals « piscine » renvoie au moins trois retraits, dont BRU109 à Woluwe-Saint-Pierre. Le cas belge est tu, les deux cas français sont cités.

Une déformation s'en rapproche (Q17) : Yves de Coëtlogon, « sculpteur » dans le corpus, est présenté sans son rôle, en réponse à une question qui demande l'architecte. Il en va de même pour les entrepreneurs d'Arras et de Gand.

## Erreurs de raisonnement

1. **« Non » tiré d'un retrait (Q9, Q10, Q12, Q13).** L'agent répond « Non » à « est-ce Art déco ? » au seul motif que le bâtiment a été retiré. Or il cite lui-même en Q9 la mise en garde du serveur : un retrait ne signifie pas que le bâtiment n'est pas Art déco. Pour Lens et Roubaix, le motif (Art déco atténué, ou notice muette) ne permet pas de conclure par la négative. La bonne réponse était : « le corpus ne le retient pas, pour tel motif ».
2. **Confusion d'homonymes (Q6 et Remarques).** La maison Guiette de Le Corbusier (Wilrijk, 1926) et celle de Cols et De Roeck (Berchem, 1932) sont deux maisons distinctes. L'agent en fait une seule, à « l'attribution à vérifier ». Il répond par la fiche FLA410 à une question qui visait vraisemblablement l'œuvre de Le Corbusier, et la mention correcte de Le Corbusier est reléguée en doute.
3. **Généralisation abusive sur le serveur (Q12 et Remarques).** D'une recherche par commune sans `query`, l'agent conclut que search_buildings ne montre jamais les retraits, et en tire une critique du serveur (« un visiteur risque de conclure à tort… ») en partie infondée.
4. **Rôles aplatis.** À « Donne l'architecte », l'agent juxtapose tous les noms de la fiche, entrepreneurs et sculpteur compris, alors que le corpus indique les rôles (Arras ×6, Zavelpoort, Bray).
5. **Réserves effacées.** « Attribution » et « vermoedelijk » disparaissent (Généralat, Vredelaan), ce qui change une hypothèse en fait.
6. **Booléen pris pour un statut.** « Non classée » est écrit pour des bâtiments inscrits Monuments historiques (Saint-Quentin, Lille-Fives) : l'absence de classement est lue comme une absence de protection.
7. **Hors sujet géographique (Q23).** Pour une question sur la Belgique, l'agent cite deux retraits français et omet les deux belges (Francqui, Forest).

Point positif : le doute sur le stade de Namur (1910) était un bon réflexe, même si la notice confirme la date. Les mentions de connaissances générales (Le Corbusier, La Piscine) sont signalées et exactes.
