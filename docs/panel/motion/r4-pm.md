SCORE: 8.5/10
SIGN-OFF: yes

## Loop-3 items
1. `.filters` lacks `--rise: 16px`: NOT FIXED, by choice. The keyframe default is 12px, so it is moot. No action.
2. Throttled-mobile check on the Netlify preview: NOT FIXED. Nothing in the delta shows it. Run it on the PR preview. Not a blocker.

Loop-2 must-fixes (rootMargin 8%, 16px rise on rows and truths) are still in place: `global.js` has `0px 0px 8% 0px`, and main.css line 845 holds the 16px rule.

## Delta checks
- BRIEF.md: current. It matches the build (1.2s failsafe, 8% start, 20px and 16px rises, stagger cap).
- `:target` scroll-margin-top 32px: present in main.css, scoped to `.block` and `.home-letters`. Fine for hash jumps.
- Home-only preload: head.html line 33, behind `.IsHome`, with `fetchpriority="high"`. Right scope. The frontispiece is the first thing a visitor sees, so this helps.
- Dark frames: `dark-settled.png` is checked. The name, photo, caption and "see all 27" are all visible and legible. No stuck state.
- Headless tests: no hidden elements on 5 pages at 1280 and 375, and no console errors.

## Four jobs
- Entertain, feel like Ganis: the name rising, then the face switcher, carry it.
- Second read: arrivals are quick and never delay content.
- Newsletter and Synetica routes: untouched by motion. Nothing hides them.

## BLOCKERS
None.

## Notes
- Reduced motion and the failsafe both leave everything visible.
- Do not add more motion. Ship.
