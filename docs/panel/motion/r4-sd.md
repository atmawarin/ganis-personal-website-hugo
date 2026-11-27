SCORE: 8.5/10
SIGN-OFF: yes

## Loop-3 items
1. Rows: top hairline drawn first, rise kept for cards only: NOT FIXED. `main.css` line 845 still gives `.specimen-row` a 16px rise with the shared fade. This was a nice-to-have. I accept it as is.
2. Dark-mode evidence of the hover roll: FIXED. `dark-settled.png` shows paper, ink and the Fraunces name holding contrast. `dark-hover-mid.png` shows the READING label mid-roll in coral on the dark ground, clipped cleanly. `dark-hover-end.png` shows it settled and legible. The measured rgb(255,117,82) matches dark `--red`.

## Delta check
- `scroll-margin-top: 32px` on `:target` (line 847) is scoped to `html.motion`, so no-JS pages keep the old landing. It is enough clearance for a block heading.
- Home-only image preload: no layout effect.
- BRIEF.md is current.

## BLOCKERS
None.

## Notes
- The dark frontispiece shows a slightly lighter offset shadow on the right and bottom edges. It reads as a plate edge, not a defect. Leave it.
- The dark palette keeps the same rhythm and the same rule weights as light. The red works as accent on dark.
- Remaining polish for a later pass, not for this sign-off: the row hairline idea above.
