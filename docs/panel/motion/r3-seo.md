SCORE: 9/10
SIGN-OFF: yes

## Loop-2 must-fixes
1. **h1 and name hidden until deferred JS: FIXED.**
   - With `*global*.js` blocked, the home name runs the CSS `mask-up` animation at 1s with opacity 1.
   - The `/articles/` h1 runs `title-up` at 1s with opacity 1.
   - Blocked-JS LCP: home 1280 IMG 96ms; /articles/ h1 "Specimens" 100ms; home 375 masthead 100ms.
   - The `html.motion` class clears itself by 4.5s without JS (failsafe).
2. **Failsafe 2500 to 1200ms: FIXED** (applied in `head.html`; the class is gone by 4.5s with JS blocked).

## Measurements (CDP, port 9365, cache cleared each run)
| Page | LCP, motion on | CLS |
|---|---|---|
| Home 1280x800 | IMG 412ms | 0.0063 |
| Home 375x812 | masthead 308ms, then dek 672ms | 0 |
| /articles/ 1280x800 | h1 112ms | 0.0020 |

- h1 text is unchanged: "Ganis" and "Specimens". `.lift` count is 0.
- All three LCP values are under 0.7s. All CLS values are under 0.01 (good is below 0.1).

## BLOCKERS
None.

## Nice-to-have
1. Home CLS rose from 0.0002 to 0.0063 with JS on (blocked: 0.0002). A late JS arrival moves something slightly. It is far below any threshold, so only watch it.
2. Add `<link rel="preload" as="image" href="/images/ganis-thumbs-up-square.jpg" fetchpriority="high">` on home. The IMG is still the LCP at 412ms.
