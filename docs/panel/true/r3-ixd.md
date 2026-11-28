# Round 3: IxD seat, /true/ (verify)

SCORE: 8/10
SIGN-OFF: yes

Verdict: Both round 2 must-fixes work in headless Chrome at 1280 and 390. No blockers.

## Must-fix status
- Tab lands on hidden items: FIXED. From #true-3, four Tab presses give true-4 to true-7, and `.is-on` matches the focused item each time. The home teaser does not scroll on focus (scrollY unchanged).
- Space and PageDown skip items: FIXED. Space presses read 5, 6, 7, 8, 9, 10 (one item each). Space at the last item and at the page end scrolls natively.

## Nice-to-have (not blockers)
- The first Space from the top is native (the list is not reached yet), so it jumps to item 5 and skips 1 to 4. Optional: when `cur < 0` and the list top is below the viewport, call `go(0)` on Space.
- Item 193 still drifts off screen at max scroll (-311px at 1280). The end line is on screen at 1280 (top 60) and off screen at 390 (-500). Acceptable.
- Skip link past the list was not added. Optional.
