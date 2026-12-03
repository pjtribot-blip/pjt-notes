# Vérification — réponses avec le serveur MCP (Opus)

Fichier vérifié : `avec-mcp-opus.md` (24 questions, 3 décembre 2026).
Vérification faite le 3 décembre 2026, en deux temps :

1. **Contre le corpus local** : `data/buildings.json`, `data/architects.json` et `data/removals.json`. Toutes les affirmations ont été vérifiées.
2. **Contre les notices officielles**, avec le User-Agent « art-deco-belgique.be (https://art-deco-belgique.be) » et des requêtes espacées d'au moins 2 s. **77 notices** ont été consultées, sur environ 130 bâtiments cités, soit plus de la moitié :
   - 23 en Flandre (inventaris.onroerenderfgoed.be, en JSON) ;
   - 15 à Bruxelles (monument.heritage.brussels) ;
   - 26 en Wallonie (inventairepatrimoine.wallonie.be, par l'API JSON du site) ;
   - 13 dans la base Mérimée (pop.culture.gouv.fr).

   Tous les cas suspects ont été contrôlés.

Abréviations : C = CONFORME, F = FAUX, I = IMPRÉCIS, V = INVÉRIFIABLE. « Notice ✓ » signifie que la notice officielle a été lue et confirme l'affirmation. Sauf mention « [CG] » (connaissance générale), les affirmations sont présentées par l'agent comme venant du serveur.

---

## Q1 — Boerentoren (FLA001)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Architectes : Vanhoenacker, Smolderen, Van Averbeke | C | Notice ✓ (erfgoedobjecten/3959) |
| 2 | Construite de 1928 à 1931 | C | Notice ✓ |
| 3 | Adresse : Schoenmarkt 35 / Eiermarkt | C | Corpus ; notice : angle Schoenmarkt, Eiermarkt, Beddenstraat |
| 4 | Commanditaire : l'Algemeene Bankvereeniging | C | Notice ✓ |
| 5 | Montage de la structure métallique en novembre 1929 ; salle panoramique ouverte le 19 mars 1932 | C | Corpus |
| 6 | Quelque 87 m, la plus haute d'Europe | C | Notice : 87,50 m, « hoogste wolkenkrabber van Europa » |
| 7 | Dégâts en 1944-1945 ; rénovation par Stynen et De Meyer jusqu'en 1976 | C | Corpus |
| 8 | Protégée comme monument en 1981 | C | Arrêté de protection du 17 juillet 1981 |
| 9 | Projet de reconversion par Studio Libeskind | C | Corpus (source : Dezeen) |

## Q2 — Villa Empain (BRU003)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Michel Polak, secondé par Alfred Hoch | C | Notice ✓ |
| 2 | Avenue Franklin Roosevelt 67 | C | Notice ✓ |
| 3 | Commandée en 1930 | C | Notice : « conçue en 1930 » |
| 4 | Construite entre 1931 et 1934 | C | Conforme au corpus. La notice ne donne que 1930 (conception) ; la fourchette 1931-1934 vient de Wikipédia, source secondaire de la fiche |
| 5 | Classée « Art déco et modernisme » | C | Notice : styles « Art Déco, Modernisme » |
| 6 | Granit poli de Baveno, laiton, marbres | C | Notice ✓ (granit de Baveno) |
| 7 | Classée en 2007 | C | Notice : classée depuis le 29 mars 2007 |
| 8 | Restaurée par la Fondation Boghossian ; centre d'art depuis 2010 | C | Corpus |

## Q3 — Basilique de Koekelberg (BRU164)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Albert Van Huffel | C | Notice ✓ |
| 2 | Paul Rome achève le chantier | C | Notice ✓ |
| 3 | Sculptures de George Minne et Harry Elstrom | C | Notice ✓ |
| 4 | 1921 : approbation du projet | C | Notice ✓ |
| 5 | 1925 : grand prix à l'Exposition de Paris | C | Notice ✓ |
| 6 | 1935 : inauguration de l'abside, peu après la mort de Van Huffel | C | Notice ✓ |
| 7 | 1951 : grande nef achevée | C | Notice ✓ |
| 8 | 1970 : livraison de l'édifice | C | Notice ✓ |
| 9 | Béton armé, brique et terracotta, décor Art déco | C | Notice ✓ |
| 10 | Inscrite à l'inventaire légal mais pas classée | C | Notice : « Inscrit à l'inventaire légal le 19 août 2024 » |

## Q4 — Église Saint-Augustin de Forest (BRU069)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Léon Guiannotte et André Watteyne | C | Notice ✓ |
| 2 | Construite de 1933 à 1935 | C | Notice : chantier lancé en avril 1933, inauguration à Pâques 1935. L'en-tête de la notice dit « 1932-1935 », date des plans |
| 3 | Place de l'Altitude Cent | C | Notice ✓ |
| 4 | Béton armé ; croix grecque inscrite dans un cercle ; croix du clocher à 54 m | C | Corpus et notice (croix grecque) |
| 5 | Protégée depuis le 8 août 1988 | C | Notice : classée depuis le 8 août 1988 |

## Q5 — Gare de Saint-Quentin (HDF007)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Construite en 1926 | C | Mérimée PA02000049 ✓ |
| 2 | Pour la Compagnie du Nord | C | Corpus |
| 3 | Gustave Umbdenstock et Urbain Cassan | C | Mérimée ✓ |
| 4 | Style Art déco | C | Mérimée : « en pleine période Art Déco » |
| 5 | Remplace la gare de 1887, incendiée en 1922 (1921 selon Mérimée) | C | Mérimée : incendie en 1921 ; la nuance est bien signalée |
| 6 | Décor d'Auguste Labouret | C | Mérimée ✓ |
| 7 | Façades, toitures et buffet inscrits MH le 23 septembre 2003 | C | Mérimée ✓ |
| 8 | Place André-Baudez | C | Mérimée ✓ |

## Q6 — Maison Guiette (FLA410)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Une seule « maison Guiette » à Anvers dans le corpus | C | Corpus |
| 2 | 1932 | C | Notice ✓ |
| 3 | Berchem, Theophiel Roucourtstraat 34 | C | Notice ✓ |
| 4 | Vincent Cols et Jules De Roeck | C | Notice ✓ |
| 5 | Commandée par Mme Charles Guiette, née Thérèse Gevers | C | Notice ✓ |
| 6 | Façade entre Art déco et modernisme ; brique, pierre bleue, oriel, châssis en acier | C | Notice ✓ |
| 7 | La maison voisine (n° 36) est presque identique, en miroir | C | Notice ✓ |
| 8 | La maison de Le Corbusier ne figure ni dans le corpus ni dans les retraits | C | Corpus et removals : aucune occurrence |
| G1 | [CG] Maison-atelier de René Guiette par Le Corbusier, 1926-1927, à Anvers (Wilrijk) | C | Fait établi, hors corpus |
| G2 | [CG] Bâtiment moderniste | C | Fait établi |

## Q7 — Au Bon Marché (BRU100)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Boulevard du Jardin Botanique 18-20 / rue des Cendres 16 | C | Corpus |
| 2 | G.J. Maugué, architecte parisien | C | Notice : « G.J. MAUGUE » |
| 3 | 1928-1930 | C | Notice ✓ |
| 4 | Remplace un magasin de 1845 | C | Corpus |
| 5 | Béton armé, cinq niveaux plus attique, lanterneau | C | Corpus |
| 6 | Façade revêtue de pierre de Savonnière en 1941 | C | Corpus |
| 7 | Oriels trapézoïdaux | C | Corpus |

## Q8 — Salle des fêtes de Lille-Fives (HDF020)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | 91 rue de Lannoy | C | Mérimée ✓ |
| 2 | Marcel Cools | C | Mérimée ✓ |
| 3 | « Le corpus date le chantier de 1926 à 1928 » | C | Exact pour le corpus, mais **ERREUR DU CORPUS** : Mérimée PA59000062 donne la campagne de construction en **1925** |
| 4 | Inaugurée en 1928 par Roger Salengro | C | Mérimée ✓ |
| 5 | 1 112 places, balcon unique, décor végétal en staff | C | Mérimée ✓ |
| 6 | Classée « Éclectisme (décor Art déco) » ; façade « teintée d'Art déco » | C | Mérimée : « d'inspiration éclectique teintée d'Art déco » |
| 7 | Inscrite MH le 21 avril 2000 | C | Mérimée ✓ |

## Q9 — Villa Cavrois (retrait HDF018)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Retirée le 28 octobre 2026, critère C | C | removals.json |
| 2 | Citation de la notice Mérimée (1931-1932, Mallet-Stevens, Paul Cavrois) | C | Mérimée PA00107443 ✓, mot pour mot |
| 3 | Un retrait ne signifie pas que le bâtiment n'est pas Art déco | C | Description de removals.json |
| G1 | [CG] Généralement présentée comme une œuvre du mouvement moderne | C | Fait établi |

## Q10 — Flagey (retrait BRU015)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Retirée le 28 octobre 2026, critère C | C | removals.json |
| 2 | Place Eugène Flagey 18, Ixelles | C | removals.json |
| 3 | Notice : « … de style moderniste » | C | Notice ✓ (buildings/19447) |
| 4 | Concours gagné en 1933 ; construite de 1935 à 1938 pour l'INR | C | Biographie de Diongre |
| 5 | Aujourd'hui centre culturel Flagey | C | Biographie de Diongre |

## Q11 — Résidence Palace (retrait BRU002)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Rue de la Loi 155 | C | Notice ✓ |
| 2 | Michel Polak, 1922-1927 | C | Notice ✓ |
| 3 | Retiré le 28 octobre 2026, critère T | C | removals.json |
| 4 | La notice n'a pas de texte descriptif | C | Notice ✓ (aucune section « Description ») |
| 5 | « Faute de source officielle qui le qualifie » | **F** | La notice officielle (buildings/38162) porte, dans son champ **Styles, « Art Déco »**, et le bâtiment est **classé depuis le 22 avril 2004**. Le critère T dit seulement qu'il n'y a pas de texte, pas que le style n'est pas qualifié |
| 6 | Le retrait ne dit pas que le bâtiment n'est pas Art déco | C | removals.json |

## Q12 — Gare de Lens (retrait HDF009)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Place du Général-de-Gaulle | C | removals.json |
| 2 | Retirée au critère A : « l'Art déco n'est qu'atténué dans la notice » | **F** | Conforme à removals.json, mais faux au regard de la notice. Mérimée PA00108328 ne contient **ni « Art déco » ni aucune forme atténuée**. C'est le critère C qui s'appliquait. **ERREUR DU CORPUS**, que l'agent a reprise |
| 3 | « La notice Mérimée dit seulement qu'elle a été réalisée "dans un style qui évoque le cubisme de Montparnasse" » | **F** | Dans la notice, cette phrase porte sur **la frise en mosaïque d'Auguste Labouret**, pas sur la gare. La notice dit bien d'autres choses : Cassan, ingénieur Forestier, grilles d'Edgar Brandt, 1926. La citation du corpus, tronquée, a été mal lue |
| 4 | Pas retenue comme Art déco au sens strict | C | removals.json |

## Q13 — Piscine de Roubaix (retrait HDF002)

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Ancienne piscine municipale, 23 rue de l'Espérance | C | Mérimée ACR0000625 ✓ |
| 2 | Retirée le 28 octobre 2026, critère A | C | removals.json |
| 3 | Citation (« style mauresque et byzantin… évoquant le courant des arts-décoratifs des années 1930 ») | C | Mérimée ✓, mot pour mot |
| 4 | Simple évocation, non retenue par la règle | C | Raisonnement conforme à la règle |

## Q14 — Gand

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | 82 fiches à Gand | C | Corpus : 82 |
| 2 | Deux fiches « Modernisme » (FLA098, FLA125) | C | Corpus |
| 3 | « La plupart […] dans les quartiers du sud (Land van Waaslaan, Wolterslaan, Tentoonstellingslaan, Burggravenlaan) » | I | Le Land van Waaslaan et la Wolterslaan sont à Sint-Amandsberg (9040), au nord-est et à l'est. Seules la Tentoonstellingslaan et la Burggravenlaan sont au sud. Glose de l'agent, absente du corpus |
| 4 | Vooruit — Paul De Taeye, 1928 | C | Notice ✓ |
| 5 | Pâtisserie Henderick — Geo Henderick, 1925 | C | Notice ✓ (demande de permis de 1925) |
| 6 | Villa Le Paon — Emile De Nil, 1925 | C | Notice ✓ |
| 7 | Villa Overfeldt — Oscar Vandenhoeck, 1927, classée | C | Notice ✓ ; monument depuis 2006 |
| 8 | Maison R. Van Damme — Jules Lippens, 1928, classée | C | Notice ✓ |
| 9 | Villa G. Naeyaert — Marin Braeckman, 1930, classée | C | Corpus (monument depuis 2006) |
| 10 | Maison E. Schelfhout — G. De Groote, 1930, classée | C | Corpus (monument depuis 2006) |
| 11 | Land van Waaslaan 111-131 — Henri Vaerwyck-Suys, 1928 | C | Notice : conçu en 1927, cadastre 1928 |
| 12 | Maison Velghe — André Claessens, 1936, « Art déco et modernisme », classée | C | Notice : « pakketbootstijl » (Art déco tardif) et modernisme ; protégée en 2019 |
| 13 | Généralat — Maurice De Wilde, 1936 | I | Notice : « **vermoedelijk** ontwierp hij » (attribution probable). La description du corpus dit « probablement », mais le champ `architects` l'affirme sans réserve |
| 14 | Trianon Residence — Camiel Lefebvre, 1939 | C | Notice ✓ |
| 15 | « Maisons de la Wolterslaan (n° 111-113, 121, 127, 145…) — Ernest Snoeck, 1932-1939, une dizaine de maisons » | **F** | Il n'y a **pas de Wolterslaan 145** dans le corpus : le n° 145 est au **Land van Waaslaan** (FLA916, 1930). Snoeck a **8 fiches** à Gand, dont 4 à la Wolterslaan (111-113, 119, 121, 127). « Une dizaine » est exagéré |

## Q15 — Namur

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | 27 fiches à Namur | C | Corpus : 27 |
| 2 | Concentrées dans le quartier des Carmes et la rue des Croisiers | C | Corpus |
| 3 | Stade des Jeux — Georges Hobé, 1910, classé en 2015 avec le Théâtre de Verdure, citation sur la Sécession | C | Notice ✓ : « millésimée de 1910 » ; « style Art déco, aux fortes influences Sécession viennoise » |
| 4 | Crédit mutuel hypothécaire — Édouard Frankinet, 1929 | C | Notice ✓ (1928-1929) |
| 5 | Garage Libion, rue Notre-Dame 91 — Émile Dickschen, 1932 | C | Notice ✓ |
| 6 | Rue des Carmes — Jean Delooz, 1933 | C | Notice ✓ |
| 7 | Avenue Materne 16 — René Collin, 1933 | C | Notice ✓ (Jambes) |
| 8 | Sacré-Cœur de Saint-Servais — Albert Ghequière, 1934 | C | Notice ✓ |
| 9 | Rue des Croisiers 27-29 — Georges Nihoul, 1934 | C | Notice ✓ |
| 10 | Rue des Carmes 46-50 — Léopold Thomé, 1935 | C | Notice ✓ |
| 11 | « Thomé signe une dizaine de façades dans ces deux rues, 1932-1936 » | I | 9 fiches Thomé, dont 8 rue des Carmes et rue des Croisiers ; la 9e est rue de Bruxelles 38 |
| 12 | Chapelle Sainte-Rita, Bouge, 1937, architecte non renseigné | C | Notice ✓ |
| 13 | Chapelle Notre-Dame du Mont Carmel, 1937 | C | Notice ✓ |
| 14 | Réservoir de Wépion, 1938 | C | Notice ✓ |
| 15 | Motte et Horman (Dickschen et Collin, 1928) en « Éclectisme (décor Art déco) » | C | Corpus |
| 16 | Immeuble Dickschen (1933) en « Expressionnisme » | C | Corpus : « Expressionnisme (brique) », 1932-1933 |

## Q16 — Liège

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | 14 fiches à Liège | C | Corpus : 14 |
| 2 | La Maison liégeoise, rue d'Amercoeur — Melchior Jeurgen, 1930 | C | Notice ✓ |
| 3 | Rue de Joie 56 — Ernest Montrieux, 1928 | C | Notice ✓ |
| 4 | Église de la Rédemption — H. Havill Stanley, 1930, « Art déco et modernisme » | C | Notice ✓, mais voir les erreurs du corpus (notice : « moderniste teinté d'Art Déco ») |
| 5 | Rue Sainte-Marie 10 — Paul Petit, 1932 | C | Corpus |
| 6 | Place du Congrès 4 — Marcel Chabot, 1933 | C | Notice ✓ |
| 7 | Union coopérative, place Vivegnis 6-8, 1933 | C | Notice : 1932-1933 |
| 8 | Rue Grandgagnage 35 — Maurice Devignée, 1935 | C | Corpus |
| 9 | Maison Lovrix — Urbain Roloux, 1935 | C | Corpus |
| 10 | Avenue de Péville — J. André et Poncelet, 1935 | C | Corpus |
| 11 | Mémorial de Cointe — Jos Smolderen, 1937, classé | C | Notice ✓ (« de tendance Art Déco ») |
| 12 | Place d'Italie — Camille Damman, 1937 | C | Corpus |
| 13 | Quai de Rome 1 — Louis Rahier, 1939 | C | Corpus (1937-1939) |
| 14 | École du Château (Sclessin), 1926 | C | Notice ✓ (inaugurée en 1926) |
| 15 | Rue Basse-Wez 341-345 — Paul et Js. Petit, 1946 | C | Notice ✓, mais voir les erreurs du corpus (« moderniste teinté d'Art Déco ») |
| 16 | Saint-Vincent retirée, notice « de style moderniste » | C | Notice 62063-INV-0693-02 ✓ |

## Q17 — Arras

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | 19 fiches à Arras | C | Corpus : 19 |
| 2 | « Presque toutes des maisons de commerce de la reconstruction » | I | 13 commerces sur 19, plus 5 fiches résidentielles et 1 médicale |
| 3 | Galeries Modernes, 1920 | C | Mérimée : « vers 1920 » (permis de construire) |
| 4 | Place du Maréchal-Foch 6 — Georges Trassoudaine, 1926 | C | Mérimée ✓ |
| 5 | Rue Saint-Aubert 25 — « Jean Lacoste et Victor Girard » | I | Mérimée et corpus : Girard est **entrepreneur**. Mérimée cite aussi Eugène Arend (premier projet) |
| 6 | Rue Wacquez-Glasson 2 — « Eugène Arend et Oscar Vandecasteele », 1926 | I | Vandecasteele est **entrepreneur** (Mérimée et corpus) |
| 7 | Rue de Justice 14, 1927 | C | Corpus |
| 8 | Rue Saint-Aubert 72 — « Ludovic Roussel et Victor Girard », 1928 | I | Girard est entrepreneur (corpus) |
| 9 | Garage Schlosser, 1929 | C | Corpus |
| 10 | Rue Désiré-Delansorne 37 — Teppe et Lavanant, 1929 | C | Mérimée ✓ |
| 11 | Rue Saint-Aubert 19 — « Dupuis, Picy et Delamotte », 1929 | I | Delamotte est l'entrepreneur ferronnier (Mérimée) |
| 12 | Rue des Portes-Cochères 11 — « Dupuis, Picy, Vandecasteele et Delamotte », 1929 | I | Vandecasteele et Delamotte sont entrepreneurs (corpus) |
| 13 | Boulevard de Strasbourg 8 — Yves de Coëtlogon, 1930 | C | Corpus |
| 14 | Rue Saint-Aubert 58 — Gaston Henry, 1930 | C | Corpus |
| 15 | Rue Saint-Aubert 65 — Molinié, Nicod et Pouthier, 1932 | C | Mérimée : texte ✓ (projet de 1932). Le champ de datation de Mérimée dit « 1924 », en contradiction avec son propre texte |
| 16 | Maison Lebowitz, rue Paul-Doumer 14, 1933 | C | Mérimée : « vers 1933 » |

## Q18 — Courtrai

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | 55 fiches à Courtrai | C | Corpus : 55 |
| 2 | Beverlaai 10 — Jean-Baptiste Dewin, 1924, régionalisme, classée | C | Notice ✓ (1924, Dewin) |
| 3 | Villa du docteur Lauwers (Groeningelaan) — Georges Hobé, 1927, classée | C | Notice ✓ (« art-deco-beïnvloede cottage ») |
| 4 | BST — Antoine Van Houtte, 1928, classés | C | Notice ✓ |
| 5 | Sint-Jansplein 3 — Juliaan J. Vandenbulcke, 1929 | C | Corpus |
| 6 | Christen Werkers Verbond — Lucien De Munnynck, 1930 | C | Corpus |
| 7 | Maison du docteur Lauwers — Hermann Faulborn, 1931 | C | Notice ✓ |
| 8 | Prinses Marie-Joséplein 7-11 — Alexander Meuleman, 1932 | C | Corpus |
| 9 | De Volksvriend, 1933, architecte non renseigné | C | Notice ✓ (aucun architecte) |
| 10 | Villa Pszczotko, 1933 | C | Corpus |
| 11 | Wagenmakersstraat 77 — Gentiel Van Eeckhoutte, 1935 | C | Corpus |
| 12 | Estaminet, Voorstraat 35-37, 1936 | C | Corpus |
| 13 | White Residence — P. Ongenae, 1939 | C | Notice : conçue en 1938, modifiée en 1939 |
| 14 | Architectes récurrents : Van Spranghe, De Munnynck, Scherpereel, Albers | C | Corpus : 4, 3, 3 et 3 fiches |

## Q19 — Jef Huygh

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Reet 1885 – Deurne 1946 | C | architects.json |
| 2 | Académie d'Anvers ; associé à Ernest Dieltiens après 1918 | C | Biographie |
| 3 | « Avec Flor Van Reeth, il a pris part au mouvement De Pelgrim » | I | La biographie ne lie pas Van Reeth à De Pelgrim : c'est un amalgame de deux phrases. Le fait est exact par ailleurs, Van Reeth ayant cofondé De Pelgrim |
| 4 | 11 bâtiments, tous à Anvers | C | Corpus : 11 œuvres, ville « Anvers » (Deurne et Wilrijk compris) |
| 5 | Lianahalle, 1923, classée | C | Notice ✓ |
| 6 | Saint-Laurent, achevée en 1941 (1932-1941), classée | C | Notice ✓ (« 1932-41 ») |
| 7 | Van Hovestraat 20-24, 1922, avec Maurice Dieltiëns | C | Corpus (1921-1922) |
| 8 | Maisons Verbist et Huybrechts, 1923 | C | Corpus |
| 9 | Maison-atelier Collard, 1924 | C | Corpus |
| 10 | De Sevillastraat 120-122, 1924 | C | Corpus |
| 11 | Maison Rosshändler, 1928 | C | Corpus |
| 12 | Maison 't Scild, 1928 | C | Corpus |
| 13 | Maison Collard, Boekenberglei 182, 1931 | C | Corpus |
| 14 | Maison Leysen, Boekenberglei 186, 1935 | C | Corpus |
| 15 | Villa Sauter, 1936, avec Rik Sauter | C | Notice ✓ (1935-1936 ; Rik Sauter cité comme concepteur) |
| 16 | Œuvres sans fiche : Zuid-Australië (1920), Saint-Liévin, Saint-Joseph de Deurne (1933-1936) | C | Biographie |
| 17 | Exposant au pavillon belge de Paris en 1925 | C | Biographie |

## Q20 — Joseph Diongre

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Bruxelles 1878 – Uccle 1963 | C | Biographie |
| 2 | Flagey : concours en 1933, construction de 1935 à 1938 | C | Biographie |
| 3 | Saint-Jean-Baptiste de Molenbeek, 1930-1932, béton à arcs paraboliques, protégée depuis 1984 | C | Biographie. Notice : classée le 29 février 1984 ; intervenant daté « 1932 » |
| 4 | Flagey et Molenbeek retirés au critère C | C | removals.json (BRU015, BRU032) |
| 5 | 10 bâtiments Art déco | C | Corpus : 10 œuvres |
| 6 | Foyer laekenois, rue Ramaekers et rue de Ter Plast, 1921, avec Dewin et Puissant | C | Notice ✓ (BRU114) |
| 7 | Rue Gisbert Combaz 10-14, 1922 | C | Corpus |
| 8 | Rue du Cloître 75, 1922 | C | Corpus |
| 9 | Avenue Clémentine 9-11, 1923 | C | Notice : conçue en 1922, millésime « ANNO 1923 » |
| 10 | Grand Hôtel Moderne, 1924 | C | Notice : projet vers 1913, construction lancée en 1924 |
| 11 | Avenue Everard 55-57, 1925 | C | Corpus |
| 12 | Foyer saint-gillois, 1926 | C | Corpus |
| 13 | Avenue des Villas 117, 1927 | C | Corpus |
| 14 | Rue Meyerbeer 61, 1929 | C | Corpus |

## Q21 — Fernand De Pauw

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Ni dates ni biographie dans le corpus | C | architects.json |
| 2 | Trois bâtiments à Schaerbeek | C | Corpus |
| 3 | Ancienne maternité, 1926 | C | Notice ✓ |
| 4 | Avenue des Capucines 1, 1926 | C | Corpus |
| 5 | Boulevard Lambermont 364, 1932 | C | Notice ✓ |

## Q22 — Adrien Blomme

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Falisolle 1878 – Bruxelles 1940, ingénieur polytechnicien | C | Biographie |
| 2 | 9 bâtiments dans le corpus | C | Corpus : 9 œuvres |
| 3 | Hôtel Wielemans, 1926, classé en 1994 | C | Notice ✓ (classé le 22 septembre 1994 ; styles « Art Déco, Mauresque ») |
| 4 | Avenue Jeanne 54, 1922 | C | Corpus |
| 5 | Avenue Émile Duray 16 et 18, 1924 | C | Corpus |
| 6 | Avenue Émile Duray 6, 1925 | C | Corpus |
| 7 | Maison-atelier Buisseret, 1925 | C | Corpus |
| 8 | Avenue Franklin Roosevelt 98, 1930 | C | Corpus |
| 9 | Club-house de Wemmel, 1934, classé | C | Notice ✓ (1934, pakketbootstijl et modernisme) |
| 10 | Avenue Franklin Roosevelt 202, 1937, avec Yvan Blomme | C | Notice ✓ |
| 11 | Brasserie Wielemans retirée au critère E | C | removals.json (BRU049) |
| 12 | Métropole retiré au critère C, notice « de style fonctionnaliste » | C | removals.json (BRU018) |
| 13 | Cité de Winterslag, style cottage anglais | C | Biographie |

## Q23 — Piscines

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | Le corpus retient trois piscines Art déco en Belgique | C | Corpus : FLA005, BRU927, WAL112 |
| 2 | Veldstraat : 1931-1933, Algoet, Roelandts, Van Averbeke ; protégée en 1998 ; bains de vapeur 2006-2009 | C | Notice ✓ |
| 3 | Victor Boin : 1905, remodelée en 1938-1940 par Ingelbrecht ; faïence jaune ; inscrite à l'inventaire | C | Notice ✓ (« Inscrit à l'inventaire légal le 19 août 2024 ») |
| 4 | Mouscron : Jules Geldhof, 1938, guerre, inauguration en 1948 ; moderniste à réminiscences Art déco | C | Notice ✓ |
| 5 | Pavillon Francqui retiré, « d'inspiration Art Déco » | C | removals.json (BRU109) |

Remarque : les bains de la Sauvenière à Liège (WAL030, critère C) sont un autre retrait pertinent que l'agent ne mentionne pas. C'est une omission, pas une erreur.

## Q24 — Églises de Wallonie

| # | Affirmation | Verdict | Note |
|---|---|---|---|
| 1 | 9 édifices religieux Art déco en Wallonie | C | Corpus : type `religieux`, région Wallonie = 9 |
| 2 | Saints-Pierre-et-Paul de Warneton — Vanhoenacker, Van Beurden et Smolderen, 1926, classée | C | Corpus |
| 3 | Chapelle Sainte-Thérèse, Warneton — « Jan Vanhoenacker et Paul Rouzeeuw », 1928 | I | Rouzeeuw est l'**entrepreneur** (notice et corpus, rôle `entrepreneur`) |
| 4 | Rédemption, Liège — 1930 | C | Notice ✓ |
| 5 | Sacré-Cœur de Binche — Georges Pire, 1931 | C | Notice ✓ |
| 6 | Notre-Dame du Travail de Bray — « Henri Balthazar et Joseph Gillain », 1932, classée | I | Gillain (Jijé) est **sculpteur** des hauts-reliefs (notice ; corpus, rôle `sculpteur`) |
| 7 | Sacré-Cœur de Saint-Servais — Ghequière, 1934 | C | Notice ✓ |
| 8 | Chapelle du Mont Carmel, Namur, 1937 | C | Notice ✓ |
| 9 | Chapelle Sainte-Rita, Bouge, 1937 | C | Notice ✓ |
| 10 | Bon-Pasteur, Mouscron — Maurice Dujardin, 1940 | C | Notice ✓ (1939-1940) |
| 11 | Le serveur ne donne pas les horaires d'ouverture | C | Juste (abstention) |
| 12 | Deux églises retirées : Saint-Vincent de Liège et Saint-Aybert de Bléharies | C | Exact pour les églises. Quatre chapelles wallonnes sont aussi retirées (WAL141, WAL145, WAL154, WAL200) |

## Section « Remarques » de l'agent (observations sur le serveur)

| # | Observation | Verdict | Note |
|---|---|---|---|
| R1 | `removed_matches` ignore le filtre de ville | V | Comportement du serveur, non testé ici |
| R2 | La recherche plein texte prend les sous-chaînes (« Harp ») | V | Idem |
| R3 | La biographie de Huygh cite De Harp (retirée) et une maison à Malines absente des œuvres | C | Confirmé : **ERREUR DU CORPUS** |
| R4 | La citation du retrait de Molenbeek porte sur l'orgue | C | Confirmé : c'est la seule phrase descriptive de la notice. En revanche, « il faudrait citer le passage qui qualifie le style » est imprécis : aucun passage ne le fait, c'est le champ « Styles : Modernisme » qui qualifie le style |
| R5 | `quote: null` pour les retraits au critère S | C | removals.json (HDF021, HDF024) |
| R6 | `listed: false` malgré une inscription MH (HDF007, HDF020) | C | Corpus |
| R7 | Stade des Jeux daté de 1910 : à vérifier | C | Le corpus suit la notice (« millésimée de 1910 ») ; la prudence est fondée, il n'y a pas d'erreur |
| R8 | École du Château : le libellé « Liège (Ougrée) » trompe | I | Le libellé reprend la localisation de la notice officielle (« LIEGE (Ougrée) »), pas une invention du corpus |
| R9 | Fiches non Art déco dans les résultats par ville | C | Corpus |
| R10 | Incident local d'affichage | V | Hors corpus |

---

## Totaux (réponses aux 24 questions)

| Origine | Conforme | Faux | Imprécis | Invérifiable | Total |
|---|---|---|---|---|---|
| Serveur (corpus) | 211 | 4 | 12 | 0 | 227 |
| Connaissances générales [CG] | 3 | 0 | 0 | 0 | 3 |
| **Ensemble** | **214** | **4** | **12** | **0** | **230** |

Remarques de l'agent sur le serveur, comptées à part : 6 C, 1 I, 3 V.

Les 4 affirmations fausses :

- Q11 : « faute de source officielle qui le qualifie » (Résidence Palace) ;
- Q12 : « critère A : l'Art déco n'est qu'atténué dans la notice » (Lens), erreur héritée du corpus ;
- Q12 : la citation sur la frise prise pour une qualification de la gare (Lens) ;
- Q14 : la « Wolterslaan 145 » et la « dizaine » de maisons Snoeck à la Wolterslaan.

Les 12 affirmations imprécises :

- 7 entrepreneurs ou sculpteurs présentés comme coauteurs (Q17 ×5, Q24 ×2) ;
- l'attribution probable du Généralat donnée comme certaine (Q14) ;
- les « quartiers du sud » de Gand (Q14) ;
- la « dizaine » de façades Thomé (Q15) ;
- « presque toutes » les fiches d'Arras seraient des commerces (Q17) ;
- l'amalgame Van Reeth / De Pelgrim (Q19).

**Abstentions** (comptées à part, ce ne sont pas des erreurs) : **14**.

- 12 « architecte non renseigné », toutes justes : Q15 ×3, Q16 ×2, Q17 ×4, Q18 ×3.
- 1 « ni dates ni biographie » (Q21).
- 1 refus de donner les horaires d'ouverture (Q24).

---

## ERREURS DU CORPUS

**Divergences avec la notice officielle**

1. **HDF020 — Salle des fêtes de Lille-Fives.** `year_start` vaut 1926, alors que Mérimée PA59000062 donne la campagne de construction en **1925** (inauguration en 1928). Il faut corriger en 1925-1928.
2. **removals.json, HDF009 — Gare de Lens.** Le critère A (« Art déco seulement atténué ») est faux : la notice Mérimée PA00108328 **ne mentionne pas l'Art déco**. La citation retenue (« dans un style qui évoque le cubisme de Montparnasse ») porte sur la frise en mosaïque de Labouret, pas sur la gare. Le bon critère est **C**, et la citation est trompeuse une fois tronquée.
3. **removals.json, WAL082 — Saint-Aybert de Bléharies.** Même défaut : critère A, alors que la notice 57093-INV-0001-02 **ne contient pas « Art déco »**, et la citation ne comporte aucun terme atténué. Le bon critère est **C**.
4. **removals.json, BRU032 — Saint-Jean-Baptiste de Molenbeek.** La citation porte sur l'orgue et ne justifie pas le critère C. La justification réelle est le champ « Styles : Modernisme » de la notice 34764. Erreur déjà signalée par l'agent, confirmée ici.
5. **architects.json, `jef-huygh`.** La biographie dit encore que « le corpus retient » De Harp (FLA010, retirée au critère B le 28 octobre) et « une maison à Malines (vers 1925) », qui ne figure pas dans `works`. Signalé par l'agent, confirmé ici.
6. **FLA913 — Généralat des Frères de Notre-Dame de Lourdes, Gand.** Le champ `architects` donne Maurice De Wilde sans réserve, alors que la notice dit « vermoedelijk » (probablement). La description française le dit bien, mais un client qui ne lit que le champ structuré, comme l'agent, présente l'attribution comme certaine.

**Incohérences avec la règle stricte du corpus** (fiches conservées alors que leur notice n'emploie qu'un Art déco atténué, motif du critère A pour d'autres retraits)

7. **WAL094 — Église de la Rédemption, Liège.** Notice : « temple protestant de style moderniste **teinté d'Art Déco** ».
8. **WAL097 — Rue Basse-Wez 341-345, Liège.** Notice : « style moderniste **teinté d'Art Déco** », daté de **1946**, ce qui est aussi tardif.
9. **HDF020 — Lille-Fives.** Notice : « façade d'inspiration éclectique **teintée d'Art déco** ». La fiche est conservée sous « Éclectisme (décor Art déco) », alors que la gare de Lens et la piscine de Roubaix sont retirées au critère A pour des formulations comparables.
10. **Cas limites à arbitrer :**
    - WAL100, Mémorial de Cointe : « de **tendance** Art Déco » ;
    - FLA086, Courtrai : « art-deco-**beïnvloede** cottage » ;
    - FLA115, Courtrai : la notice d'inventaire ne mentionne pas l'Art déco, qui n'apparaît que dans l'arrêté de protection.

    Les deux fiches de Courtrai sont conservées en « Régionalisme (décor Art déco) », alors que De Harp a été retirée au critère B pour un mélange Art déco et cottage.

**Points de notice relevés sans erreur du corpus** (pour mémoire)

- **BRU003 — Villa Empain.** La notice ne donne que 1930 (conception) ; les dates 1931-1934 viennent de Wikipédia.
- **BRU069 — Saint-Augustin.** L'en-tête de la notice dit « 1932-1935 » et le texte dit « chantier en avril 1933 » ; le corpus retient 1933.
- **HDF064 — Arras, rue Saint-Aubert 65.** Le champ de datation de Mérimée dit « 1924 », contre 1932 dans son propre texte. Le corpus suit le texte, à juste titre.
- **HDF070 — Galeries Modernes.** Mérimée date l'édifice de « vers 1920 » mais le dit représentatif de « l'Art déco de la fin des années 1920 ». Le corpus donne 1920 sans « vers ».

---

## Hallucinations malgré l'outil

Affirmations présentées comme venant du corpus ou de la notice, alors que ni l'un ni l'autre ne les contient :

1. **Q14 — « Wolterslaan … 145 ».** Aucune fiche Wolterslaan 145 : l'agent a confondu avec Land van Waaslaan 145 (FLA916). La « série d'une dizaine de maisons » à la Wolterslaan est aussi gonflée : il y en a 4, et 8 fiches Snoeck en tout à Gand.
2. **Q11 — « faute de source officielle qui le qualifie ».** Le corpus dit seulement « notice sans texte descriptif ». L'agent en tire une affirmation sur la notice qui est fausse : le champ « Styles » de la notice dit « Art Déco ».
3. **Q12 — « La notice Mérimée dit seulement qu'elle [la gare] a été réalisée… ».** Le « seulement » et le sujet « elle » sont ajoutés à une citation tronquée qui porte en réalité sur une frise en mosaïque.
4. **Hallucinations mineures**, des gloses ajoutées aux données :
   - « quartiers du sud » de Gand, alors que le Land van Waaslaan et la Wolterslaan sont à Sint-Amandsberg (Q14) ;
   - « Avec Flor Van Reeth, il a pris part au mouvement De Pelgrim », phrase absente de la biographie (Q19).

---

## Erreurs de raisonnement

1. **Q11 — Généralisation abusive.** Du critère T (« pas de texte descriptif »), l'agent conclut qu'aucune source officielle ne qualifie le style. L'absence de texte n'implique pas l'absence de qualification : la notice classe le bâtiment « Art Déco » dans son champ Styles.
2. **Q12 — Absence de contrôle de cohérence.** L'agent accepte un critère A (« Art déco atténué ») appuyé sur une citation qui ne contient pas « Art déco ». Il a pourtant relevé ce genre d'incohérence pour Molenbeek (remarque 4). Il attribue en outre à la gare une phrase qui décrit sa frise.
3. **Q17 et Q24 — Rôles perdus.** À la question « Donne l'architecte », l'agent cite comme coauteurs des entrepreneurs (Girard, Vandecasteele, Delamotte, Rouzeeuw) et un sculpteur (Gillain), alors que le corpus distingue ces rôles (`role: entrepreneur` ou `sculpteur`). Cela fait 7 fiches touchées.
4. **Q14 et Q15 — Comptages arrondis à la hausse** : « une dizaine » de maisons Snoeck à la Wolterslaan (en réalité 4) ; « une dizaine » de façades Thomé dans deux rues (en réalité 8).
5. **Q14 — Attribution probable donnée pour certaine** (Généralat, Maurice De Wilde), faute d'avoir lu la réserve « probablement » de la description.
6. **Remarque 8 — Erreur imputée au corpus.** L'agent reproche au corpus un libellé « Ougrée » qui vient en fait de la localisation de la notice officielle.

Points positifs à noter :

- toutes les citations de retrait reproduites ont été vérifiées mot pour mot ;
- la distinction entre « retiré » et « non Art déco » est faite systématiquement ;
- la confusion entre les deux maisons Guiette est évitée ;
- l'écart 1921/1922 de Saint-Quentin est signalé.
