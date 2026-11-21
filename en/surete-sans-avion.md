---
title: "Safety without the aeroplane"
subtitle: "Anatomy of the French report on AI alignment"
slug: surete-sans-avion
date: "1 october 2026"
number: 60
lang: en
author: Pierre-Jean Tribot
source: https://pierrejeantribot.com/notes/#surete-sans-avion
license: CC-BY-4.0
---

# Safety without the aeroplane

*Anatomy of the French report on AI alignment*

On 29 July 2026, Vanina Paoli-Gagin, senator for the Aube, delivered to the Prime Minister the report of the parliamentary mission on the alignment of artificial-intelligence systems, commissioned by decree on 27 February. The document runs to 125 pages, 40 recommendations grouped into ten priorities, more than a hundred people heard and sixteen written contributions. Its subtitle states the ambition: *For a French — and European — industry of aligned AI*.

The executive summary condenses the thesis into a single sentence: the aim is to make “alignment become to AIS what safety was to aeronautics: a requirement turned into a standard of industrial power exported across the world.” The comparison deserves to be taken seriously, for it contains, unknowingly, the refutation of the entire report.

## Safety was born of aeroplanes

Aeronautical safety never preceded aeronautics. It was born in the design offices that built the machines, out of the accidents they suffered and the inquiries they conducted. The software-certification standards the report itself invokes — DO-178C for avionics — were written by and for manufacturers who flew machines. The standard came from production, then was exported with it. Dozens of national authorities today certify aircraft they would be incapable of designing; but no country has ever imposed on the world a certification standard for aeroplanes it did not know how to build. That, however, is the report’s stated ambition: a “standard exported across the world.”

The report proposes the inverse operation: to produce the standard without producing the object. Alignment, in the technical sense of the term, is done in the laboratories that conduct the training and post-training of frontier models — in San Francisco, in Hangzhou, in Beijing. France has one real actor, Mistral, which trains its own models; none of them sits among those who set the frontier, and the report itself ranks Mistral among the components of a bundled commercial offering to be sold under a “unified banner” (recommendation no. 33), not among the places where alignment is made. The text therefore organises the evaluation, certification and audit of systems designed elsewhere, and calls this an industry.

Recommendation no. 1 names it without detour: the aim is to bring forth an “AaaS (Alignment [*sic*] as a Service) industry.” The industrial project amounts to selling compliance.

## The real model: the GDPR

The aeronautical comparison is an ornament. The report’s real model lies elsewhere, and it is European: it is the GDPR. The argument is familiar — Europe does not produce the platforms, but it has exported its standard; the whole world aligned itself with the 2016 regulation. The report cites it explicitly, moreover, as the matrix for its 72-hour incident-notification requirement.

The precedent deserves to be examined to the end. The GDPR exported a constraint, not an industry. It brought forth no European cloud, no platform, no search engine. The empirical work published since 2018 has measured the opposite of what was promised: an increased concentration of the market in favour of the actors able to absorb the cost of compliance, foremost among them Google. A demanding standard with no productive base does not protect the European market: it sanctuaries those with the means to comply.

The report proposes to replay exactly this sequence, with an additional storey. Where the GDPR framed uses of data, alignment claims to frame the behaviour of models whose design, training and infrastructure the evaluating state masters not at all.

## Who speaks

The list of those heard, published at the end of the volume, explains the shape of the result better than the body of the text.

One finds there, first, the national-security apparatus: the SGDSN, Viginum, the ANSSI, the DGA, the ministerial Agency for Defence AI. Then the apparatus of control and standardisation: the DGCCRF, the CNIL, the Arcom, the AMF, the national metrology and testing laboratory, AFNOR in its two branches, the statutory auditors. Then the ethics committees, the Council for AI and the Digital, the public research bodies represented by their management. Twenty-one of those heard hold public-affairs, institutional-relations or communications roles, twelve of them on the corporate side: Google, OpenAI, Nvidia, IBM, Airbus, EDF and OVH sent those whose job is to talk to the state, rarely those who build the products. Mistral is represented by its vice-president of scientific operations and two public-affairs officers. The only working session held outside Paris, at the European Parliament on 23 March 2026, was organised by SaferAI, a non-governmental organisation specialising in AI safety, on the theme of the “moonshots” of safe AI — a theme taken up by recommendation no. 2.

