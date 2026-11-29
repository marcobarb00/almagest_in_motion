# Review of the exercises (29 November 2026)

The 42 exercises of pages 1.1 to 4.5, read as a reader with university
mathematics who knows only what the earlier pages teach. Three reviews:
writing, mathematics, difficulty. Changes are on the branch
`exercises_review`, in English and Italian; this file lists what was
changed and what was left as it is.

## 1. Difficulty

The derivations suit the audience. Exercises got too hard in four ways:

1. **Several exercises in one.** Some were five or six questions in a single
   paragraph (3.3 Ex 2 had six). The reader lost track of what was being
   asked, and the answer was hard to match to the questions.
2. **Information the reader does not have yet.** The question relied on
   something the site had not taught: the young Moon's place in 1.2; the
   parallax and the zenith distance in 3.2, which are only defined on page
   3.3; distances from the Sun that the 2025 elongations of 4.3 needed but
   the question did not give.
3. **Steps that need a computer.** Newton's method on three nonlinear
   equations (4.2 Ex 2), a numerical maximization (4.4 Ex 2), 312
   fixed-point steps for Halley's comet (4.5 Ex 1).
4. **Arithmetic that adds nothing.** Page 3.1 Ex 3 started by recomputing
   Ptolemy's arcs from the recorded intervals. The results differed from his
   by up to 11′, and the reason (equation-of-time corrections in mean solar
   days) was a detour away from the method.

| Page | Exercise | Change |
|---|---|---|
| 1.2 | 3 (predict) | The question now says where the young crescent is (a few tens of degrees east of the Sun, near the ecliptic): the Moon only comes in Act III. The hint adds that when K is on the meridian the ecliptic rises at the east point, at $\alpha = \theta + 90^\circ$. |
| 1.3 | 2 (compute) | The hint gives the JD of 31 December 2026, 0 h UT, so the exercise is about the transit, not the calendar. |
| 2.1 | 3 (break) | The three observations, and the moments the reference sky gives, are a list instead of one sentence of six dates. The questions are stated plainly (how late; read the "AD 140" preset; why no motion showed). The hint gives a time for sunrise. |
| 2.3 | 2, 3 | Clearer hints: how an error in Ptolemy's Sun enters his precession, and which way a wrong record at each end of an interval moves the rate. |
| 3.1 | 3 (compute) | Rewritten in three steps (a) $d_{12}, d_{23}$; (b) first-order solution and comparison; (c) the mean Moon. Ptolemy's arcs are given, and the recomputation from the recorded intervals is gone. "Virgo 13°45′" is replaced by 163.75°. |
| 3.2 | 1 (compute) | Split into (a) to (c); the hint says how to find OG. |
| 3.2 | 3 (break) | The question defines the parallax and the zenith distance, and explains where $\sin p = \sin z'/d$ comes from. The last question, "what does his measurement say about his model?", became a direct one: how does the distance he found compare with the real one? |
| 3.3 | 1 (compute) | Split into (a) to (c). The hint says where the shadow's axis meets the Earth (needed for "total or annular"). The instructions for the figure were rewritten: put the Sun at +10.3° from ☊ and the Moon at 367·200 km. |
| 3.3 | 2 (derive) | Six questions are now four labelled parts, each with its own hint, including one for Hipparchus' 5458 months: try sums of small multiples of the last two convergents. |
| 4.1 | 1 (derive) | Split into (a) the derivation and (b) the numbers, each with a hint. The question on the threshold epicycle was dropped, since section 2 already gives it, and with it the extra paragraph on Jupiter and Saturn. |
| 4.1 | 2 (compute) | Split into (a) the synodic periods and (b) Ptolemy's relation; the hint for (a) says how the anomaly turns for outer and inner planets. |
| 4.1 | 3 (break) | The mean Sun is given in the question ($280.4614^\circ + 0.98564735^\circ\,d$) instead of "page 1.3's mean Sun". The hint explains how to solve for the opposition and why the planet is then seen at K. |
| 4.2 | 1 (derive) | Now framed as deriving the rows of the section 2 table, so the reader knows the target. Split into (a) the equant, (b) the ellipse and (c) the numbers, with the hint split the same way. |
| 4.2 | 2 (compute) | Asks only for the first-order step, compared with Ptolemy's final values. The exact solution by Newton's method is optional, "with a computer at hand". The answer says that Ptolemy corrected the longitudes and repeated the step. |
| 4.3 | 1 (compute) | Split into (a) the 2025 elongations and (b) Copernicus' V 21. "Why do the two elongations of 2025 differ?" was dropped: it needed distances the question did not give, and Exercise 3 makes the same point for Mercury with the data. New hint for (a). |
| 4.4 | 2 (compute) | The middle part, the fullest phase with the Sun at 1.797 OK, needed a numerical maximization. It is now read from Figure 3: watch the disk, and see whether it ever reaches half lit. The answer still gives 0.412 at 23.8°. |
| 4.5 | 1 (compute) | Split into (a) Mars, by hand, and (b) Halley's comet, "with a few lines of code or a spreadsheet". The hint gives Newton's step. |

