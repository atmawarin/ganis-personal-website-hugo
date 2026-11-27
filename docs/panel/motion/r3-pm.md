SCORE: 8.5/10
SIGN-OFF: yes

## Loop-2 must-fixes
1. rootMargin to `0px 0px 8% 0px`: FIXED. `assets/js/global.js` line 25 has it.
2. Rows and truths rise 16px: FIXED. `html.motion :is(.specimen-row, .truths__list li) { --rise: 16px; }` is in main.css. Default is 20px; the cards, now and letters keep it.

## Nice-to-haves from loop 2
- Stagger cap: taken at 5 (max 0.35s). Fine.
- Failsafe: now 1200ms in head.html, an improvement.

## Evidence
- home-0700ms.png: "Ganis" is fully risen while the photo is already visible. The caption and "see all 27" are still fading in. The name leads.
- articles-settled.png: title, dek, filters and first rows are all visible. Nothing is delayed.

## BLOCKERS
None.

## Nice-to-have
1. `.filters` still lacks `--rise: 16px`, but it is a 12px keyframe, so this is moot. Skip it.
2. Run one throttled-mobile check on the Netlify preview.
