SCORE: 9/10
SIGN-OFF: yes

## Loop-2 must-fix
1. **Rising ink crossed the caption: FIXED.** `.titlepage__name` clip is now `inset(-50% -50% 0 -50%)`. I stepped all 27 faces plus the return to Fraunces.
   - 1280px: clip bottom y=504, caption top y=522, so an 18px gap. It was 11px of overlap.
   - 375px: clip bottom y=317, caption top y=335, an 18px gap. It was 9px short.
   - Tightest ink-to-clip-bottom margin over all faces: 18px at 1280, 5px at 375. Ink top clears the clip by at least 130px and 38px. Right overflow is -8px and -20px, so nothing clips on any side.

## Checks on the new code
- **`title-up` at rest: no clipping.** End state `inset(-50% -50% -0.35em -50%)`. I measured Specimens, Running, The shelf and About at 1280 and 375. Worst descender (p, g) ends 23px below the h1 box at 1280 and 7px at 375. The clip extends 56px and 20px below the box, so 33px and 13px remain. Ascenders have 50% above.
- **Font race: works.** Across 28 presses at both widths, the name's font size changed at most twice per press, so no mid-rise resize.
- **Dek margin: FIXED.** `.title-block__dek` is 44px. At 1280 the descender ends 23px under the box, so 21px of air before the dek.

## BLOCKERS
None.

## Nice-to-have
1. The mask edge still sits at the box bottom, not at each face's baseline. It is 18px to about 117px under the baseline depending on the face. Use a `--base` inset from `fontBoundingBoxDescent` after `fit()` in `assets/js/global.js`.
2. At 375 the margin to the clip is only 5px for the worst face. Fine now, but avoid shrinking `line-height: .86`.
