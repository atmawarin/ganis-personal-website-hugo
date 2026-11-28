# R2 review: PM seat

SCORE: 8/10
SIGN-OFF: yes

## Verdict
The page does jobs 1 and 2 well: one truth at a time is entertaining and sounds like Ganis. Exit is covered: `layouts/partials/footer.html` renders the Letters subscribe block on `/true/` (it is not home, articles or newsletter), right after the "That's all 199" line. The home teaser (3 items plus "196 more, one at a time") is a clean hook. Nothing is wrong enough to block.

## MUST-FIX
None.

## NICE-TO-HAVE
1. **Route back to essays at the end.** `layouts/true/list.html`, `.tail__end`: add a second link, `<a href="{{ "articles/" | relURL }}">Read the essays&nbsp;→</a>`, beside "Back to the top". Today the only exit before the footer is "up", which sends readers backward. This serves job 2 (second read).
2. **Length is acceptable but near the limit.** About 24,000px for 199 items works only because each step is a single, short truth and the counter shows progress. Risk is bounce around item 40 to 60. Cheap mitigation: a "skip to the end" link in `.tail__dek` (`<a href="#end">`, with `id="end"` on `.tail__end`) so a reader who wants the newsletter ask is never trapped. Do not shorten the list.
3. **Synetica route stays quiet, which is right.** The "Who" block in the footer already links Synetica. Do not add anything on `/true/`.
4. **Footer menu placement.** Weight 65, between "Favourite things" and "Colophon", is fine. No main-nav entry is correct: keep the page a find-by-scroll surprise from the home teaser.
5. **Mobile top screen (390-1-top.png)** is a large empty dark area below the dek until the first scroll. It is intended ("nothing shows before the list is scrolled into"), but a small "scroll" cue under the dek would help first-time mobile readers who may think the page is broken.
