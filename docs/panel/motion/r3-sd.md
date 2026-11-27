SCORE: 8.5/10
SIGN-OFF: yes

## Loop-2 must-fixes
1. Title descender collides with dek: FIXED. `.title-block__dek` margin is `44px 0 0` (main.css line 273); in `articles-settled.png` the "p" tail clears the dek by a clear line gap.
2. Dek must not rise through the title: FIXED. Line 836 uses the `rise-in` keyframe with a 12px default rise and a 0.2s delay; in `articles-0300ms.png` the dek sits about 6px low and faint, fully under the title, with no crossing.

## BLOCKERS
None.

## Nice-to-haves
1. Rows still use the uniform fade-up (16px). A top hairline drawn first (scaleX, `--t-wipe`) would read as a ruled galley line, not a template tile. Keep the rise for `.featured__card` only.
2. Dark mode is still not captured. Run `motion-test.mjs` once in dark and check the red hover roll against dark `--paper`.

Note: I accept the 44px ruling and the permanent name clip (needed for the press animation, measured clear). The motion now reads as set type, not AOS.
