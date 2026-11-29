# Loop 2: TY seat (typography)

SCORE: 8/10
SIGN-OFF: no (one must-fix, a one-line change)

## Verdict
The page is typographically sound. Fraunces 800 for the h1 and the italic lining numeral, Newsreader at 1.3 to 1.7rem on a 36rem column, and mono for the year and counter give a clear three-level hierarchy. Measure is about 50 characters at 1280 and 35 at 390, which is fine for a one-at-a-time stage. Smart quotes, ellipses and apostrophes render correctly in 198 of 199 items. Item 14 has a wrong opening quote and a straight closing quote.

## MUST-FIX
1. Item 14 renders `&rsquo;total failure.'` (apostrophe-shaped opener, straight closer). Hugo's typographer fails when the closing `'` is the last character of the string. In `data/home.yaml` line 31, replace the straight single quotes with literal curly ones:
   - old: `the words are 'total failure.'", y: 2018 }`
   - new: `the words are ‘total failure.’", y: 2018 }`

## NICE-TO-HAVE
- `.tail__year` is 0.72rem mono in `--muted`. It is the smallest text on the page and reads weak on the dark theme. Raise to 0.78rem, or use `--ink-2`.
- `.tail__no` links get no focus-visible style of their own; check that the global focus ring shows on a sticky, clipped numeral.
- Add `hanging-punctuation: first` is not needed; the lines start with "I" mostly, so skip it.
- `.tail__dek` "199 so far." starts with a numeral. Body uses oldstyle-nums, so it sits low. Add `font-variant-numeric: lining-nums` to `.tail__dek` for a cleaner start.
