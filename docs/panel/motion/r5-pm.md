SCORE: 9/10
SIGN-OFF: yes

## Item status
2. Throttled phone run (375px, 4x CPU, 150ms latency, about 200KB/s): FIXED in the harness. Whole home page settles, 37 elements, nothing stuck, hidden or shifted. `throttled-0600ms.png` shows the name mid-rise with content coming in; `throttled-3000ms.png` shows the fully settled page with the name, caption, "See all 27" and Start here card all visible.

## BLOCKERS
none

## Note
- Four jobs hold: the name and wipes entertain, arrivals never delay reading, the newsletter and Synetica routes are untouched, the second read is a page that loads fast and settles clean.
- The throttled run is local, not on the Netlify preview. That is a small gap, not a blocker. Glance at the PR preview on a real phone once.
