SCORE: 7/10
SIGN-OFF: no

## Verdict
This reads as print craft, not AOS, and I withdraw the kickoff objection. The reasons: one curve, a baseline mask for type, a rule that is drawn before the words land on it, spines growing from the plank, and the hover roll. None of these is a stock fade. The weak point is the generic layer: the 32px fade-up on rows, cards and the dek is the AOS move, and it is where the page looks like a template. It also causes the one real defect, which is the "p" in *Specimens* colliding with the dek. That defect was "known" before this change; the motion now makes it more visible, so it blocks sign-off. Fix it and I sign.

## MUST-FIX
1. **Title descender collides with dek.** File `assets/css/main.css`, line 273, `.title-block__dek`: change `margin: 20px 0 0` to `margin: 0.45em 0 0`, then raise the dek's top margin only if the title is smaller than the 4.5rem display size. A fixed 36px minimum is acceptable: `margin: max(36px, 0.35em) 0 0`. In the settled frame the "p" tail sits on the dek's first line; in the 300ms frame the dek is mid-rise and cuts through the title.
2. **Dek must not rise through the title.** File `assets/css/main.css`, line 854 (new rule): add `html.motion .title-block__dek { --rise: 12px; }` and keep the 0.35s delay. A 32px rise on a text block directly under a masked title makes the dek look like it is crossing the line, not being set under it.

## NICE-TO-HAVE
1. **Replace uniform fade-up on specimen rows with a rule-first arrival.** Draw each row's top hairline (scaleX 0 to 1, `--t-wipe`) and rise the content 12px, as already done for `.block__h`. Rows that are lists, not cards, then read as ruled galley lines, not template tiles. Keep the 32px rise for `.featured__card` only.
2. **Name mask is permanent.** `html.motion .titlepage__name { clip-path: inset(-50% -50% -10% -50%) }` stays on after load and can shave descenders on switcher faces with deep tails. Remove it after the rise: on `transitionend` of `.namesetter`, set `clip-path: none` on the name.
3. **Dark mode not captured.** Run `motion-test.mjs` once with `colorScheme: dark` and look at the red roll copy against `--paper` dark; I expect it to hold, since it uses `var(--red)`, but I have not seen it.
