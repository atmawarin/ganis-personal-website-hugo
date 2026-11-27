SCORE: 8/10
SIGN-OFF: no

## Verdict
The code comments are plain and accurate, and the caption strings are correct. Two comments make a letterpress claim that is false: type is locked into a forme and does not rise into it, and a galley is a tray of set type, not something you rule. The brief has one em dash in its title. Fix these three and I sign off.

## MUST-FIX
1. assets/css/main.css line 800. Replace "Everything arrives once, rising into place the way type is set into a forme. Hidden states" with "Everything arrives once, rising into place. Hidden states".
2. assets/css/main.css line 837. Replace "the rule is drawn across like ruling a galley, then the words rise onto it" with "the rule is drawn across from the left, then the words rise onto it".
3. docs/panel/motion/BRIEF.md line 1. Replace "# Motion, after Funkhaus — brief" with "# Motion, after Funkhaus: brief".

## NICE-TO-HAVE
1. BRIEF.md, "staggered 0.07s within each section (max 6 steps)": the code uses min(k,6), so that is 7 items and a 0.42s maximum delay. Write "(delay capped at 0.42s)".
2. data/home.yaml, truth 3: "do decent at life" is a typo for "do decently at life". It is his voice, so his call.
3. data/home.yaml, last truth: confirm the KM Rinjani build year matches "which was also two" (he turned two in 1986). I could not verify it.
