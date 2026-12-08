# The Almagest in Motion · Italian translation

The site exists in English and in Italian. This file holds the conventions
of the translation and the glossary of its technical terms, so that every
page uses the same words. The English pages are the originals: change a
page in English first, then its Italian translation in the same commit.

## How the translation is built

- Every page has its translation beside it: `index.it.html` next to
  `index.html`, with `<html lang="it">`. The two files share `page.js`,
  `page.css`, the images and the shared code; the ids of the headings,
  figures, sliders and read-outs are the same in both.
- Each page names its translation in its `<head>`, which also gives it
  the flag of the other language at the top right (components.js §9):
  `<link rel="alternate" hreflang="it" href="index.it.html">` in English,
  `hreflang="en" href="index.html"` in Italian. A page without a
  translation has no such link and no flag.
- The scripts choose their words with `tr('English', 'italiano')`
  (common.js §9). The site map (`shared/site-map.js`) does the same for
  the titles, questions, topics and origins; a page with `italian: true`
  there is linked to its `index.it.html` from the Italian pages.
- Numbers are computed and written identically in both languages, with
  the decimal point (Conventions). `localNumbers` and `localTexNumbers`
  (common.js §9) are the one place where a language could format them
  differently, and today return the text as it is.
- A canvas or a column sized for English words may need more room for
  the Italian ones: `tr(100, 136)` (the row names of the error ladder).
- HTML comments and code comments stay in English.

## Conventions

- **Decimal point** in Italian too, so that the two languages read the
  same: 0.5°; 365.2422 giorni; in KaTeX `0.5`. The raised dot between
  thousands is also as in English (126·007 giorni).
- **Quotation marks** are the straight double quotes "…", as in English,
  never « » or “ ”; a quotation inside a quotation takes '…'.
- **Apostrophe**: the straight ', never ’ or `&#8217;`: l'equante,
  dell'eclittica, un'eclissi. Inside `$...$` a ' is a prime (arcminute),
  as in English.
- **Dates**: 21 marzo 2026, il 1º giugno; months in lower case; in the
  read-outs the short months gen, feb, mar, apr, mag, giu, lug, ago, set,
  ott, nov, dic. Eras: 585 a.C., 150 d.C.; "circa" is ca.
- **Cardinal points**: N, E, S, O (ovest).
- **Units**: primi d'arco (′) and secondi d'arco (″) for arcminutes and
  arcseconds; h, min, s as in English.
- **Names**: Ipparco, Tolomeo, Copernico, Keplero, Tycho Brahe, Galileo,
  Newton, Bessel; Marte, Venere, Mercurio, Giove, Saturno. The stars keep
  their names (Vega, Polaris, Deneb, Antares) except those Italian books
  write in Italian: Sirio, Canopo, Arturo, Regolo (`Stars.label`). The
  constellations on the blue plates keep their Latin names, as in an
  atlas.
- **Book titles** stay in the original or in the English edition cited
  (*De revolutionibus*, *Astronomia nova*, *A Modern Almagest*), except
  Ptolemy's work, which Italian books call *Almagesto*; quotations from
  the English translations are given in Italian, with the source as in
  English.
