---
title: "Six hundred claims"
subtitle: "Twenty-four questions about Art Deco, three models, with and without the MCP server of art-deco-belgique.be, every claim checked against the official records. The foundation reduces errors, but it does not excuse anyone from knowing how to read."
slug: six-cents-affirmations
date: "3 december 2026"
number: 87
lang: en
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#six-cents-affirmations
license: CC-BY-4.0
---

# Six hundred claims

*Twenty-four questions about Art Deco, three models, with and without the MCP server of art-deco-belgique.be, every claim checked against the official records. The foundation reduces errors, but it does not excuse anyone from knowing how to read.*

In *With and without the foundation*, I showed a mechanism with four questions and a single model, and I was careful not to measure a rate. The next day, I widened the experiment. I put twenty-four visitor questions to three Claude models, Haiku, Sonnet and Opus: about buildings, cities, architects, and a few cases where one has to say whether a building is Art Deco or not. Each model answered twice, from memory and then with nothing but the corpus MCP server. Separate agents then listed every checkable claim, an attribution, a year, an address, a judgement of style, and compared it with the corpus and then with the records of the Flemish, Brussels and Walloon inventories and the French Mérimée database.

## The figures

From memory, the three models produced 212 checkable claims. Between one in five and one in three was wrong or imprecise, depending on the model: 36% for Haiku, 24% for Sonnet, 21% for Opus. With the server, they produced 636, and the faulty share falls to 15%, 7% and 7%. Correct claims rise from 128 to 576.

The first effect of the foundation is therefore not the lower error rate, but the quantity of correct statements. From memory, the models abstain a great deal, and often honestly: Haiku gives up on fourteen questions out of twenty-four. But they abstain on what the corpus knows: the Saint-Quentin railway station, the Bon Marché in Brussels, the Art Deco of Namur, Arras or Kortrijk, the architect Fernand De Pauw. Caution without a source produces nothing false, but it produces nothing.

## Where the errors lie

From memory, they lie in style. Opus presents Saint-Vincent in Liège as one of the most spectacular Art Deco churches, whereas the Walloon record calls it modernist. It places the Victor Boin swimming pool, in Saint-Gilles, on the Art Nouveau side, whereas the Brussels record classifies it as Art Deco; it was the only Art Deco pool on its list. Others declare the Piscine in Roubaix and the Lens railway station Art Deco without reservation, although their records do not say so. Then come the plausible names: Antoine Pompe for Saint-Augustin in Forest and for Koekelberg, an invented co-author in Roubaix. Then the confused dates: 1925, the year of the Paris grand prize, becomes the year the Koekelberg design was approved, which was 1921.

With the server, no building, no architect, no year was invented. The remaining faults are faults of reading. The server gives each person's role, architect, contractor or sculptor; asked to "give the architect", all three models answer with the contractors in Arras and the sculptor in Bray. An attribution that the record calls "probable" becomes certain. A building registered as a historic monument, which the corpus marks "not listed", becomes "not protected". A building removed from the corpus becomes "not Art Deco", although the server states that a removal does not judge the style. A swimming pool in Bruay-la-Buissière ends up in Roubaix because it came out of a search on Roubaix.

These are not hallucinations in the strict sense. They are the errors of a hurried reader: accurate data, misread. A foundation does not remove this kind of error. It makes it visible, because the sentence can be compared with the record.

## What the experiment corrected

The experiment also served the corpus. While checking the tooled answers, the agents found six discrepancies between the corpus and the records:
- a construction start year off by one in Forest and in Lille;
- an attribution given without its reservation in Mouscron;
- two removals filed under the wrong criterion, in Lens and in Bléharies;
- a co-author left out in Ghent.

Three architects' biographies no longer matched the corpus, and the server mixed into a city's results buildings removed from other cities. Everything was corrected the same day and recorded in the log on the Method page. The tooled models had in fact repeated these discrepancies: the foundation passes on its own faults with the same assurance as its truths. That is why every record cites its sources.

## Limits

The experiment remains modest: one day, a single family of models, questions chosen by the corpus editor. The checkers knew which answer was tooled. With the server, they reread about half of the cited buildings in their records, not all of them. They also counted claims each in their own way: proportions compare better than numbers. The raw answers, the call logs and the six verification reports are published, so that anyone can redo the count.

## What it says

The foundation more than halves the share of errors (24% against 9%, all models together), and it multiplies by four or five what an assistant can say correctly. But it shifts responsibility more than it removes it. From memory, a model is wrong about the world; with a foundation, it is wrong about what it reads. The second error is easier to correct. One can improve the data, clarify a field, document a role, and check it against a source. Nothing of the kind can be done with a memory.
