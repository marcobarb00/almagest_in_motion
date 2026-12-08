# The Almagest in Motion · Decisions

The choices already made, and why, so no session reopens them by accident.
Claude Code does not remember earlier sessions: this file is that memory.
Each entry says where the rule now lives; that file has the detail.

To change a decision, change it here first, with the date and the reason,
then in the file it points to. Add new decisions at the end of their
section.

---

## Course

- **Audience: readers with a mathematical education who want to really
  learn the subject.** Results are derived, the mathematics is shown
  inline, and simulations are instruments for checking it, not
  illustrations. → STRUCTURE.md §2
- **Objective: by the end, the reader can compute where the Sun, the Moon
  and a planet are on a given date, with geometric models they derived
  themselves, and knows how wrong each model is and why.** Every page
  serves this; topics that don't go in detour notes. → STRUCTURE.md §1, §3
- **Order: Act I the stage, Act II the Sun, Act III the Moon, Act IV the
  planets.** The Sun first because it is the simplest complete model, then
  the Moon, then the planets: each act builds on the models of the last.
  → STRUCTURE.md §4
- **Act I comes first even though it is the least exciting.** The
  foundations (the turning sky, frames, clocks) are needed to state any
  prediction. Act 0, the intro ("From Ptolemy to Kepler"), is built last,
  because it needs the Act IV models. → STRUCTURE.md §4, §12
- **The story ends with Kepler.** Newton, perturbations and modern
  ephemerides are in a short epilogue, "Beyond Kepler", with pointers to
  future material. → STRUCTURE.md §4
- **One rhythm per page: observation, model, fit, test, residual.** Each
  page ends on the question the next one answers. → STRUCTURE.md §5
- **Fit, Test and Residual narrowed; history in short blocks.** Fit says
  which observation fixes each parameter and gives the fitted values once;
  Test tests that model once, around the fit year and over longer spans
  when they show something, but not again in the historical astronomer's
  own time (clarified by Marco on 2026-11-08); Residual is short prose.
  The historical astronomer's fit and test move to a short history block
  at the end of each section: how he measured and how he checked his
  model, with the results in words.
  Both fits are kept: the modern one so that the error curve measures the
  geometry, not parameters nineteen centuries old; the historical one for
  how the ancients knew what they knew. Piloted on page 3.3 on 2026-11-07
  at Marco's request, after its Fit and Test read as streams of facts and
  numbers. → STRUCTURE.md §5
- **The error curve is the thread of the course.** From page 2.1 on, every
  model is tested against the reference sky, with earlier models as
  ghosts where the scales allow (not on page 2.1, see below). →
  STRUCTURE.md §7.3
- **Exercises of four kinds: compute then check, predict then play,
  derive, break the model.** Two or three per page, with hint and worked
  answer, every number from a script. → STRUCTURE.md §7.2
- **Page 4.5 (Kepler) cannot be judged by the planetary reference.** The
  reference is itself Keplerian (Standish), so the error would be near
  zero by construction; the page needs another yardstick. On 2026-11-19
  it became VSOP87 (see "Page 4.5 is judged against VSOP87" below). →
  STRUCTURE.md §11
- **A historical journey, not a claim about what moves.** The course
  follows the astronomers before Kepler and rebuilds their models as
  theirs; it never presents one as true. Directions seen from the Earth
  cannot decide which body is at rest, so the text says what each model
  takes as at rest (geostatic, heliostatic), keeps the frame apart from
  the arrangement, and never speaks of a true center. Adopted on
  2026-10-27 at Marco's request, with a new page 4.4, "What moves?", on
  the question; Kepler became page 4.5. → WRITING.md §9, STRUCTURE.md §4
