// Frise des concepts : pour chaque notion, la première note où le terme est attesté,
// puis les notes qui le reprennent. Lit fr/*.md et en/*.md, écrit CONCEPTS.md et concepts.json.
// Aucune dépendance : node scripts/concepts.mjs
import { readdir, readFile, writeFile } from 'node:fs/promises'

// Une notion = un libellé, les formes cherchées en français, et en anglais quand elles existent.
// Les formes sont des expressions régulières insensibles à la casse.
const CONCEPTS = [
  { id: 'decouvrabilite', fr: 'Découvrabilité', formes: ['découvrabilité'], en: ['discoverability'] },
  { id: 'lisibilite', fr: 'Lisibilité (par les machines)', formes: ['lisibilité', 'lisibles? par (?:les|des|la|une) (?:machines?|agents?|IA)'], en: ['legibility', 'machine[- ]readab'] },
  { id: 'operateur-augmente', fr: 'Opérateur augmenté', formes: ['opérateurs? augmentés?'], en: ['augmented operators?'] },
  { id: 'entreprise-liquide', fr: 'Entreprise liquide', formes: ['entreprises? liquides?'], en: ['liquid (?:company|companies|firms?|enterprises?)'] },
  { id: 'gouvernement-augmente', fr: 'Gouvernement augmenté', formes: ['gouvernements? augmentés?'], en: ['augmented governments?'] },
  { id: 'souverainete-cognitive', fr: 'Souveraineté cognitive', formes: ['souveraineté cognitive'], en: ['cognitive sovereignty'] },
  { id: 'sanctuaire', fr: 'Sanctuaire', formes: ['sanctuaires?'], en: ['sanctuar(?:y|ies)'] },
  { id: 'commun-numerique', fr: 'Commun numérique', formes: ['communs? numériques?'], en: ['digital commons?'] },
  { id: 'corpus-qui-repond', fr: 'Corpus qui répond', formes: ['corpus qui répond', 'corpus répond'], en: ['corpus (?:that )?answers', 'corpus responds'] },
  { id: 'estancieros', fr: 'Estancieros', formes: ['estancieros?'], en: ['estancieros?'] },
  { id: 'peage', fr: 'Péage', formes: ['péages?'], en: ['tolls?(?:booths?)?'] },
  { id: 'mort-metadonnee', fr: 'Mort de la métadonnée', formes: ['mort de la métadonnée'], en: ['death of metadata'] },
  { id: 'artiste-lisible', fr: 'Artiste lisible', formes: ['artistes? lisibles?'], en: ['legible artists?', 'readable artists?'] },
  { id: 'recoupable', fr: 'Recoupable', formes: ['recoupab'] },
  { id: 'couche-oubliee', fr: 'Couche oubliée', formes: ['couche oubliée'], en: ['forgotten layer'] },
  { id: 'resolvabilite', fr: 'Résolvabilité', formes: ['résolvabilité'], en: ['resolvability'] },
  { id: 'resolvable', fr: 'Résolvable, résoluble', formes: ['résolvables?', 'résolubles?'], en: ['resolvable', 'resolv?able'] },
  { id: 'enqueteur', fr: 'L’enquêteur (contre le projecteur)', formes: ['enquêteur'], en: ['investigator', 'detective'] },
  { id: 'capital-inscription', fr: 'Capital d’inscription', formes: ['capital d[’\']inscription'], en: ['inscription capital', 'capital of inscription'] },
  { id: 'fort-alamo', fr: 'Fort Alamo cognitif', formes: ['Fort Alamo'], en: ['Fort Alamo', 'cognitive Alamo'] },
  { id: 'charge-gisement', fr: 'De charge à gisement', formes: ['de charge à gisement', 'charge et le gisement', 'gisement muet'] },
  { id: 'institution-transparente', fr: 'Institution transparente', formes: ['institutions? transparentes?'], en: ['transparent institutions?'] },
]