What is missing is more instructive still. No primary- or secondary-school teacher. No user representative, no union. The administrations that already deploy AI — the DGFiP, the Dinum — are heard through their project directorates, never through the agents who use it. The companies heard are suppliers, not users. The humanities are represented by philosophy, psychiatry, cognitive neuroscience, education sciences and law; economics, by a single competition specialist; the sociology of work, by no one.

A consultation built in this way can produce only one thing: the inventory of the missions each institution heard feels entitled to claim.

## The inventory of counters

Twenty-two of the forty recommendations have as their principal object evaluation, certification, rating, audit, insurance or standardisation¹: a legal definition of the “alignment incident,” mandatory insurance with modulated premiums, public ratings “on the model of financial rating,” notified bodies accredited by Cofrac, a blacklist of non-cooperative suppliers on the model of the Financial Action Task Force, ethics officers in ministries and local authorities. The National Institute for the Evaluation and Security of AI (Inesia) would receive its own status, a ring-fenced budget and a secretariat-general attached to the SGDSN alone; the new National Authority for the Digital and State AI (Ariane), announced on 11 May as a reshaping of the Dinum, would inherit ethical deliberation and digital sobriety.

Nothing is withdrawn. Recommendation no. 28 requires the compulsory maintenance, for every digitised public service, of support by counter, telephone and post. The principle of non-digital access for vulnerable publics is legitimate; it is the parenthesis that follows which changes everything: “of equivalent quality (including in processing times).” To require that the paper channel keep pace with the tooled channel amounts to forbidding the latter to go faster than the former. The report does not merely add; it guarantees that nothing can be subtracted. Each institution heard finds in the text a mission, a budget or a standard to produce. The rent is distributed among the counters before the tool exists.

The figures committed — 65 million euros a year for a European research agency, 50 million for a European evaluation institute, some fifty for formal verification — are to be set against the model the report itself cites: the British institute, 240 million pounds through 2030, backed by a national AI-adoption plan.

## The admission in an aside

A single line of the report touches on the tooling of public agents themselves. Recommendations no. 15 and 25 propose to pool access to auditable foundation models, notably for small local authorities, “on the model of the Dinum’s Albert offering once made reliable.”

Everything is in the aside. The public tool is not operational; the report knows it, notes it between commas, and moves on to certification. The state that proposes to evaluate the most advanced systems in the world has not yet made reliable the assistant it intends for its own agents.

The same reversal runs through the recommendations on uses: to prohibit or restrict the use of “I” by AI systems (no. 5), to make sobriety and “frugal AI” “the differentiating axis of alignment” with a life-cycle analysis prior to any deployment (no. 38), to “accept a lesser performance of the models deployed in the national education system in order to restore cognitive sovereignty” (no. 17). Two cognitive sovereignties cross here. That of the report, borrowed from a work issued by the Defence Innovation Agency, designates the protection of the individual against the tool. The other, structural and collective, designates a society’s mastery of the infrastructure that produces and transmits its knowledge — and is measured by its capacity to equip itself². The report does not settle the question of adoption: it multiplies its preconditions.

## The reverse order

Other states chose the reverse order. On 28 August 2026, the South Korean Ministry of Science and ICT designated three consortia — SKT, KT, Kakao — to operate AI for All, a national generative-AI service, free and open to every citizen, with 512 graphics processors allocated this year and a trial version planned for late 2026. The very name of the programme states the doctrine: access first, mastery through use, framing afterwards. South Korea does not certify what it does not use; it deploys, then learns to tune.

The comparison does not bear on means — France and Europe do not lack them — but on the order of operations. Seoul builds the road and puts cars on it; Paris drafts the highway code of a country where no one yet drives.

## What the report really describes

The report is not badly done. It is documented, sourced, technically informed; several of its proposals — contractual data portability in public procurement, researchers’ access to models before deployment — are sensible. The problem is not the quality of the work. It is the object on which it bears.

The text opens on La Boétie and voluntary servitude, and summons an “intelligent forest” of which one would have to make the “(photo)synthesis.” It closes on a “coalition of the aligned” that would embody the “third way of the non-aligned nations” against the Sino-American trajectory. Between the two, forty recommendations describe in minute detail the apparatus of control of an industry the country does not possess, drafted from the words of the institutions called to exercise it.

The aeronautical comparison, finally, turns against its author. There is no air safety without aeroplanes. There will be no French alignment without French models — nor, before that, without a state that knows how to use those of others.

## Notes
