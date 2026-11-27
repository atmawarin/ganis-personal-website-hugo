SCORE: 8/10
SIGN-OFF: yes

## Verdict
Motion costs almost nothing in search. The server HTML carries no hidden state: every hide rule sits behind `html.motion`, which the inline script adds at runtime. The h1 `textContent` is unchanged ("Ganis", "Specimens") and the `.roll` wrap keeps the anchor text. CLS is 0.0002 on home and 0 on /articles/. A 1280x9000 no-scroll render (Googlebot-like) leaves 0 of the arrival elements unarrived, against 37 at 1280x800 without scrolling. That is fine only because Googlebot expands the viewport. One real LCP risk is left: the h1 stays hidden until deferred JS runs.

## MUST-FIX
1. **Index-page h1 is hidden until `global.js` downloads and runs.**
   - `assets/css/main.css`, rule `html.motion .title-block__h:not(:has(> .lift)) { opacity: 0; }`.
   - `javascript.html` loads the script with `defer`, so on a slow connection the h1 and its LCP paint wait for JS. The failsafe only fires at 2.5s. In the same way, `html.motion .titlepage__name .namesetter { translate: 0 140%; }` holds the home name below its mask until JS adds `.is-in`.
   - Measured with JS on: the home name (262,125 px, the LCP candidate under reduced motion at 36ms) is not picked as LCP in motion. LCP falls to the frontispiece IMG at 400ms, or to `.featured__dek` at 928ms on a 375px viewport.
   - Change: remove the `:not(:has(> .lift)) { opacity: 0 }` rule. Replace it with a CSS-only entry that needs no JS: `html.motion .title-block__h:not(:has(> .lift)) { animation: h-in .4s var(--ease) both; } @keyframes h-in { from { opacity: 0 } }`. The h1 then paints within 0.4s even if JS is late.
   - For the home name, add the same kind of load-time CSS animation on `.titlepage__name .namesetter`, and keep `.is-in` only as the end state. Then it does not wait on JS either.
   - Re-measure LCP with throttled JS after the change.
2. **Failsafe window is too long for the LCP element.** In `head.html`, the 2500 in `setTimeout(...,2500)` becomes 1200. A visitor on a slow network sees an empty hero for up to 2.5s. Most of the benefit of fix 1 comes from this window, so shorten it as well.

## NICE-TO-HAVE
1. Add `<link rel="preload" as="image" href="/images/ganis-thumbs-up-square.jpg" fetchpriority="high">` on the home page. The image already carries `fetchpriority="high"` in the markup, but nothing is preloaded (0 `rel="preload"` tags found).
2. Add `will-change: clip-path` only during the wipe. The 72 KB frontispiece repaints on every clip-path frame on low-end phones.
3. Keep the 2.5s failsafe in sync with CSS delays. The dek delay (0.35s) plus the stagger cap (0.42s) plus 0.8s stay inside it. A longer stagger would break that, so leave a comment in the CSS.
