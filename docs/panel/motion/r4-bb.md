SCORE: 8.5/10
SIGN-OFF: yes

## Loop-3 items
1. Keep the hover roll off body links and the Synetica link in Now: FIXED. `global.js` wraps only `.masthead__nav a` and `.block__h a`. No body link or Now link gets the roll.
2. Keep the frontispiece wipe and the name rise on the home page only: FIXED. Both hang off `.frontispiece` and `.titlepage__name`, which exist only on the home page. Inner pages get only the quieter title wipe, dek and filters rise. No hero entrance repeats.

## BLOCKERS
None.

## Notes
- Dark mode holds the identity. The frame `dark-settled` shows cream type on the warm near-black ground, the red accent kept, the same portrait and copy. Nothing reads as a brand shift.
- The home-only image preload is scoped with `.IsHome`. It adds no tracking and no third-party host. It is a performance gain with no reputational cost.
- The `:target` scroll-margin fix protects shared deep links (for example a link to a section sent to a client). They land where they should.
- BRIEF.md now states that it replaces the old "no fade-ins" rule and why. That record helps if someone asks later why the site moves.
- Tone check: the motion is slow and plain, with no bounce, parallax or looping effects. It still reads as type being set, not as an agency reel.
- Reduced motion shows everything, and blocked JS leaves content visible. A visitor on a weak connection or with an assistive setting sees the full page, so the first impression holds.
