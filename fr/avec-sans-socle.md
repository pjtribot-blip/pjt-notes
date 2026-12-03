---
title: "Avec et sans le socle"
subtitle: "Quatre questions sur l'Art déco belge, posées le même jour au même assistant : une fois de mémoire, une fois branché sur le serveur MCP d'art-deco-belgique.be. La différence ne tient pas à l'intelligence du modèle, mais à ce qu'il peut vérifier."
slug: avec-sans-socle
date: "3 décembre 2026"
number: 86
lang: fr
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#avec-sans-socle
license: CC-BY-4.0
---

# Avec et sans le socle

*Quatre questions sur l'Art déco belge, posées le même jour au même assistant : une fois de mémoire, une fois branché sur le serveur MCP d'art-deco-belgique.be. La différence ne tient pas à l'intelligence du modèle, mais à ce qu'il peut vérifier.*

J'ai souvent écrit qu'un corpus fait pour les agents change ce qu'ils répondent. Il fallait le montrer. Le 2 décembre, j'ai posé quatre questions à deux instances du même assistant, Claude. La première répondait de mémoire, sans aucun outil, comme dans une conversation ordinaire. La seconde n'avait qu'un seul outil : le serveur MCP du corpus Art Déco Belgique, qu'elle a interrogé dix-neuf fois. Les deux réponses sont publiées en entier, avec le journal des appels. J'ai ensuite vérifié chaque affirmation contre le corpus et ses sources.

Les questions étaient simples, du genre de celles qu'un visiteur pose vraiment. Quels bâtiments Art déco voir à Charleroi, avec leur architecte et leur année ? Même question pour Ostende. Le palais Stoclet est-il Art déco ? Qu'a construit l'architecte Marcel Depelsenaire ?

## De mémoire : prudent, et faux là où il est sûr de lui

Il faut d'abord rendre justice à la réponse de mémoire. Elle n'est ni bavarde ni fantaisiste. Elle signale ses doutes, renvoie à l'inventaire wallon et à l'inventaire flamand, refuse d'inventer des adresses. Sur le palais Stoclet, elle est juste : œuvre de Josef Hoffmann, Sécession viennoise, précurseur plutôt qu'exemple de l'Art déco.

Mais ses erreurs se logent exactement là où elle ne doute pas. À Charleroi, elle attribue l'hôtel de ville et son beffroi à « Joseph André et Jacques Depelsenaire ». L'hôtel de ville est de Jules Cézar, lauréat du concours de 1930, et de Joseph André, qui l'a achevé seul ; aucune des sources consultées ne cite de Depelsenaire. L'erreur revient dans la dernière réponse : interrogé sur Marcel Depelsenaire, l'assistant dit honnêtement ne rien savoir de lui, puis propose à la place un « Jacques Depelsenaire », coauteur de l'hôtel de ville. Le doute était sincère ; la correction qu'il suggère est fausse.

À Ostende, il présente le Thermae Palace comme « le grand bâtiment Art déco » de la ville, « d'après moi » de Joseph Viérin, avec ses « volumes en brique » et sa tour. Selon l'inventaire flamand, le Thermae Palace est l'œuvre des architectes parisiens Flegenheimer, Bard et Garella, avec l'Ostendais André-Louis Daniëls ; son extérieur est néoclassique, accordé aux Galeries royales, et seul l'intérieur était Art déco. Le reste de la liste, le Kursaal de Léon Stynen et la poste de Gaston Eysselinck, date de l'après-guerre et relève du modernisme, ce que l'assistant reconnaît lui-même.

Au total, pour Charleroi et Ostende réunis, la réponse de mémoire propose un seul ensemble réellement Art déco, l'hôtel de ville et son beffroi, avec un auteur erroné. Elle ne cite aucune des maisons et aucun des immeubles qui font l'Art déco de ces deux villes.

## Avec le serveur : moins éloquent, mais vérifiable