- **The Sun and the Moon are connected to the models used today, without
  new pages.** On 2026-11-02 Marco noted that Acts II and III end on
  Hipparchus' and Ptolemy's circles, which are not used today, and that
  the hub promised each astronomer fixing the last one's model, while the
  pages show Hipparchus and Ptolemy refining their own. Two options were
  set aside: a site limited to Hipparchus and Ptolemy, with Kepler on
  another site (it drops the story's end and the objective), and full
  Copernican and Keplerian treatments of the Sun and the Moon (too long;
  Copernicus' Sun is page 2.1's eccentric and his Moon's second epicycle
  is on page 3.2, and a bare ellipse is not today's Moon either).
  Adopted instead: a "Today" margin note on pages 2.1, 3.1 and 3.2 giving
  the modern counterpart of the page's model; a short section of page 4.5
  and an epilogue entry on the Moon after Kepler (its remaining terms come
  from the Sun's pull); the hub's opening rewritten to say where the
  ellipse comes in and what is used as it is today. → STRUCTURE.md §4
  (pages 2.1, 3.1, 3.2, 4.5, epilogue, hub), §7.5
- **Page 4.5 applies the ellipse back to the Sun (on trial).** A section
  fits Kepler's ellipse to the Sun of page 2.1 and closes its open
  questions (the second-order error, the distance varying twice too
  much). Adopted on 2026-11-02 on trial: Marco decides whether to keep it
  once the page is built. → STRUCTURE.md §4 (page 4.5)
- **Fits use documented, modern observations, fitted rather than
  copied.** On 2026-11-11 Marco rejected page 4.1's first fit, which took
  Mars' mean motion from the reference sky's theory and fitted the rest
  to 2018–2033, because Mars has no opposition in 2026. Three rules
  replace that reading of "the current period": every parameter is
  fitted from observations (the reference sky's positions stand in for
  them), never copied from the theory behind the reference (Meeus',
  Standish's mean motions); the observations are already documented, with
  no date after the time of writing, and only the test runs into the
  future; "current" means modern observations as against the historical
  astronomer's, over as many years as a parameter needs (a century for a
  rate), not the years around 2026. Page 4.1 now fits $n$ to oppositions
  79 years apart (1931–1946 and 2010–2025) and $L_0$ and $r$ to those of
  2010–2025. Pages 1.3 to 3.3 predate the rules (3.1 and 3.3 take their
  mean motions from Meeus). → STRUCTURE.md §5, §4 (page 4.1)
- **No Today note on page 4.1.** The modern counterpart of the simple
  epicycle is two orbits about the Sun, which would answer "why does
  every epicycle turn with the Sun?", page 4.2's closing question, before
  page 4.3 takes it up. Approved by Marco on 2026-11-09. → STRUCTURE.md
  §4 (page 4.1), §7.5
- **Page 2.1's error curve has no ghost of the uniform circle.** Its
  error (115′ in 2026) is about seventy times the eccentric's (1.7′), so
  on any scale that shows both the eccentric's error is a flat line; the
  figure that drew them together (a ghost and a line on zero) showed
  nothing. Page 2.1 plots the eccentric alone, over 1, 100 and 1000
  years, and the text gives both numbers. Later pages keep earlier models
  as ghosts where the scales allow. Decided by Marco on 2026-11-11. →
  STRUCTURE.md §4 (page 2.1), §7.3

- **Page 4.2 fits the deferent's center and the equant apart, then adopts
  the bisection.** The oppositions fix OQ and the loops OC (to first
  order K's speed depends only on OQ, its distance only on OC); fitted
  alternately to 2010–2025 they give OC/OQ = 0.49, so Ptolemy's model
  is then fitted with OC = $e$, OQ = $2e$. Its apogee is fixed among the
  stars, as Ptolemy's (IX 5), moving at page 2.3's rate. Notation: OC =
  $e$, so $e$ compares directly with Kepler's. Approved by Marco on
  2026-11-13. → STRUCTURE.md §4 (page 4.2), §6
- **Page 4.2's error curve keeps page 4.1's epicycle as ghost**, though
  it is about forty times larger: the shrink is the point of the figure,
  and the pointer reads the equant's own error. Unlike page 2.1. Decided
  by Marco on 2026-11-13. → STRUCTURE.md §4 (page 4.2)
- **No Today note on page 4.2; the equant is compared with Kepler's
  ellipse as geometry** (the same circle's center and foci O and Q),
  without the two orbits about the Sun, which would answer page 4.3's
  question. Approved by Marco on 2026-11-13. → STRUCTURE.md §4 (page 4.2)

- **Page 4.3: the arrangement changes no direction; its distances are
  the test.** Ptolemy's models of pages 4.1 and 4.2 are moved into
  Copernicus' arrangement exactly (the vectors exchanged, each model
  scaled so that the Earth–☉ distance is 1), so the error curve is page
  4.2's, unchanged; the distances from the Earth, a new prediction, are
  tested on Mars. STRUCTURE.md's "the predictions barely improved"
  became "the predicted directions do not change"; Copernicus' own models
  are not rebuilt. Approved by Marco on 2026-11-16, who asked that the
  page say Copernicus removed the equant, which made his model (a little)
  worse, and that Kepler restored it with the ellipse: the page compares
  Copernicus' eccentric with an epicyclet (V 4) with page 4.2's equant
  (largest error of Mars 0.88° to 0.91°). → STRUCTURE.md §4 (page 4.3)
- **Page 4.3's error curve shows Copernicus' epicyclet, not the
  arrangement.** The arrangement's error curve is page 4.2's exactly,
  so repeating it showed nothing (its ghost lay hidden under the curve,
  and the scale, without page 4.1's ghost, made it look different from
  page 4.2's). Figure 4, in the Model, has Mars with Copernicus'
  eccentric and epicyclet as the model and page 4.2's equant as ghost,
  over 4 and 16 years; the Test says in a sentence that the directions
  are page 4.2's. Decided by Marco on 2026-11-17. → STRUCTURE.md §4
  (page 4.3)
- **"Copernicus fixed the Sun".** On page 4.3 the frame is stated as
  Copernicus' act ("Copernicus fixed the Sun"), not as "taking ☉ as at
  rest"; the page's question became "What changes when the Sun is
  fixed?". Asked by Marco on 2026-11-16. → STRUCTURE.md §4 (page 4.3),
  shared/site-map.js
- **A Today note on page 4.3**, beside the distances: the modern first
  approximation keeps the arrangement, every planet and the Earth on a
  Kepler ellipse about the Sun. Pages 4.1 and 4.2 left it out so that
  4.3 could say it. Approved by Marco on 2026-11-16. → STRUCTURE.md §7.5
- **Page 4.4: the arrangement fitted from the phases of Venus; no
  error curve.** The page keeps the full rhythm: the arrangement of
  Venus, where the center K of its epicycle lies on the line to the Sun
  (the ratio O☉ : OK, which turns no direction), is fitted from the
  phase at greatest elongation ($k = \tfrac12$ only when O☉ = OK) and
  K at the Sun is adopted; the Test sets the phase of 2026–2033 against
  the real Venus, with Ptolemy's order as ghost, and the parallax of 61
  Cygni against Tycho's stars. Mars in Tycho's system has page 4.2's
  directions exactly, so, as on page 4.3, its error curve is not
  repeated: Figure 2's read-out shows the two longitudes. The phases
  figure has three orders, below, around and above the Sun (IX 1 gives
  both of Ptolemy's). Notation $k$, $\chi$, $\varpi$. Approved by Marco
  on 2026-11-17. → STRUCTURE.md §4 (page 4.4), §6
- **A Tycho origin.** Tycho's system gets an origin of its own, in the
  colour of the other authors, rather than "Debated" for Ursus' rival
  claim; Galileo, Bradley, Bessel, Newton and Foucault are "Modern".
  Decided by Marco on 2026-11-17. → shared/site-map.js, STRUCTURE.md §7.1
- **Page 4.4 tells Tycho's argument from the size of the stars** (the
  missing parallax would make the stars as large as the Earth's orbit),
  from secondary sources (Graney), in the Test's history block; and has
  a Today note, beside Newton, on the barycentric frame in which
  positions are computed today. Decided by Marco on 2026-11-17. →
  STRUCTURE.md §4 (page 4.4), §7.5
- **Page 4.4 is titled "Phases and parallax"**, the two observations
  that decide the arrangement, instead of "What moves?", a question
  heading (CLAUDE.md, Writing); the question stays as the subtitle. The
  folder and the numbers script take the new slug,
  `act4-planets/04-phases-parallax/` and
  `tools/numbers/4.4-phases-parallax.js`. Decided by Marco on
  2026-11-18. → shared/site-map.js, STRUCTURE.md §4, §9

- **Page 4.5 is judged against VSOP87.** The site's Standish planets
  are Kepler ellipses; the *Rudolphine Tables* are not in the library. So
  the Earth and Mars of page 4.5 come from VSOP87B, truncated to 826
  terms (within 0.61″ of DE441 for Mars seen from the Earth, 1900–2150),
  through `Ephem`'s new option `theory: 'vsop87'`; its observations,
  fits, tests and ghosts all use it. The earlier pages keep Standish.
  Approved by Marco on 2026-11-19 with the plan of the page. →
  STRUCTURE.md §4 (page 4.5), §8, §11; shared/vsop87.js
- **Page 4.5's plan.** Observation: the Sun's speed against its apparent
  size (the area law), and Mars triangulated from sightings one sidereal
  period apart, inside the circle through its apsides. The Earth's
  ellipse is fitted to the seasons of 2026 (page 2.1's method with
  Kepler's equation) and Mars' to its oppositions to the real Sun of
  2010–2025, with $a$ from the third law, so no distance enters the fit.
  Mars' aphelion stays fixed among the stars, as on page 4.2; its turning
  is in the Residual. "All previous error curves overlaid" became a
  chart of the largest error of every model of the Sun and Mars on a
  scale of powers of ten. The Sun section stays on trial; the Moon after
  Kepler is an h3 of the Residual. Approved by Marco on 2026-11-19. →
  STRUCTURE.md §4 (page 4.5)
- **The epilogue becomes two pages: a story and a simulator.** Marco
  asked on 2026-11-20 for one page that tells where the story went after
  Kepler and one that gathers the course's tools. Neither follows the
  rhythm of STRUCTURE.md §5 and neither has exercises. The story follows
  the chain of residuals after Kepler (the Moon's perigee, Jupiter and
  Saturn, Neptune) and stops at Mercury's perihelion and Einstein; Newton
  is named as the answer to "why", without his mathematics (Marco's
  question was whether to leave him out: removing the name would leave
  every residual without its cause and contradict pages 4.4 and 4.5,
  which name him). Then the topic cards, a plain list that promises no
  pages: on 2026-11-21 Marco said the topics are not planned for now, so
  they are neither greyed nor marked "in preparation".
  The simulator is reached only from the hub; its calculator covers the
  Sun, the Moon and all five planets. Replaces "one short page" of
  entries. → STRUCTURE.md §4 (Epilogue), §5
- **Act 0 is called "Intro", not "The hook".** Its role is unchanged (a
  first page, "Where is Mars tonight?", built last); the name is the one
  the reader sees on the hub. Its folder is `act0-intro/`. Decided by
  Marco on 2026-11-20. → STRUCTURE.md §4, §9; shared/site-map.js
- **Page 0.1 is "Ptolemy's Mars tonight", built on 2026-11-21.** The
  question title "Where is Mars tonight?" became "Ptolemy's Mars
  tonight", with "How good was a model built from circles?" as the
  subtitle, for the reason page 4.4 was retitled. The plan's "a few
  degrees" was wrong: Ptolemy's Mars is about 10° behind today, most of
  it from his year and his apogee, and the page says so. No rhythm of
  §5 and no exercises, as on the epilogue pages. Figure 1 follows the
  date of the visit, the prose quotes 20 November 2026 (the smoke test's
  date). Decided by Marco on 2026-11-21; the page was replaced on
  2026-11-22 (next entry), and retitled then. →
  STRUCTURE.md §4 (page 0.1), shared/site-map.js
- **The intro is rebuilt as three animated scenes (on trial).** Marco
  found the first version of page 0.1 (2026-11-21) plain and confusing:
  it set Ptolemy's model with his own numbers, 10° off today, beside the
  same model refitted, within a degree. On 2026-11-22 he chose instead:
  (1) a time-lapse of Mars' backward loop among the stars, the loop
  nearest the visit; (2) Ptolemy's and Copernicus' models side by side,
  animated together, giving the same loop (page 4.3's exchange of the
  vectors), told as history (WRITING.md §9); (3) Kepler's eight
  arcminutes (Fitzpatrick § 1.4): a circle with a bisected equant, its
  eccentricity fitted to the ellipse, departs from it by up to 7.5′ in
  heliocentric longitude, at the octants (9.0′ with the ellipse's own
  eccentricity; corrected after the math review of 2026-11-22). Built one scene at a time, each approved
  before the next. Titled "From Ptolemy to Kepler", with "Why did it
  take fifteen centuries to predict Mars?" as the subtitle (Marco,
  2026-11-22); the folder and the numbers script take the new slug,
  `act0-intro/01-ptolemy-to-kepler/` and
  `tools/numbers/0.1-ptolemy-to-kepler.js` (Marco, 2026-11-22). Published
  (ready) on 2026-11-22 at Marco's request, so the hub's filled link now
  leads to it. A
  figure may play by itself when it first comes into view, except for
  readers who ask for reduced motion; the smoke test and the label-jump
  check therefore run with reduced motion. → STRUCTURE.md §4 (page
  0.1), tools/check/smoke.js
- **Kepler's "eight minutes" quoted on page 0.1 from outside the
  library.** *Astronomia Nova* is not in the library; the sentence
  "these eight minutes alone will have led the way to the reformation of
  all of astronomy" is Donahue's translation (1992, p. 286), checked on
  2026-11-22 against the Stanford Encyclopedia of Philosophy entry
  "Johannes Kepler" (Di Liscia, § 4.4), which quotes it with that page.
  Asked by Marco on 2026-11-22. → act0-intro/01-ptolemy-to-kepler/
- **Page 0.1 in Italian; its loupe shows the orbits.** The intro got its
  Italian translation on 2026-11-22 (Marco), `index.it.html`, with the
  script's words through `tr()`, so the Italian hub's filled link leads
  to it. The same day Marco found the loupe of Figure 3 not aligned with
  the path it enlarges: it now draws the arcs of the two orbits near
  Mars, in the same orientation as outside, with the lines from the Sun
  dashed across them. → act0-intro/01-ptolemy-to-kepler/, TRANSLATION.md
- **The intro is "Act 0", not page 0.1** (Marco, 2026-11-24). It is
  the act's only page, so like the epilogue it has no number of its own:
  its entry in `PAGES` has the number `intro`, its header reads "Act 0",
  the hub's filled link "Begin with Act 0", and its numbers script is
  `tools/numbers/ptolemy-to-kepler.js`. The entries above that say "page
  0.1" are kept as written. → shared/site-map.js, hub.js, STRUCTURE.md §4
- **Detour notes say what follows and what does not** (Marco,
  2026-11-24). No detour topic has a page or is planned for one
  (2026-11-21), so the heading "Detour · coming later" promised what the
  course does not give. The heading is now "Detour · outside the course";
  for the topics the epilogue tells as history (Newton and gravitation,
  perturbations, the Moon after Kepler, ΔT) the note adds a link to that
  section of *Beyond Kepler* and says that the mathematics does not
  follow. → STRUCTURE.md §7.4, STYLE.md §4.5, shared/site-map.js
- **The site is called "The Almagest in Motion"** ("L'Almagesto in
  movimento"; Marco, 2026-11-24), not "Predicting the Sky". The word is
  used, as in Riccioli's *Almagestum Novum* (1651), for a complete
  treatise of positional astronomy, not for Ptolemy's book alone; "A
  Modern Almagest" and "A New Almagest" were left out as too close to
  Fitzpatrick's title, one of the course's sources. The hub's subtitle
  stays "From the celestial sphere to Kepler's ellipse". →
  shared/components.js (SITE_TITLE), index.html, every page's title

- **Search and link previews are generated from the site map**
  (Marco, 2026-11-24): every page's head has a description (its
  question, then what the page is), a canonical address and Open Graph
  tags, written by `tools/make-meta.js` between two marker comments,
  with `sitemap.xml` beside the hub; CI checks that they are up to date.
  The preview image is one card per language, the title beside page
  1.1's blue plate, rendered by `tools/make-preview.js`. No
  `robots.txt`: a project site cannot serve one at the domain's root,
  so the sitemap is submitted in Google Search Console. → DEVELOPING.md
- **Page views are counted with GoatCounter** (Marco, 2026-11-24): no
  cookies and no personal data, so no consent banner. Its script is
  added by `components.js` only on `marcobarb00.github.io`, pinned by
  its hash, and counts nothing while the site's code is empty. The
  README says so under Privacy. → shared/components.js §10, DEVELOPING.md

## Look

- **The star-atlas style (variant "B2"): navy ink on parchment, margin
  notes, graduated frames, four-pointed stars.** Chosen over a scholarly
  and a notebook style, from mock-ups of page 1.1. → STYLE.md
- **Modern wording.** The look is an old atlas; the words are not. No
  archaic phrasing, in labels or prose. → STYLE.md §1
- **The palette is locked.** The `:root` variables in `shared/theme.css`
  and `COL` in `shared/common.js`, in sync, changed only in a dedicated
  style revamp. → STYLE.md §2, CLAUDE.md
- **Graduated frame: the corners are always solid; the bands stretch or
  squash to fit between them**, an odd number per edge, starting and
  ending light. → STYLE.md §6
- **Stars are four-pointed, sized by magnitude, never dots.** Magnitudes
  are V from SIMBAD (Hipparcos for the plate stars SIMBAD lacks). → STYLE.md §5
- **Blue plates only for static 2D charts of the sky, at most one per
  page, never for mathematics.** Page 1.1 has the sky around the pole,
  page 1.2 the zodiac around Taurus, page 2.3 the path of the pole (on
  trial, 2026-10-24: Marco decides whether to keep it), page 3.3 the
  Moon's path near Regulus in August 2026 (approved by Marco on
  2026-10-30), the hub tonight's half of the zodiac with the Moon and the
  planets (2026-11-20). → STYLE.md §7
- **Origin notes show the heading only** ("Origin · Greek"). A
  one-sentence explanation per note may come later. The hub's key of
  origins was removed on 2026-11-20: Marco found the labels
  self-explanatory. → STRUCTURE.md §7.1
- **Detours are margin notes**, not cards. → STRUCTURE.md §7.4
- **Today notes are a third kind of margin note**, headed "Today" in the
  colour of the Modern origin, saying what replaces the page's model as
  the modern first approximation (pages 2.1, 3.1, 3.2; 2026-11-02). →
  STYLE.md §4.5, STRUCTURE.md §7.5
- **Table of contents: section number and the `<h2>` title, in the
  contents column on the left, sticky.** → STYLE.md §4.1, §4.2
- **The link back to the hub is sticky**, so it can be clicked from
  anywhere on a long page (2026-11-12). It started with « until
  2026-11-20; it now starts with a small star that darts west with a
  short trail on hover (study 1C of the motion studies, chosen by Marco),
  which says "back" without the «. → STYLE.md §4.2
- **An equation is numbered only when the text refers to it.** → STYLE.md
  §4.6
- **Figures follow strict rules**: one size whatever the controls,
  fixed scales, an observer's sky in the horizon frame, a control only
  when it shows the point of the section. → CLAUDE.md, "Rules for every
  figure"
- **A label never jumps: moving points are named by letters, words stay
  put.** On 2026-10-26 Marco noticed names that jumped wildly as their
  object moved (page 3.1, Figure 2: "Moon", "deferent", "epicycle"). They
  were moved to the other side of their point, to avoid a line or
  another label, by `LabelPlacer` or by the page's own choice of side. A
  moving point is now named by a letter the text defines (O, K, L, A),
  or not named when the title or the key says what it is; a word keeps
  its side of its object, and `LabelPlacer` moves only labels of one or
  two characters. → CLAUDE.md, "Rules for every figure"
- **Letters do not jump either: a label passes over a line or another
  label rather than change sides.** On 2026-11-19 Marco found the letters
  of many figures jumping (page 3.2, Figure 2: O, C, K, L and A leapt by
  15 to 45 px). Two things moved them: `LabelPlacer` sent a label of one
  or two characters round its point whenever it touched another label,
  and pages chose a letter's side with `clearestDirection`, which flips
  to another gap whenever two gaps trade places. Marco preferred a
  letter that passes over another object for a split second, which stays
  readable, to one that teleports. Now no label moves round its point:
  each keeps a side that turns smoothly with the drawing (outward from
  the center of its circle, off a line of sight, a fixed screen
  direction), `LabelPlacer` only slides labels inside the canvas, and
  `tools/check/label-jumps.js` finds the labels that still jump. The
  only jumps left are those of the names of angles drawn as arcs (M, μ,
  λ, F, Ω), at the middle of their arc, when the angle goes through 360°
  and the arc itself goes from a full turn to nothing. → CLAUDE.md,
  "Rules for every figure"
- **A fast and a slow motion in one figure: two views, not a faster
  play.** Playing the slow motion at the speed it needs (years a second)
  made the fast one flicker (pages 3.1 and 3.3, Figure 3), and drawing
  only every n-th frame, tried on 2026-11-02, looked wrong to Marco. On
  2026-11-03 Marco chose a view switch: "A month" draws everything, the
  slow view ("The eccentric's turn", "The nodes' turn") draws only what
  moves slowly, and the play button plays the chosen view at its own
  speed. What is drawn changes only when the reader changes the view. →
  CLAUDE.md, "Rules for every figure"
- **The hub: an opening in Marco's voice, the plate of tonight's sky, the
  timeline of the astronomers, the acts as chapters with a drawing of
  each page.** Marco found the old hub plain and chose this from four
  mockups on 2026-11-20. Set aside: the tiles; a chart of the largest
  error of every model (page 4.5's Figure 6) at the top; an animation of
  Mars on its epicycle. The double rule with the star in the middle
  parts the hub's sections; the drawings of the pages are the only
  ornament beyond STYLE.md §1.4, and only on the hub. A page sits on the
  timeline under each astronomer whose model it rebuilds or whose
  observations it uses. → STYLE.md §4.9, STRUCTURE.md §4 (Hub)

- **The site in Italian too: a twin page `index.it.html` beside each
  page, switched by a flag at the top right.** Asked by Marco on
  2026-11-21. The twins share the page's script, styles and images;
  the scripts pick their words with `tr()`, and the numbers are
  computed and written in the same way in both languages (see
  "Decimal point and straight quotes" under Writing). The intro (Act 0) is not translated while
  Marco is writing it. Technical terms follow the Italian textbooks
  (ascensione retta, not "destra"; tempo siderale but anno sidereo),
  collected in TRANSLATION.md with the other conventions. The flags
  keep their own colours, an exception to the locked palette (the
  other is Ko-fi's cup, below). →
  TRANSLATION.md, STYLE.md §2
- **Support on Ko-fi: a text link in the footer of every page, with
  Ko-fi's cup.** Asked by Marco on 2026-12-07. The link is a sentence at
  the end of the footer, in its muted style, opening in a new tab. The
  same day Marco asked for Ko-fi's small cup beside it, in its own
  colours, so that it is recognised at a glance: it is the second
  exception to the locked palette, after the flags. It is Ko-fi's
  current, rounded logo, copied into `shared/` so the site loads nothing
  from Ko-fi; Ko-fi publishes it only as an image. Set aside: Ko-fi's button, a large
  coloured image, and Ko-fi's floating widget, which loads a third-party
  script on every page and covers the figures. → STYLE.md §2, §4.7,
  `shared/components.js` §8

## Writing

- **Decimal point and straight quotes in both languages.** Asked by
  Marco on 2026-12-03, so that the English and Italian pages read the
  same. The Italian pages had the decimal comma (0,5°, `0{,}5` in
  KaTeX), the guillemets « » and the typographic apostrophe ’; they now
  write 0.5°, "…" and ', as the English pages do. The raised dot between
  thousands (126·007) was already shared. The functions that added the
  comma at render time (`localNumbers`, `localTexNumbers`, common.js §9)
  stay as the one place where this choice is made. → TRANSLATION.md
  "Conventions", WRITING.md §4
- **Every longitude and latitude names its kind** (ecliptic, geographic,
  heliocentric), even where the context seems to make it clear. Marco
  asked for it on 2026-11-03, on page 3.3, where "the Sun's longitude"
  and "the Moon's latitude" were left bare, and the same day on every
  page, the templates and the site map. The names of quantities that are
  not coordinates (the argument of latitude) keep their form; a general
  frame of page 1.2 has "the frame's longitude". A slider label such as
  "geographic latitude φ" wraps onto two lines, in a label column widened
  to 82 px on a phone so that "geographic" fits. → CLAUDE.md "Writing"
- **"Equation" always with its full name, except in Ptolemy's own
  values.** "The greatest equation" and the bare "equation" for $q$ are
  the jargon of the *Almagest* and of Neugebauer; the modern reader
  knows the full names (equation of center, of anomaly). So our own
  computations say "the greatest value of the equation of center", "its
  equation of anomaly", or $q_\text{max}$, and "the greatest equation"
  stays only where the text reports what Ptolemy or Hipparchus found
  (Marco, 2026-12-03, pages 2.1, 3.1 and 3.2, both languages). →
  WRITING.md §5, TRANSLATION.md
- **The voice of a good teacher writing a careful textbook.** "We" for the
  work done together, "you" for what the reader does with the page; why
  before what; no announced plans, verdict sentences or slogans. Adopted
  after Marco found the first drafts read as machine-written (examples A
  to D in WRITING.md). → WRITING.md, CLAUDE.md "Writing"
- **Numbers in prose at the precision the point needs; exact values in
  exercise answers.** → WRITING.md §4
- **A quotation or historical aside must do work in the argument.**
  Historical claims cite book and chapter; disputed ones get the
  "Debated" origin. → WRITING.md §5, STRUCTURE.md §7.1
- **Figure keys are short: what a label in the figure can't say and the
  reader can't see at once, five entries at most, often one or two.**
  Things are named by labels in the figure; the caption says what to do
  and notice; obvious elements (a curve under a labelled axis, grid lines,
  the dot on the date, the pointer line) are not described. Replaced, on
  2026-10-23, the earlier rule of one key line for every element, which
  made keys of nine entries; on 2026-10-25 Marco dropped the requirement
  that every element be explained, in favour of these simpler
  descriptions. → WRITING.md §7, CLAUDE.md "Rules for every figure"
- **No semicolon notation on the pages.** A sexagesimal number from a
  source is written as an angle in degrees and minutes (86°15′, Virgo
  13°45′) or as a decimal (5.25 where the deferent is 60; 365.24667
  days), never as 5;15 or 365;14,48. Marco asked for it on 2026-10-27:
  the notation is the sources', and readers do not know it. Replaced the
  earlier rule that ratios kept the source's notation. → STRUCTURE.md §6
- **No comma between thousands.** Four digits take no separator (4267,
  2000 years); longer numbers set off their thousands with a raised dot
  (126·007 days, AD 13·790); an equation has no separator at all, since a
  raised dot there reads as a product. Marco asked for it on 2026-10-28,
  after reading "4,267" on page 3.1 as a number with decimals. → WRITING.md
  §4
- **The planets' epicycle: $\mu$ eastward, $\eta$ positive from apogee to
  perigee.** A planet moves eastward at its epicycle's apogee (*Almagest*
  IX 5), the opposite of the Moon, so its anomaly $\mu$ counts eastward
  and the equation of the epicycle $\eta$, page 2.1's function with the
  sign reversed, is positive from the apogee to the perigee; $S$ and
  $P_\lambda$ are a planet's synodic period and period in ecliptic
  longitude ($P_s$ is the synodic month, P the planet in the figures);
  $e$ is left for page 4.2's eccentricity; the anomaly related to the Sun
  and the zodiacal anomaly are named so, not first and second, which
  the Moon's pages use the other way round.
  Approved by Marco on 2026-11-09. → STRUCTURE.md §6
- **A term is bold where the site defines it.** On 2026-11-19 Marco
  asked whether bold words would help the reader. Italics did three
  jobs: book titles, terms at their definition, and, in KaTeX, every
  symbol, so a new term looked like a title or a variable. Bold now marks
  a term where the site defines it for the first time, so that a reader
  can find the definition again; never a phrase, a number or a result,
  to stress it. Tried on page 3.2 on 2026-11-20 (mean elongation, crank,
  double elongation, octants, mean apogee, true apogee, variation), and
  approved by Marco the same day for every page. The italics of terms
  defined on an earlier page became plain, and page 1.1's bold "23 h 56
  min 4 s" lost its bold. → WRITING.md §11, CLAUDE.md "Writing"
- **The hub's opening is in the first person.** It says why the course
  exists: the books Marco studied from gave the old models a paragraph
  and a drawing, never how they were found or how their parameters were
  fitted. Only there; everywhere else "we" and "you". Marco, 2026-11-20.
  → WRITING.md §1

## Code

- **Static site, no build step, plain `<script>` tags, KaTeX 0.16.9 pinned
  from cdnjs.** So it runs on GitHub Pages and from a simple local server.
  → CLAUDE.md, STRUCTURE.md §8
- **No libraries shipped with the site.** The code revamp looked for
  libraries that would simplify the code and adopted none for the site;
  the models the course teaches must stay in our own code anyway. → STRUCTURE.md §8
- **astronomy-engine as a development-only cross-check** of the reference
  sky (`tools/check/crosscheck.js`): a report, not a pass or fail. →
  tools/check/README.md
- **Every number on a page comes from a script in `tools/numbers/`.** →
  STRUCTURE.md §7.2, the `check-numbers` skill
- **Safety net: `golden.txt` and `readouts.txt` must stay identical unless
  a change is meant to alter what a page shows**; then they are
  regenerated in the same commit. → tools/check/README.md
- **CI fails on changed reference values, console errors and failed
  checks; screenshot differences are only reported**, because fonts and
  anti-aliasing differ between machines. → .github/workflows/check.yml
- **CI runs on pushes to `main` and `develop` and on pull requests, in two
  parallel jobs** (Node checks, smoke test), 45 minutes each (2026-11-24).
  In one job the golden values (about 20 minutes on GitHub) and the smoke
  test overran the 30-minute limit and every run was cancelled; session
  branches no longer run the checks, which their merge into `develop`
  runs anyway. → .github/workflows/check.yml
- **Prettier for `.js` and `.css` only, never `.html`** (it would reflow
  the prose and the KaTeX). `@ts-check` non-strict. → package.json,
  tools/check/README.md
- **Robustness choices of the code revamp**: pages keep working without
  KaTeX; a touch read-out stays after the finger lifts; spheres turn with
  the arrow keys; off-screen figures pause and resume where they were. →
  shared/
- **Shared code over page code.** A helper used twice moves to `shared/`;
  a model reused later goes in `shared/models/`. → CLAUDE.md,
  STRUCTURE.md §8
- **Two lists of stars.** `Stars.LIST` holds the bright stars that the
  skies of pages 1.1 and 1.3 draw (Regulus joined it on 2026-10-24, for
  page 2.3); a fainter star that a page names (β Scorpii, Thuban) goes in
  `Stars.MORE`, which `Stars.find` also searches, so those skies do not
  change. → shared/stars.js
- **The historical records of star longitudes live in the precession
  model** (`Precession.RECORDS`, with their sources), so the page, its
  numbers script and later pages read one copy. → shared/models/precession.js
- **Eclipses: umbral only, with Danjon's rule.** A lunar eclipse counts
  when part of the Moon enters the umbra, as with Ptolemy's limits; the
  penumbral ones are not counted. The shadow is enlarged by 1% of the
  Moon's parallax (Danjon), as in NASA's canon, with which the reference
  sky's eclipses of 2021–2030 then agree in kind and, for the lunar ones,
  within 0.002 in magnitude (the traditional 2% gave 0.008 too much).
  Adopted on 2026-10-30 for page 3.3. → shared/models/eclipses.js
- **The plate stars south of +20° from Gemini to Virgo are XHIP's, for
  now.** On 2026-10-30 no CDS host (SIMBAD, VizieR and its mirrors)
  answered from the session that built page 3.3, so its plate takes those
  stars from the Extended Hipparcos Compilation (Anderson and Francis,
  2012) as packaged by the npm package d3-celestial, without proper
  motions (20″ at most over 26 years). Replace them by a SIMBAD query
  when CDS answers. → tools/numbers/data/fetch-plate-stars-xhip.sh
- **ΔT is measured from 2005 to 2027, Espenak and Meeus' elsewhere.**
  Their 2006 polynomial for 2005–2050 was a forecast and gives 75 s for
  2026, against the 69 s measured. Since 2026-11-09 the reference sky
  interpolates the USNO's measured values (and IERS Bulletin A's
  prediction for 2027), and from 2027 to 2050 corrects their polynomial
  by an amount that falls to zero in 2050; before 2005 it is unchanged. →
  shared/time.js
- **The mean Sun and the clock are fitted, not taken from Meeus.** The
  year comes from lines through each equinox and solstice of 1926–2025 in
  the reference sky (365.2421940 days, $n = 0.98564734824^\circ$ a day),
  and $L_0 = 280.461355^\circ$ at J2000 from the mean of $\lambda_\odot
  - n\,d$ over the 19 whole years 2007–2025, which average out nutation.
  The clock of page 1.3 uses them, carried from the days of TT of the
  fit to the days of UT it counts: $\theta_G = L_0 + n\,\Delta T_{2000} +
  (360^\circ + n)\,d$, with $\Delta T_{2000}$ = 64 s, 2.6″ (decided
  2026-11-12 after a check: over 2007–2025 the real Sun then crosses at
  the clock's noon within 0.08 s on average, against 0.25 s without the
  2.6″ and 0.40 s by UT's own constant). The constants of UT (Meeus 12.4)
  differ by 5.3″ and 0.16 s a century; they are a convention tied to the
  Earth's rotation, kept as `MeanSun.UT_CONVENTION` for the worked
  example and its test. Replaces the decision of 2026-11-09 that took the
  clock's rate from Meeus 12.4. Decided on 2026-11-12 (STRUCTURE.md §5).
  → shared/models/mean-sun.js, shared/models/clock.js,
  tools/numbers/1.3-clocks.js
- **The sky's rate on page 1.1 is fitted from Vega's meridian crossings**
  at Greenwich on 1 June 1925 and 1 June 2025, 36·625 turns apart:
  360.98562418° a day, one turn in 23 h 56 min 4.10 s. It is the rate
  against the stars, so it differs from the clock's rate against γ by
  precession (page 2.3); other bright stars give the same turn within
  0.005 s. Decided on 2026-11-12. → shared/models/diurnal.js,
  tools/numbers/1.1-turning-sky.js
- **Observations and fits use documented years only.** Page 1.2 fits the
  obliquity from the solstices of 2025, not 2026, whose December solstice
  is still ahead; the other pages move their observations the same way.
  Only a Test may run into the future. Decided on 2026-11-12. →
  STRUCTURE.md §5
- **The rates of Acts II and III are fitted from documented spans.**
  Precession from the shift of γ over 1926.0–2026.0 (50.283″ a year); the
  Sun's apogee from Hipparchus' method on every year 1826–2025 (1.751° a
  century); the Moon's $n$ and $n_M$ from the new Moons of 1926–2025 and
  the 251 : 269 relation; $n_F$ from the latitudes at the new and full
  Moons of 1926–2025; the Moon's mean distance as the reference Moon's
  average over 1926–2025. Observations move to the last documented year
  or decade (2025, September 2025 – September 2026, 2016–2025); the
  Tests of 2.1, 3.1 to 3.3 keep 2026 and 2021–2030, which may run into
  the future, and 2.2 tests on 2025, the year before its fit. NASA's eclipse
  lists for 2016–2020 were added to check the reference decade. Decided
  on 2026-11-12. → shared/models/, tools/numbers/2.*.js, 3.*.js
- **The figures of page 4.1 find the reference loops from geometric
  positions every two days.** The apparent positions the numbers script
  quotes cost four times as much (the Moon's series, for the Earth, twice
  per call), and the loops of forty years took about five seconds in the
  page; the geometric arcs are within 0.05′ of the quoted ones
  (tools/numbers/4.1-going-backwards.js). One function,
  `PlanetEpicycle.referenceEvents`, with the option `apparent`, serves
  both. Decided on 2026-11-09. → shared/models/planet-epicycle.js
- **The stars of the rest of the zodiac come from XHIP.** The hub's
  plate can show any twelve hours of the zodiac, and the plate stars
  covered only 0h to 13h south of +20°. CDS did not answer on 2026-11-20,
  so the rest (right ascension 195° to 15° from −47° to +20°, and below
  −20° elsewhere) comes from XHIP, as page 3.3's region did, with the
  stars of the figures from Virgo to Pisces whatever their magnitude; no
  existing plate reaches it, and no star already listed was lost. XHIP
  gives some double stars one name (two stars called ups Eri, 3° apart):
  the brightest keeps it, the others are written by HIP number. → tools/
  numbers/data/fetch-plate-stars-xhip.sh, tools/make-plate-stars.py
- **All twelve figures of the zodiac on the hub's plate**, at Marco's
  request (2026-11-20), with the usual stick figures; the chart reaches
  declination −45° for Scorpius' tail. A rectangular plate may cross 0h
  (`Plate.rectangular`, `unwrap`), so the hub's plate is always the
  twelve hours opposite the Sun. → shared/plate.js (FIGURES), hub.js
- **The hub's chapter rows show the title, then the question under it**,
  the order of each page's own header and of the links that name pages
  by their titles (Marco, 2026-11-20; the first version put the
  question first). → STYLE.md §4.9
- **The hub's plate twinkles** (study 3 of the motion studies, chosen by
  Marco on 2026-11-20): the stars low on the chart more, as seen from
  mid-northern latitudes, the planets not at all. Off for reduced
  motion; the smoke test takes its screenshots with animations at rest.
  → hub.js, theme.css §14
- **The hub's bodies are carried to the plate's epoch.** The plate's
  stars are drawn at their places of 2026.0, the Moon and the planets at
  their apparent places of the visit's date; the equinox moves about 50″
  a year, so the bodies would slide against the stars (22′ by 2050, over
  1° by 2100). Since 2026-11-21 `hub.place` precesses each body back to
  `Plate.EPOCH`, so the plate stays right until the reference's limit, AD
  3000. Found by Marco's question of how long the plate will work. →
  hub.js
- **Orion is drawn with his bow, raised club and the hem of his tunic**
  (Marco, 2026-11-20), on every plate that draws him (pages 1.2 and the
  hub). → shared/plate.js (FIGURES)
- **The simulator's button sits beside the hub's filled link**, above the
  plate of tonight's sky, as tall and outlined in `--accent`; it is the
  only way to the simulator (Marco, 2026-11-20). → STYLE.md §4.9, index.html
- **The hub links to Instrumentarium after the chapters**, in a section
  of its own above the sources: a sentence and a button outlined like the
  simulator's (Marco, 2026-12-03). The row under the opening leads into
  this course only, so the outside site does not compete there with the
  first page and the simulator. → STYLE.md §4.9, index.html, theme.css §14
- **The hub's filled link leads to the first ready page**: the intro
  (0.1) once it is published, page 1.1 until then. Marco asked for the
  intro on 2026-11-20; it was published on 2026-11-22, and index.html
  now writes the link to it too, so that it works without the script.
  → hub.js, index.html

- **The simulator fits Mercury, Venus, Jupiter and Saturn by page 4.5's
  method, against VSOP87.** The course fits ellipses for the Sun and Mars
  only; the calculator needs all five planets (Marco, 2026-11-20). Each
  ellipse is fitted to the heliocentric ecliptic longitudes at the
  planet's oppositions (outer) or conjunctions (inner) of 1926–2025, with
  the aphelion fixed among the stars and $a$ from the third law; it is
  judged against VSOP87, extended from the Earth and Mars to the five
  planets, since Standish's planets are ellipses themselves. →
  STRUCTURE.md §4 (Epilogue), shared/models/kepler.js, shared/vsop87.js

- **The smoke test fixes the browser's clock** at 2026-11-20 21:00 UT
  (`FIXED_NOW`): the simulator's calculator and the hub's plate start from
  the date of the visit, and the read-outs must be the same on every run.
  Added with the simulator on 2026-11-20. → tools/check/smoke.js
- **The error ladder is shared** (`shared/ladder.js`): page 4.5's Figure
  6 and the simulator's Figure 2 draw it; a panel whose rows are different
  bodies leaves its dots unjoined. Moved out of page 4.5 on 2026-11-20,
  with no change to that figure. → shared/ladder.js

## Workflow

- **Work on temporary branches, merged by Marco.** Branch names use `_`,
  not `/`, so raw.githack can serve them for checking on a phone. → the
  `preview-link` skill
- **Opus at high effort, plan mode first, one page or one coherent change
  per commit.** Large changes are staged: plan, a sample, approval, then
  the rest.
- **Sources through the `astronomy-sources` skill** (Toomer's *Almagest*,
  Rosen's *De Revolutionibus*, Fitzpatrick's *A Modern Almagest*,
  Neugebauer's *A History of Ancient Mathematical Astronomy*, Part One, and
  Voelkel's *Johannes Kepler and the New Astronomy*, split by chapter). The
  chapter files are not in the repository (`.gitignore`), only on Marco's
  computer and in the `astronomy_reference` repository. Voelkel is a short
  biography, not Kepler's *Astronomia Nova*, whose text is still missing.
- **Two review agents, no tester agent.** `math-reviewer` and
  `writing-reviewer` report before a page is merged; the mechanical tests
  are `npm run check`. → .claude/agents/

---

## Open questions

- **JPL checks of the reference sky in antiquity.** Against JPL Horizons
  our Moon is within 1′ at 200 BC and 137 AD; the large differences in
  `crosscheck.txt` around 500 BC are astronomy-engine's (crosscheck.js
  header). But there are no JPL values for Mercury and Venus, and none
  before 200 BC. Acts III and IV use ancient observations (eclipses back
  to the 8th century BC), so add Horizons values for every body at a few
  dates between 750 BC and 200 BC before Act III. On 2026-10-26 (page 3.1)
  the Horizons API answered every request from a cloud session with a
  server error, so this is still open: page 3.1 fits and tests its
  epicycle on 2025 - 2026 and AD 133 - 136, and keeps the errors at
  Ptolemy's Babylonian eclipses of 721 - 720 BC out of its prose (they are
  only in its numbers script). On 2026-10-30 Horizons answered from a
  cloud session again (page 3.3 did not need it: it uses AD 100–200 and
  2001–2100).
- **Sources in cloud sessions.** The `astronomy-sources` chapter files are
  not in the repository, so cloud sessions cannot read them. Options: a
  private repository for the sources, or attaching the needed chapters to
  the session. On 2026-10-26 a session with the `astronomy_reference`
  repository attached could read every chapter through its copy of the
  skill (`astronomy_reference/.claude/skills/astronomy-sources/`).
- **Whether page 4.5 keeps its section on the Sun** (see Course), now
  that the page is built: the Earth's ellipse is part of Mars' model, so
  only Figure 5 (the Sun's error curve) and the Sun's distances are in
  question. If it goes, the hub's sentence on the Earth's orbit still
  holds, since it states history, not the page's content.
- **The plate stars of page 3.3 and the hub from SIMBAD** (see Code):
  refetch the region right ascension 105° to 195°, declination −20° to
  +20°, and the hub's (right ascension 195° to 15°, declination −47° to
  +20°; below −20° elsewhere, and the figure stars by name), give the
  double stars their SIMBAD names (alf02 Lib, bet01 Sco, mu.01 Sco,
  zet02 Sco, alf02 Cap) in plate.js, and drop the XHIP files.
