SCORE: 9/10
SIGN-OFF: yes

## Loop-3 items
1. BRIEF.md "2.5s failsafe" to 1.2s (lines 24, 42): FIXED. Matches head.html (1200).
2. Index titles described as clip-path wipe, pure CSS, dek 0.2s, filters 0.3s: FIXED. Matches main.css.
3. Arrivals 20px, 16px for rows and truths, delay cap 0.35s, filters removed from the JS list: FIXED. Matches main.css and global.js (min(k,5)*0.07).
4. "Known, not caused by this change" dek note: FIXED (removed).
5. Nice-to-have, brief dated to loop 2: FIXED in effect ("current, after loop 2 fixes; see APPLIED-r2.md").

## Accuracy check, BRIEF.md against code
- Tokens, 8% rootMargin, 12px rises, 40px wipe lift, 200ms drop, 300ms font wait, 520ms rise, 1.2s failsafe: all match.
- Rule change is recorded with its source (kickoff line 24, "no AOS fade-ins"). Verified.
- All 14 frames named in the brief exist in screens/ (plus 3 dark frames, unlisted, harmless).
- Zero em dashes in BRIEF.md, main.css motion section, global.js comments, head.html comment.
- No invented claims or false metaphors found.

## BLOCKERS
none

## Notes (not blockers)
1. main.css comment on the index titles says the dek and filters "wait until the title has cleared". The title wipe runs 1s. The dek starts at 0.2s and the filters at 0.3s. They overlap the title, so "wait until it has cleared" is too strong. Suggested wording: "the dek and filters follow the title by 0.2s and 0.3s".
2. BRIEF.md quotes the old IxD rule as "No scroll animations, no fade-ins". I found no file that holds that exact string. The kickoff quote is real. Cite only the kickoff line, or name the source of the IxD wording.
