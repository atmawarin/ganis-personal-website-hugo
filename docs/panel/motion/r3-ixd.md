SCORE: 8.5/10
SIGN-OFF: yes

## Loop-2 nice-to-haves
1. Failsafe 2.5s: done (1.2s, and above-the-fold is now CSS, so no JS wait).
2. Stagger `--d` persisting: not taken, accepted (no hover touches those properties).
3. Hover roll on tap-focus: unchanged, acceptable.

## Tests (CDP, port 9363, Chrome headless, 1280 and 375)
- Press during font wait (network throttled to 20kB/s, 1.5s latency): second press at 260ms cancels cleanly (transform none, 0 animations, face advances). No stuck `busy`; the next press animates normally.
- Burst of 14 presses at 5-700ms gaps: settles with 0 animations, fit true, no exceptions.
- Real Enter and Space key events advance the face (3 to 4 to 5 of 27).
- Back/forward, including back during the load animation: `html.motion` stays, no hidden or clipped title-page element, no animations stuck.
- CLS on home: 0 at 1280 and 375. Console clean.

## BLOCKERS
None that block sign-off. One real defect, small:

- **Hash jump `/#email-home` lands 20px too high.** `.subscribe` (`assets/css/main.css` line 346) is an arrival element with a 20px rise. The browser scrolls with the 18px translate still applied, then it settles. The input ends at top -20px, so 20px of the 47px field is above the viewport. With reduced motion it lands at 0. Change: add `scroll-margin-top: 96px;` to `.subscribe`. Re-test: top should be at least 0 after 2.5s.

## Nice-to-have
1. No visible link to `#email-home` exists in the layouts, so check where it is linked from.
