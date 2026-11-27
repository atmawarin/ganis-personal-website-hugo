SCORE: 8/10
SIGN-OFF: no

## Loop-2 must-fixes
1. main.css "forme" comment: FIXED.
2. main.css "ruling a galley" comment: FIXED.
3. BRIEF.md title em dash: FIXED (zero em dashes in BRIEF.md and APPLIED-r2.md).

Comments in main.css, global.js and head.html match the code. APPLIED-r2.md matches the code.

## BLOCKERS
BRIEF.md still describes the loop-1 build, not the code now.
1. Line 24: replace "2.5s failsafe" with "1.2s failsafe".
2. Line 29: replace "(JS wraps the text in `.lift`). Dek waits 0.35s so the rising title doesn't cross it." with "(clip-path wipe, pure CSS). The dek starts at 0.2s and the filters at 0.3s."
3. Line 31: replace "Fade up 32px ... (delay capped at 0.42s)" with "Fade up 20px (16px for rows and truths) ... (delay capped at 0.35s)". Also drop "filters" from the list: filters are now CSS-only above the fold.
4. Line 42: replace "after 2.5s" with "after 1.2s".
5. Lines 48-49: delete "Known, not caused by this change". The dek margin is now 44px, which fixed it.

## NICE-TO-HAVE
1. BRIEF.md line 28 says "Fade up 12px". Correct.
2. Add a line that BRIEF.md is as of loop 2.
