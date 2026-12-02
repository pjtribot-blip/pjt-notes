---
title: "Art Deco, record by record"
subtitle: "Since October, I have been building, with agents, an open corpus of Art Deco in Belgium and the Hauts-de-France: 1,905 buildings, each established from an official inventory record. What it contains, how it is made, what its rule costs it, and what it ended up giving back to its own sources."
slug: art-deco-belgique
date: "2 december 2026"
number: 85
lang: en
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#art-deco-belgique
license: CC-BY-4.0
---

# Art Deco, record by record

*Since October, I have been building, with agents, an open corpus of Art Deco in Belgium and the Hauts-de-France: 1,905 buildings, each established from an official inventory record. What it contains, how it is made, what its rule costs it, and what it ended up giving back to its own sources.*

I write a great deal here about what artificial intelligence does to cultural institutions, and rather little about what I build with it myself. This essay partly makes up for that. It is about art-deco-belgique.be, the largest of the projects I am currently running. I mentioned it in *The forgotten layer*, but from one angle only: what it showed about the way an agent reads, or fails to read, a signed editorial layer. Here I would like to present it whole: why it exists, what it contains, how it is made, and what two months of work have taught me.

## A heritage with no common address

Belgian Art Deco is everywhere and nowhere. Everywhere, because it shaped entire districts of Brussels, Antwerp, Ghent or Kortrijk in the 1920s and 1930s. Nowhere, because there is no single place where it is brought together. It is documented, often very well, but in three regional inventories that do not talk to one another: that of the Brussels-Capital Region, that of Onroerend Erfgoed in Flanders, that of the Walloon Heritage Agency. Three institutions, two languages of writing, three ways of dating, of naming styles and of linking a building to its architect.

For a reader, this means that a question which looks simple cannot be answered simply: where to see Art Deco in Charleroi, what a given architect built, how many houses from 1930 survive in Forest? For an agent, it is worse. Asked about Belgian Art Deco, a model answers fluently, from what the web has taught it: a few famous monuments, approximate attributions, rounded dates and, as I wrote in *Heritage and the machine*, images of façades that never existed. The knowledge exists, but it is not where agents look for it.

The project started from that observation. It began in the spring as a map; in October it became a corpus, with a more precise ambition: to gather in one place what the official inventories say, in a form readable by humans and machines alike, and to answer for it record by record.

## What the corpus contains

It now holds 1,905 buildings: 888 in Flanders, 860 in Brussels, 113 in Wallonia, and 44 in the Hauts-de-France, added because the border was never one for the architecture of the North. To these are added 1,037 architects, engineers, sculptors and contractors, 77 biographies and 102 routes, all in French, Dutch and English.

The figures already say something about Belgian Art Deco, which is not the Art Deco of postcards. Antwerp alone counts 415 buildings, more than the municipality of Brussels. And of the 1,905 records, 1,621 are residential buildings: town houses and apartment blocks, mostly built between 1925 and 1939, by architects many of whom left a trace only in building permits and inventory records. The great monuments exist, but this country's Art Deco is first of all a matter of streets.

Each record gives the building's name, its address and position, its year, its authors, its protection status checked against the official register, a description, the inventory record on which it rests and a link to Wikidata. All 1,905 buildings are linked to it, often through items the project created itself. For photographs, the rule is simple: 741 records have one, all from Wikimedia Commons, under a free licence and with their author. The others have none. I prefer a record without an image to an image that does not show the building, and I do not produce any.

The site can be explored as a map, record by record or by route. The thematic routes are written and signed; a generator can also compose a custom route, from the records of the corpus.

## For humans and for agents

Half of the work cannot be seen. The corpus is not only a website: it is an open dataset, under a CC BY 4.0 licence. It is published as JSON, GeoJSON and CSV, with a versioned schema and a data dictionary. It can also be read through an llms.txt file, which describes it to language models, and through an MCP server, listed in the protocol's official registry, which an agent can query directly to search for buildings, find them around a point or count them by decade. Every building, architect and municipality has a stable address. The dataset is deposited on Zenodo, with a DOI; four versions followed one another between 20 October and 4 November.

It is the application, on a larger scale, of what I have called a base: a corpus that agents can consult rather than guess at, in which every statement points to its source. The corpus has a sister base, devoted to the architecture of the Baltic states and Finland, built with the same method.

## How it is made

I did not write it alone. It was built with agents, and that is precisely why the method matters more than anything else.

Every record starts from an official inventory record. One agent reads it and writes the entry; a second, unaware of the first one's judgement, rereads it against the record; quotations are checked word for word. A fact absent from the record is written only if another source cited on the entry attests it. Addresses are checked against the official registers, positions against the outlines given in the records.

