# Things that are true: a page of its own

**Tier: L** (new page type and new URL `/true/`; 180 new lines in Ganis's voice that portray him). The build already exists at Ganis's request, so this panel starts at loop 2 (review). There is no propose round.

## What changed
1. **The list went from 20 to 199 items.** 180 new lines, written in a David Sedaris tone from Ganis's Obsidian vault (journals 2019–2022, dailies 2024–25, essays, running pages). Item 4 (his father's pun) was removed at his request. 9 undated lines come first, then the dated ones ordered by year.
2. **New page `/true/`** (`content/true/_index.md`, `layouts/true/list.html`). Slug "One at a time", h1 "Things that are true", dek "199 so far. Keep scrolling and they come to you."
3. **Scroll stage on `/true/` only.** With `html.motion`, every `.tail__item` is `position: sticky` at the same line (`--tail-top`), with a fixed box height (`--tail-step`, about 130px). Scrolling moves through the stack. JS (`assets/js/global.js`, the last block) marks the current item `.is-on` and the passed ones `.is-past`, so only one truth shows at a time. Nothing shows before the list is scrolled into. A sticky counter reads "N / 199". Deep links `#true-N` are scrolled by hand because a sticky element is not at its flow position.
4. **Home page:** past the footer, the section now shows truths 1–3 (static, no stage) and a link "196 more, one at a time →". Numbers link to `/true/#true-N`.
5. **Footer menu:** "Things that are true" at weight 65 (`hugo.yaml`).
6. **Without motion** (reduced motion, JS blocked after the 1.2s failsafe, print): a plain list.

## Ruling to know about
The standing rule in the skill says "No scroll animations, no fade-ins". The motion panel (`docs/panel/motion/REPORT.md`) already overruled that for the site. This page goes further: the scroll position drives which item shows. Ganis asked for this directly ("hidden by default, the more you scroll, the more it's shown").

## Facts sources
Every line is drawn from Ganis's own writing. Mined candidates: `/private/tmp/claude-501/-Users-ganis-Code-ganis-personal-website-hugo/2cd9381d-e19c-48d8-9a01-706b83df689b/tasks/wqbli1x9o.output`. Lines that need Ganis's own confirmation: Dragon Ball "at three", the 2019 Adi Sutjipto obstacle run, the Sorong library fire, grandfather's house in Malanu, Efek Rumah Kaca names, item 199 dated 2026.

## Files
`data/home.yaml`, `content/true/_index.md`, `layouts/true/list.html`, `layouts/index.html` (afterfoot), `assets/css/main.css` (search `tail`), `assets/js/global.js` (last block), `hugo.yaml` (footer menu).

## Screens (`docs/panel/true/screens/`)
`<w>-1-top` page top · `-2-first` first scroll · `-3-mid` mid-list · `-4-deep120` loaded at `#true-120` · `-5-home-end` home teaser. 1280 is light, 390 is dark.

## Tests passed
Build clean. At 1280 and 390: 199 steps in order with 0 skips at 40px scroll steps; deep link to 120 lands on 120; home teaser 3 items; no horizontal overflow; no console errors. Live preview: `http://localhost:1316/true/`.
