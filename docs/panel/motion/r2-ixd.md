SCORE: 8.5/10
SIGN-OFF: yes

## Verdict
The execution is sound. Motion never hides content in the cases I tested: reduced motion (the global rule at main.css line 758 also kills the hover roll), print, anchor jump to `#email-home` (lands at the right place, no ancestor at opacity below 1), `/articles/#bahasa` plus the All filter (rows revealed by IntersectionObserver as they scroll in), and the 2.5s failsafe with no `global.js`. The name-setter stays responsive. Enter and Space both advance the face. A double click ends with `transform: none` and 0 running animations. A press 250ms after load (during the rise) also settles cleanly. The focus ring on `.namesetter` is not clipped by the h1 `clip-path`: I checked a 2x screenshot at 375px, and the ring is complete on all four sides. LCP is 316ms (the IMG, counted even while clipped), so the wipe does not delay it. Only compositor-friendly properties animate (opacity, translate, transform), plus `clip-path` and colour, which are cheap here. CLS is 0 on /articles/ and on mobile, and 0.007 on desktop home (a text node and the name refit, well under 0.1).

## MUST-FIX
None. I found no real problem that I can back with a test or a precise argument.

## NICE-TO-HAVE
1. **Failsafe timing.** `layouts/partials/head.html` line 4: the 2.5s timer starts at head parse. On a slow link, the hero stays invisible until `global.js` runs, then a late `global.js` finds `.motion` removed and the page snaps visible. This is safe but abrupt. Optional: shorten to 2000ms, or add `<noscript>` and a `.motion` timeout of about 1.5s on the hero only. Low value.
2. **Stagger delay persists on later transitions.** `main.css`, the arrivals rule: `transition-delay: var(--d)` stays on the element after `.is-in`. Rows and cards that later change state (for example a hover that affects opacity or translate) would inherit the delay. Today only the title colour and background hover run on separate elements, so there is no visible bug. Consider clearing `--d` once the arrival finishes (a `transitionend` handler in `global.js` that removes the `--d` property).
3. **Hover roll on a tap-focus.** `a:focus-visible > .roll > span` is correct for keyboard and not touch. A press on a nav link with a hardware keyboard attached to a tablet will roll once. This is acceptable and matches the browser's heuristic, so no change is needed unless it feels wrong.

Tests: scripts and frames are in `/private/tmp/claude-501/ixd/` (`t.mjs`, `f2.mjs`, `l.mjs`, `focus375.png`). No site file was edited.