This method was not born perfect. On 14 October, I had fifty records drawn at random compared with their source by a checker who did not know the method: twenty-three were accurate, twenty-four contained inaccuracies, three contained errors. Buildings merely listed as historic monuments were described as protected; sculptors and contractors had become architects. Rechecking the 333 records then published found at least one error in 55 of them. From then on, the double reading became systematic, and every correction has been recorded, dated, in a public log. It now has fifteen entries.

The same requirement changed the way data was gathered. The search engines of the inventories often stop at the first hundred results, or do not search the full text. Relying on them meant leaving part of the heritage aside without knowing it. The databases were therefore reread in full: the 1,175 Brussels records declared Art Deco and dated 1915 to 1950, one by one; 4,544 Flemish records; the 1,004 Walloon records that mention Art Deco; 17,204 records of the Mérimée database for five departments of the Hauts-de-France. It is at this scale that an agent really changes the work: not by writing in someone's place, but by making possible an exhaustive reading that nobody would have undertaken by hand.

## What the rule costs

Reading everything also means having to decide what gets in. The rule I set is strict: a building is included only if its official record itself describes its Art Deco, if it has a firm year of construction and if it still stands. A style that is merely "tinged with", "in the spirit of" or "inspired by" Art Deco is not enough, nor is a date "around 1930", nor an isolated gate or stained-glass window.

On 28 October, this rule, applied to everything already published, removed 337 records. Among them were monuments everyone associates with Art Deco: the Stoclet Palace, the Villa Cavrois, the Boekentoren in Ghent, Flagey. Not because they are not Art Deco, but because their record does not say so in the terms the rule requires. The list of removals is published, with the reason for each.

The heaviest price is paid by Wallonia. Its inventory almost always dates its records by period, "interwar" or "first third of the twentieth century", rarely by year. Of the 1,004 Walloon records that mention Art Deco, only 26 could be added in the last full reading. Wallonia therefore has only 113 buildings in the corpus, against 888 for Flanders. This gap does not measure the wealth of Walloon heritage. It measures the way it was inventoried, and the choice not to invent a precision the source does not give.

I could have done the opposite and published a more complete, more attractive corpus, with its famous monuments. It would have been less true. The rule makes the corpus incomplete in a known way: we know what it excludes, and why.

## What it gave back to its sources

This may be the most unexpected lesson. By reading records by the thousand, then cross-checking them, one ends up seeing what no record, taken alone, shows.

In Kortrijk, houses from 1929 to 1932 are attributed by their record to "Alphonse Vandenberghe (Kortrijk)". Reading them reveals nothing unusual. But the inventory links that name to the record of an architect born in 1873 who died in 1923. Each text is correct; it is the link between them that is wrong. A check across the 888 Flemish records, looking for authors who died before the building attributed to them, produced twenty-seven alerts. Twenty-four were explained by reading the record to the end: an older phase, a later alteration. Two remained. One in Kortrijk, the other in Berchem, where a house from 1929 was linked to an architect who died in 1914, a link I had myself copied into the corpus and into Wikidata. The source's error had become mine.

In early November, I wrote to the inventories on which the corpus depends. The Flemish inventory replied within the hour and asked for the full list of discrepancies; I sent it, with the twenty-four cases set aside and the reasons, acknowledging my share of the error. The Inventaire général of the Hauts-de-France corrected, the same day, the geolocation of a file in Arras that I had reported. On 24 November, the Flemish inventory asked that the corpus point to its permanent identifiers rather than to its viewing pages: 1,777 links to records and 138 to protection orders were changed the same day.

An institution that asks a third party to cite it by its stable identifiers treats it as a user of its data, not as a competitor. It is the reverse of the fear that often holds back openness, the fear of being taken over and distorted. Here, reuse became a return channel. But it worked only because the sorting had been done before sending, and because the corpus's own error was stated in the same message. A corpus that wants to correct its sources must first show that it corrects itself.

## What remains to be done

The corpus has limits I know. More than half of the records have no photograph, and will have one only when free images are uploaded to Commons. Dates are those of the sources, which do not always agree. Wallonia will remain under-represented as long as its records are not dated more precisely. And the corpus, by construction, says only what the inventories say: it is not a history of Belgian Art Deco, it is its verified index. A monthly watch checks sources and protections, and the log keeps growing.

It also remains to make this work known beyond the inventories: to Wikimedia contributors, to archives, to those who organise visits. That is also why I am writing this essay.

This project taught me something I could not have put into words before undertaking it. Agents do not make a corpus reliable; they make it possible at a scale that, without them, would have taken years. What makes it reliable is something else: a written rule, a double reading, a public log, and someone who answers for it. In *Making oneself checkable*, I wrote that to make oneself legible is to make oneself verifiable. A corpus of 1,905 buildings is the most concrete demonstration of that I know: verifiable by its readers and, as we have seen, useful in return to those from whom it draws its knowledge.
