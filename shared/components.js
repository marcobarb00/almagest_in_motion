// @ts-check
/* ==========================================================================
   THE ALMAGEST IN MOTION - PAGE COMPONENTS (components.js)
   The site map and the parts every article shares, in the star-atlas
   style of STYLE.md: the link to the hub, the sticky table of contents on
   the left, the page header, margin notes (origins, detours), exercises,
   figure numbers, the graduated frame of figures, previous / next
   navigation, and the hub's chapters and timeline.
   Needs common.js and site-map.js (and KaTeX with its auto-render
   extension). The hub passes the drawings of its pages (thumbs.js).

   Authoring (see templates/page.html)
	 <body data-page="2.1">                      the page's number in SITE.pages
	 <header class="page-head"></header>          title and subtitle, filled
												  from the site map; the
												  contents go before it
	 <p class="lead">                             the first paragraph (drop cap)
	 <div class="row">                            a paragraph with margin notes
		 <p> ... </p>
		 <aside>
			 <div class="note" data-origin="ptolemy"></div>
			 <div class="note detour" data-topic="nutation"></div>
			 <div class="note today"> ... </div>     the model used today
		 </aside>
	 </div>
	 <div class="exercise" data-kind="derive"> ... <details class="hint">
		 ... <details class="answer"> ... </div>
	 <figure class="fig">                         numbered "Figure n."
		 <div class="frame"> canvas and controls </div>
		 <figcaption> ... </figcaption>
		 <div class="keys"> ... </div>
	 </figure>
	 <figure class="plate-figure">                a blue plate, numbered with
		 ... <div class="plate-label"></div> ...  the figures (theme.css §13)
	 </figure>
	 <nav class="pager"></nav>
	 Site.initPage() then builds everything and typesets the $...$ math.

   Publishing a page = setting ready: true on its entry in site-map.js.
   The hub, the previous / next links and the detour cards all follow.

   TABLE OF CONTENTS
	 1. Site map (the data is in site-map.js)
	 2. Paths
	 3. Page header and link to the hub
	 4. Table of contents with scroll-spy
	 5. Margin notes (origins, detours), exercises, figure numbers
	 6. Previous / next navigation
	 7. Hub
	 8. Footer: copyright, licences and support
	 9. Language switch: the flag of the other language
	10. Analytics: GoatCounter on the published site
	11. Entry point
	 GraduatedFrame (after Site): the border of every figure
   ========================================================================== */

