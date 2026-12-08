# The Almagest in Motion · Style

The visual style of the whole site: a **star atlas**. Engraved-plate typography
and ink on parchment, used with restraint, around modern, plain wording.

`design/references/index.html` shows every rule below on the top of page 1.1.
Open it next to this file. When the two disagree, this file wins.

---

## 1. Principles

1. **Atlas look, modern words.** The typography and ornament come from old
   star atlases. The words do not: "Act I", "Figure 1", "Play", "latitude",
   decimal degrees. No Latin labels, no "Plate", no archaic phrasing.
2. **Ink on parchment.** Navy ink on warm paper. Colour appears only where it
   carries meaning (a circle in a figure, an origin note).
3. **The blue plate is rare.** The Prussian-blue style (§7) is used only for
   static 2D charts of the sky, at most one per page, and never for
   mathematical constructions.
4. **Restraint.** One ornament (the four-pointed star), one frame (§6), one
   rule style (§4.3). Nothing else decorative. The hub alone adds a small
   drawing beside each page (§4.9).

## 2. Palette

The `:root` variables in `shared/theme.css` and the `COL` palette in
`shared/common.js` hold these values, in sync. Pages never add colours.

### Page

| Variable | Value | Role |
|---|---|---|
| `--bg` | `#f3eee2` | parchment, page background |
| `--card` | `#f7f3ea` | inside figures and frames |
| `--ink` | `#1d2a44` | text, rules, frames, figure outlines |
| `--muted` | `#5b6475` | secondary text |
| `--line` | `#c9bc9c` | light rules and table lines |
| `--accent` | `#7a5718` | gold-brown: section labels, Play button, figure labels, links |

### Figures (mathematical, on parchment)

| Variable | Line | Text (labels) | Role |
|---|---|---|---|
| `--earth` | `#2f5687` | `#2f5687` | celestial equator, Earth |
| `--planet` | `#a23b2e` | `#8d2f24` | object of interest: the chosen star, a planet |
| `--sun` | `#b8862b` | `#7a5718` | Sun, ecliptic |
| `--deferent` | `#4d7a55` | `#3e6346` | horizon, deferent |
| `--epicycle` | `#6e5a9a` | `#5e4a87` | epicycle, Ptolemy's circles |

Line colours are for strokes only. Text in a figure uses the "Text" column
(every text colour is at least 4.5:1 on `--bg`; `#4d7a55` is not, so it is
never used for text).

### Plate (static sky charts only, §7)

| Variable | Value | Role |
|---|---|---|
| `--plate` | `#1f3a6b` | Prussian-blue ground |
| `--plate-ink` | `#eef3fb` | lines, stars, labels |
| `--plate-soft` | `#c9d5ea` | secondary labels |
| `--plate-accent` | `#f2c96b` | the one highlighted element (e.g. a circumpolar limit) |

### Language flags and the Ko-fi cup

Two elements are drawn outside the palette, because in the palette's
colours they would not be recognised:

- The flag that links a page to its translation (top right, §4.2): the
  Italian tricolour and the Union Jack in their own colours, 16 px high,
  with a hairline of `--line` round them (`shared/components.js` §9,
  `.lang-switch` in `shared/theme.css`).
- Ko-fi's cup after the Ko-fi link in the footer (§4.7): Ko-fi's logo,
  a white cup with a dark outline and an orange heart, as high as the
  footer's text (`shared/kofi-cup.png`, `shared/components.js` §8,
  `.kofi-cup` in `shared/theme.css`).

## 3. Type