**The same computation repeated for many bodies** (Marco, 29 November
2026): one example is enough, two at most. Cut to:

| Page | Exercise | Before | After |
|---|---|---|---|
| 1.1 | 1 | five stars at three cities (15 cases) | Capella and Canopus at Rome, and the geographic latitudes where each changes class |
| 1.1 | 2 (a) | Sirius at three cities | Alexandria and London |
| 4.1 | 2 (a) | the synodic periods of five planets | Mars and Venus, one of each kind; the text before it now says "the synodic period of Venus too" |
| 4.5 | 1 (b) | $e$ = 0.6 and Halley's comet | Halley's comet only |
| 4.5 | 2 | $P/a$ and $P^2/a^3$ for six planets | Mercury and Saturn, the nearest and the farthest; the answer gives the other four in one clause |

Kept on purpose: 2.3 Ex 3 divides three intervals, because the exercise is
about Copernicus' three rates; 4.1 Ex 3 (1999 and 2003), 4.3 Ex 3 and 3.3
Ex 1 compare two cases that go wrong differently, which is the point.

Left as they are, though on the heavy side:

- **2.1 Ex 1.** It applies the boxed formulas, with many outputs (e,
  $\lambda_A$, two seasons, the greatest equation, two presets). Each step is
  a single formula.
- **4.2 Ex 1, 4.3 Ex 2, 4.5 Ex 3.** Second-order expansions. They are the
  hardest derivations on the site, but they are what the pages' tables rest
  on, and a reader with university mathematics can do them with the hints.

## 2. Mathematics

Every numerical answer was recomputed independently (by hand or in a short
script): the star classes and day fractions of 1.1, the Aldebaran
transformation and the Sun's coordinates of 1.2, the sidereal day, the
Sirius transit and the Moon's day of 1.3, Hipparchus' eccentric and the
second-order equation of center of 2.1, the equation of time and the
greatest reduction to the equator of 2.2, the rates and years of 2.3, the
anomalistic month and the linear system of 3.1, Ptolemy's eccentric and the
parallax of 3.2, the eclipse limits, the convergents and $\Delta T$ of 3.3,
the stations and the oppositions of 4.1, the expansions of 4.2 and 4.3, the
phases and 61 Cygni of 4.4, and Kepler's equation (step counts included),
the third law and the circle with the area law of 4.5. All the derivations
were checked step by step. Everything agrees, apart from the three points
below, all fixed:

- **3.1 Ex 1.** "4.77 in 60 is arcsin 0.07944": 4.77/60 is 0.0795.
  Hipparchus' value is 4;46, that is 4.767, which does give 0.07944. The
  answer now says "4.77 in 60, more exactly $4\tfrac{46}{60}$".
- **4.4 Ex 3.** With the parallax given to five decimals (0.28599″),
  $1/\varpi$ is 721·231 au, not the 721·218 of the answer, which uses the
  catalogue's 0.2859949″. The script now prints the parallax to six decimals
  and the question gives 0.285995″ (`tools/numbers/4.4-phases-parallax.js`,
  with `golden.txt` updated).
- **4.1 Ex 2.** "Measured against the stars rather than from γ, the
  relation $n + n_\mu = n_\odot$ holds with the periods of return to the same
  star" read as if the relation held only against the stars. It holds in
  both, since precession adds the same amount to $n$ and $n_\odot$. Reworded.

Not changed, for information:

- **2.2.** Exercise 1 uses $\varepsilon = 23.4359^\circ$ and Exercise 3
  $23.4358^\circ$ (the mean obliquity in November 2025 and at the figure's
  preset). Both come from the script, but a reader may wonder why they
  differ.

## 3. Writing

What was fixed, besides the restructuring above:

- **Long run-on questions.** Questions are now split into labelled parts
  (a), (b), … in separate paragraphs, and the hints and the answers carry
  the same labels, so that each answer is easy to find.
- **"Check the first in Figure 5, with the Sun at +10.3°: the same angular
  distance from a node, with the Moon north of the ecliptic as on 12
  August."** (3.3) This read as a fragment. It is now an instruction
  followed by its reason.
- **"two and a half hours later than Ptolemy saw it"** (3.3 Ex 3). The
  question speaks of the time he computed. It now reads "later than
  Ptolemy's time".
- **"the mean longitude advanced"** (4.2 Ex 2) now reads "the mean ecliptic
  longitude", as CLAUDE.md requires.
- **"Find the distance of Venus from each"** (4.3 Ex 1) was ambiguous. It
  now reads "the distance of Venus from the Sun that each implies".

The rest of the prose follows WRITING.md: complete sentences, no slogans,
no rhetorical questions, terms as the sources use them. The answers are
long in places (3.3 Ex 2, 4.1 Ex 1), but each paragraph now answers one
labelled part.
