# Motion, after Funkhaus: verdicts and ship

**Outcome:** all seven seats score 9 and sign off, after five loops. The site now moves like Funkhaus: one easing curve, wipes from the baseline, rules drawn before the words. Nothing is pushed. Ganis decides when it ships.

<svg viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Mono, monospace" font-size="12">
  <rect width="760" height="290" fill="#f4efe6"/>
  <text x="20" y="28" font-weight="700" fill="#1b1a17">SCORES OUT OF 10: LOOP 2 (GREY) AND FINAL (RED)</text>
  <line x1="230" y1="40" x2="230" y2="276" stroke="#1b1a17"/>
  <g fill="#1b1a17">
    <text x="20" y="62">Senior designer</text><rect x="230" y="48" width="280" height="8" fill="#b9b2a5"/><rect x="230" y="58" width="360" height="10" fill="#c23a20"/><text x="600" y="67">7 → 9</text>
    <text x="20" y="96">Typography expert</text><rect x="230" y="82" width="300" height="8" fill="#b9b2a5"/><rect x="230" y="92" width="360" height="10" fill="#c23a20"/><text x="600" y="101">7.5 → 9</text>
    <text x="20" y="130">Interactive designer</text><rect x="230" y="116" width="340" height="8" fill="#b9b2a5"/><rect x="230" y="126" width="360" height="10" fill="#c23a20"/><text x="600" y="135">8.5 → 9</text>
    <text x="20" y="164">Product manager</text><rect x="230" y="150" width="320" height="8" fill="#b9b2a5"/><rect x="230" y="160" width="360" height="10" fill="#c23a20"/><text x="600" y="169">8 → 9</text>
    <text x="20" y="198">SEO lead</text><rect x="230" y="184" width="320" height="8" fill="#b9b2a5"/><rect x="230" y="194" width="360" height="10" fill="#c23a20"/><text x="600" y="203">8 → 9</text>
    <text x="20" y="232">Brand &amp; business</text><rect x="230" y="218" width="320" height="8" fill="#b9b2a5"/><rect x="230" y="228" width="360" height="10" fill="#c23a20"/><text x="600" y="237">8 → 9</text>
    <text x="20" y="266">Voice editor</text><rect x="230" y="252" width="320" height="8" fill="#b9b2a5"/><rect x="230" y="262" width="360" height="10" fill="#c23a20"/><text x="600" y="271">8 → 9</text>
  </g>
</svg>

| Seat | Loop 2 | Loop 3 | Loop 4 | Loop 5 | Verdict | In their words |
|---|---|---|---|---|---|---|
| SD | 7 | 8.5 | 8.5 | **9** | Ship | The row hairline is ruled first, so the page has one grammar. |
| TY | 7.5 | **9** | | | Ship | Every one of the 28 faces clears the name mask. |
| IxD | 8.5 | 8.5 | 8.5 | **9** | Ship | The `:target` rule covers every real hash target. |
| PM | 8 | 8.5 | 8.5 | **9** | Ship | The throttled phone settles clean. |
| SEO | 8 | **9** | | | Ship | Above the fold no longer waits for JS. |
| BB | 8 | 8.5 | 8.5 | **9** | Ship | No new hosts or copy; the identity holds on a slow phone. |
| V | 8 | 8 | **9** | | Ship | The brief matches the code; no invented claims. |

## The motion system
```mermaid
flowchart LR
  A[head.html: html.motion before paint] --> B[Above the fold: CSS keyframes]
  A --> C[global.js: IntersectionObserver]
  A -. 1.2s, no global.js .-> D[Failsafe: class removed, all visible]
  B --> B1[Name rises from baseline mask]
  B --> B2[Frontispiece wipes up]
  B --> B3[Index titles wipe up, dek and filters follow]
  C --> C1[Section rules draw, words rise]
  C --> C2[Row hairlines ruled, entries set]
  C --> C3[Cards, truths, Now, letters fade up]
  C --> C4[Spines grow from the plank]
```

| Token | Value | Used for |
|---|---|---|
| `--ease` | `cubic-bezier(.4, 0, .2, 1)` | Everything |
| `--t-ui` | 0.4s | Hover roll, row and card hovers |
| `--t-in` | 0.8s | Fades and rises |
| `--t-wipe` | 1s | Wipes, rules, spines, the name |

## What changed through the loops
- **Loop 2 → 3:** above the fold moved from JS to pure CSS (SEO). Failsafe cut from 2.5s to 1.2s. Dek margin 44px. Rises cut from 32px to 20/16/12px. Arrivals start 8% before the viewport. The name clip stops at the baseline so the ink can't cross the caption. False letterpress metaphors removed from the comments.
- **Loop 3 → 4:** hash jumps land 12px from the top (`scroll-margin-top` on `:target`). Home-only image preload. Dark-mode frames of the hover roll. BRIEF rewritten to match the build.
- **Loop 4 → 5:** specimen rows rule their hairline first, then the entry is set on it, with no rise (SD). Throttled phone run added to the test: 4× CPU, 150ms latency, about 200KB/s (PM). Two wording fixes (V).

## Untouched on purpose
Essay bodies and every essay theme. The reading page cards and stamps ("Nothing moves on load or scroll"). The About page game. Print: every animation is reset.

## Tests (`motion-test.mjs`, headless Chrome)
- Home, /articles/, /running/, /reading/, /about/ at 1280 and 375: nothing stuck, faint, shifted or clipped; all rules and row hairlines drawn.
- Name switcher: a 12-press burst settles with 0 animations; the caption matches the face; the name still fits.
- Reduced motion: no motion class, all visible. `global.js` blocked: name and titles visible, class cleared at 1.2s.
- Dark mode: the roll copy is the dark red `#ff7552`. No console errors. `hugo --gc --minify` builds.

## Left for Ganis
1. **Commit.** Nothing is committed yet. Suggested split: home edits (intro, photo, archive), truths copy, motion system with its panel docs. `content/.DS_Store` stays out.
2. **Look at it on a real phone** on the Netlify PR preview once it's pushed (PM).
3. **The panel's standing rule** in `.claude/skills/design-panel/SKILL.md` still says "No scroll animations, no fade-ins". It should change to match this ruling, or the next panel will flag the motion.
4. **Facts only you can confirm** in the new truths: the 12-hour marathon, Niklas Åman's 40 albums.