const Site = (function () {
	/* ======================================================================
	   1. SITE MAP (site-map.js)
	   ====================================================================== */

	const { ACTS, PAGES, ASTRONOMERS, SIMULATOR, TOPICS, TOPIC_GROUPS, ORIGINS, EXERCISE_KINDS } = SITE_MAP;

	/* ======================================================================
	   2. PATHS
	   The site root is the folder above shared/, found from this script's
	   own URL, so links work from any depth and under a GitHub Pages
	   project path.
	   ====================================================================== */

	const script = /** @type {HTMLScriptElement | null} */ (document.currentScript);
	const ROOT = script ? new URL('../', script.src).href : '../';

	const href = path => ROOT + path;

	/* A page by its number ('2.1', 'intro', 'beyond'), or the simulator. */
	function findPage(number) {
		if (String(number) === SIMULATOR.number) {
			return SIMULATOR;
		}

		return PAGES.find(page => page.number === String(number));
	}

	/* "2.1 · " before a numbered page's title; nothing before the
	   intro's, the epilogue's or the simulator's. */
	function numberPrefix(page) {
		return /^\d/.test(page.number) ? `${page.number} · ` : '';
	}

	function actOf(page) {
		return ACTS.find(act => act.id === page.act);
	}

	/* "Act II · 2.1", "Act 0" (the intro), "Epilogue", or the simulator's
	   own kicker. */
	function pageKicker(page) {
		if (page.kicker) {
			return page.kicker;
		}

		const act = actOf(page);

		return /^\d/.test(page.number) ? `${act.name} · ${page.number}` : act.name;
	}

	/* ======================================================================
	   3. PAGE HEADER AND LINK TO THE HUB
	   STYLE.md §4.2: "The Almagest in Motion" in small caps, then the header:
	   act line, title and subtitle on the left, the table of contents in
	   the margin on the right, and a double rule under it (theme.css).
	   ====================================================================== */

	/* The way back to the hub, above the header. */
	/* The mark before the link's words: a four-pointed star that darts
	   west (to the left, the way back) with a short trail while the
	   pointer is on the link (theme.css §3). Hidden from screen readers,
	   which announce the link by its words. */
	const SITE_TITLE = tr('The Almagest in Motion', "L'Almagesto in movimento");

	const BACK_MARK =
		'<span class="back-mark" aria-hidden="true"><span class="back-trail"></span>' +
		`<svg class="back-star" viewBox="-9 -9 18 18"><path d="${starPath(0, 0, 9)}"/></svg></span>`;

	function buildSiteLink() {
		if (document.querySelector('.site-link')) {
			return;
		}

		const link = makeEl('a', 'site-link', `${BACK_MARK}${SITE_TITLE}`);
		const container = document.querySelector('.page') ?? document.body;

		link.href = href(tr('index.html', 'index.it.html'));
		container.prepend(link);
	}

	/* The left block of the header (.titles): filled from the site map when
	   the header is empty. A header written by hand (the template, the test
	   page) is gathered into the same block. Returns the header, or null. */
	function buildPageHeader(page) {
		const head = document.querySelector('.page-head');

		if (!head) {
			return null;
		}

		let titles = head.querySelector(':scope > .titles');

		if (!titles) {
			titles = makeEl('div', 'titles');
			titles.append(...head.childNodes);
			head.appendChild(titles);
		}

		if (page && titles.children.length === 0) {
			titles.append(
				makeEl('p', 'act-line', pageKicker(page)),
				makeEl('h1', '', page.title),
				makeEl('p', 'subtitle', page.question)
			);

			document.title = `${numberPrefix(page)}${page.title} · ${SITE_TITLE}`;
		}

		return head;
	}

	/* ======================================================================
	   4. TABLE OF CONTENTS WITH SCROLL-SPY
	   In the left column, following the reader (STYLE.md §4.2): one entry per <h2>,
	   "1 Circles about one point", the section number taken from the step
	   label above the heading; the section in view in the accent colour.
	   ====================================================================== */

	/* Text of a heading without its "1 · Observation" step label. */
	function headingText(heading) {
		if (heading.dataset.toc) {
			return heading.dataset.toc;
		}

		const copy = heading.cloneNode(true);

		copy.querySelectorAll('.step').forEach(step => step.remove());

		return copy.textContent.trim();
	}

	/* Section number of a heading, from its step label "1 · Observation";
	   '' for a heading without one (Exercises, Sources). */
	function sectionNumber(heading) {
		const step = heading.querySelector('.step');
		const match = step ? step.textContent.match(/^\s*(\d+)/) : null;

		return match ? match[1] : '';
	}

	/* "The uneven year" -> "the-uneven-year". */
	function slugify(text) {
		return text
			.toLowerCase()
			.normalize('NFD')
			.replace(/[̀-ͯ]/g, '')
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '');
	}

	/* Build the contents in the page's left column, just before the header
	   (an existing <nav class="toc"> anywhere on the page is moved there);
	   theme.css makes them sticky. */
	function buildToc(head) {
		const headings = [...document.querySelectorAll('article h2')];

		if (!head || headings.length === 0) {
			return;
		}

		let toc = document.querySelector('nav.toc');

		if (!toc) {
			toc = makeEl('nav', 'toc');
			toc.setAttribute('aria-label', tr('Contents', 'Indice'));
		}

		head.before(toc);

		const list = makeEl('ol');

		headings.forEach(heading => {
			const item = makeEl('li');
			const link = makeEl('a');
			const number = sectionNumber(heading);

			if (!heading.id) {
				heading.id = slugify(headingText(heading));
			}

			// the number in its own column (empty for Exercises, Sources),
			// so every title starts at the same place
			link.href = `#${heading.id}`;
			link.append(makeEl('span', 'toc-number', number), makeEl('span', '', ''));
			link.lastChild.textContent = headingText(heading);

			item.appendChild(link);
			list.appendChild(item);
		});

		toc.replaceChildren(list);
		wireScrollSpy(headings, [...list.querySelectorAll('a')]);
	}

	/* The contents mark the last heading above this fraction of the window. */
	const SCROLL_SPY_LINE = 0.33;

	/* Mark the last heading that has scrolled past the top third. */
	function wireScrollSpy(headings, links) {
		let pending = false;

		const update = () => {
			const limit = window.innerHeight * SCROLL_SPY_LINE;
			let current = 0;

			headings.forEach((heading, i) => {
				if (heading.getBoundingClientRect().top < limit) {
					current = i;
				}
			});

			links.forEach((link, i) => {
				link.classList.toggle('current', i === current);
			});

			pending = false;
		};

		window.addEventListener(
			'scroll',
			() => {
				if (!pending) {
					pending = true;
					requestAnimationFrame(update);
				}
			},
			{ passive: true }
		);

		update();
	}

	/* ======================================================================
	   5. MARGIN NOTES (ORIGINS, DETOURS), EXERCISES, FIGURE NUMBERS
	   ====================================================================== */

	/* Origin notes: the small-caps heading "Origin · Greek", coloured by
	   origin in theme.css. Any text the author wrote stays under it. */
	function buildOriginNotes(root) {
		root.querySelectorAll('.note[data-origin]').forEach(note => {
			const label = ORIGINS[note.dataset.origin];

			if (!label) {
				console.warn(`Unknown origin "${note.dataset.origin}"`);
				return;
			}

			note.classList.add('origin');
			note.prepend(makeEl('div', 'note-head', `${tr('Origin', 'Origine')} · ${label}`));
		});
	}

	/* "nutation" -> "Nutation". */
	const capitalise = text => text.charAt(0).toUpperCase() + text.slice(1);

	/* The sentence after a detour whose topic the epilogue tells as
	   history: a link to that section of Beyond Kepler, and a plain
	   statement that the mathematics does not follow. */
	function epilogueSentence(topic) {
		const link = `${href(findPage('beyond').path)}#${topic.epilogue}`;

		return tr(
			` The <a href="${link}">epilogue</a> tells its history, without the mathematics.`,
			` L'<a href="${link}">epilogo</a> ne racconta la storia, senza la matematica.`
		);
	}

	/* Detour notes: "Detour · outside the course", then the topic and why
	   it matters, and, when the epilogue tells the topic's history, a link
	   to it. When the topic has a ready page of its own, the heading is
	   "Detour" and the topic is a link to that page. */
	function buildDetours(root) {
		root.querySelectorAll('.note.detour[data-topic]').forEach(note => {
			const topic = TOPICS[note.dataset.topic];

			if (!topic) {
				console.warn(`Unknown detour topic "${note.dataset.topic}"`);
				return;
			}

			const text = note.innerHTML.trim() || topic.sentence;
			const title = capitalise(topic.title);

			if (topic.ready && topic.path) {
				note.innerHTML =
					`<div class="note-head">${tr('Detour', 'Digressione')}</div>` +
					`<a href="${href(topic.path)}">${title}</a>: ${text}.`;
			} else {
				const more = topic.epilogue ? epilogueSentence(topic) : '';

				note.innerHTML =
					`<div class="note-head">${tr('Detour · outside the course', 'Digressione · fuori dal corso')}</div>` +
					`${title}: ${text}.${more}`;
			}
		});
	}

	/* Today notes (STRUCTURE.md §7.5): the heading "Today" above the text
	   the author wrote, which says what replaces the page's model as the
	   modern first approximation. */
	function buildTodayNotes(root) {
		root.querySelectorAll('.note.today').forEach(note => {
			note.prepend(makeEl('div', 'note-head', tr('Today', 'Oggi')));
		});
	}

	/* Exercises: "Exercise n · kind" header and labelled hint / answer. */
	function buildExercises(root) {
		root.querySelectorAll('.exercise').forEach((exercise, i) => {
			const kind = EXERCISE_KINDS[exercise.dataset.kind] ?? '';
			const head = makeEl('div', 'exercise-head');

			head.append(
				makeEl('span', 'exercise-number', `${tr('Exercise', 'Esercizio')} ${i + 1}`),
				makeEl('span', 'exercise-kind', kind)
			);
			exercise.prepend(head);

			if (!exercise.id) {
				exercise.id = `exercise-${i + 1}`;
			}

			labelDetails(exercise, 'details.hint', tr('Hint', 'Suggerimento'));
			labelDetails(exercise, 'details.answer', tr('Answer', 'Soluzione'));
		});
	}

	/* Give a <details> its <summary> if the author left it out. */
	function labelDetails(root, selector, text) {
		root.querySelectorAll(selector).forEach(details => {
			if (!details.querySelector(':scope > summary')) {
				details.prepend(makeEl('summary', '', text));
			}
		});
	}

	const FIGURE_WORD = tr('Figure', 'Figura');

	/* Figures and blue plates, numbered together in page order: "Figure n."
	   in front of a figure's caption, "Figure n" in a plate's label. */
	function numberFigures(root) {
		root.querySelectorAll('figure.fig, figure.plate-figure').forEach((figure, i) => {
			const caption = figure.querySelector('figcaption');
			const plateLabel = figure.querySelector('.plate-label');

			if (!figure.id) {
				figure.id = `figure-${i + 1}`;
			}

			if (plateLabel) {
				plateLabel.textContent = `${FIGURE_WORD} ${i + 1}`;
			} else if (caption) {
				caption.prepend(makeEl('span', 'fig-label', `${FIGURE_WORD} ${i + 1}.`));
			}
		});
	}

	/* ======================================================================
	   6. PREVIOUS / NEXT NAVIGATION
	   ====================================================================== */

	const IN_PREPARATION = tr('in preparation', 'in preparazione');

	/* One side of the pager: a link if the page is ready, a grey label if not. */
	function pagerLink(page, direction) {
		const word = direction === 'prev' ? tr('← Previous', '← Precedente') : tr('Next →', 'Successiva →');
		const label = `${numberPrefix(page)}${page.title}`;

		if (page.ready) {
			const link = makeEl('a', direction, `<small>${word}</small>${label}`);

			link.href = href(page.path);

			return link;
		}

		return makeEl('span', direction, `<small>${word} · ${IN_PREPARATION}</small>${label}`);
	}

	function buildPager(page) {
		const pager = document.querySelector('nav.pager');

		if (!pager || !page) {
			return;
		}

		const index = PAGES.indexOf(page);

		pager.innerHTML = '';

		if (index > 0) {
			pager.appendChild(pagerLink(PAGES[index - 1], 'prev'));
		}

		if (index < PAGES.length - 1) {
			pager.appendChild(pagerLink(PAGES[index + 1], 'next'));
		}
	}

	/* ======================================================================
	   7. HUB
	   The acts in order as chapters: a small-caps label and a title, then
	   one row per page, with the drawing of the page (thumbs.js), its
	   number, its title and its question under it (as in the page's own
	   header), greyed until ready. The
	   timeline of the astronomers, with the pages under each. The hub's plate of tonight's sky is its own (hub.js).
	   ====================================================================== */

	/* One page of a chapter: a link when the page is ready. drawPage
	   (number -> svg) gives its drawing: Thumbs.svg, passed by the hub, so
	   that the pages need not load thumbs.js. */
	function pageRow(page, drawPage) {
		const row = makeEl(page.ready ? 'a' : 'div', page.ready ? 'page-row' : 'page-row unready');
		const number = /^\d/.test(page.number) ? page.number : '';
		const soon = page.ready ? '' : `<span class="soon">${IN_PREPARATION}</span>`;

		if (page.ready) {
			row.href = href(page.path);
		} else {
			row.setAttribute('aria-disabled', 'true');
		}

		row.append(
			drawPage(page.number),
			makeEl('span', 'page-number', number),
			makeEl(
				'span',
				'page-words',
				`<span class="page-title">${page.title}${soon}</span>` +
					`<span class="page-question">${page.question}</span>`
			)
		);

		return row;
	}

	function renderHub(container, drawPage) {
		container.classList.add('chapters');

		ACTS.forEach(act => {
			const chapter = makeEl('section', 'chapter');
			const head = makeEl('div', 'chapter-head');
			const rows = makeEl('div', 'page-rows');

			head.append(makeEl('p', 'act-label', act.name), makeEl('h2', 'act-title', act.title));
			chapter.append(head, rows);

			PAGES.filter(page => page.act === act.id).forEach(page => {
				rows.appendChild(pageRow(page, drawPage));
			});

			container.appendChild(chapter);
		});
	}

	/* The timeline: a broken axis, 800 BC to AD 250 and 1500 to 1650 (the
	   two eras share the width by what they hold, not in proportion to
	   their years). Each astronomer has a tick, a date, a
	   name and a work, alternately above and below the axis, and his pages
	   as small links beyond them. Drawn in a fixed viewBox: the svg scales
	   with the column. */
	const TIMELINE = {
		width: 960,
		height: 300,
		axisY: 150,
		eras: [
			{ from: -800, to: 250, x0: 20, x1: 560 },
			{ from: 1500, to: 1650, x0: 600, x1: 940 }
		],
		chip: { w: 38, h: 26, gap: 6 }
	};

	const SVG_NS = 'http://www.w3.org/2000/svg';

	/* An SVG element with attributes (and text), appended to parent. */
	function svgChild(parent, tag, attrs = {}, text = '') {
		const node = document.createElementNS(SVG_NS, tag);

		Object.entries(attrs).forEach(([name, value]) => {
			node.setAttribute(name, String(value));
		});

		if (text) {
			node.textContent = text;
		}

		parent.appendChild(node);

		return node;
	}

	/* The x of a year on the broken axis. */
	function timelineX(year) {
		const era = TIMELINE.eras.find(e => year >= e.from && year <= e.to);

		return era.x0 + ((year - era.from) * (era.x1 - era.x0)) / (era.to - era.from);
	}

	/* The epilogue's topic cards (STRUCTURE.md §4, Epilogue): one list per
	   group of TOPIC_GROUPS, each topic with its sentence. The list promises
	   no pages: a topic is plain text, and a link only if a page for it
	   exists one day. */
	function renderTopics(container) {
		container.classList.add('topics');

		TOPIC_GROUPS.forEach(group => {
			const section = makeEl('section', 'topic-group');
			const list = makeEl('ul', 'topic-list');

			section.append(makeEl('p', 'act-label', group.title), list);

			group.topics.forEach(id => {
				const topic = TOPICS[id];
				const ready = topic.ready && topic.path;
				const title = capitalise(topic.title);
				const item = makeEl('li', 'topic');
				const head = ready
					? `<a class="topic-title" href="${href(topic.path)}">${title}</a>`
					: `<span class="topic-title">${title}</span>`;

				item.innerHTML = `${head}<span class="topic-sentence">${capitalise(topic.sentence)}.</span>`;
				list.appendChild(item);
			});

			container.appendChild(section);
		});
	}

	/* The links to an astronomer's pages, in a row centered on x. */
	function drawPageChips(svg, numbers, x, y) {
		const { w, h, gap } = TIMELINE.chip;
		const rowWidth = numbers.length * (w + gap) - gap;

		numbers.forEach((number, i) => {
			const page = findPage(number);
			const left = x - rowWidth / 2 + i * (w + gap);
			const link = svgChild(svg, 'a', { href: href(page.path), class: 'chip' });

			svgChild(link, 'title', {}, `${page.number} ${page.title}`);
			svgChild(link, 'rect', { x: left, y: y, width: w, height: h });
			svgChild(link, 'text', { x: left + w / 2, y: y + 18, 'text-anchor': 'middle' }, number);
		});
	}

	function renderTimeline(container) {
		const { width, height, axisY, eras } = TIMELINE;
		const svg = svgChild(container, 'svg', {
			viewBox: `0 0 ${width} ${height}`,
			class: 'timeline-chart',
			role: 'img',
			'aria-label': tr(
				'The astronomers of the course on a timeline, with the pages that rebuild their models',
				'Gli astronomi del corso su una linea del tempo, con le pagine che ricostruiscono i loro modelli'
			)
		});

		eras.forEach(era => {
			svgChild(svg, 'line', { x1: era.x0, y1: axisY, x2: era.x1, y2: axisY, class: 'axis' });
		});

		// the break between the eras: two slanted strokes
		[eras[0].x1 + 12, eras[0].x1 + 24].forEach(x => {
			svgChild(svg, 'line', { x1: x - 5, y1: axisY + 8, x2: x + 5, y2: axisY - 8, class: 'axis' });
		});

		ASTRONOMERS.forEach(person => {
			const x = timelineX(person.year);
			const dir = person.above ? -1 : 1;
			const shift = person.above ? 0 : 10; // a text's baseline below the axis
			const nameY = axisY + dir * 34 + shift;

			svgChild(svg, 'line', { x1: x, y1: axisY - 5, x2: x, y2: axisY + 5, class: 'tick' });
			svgChild(
				svg,
				'text',
				{ x: x, y: axisY + dir * 16 + 5, 'text-anchor': 'middle', class: 'date' },
				person.date
			);
			svgChild(svg, 'text', { x: x, y: nameY, 'text-anchor': 'middle', class: 'name' }, person.name);
			svgChild(svg, 'text', { x: x, y: nameY + dir * 20, 'text-anchor': 'middle', class: 'work' }, person.work);
			drawPageChips(svg, person.pages, x, person.above ? axisY - 118 : axisY + 92);
		});

		container.appendChild(timelineList());
	}

	/* The same astronomers as a list, shown instead of the chart on a
	   phone (theme.css §16): date, name, work and the links to the pages. */
	function timelineList() {
		const list = makeEl('ol', 'timeline-list');

		ASTRONOMERS.forEach(person => {
			const chips = person.pages.map(number => `<a href="${href(findPage(number).path)}">${number}</a>`).join('');

			list.appendChild(
				makeEl(
					'li',
					'',
					`<span class="date">${person.date}</span>` +
						`<span class="name">${person.name}</span>` +
						`<span class="work">${person.work}</span>` +
						`<span class="chips">${chips}</span>`
				)
			);
		});

		return list;
	}

	/* ======================================================================
	   8. FOOTER: COPYRIGHT, LICENCES AND SUPPORT
	   One line at the foot of every page that loads this file (the
	   articles, the hub and the templates): the copyright and the two
	   licences, linked to their files, then the Ko-fi page where readers
	   can support the course. GitHub Pages serves .md files and LICENSE
	   as raw text, so the links open them on GitHub, rendered. The Ko-fi
	   link is plain text in the footer's style, not Ko-fi's button or
	   widget (DECISIONS.md, "Look"), and opens in a new tab so the reader
	   keeps the course open. Ko-fi's cup follows the link, in its own
	   colours like the flags (STYLE.md §2).
	   ====================================================================== */

	const REPOSITORY = 'https://github.com/marcobarb00/almagest_in_motion/blob/main/';

	const KOFI = 'https://ko-fi.com/marcobarbieri';

	/* The attributes of a link that leaves the site for another one. */
	const EXTERNAL = 'target="_blank" rel="noopener"';

	/* Ko-fi's cup, the logo in its current, rounded form, copied from
	   storage.ko-fi.com/cdn/logomarkLogo.png (Ko-fi publishes it as an
	   image only). Drawn at the height of the footer's text (theme.css
	   §11), so the 161 x 130 px image stays sharp on any screen; the link
	   already says "Ko-fi", so the image has an empty alt. */
	const KOFI_CUP = `<img class="kofi-cup" src="${href('shared/kofi-cup.png')}" alt="" width="161" height="130">`;

	const FOOTER_TEXT =
		'© 2026 Marco Barbieri. ' +
		tr(
			`Text and figures under <a href="${REPOSITORY}LICENSE-CONTENT.md">CC BY-NC-SA 4.0</a>, ` +
				`code under <a href="${REPOSITORY}LICENSE">MIT</a>. ` +
				`If you found the course useful, you can ` +
				`<a href="${KOFI}" ${EXTERNAL}>support me on Ko-fi${KOFI_CUP}</a>.`,
			`Testi e figure con licenza <a href="${REPOSITORY}LICENSE-CONTENT.md">CC BY-NC-SA 4.0</a>, ` +
				`codice con licenza <a href="${REPOSITORY}LICENSE">MIT</a>. ` +
				`Se il corso ti è stato utile, puoi ` +
				`<a href="${KOFI}" ${EXTERNAL}>sostenermi su Ko-fi${KOFI_CUP}</a>.`
		);

	/* Add the footer once, at the end of the page container. */
	function buildFooter() {
		if (document.querySelector('footer.site-foot')) {
			return;
		}

		const container = document.querySelector('.page') ?? document.body;

		container.appendChild(makeEl('footer', 'site-foot', FOOTER_TEXT));
	}

	/* Every page that loads this file gets the footer, whether or not it
	   calls initPage (the hub does not). */
	document.addEventListener('DOMContentLoaded', buildFooter);

	/* ======================================================================
	   9. LANGUAGE SWITCH: THE FLAG OF THE OTHER LANGUAGE
	   A page that has a translation names it in its <head>, as search
	   engines expect: <link rel="alternate" hreflang="it" href="index.it.html">
	   (and the Italian page hreflang="en" for its English original). The
	   page then gets a small flag of the other language at the top right,
	   linked to the translation; a page without one (the intro, for now)
	   gets no flag. The link keeps the section the reader is in: the ids of
	   the headings, figures and exercises are the same in both languages.
	   The flags keep their own colours, an exception to the palette with
	   Ko-fi's cup in the footer (STYLE.md §2, DECISIONS.md).
	   ====================================================================== */

	/* The two flags, drawn at 16 px of height (theme.css §3). */
	const FLAGS = {
		it:
			'<svg class="flag" viewBox="0 0 3 2" aria-hidden="true">' +
			'<rect width="1" height="2" x="0" fill="#009246"/>' +
			'<rect width="1" height="2" x="1" fill="#ffffff"/>' +
			'<rect width="1" height="2" x="2" fill="#ce2b37"/></svg>',
		en:
			'<svg class="flag" viewBox="0 0 60 30" aria-hidden="true">' +
			'<clipPath id="flag-clip"><path d="M30 15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath>' +
			'<path d="M0 0v30h60V0z" fill="#012169"/>' +
			'<path d="M0 0l60 30m0-30L0 30" stroke="#ffffff" stroke-width="6"/>' +
			'<path d="M0 0l60 30m0-30L0 30" clip-path="url(#flag-clip)" stroke="#c8102e" stroke-width="4"/>' +
			'<path d="M30 0v30M0 15h60" stroke="#ffffff" stroke-width="10"/>' +
			'<path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/></svg>'
	};

	/* What the flag says, in the language it leads to. */
	const SWITCH_LABELS = {
		it: 'Leggi in italiano',
		en: 'Read in English'
	};

	/* Add the flag once, at the start of the page container. */
	function buildLanguageSwitch() {
		const other = document.querySelector('link[rel="alternate"][hreflang]');

		if (!other || document.querySelector('.lang-switch')) {
			return;
		}

		const lang = other.getAttribute('hreflang');
		const link = makeEl('a', 'lang-switch', FLAGS[lang] ?? lang);
		const container = document.querySelector('.page') ?? document.body;

		link.href = other.getAttribute('href');
		link.hreflang = lang;
		link.lang = lang;
		link.title = SWITCH_LABELS[lang] ?? lang;
		link.setAttribute('aria-label', link.title);

		// the same section on the other side
		link.addEventListener('click', () => {
			link.hash = window.location.hash;
		});

		container.prepend(link);
	}

	/* Every page that loads this file gets the flag, as it gets the footer. */
	document.addEventListener('DOMContentLoaded', buildLanguageSwitch);

	/* ======================================================================
	   10. ANALYTICS: GOATCOUNTER ON THE PUBLISHED SITE
	   Page views are counted with GoatCounter (goatcounter.com), which sets
	   no cookies and keeps no personal data, so the site needs no consent
	   banner. Its script is added only on the published site (HOST): local
	   servers, the checks and the raw.githack previews count nothing. It
	   is the versioned file, pinned by its hash as KaTeX is; a new version
	   needs its new hash (openssl dgst -sha384 -binary | openssl base64).
	   Nothing is counted while CODE is empty.
	   ====================================================================== */

	const ANALYTICS = {
		code: 'almagest', // the site's code: its dashboard is https://<code>.goatcounter.com
		host: 'marcobarb00.github.io',
		script: 'https://gc.zgo.at/count.v4.js',
		integrity: 'sha384-nRw6qfbWyJha9LhsOtSb2YJDyZdKvvCFh0fJYlkquSFjUxp9FVNugbfy8q1jdxI+'
	};

	/* Add GoatCounter's script once; it counts the page as it loads. */
	function loadAnalytics() {
		if (!ANALYTICS.code || window.location.hostname !== ANALYTICS.host) {
			return;
		}

		if (document.querySelector('script[data-goatcounter]')) {
			return;
		}

		const tag = document.createElement('script');

		tag.async = true;
		tag.src = ANALYTICS.script;
		tag.integrity = ANALYTICS.integrity;
		tag.crossOrigin = 'anonymous';
		tag.dataset.goatcounter = `https://${ANALYTICS.code}.goatcounter.com/count`;
		document.head.appendChild(tag);
	}

	/* Every page that loads this file is counted, as it gets the footer. */
	document.addEventListener('DOMContentLoaded', loadAnalytics);

	/* ======================================================================
	   11. ENTRY POINT
	   ====================================================================== */

	/* Build every shared component of an article page, then typeset. The
	   frames are built before the page's figures start: their canvases
	   take the width of the frame. */
	function initPage() {
		const page = findPage(document.body.dataset.page);
		const article = document.querySelector('article') ?? document.body;

		buildSiteLink();

		const head = buildPageHeader(page);

		buildOriginNotes(article);
		buildDetours(article);
		buildTodayNotes(article);
		buildExercises(article);
		numberFigures(article);
		GraduatedFrame.attachAll(article);
		buildPager(page);
		buildToc(head);
		renderMath(document.body);
	}

	return {
		ACTS,
		PAGES,
		TOPICS,
		ORIGINS,
		EXERCISE_KINDS,
		ROOT,
		href,
		findPage,
		initPage,
		renderHub,
		renderTimeline,
		renderTopics
	};
})();

