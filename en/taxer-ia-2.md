---
title: "Taxing AI: the pragmatic paths and why they fail"
subtitle: "Second of a three-part series. On the fiscal mechanisms governments are actually considering — subscription, compute, API, training data, data centers — and why they all run into the same complexity."
slug: taxer-ia-2
date: "12 august 2026"
number: 44
lang: en
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#taxer-ia-2
license: CC-BY-4.0
---

# Taxing AI: the pragmatic paths and why they fail

*Second of a three-part series. On the fiscal mechanisms governments are actually considering — subscription, compute, API, training data, data centers — and why they all run into the same complexity.*

*This text is the second of a series of three. The first — “[Taxing AI: a just question, an impossible answer](#taxer-ia-1)” — posed the underlying problem: the question of who owns the AI dividend is legitimate, but classical mechanisms of redistribution break against it. The third — “[The new East India Companies and the return of the cowboys](#taxer-ia-3)” — will broaden the question to its geopolitical dimension.*

This second article examines the so-called pragmatic paths, those that governments and international institutions are actually considering. They are less ambitious. They are also less impossible. But they all run into the same fundamental complexity: AI resembles nothing that has been taxed before.

It is already done. Subscriptions to AI platforms — ChatGPT Plus, Claude Pro, Gemini Advanced, Copilot — have been subject to VAT at the local rate since the EU's VAT-MOSS/OSS rules[1](#note-taxer2-1-en). One could imagine adding a specific surtax on AI subscriptions, individual and professional alike. But whether general or specific, the tax remains keyed to the price of the subscription — 20 euros for Claude Pro, 100 to 200 euros for Claude Max, several hundred euros a month for an augmented operator who combines Claude, ChatGPT and API access. The economic value he draws from it can be ten, a hundred, a thousand times greater. Even at the scale of a large firm, the linear number of subscriptions bears no relation to the productivity that follows: a company that distributes 500 Claude licences to its lawyers does not pay more because those lawyers each handle five times as many cases, it pays for 500 accesses to a tool.

Taxing the subscription means taxing access to the tool, not the value produced — as if one taxed the price of a drill rather than the value of the houses it helps build. That is exactly, moreover, what Wallonia does with the property tax on plant and equipment or the municipal tax on motive power — patrimonial taxes on the tool, keyed to installed power or purchase value, never to the value produced downstream. A precedent that confirms the line of failure rather than refuting it. And a growing fraction of professional use passes in any case through APIs, which call for their own demonstration.

This is precisely where any attempt at taxation proportional to the value produced becomes technically insoluble in the current state of the tools.

A real professional workflow in 2026 looks like this: one uses a light Chinese model — Qwen, DeepSeek — for low-cost massive data processing tasks, an intermediate model for structuring and synthesis, and a frontier model — Claude Opus, GPT-5, Fable — for high-value tasks requiring the best available reasoning. Each stage of the workflow mobilizes a different tool, often from a different company, in a different jurisdiction.

How does one attribute the final value to each contributor of this pipeline? If the result is a strategic report that allows a company to make a decision worth ten million euros, what fraction of that value is attributable to the Chinese model that processed the raw data, what fraction to the intermediate model that structured the analysis, what fraction to the frontier model that produced the final synthesis, and what fraction to the human who formulated the questions and validated the results?

There is no method of value attribution in a multi-agent pipeline that is at once just, measurable and non-manipulable. Each actor in the pipeline has an interest in minimizing its declared contribution to minimize its tax burden. The human at the end of the chain has an interest in maximizing his declared contribution to justify the human value added. The result would be an accounting of AI contribution as reliable as intra-group transfer pricing in international taxation — that is to say, a playground for tax optimizers.

A different approach consists in taxing not the value produced but the resources consumed — compute, measured in GPU-hours or tokens processed. It is measurable, traceable, and hard to relocate entirely since data centers have a physical location.

This path is seriously discussed in technology-policy circles. It has the advantage of simplicity: one taxes the infrastructure, not the use. The large cloud firms — AWS, Azure, Google Cloud — that host the models are identifiable entities with declared revenues.

But it runs into two problems. The first is the relocation of data centers toward non-taxing jurisdictions — which is already under way, with the Emirates, Singapore and certain US states competing fiercely to attract compute infrastructure. The second is the efficiency effect: models are becoming exponentially more compute-efficient for a given performance. DeepSeek showed in early 2025 that one could obtain performances comparable to the best American models with ten times less compute[2](#note-taxer2-2-en). Taxing compute means taxing a resource whose cost per unit of value produced is collapsing — the fiscal yield decreases mechanically as model efficiency rises.

Consumer subscriptions — Claude Pro, ChatGPT Plus — represent only a marginal fraction of AI firms' turnover. The bulk of real economic value passes through APIs: the companies that integrate the models into their products, their workflows, their production systems. That is where the real market plays out. Taxing APIs rather than subscriptions therefore seems more consistent with the reality of value flows.

The path has apparent advantages. API billing is traceable — each call is recorded, timestamped, associated with an identification key. The volume is measurable in tokens consumed. And the firms that use the APIs are identifiable legal entities, unlike individual users.

It is even, intellectually, the most coherent path. Unlike VAT on the subscription, keyed to a fixed access price, API billing is proportional to traffic — the more a company calls the API, the more value it produces downstream, and the more it pays. The link between resource consumption and value creation is imperfect but real: it is the least bad approximation available to tax specialists today for capturing usage value.

But three problems make it as illusory as the previous ones.

The first is the cascade of intermediaries. Between OpenAI and the end user there may be three or four layers: an API reseller, a SaaS platform that integrates the model, an agency that deploys the solution, and the client company. Each layer may be domiciled in a different jurisdiction. Taxing the API issuer — American or Chinese — amounts to letting it pass the cost on to the price, penalizing all European users. Taxing the European end consumer penalizes European firms against their global competitors who do not pay the same tax.

The second is immediate substitutability. If OpenAI's API is taxed in Europe, nothing prevents a company from switching to an untaxed Chinese API — DeepSeek, Qwen — for tasks where the difference in quality is acceptable. The tax displaces usage toward untaxed competitors rather than capturing value. It accelerates precisely the dependence on Chinese models that European governments claim to want to avoid.

The third is technical routing. A company that wants to avoid the tax can route its API calls through an entity domiciled outside the taxing jurisdiction. It is trivial to implement — one line of code changes the endpoint. The API tax is circumventable in a few hours by any moderately motivated developer.

A third approach consists in going back to the source: taxing not the use of AI but the training of models on data produced by humans. This is the logic of the lawsuits brought by press publishers, authors and artists against OpenAI, Anthropic and Google — the idea that the use of their works without consent or compensation constitutes a violation of rights that must be compensated.

This path is the most consistent with the logic of the collective dividend. If the value of the models comes in part from the data on which they were trained, those who produced that data have a right to a fraction of that value. It is the principle of neighboring rights, extended to AI.

The problem is twofold. First, training is an irreversible process: models already trained cannot be “unlearned” from specific data. Compensation can only be prospective — it does not recover the value already captured. Second, measuring the contribution of a specific work to a model trained on billions of documents is technically unresolved. How does one quantify what Proust brought to GPT-4? The honest answer is that we do not know, and that any attribution method would be arbitrary.

There is a dimension that all the taxation paths ignore: AI's infrastructure is structurally designed to be stateless. Not out of malicious intent, but by a logic of technical and economic optimization.

When a prompt is sent from Brussels, the token is processed on a server that may be in Ireland, Virginia or Oregon depending on the network load at that instant. The response is generated wherever compute is available and cheapest at that precise millisecond. The value is created nowhere and everywhere simultaneously. Taxing by the token supposes answering three questions with no satisfactory answer: in which jurisdiction is the token produced — where the server is, where the user is, where the company's headquarters is, where the entity that bills the API is domiciled? What is the applicable rate when the same token crosses three jurisdictions in a few milliseconds? And how does one prevent the company from routing its tokens toward the least-taxing jurisdiction — which is technically trivial to implement?

The datacenter tax is in theory the most solid path: a datacenter is physical, hard to move quickly, visible. But the GAFAM precedent says everything about what will happen. Apple paid for years an effective tax rate below 1% in Europe thanks to its Irish structures[3](#note-taxer2-3-en).

The case is even more telling in Belgium. Google set up its first datacenter outside the United States in Saint-Ghislain, near Mons, in 2007. Its Belgian subsidiary, Crystal Computing, generated in 2011 a turnover of 107 million euros billed to its parent Google Ireland, for a profit of 8.6 million and a tax effectively paid in Belgium of zero euros, thanks notably to the Belgian notional-interest mechanism[4](#note-taxer2-4-en). The site has since grown considerably — Crystal Computing exceeds 773 million euros of turnover in 2023, and Google announced in October 2025 an additional investment of 5 billion euros for AI infrastructure over 2026-2027[5](#note-taxer2-5-en). The fiscal visibility of the site has never followed its physical scale.

The European Union took more than ten years to obtain a multilateral agreement on a global minimum rate of 15% — which remains below what European SMEs pay[6](#note-taxer2-6-en). And for data centers specifically, intra-European competition is already at work: Ireland, the Nordic countries, the Netherlands wage a silent war to attract infrastructure with favorable fiscal and energy conditions. Each state has an individual interest in offering advantageous conditions. The collective result is a race to the bottom.

But the most radical trajectory is not relocation toward a favorable jurisdiction — it is the pure and simple exit from all jurisdiction.

Underwater datacenter projects have already been tested. Microsoft submerged a prototype off the Scottish coast between 2018 and 2020 — Project Natick — with remarkable technical results: natural cooling by seawater eliminates 30 to 40% of a land datacenter's electricity consumption, reliability is higher (failure divided by eight according to Microsoft), and real estate in international waters costs nothing. Microsoft finally stopped the program in 2024, judging the model not scalable for current cloud/AI demands[7](#note-taxer2-7-en). But China took up the torch on a commercial scale: the company Highlander deployed in 2024 a 1,433-tonne underwater datacenter off the island of Hainan[8](#note-taxer2-8-en). The idea is not dead, it has changed hands.

The orbital datacenter project is even more radical. In low orbit, solar energy is available continuously without the terrestrial day/night cycles — a solar panel in orbit captures about eight times more energy than on the ground. Cooling is ensured by the vacuum of space. Connectivity is global by definition thanks to constellations like Starlink. And the infrastructure is literally out of reach of any terrestrial state.

Those who call these projects science fiction should remember what was said fifteen years ago about the recovery of orbital stages — technically impossible, for almost the whole institutional aerospace community. Result: SpaceX today launches more payloads in a week than Arianespace in a year. The first tests of underwater and orbital datacenters may be catastrophes. People will laugh. And then it will work.

They all tax an approximation of value, not value itself. The subscription is an approximation of use. Compute is an approximation of the power deployed. Data rights are an approximation of the contribution to the model. None captures the real economic value created by AI in a professional workflow, which is diffuse, contextual, non-linear and often invisible in conventional statistics.

And all share the same fundamental vulnerability: they can be circumvented by the geographic and organizational fragmentation that AI itself makes possible. A workflow distributed among models of several nationalities, orchestrated by a liquid company domiciled in a favorable jurisdiction, using APIs billed to intermediary entities — this is the tax-optimization scheme of the 21st century, and it is accessible to any moderately shrewd SME, not only to multinationals.

There is no mechanism for taxing AI that is at once just, measurable, non-circumventable and politically feasible within the framework of existing nation-states. This conclusion is not an argument against redistribution — it is an argument against the illusion that redistribution can be achieved through the usual fiscal tools applied to a radically new object.

What remains available is not a fiscal mechanism — it is politics, in the most demanding sense of the term: deciding collectively what we want to build, with what resources, for whom. And that decision cannot be delegated to a taxation algorithm.

*This text is the second of a series of three. The third — “[The new East India Companies and the return of the cowboys](#taxer-ia-3)” — broadens the question to its geopolitical dimension: extraterritorial technological entities, those new actors that exercise the power of a state without its obligations.*

*This text was developed according to the method described in “[I work with AI. I claim it.](#travailler-avec-ia)”, published simultaneously on this site.*
