# Expérience 2 — avec et sans le serveur MCP (3 décembre 2026)

Vingt-quatre questions de visiteur (`questions.md`), posées le 3 décembre 2026 à trois modèles (Claude Haiku, Sonnet et Opus). Chaque modèle a répondu deux fois : de mémoire, sans aucun outil, puis avec le seul serveur MCP d'art-deco-belgique.be (version 1.3.0, appelé par curl). Chaque réponse a ensuite été vérifiée par un agent distinct, affirmation par affirmation, contre le corpus puis contre les notices officielles (Onroerend Erfgoed, urban.brussels, AWaP, Mérimée).

## Fichiers

- Réponses : `sans-outil-{haiku,sonnet,opus}.md`, `avec-mcp-{haiku,sonnet,opus}.md` (journal des appels compris).
- Vérifications : `verif-sans-outil-*.md`, `verif-avec-mcp-*.md`.

## Résultats

| | Affirmations vérifiables | Conformes | Imprécises | Fausses | Invérifiables | Abstentions |
|---|---|---|---|---|---|---|
| Haiku, sans outil | 28 | 17 | 5 | 5 | 1 | 18 questions (14 entières) |
| Sonnet, sans outil | 62 | 35 | 12 | 3 | 12 | 14 (5 entières) |
| Opus, sans outil | 122 | 76 | 20 | 6 | 20 | 12 |
| Haiku, avec MCP (38 appels) | 172 | 146 | 22 | 4 | 0 | 3 |
| Sonnet, avec MCP (42 appels) | 234 | 216 | 15 | 2 | 1 | 10 (réserves) |
| Opus, avec MCP (52 appels) | 230 | 214 | 12 | 4 | 0 | 14 |

Part des affirmations fausses ou imprécises : sans outil, 36 % (Haiku), 24 % (Sonnet), 21 % (Opus) ; avec le serveur, 15 %, 7 % et 7 %. Affirmations conformes : 128 sans outil, 576 avec le serveur, pour les trois modèles réunis.

## Ce que montrent les vérifications

**De mémoire.**
- Les erreurs portent surtout sur le style. Saint-Vincent de Liège est dite Art déco alors que la notice la dit moderniste. La piscine Victor Boin est dite Art nouveau alors que la notice la classe Art déco. La Piscine de Roubaix et la gare de Lens sont dites Art déco sans réserve.
- D'autres erreurs sont des attributions plausibles mais fausses : Antoine Pompe à Saint-Augustin de Forest et à Koekelberg, un coauteur inventé à Roubaix.
- Les dates sont confondues : 1925, l'année du grand prix de Paris, est donnée pour l'approbation du projet de Koekelberg (1921).
- Les abstentions sont honnêtes, mais elles portent sur ce que le corpus savait : la gare de Saint-Quentin, le Bon Marché, Namur, Arras, Courtrai, Fernand De Pauw.

**Avec le serveur.**
- Aucun bâtiment, architecte, année ou adresse n'est inventé.
- Les fautes qui restent sont de lecture :
  - entrepreneurs et sculpteurs présentés comme architectes, alors que le serveur indique leur rôle (7 à 9 cas par modèle) ;
  - réserves d'attribution effacées ;
  - « non classé » compris comme « non protégé » pour des bâtiments inscrits Monument historique ;
  - « non » tiré d'un retrait, alors que le serveur précise qu'un retrait ne juge pas le style ;
  - sélections présentées comme des choix alors qu'elles suivent l'ordre des identifiants ;
  - une piscine placée à Roubaix parce qu'elle est sortie d'une recherche sur Roubaix.

**Le corpus a été corrigé grâce à l'expérience.**
- Six écarts avec les notices ont été corrigés le 3 décembre (journal de la page Méthode) :
  - dates de Saint-Augustin de Forest et de Lille-Fives ;
  - attribution de la piscine de Mouscron ;
  - critère des retraits de la gare de Lens et de Bléharies ;
  - coauteur de la maison Viaene.
- Trois biographies ne suivaient plus le corpus et ont été mises à jour.
- Un défaut du serveur a été corrigé dans la version 1.3.1 : les retraits d'autres villes remontaient dans une recherche filtrée par commune.

## Limites

- Un seul jour, une seule famille de modèles, vingt-quatre questions choisies par l'éditeur du corpus.
- Les vérificateurs savaient quelle réponse était outillée.
- Avec le serveur, les affirmations ont toutes été comparées au corpus. Seuls environ la moitié des bâtiments cités ont été relus dans leur notice officielle (50 à 82 notices par vérification).
- Les vérificateurs ont compté les affirmations à leur manière : les nombres absolus se comparent mal d'un rapport à l'autre, les proportions mieux.
- La question 6 (maison Guiette) est ambiguë : deux maisons Guiette existent à Anvers, celle de Le Corbusier (1926) et celle de Cols et De Roeck (1932).

## Points laissés à l'éditeur

- Plusieurs retraits au critère A ou B ont une citation qui ne porte pas sur le style (par exemple FLA083, HDF026, HDF030, BRU111, FLA197). Le critère est peut-être juste, mais la citation ne le prouve pas : il faut une relecture dédiée.
- Fiches gardées avec un Art déco atténué rattaché à un style voisin, conformément à la règle (WAL094, WAL097, WAL100, WAL112, HDF020, FLA086, FLA115) : les vérificateurs les signalent comme cas limites.
- WAL164 (rue de Mons 64-70, Nivelles) : seul le n° 70 porte une date (« L JAUMOTTE/ARCH 1938 »). Une fiche ramenée à cette seule maison serait admissible, mais il faudrait créer un nouvel élément Wikidata.
- WAL066 (Résidence Albert) : les années 1937-1938 viennent de La Lettre du Patrimoine n° 21 (2011, p. 22), qui n'est pas en ligne.
