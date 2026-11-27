SCORE: 9/10
SIGN-OFF: yes

## Item status
1. Rows ruled first, entry set on the hairline, no rise: FIXED. main.css: `.specimen-row::after` scaleX 0 to 1 over 1s on the shared curve; children fade at +0.2s with no translate; the row's own border is transparent only under `html.motion`; print restores it and hides the pseudo. `articles-0300ms.png` shows the first rule part-drawn under a half-set entry. `articles-settled.png` shows the full hairlines, the ink rule over row 27 intact, nothing shifted.

## BLOCKERS
none

## Note
- The page now has one grammar: rules draw, type fades on them, cards and truths rise. It reads as a page being ruled and set, not stock AOS.
- Not a blocker: on the throttled phone frame (0600ms) the first card's text is already fading while the "Start here" head rule is still drawing. The order is slightly inverted on slow loads only. Leave it.
