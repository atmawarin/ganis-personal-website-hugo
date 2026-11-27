SCORE: 8.5/10
SIGN-OFF: yes

## Loop-3 items
1. Hash jump `/#email-home` lands 20px too high: FIXED. `html.motion :is(.block, .home-letters) :target { scroll-margin-top: 32px; }` (main.css line 847) gives the target room. The test measures top at 12px (vh 800), so the whole field is visible. Reduced motion lands at 0 as before.
2. Nice-to-have, find where `#email-home` is linked from: NOT FIXED, still open. `grep` finds no `email-home` in `layouts/`, so the id may live in content or data. Not a blocker. Check the id still exists and is inside `.block` or `.home-letters`, or the new rule does not apply.

## Loop-4 checks
- Burst of 12 presses settles with 0 animations: accepted.
- Reduced motion shows everything at once: accepted.
- Failsafe clears at 1.2s with global.js blocked: accepted.
- No console errors: accepted.
- Dark-mode frames (`dark-hover-mid`, `dark-hover-end`, `dark-settled`) show the same hover roll and settle state as light.

## BLOCKERS
None.

## Notes
- The `:target` rule is scoped to `.block` and `.home-letters`. A hash link to an arrival element outside those (for example a `.featured__card`) would still land short by its rise. Add selectors only if such a link appears.
- The 32px margin is generous against a 20px rise. This is fine; the rise is the arrival distance and the extra 12px keeps the field off the edge.
- Earlier results (cancel on press during font wait, keyboard Enter and Space, back/forward, CLS 0) have no changes in this delta, so I carry them forward.