- **Natural Italian, not a calque of the English**: "la rotazione del
  cielo", not "il cielo che ruota" as a noun; "la posizione" of a body,
  not "il posto"; "si trova", not "sta", for where a point lies;
  "precede / segue", not "corre avanti", for a body ahead of its mean
  place; "osserva", not "nota", in captions; "passa il puntatore sul grafico",
  not "punta il grafico"; "osservazione", not "avvistamento"; never
  "disuguale" or "disuniforme" for "unequal" or "uneven", nor
  "variabilità" for the unevenness of a motion (Marco, 2026-11-24 and
  2026-12-01): "di durata diversa", "diversi fra loro", "non uniforme",
  "irregolare", "irregolarità" as the sentence needs (page 2.1 is "L'anno
  irregolare"). The technical terms are Ptolemy's "anomalia" for the Moon
  (la prima e la seconda anomalia) and "la grande ineguaglianza" of
  Jupiter and Saturn; "disuguaglianza" is only the mathematical one, with
  < or > (Marco, 2026-12-01).
- **"Lì" only for a place**, never as a calque of the English "there"
  (Marco, 2026-12-03). It stays for a point in space one can look from
  or put something at ("visto da lì", "posto lì", "da lì al perigeo").
  Otherwise name the thing: "in questo sistema" for a frame of reference,
  "in quel punto" for a point of a curve or a value of a variable, "in
  quegli istanti", "allora", "ai quarti" for a time or a phase, "in quella
  pagina", "in quell'opera" for a page or a book.
- **"Qui" only for the text itself**: "qui sotto", "qui sopra", "anche
  qui" for this page, "da qui in poi" (Marco, 2026-12-03). Never as a
  calque of the English "here" for a case, a value, a figure or a
  notation: "anche in questo caso", "pari a 12°", "come in questa foto",
  "in questa figura", "Nella formula, $d$ è…", "che qui indichiamo con
  K" (not "(qui K)"). "Là" is not used.
- **"Ora" as an adverb only for a step of the reasoning**: "Ora che
  conosciamo…", "Possiamo ora controllare…" (Marco, 2026-12-03). Never
  as a calque of the English "now" for a new setting set against the
  previous one: "questa volta in gradi", "questa volta con l'anomalia",
  "è invece il deferente", "diventa la distanza", "In questo modello $M$
  è…", or no word at all where "mentre" or the context already marks
  the contrast.
- **"Allora" for a time, or for the consequence of a stated hypothesis**
  (Marco, 2026-12-03): "a quel tempo", "da allora", "ed è allora che";
  "Sia $H$…. Allora…", "Supponiamo…. Allora…". Never as a calque of the
  English "then" placed after the verb ("è allora", "resta allora"):
  "quindi", "così", "in questo caso", "con questa scelta", "in quel
  momento", or "Si ottiene" before a result. "Adesso" is only the
  simulator's button.
- **"Poi" only for the next step in time or in a sequence** ("Poi scegli
  Venere", "prima K, poi il pianeta", "da allora in poi") (Marco,
  2026-12-03). Never for the English "then" that means "with this" or
  "in turn": "Con questi valori prevede…", "la stessa legge vale anche
  per…", or no word.
- **"Equazione" with its full name**, as in English (WRITING.md
  §5): "l'equazione del centro", "l'equazione dell'anomalia", "il valore
  massimo dell'equazione del centro", "la sua equazione dell'anomalia
  vale +1°26′"; "la massima equazione" only for Ptolemy's and
  Hipparchus' own values (Marco, 2026-12-03). "Dunque" for a conclusion
  drawn from the sentence before is correct and stays.
- **"Nella pagina 2.1 abbiamo visto"**, not "La pagina 2.1 ha notato",
  as in English (WRITING.md §5): a page "mostra", "dà", "si è chiusa
  con"; we "troviamo", "adattiamo", "misuriamo" (Marco, 2026-12-03).
  "Tavola" for a historical table of astronomy (le tavole di Tolomeo, le
  *Tavole rudolfine*) and for a plate of an atlas (le tavole blu);
  "tabella" for a table of data (the tables of this site, NASA's).
- **"Guadagna un giro rispetto al Sole medio"**, not "sul Sole medio"; in
  English "gains … relative to", not "gains … on" (Marco, 2026-12-03).
- **"Andare" + participle means "must be"**: "tre numeri vanno
  determinati" is right, but negated it forbids, so "non va mai
  misurata" says "must never be measured". For "is never" or "need
  not", write "non viene mai misurata", "non è necessario"
  (Marco, 2026-12-03).
- **"Rispetto a" for a relation** (la posizione rispetto al Sole,
  derivare rispetto al tempo, simmetrici rispetto al mezzogiorno, indietro
  rispetto alle stelle), never for the English "against" of a comparison:
  a heading "L'eccentrico a confronto con il Sole reale", not "rispetto
  al Sole reale"; "lo confrontiamo con il cielo", not "lo verifichiamo
  rispetto al cielo" (Marco, 2026-12-03).
- The voice is the one of WRITING.md: "noi" for the work done together,
  "tu" for what the reader does with the page.
- Every longitude and latitude names its kind, as in English:
  longitudine eclittica, latitudine eclittica, latitudine geografica,
  longitudine eliocentrica.

## Glossary

| English | Italiano |
|---|---|
| right ascension | ascensione retta |
| declination | declinazione |
| hour angle | angolo orario |
| altitude, azimuth | altezza, azimut |
| zenith, nadir | zenit, nadir |
| horizon | orizzonte |
| meridian | meridiano |
| upper / lower culmination | culminazione superiore / inferiore |
| circumpolar | circumpolare |
| celestial sphere, celestial pole | sfera celeste, polo celeste |
| celestial equator | equatore celeste |
| ecliptic | eclittica |
| ecliptic longitude / latitude | longitudine / latitudine eclittica |
| geographic latitude / longitude | latitudine / longitudine geografica |
| heliocentric longitude | longitudine eliocentrica |
| frame (of reference) | sistema di riferimento |
| horizon / equatorial / ecliptic frame | sistema orizzontale / equatoriale / eclittico |
| vernal equinox, March equinox | equinozio di primavera, equinozio di marzo |
| vernal point γ | punto γ (punto vernale) |
| solstice | solstizio |
| obliquity of the ecliptic | obliquità dell'eclittica |
| sidereal day / year / month | giorno sidereo / anno sidereo / mese sidereo |
| sidereal time | tempo siderale |
| tropical year | anno tropico |
| solar day, mean solar day | giorno solare, giorno solare medio |
| apparent / mean solar time | tempo solare vero / medio |
| equation of time | equazione del tempo |
| mean Sun, true Sun | Sole medio, Sole vero |
| sundial | meridiana |
| Universal Time, Terrestrial Time | Tempo Universale, Tempo Terrestre |
| precession of the equinoxes | precessione degli equinozi |
| nutation, aberration | nutazione, aberrazione |
| refraction | rifrazione |
| parallax, stellar parallax | parallasse, parallasse stellare |
| proper motion | moto proprio |
| magnitude | magnitudine |
| anomaly (first, second) | anomalia (prima, seconda) |
| equation of anomaly, equation of the epicycle, zodiacal equation | equazione dell'anomalia, equazione dell'epiciclo, equazione zodiacale |
| mean / true / eccentric anomaly | anomalia media / vera / eccentrica |
| equation of center | equazione del centro |
| mean motion | moto medio |
| mean longitude | longitudine media |
| apogee, perigee | apogeo, perigeo |
| aphelion, perihelion | afelio, perielio |
| apsides, line of apsides | apsidi, linea degli apsidi |
| eccentric (circle), eccentricity | eccentrico, eccentricità |
| deferent, epicycle | deferente, epiciclo |
| epicyclet (Copernicus) | epiciclo minore |
| equant | equante |
| crank (Ptolemy's lunar model) | manovella |
| prosneusis | prosneusi |
| evection, variation, annual equation | evezione, variazione, equazione annua |
| inequality: the Moon's second, the great one of Jupiter and Saturn | seconda anomalia, grande ineguaglianza |
| unevenness (of a motion) | irregolarità |
| synodic / anomalistic / draconic month | mese sinodico / anomalistico / draconitico |
| synodic period | periodo sinodico |
| node, ascending / descending node | nodo, nodo ascendente / discendente |
| argument of latitude | argomento della latitudine |
| syzygy, quadrature, octant | sizigia, quadratura, ottante |
| new / full Moon, first / last quarter | Luna nuova / piena, primo / ultimo quarto |
| elongation, greatest elongation | elongazione, massima elongazione |
| inner / outer planet | pianeta interno / esterno |
| phase angle, illuminated fraction | angolo di fase, frazione illuminata |
| opposition, conjunction | opposizione, congiunzione |
| retrograde motion, station | moto retrogrado, stazione |
| loop (retrograde) | cappio |
| retrograde arc | arco retrogrado (in quotations; otherwise "di quanto torna indietro") |
| umbra, penumbra | ombra, penombra |
| eclipse limits | limiti delle eclissi |
| eclipse year, eclipse season | anno delle eclissi, stagione delle eclissi |
| geostatic, heliostatic | geostatico, eliostatico |
| arrangement (Copernicus', Tycho's) | disposizione |
| astronomical unit (au) | unità astronomica (au) |
| ellipse, focus, empty focus | ellisse, fuoco, fuoco vuoto |
| semi-major / semi-minor axis | semiasse maggiore / minore |
| area law, Kepler's equation | legge delle aree, equazione di Keplero |
| third law | terza legge |
| ephemeris | effemeride |
| time-degrees | gradi di tempo |
| convergents (of a continued fraction) | ridotte |
| *Rudolphine Tables* | *Tavole rudolfine* |
| reference sky | cielo di riferimento |
| error curve | curva dell'errore |
| ghost (an earlier curve, faint) | fantasma |
| read-out | lettura |
| blue plate | tavola blu |
| observation, model, fit, test, residual (the steps of a page) | osservazione, modello, adattamento, verifica, residuo |
| to fit (a parameter) | adattare, ricavare da un adattamento |
| detour (margin note) | digressione |
| origin (margin note) | origine |
| Today (margin note) | Oggi |
| exercise, hint, answer | esercizio, suggerimento, soluzione |
| Act, Epilogue | Atto, Epilogo |
| simulator | simulatore |