From Google Fonts, loaded once in `shared/theme.css` (or each page's head):

| Use | Font | Notes |
|---|---|---|
| Body text | **Spectral** 400, italic 400, 500 | 18 px, line height 1.7, measure ≤ 700 px |
| Titles (h1, h2, h3, figure titles) | **Cormorant Garamond** 600, italic 500, italic 600 | h1 64–68 px, h2 34 px, h3 26 px bold italic |
| Labels in small caps | **Cormorant SC** 500, 600 | letter-spacing 0.1–0.3em |
| Mathematics | KaTeX, unchanged | |

Rules:

- **Small caps labels** for: the act line ("Act I · 1.1"), section step
  labels ("1 · Observation"), the table of contents, figure labels
  ("Figure 1."), margin-note headings ("Origin · Greek"). Colour `--accent`,
  or `--ink` for the table of contents.
- The page subtitle is Cormorant Garamond italic, 24 px, `--muted`.
- The first paragraph of a page opens with a **drop cap** (Cormorant Garamond
  600, about 74 px, `--accent`, three lines tall). Its text has the size of
  the rest of the page, not a larger one (Marco, 2026-12-06).
- Numbers in readouts and controls use tabular figures.
- Controls (sliders, buttons, readouts) use Spectral, 15–16 px.

## 4. Page layout

### 4.1 Grid

- Container max-width about 1320 px, 24 px side padding.
- **Contents column** on the left, 220 px, 48 px gap: the table of contents,
  which follows the reader down the page (sticky). Below about 1100 px it
  moves under the header and stays there.
- **Text column** ≤ 700 px. **Margin column** about 200–280 px to its right,
  40 px gap. Below about 800 px the margin note drops under its paragraph.
- Each paragraph that has a note is a flex row: paragraph + margin note,
  aligned to the top of the paragraph.

### 4.2 Header

1. "The Almagest in Motion" link (small caps) after a small four-pointed star
   in `--accent`, the way back to the hub. On hover or keyboard focus the
   star darts west (to the left) with a short trail and comes back, in a
   loop; no motion for reduced motion. The link stays at the top of the
   window while the page scrolls, on a parchment band as wide as the
   window.
2. The act line, h1 title, italic subtitle. In the contents column on the
   left (§4.1): the table of contents, small caps, with a 1 px `--ink` rule
   on its left; the current section in `--accent`. Each entry is the
   section number and the h2 title ("1 Circles about one point"); sections
   without a number ("Exercises", "Sources") show the title alone. The step
   labels ("1 · Observation") stay above each h2 (§4.4), not in the
   contents.
3. Under the header, a **double rule** (§4.3), full width.

### 4.3 Rules

- Double rule: two 1 px `--ink` lines 3 px apart. Used once, under the header.
- Single rule: 1 px `--ink` (structure) or `--line` (light separation).
- The four-pointed star (§5) may sit in the middle of a double rule as the
  page's only ornament, or not at all. Pick one and use it everywhere.
  The articles have none; on the hub, double rules with the star part its
  sections (§4.9).

### 4.4 Sections

h2 with a small-caps step label above it: "1 · Observation", "2 · Model",
"3 · Fit", "4 · Test", "5 · Residual" (the rhythm of STRUCTURE.md §5).
Left-aligned, Cormorant Garamond 600, 34 px.

### 4.5 Margin notes

Everything that comments on a paragraph moves into the margin:

- **Origin badges** become notes: a small-caps heading "Origin · Greek"
  (colour per origin, from the figure "Text" colours), with a 1 px `--ink`
  rule on top. For now the note is the heading only, with no tooltip
  (tooltips do not work on phones); a one-sentence explanation will be
  added later, with the content work. The labels are explained nowhere
  else: "Origin · Ptolemy", "Origin · Debated" say enough on their own.
- **Citations** ("Almagest I 3, transl. Toomer"): plain, 15 px, no rule.
- **Detours**: heading "Detour · outside the course" in `--accent`, a 1 px
  dashed `--accent` rule on top. A topic the epilogue tells as history
  ends with a link to its section there; the heading becomes "Detour" and
  the topic a link only if the topic ever gets a page.
- **Today notes** (STRUCTURE.md §7.5): heading "Today" in `--earth-text`,
  the colour of the Modern origin, with a 1 px `--earth-text` rule on top,
  then one or two sentences. Written `<div class="note today">…</div>`;
  `shared/components.js` adds the heading.

Inline badges in the text are no longer used.

### 4.6 Equations

Display equations centered in the text column. An equation is numbered only
when the text, an exercise or another page refers to it; the number `(1.1)`
then sits at the right, in `--muted`.

No equation scrolls sideways, on a phone either. KaTeX never breaks a
display equation, so `renderMath` (`shared/common.js`) cuts each one at its
top level and lets the pieces wrap: write several equations in one display
separated by `\qquad` (or `, \quad`), and a system as one `aligned`
environment with one `&` per line. On a wide screen they are set as
written; on a phone the equations stack, a long chain `a = b = c` breaks
before a relation, and a long right side continues after a `+` or `−`. A
read-out line is never split (it keeps its fixed lines), so keep it short
enough for a phone. The smoke test reports any equation wider than its
column.

### 4.7 Footer

One line at the foot of every page, the hub and the templates: "© 2026
Marco Barbieri. Text and figures under CC BY-NC-SA 4.0, code under MIT. If
you found the course useful, you can support me on Ko-fi.", linked to
`LICENSE-CONTENT.md`, `LICENSE` and `https://ko-fi.com/marcobarbieri` (in a
new tab). The Ko-fi link is text like the others, followed by Ko-fi's cup
in its own colours (§2), never Ko-fi's button. Spectral 14 px, `--muted`,
under a 1 px `--line` rule, as wide as the text column. `shared/components.js`
adds it to any page that loads it; a page never writes its own.

### 4.8 History blocks

The historical astronomer's fit or test, at the end of the Fit or the Test
(STRUCTURE.md §5): a `<div class="history">` between two 1 px rules in
`--epicycle-text`, the colour of the author origins, with its `h3` under a
small-caps label "History" (`<span class="history-label">`, Cormorant SC
15 px, `--epicycle-text`). Its paragraphs, rows and figures follow the
same grid as the rest of the article. Written in `templates/page.html`;
styled by `shared/theme.css`.

### 4.9 The hub

`index.html`, one column, in this order (`shared/theme.css` §14):

1. The header (act line, h1, italic subtitle) and the double rule.
2. The opening with its drop cap, in the author's voice (WRITING.md §1),
   then a link to the first ready page (the intro, Act 0) filled like the
   Play button (§8), beside it the
   button to the simulator, as tall, outlined in `--accent` (the only way
   to the simulator), and a plain link to the chapters.
3. Sections parted by double rules with the four-pointed star in the
   middle: the blue plate of tonight's sky (§7, `hub.js`); the timeline of
   the astronomers, each with the numbers of his pages as small framed
   links (`Site.renderTimeline`, a list on a phone); the story; the acts
   as chapters (`Site.renderHub`); after the chapters, a small-caps label
   and a sentence on the companion site *Instrumentarium*, with a button
   outlined like the simulator's (`.companion`).
4. A chapter is a small-caps act label and its title over a 1 px `--ink`
   rule, then one row per page: a small drawing of the page's main
   construction (`shared/thumbs.js`, the figure colours of §2, a letter
   or two at most), the number, the title in Cormorant Garamond and the
   question under it in italics, the order of the page's own header. A
   page not yet ready is greyed, marked "in preparation" and not a link.
5. The sources and the footer.

## 5. Stars

Stars are always drawn as **four-pointed stars**, never as dots:

```
M x, y−s  L x+0.28s, y−0.28s  L x+s, y  L x+0.28s, y+0.28s
L x, y+s  L x−0.28s, y+0.28s  L x−s, y  L x−0.28s, y−0.28s  Z
```

- Size `s` grows with brightness, from the star's V magnitude (`mag` in
  `shared/stars.js`, from SIMBAD): from 3 px for the faintest to 8 px for
  the brightest, so the chosen star (9 px) still stands out. The mapping is
  one helper, `starSize(mag)`, next to `drawStar` in `shared/common.js`.