La seconde réponse est plus sèche, et beaucoup plus riche. À Charleroi, elle donne quatre bâtiments : l'hôtel de ville et le beffroi, attribués à Cézar et André, puis deux immeubles de Marcel Depelsenaire, rue du Collège (1932) et avenue Général Michel (1936). À Ostende, un tableau de douze bâtiments, avec architectes et années, dont le Thermae Palace correctement attribué et décrit : façade néoclassique, intérieur Art déco. Pour Depelsenaire, trois œuvres, dont une maison à Forest que la mémoire du modèle ignorait entièrement.

Elle fait aussi quelque chose que la première ne pouvait pas faire : elle précise d'où vient chaque affirmation. Elle distingue ce que dit le corpus de ce qu'elle sait par ailleurs, et elle ne dit pas que l'hôtel de ville est Art déco : elle rapporte que l'inventaire wallon voit dans ses façades un éclectisme « teinté » d'Art déco, et dans son beffroi un édifice « fortement marqué » par ce style. Sur le palais Stoclet, elle constate qu'il n'est pas au corpus et trouve, dans une autre fiche, l'hôtel Pieper, la phrase qui le situe : un bâtiment Art déco qui « rappelle le Palais Stoclet ».

J'ai vérifié chaque nom, chaque année, chaque date de protection : tout est conforme au corpus, lui-même établi à partir des notices officielles.

## Ce que l'expérience ne montre pas

Le serveur ne rend pas l'agent infaillible. En marge de ses réponses, il a signalé une « incohérence » : le corpus annonce 99 bâtiments classés, alors que dix des douze fiches d'Ostende le sont. Il n'y a là aucune incohérence : Ostende est simplement une ville où la protection est dense. L'agent a tiré d'un échantillon une conclusion fausse sur l'ensemble. Les données étaient justes ; le raisonnement, non.

Il a aussi touché une vraie limite. Le palais Stoclet a été retiré du corpus le 28 octobre, avec la villa Cavrois et Flagey, parce que sa notice ne le décrit pas comme Art déco dans les termes de la règle. La liste des retraits, avec le motif de chacun, était déposée avec les données sur Zenodo, mais le serveur ne l'exposait pas. Un agent pouvait donc constater qu'un bâtiment manquait, sans pouvoir dire si c'était un oubli ou une décision. C'était une lacune du socle. Elle a été corrigée le jour même : le serveur dispose désormais d'un outil qui donne, pour chacun des 338 bâtiments retirés, la date, le critère et la citation qui le justifie, et une recherche sur le palais Stoclet renvoie maintenant le motif de son retrait. L'expérience aura au moins servi à cela.

Enfin, l'expérience est petite : quatre questions, un modèle, un jour. Un autre assistant aurait commis d'autres erreurs. Je ne prétends pas mesurer un taux. Je montre un mécanisme.

## Ce que cela dit

La différence entre les deux réponses ne tient pas à l'intelligence du modèle. C'est le même. Elle tient à ce qu'il peut vérifier. De mémoire, il n'a que des souvenirs statistiques du web, où le Thermae Palace passe volontiers pour Art déco, et où un nom proche peut glisser vers un autre. Avec le serveur, il a des fiches, chacune liée à sa notice, et il peut s'y tenir.

Le plus frappant est ailleurs. La réponse de mémoire est la plus agréable à lire. Elle raconte, elle conseille, elle a le ton d'un guide. La réponse outillée ressemble à une fiche. Un lecteur pressé préférera la première, et c'est elle qui contient les erreurs. C'est le revers de ce que je décrivais dans *La couche oubliée* : les institutions ouvrent la matière sans la voix ; l'assistant sans socle offre la voix sans la matière. Un socle ne rend pas les agents plus éloquents. Il leur donne de quoi répondre de ce qu'ils disent.

## Sources

- Réponse de mémoire, sans outil : [reponses-sans-outil.md](../annexes/avec-sans-socle/reponses-sans-outil.md)
- Réponse avec le serveur MCP, journal des dix-neuf appels et vérifications : [reponses-avec-mcp.md](../annexes/avec-sans-socle/reponses-avec-mcp.md)
- Serveur MCP du corpus : https://art-deco-belgique.be/api/mcp · bâtiments retirés : https://art-deco-belgique.be/data/removals.json
