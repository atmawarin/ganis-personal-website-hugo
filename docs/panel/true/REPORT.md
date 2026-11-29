# Things that are true: verdicts and ship

**Outcome:** all seven seats score 9 and sign off, after three loops (loops 2 to 4). The list has its own page at `/true/`, shown one truth at a time as you scroll. The home page keeps three as a teaser. The list is now 193 items. Nothing is committed or pushed. Ganis decides when it ships.

<svg viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg" font-family="IBM Plex Mono, monospace" font-size="12">
  <rect width="760" height="290" fill="#f4efe6"/>
  <text x="20" y="28" font-weight="700" fill="#1b1a17">SCORES OUT OF 10: LOOP 2 (GREY) AND FINAL (RED)</text>
  <line x1="230" y1="40" x2="230" y2="276" stroke="#1b1a17"/>
  <g fill="#1b1a17">
    <text x="20" y="62">Senior designer</text><rect x="230" y="48" width="320" height="8" fill="#b9b2a5"/><rect x="230" y="58" width="360" height="10" fill="#c23a20"/><text x="600" y="67">8 → 9</text>
    <text x="20" y="96">Typography expert</text><rect x="230" y="82" width="320" height="8" fill="#b9b2a5"/><rect x="230" y="92" width="360" height="10" fill="#c23a20"/><text x="600" y="101">8 → 9</text>
    <text x="20" y="130">Interactive designer</text><rect x="230" y="116" width="240" height="8" fill="#b9b2a5"/><rect x="230" y="126" width="360" height="10" fill="#c23a20"/><text x="600" y="135">6 → 9</text>
    <text x="20" y="164">Product manager</text><rect x="230" y="150" width="320" height="8" fill="#b9b2a5"/><rect x="230" y="160" width="360" height="10" fill="#c23a20"/><text x="600" y="169">8 → 9</text>
    <text x="20" y="198">SEO lead</text><rect x="230" y="184" width="360" height="8" fill="#b9b2a5"/><rect x="230" y="194" width="360" height="10" fill="#c23a20"/><text x="600" y="203">9</text>
    <text x="20" y="232">Brand &amp; business</text><rect x="230" y="218" width="280" height="8" fill="#b9b2a5"/><rect x="230" y="228" width="360" height="10" fill="#c23a20"/><text x="600" y="237">7 → 9</text>
    <text x="20" y="266">Voice editor</text><rect x="230" y="252" width="280" height="8" fill="#b9b2a5"/><rect x="230" y="262" width="360" height="10" fill="#c23a20"/><text x="600" y="271">7 → 9</text>
  </g>
</svg>

| Seat | Loop 2 | Loop 3 | Loop 4 | Verdict | In their words |
|---|---|---|---|---|---|
| SD | 8 | **9** | | Ship | The counter sits on the column's edge; dark mode holds. |
| TY | 8 | **9** | | Ship | All 193 render with real curly quotes and ellipses. |
| IxD | 6 | 8 | **9** | Ship | Tab and Space now move one truth at a time. |
| PM | 8 | 8 | **9** | Ship | The page ends with a way back to the essays and the Letters ask. |
| SEO | **9** | | | Ship | One h1, own card, in the sitemap, out of RSS. |
| BB | 7 | **9** | | Ship | No birth year, no faith, no spending; the teaser no longer ends on the dropout line. |
| V | 7 | **9** | | Ship | Sourced, no dashes; three facts wait for Ganis. |

## How the page works
```mermaid
flowchart LR
  A[Home: truths 1, 2, 4] -->|190 more| B[/true/]
  B --> C{motion on?}
  C -->|yes| D[Items sticky at one line, one shown]
  C -->|reduced motion, no JS, print| E[Plain list]
  D --> F[Scroll, Space, PageDown, Tab: next item]
  D --> G[#true-N: scrolled by hand to item N]
  D --> H[End: back to top, essays, then Letters]
```

| Setting | Value | Why |
|---|---|---|
| `--tail-top` | `clamp(88px, 20svh, 180px)` | Where the current truth sits |
| `--tail-step` | `clamp(96px, 14svh, 140px)` | Scroll per truth; the page is about 23,000px |
| End padding | `30svh` | Room for the last truth before the end line |

## What changed through the loops
- **Loop 2 → 3:**
  - BB cut 4 lines (religion, fasting, a spending confession, "hate work") and removed the 3 ages that gave away the birth year.
  - BB softened the mosque, admin, Solo and keyboard lines.
  - V cut 3 lines (an unsourced pen line, a repeated 21 km joke, the religion line), fixed the Tipp-Ex year (2013 → 2022) and replaced 10 weak or tic endings.
  - TY fixed one mispaired quote.
  - IxD: Tab brings the focused truth on, and Space and PageDown move one truth. The end padding is shorter.
  - SD: the counter is aligned to the column and the dek is balanced.
  - The home teaser shows 1, 2 and 4.
- **Loop 3 → 4:**
  - PM: an essays link at the end.
  - IxD: Space from above the list lands on number 1, and a "skip to the end" link was added.

## Tests (headless Chrome, 1280 light and 390 dark)
- **Scrolling:** 193 truths, in order, 0 skips at 40px scroll steps.
- **Deep link:** `#true-120` lands on 120.
- **Space:** each press moves one truth, and PageUp moves back one.
- **Tab:** four presses land on 4 to 7, with the visible truth matching each time.
- **Home teaser:** 3 truths and "190 more". The home page is back to about 5,400px.
- **Clean:** no horizontal overflow, no console errors, `hugo --gc --minify` clean.

## Left for Ganis
1. **Commit.** Nothing is committed. Suggested split: `home: 193 truths from the journals` (data/home.yaml), `true: a page of its own, one at a time` (layouts, content, CSS, JS, menu, panel docs). `content/.DS_Store` stays out.
2. **Facts only you can confirm (V, BB):**
   - #1: lion at Mario Kart or at ping-pong? The journal says ping-pong; the footer says Mario Kart.
   - #6: the marathon times, 5 and 12 hours.
   - #7: the forty Niklas Åman albums.
   - Dropping out twice, and the ratings 10 and 6.
   - Dragon Ball "at three" in Jakarta, against Malang from age 2.
   - Papua and Malang dates.
   - The Adi Sutjipto obstacle run.
   - The Sorong library fire.
   - Your grandfather's house in Malanu.
   - The last truth, dated 2026.
3. **BB's list for your call:**
   - **Cut:** the fart and chafing lines, the wallet keyboard line, two of the three UGM morning lines, and the fingerprint lock.
   - **Name changes:** "some other guy" becomes "the rest of the band", and Pakde Bambang becomes "a bakmi godok stall".
   - **Softening:** drop the Kopicham egg criticism, and soften the Jakarta "still sad" line.
   - Full list in `r2-bb.md`.
4. **Dead links:** `/#true-4` to `/#true-20` on the home page no longer exist. They were live for one day.