/* ==========================================================================
   GRADUATED FRAME (STYLE.md §6)
   The border of every figure, like the border of an atlas page: solid ink
   corners, and each edge split into bands light, dark, ..., light. An edge
   of length L has the odd number of bands closest to L / BAND_TARGET (at
   least 3), so the bands stretch or squish to fit it exactly; horizontal
   and vertical edges are counted apart. The bands are recounted whenever
   the frame changes size, so the corners stay aligned at any width.

   Authoring: <div class="frame"> canvas and controls </div> inside the
   figure, before its caption. attach() moves the content into a
   .frame-body and adds the corners and edges around it; the grid that
   places them is in theme.css (section 7).
   ========================================================================== */

const GraduatedFrame = (function () {
	const BAND_TARGET = 28; // preferred band length, px

	/* The eight parts around the body: [class, grid area]. */
	const PARTS = [
		['frame-corner', 'tl'],
		['frame-edge top', 'top'],
		['frame-corner', 'tr'],
		['frame-edge left', 'left'],
		['frame-edge right', 'right'],
		['frame-corner', 'bl'],
		['frame-edge bottom', 'bottom'],
		['frame-corner', 'br']
	];

	/* Odd number of bands closest to length / BAND_TARGET, at least 3. */
	function bandCount(length) {
		const k = Math.round((length / BAND_TARGET - 1) / 2);

		return Math.max(3, 2 * k + 1);
	}

	/* Fill one edge with n bands: light, dark, light, ..., light. The bands
	   share the edge equally (flex), so only their number is set here. */
	function fillEdge(edge, length) {
		const n = bandCount(length);

		if (edge.childElementCount === n) {
			return;
		}

		edge.replaceChildren();

		for (let i = 0; i < n; i++) {
			edge.appendChild(makeEl('div', i % 2 === 1 ? 'band dark' : 'band'));
		}
	}

	/* Recount the bands of the four edges from their current lengths. */
	function layout(frame) {
		const edge = side => frame.querySelector(`:scope > .frame-edge.${side}`);

		fillEdge(edge('top'), edge('top').clientWidth);
		fillEdge(edge('bottom'), edge('bottom').clientWidth);
		fillEdge(edge('left'), edge('left').clientHeight);
		fillEdge(edge('right'), edge('right').clientHeight);
	}

	/* Build one frame and keep it aligned when it resizes. */
	function attach(frame) {
		if (frame.querySelector(':scope > .frame-body')) {
			return; // already built
		}

		const body = makeEl('div', 'frame-body');

		body.append(...frame.childNodes);
		frame.appendChild(body);

		PARTS.forEach(([className, area]) => {
			const part = makeEl('div', className);

			part.style.gridArea = area;
			frame.appendChild(part);
		});

		// recount on the next frame: a canvas inside may resize itself in the
		// same round of resize callbacks, which changes the frame's height
		let pending = false;

		new ResizeObserver(() => {
			if (!pending) {
				pending = true;
				requestAnimationFrame(() => {
					pending = false;
					layout(frame);
				});
			}
		}).observe(frame);

		layout(frame);
	}

	/** Build every frame inside root.
	   @param {ParentNode} [root] */
	function attachAll(root = document) {
		root.querySelectorAll('.frame').forEach(attach);
	}

	return {
		bandCount,
		attach,
		attachAll
	};
})();
