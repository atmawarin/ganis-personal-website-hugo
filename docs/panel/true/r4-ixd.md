# Round 4: IxD seat, /true/ (verify)

SCORE: 9/10
SIGN-OFF: yes

Tested at 1280 and 390 in headless Chrome.
- Space or PageDown from the top: lands on item 1 (scrollY 277 and 208), the next Space gives item 2. FIXED.
- Skip link "skip to the end": scrolls to `#end`, the counter reads 193 and the end line is at the top of the viewport (60px at 1280, 0px at 390). Works.
- Last item scrolling away into the footer is accepted as intended.

No blockers. Nice-to-have: at 390 the end line lands at 0px; add `scroll-margin-top: 16px` on `.tail__end` if you want a little air.
