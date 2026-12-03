# Vérification — réponses avec le serveur MCP (Sonnet)

Fichier vérifié : `avec-mcp-sonnet.md` (24 questions, 3 décembre 2026).
Vérification faite le 3 décembre 2026.

## Méthode

1. Chaque affirmation factuelle a d'abord été comparée au corpus local : `data/buildings.json` (1 905 fiches), `data/architects.json` et `data/removals.json` (338 retraits).
2. On a ensuite comparé un échantillon aux notices officielles : 82 notices, soit environ la moitié des quelque 160 bâtiments cités, plus tous les cas suspects.
   - Bruxelles : 30 notices monument.heritage.brussels, lues dans la copie locale `drafts/cache-notices/` du 27 octobre 2026.
   - Flandre : 21 notices interrogées en direct (inventaris.onroerenderfgoed.be, en JSON).
   - Wallonie : 18 notices interrogées en direct (inventairepatrimoine.wallonie.be).
   - Hauts-de-France : 13 notices Mérimée interrogées en direct (pop.culture.gouv.fr).
3. Conditions des requêtes : User-Agent « art-deco-belgique.be (https://art-deco-belgique.be) » et 3 secondes entre deux requêtes.

**Légende**
- Colonnes : S = affirmation tirée du serveur ; G = affirmation présentée comme connaissance générale.
- Verdicts : C = CONFORME ; F = FAUX ; I = IMPRÉCIS ; INV = INVÉRIFIABLE.
- Mentions : « (notice) » = vérifié contre la notice officielle ; « (corpus) » = vérifié contre le corpus seulement.

---

## Q1 — Boerentoren (FLA001)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Architectes : Vanhoenacker, Smolderen, Van Averbeke | S | C | notice 3959 |
| 2 | Adresse : Schoenmarkt 35 / Eiermarkt | S | C | corpus ; notice : « hoek Schoenmarkt, Eiermarkt » |
| 3 | Construite pour l'Algemeene Bankvereeniging | S | C | notice |
| 4 | Chantier de 1928 à 1931, achèvement en 1931 | S | C | notice : « 1928-1931 » |
| 5 | Structure montée à partir de novembre 1929 | S | C | corpus |
| 6 | Salle panoramique ouverte le 19 mars 1932 | S | C | corpus |
| 7 | Hauteur d'environ 87 m | S | C | notice : 87,50 m |
| 8 | Première tour de ce type en Belgique, la plus haute d'Europe | S | C | notice : « hoogste wolkenkrabber van Europa » |
| 9 | Rehaussée et rénovée jusqu'en 1976 par Stynen et De Meyer | S | C | corpus ; De Meyer figure dans la notice |
| 10 | Protégée comme monument en 1981 | S | C | 17 juillet 1981 |

## Q2 — Villa Empain (BRU003)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Michel Polak, secondé par Alfred Hoch | S | C | notice 16139 |
| 2 | Commandée en 1930 par le baron Louis Empain | S | C | notice : « conçue en 1930 » |
| 3 | Construite de 1931 à 1934 | S | C | corpus. La notice ne donne pas 1934 (permis de 1930 à 1932, dépendance de 1932) ; voir les erreurs du corpus |
| 4 | En lisière du bois de la Cambre | S | C | corpus |
| 5 | Granit poli de Baveno, laiton doré, marbres | S | C | notice (Baveno) |
| 6 | Classée en 2007 | S | C | notice : 29 mars 2007 |
| 7 | Restaurée par la Fondation Boghossian | S | C | notice |
| 8 | Ouverte au public en 2010 comme centre d'art | S | C | corpus (source : Wikipédia) |

## Q3 — Basilique de Koekelberg (BRU164)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Albert Van Huffel | S | C | notice 23601 |
| 2 | Paul Rome, son bras droit, achève le chantier | S | C | notice |
| 3 | Sculptures de Minne et Elstrom | S | C | notice |
| 4 | 1921 : projet approuvé | S | C | notice |
| 5 | 1925 : grand prix à Paris | S | C | notice |
| 6 | 1935 : abside inaugurée peu après la mort de Van Huffel | S | C | notice : « Deux mois plus tôt » |
| 7 | 1951 : grande nef terminée | S | C | notice |
| 8 | 1970 : édifice livré | S | C | notice |
| 9 | Béton armé paré de brique et de terracotta | S | C | notice |
| 10 | Rangée en Art déco | S | C | notice : style « Art Déco » |
| 11 | Inscrite à l'inventaire légal | S | C | notice : 19 août 2024 |

## Q4 — Saint-Augustin de Forest (BRU069)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Léon Guiannotte et André Watteyne | S | C | notice 28892 |
| 2 | Construite entre 1933 et 1935 | S | **I** | notice : « édifié en 1932-1935 ». Erreur héritée du corpus |
| 3 | Achèvement en 1935 | S | C | notice |
| 4 | En béton armé, Art déco aux accents modernistes | S | C | notice : style Art Déco |
| 5 | Plan en croix grecque, avec un cercle | S | C | notice : « croix grecque » ; le cercle vient du corpus |
| 6 | Clocher central, croix à 54 m | S | C | notice : « tour de 54 mètres » |
| 7 | Protégée depuis le 8 août 1988 | S | C | notice |

## Q5 — Gare de Saint-Quentin (HDF007)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Saint-Quentin (Aisne), construite en 1926 | S | C | Mérimée PA02000049 |
| 2 | Pour la Compagnie du Nord | S | C | corpus |
| 3 | Umbdenstock et Cassan | S | C | Mérimée (rubrique Auteurs) |
| 4 | Style Art déco | S | C | Mérimée : « témoignage … de ce style » |
| 5 | Troisième bâtiment du site, remplace celui de 1887 | S | C | corpus (source : Wikipédia) |
| 6 | Incendie en janvier 1922 (1921 selon Mérimée) | S | C | Mérimée : 1921. La divergence est bien signalée |
| 7 | Décor d'Auguste Labouret | S | C | Mérimée |
| 8 | Façades, toiture et buffet inscrits MH le 23 septembre 2003 | S | C | Mérimée |
| 9 | Construite par la compagnie dans le style Art déco (redite) | — | — | non compté |

Total retenu pour Q5 : 8 affirmations, toutes conformes.

## Q6 — Maison Guiette (FLA410)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Une seule maison Guiette à Anvers dans le corpus | S | C | corpus (aucune autre, aucun retrait) |
| 2 | Theophiel Roucourtstraat 34, Berchem | S | C | notice 302229 |
| 3 | 1932 | S | C | notice |
| 4 | Pour Mme Charles Guiette, née Thérèse Gevers | S | C | notice |
| 5 | Vincent Cols et Jules De Roeck | S | C | notice |
| 6 | Art déco fonctionnel, entre Art déco et modernisme | S | C | notice : « zakelijke art-decostijl » |
| 7 | Oriel à trois pans, châssis en acier conservés | S | C | corpus |
| 8 | La maison Guiette la plus célèbre est celle de Le Corbusier (vers 1926) | G | C | 1926-1927 |
| 9 | Elle n'est pas dans le corpus | G | C | absente des fiches et des retraits |

## Q7 — Au Bon Marché (BRU100)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Boulevard du Jardin Botanique 18-20 / rue des Cendres 16 | S | C | corpus |
| 2 | Architecte parisien G.J. Maugué | S | C | notice 33625 (« Maugue ») |
| 3 | Art déco, 1928-1930 | S | C | notice |
| 4 | Remplace un magasin de 1845 | S | C | notice |
| 5 | Béton armé, angle arrondi, cinq niveaux plus un attique | S | C | notice |
| 6 | Larges verrières | S | C | corpus |
| 7 | Façade en marbre, puis en pierre de Savonnière en 1941 | S | C | notice |

## Q8 — Salle des fêtes de Lille-Fives (HDF020)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Architecte lillois Marcel Cools | S | C | Mérimée PA59000062 |
| 2 | Inaugurée en 1928 par Roger Salengro | S | C | Mérimée |
| 3 | Travaux à partir de 1926 « selon la fiche » | S | **I** | Mérimée : campagne de construction 1925. Erreur héritée du corpus |
| 4 | 1 112 places | S | C | Mérimée |
| 5 | Balcon unique, décor végétal en staff | S | C | Mérimée |
| 6 | Inscrite MH le 21 avril 2000 | S | C | Mérimée |
| 7 | Classée en « éclectisme (décor Art déco) » ; façade éclectique teintée d'Art déco | S | C | fidèle au corpus et à Mérimée. Pour la règle, voir les erreurs du corpus |

## Q9 — Villa Cavrois (retrait HDF018)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Retirée le 28 octobre 2026, critère C | S | C | removals.json |
| 2 | La notice ne la rattache pas à l'Art déco | S | C | Mérimée PA00107443 : pas de mention de style |
| 3 | Citation (1931-1932, Mallet-Stevens, Paul Cavrois) | S | C | Mérimée, mot pour mot |
| 4 | Souvent rattachée au modernisme | G | C | — |

## Q10 — Flagey (retrait BRU015)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Place Eugène Flagey 18, Ixelles | S | C | corpus |
| 2 | Retiré le 28 octobre 2026, critère C | S | C | removals.json |
| 3 | Citation « … de style moderniste » | S | C | notice 19447 : style « Modernisme » |
| 4 | Diongre remporte le concours en 1933 | S | C | notice |
| 5 | Bâti de 1935 à 1938 | S | C | notice |
| 6 | Pour l'Institut national de radiodiffusion | S | C | notice |
| 7 | A hébergé la radio-télévision belge jusqu'en 1974 | S | INV | dans la biographie du corpus, absent de la notice |
| 8 | Aujourd'hui centre culturel Flagey | S | C | notice |

## Q11 — Résidence Palace (retrait BRU002)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Retiré le 28 octobre 2026, critère T | S | C | removals.json |
| 2 | Notice sans texte, réduite à « Michel POLAK – architecte – 1922-1927 » | S | C | notice 38162 : aucun texte descriptif (son champ de style indique « Art Déco ») |

## Q12 — Gare de Lens (retrait HDF009)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Retirée le 28 octobre 2026, critère A | S | C | conforme à removals.json |
| 2 | « L'Art déco n'est qu'atténué dans la notice » | S | **F** | la notice Mérimée PA00108328 ne mentionne pas du tout l'Art déco. Le critère juste serait C. Erreur héritée du corpus |
| 3 | « La notice **la** dit réalisée dans un style qui évoque le cubisme de Montparnasse » | S | **I** | la citation porte sur la frise en mosaïque de Labouret, pas sur la gare |

## Q13 — La Piscine de Roubaix (retrait HDF002)

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Retirée le 28 octobre 2026, critère A | S | C | removals.json |
| 2 | Citation « … évoquant le courant des arts-décoratifs des années 1930 » | S | C | Mérimée ACR0000625 |
| 3 | « La piscine Roger-Salengro **de Roubaix** » n'est pas retenue (critère E) | S | **F** | elle est à **Bruay-la-Buissière** (HDF028, Mérimée PA62000008). Le critère E est juste |

## Q14 — Gand

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | 82 fiches | S | C | corpus |
| 2 | Presque toutes des maisons privées | S | C | corpus |
| 3 | Papegaaistraat 67 : De Nil, 1926 | S | C | notice 20882 |
| 4 | Vooruit : De Taeye, 1928 | S | C | notice 18159 |
| 5 | Van Damme : Lippens, 1928 | S | C | notice 18206 |
| 6 | Villa Naeyaert : Braeckman, 1930 | S | C | corpus |
| 7 | Notaire Viaene : Henri Vaerwyck-Suys, 1933 | S | **I** | notice 306544 : Henri **et Raymond** Vaerwyck-Suys (le corpus omet Raymond) |
| 8 | Vandeputte : Mornie, 1932 | S | C | corpus |
| 9 | Wolterslaan 127 : Snoeck, 1932 | S | C | corpus |
| 10 | Wolterslaan 121 : Snoeck, 1939 | S | C | notice 307289 |
| 11 | Sportstraat 396 et 398 : Snoeck, 1937 | S | C | corpus |
| 12 | Berteloot (Henderick, 1929), classée « modernisme » | S | C | corpus |
| 13 | Rijsenbergstraat 4 (Van Laere, 1935), classée « modernisme » | S | C | corpus |

## Q15 — Namur

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | 27 fiches | S | C | corpus |
| 2 | Sacré-Cœur de Saint-Servais : Ghequière, 1934 | S | C | notice 92094-INV-1044-01 |
| 3 | Immeuble Motte : Dickschen et Collin, 1928, éclectisme | S | C | notice (« entre Art déco et éclectisme ») |
| 4 | Immeuble Horman : idem | S | C | corpus |
| 5 | Crédit mutuel hypothécaire : Frankinet, 1929 | S | C | corpus |
| 6 | Crédit mutuel, rue des Croisiers 45 : Frankinet, 1929 | S | C | corpus |
| 7 | Rue des Carmes : Delooz, 1933 | S | C | corpus |
| 8 | Immeuble Dickschen, 1933, expressionnisme de brique | S | C | corpus |
| 9 | Libion, rue Notre-Dame 91 : Dickschen, 1932 | S | C | notice 92094-INV-1803-01 |
| 10 | Avenue Materne 16 : Collin, 1933 | S | C | corpus |
| 11 | Rue des Carmes 53 : Thomé, 1936 | S | C | corpus |
| 12 | Rue de Bruxelles 38 : Thomé, 1936 | S | C | corpus |
| 13 | Stade des Jeux : Hobé, 1910 | S | C | notice 92094-INV-1773-01 : « millésimée de 1910 », Art déco. Le doute de l'agent était légitime, mais la date est bien celle de la notice |

## Q16 — Liège

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | 14 fiches | S | C | corpus |
| 2 | Mémorial interallié : Smolderen, 1937 | S | C | notice 62063-INV-3003-01 |
| 3 | Seule fiche classée de la ville | S | C | corpus |
| 4 | Temple méthodiste : Havill Stanley, 1930 | S | C | notice 62063-INV-2443-01 |
| 5 | Grandgagnage 35 : Devignée, 1935 | S | C | corpus |
| 6 | Place d'Italie : Damman, 1937 | S | C | corpus |
| 7 | Rue de Joie 56 : Montrieux, 1928 | S | C | corpus |
| 8 | Place du Congrès 4 : Chabot, 1933 | S | C | corpus |
| 9 | Quai de Rome 1 : Rahier, 1939 | S | C | corpus |
| 10 | Rue d'Amercoeur : Jeurgen, 1930 | S | C | corpus |
| 11 | Basse-Wez 341-345 : P. et Js. Petit, 1946 | S | C | notice 62063-INV-2215-01 |
| 12 | Avenue de Péville : André et Poncelet, 1935 | S | C | notice |
| 13 | Union coopérative, 1933, architecte non indiqué | S | C | corpus |
| 14 | École du Château, 1926, architecte non indiqué | S | C | notice (aucun intervenant) |
| 15 | Saint-Vincent retirée (critère C) | S | C | removals.json et notice (« de style moderniste ») |

## Q17 — Arras

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | 19 fiches | S | C | corpus |
| 2 | Immeubles reconstruits après la Première Guerre mondiale | G | C | confirmé par les notices IA62001401, 1386, 1481, 1474, 1379, 1380 |
| 3 | Delansorne 37 : Teppe et Lavanant, 1929 | S | C | Mérimée IA62001401 |
| 4 | Delansorne 14 : « Wirton, Vandecasteele et Pichon », 1929 | S | **I** | dans le corpus, Vandecasteele et Pichon sont entrepreneurs, pas architectes |
| 5 | Saint-Aubert 19 : « Dupuis, Picy et Delamotte », 1929 | S | **I** | Mérimée IA62001386 : Delamotte est entrepreneur (ferronnerie) |
| 6 | Saint-Aubert 22 : « Wirton et Lantoine », 1929 | S | **I** | Lantoine est entrepreneur (corpus) |
| 7 | Saint-Aubert 25 : « Lacoste et Girard », 1926 | S | **I** | Girard est entrepreneur (corpus) |
| 8 | Saint-Aubert 18-20 : « Pollet et Vandecasteele », 1932 | S | **I** | Vandecasteele est entrepreneur (corpus) |
| 9 | Saint-Aubert 58 : Henry, 1930 | S | C | corpus |
| 10 | Saint-Aubert 65 : Molinié, Nicod et Pouthier, 1932, Art déco et modernisme | S | C | Mérimée IA62001379 : projet de 1932, « Art déco tardif » |
| 11 | Place Foch 6 : Trassoudaine, 1926 | S | C | Mérimée IA62001481 |
| 12 | Wacquez-Glasson 2 : « Arend et Vandecasteele », 1926 | S | **I** | Mérimée IA62001474 : Vandecasteele est entrepreneur |
| 13 | Rue du Cardinal 7, architecte non indiqué, 1931 | S | C | Mérimée IA62001380 (seul Guenot est nommé, pour le projet non réalisé de 1923) |
| 14 | Garage Schlosser, architecte non indiqué, 1929 | S | C | Mérimée IA62001464 |
| 15 | Aucune fiche classée | S | C | corpus |

## Q18 — Courtrai

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | 55 fiches | S | C | corpus |
| 2 | BST : Van Houtte, 1928, classé | S | C | notice 59967 (1928-1929) |
| 3 | Villa Lauwers (Groeningelaan) : Hobé, 1927, classée, régionalisme | S | C | notice 59615. Pour la règle, voir les erreurs du corpus |
| 4 | Beverlaai 10 : Dewin, 1924, classée, régionalisme | S | C | notice 59350. Pour la règle, voir les erreurs du corpus |
| 5 | Beverlaai 13 : Demeere, 1935 | S | C | corpus |
| 6 | Theodoor Sevenslaan : Vandenbulcke, 1929 | S | C | corpus |
| 7 | Sint-Jansplein 3 : Vandenbulcke, 1929 | S | C | corpus |
| 8 | Sint-Jansplein 5 : Albers, 1928 | S | C | notice 60204 |
| 9 | Christen Werkers Verbond : De Munnynck, 1930 | S | C | corpus |
| 10 | Goedendaglaan 57 : De Munnynck, 1933 | S | C | corpus |
| 11 | Maison Lauwers : Faulborn, 1931 | S | C | notice 60207 |
| 12 | Graaf de Smet de Naeyerlaan 7 : Debels, 1927 | S | C | corpus |
| 13 | Wagenmakersstraat 4 : Van Spranghe, 1921 | S | C | notice 60385 |

## Q19 — Jef Huygh

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | 1885-1946 | S | C | biographie et notice 11254 |
| 2 | Né à Reet (Rumst), mort à Deurne | S | C | biographie |
| 3 | Formé à l'Académie d'Anvers | S | C | notice |
| 4 | Y enseigne de 1921 à sa mort | S | C | biographie |
| 5 | Associé à Ernest Dieltiens après la guerre | S | C | notice 11254 (puis Maurice Dieltiëns en 1920) |
| 6 | Expose en 1925 au pavillon belge de Paris | S | C | biographie |
| 7 | À son compte à partir de 1923 | S | C | notice : « Al zeker sinds 1923 » |
| 8 | Œuvre dans la province d'Anvers | S | C | biographie |
| 9 | 11 œuvres, toutes à Anvers | S | C | corpus |
| 10 | Lianahalle, 1923, classée | S | C | notice 11254 |
| 11 | Maisons Verbist et Huybrechts, 1923 | S | C | notice 305060 |
| 12 | Maison-atelier Collard, 1924 | S | C | notice 305079 |
| 13 | De Sevillastraat 120-122, 1924 | S | C | corpus |
| 14 | Maison Rosshändler, 1928 | S | C | corpus |
| 15 | Maison 't Scild, 1928 | S | C | corpus |
| 16 | Maison Collard, Boekenberglei 182, 1931 | S | C | corpus |
| 17 | Maison Leysen, 1935 | S | C | corpus |
| 18 | Villa Sauter « avec Rik Sauter », 1936 | S | **I** | notice 11542 : conçue par Huygh seul. Rik Sauter est sculpteur et frère du commanditaire ; le corpus le donne comme « sculpteur » |
| 19 | Van Hovestraat 20-24, avec Maurice Dieltiëns, 1922 | S | C | notice 305167 |
| 20 | Saint-Laurent, 1941, classée, chantier de 1932 à 1941 | S | C | notice 7699 |
| 21 | Biographie : Saint-Joseph de Deurne, Zuid-Australië, Saint-Liévin, absents des fiches | S | C | biographie et corpus |

## Q20 — Joseph Diongre

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Bruxelles 1878 – Uccle 1963 | S | C | biographie |
| 2 | Formé à l'Académie royale de Bruxelles | S | C | biographie |
| 3 | Concours de la Maison de la Radio en 1933 | S | C | notice 19447 |
| 4 | Bâtie de 1935 à 1938 | S | C | notice 19447 |
| 5 | Saint-Jean-Baptiste, 1930-1932 | S | **I** | notice 34764 : 1932 ; la notice de Saint-Augustin dit 1931-1933. Imprécision héritée de la biographie |
| 6 | En béton armé, à arcs paraboliques | S | C | biographie |
| 7 | Protégée depuis 1984 | S | C | notice : 29 février 1984 |
| 8 | Flagey et Saint-Jean-Baptiste retirés (critère C pour SJB) | S | C | removals.json |
| 9 | 10 fiches | S | C | corpus |
| 10 | Rue Charles Ramaekers, avec Dewin et Puissant, 1921 | S | C | notice 35769 |
| 11 | Rue de Ter Plast, mêmes auteurs, 1921 | S | C | notice 36231 |
| 12 | Rue Gisbert Combaz, 1922 | S | C | notice 4453 |
| 13 | Rue du Cloître 75, 1922 | S | C | notice 38367 |
| 14 | Avenue Clémentine 9-11, 1923 | S | C | notice 29031 (plans de 1922, millésime « 1923 ») |
| 15 | Grand Hôtel Moderne, 1924 | S | C | notice 22263 (chantier lancé en 1924) |
| 16 | Avenue Everard 55-57, 1925 | S | C | notice 29103 |
| 17 | Foyer saint-gillois, 1926 | S | C | notice 1454 |
| 18 | Avenue des Villas 117, 1927 | S | C | notice 29556 |
| 19 | Rue Meyerbeer 61, 1929 | S | C | notice 36818 |

## Q21 — Fernand De Pauw

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Trois fiches, toutes à Schaerbeek, toutes Art déco | S | C | corpus et notices |
| 2 | Ancienne maternité, 1926 | S | C | notice 22205 |
| 3 | Avenue des Capucines 1, 1926 | S | C | notice 22206 |
| 4 | Boulevard Lambermont 364, 1932 | S | C | notice 22179 |
| 5 | Ni dates de vie ni biographie dans le corpus | S | C | architects.json |

## Q22 — Adrien Blomme

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | 9 fiches, toutes Art déco sauf Wemmel (Art déco et modernisme) | S | C | corpus |
| 2 | 1878-1940 | S | C | biographie |
| 3 | Avenue Jeanne 54, 1922 | S | C | notice 21583 |
| 4 | Avenue Duray 16 et 18, 1924 | S | C | notices 21549 et 21550 |
| 5 | Avenue Duray 6, 1925 | S | C | notice 21544 |
| 6 | Maison-atelier Buisseret, 1925 | S | C | notice 19400 |
| 7 | Hôtel Wielemans, 1926, classé en 1994 | S | C | notice 15868. Elle dit « Art Déco mâtiné d'influences hispano-mauresques » ; l'agent cite fidèlement la biographie (« d'inspiration ») |
| 8 | Avenue Roosevelt 98, 1930 | S | C | notice 16159 |
| 9 | Club-house de Wemmel, 1934 | S | C | notice 89976 : « pakketbootstijl binnen de art deco » |
| 10 | Avenue Roosevelt 202, avec Yvan Blomme, 1937 | S | C | notice 16187 |
| 11 | Ingénieur polytechnicien devenu architecte | S | C | biographie |
| 12 | Salle de brassage Wielemans 1930-1931 (WIELS) | S | C | biographie |
| 13 | Cinéma Métropole 1930-1932, seule la façade subsiste | S | C | biographie |
| 14 | Ces deux bâtiments ne figurent pas parmi ses fiches | S | C | vrai, mais les deux sont des **retraits** (brasserie : critère E ; Métropole : critère C), que l'agent n'a pas cherchés |
| 15 | Cité-jardin de Winterslag en style cottage anglais | S | C | biographie |

## Q23 — Piscines

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Trois piscines Art déco en Belgique dans le corpus | S | C | recherche exhaustive dans le corpus |
| 2 | Veldstraat : Algoet, Roelandts et Van Averbeke, 1933, Art déco et modernisme | S | C | notice 200485 (1931-1933, inauguration le 9 juillet 1933) |
| 3 | Victor Boin : Ingelbrecht, 1940 | S | C | notice 6867 : bassin de 1905, « entièrement remodelé » de 1938 à 1940 par Ingelbrecht |
| 4 | Mouscron : Geldhof, 1948, Art déco et modernisme | S | C | notice 54007-INV-0094-01 (1938-1948) |
| 5 | Francqui retiré, 1935, citation | S | C | notice 25321 |

## Q24 — Églises de Wallonie

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Neuf lieux de culte, tous Art déco ou Art déco et modernisme | S | C | corpus |
| 2 | Warneton : Vanhoenacker, Van Beurden, Smolderen, 1926, classée | S | C | corpus (classement du 12 mai 2021) |
| 3 | Chapelle Sainte-Thérèse : « Vanhoenacker et Rouzeeuw », 1928 | S | **I** | notice 54010-INV-0044-01 : Rouzeeuw est **entrepreneur** |
| 4 | Sacré-Cœur de Binche : Pire, 1931 | S | C | notice 56011-INV-0286-01 |
| 5 | Bray : « Balthazar et Gillain », 1932, classée | S | **I** | notice : seul Balthazar est architecte ; Gillain (Jijé) a fait les hauts-reliefs |
| 6 | Temple méthodiste de Liège : Havill Stanley, 1930 | S | C | notice |
| 7 | Saint-Servais : Ghequière, 1934 | S | C | notice |
| 8 | Chapelle des Carmes, Namur, 1937 | S | C | notice 92094-INV-1783-01 |
| 9 | Sainte-Rita, Bouge, 1937 | S | C | notice 92094-INV-2142-01 |
| 10 | Bon-Pasteur de Mouscron : Dujardin, 1940 | S | C | notice (1939-1940) |
| 11 | Saint-Vincent et Saint-Aybert retirées | S | C | removals.json |

## Remarques finales de l'agent

| # | Affirmation | Src | Verdict | Vérification |
|---|---|---|---|---|
| 1 | Les fiches par ville reviennent dans l'ordre des identifiants | S | C | les « sélections » de Gand, Namur, Arras et Courtrai sont exactement les 12 premiers identifiants |
| 2 | La recherche « Liège » compte Grivegnée et Ougrée | S | **I** | l'école (WAL210) est à Sclessin, sur la commune de Liège, sur un terrain acheté en 1913 par la commune d'Ougrée. Ougrée elle-même appartient à Seraing |

---

## Totaux

| Verdict | Serveur | Connaissances générales | Total |
|---|---|---|---|
| CONFORME | 212 | 4 | 216 |
| FAUX | 2 | 0 | 2 |
| IMPRÉCIS | 15 | 0 | 15 |
| INVÉRIFIABLE | 1 | 0 | 1 |
| **Total** | **230** | **4** | **234** |

Origine des 17 erreurs (F + I) :

- **Héritées du corpus (5)** :
  - FAUX : Q12 (critère A pour Lens).
  - IMPRÉCIS : Q4 (1932-1935), Q8 (1925), Q14 (Raymond Vaerwyck-Suys omis), Q20 (dates de Saint-Jean-Baptiste).
- **Introduites par l'agent (12)** :
  - FAUX : Q13 (Roger-Salengro à Roubaix).
  - IMPRÉCIS : Q12 (citation de la frise attribuée à la gare) ; 9 entrepreneurs ou sculpteurs donnés comme coarchitectes (Q17 × 6, Q19, Q24 × 2) ; remarque sur Ougrée.

Aucune erreur dans les 4 affirmations de connaissance générale.

**Abstentions et réserves (10, non comptées comme erreurs).**
- Q9 à Q13 : l'agent refuse de juger le style, « ce n'est pas un verdict » (5).
- Q14 : la liste est incomplète, « il faut interroger à nouveau » (1).
- Q15 : la date de 1910 n'est pas vérifiée (1).
- Q22 : les absences ne sont pas vérifiées (1).
- Q23 : le corpus peut manquer des piscines (1).
- Q24 : le corpus ne dit rien sur les horaires ni les visites (1).

---

## ERREURS DU CORPUS

### A. Le corpus diverge de la notice officielle

1. **BRU069, Saint-Augustin de Forest.**
   - Corpus : construite de 1933 à 1935 (`year_start` 1933).
   - Notice 28892 : « édifié en 1932-1935 » ; intervenants « 1932-1935 ».
2. **HDF020, salle des fêtes de Lille-Fives.**
   - Corpus : `year_start` 1926.
   - Mérimée PA59000062 : « Année(s) de campagne de construction : 1925 ».
3. **FLA300, maison du notaire Viaene (Gand).**
   - Corpus : seul Henri Vaerwyck-Suys est dans le champ `architects`.
   - Notice 306544 : « Henri en Raymond Vaerwyck-Suys ». La description du corpus nomme d'ailleurs les deux.
4. **removals.json, HDF009, gare de Lens.**
   - Corpus : critère A (« Art déco seulement atténué »).
   - Mérimée PA00108328 : la notice ne mentionne pas l'Art déco ; la citation retenue décrit la frise de Labouret. Le critère juste est C.
5. **removals.json, WAL082, Saint-Aybert de Bléharies.**
   - Corpus : critère A, avec la citation « exemple rare dans l'architecture religieuse du 20e siècle ».
   - Notice 57093-INV-0001-02 : la notice ne nomme pas l'Art déco, et la citation n'atténue rien. Le critère juste est C.
6. **Biographie de Jef Huygh, périmée.** Elle dit : « Le corpus retient aussi la maison De Harp […] une maison à Malines (vers 1925) ». Or les deux ont été retirées le 28 octobre 2026 : FLA010 (critère B) et FLA053 (critère D).
7. **BRU003, villa Empain.**
   - Corpus : construite de 1931 à 1934 (année 1934).
   - Notice 16139 : « conçue en 1930 » ; permis de 1930, 1931 et 1932 ; dépendance de 1932. Elle ne donne pas 1934, qui vient de Wikipédia.
8. **Biographies, écarts mineurs.**
   - Diongre : Saint-Jean-Baptiste « 1930-1932 ». La notice 34764 donne 1932 et la notice 28892 « 1931-1933 ».
   - Blomme : Hôtel Wielemans « vers 1924-1927, d'inspiration Art déco ». La notice 15868 dit « conçu en 1926 », « Art Déco mâtiné d'influences hispano-mauresques ». La fiche BRU047 est juste ; la biographie ne l'est pas.

### B. Fiches gardées alors que la notice emploie une formule que les critères publiés excluent

La notice et la fiche concordent sur les faits, mais la fiche semble contredire les critères A ou B de `removals.json`. C'est à trancher, car le champ `style` prévoit des catégories « reg », « ecl » et « ad-mod » qui servent peut-être de dérogation.

1. **HDF020, Lille-Fives** (Q8). Mérimée : « façade […] d'inspiration éclectique **teintée d'Art déco** ». Critère A.
2. **WAL094, temple méthodiste de Liège** (Q16, Q24). Notice : « temple protestant de style moderniste **teinté d'Art Déco** ». Critère A.
3. **WAL097, rue Basse-Wez 341-345 à Liège** (Q16). Notice : « style moderniste **teinté d'Art Déco** » ; style « Moderniste ». Critère A.
4. **WAL100, Mémorial interallié de Cointe** (Q16). Notice : « **de tendance Art Déco** » ; style « Moderniste ». La règle stricte exclut « de tendance ».
5. **WAL112, piscine de Mouscron** (Q23). Notice : « **Teintées de réminiscences Art déco** » ; style « moderniste ». Critère A.
6. **FLA086, villa Lauwers à Courtrai** (Q18). Notice : « **art-deco-beïnvloede cottage** » ; style « cottagestijl ». Critères A et B.
7. **FLA115, villa Beverlaai 10 à Courtrai** (Q18).
   - Notice d'inventaire 59350 : aucune mention de l'Art déco.
   - Arrêté (aanduidingsobject 12833) : « villa régionale à touche Art déco ».
   - Critère B.
8. **WAL113, Bon-Pasteur de Mouscron** (Q24), cas limite. Notice : « modernisme sage, **encore proche de l'Art déco** » ; l'Art déco n'est « résolument choisi » que pour le mobilier et l'intérieur.

Non retenu comme erreur : **WAL120, Stade des Jeux de Namur**. La date de 1910 et le style Art déco sont bien ceux de la notice : « millésimée de 1910 », « style Art déco, aux fortes influences Sécession viennoise ». Le soupçon de l'agent porte donc sur la notice elle-même, pas sur le corpus.

---

## Erreurs de raisonnement

1. **Mauvaise ville (Q13).** L'agent place la « piscine Roger-Salengro » à Roubaix parce qu'elle est sortie d'une recherche faite pour Roubaix. Elle est à Bruay-la-Buissière ; la ville figure dans son adresse retirée.
2. **Critère accepté sans lire la citation (Q12).** L'agent écrit que l'Art déco « n'est qu'atténué dans la notice », alors que la citation qu'il donne ne parle pas d'Art déco. Il prête aussi à la gare un jugement qui porte sur la frise en mosaïque. La donnée du serveur était fausse, mais la contradiction se voyait dans la réponse même.
3. **Rôles effacés, de façon systématique (9 cas).** À la question « donne l'architecte », l'agent met des entrepreneurs et des sculpteurs au rang d'auteurs, alors que le serveur donne leur rôle :
   - entrepreneurs : Vandecasteele, Pichon, Delamotte, Lantoine, Girard (Arras), Rouzeeuw (Warneton) ;
   - sculpteurs : Gillain (Bray), Rik Sauter (villa Sauter).

   Il distingue pourtant bien les sculpteurs à la question 3.
4. **« Une sélection » présentée comme une recommandation (Q14 à Q18).** Pour Gand, Namur, Arras et Courtrai, les listes sont les 12 premiers identifiants, et non un choix de bâtiments à voir. L'agent le reconnaît dans ses remarques, mais la réponse à « quels bâtiments voir ? » reste arbitraire.
5. **Absences non vérifiées (Q22).** L'agent conclut que la brasserie Wielemans et le cinéma Métropole ne sont pas dans les fiches de Blomme, sans interroger `search_removals`, qu'il avait pourtant utilisé aux questions 10 et 11. Les deux sont des retraits (critères E et C). Ce n'est pas faux, mais c'est incomplet.
6. **Compte incohérent (Q19).** « J'en lis 11 dans la réponse, dont 10 sont détaillées ci-dessous », puis 11 œuvres listées.
7. **Généralisation sur Ougrée (remarques).** Une école de Sclessin (Liège), bâtie par l'ancienne commune d'Ougrée, devient « Ougrée comptée dans Liège ».