// Papiers de recherche déposés sur Zenodo, et notions qu'ils emploient dans leur titre, leur résumé
// ou leurs mots-clés (relevé du 1er décembre 2026 ; le texte intégral n'a pas été dépouillé).
// La date est la date de publication déclarée ; tous ont été déposés sur Zenodo le 1er décembre 2026.
const PAPIERS = [
  { doi: '10.5281/zenodo.24709482', date: '2026-07-18', titre: 'Cognitive Sovereignty: Defining a Notion, Dating Its Conditions of Urgency', notions: ['souverainete-cognitive'] },
  { doi: '10.5281/zenodo.24709480', date: '2026-07-18', titre: 'What Catalogs Do That Models Cannot: Selection, Classification and Mediation as a Stratum of Cognitive Sovereignty', notions: ['souverainete-cognitive'] },
  { doi: '10.5281/zenodo.24709478', date: '2026-08-19', titre: 'Five Stages of the Public Discourse on Artificial Intelligence: An Analytical Grid for 2026', notions: ['souverainete-cognitive'] },
  { doi: '10.5281/zenodo.24709484', date: '2026-08-30', titre: 'Why Classical Fiscal Instruments Fail Against AI: Impossibility of Taxation, Failure of Pragmatic Paths, and the Return of Extraterritorial Corporate Entities', notions: ['souverainete-cognitive'] },
  { doi: '10.5281/zenodo.24709476', date: '2026-10-03', titre: 'Measuring AI Deployment: A Proposal for Four Vectors', notions: [] },
  { doi: '10.5281/zenodo.24708582', date: '2026-11-20', titre: 'Visible Everywhere, Resolvable Nowhere: The Legibility of the Premium Catalog in the Age of Agents', notions: ['resolvabilite', 'resolvable', 'lisibilite', 'souverainete-cognitive'] },
]
const DOI_CORPUS = '10.5281/zenodo.24722947'

