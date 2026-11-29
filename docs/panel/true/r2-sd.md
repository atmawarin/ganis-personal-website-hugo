# Loop 2 review: SD seat (layout, text edges, rhythm, chrome vs content, dark mode)

SCORE 8/10
SIGN-OFF yes

Verdict: The stage is a clean editorial move. One 36rem column, one italic red numeral, one passage, one mono year, and nothing else on the sheet. Left edges of head, numeral, text and year align at 352px at 1280 and at the 32px gutter at 390. Dark mode holds: the numeral lifts to the coral stamp tone, the pill and rules stay quiet. I checked the live preview at `#true-199`: item 199 is `.is-on`, the counter reads 199, and the end line sits just below the fold. No layout fault found.

## MUST-FIX
None.

## NICE-TO-HAVE
1. **Counter pill floats off the column at wide widths.** At 1280 it sits at x=1144 while the column ends at 928, so it reads as browser chrome, not part of the page. File `assets/css/main.css`, rule `.tail__count`: add `max-width: 36rem; width: auto; margin: 24px auto 0; text-align: right; background: transparent; border: 0; padding: 6px 0;` or keep the pill and set `margin: 24px max(0px, calc((100% - 36rem) / 2)) 0 auto;`. Optional, a taste call.
2. **Orphan in the mobile dek.** At 390 the dek wraps to "...come to / you." File `assets/css/main.css`, rule `.tail__dek`: add `text-wrap: balance;`.
3. **Dead field under the head at first load.** At 1280 about 400px of empty paper sits between the dek and the first truth. It is intended, but the first scroll feels like nothing happens. Option: add `html.motion .tail--page .tail__head { margin-bottom: 0; }` so the first item is reached one step sooner. Keep the dek text as is.
4. **Numeral to text gap.** `.tail__no` margin-bottom 10px is tight against the 1.7rem text at 1280 (digit descender line to cap height). `margin-bottom: 14px` gives the numeral room. Optional.