- Background stars: `--ink` at about 55% opacity.
- The chosen star: `--planet`, `s` about 9 px, with its name in Cormorant SC.
  The name keeps its side of the star as the sky turns; it never jumps
  round the star to avoid another label (CLAUDE.md, "Rules for every
  figure").
- On a plate (§7): `--plate-ink`, the highlighted one in `--plate-accent`.

The drawing is one shared helper, `drawStar(ctx, x, y, s)` in
`shared/common.js` (and `starPath(x, y, s)` for SVG), used everywhere:
`Sphere3D.star` and `Plot2D.star` call it.

## 6. The graduated frame

Every **interactive figure** sits in a graduated frame, like the border of an
atlas page.

- Outer 1 px `--ink` border; band thickness 14 px; inside `--card`.
- **The four corners are solid `--ink` squares**, 14 × 14 px.
- Each edge between two corners is split into bands alternating
  **light, dark, light, …, light**: it always starts and ends with a light
  band next to a dark corner.
- The number of bands on an edge of length `L` is the **odd number closest to
  `L / 28`**, at least 3:

  ```
  k = round((L / 28 − 1) / 2)
  n = max(3, 2k + 1)
  band length = L / n
  ```

  So the bands stretch or squish to fit exactly. Horizontal and vertical
  edges are computed separately.
- The frame recomputes when the figure resizes (`ResizeObserver`), so it stays
  aligned at phone width.
- Build it once in `shared/components.js` (for example
  `GraduatedFrame.attach(figureElement)`), and use it for every interactive
  figure. The reference page has a working implementation.

Inside the frame: the canvas on the left, controls on the right; they stack
on a phone. The caption goes **under** the frame: "Figure 1." in small caps
`--accent`, then the caption text; the colour key in the margin column.

## 7. The blue plate

The style of an old cyanotype star atlas: white lines and stars on Prussian
blue.

**Use it only for static 2D charts of the sky**: a map of the sky around the
pole, a planisphere, the zodiac band, the path of an eclipse. **At most one
per page**, and only where the page is about the sky itself. The hub has
one: the twelve hours of the zodiac opposite the Sun (it may cross 0h),
with the twelve zodiac figures and Orion, and the Moon and the planets
highlighted where they are when the page opens (§4.9). Its stars
twinkle, more towards the bottom of the chart (lower in the sky seen from
mid-northern latitudes), and the planets do not; no motion for reduced
motion. It is the only plate that moves.

**Never** for mathematical constructions (spheres with axes, eccentrics,
epicycles, equants, error curves). Those are always ink on parchment, in a
graduated frame.

Anatomy (see the reference page and `design/references/polar-sky.svg`;
pages 1.1 and 1.2 have one each):

- `--plate` ground, with a thin inner line in the parchment colour 6 px in
  from the edge.
- Graduated **hour ring** around a polar chart (or a graduated border around a
  rectangular chart), alternating light and dark segments, labelled in hours
  or degrees.
- Thin graticule (declination circles, hour lines) at low opacity.
- Constellation lines thin; constellation names in spaced capitals.
- The Milky Way as fine stipple.
- **One** element highlighted in `--plate-accent` (e.g. the circumpolar
  limit for the observer's latitude).
- Star positions from `shared/stars.js` or a catalogue, never invented
  (`shared/plate-stars.js`, from SIMBAD).
- The title and caption may sit on the plate, beside the chart:
  "Figure 1" in small caps `--plate-accent`, title in Cormorant Garamond.
  A plate is a figure: it is numbered with the other figures and has its
  keys under it.
- A polar chart shows the sky as seen from the ground: around the north
  pole, right ascension increases clockwise (the reference SVG is drawn the
  other way, as seen from outside the sphere). A rectangular chart is seen
  looking south: north up, east to the left.
- Text on a chart keeps its size on the screen, at least 13 px, whatever
  the width of the chart. On a chart drawn narrower than 480 px (a phone)
  the names are left out (stars, constellations, circles), except the
  star the caption speaks of (`keep` in `Plate.polar` / `Plate.rectangular`:
  Capella on page 1.1, Aldebaran on page 1.2); the numbers of the ring or
  border and the pole's P remain.
- Built by `shared/plate.js` (`Plate.polar`, `Plate.rectangular`, the
  highlights) and styled by `shared/theme.css` §13: a page never draws its
  own.

## 8. Controls

- Sliders: native range inputs, `accent-color: var(--ink)`; label left, value
  right with tabular figures.
- Presets: rectangular buttons, 1 px `--ink` border, no radius; the active one
  filled `--ink` with `--bg` text. Minimum 40 px tall.
- Play: filled `--accent`, light text, a small triangle icon (inline SVG, not
  an emoji character), 44 px tall.
- Readouts: a small table, 1 px `--ink` rules top and bottom, `--line`
  between rows, symbols in italics.

## 9. What stays the same

- The content, mathematics, numbers and behaviour of every figure.
- KaTeX for equations.
- Page structure (STRUCTURE.md §5) and the site map.
- Code style (CLAUDE.md).
