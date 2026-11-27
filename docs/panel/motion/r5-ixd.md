SCORE: 9/10
SIGN-OFF: yes

## Item status
3. `email-home`: FIXED by resolution. No layout, content, data or asset targets it, so no link can land short. The `:target` rule (`scroll-margin-top: 32px`, under `html.motion`, scoped to `.block` and `.home-letters`) covers every real hash target; the test lands at 12px.
4. V notes: FIXED. The CSS comment now says the dek follows at 0.2s and filters at 0.3s, matching the rules. BRIEF cites the source of the old rule.

## BLOCKERS
none

## Note
- Row change is CSS plus the existing observer. Reduced motion drops the class, so rows are visible and bordered at once. Print restores the border and hides the pseudo.
- Burst of 12 presses settles, no console errors, hover roll stays under `hover:hover` and `:focus-visible`.
- Residual, not a blocker: a future hash link to an arrival element outside `.block` or `.home-letters` (a `.featured__card`) would land short by the rise. Add the selector if such a link appears.
