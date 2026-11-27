# Motion, after Funkhaus: brief

**Tier: L** (a new interaction system, site-wide). The build exists, so this panel starts at **loop 2 (review)**.

## Why
On 27 Nov 2026 Ganis asked for "tasteful animation" in the spirit of [funkhaus.us/work](https://funkhaus.us/work/): *"I really like their work. And I would like to have that kind of animation here."*

**This replaces a standing rule.** The IxD standing rule "No scroll animations, no fade-ins" (in `.claude/skills/design-panel/SKILL.md`) came from SD's kickoff ruling in `docs/redesign/00-panel-kickoff.md`: "no AOS fade-ins", which was aimed at the old Webflow template's stock fade-on-scroll. Ganis has now asked for motion. The panel does not relitigate whether to have it. **The panel's question is whether this motion reads as print craft or as stock AOS**, and whether it is good enough to ship.

## What Funkhaus does (measured from their live CSS)
| Move | Funkhaus spec |
|---|---|
| One easing | `cubic-bezier(.4, 0, .2, 1)` everywhere ("authentic motion") |
| Speeds | 0.4s hover/colour · 0.8s blocks arriving · 1s image wipes |
| Arrive on view | `opacity 0 → 1`, `translateY(40px) → 0`, IntersectionObserver, once |
| Image wipe | `clip-path` opens upward from the bottom edge; a placeholder colour leads, image follows |
| Line reveal | text slides up out of an `overflow: hidden` mask |
| Hover roll | label rolls down/out, copy rolls in from above, turns hot pink |
| Stagger | 0.13s between siblings |

## What was built (current, after loop 2 fixes; see `APPLIED-r2.md`)
| Piece | Behaviour | Where |
|---|---|---|
| Motion switch | Inline script in `<head>` adds `html.motion` before first paint, only if `prefers-reduced-motion: no-preference` and IntersectionObserver exist. 1.2s failsafe removes it if `global.js` never arrives. | `layouts/partials/head.html` |
| Tokens | `--ease: cubic-bezier(.4,0,.2,1)`, `--t-ui .4s`, `--t-in .8s`, `--t-wipe 1s` | `assets/css/main.css` (motion section, end of file) |
| Name ("Ganis") | Rises from behind a baseline mask on load (1s, pure CSS). On each press, the old face drops below the baseline (200ms), the next face's font is awaited for at most 300ms, and the new face rises (520ms). A press mid-change cancels and applies at once, so bursts never queue. | CSS + `global.js` setter |
| Frontispiece | Funkhaus wipe: `clip-path` opens upward over 1s while lifting 40px; caption fades in after. Pure CSS. | CSS |
| Title-page slug, caption, proof link | Fade up 12px, staggered. | CSS |
| Index page titles (`.title-block__h`) | Wipe up from the baseline with a 0.3em rise (clip-path, pure CSS). The dek starts at 0.2s and the filters at 0.3s, both rising 12px. | CSS |
| Section heads (`.block__h`) | The 2px rule draws left to right (1s), then the words rise 12px onto it. | CSS |
| Specimen rows | The 1px hairline is ruled left to right (1s), then the entry fades in on it at +0.2s. No rise. Same trigger and stagger as below. | CSS + JS IntersectionObserver |
| Cards, truths, Now, letters strip | Fade up 20px (16px for truths) on scroll, once, starting 8% before the viewport, staggered 0.07s within each section (delay capped at 0.35s). | CSS + JS IntersectionObserver |
| Bookshelf spines | Grow up from the plank (`clip-path`), staggered. | CSS |
| Hover roll | Nav links and the small "→" links in section heads: label rolls up, a red copy (a `text-shadow`, no duplicate DOM text) takes its place. Under `hover:hover` and on `:focus-visible`. | CSS + JS wrap |
| Existing hovers | Specimen row / featured title transitions moved onto the shared curve and 0.4s. | CSS |

**Untouched on purpose:** essay bodies (`.piece__body`) and every essay theme; the reading page's lending cards and stamps (that page's own rule: "Nothing moves on load or scroll"); the About page game.

## Tests already run (headless Chrome via DevTools protocol, `motion-test.mjs`)
- Home, /articles/, /running/, /reading/, /about/ at 1280×800 and 375×812: every arriving element ends `is-in`, opacity 1, no leftover translate or clip, all rules drawn, no horizontal overflow.
- Name switcher: single press settles to `transform: none`; 12 presses at 40ms intervals settle with 0 running animations, caption matching the face, name still fitting.
- Reduced motion: no `motion` class, every element visible immediately.
- Failsafe with `global.js` blocked: the name and index titles are visible without JS, and the class is removed after 1.2s with everything visible.
- No console errors. `hugo --gc --minify` builds clean.

## Frames to look at (`docs/panel/motion/screens/`)
`home-0250ms`, `home-0700ms`, `home-settled`, `rule-drawing`, `spines-growing`, `spines-settled`, `switcher-rising`, `switcher-after-burst`, `hover-roll-mid`, `articles-0300ms`, `articles-settled`, `phone-0300ms`, `phone-settled`, `failsafe`.

## Pages affected
Home, all index pages using `.title-block`, `.block__h`, `.specimen-row`, `.filters` (articles, running, reading header, colophon, favourite, newsletter, questions-and-ideas, taxonomy, 404), and the site-wide masthead nav.
