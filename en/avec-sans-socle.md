---
title: "With and without the foundation"
subtitle: "Four questions about Belgian Art Deco, put on the same day to the same assistant: once from memory, once connected to the MCP server of art-deco-belgique.be. The difference does not lie in the model's intelligence, but in what it can check."
slug: avec-sans-socle
date: "3 december 2026"
number: 86
lang: en
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#avec-sans-socle
license: CC-BY-4.0
---

# With and without the foundation

*Four questions about Belgian Art Deco, put on the same day to the same assistant: once from memory, once connected to the MCP server of art-deco-belgique.be. The difference does not lie in the model's intelligence, but in what it can check.*

I have often written that a corpus made for agents changes what they answer. It had to be shown. On 2 December, I put four questions to two instances of the same assistant, Claude. The first answered from memory, without any tool, as in an ordinary conversation. The second had a single tool: the MCP server of the Art Déco Belgique corpus, which it queried nineteen times. Both answers are published in full, with the log of calls. I then checked every statement against the corpus and its sources.

The questions were simple, the kind a visitor actually asks. Which Art Deco buildings should one see in Charleroi, with their architect and year? The same question for Ostend. Is the Stoclet Palace Art Deco? What did the architect Marcel Depelsenaire build?

## From memory: cautious, and wrong where it is sure of itself

Justice must first be done to the answer from memory. It is neither verbose nor fanciful. It flags its doubts, refers to the Walloon and Flemish inventories, refuses to invent addresses. On the Stoclet Palace, it is right: a work by Josef Hoffmann, Viennese Secession, a forerunner rather than an example of Art Deco.

But its errors lodge exactly where it does not doubt. In Charleroi, it attributes the city hall and its belfry to “Joseph André and Jacques Depelsenaire”. The city hall is by Jules Cézar, winner of the 1930 competition, and by Joseph André, who completed it alone; none of the sources consulted mentions a Depelsenaire. The error returns in the last answer: asked about Marcel Depelsenaire, the assistant honestly says it knows nothing about him, then offers instead a “Jacques Depelsenaire”, co-author of the city hall. The doubt was sincere; the correction it suggests is false.

In Ostend, it presents the Thermae Palace as the city's “great Art Deco building”, “as far as I know” by Joseph Viérin, with its “brick volumes” and its tower. According to the Flemish inventory, the Thermae Palace is the work of the Parisian architects Flegenheimer, Bard and Garella, with the Ostend architect André-Louis Daniëls; its exterior is neoclassical, in keeping with the Royal Galleries, and only the interior was Art Deco. The rest of the list, Léon Stynen's Kursaal and Gaston Eysselinck's post office, dates from after the war and belongs to modernism, as the assistant itself acknowledges.

In all, for Charleroi and Ostend together, the answer from memory offers a single genuinely Art Deco ensemble, the city hall and its belfry, with a wrong author. It cites none of the houses and none of the buildings that make up the Art Deco of these two cities.

## With the server: less eloquent, but verifiable

The second answer is drier, and much richer. In Charleroi, it gives four buildings: the city hall and the belfry, attributed to Cézar and André, then two buildings by Marcel Depelsenaire, rue du Collège (1932) and avenue Général Michel (1936). In Ostend, a table of twelve buildings, with architects and years, including the Thermae Palace correctly attributed and described: neoclassical façade, Art Deco interior. For Depelsenaire, three works, including a house in Forest of which the model's memory knew nothing at all.

It also does something the first could not do: it states where each statement comes from. It distinguishes what the corpus says from what it knows otherwise, and it does not say that the city hall is Art Deco: it reports that the Walloon inventory sees in its façades an eclecticism “tinged” with Art Deco, and in its belfry a building “strongly marked” by that style. On the Stoclet Palace, it notes that it is not in the corpus and finds, in another record, the Hôtel Pieper, the sentence that situates it: an Art Deco building that “recalls the Stoclet Palace”.

I checked every name, every year, every date of protection: everything matches the corpus, which is itself established from the official records.

## What the experiment does not show

The server does not make the agent infallible. In the margin of its answers, it flagged an “inconsistency”: the corpus announces 99 listed buildings, whereas ten of the twelve Ostend records are listed. There is no inconsistency there: Ostend is simply a city where protection is dense. The agent drew a false conclusion about the whole from a sample. The data were right; the reasoning was not.

It also hit a real limit. The Stoclet Palace was removed from the corpus on 28 October, together with the Villa Cavrois and Flagey, because its record does not describe it as Art Deco in the terms of the rule. The list of removals, with the reason for each, had been deposited with the data on Zenodo, but the server did not expose it. An agent could therefore note that a building was missing, without being able to tell whether it was an oversight or a decision. That was a gap in the foundation. It was fixed the same day: the server now has a tool that gives, for each of the 338 removed buildings, the date, the criterion and the quotation that justifies it, and a search for the Stoclet Palace now returns the reason for its removal. The experiment will at least have served that purpose.

Finally, the experiment is small: four questions, one model, one day. Another assistant would have made other errors. I do not claim to measure a rate. I am showing a mechanism.

## What this says

The difference between the two answers does not lie in the model's intelligence. It is the same model. It lies in what it can check. From memory, it has only statistical recollections of the web, where the Thermae Palace readily passes for Art Deco, and where one name can slip into a similar one. With the server, it has records, each linked to its official entry, and it can hold to them.

The most striking point lies elsewhere. The answer from memory is the more pleasant to read. It tells a story, it gives advice, it has the tone of a guide. The tooled answer looks like a record card. A hurried reader will prefer the first, and it is the one that contains the errors. This is the reverse of what I described in *The forgotten layer*: institutions open the material without the voice; the assistant without a foundation offers the voice without the material. A foundation does not make agents more eloquent. It gives them the means to answer for what they say.

## Sources

- Answer from memory, without tools: [reponses-sans-outil.md](../annexes/avec-sans-socle/reponses-sans-outil.md)
- Answer with the MCP server, log of the nineteen calls and checks: [reponses-avec-mcp.md](../annexes/avec-sans-socle/reponses-avec-mcp.md)
- The corpus MCP server: https://art-deco-belgique.be/api/mcp · removed buildings: https://art-deco-belgique.be/data/removals.json
