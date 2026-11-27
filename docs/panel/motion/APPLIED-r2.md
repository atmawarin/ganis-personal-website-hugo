# Loop 2: what was applied, and the rulings

| Seat | Score | Sign-off | Must-fixes |
|---|---|---|---|
| SD | 7 | no | 2 |
| TY | 7.5 | no | 1 |
| IxD | 8.5 | yes | 0 |
| PM | 8 | yes | 2 |
| SEO | 8 | yes | 2 |
| BB | 8 | yes | 0 |
| V | 8 | no | 3 |

## The structural change (SEO must-fix 1, ruling: adopted in full)
Above the fold no longer waits for JS. The title page (slug, name, frontispiece wipe, caption, proof) and index-page heads (title, dek, filters) now animate with **pure CSS keyframes** behind `html.motion`, which the inline head script sets. `global.js` only handles arrivals further down (`.block__h`, `.featured__card`, `.specimen-row`, `.truths__list li`, `.spine`, `.now`, `.home-letters > *`). The `.lift` wrapper and the `:not(:has(> .lift)) { opacity: 0 }` rule are gone; index titles now use a `title-up` keyframe (clip-path wipe from the baseline plus a 0.3em rise).

## Each must-fix
| # | Seat | Must-fix | Applied as |
|---|---|---|---|
| 1 | SEO | h1/name hidden until deferred JS | CSS keyframes, above |
| 2 | SEO | failsafe 2500ms → 1200ms | `layouts/partials/head.html`, `1200` |
| 3 | SD | dek margin so "p" clears | `.title-block__dek` margin **44px** (SD asked 36px min; TY measured 44px clears the descender; ruling: 44px) |
| 4 | SD | dek rises 12px, not 32px | `rise-in` keyframe default `--rise: 12px` for dek and filters |
| 5 | PM | arrivals start before the viewport | `rootMargin: "0px 0px 8% 0px"` |
| 6 | PM | rows/truths rise 16px | `html.motion :is(.specimen-row, .truths__list li) { --rise: 16px; }`; default lowered to **20px** (also BB nice-to-have 1 and SD's "less AOS") |
| 7 | TY | rising ink crossed the caption | `.titlepage__name` clip-path `inset(-50% -50% 0 -50%)` |
| 8–10 | V | "forme", "ruling a galley", em dash in brief | comments rewritten; brief title uses a colon |

## Nice-to-haves taken
- TY: press starts `document.fonts.load()` for the next face; after the 200ms drop it waits at most 300ms more.
- PM: stagger cap lowered to `min(k, 5) * 0.07` (max 0.35s).
- Index order: title, then dek at 0.2s, then filters at 0.3s, so the list never arrives before its controls.

## Not taken, with reason
- SD: drop the name clip after the rise. TY measured every face clears the mask by ≥47px; the clip is needed for the press animation.
- SEO: image preload tag. The IMG already has `fetchpriority="high"` and LCP measured 316–400ms.
- IxD: clear `--d` after arrival. It only feeds arrival transitions; no hover uses those properties.

## Re-test after applying
`docs/panel/motion/motion-test.mjs`: home, /articles/, /running/, /reading/, /about/ at 1280 and 375 with no issues; reduced motion shows everything at once; with `global.js` blocked the name and titles are visible without JS and the failsafe clears motion at 1.2s; 12-press burst settles with 0 animations; no console errors; `hugo --gc --minify` builds. Fresh frames are in `screens/` (overwritten).