const lireNotes = async lang => {
  const out = []
  for (const f of (await readdir(lang)).filter(f => f.endsWith('.md'))) {
    const brut = await readFile(`${lang}/${f}`, 'utf8')
    const [, tete = '', ...reste] = brut.split(/^---\s*$/m)
    const champ = k => (tete.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm')) || [])[1] || ''
    out.push({ slug: f.slice(0, -3), numero: Number(champ('number')), date: champ('date'), titre: champ('title'), corps: reste.join('---') })
  }
  return out.sort((a, b) => a.numero - b.numero)
}

// Phrase qui porte la première occurrence, nettoyée du balisage, coupée à 240 signes.
const phrase = (corps, index) => {
  const debut = Math.max(corps.lastIndexOf('\n', index), corps.lastIndexOf('. ', index) + 1, 0)
  let fin = corps.indexOf('. ', index); if (fin < 0 || corps.indexOf('\n', index) > -1 && corps.indexOf('\n', index) < fin) fin = corps.indexOf('\n', index)
  if (fin < 0) fin = corps.length
  const p = corps.slice(debut, fin + 1).replace(/[#*_>]/g, '').replace(/\s+/g, ' ').trim()
  return p.length > 240 ? p.slice(0, 237).trimEnd() + '…' : p
}

const chercher = (notes, formes) => {
  const re = new RegExp(`(?<![\\p{L}])(?:${formes.join('|')})`, 'iu')
  const reG = new RegExp(re.source, 'giu')
  return notes.map(n => {
    const m = re.exec(n.corps + '\n' + n.titre)
    if (!m) return null
    // L'extrait est la première phrase du texte qui porte le terme : on saute les lignes de titre (#) et la reprise du titre.
    let extrait = n.titre
    for (const x of n.corps.matchAll(reG)) {
      const ligne = n.corps.slice(n.corps.lastIndexOf('\n', x.index) + 1, x.index)
      if (/^\s*#/.test(ligne)) continue
      const ph = phrase(n.corps, x.index)
      if (ph && ph !== n.titre.trim() && ph.length > n.titre.length + 5) { extrait = ph; break }
    }
    return { numero: n.numero, slug: n.slug, date: n.date, titre: n.titre, occurrences: (n.corps.match(reG) || []).length || 1, forme: m[0], extrait }
  }).filter(Boolean)
}

const fr = await lireNotes('fr')
const en = await lireNotes('en')
const resultats = CONCEPTS.map(c => {
  const hits = chercher(fr, c.formes)
  // Forme anglaise : relevée dans la traduction de la note de première attestation, pas ailleurs.
  const hitsEn = c.en && hits.length ? chercher(en.filter(n => n.slug === hits[0].slug), c.en) : []
  if (!hits.length) return null
  const [p, ...suite] = hits
  return {
    id: c.id, concept: c.fr, formes_cherchees: c.formes,
    premiere_attestation: { numero: p.numero, titre: p.titre, date: p.date, slug: p.slug, forme: p.forme, extrait: p.extrait, source: `https://pierrejeantribot.com/notes/#${p.slug}`, fichier: `fr/${p.slug}.md` },
    premiere_attestation_en: hitsEn[0] ? { numero: hitsEn[0].numero, forme: hitsEn[0].forme, fichier: `en/${hitsEn[0].slug}.md` } : null,
    reprises: suite.map(h => ({ numero: h.numero, titre: h.titre, date: h.date, slug: h.slug })),
    notes: hits.length, occurrences: hits.reduce((s, h) => s + h.occurrences, 0),
    papiers: PAPIERS.filter(x => x.notions.includes(c.id)).map(({ doi, date, titre }) => ({ doi, date, titre })),
  }
}).filter(Boolean).sort((a, b) => a.premiere_attestation.numero - b.premiere_attestation.numero)

await writeFile('concepts.json', JSON.stringify({
  auteur: 'Pierre-Jean Tribot', licence: 'CC BY 4.0', source: 'https://github.com/pjtribot-blip/pjt-notes',
  methode: 'Première note du corpus, dans l’ordre de publication, où le terme est attesté. La date est celle de publication portée par la note.',
  doi: DOI_CORPUS, notes_lues: fr.length, concepts: resultats, papiers: PAPIERS,
}, null, 2) + '\n')

const md = [
  '# Frise des concepts', '',
  `${resultats.length} notions · ${fr.length} notes lues · Pierre-Jean Tribot · CC BY 4.0`, '',
  `Corpus archivé sur Zenodo : [doi:${DOI_CORPUS}](https://doi.org/${DOI_CORPUS}) (toutes versions).`, '',
  'L’[index](INDEX.md) dit quand un texte est paru. Cette page dit quand une notion apparaît : pour chacune, la première note du corpus où le terme est attesté, la phrase qui le porte, puis les notes qui le reprennent.', '',
  '*The [index](INDEX.md) says when a text was published. This page says when a concept appears: for each one, the first note of the corpus in which the term is attested, the sentence that carries it, and the later notes that take it up.*', '',
  '## Chronologie / Timeline', '',
  '| Première attestation | Notion | Note | Reprises |', '|---|---|---|--:|',
  ...resultats.map(r => `| ${r.premiere_attestation.date} | [${r.concept}](#${r.id}) | n° ${r.premiere_attestation.numero} — [${r.premiere_attestation.titre}](fr/${r.premiere_attestation.slug}.md) | ${r.reprises.length} |`),
  '', '## Notions', '',
  ...resultats.flatMap(r => [
    `### <a id="${r.id}"></a>${r.concept}`, '',
    `**Première attestation :** ${r.premiere_attestation.date}, note n° ${r.premiere_attestation.numero}, [${r.premiere_attestation.titre}](fr/${r.premiere_attestation.slug}.md) ([site](${r.premiere_attestation.source})).`, '',
    `> ${r.premiere_attestation.extrait}`, '',
    r.premiere_attestation_en ? `*En anglais :* « ${r.premiere_attestation_en.forme} », [note n° ${r.premiere_attestation_en.numero}](${r.premiere_attestation_en.fichier}).` : null,
    r.premiere_attestation_en ? '' : null,
    r.papiers.length ? `**Papiers (${r.papiers.length}) :** ` + r.papiers.map(x => `[${x.titre.split(':')[0]}](https://doi.org/${x.doi}), ${x.date}`).join(' · ') + '.' : null,
    r.papiers.length ? '' : null,
    r.reprises.length ? `**Reprises (${r.reprises.length}) :** ` + r.reprises.map(h => `[n° ${h.numero}](fr/${h.slug}.md)`).join(' · ') + '.' : '**Reprises :** aucune à ce jour.', '',
  ]).filter(l => l !== null),
  '## Papiers de recherche / Research papers', '',
  'Les papiers déposés sur Zenodo, avec leur date de publication déclarée. Aucun n\u2019emploie une notion avant la note qui l\u2019atteste ci-dessus : sur les notions relevées, les notes précèdent les papiers.', '',
  '| Date | Papier | Notions |', '|---|---|---|',
  ...PAPIERS.map(x => `| ${x.date} | [${x.titre}](https://doi.org/${x.doi}) | ${x.notions.map(n => (resultats.find(r => r.id === n) || {}).concept).filter(Boolean).join(', ') || '—'} |`),
  '',
  '## Méthode / Method', '',
  'Chaque notion est cherchée dans le texte et le titre des notes françaises, sous les formes listées dans `scripts/concepts.mjs`. La première attestation est la note la plus ancienne, dans l’ordre de publication, qui contient l’une de ces formes. La date est celle de publication portée par la note ; les notes de mai 2026 ne sont datées qu’au mois. Depuis l’ouverture de ce dépôt, chaque ajout porte en plus une date de commit Git vérifiable. La page est régénérée par `node scripts/concepts.mjs` ; les mêmes données sont disponibles dans [`concepts.json`](concepts.json). Pour les papiers, seuls le titre, le résumé et les mots-clés ont été relevés.', '',
  'Une attestation date l’usage d’un terme dans ce corpus. Elle ne dit rien de son usage ailleurs.', '',
].join('\n')
await writeFile('CONCEPTS.md', md)
console.log(`${resultats.length} notions, ${fr.length} notes`)
