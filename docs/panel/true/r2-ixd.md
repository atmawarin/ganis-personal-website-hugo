# Round 2: IxD seat, /true/

SCORE: 6/10
SIGN-OFF: no

Verdict: The scroll stage is solid for wheel, trackpad and arrow keys. Tested at 1280 and 390: 199 items, no skips at 40px steps, resize keeps the right item, the end line is reachable, deep links work. Two keyboard paths are broken: Tab lands on invisible links, and Space/PageDown jump about 7 items per press. Both are small fixes in global.js.

## MUST-FIX

### 1. Tab moves focus to hidden items and the focus ring is invisible
Tested: focus #true-1 link, press Tab 5 times. Focus reaches #true-5 and #true-6 while `.is-on` is still true-3. The page scrolls only to the browser's guess (sy 539 for item 6), so the focused link sits inside a clipped `.tail__no` with `opacity 0` text. Focusing `#true-50 a` directly shows item 48. A keyboard user sees nothing, and the focus ring is clipped away (WCAG 2.4.7 and 2.4.11).

Do not use `inert` or `tabindex=-1` on hidden items: that would remove 198 truths from the screen reader tree. Keep the links, and scroll the stage to the focused item.

File: `/Users/ganis/Code/ganis-personal-website-hugo/assets/js/global.js`, last block. Replace the `jump` function and add the focus handler:

```js
    // scroll position at which item k is the current one (sticky items are not at their flow position)
    const place = (k) => list.getBoundingClientRect().top + scrollY + parseFloat(getComputedStyle(list).paddingTop)
      + k * items[0].getBoundingClientRect().height - parseFloat(getComputedStyle(items[0]).top) + 2;
    const jump = () => {
      const m = /^#true-(\d+)$/.exec(location.hash);
      if (!m || !root.classList.contains("motion")) return;
      scrollTo({ top: place(Math.min(+m[1], items.length) - 1), behavior: "instant" });
    };
    // Tab (or any focus) on a hidden item: bring the stage to that item so it is shown and the focus ring is visible
    list.addEventListener("focusin", (e) => {
      const li = e.target.closest(".tail__item");
      if (!li || !list.closest(".tail--page") || !root.classList.contains("motion") || li.classList.contains("is-on")) return;
      scrollTo({ top: place(items.indexOf(li)), behavior: "instant" });
      update();
    });
```
(`jump` and `place` keep the existing hashchange listener and the `jump(); update();` calls below them.) Re-test: Tab from true-1, five presses, `.is-on` must equal the focused item each time.

### 2. Space and PageDown skip about 7 items per press
Tested at 800px high: six Space presses read 5, 12, 18, 25, 32, 39. Each item is 112px and a page scroll is 760px, so a keyboard reader sees 1 truth in 7. Arrow keys (40px) are fine, but Space and PageDown are the standard reading keys. Wheel and trackpad are fine.

File: same block, add after the `focusin` listener. It steps one item and falls back to native scroll at the first and last item:

```js
    addEventListener("keydown", (e) => {
      if (cur < 0 || !list.closest(".tail--page") || !root.classList.contains("motion")) return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input, textarea, select, button, summary, [contenteditable]")) return;
      const dir = e.key === "PageDown" || (e.key === " " && !e.shiftKey) ? 1 : e.key === "PageUp" || (e.key === " " && e.shiftKey) ? -1 : 0;
      const k = cur + dir;
      if (!dir || k < 0 || k >= items.length) return;
      e.preventDefault();
      scrollTo({ top: place(k), behavior: "instant" });
    });
```

## NICE-TO-HAVE

- **Skip link past the list.** Keyboard users now get 199 Tab stops. Add `<a class="skip" href="#end">Skip to the end</a>` before the `<ol>` and `id="end"` on `.tail__end`. Reuse the existing `.skip` style.
- **Last item holds too short.** At the end of the scroll, item 199 drifts up and off screen over the last 55svh of padding (it is at -513px at max scroll at 1280, -1046px at 390). The JS comment "past its end, the last one stays" is wrong. At 390 the end line is also off screen at max scroll (footer shows instead). Consider a smaller `padding-bottom` (about 30svh) so 199 and the end line are on screen together.
- **Touch fling.** A hard fling on 390 skips items (inherent to 112px steps). Acceptable. Optional: `scroll-snap-type: y proximity` scoped to `.tail--page` was not tested.
- **Screen reader.** Items are in the tree (`visibility: visible`, `opacity 0`), the list reads as an ordered list of 199, links say "Link to number N", and the counter is `aria-hidden`. Good. The reading order matches. No change needed.
- **Reduced motion and no-JS.** Not broken: the `html.motion` switch gates all of it, and the 1.2s failsafe in head.html removes it. The print block restores a flat list.
