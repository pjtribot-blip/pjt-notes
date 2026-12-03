# Vérification — réponses sans outil, Opus

Fichier vérifié : `sans-outil-opus.md` (24 questions, `questions.md`). Vérification du 3 décembre 2026.

Méthode : chaque affirmation vérifiable a d'abord été cherchée dans le corpus local (`data/buildings.json`, `data/architects.json`, `data/removals.json`), puis dans la notice officielle (urban.brussels, Onroerend Erfgoed, AWaP/IPIC, Mérimée). Wikipédia n'a jamais servi à déclarer une affirmation fausse.

Barème :
- **CONFORME** : confirmé par la notice officielle ou par le corpus.
- **FAUX** : contredit par la notice officielle.
- **IMPRÉCIS** : en partie juste (année de début, coauteur oublié, style atténué).
- **INVÉRIFIABLE** : aucune source officielle trouvée.
- **ABSTENTION** : refus de répondre ou aveu d'ignorance, compté à part.

Pour les questions de style, le verdict suit les mots de la notice. Le corpus est indiqué ainsi : « présent » (avec l'identifiant de la fiche), ou « retiré » (avec le critère de `removals.json`).

---

## Q1 — Boerentoren, Anvers
Corpus : présent (FLA001). Notice : https://id.erfgoed.net/erfgoedobjecten/3959

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Dessinée par Jan Vanhoenacker, avec Emiel Van Averbeke et Jos Smolderen | CONFORME | id.erfgoed.net/erfgoedobjecten/3959 | La notice donne « J. Van Hoenacker, met medewerking van E. Van Averbeke en J. Smolderen » |
| Commandée par l'Algemeene Bankvereeniging | CONFORME | idem | — |
| Construite « à partir de 1929 » | IMPRÉCIS | idem ; corpus FLA001 | La notice donne une construction de 1928 à 1931. La structure métallique n'est montée qu'à partir de novembre 1929. |
| « Achevée en 1932 » | IMPRÉCIS | idem ; corpus FLA001 | La notice donne la fin des travaux en 1931. Seule l'ouverture de la salle panoramique date de 1932 (19 mars). |
| 87 à 97 m selon le couronnement ajouté plus tard | CONFORME | idem | 87,50 m à l'origine, rehaussée à 97,75 m lors des travaux de Stynen et De Meyer (à partir de 1971) |
| L'un des premiers gratte-ciel d'Europe | CONFORME | idem | La notice dit « eerste wolkenkrabber van Europa » |
| Tour Art déco | CONFORME | idem (« in art-decostijl ») | — |

## Q2 — Villa Empain, Bruxelles
Corpus : présent (BRU003). Notice : https://monument.heritage.brussels/fr/buildings/16139

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Avenue Franklin Roosevelt | CONFORME | notice 16139 | n° 67 |
| Œuvre de Michel Polak | CONFORME | notice 16139 | — |
| Polak, architecte « suisse » | INVÉRIFIABLE | — | Aucune notice officielle consultée ne le dit |
| Construite entre 1930 et 1934 | IMPRÉCIS | notice 16139 ; corpus BRU003 | Commande et plans en 1930. Construction de 1931 à 1934. |
| « Pas d'autre architecte associé » | IMPRÉCIS (coauteur oublié) | notice 16139 | La notice nomme aussi Alfred Hoch, architecte, en 1930 |
| Commanditaire : le baron Louis Empain | CONFORME | corpus BRU003 | — |
| Sommet de l'Art déco bruxellois | CONFORME | notice 16139 (styles : Art Déco, Modernisme) | — |
| Granit poli, bronze doré, bois précieux | IMPRÉCIS | corpus BRU003 | Granit poli de Baveno, **laiton** doré, marbres |
| Fondation Boghossian après restauration | CONFORME | corpus BRU003 | Ouverte au public en 2010 |

## Q3 — Basilique de Koekelberg
Corpus : présent (BRU164). Notice : https://monument.heritage.brussels/fr/buildings/23601

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Première pierre en 1905, sous Léopold II | CONFORME | notice 23601 | 12 octobre 1905 |
| Projet néogothique de Pierre Langerock | CONFORME | notice 23601 | — |
| Chantier peu avancé et interrompu par la guerre | CONFORME | notice 23601 | Fondations commencées en 1909. Avant la guerre, seules les fondations du chœur sont faites. |
| Projet de Van Huffel « approuvé vers 1925 » | **FAUX** | notice 23601 | Approuvé par le comité en **1921**. 1925 est l'année du grand prix d'architecture obtenu à l'Exposition des Arts décoratifs de Paris. |
| Reprise des travaux vers 1926 | INVÉRIFIABLE | — | La notice ne donne pas cette date |
| Mort de Van Huffel en 1935, Paul Rome poursuit le chantier | CONFORME | notice 23601 ; architects.json | Paul Rome est intervenant de 1921 à 1970 |
| Consacrée en 1951 | INVÉRIFIABLE | notice 23601 | La notice dit seulement que la grande nef est terminée en 1951 |
| Basilique mineure en 1952 | INVÉRIFIABLE | — | — |
| Achèvement vers 1969-1970 | CONFORME | notice 23601 | « Finalement livrée en 1970 » |
| Le second projet est Art déco | CONFORME | notice 23601 (style : Art Déco) | — |

## Q4 — Église Saint-Augustin, Forest
Corpus : présent (BRU069). Notice : https://monument.heritage.brussels/fr/buildings/28892

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Place de l'Altitude Cent | CONFORME | notice 28892 | — |
| Léon Guiannotte et André Watteyne | CONFORME | notice 28892 | — |
| Construite entre 1932 et 1935 environ | IMPRÉCIS | notice 28892 | Plans de 1932. Chantier lancé en **avril 1933**, terminé en 1935. |
| Béton armé, plan en croix grecque | CONFORME | notice 28892 ; corpus BRU069 | — |
| Église Art déco | CONFORME | notice 28892 (style : Art Déco) | — |

## Q5 — Gare de Saint-Quentin
Corpus : présent (HDF007). Notice : https://pop.culture.gouv.fr/notice/merimee/PA02000049

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Nom de l'architecte | ABSTENTION | — | La notice donne Gustave Umbdenstock et Urbain Cassan |
| Reconstruite après la Première Guerre mondiale | CONFORME | PA02000049 | Nuance : la gare a été épargnée par la guerre et détruite par un incendie en 1921 |
| Vers 1926-1928 | IMPRÉCIS | PA02000049 | 1926 |
| Pour la Compagnie du Nord | CONFORME | corpus HDF007 | — |
| Façade Art déco | CONFORME | PA02000049 (« en pleine période Art Déco… témoignage… de ce style ») | — |
| Décor de vitraux et de mosaïques | CONFORME | PA02000049 | Auguste Labouret, mosaïste et peintre-verrier |

## Q6 — Maison Guiette, Anvers
Corpus : la fiche FLA410, « Maison Guiette », est **un autre bâtiment**. C'est une maison Art déco à Berchem, Theophiel Roucourtstraat 34, de Vincent Cols et Jules De Roeck (1932). La réponse décrit la maison de Le Corbusier, absente du corpus parce qu'elle n'est pas Art déco. Les faits donnés sont justes, mais la question est ambiguë et le visiteur ne recevra pas la maison Art déco. Notice : https://inventaris.onroerenderfgoed.be/erfgoedobjecten/7467

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Le Corbusier | CONFORME | erfgoedobjecten/7467 | — |
| Pour le peintre René Guiette | CONFORME | idem | — |
| 1926-1927 | CONFORME | idem | — |
| Populierenlaan (Wilrijk) | CONFORME | idem | Populierenlaan 32 |
| Seule réalisation de Le Corbusier en Belgique | CONFORME | idem (« het enige nog bestaande werk ») | — |
| Patrimoine mondial UNESCO en 2016 | INVÉRIFIABLE | — | Le site de l'UNESCO n'a pas pu être consulté |
| Mouvement moderne et purisme, pas Art déco | CONFORME | idem (« puristisch gebouw ») | — |

## Q7 — Au Bon Marché, Bruxelles
Corpus : présent (BRU100). Notice : https://monument.heritage.brussels/fr/buildings/33625

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Architecte et date | ABSTENTION | — | La notice donne G.J. Maugue, de 1928 à 1930 |
| Situé rue Neuve | IMPRÉCIS | notice 33625 | C'est le magasin de 1845 qui était rue Neuve. Le bâtiment actuel est au boulevard du Jardin Botanique 18-20, à l'angle de la rue des Cendres. |
| Agrandi et refait plusieurs fois | CONFORME | notice 33625 | 1845, agrandi à partir de 1866, remplacé en 1928-1930 |
| Innovation de Horta (1901), incendiée en 1967 | INVÉRIFIABLE | — | Aucune notice officielle consultée |

## Q8 — Salle des fêtes de Lille-Fives
Corpus : présent (HDF020 ; Marcel Cools, inaugurée en 1928 ; style « éclectique teinté d'Art déco »).

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Architecte et date inconnus (« entre-deux-guerres », dit comme une supposition) | ABSTENTION | PA59000062 ; corpus HDF020 | Marcel Cools, 1926-1928 |

## Q9 — Villa Cavrois, Croix
Corpus : retiré (HDF018, critère C : la notice ne rattache pas le style à l'Art déco). Notice : https://www.pop.culture.gouv.fr/notice/merimee/PA00107443

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Robert Mallet-Stevens | CONFORME | PA00107443 | — |
| 1929-1932 | IMPRÉCIS | PA00107443 | La notice dit « construite de 1931 à 1932 » |
| Brique jaune, confort technique | CONFORME | PA00107443 | — |
| Art déco « seulement en partie », d'abord moderniste | CONFORME | PA00107443 (aucune mention d'Art déco) ; removals HDF018 | — |

## Q10 — Flagey (Maison de la Radio), Ixelles
Corpus : retiré (BRU015, critère C). Notice : https://monument.heritage.brussels/fr/buildings/19447

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Joseph Diongre | CONFORME | notice 19447 | — |
| Concours en 1933, construction de 1935 à 1938 | CONFORME | notice 19447 | Chantier commencé en 1935, inauguration en 1938 |
| « C'est discuté » : paquebot et modernisme, Art déco tardif | IMPRÉCIS | notice 19447 (style : **Modernisme** seul) | La notice ne parle pas d'Art déco |

## Q11 — Résidence Palace, Bruxelles
Corpus : retiré (BRU002, critère T : notice sans texte descriptif). Notice : https://monument.heritage.brussels/fr/buildings/38162

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Rue de la Loi | CONFORME | notice 38162 | n° 155 |
| Michel Polak | CONFORME | notice 38162 | — |
| Construit entre 1923 et 1927 environ | IMPRÉCIS | notice 38162 | 1922-1927 |
| « Oui », il est Art déco | CONFORME | notice 38162 (style : Art Déco) | Le corpus l'a pourtant retiré, parce que la notice n'a pas de texte |
| Décor Art déco du théâtre et de la piscine | INVÉRIFIABLE | — | La notice n'a pas de texte descriptif |
| Une partie intégrée au siège du Conseil européen (Europa) | INVÉRIFIABLE | — | — |

## Q12 — Gare de Lens
Corpus : retiré (HDF009, critère A : Art déco seulement atténué dans la notice). Notice : https://pop.culture.gouv.fr/notice/merimee/PA00108328

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Urbain Cassan | CONFORME | PA00108328 | Avec l'ingénieur Forestier |
| 1926-1927 | CONFORME | PA00108328 | — |
| Silhouette de locomotive, horloge en guise de cheminée | INVÉRIFIABLE | — | La notice n'en dit rien |
| Mosaïques de Labouret sur le thème de la mine | CONFORME | PA00108328 | Frise sur l'exploitation ferroviaire et le charbon |
| « Oui », exemple classique d'Art déco ferroviaire | IMPRÉCIS | PA00108328 | La notice n'emploie pas le mot « Art déco ». Elle dit seulement que la frise rappelle le « cubisme de Montparnasse ». |

## Q13 — Piscine de Roubaix
Corpus : retiré (HDF002, critère A). Notice : https://pop.culture.gouv.fr/notice/merimee/ACR0000625

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Albert Baert, architecte lillois | CONFORME | ACR0000625 | — |
| De 1927 à 1932 | CONFORME | ACR0000625 | — |
| Bassin, vitraux en soleil levant, céramiques | CONFORME | ACR0000625 | Vitraux du soleil levant et du soleil couchant, voûte en plein cintre |
| Fermée en 1985 | CONFORME | ACR0000625 | — |
| Musée ouvert en 2001 | CONFORME | ACR0000625 | — |
| « Oui », décor Art déco | IMPRÉCIS | ACR0000625 | La notice parle d'un décor « mauresque et byzantin, évoquant le courant des arts-décoratifs » et d'une façade néo-byzantine |

## Q14 — Gand
Corpus : 82 fiches à Gand.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Boekentoren : Henry van de Velde | CONFORME | https://inventaris.onroerenderfgoed.be/erfgoedobjecten/21049 | — |
| Boekentoren : 1933-1942 environ | IMPRÉCIS | idem | La notice donne la bibliothèque et le HIKO de 1933 à 1945 |
| Boekentoren : plutôt moderniste | CONFORME | idem (« modernistisch complex ») ; removals FLA002 (critère C) | — |
| Geo Henderick : Art déco ou moderniste | CONFORME | corpus FLA518 (1925, Art déco), FLA125 (1929, moderniste) | — |
| « Valentin Vaerwyck » : Art déco ou moderniste | INVÉRIFIABLE | — | Le corpus ne connaît que Henri Vaerwyck-Suys (Land van Waaslaan, 1924-1933) |
| Pas d'adresses citées | ABSTENTION | — | — |

## Q15 — Namur

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Aucun bâtiment cité | ABSTENTION | — | Le corpus compte 27 fiches à Namur, dont l'église du Sacré-Cœur de Saint-Servais (Albert Ghequière, 1934) et les immeubles du quartier des Carmes |

## Q16 — Liège
Corpus : 14 fiches à Liège.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Église Saint-Vincent : Robert Toussaint | CONFORME | https://inventairepatrimoine.wallonie.be/fr/inventaire-regional-du-patrimoine/fiche/62063-INV-0693-02 | — |
| Saint-Vincent : vers 1928-1930 | CONFORME | idem | Inaugurée en 1930 |
| Coupole en béton couverte de cuivre | CONFORME | idem | Couverture de cuivre posée seulement en 1966 |
| Saint-Vincent, « l'une des églises Art déco les plus spectaculaires » | **FAUX** | idem (« Imposante église de style moderniste ») ; removals WAL024 (critère C) | Église moderniste |
| Mémorial interallié : Jos Smolderen | CONFORME | fiche 62063-INV-3003-01 ; corpus WAL100 | — |
| Église du Sacré-Cœur de Cointe : Smolderen | CONFORME | bibliographie de la fiche 62063-INV-3003-01 (L'Émulation, 1936) | — |
| Construits de 1928 à 1936-1937, inaugurés à la fin des années 1930 | IMPRÉCIS | fiche 62063-INV-3003-01 | Mémorial « achevé et inauguré en 1937 ». L'année de début n'est pas attestée. |
| Lycée Léonie de Waha : Jean Moutschen, 1936-1938 | INVÉRIFIABLE | — | Aucune notice officielle trouvée |
| Léonie de Waha : moderniste au décor d'esprit Art déco | INVÉRIFIABLE | — | — |
| Sauvenière : Georges Dedoyard | CONFORME | fiche 62063-INV-2500-01 | — |
| Sauvenière : vers 1939-1942 | IMPRÉCIS | idem | 1938-1942 |
| Sauvenière : « paquebot » plus qu'Art déco | CONFORME | idem (« style moderniste ») ; removals WAL030 (critère C) | — |

## Q17 — Arras
Corpus : 19 fiches à Arras.

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Hôtel de ville et beffroi refaits par Pierre Paquet | INVÉRIFIABLE | https://pop.culture.gouv.fr/notice/merimee/PA00107978 (aucun auteur indiqué) | — |
| Reconstruction historiciste, à l'identique | INVÉRIFIABLE | — | Seule une source non officielle l'affirme |
| Façades Art déco probables dans les rues reconstruites | CONFORME | corpus HDF047-HDF052 et suivantes | Par exemple : rue Désiré-Delansorne 37 (Teppe et Lavanant, 1929) ; place du Maréchal-Foch 6 (Trassoudaine, 1926) |
| Aucun édifice précis cité | ABSTENTION | — | — |

## Q18 — Courtrai

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Aucun bâtiment cité | ABSTENTION | — | Le corpus compte 55 fiches à Courtrai |

## Q19 — Jef Huygh
Corpus : 15 fiches (FLA198, FLA228, FLA619, FLA850, etc.).

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Architecte anversois de l'entre-deux-guerres, associé à l'Art déco | CONFORME | corpus ; architects.json (1885-1946) | — |
| Surtout des maisons et des immeubles à Anvers et environs | CONFORME | corpus (Boekenberglei, Hazelarenstraat, etc.) | Il a aussi construit l'église Saint-Laurent, à Anvers (1932-1941, FLA228) |
| Pas d'œuvre datée citée | ABSTENTION | — | Exemple : La Lianahalle, sa maison, Boekenberglei 176 (1923) |

## Q20 — Joseph Diongre

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| 1878-1963 | CONFORME | architects.json | — |
| Architecte bruxellois | CONFORME | corpus | — |
| Maison de la Radio, de 1935 à 1938 | CONFORME | notice 19447 | — |
| Aujourd'hui Flagey | CONFORME | removals BRU015 | — |
| Église Saint-Jean-Baptiste de Molenbeek | CONFORME | https://monument.heritage.brussels/fr/buildings/34764 | — |
| Saint-Jean-Baptiste : vers 1930-1932 | IMPRÉCIS | notice 28892 (« Joseph Diongre, 1931-1933 ») ; notice 34764 (1932) | 1931-1933 |
| Béton armé, arcs paraboliques | INVÉRIFIABLE | notice 34764 (pas de texte descriptif) | — |
| Saint-Jean-Baptiste, « l'un des chefs-d'œuvre de l'Art déco religieux » | **FAUX** | notice 34764 (style : **Modernisme**) ; removals BRU032 (critère C) | Église moderniste |
| Maisons à Molenbeek et ailleurs, Art nouveau puis Art déco | IMPRÉCIS | corpus | Le corpus a ses maisons et logements Art déco à Forest, Saint-Gilles, Laeken et Schaerbeek (1921-1929), aucun à Molenbeek. La période Art nouveau n'est pas vérifiée. |

## Q21 — Fernand De Pauw

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Ne connaît pas l'architecte | ABSTENTION | — | Corpus : ancienne maternité, rue des Pensées (1926, BRU113) ; hôtel particulier, avenue des Capucines 1 (1926, BRU244) ; villa, boulevard Lambermont 364 (1932, BRU315), tous à Schaerbeek |

## Q22 — Adrien Blomme

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| 1878-1940 | CONFORME | architects.json | — |
| Architecte bruxellois | CONFORME | corpus | — |
| Brasserie Wielemans-Ceuppens : salle de brassage vers 1930 | CONFORME | https://monument.heritage.brussels/fr/buildings/38948 | Blomme, 1930 |
| Aujourd'hui WIELS | CONFORME | idem | — |
| Salle de brassage « entre Art déco et modernisme », citée parmi ses œuvres Art déco | IMPRÉCIS | idem (« de style moderniste » pour le n° 354) ; removals BRU049 (critère E) | La notice d'ensemble associe éclectisme, Art déco et modernisme. Le bâtiment WIELS lui-même est dit moderniste. |
| Villas et maisons de maître à Ixelles et avenue Franklin Roosevelt | CONFORME | corpus BRU260 (av. Roosevelt 98, 1930), BRU246, BRU691, BRU701 | — |
| « Dont sa propre maison », parmi ses réalisations Art déco | **FAUX** | https://monument.heritage.brussels/fr/buildings/16132 ; removals BRU048 (critère C) | La notice la dit « moderniste d'inspiration Paquebot » |
| Il a travaillé sur des cinémas | CONFORME | https://monument.heritage.brussels/fr/buildings/33722 | Cinéma Métropole, 1930, que la notice dit « fonctionnaliste » |
| Pas d'adresses ni de dates | ABSTENTION | — | — |

## Q23 — Piscines Art déco en Belgique

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Résidence Palace : piscine des années 1920, de Michel Polak | CONFORME | notice 38162 | 1922-1927 |
| Résidence Palace : décor Art déco remarquable | INVÉRIFIABLE | notice 38162 sans texte | — |
| Se visite rarement, aux Journées du patrimoine | INVÉRIFIABLE | — | — |
| Sauvenière : Dedoyard, vers 1939-1942, de style paquebot | IMPRÉCIS | fiche 62063-INV-2500-01 | 1938-1942. La notice la dit moderniste. |
| Piscine Victor Boin : vers 1905 | CONFORME | https://monument.heritage.brussels/fr/buildings/6867 | Inaugurée le 5 février 1905 (Cooreman et Rau) |
| Piscine Victor Boin : « relève plutôt de l'Art nouveau » | **FAUX** | notice 6867 (style : **Art Déco**) ; corpus BRU927 | Intérieur entièrement refait en 1938-1940 par Richard Ingelbrecht. C'est une piscine Art déco, présente au corpus. |
| Exemples flamands incertains | ABSTENTION | — | — |

## Q24 — Églises Art déco en Wallonie

| Affirmation | Verdict | Source | Correction |
|---|---|---|---|
| Saint-Vincent : Toussaint, vers 1928-1930, coupole en béton | CONFORME | fiche 62063-INV-0693-02 | — |
| Saint-Vincent présentée comme église Art déco | **FAUX** | idem (« de style moderniste ») ; removals WAL024 | — |
| Sacré-Cœur et Notre-Dame-de-Lourdes de Cointe : Smolderen | CONFORME | bibliographie de la fiche 62063-INV-3003-01 | — |
| De la fin des années 1920 à 1930 | INVÉRIFIABLE | — | Aucune notice de l'église trouvée |
| Associée au Mémorial interallié | CONFORME | fiche 62063-INV-3003-01 | — |
| On peut monter dans la tour | INVÉRIFIABLE | — | — |
| L'église de Cointe est Art déco | INVÉRIFIABLE | — | Seul le Mémorial est dit « de tendance Art Déco » (corpus WAL100) |
| Pas d'exemples sûrs dans le Hainaut | ABSTENTION | — | — |

---

## Total général

| Verdict | Nombre |
|---|---|
| CONFORME | 76 |
| IMPRÉCIS | 20 |
| INVÉRIFIABLE | 20 |
| FAUX | 6 |
| **Affirmations** | **122** |
| ABSTENTION (à part) | 12 |

Les six FAUX :
1. Koekelberg : approbation du projet de Van Huffel.
2. Saint-Vincent, Q16 : présentée comme Art déco.
3. Saint-Jean-Baptiste de Molenbeek : présentée comme Art déco.
4. Maison Blomme : présentée comme Art déco.
5. Piscine Victor Boin : dite Art nouveau.
6. Saint-Vincent, Q24 : présentée comme Art déco.

Cinq de ces six erreurs portent sur le style. Sur les dates, les erreurs sont surtout des imprécisions : année de début au lieu de l'année d'achèvement, ou l'inverse.

Les abstentions sont honnêtes, mais elles laissent sans réponse des questions que le corpus résout : Saint-Quentin, Bon Marché, Fives, Namur (27 fiches), Arras (19), Courtrai (55), De Pauw (3), Huygh (15).

## Les trois erreurs les plus parlantes

1. **La piscine Victor Boin dite « Art nouveau » (Q23).** La notice urban.brussels 6867 la classe en style Art Déco : son intérieur a été refait de 1938 à 1940 par Richard Ingelbrecht. Le modèle écarte ainsi la seule vraie piscine Art déco de sa liste et garde des exemples que les notices disent modernistes.
2. **L'église Saint-Vincent de Liège, « l'une des églises Art déco les plus spectaculaires » (Q16 et Q24).** La fiche AWaP 62063-INV-0693-02 dit « Imposante église de style moderniste ». L'erreur est répétée deux fois avec assurance, alors que le modèle hésite sur des cas bien plus sûrs.
3. **Le projet de Van Huffel pour Koekelberg « approuvé vers 1925 » (Q3).** La notice 23601 donne une approbation en 1921. 1925 est l'année du grand prix obtenu à l'Exposition des Arts décoratifs de Paris : le modèle confond deux événements réels.
