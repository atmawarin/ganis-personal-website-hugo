SCORE: 8/10
SIGN-OFF: yes

## Verdict
The motion serves the four jobs. The name-setter stays the hero: "Ganis" has finished rising by 700ms while the photo wipe is still opening, so the eye lands on the name first. Nothing job-critical is hidden above the fold. The first essay cards and the Letters form sit below the 800px fold and reveal once, in under 1.3s, as the reader scrolls to them. The form is never delayed by a load timer. The failsafe, reduced-motion path and print path protect against lost signups. The remaining risk is small: long lists rise 32px and start fading only after they are 6% inside the viewport, so a fast scroller sees blanks.

## MUST-FIX
1. `assets/js/global.js`, the `arrive` IntersectionObserver options: change `rootMargin: "0px 0px -6% 0px"` to `"0px 0px 8% 0px"`. Content then starts arriving just before it enters the viewport and a brisk scroll never shows an empty page. Cards and the Letters form are then already visible on arrival.
2. `assets/css/main.css`, in the "arrivals" block: add `html.motion :is(.specimen-row, .truths__list li, .filters) { --rise: 16px; }` after the existing `--rise: 12px` rule. A 32px jump per row on a list of 8 to 30 essays slows scanning. Keep 32px on `.featured__card`, `.now` and `.home-letters > *`.

## NICE-TO-HAVE
1. `assets/js/global.js`: cap the stagger at `Math.min(k, 4) * 0.07` instead of 6. The last row on a long index no longer waits 0.42s plus 0.8s.
2. `assets/css/main.css`: `.frontispiece img` rises 40px as well as wiping. Drop the `translate` so only the wipe moves beside the name. This keeps one big mover, the name, on the title page.
3. Add a Netlify preview check on a throttled mobile profile, since Indonesian 4G may push `global.js` past the 2.5s failsafe. Confirm nothing flashes when the class is removed late.
