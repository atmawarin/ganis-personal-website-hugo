# Engagement loops, 25 December 2026

**Outcome:** three reviewers who did not know which site was new each used both. All three chose the new one.

| Reviewer (role-played by an agent) | Before | After |
|---|---|---|
| Product manager in Jakarta, on a phone | 5 | **7.5** |
| Designer and keyboard hobbyist, on a laptop | 6 | **8** |
| Magazine editor, sceptical of clever websites | 5 | **7.5** |

| Page | Phone visitor | Hobbyist | Editor |
|---|---|---|---|
| Seventy-One Keyboards | 5 → 8 | 5 → 8 | 4 → 8 |
| Reading | 6 → 7 | 6 → 8 | 5 → 7 |
| Running | 6 → 8 | 6 → 8 | 6 → 8 |
| True | 4 → 8 | 6 → 7 | 4 → 8 |
| End of an essay | 6 → 7 | | 5 → 7 |
| Topic page | 3 → 8 | | |
| Favourite things | | | 5 → 5 |
| Colophon | | 7 → 7 | |
| Home | 6 → 6 | 7 → 8 | 7 → 7 |
| About, bottom | | | 6 → 5 |

The editor marked About down for a "Pause menu" line that is on both versions. Loops 7 to 9 came after these scores and have not been scored.

## The loops
1. **Keyboards.** Read all 71 rows from the shared Airtable view: 66 gone, 5 kept, 70 with a photo. Added them after the essay as a plain list; search and two filters appear when JavaScript is on. No price, and no lender's name except Tsara, whom the essay already names.
2. **Reading.** A click only stamped "Read" because everything else was already in the row. Closed rows now show one line. Opening one shows his stars, his own sentence about the book from an essay with a link, and other books by the author. 11 books had no line; each now has one.
3. **Running.** Years and races drawn to one scale. The race line goes wavy where he wrote that it went wrong. The 2021 gap between his journal (1,123 km) and the log (944 km) is shown, not hidden.
4. **True.** The first screen was empty. It now says what the page is, shows the first truth, and offers "Pick one for me", a plain list and a year index. 32 truths link to the longer version. Found on the way: every link to a single truth landed on number 193. Fixed.
5. **Coherence.** Topic pages listed no essays: wrong template, fixed. Each essay ends with one chosen next essay in the same language, and the books it mentions. The mobile menu fits on one line and includes True. Every other page ends with one "Next".
6. **Technical base.** Descriptions on all 46 files. Two dead links fixed. Image sizes set, so pages move less. Contrast fixed in 9 essay themes. A GitHub check for the build, links, data and keyboard count.
7. **After the reviews.** Removed the stock verdicts the editor called machine-made. Fixed a label under the stamp, a book that seemed to link to itself, and keycaps covering the keyboards subtitle. On a phone, the keyboards start with 12 and the shelf is 36% shorter.
8. **Favourite things and Home.** Three equal cards. The Bringhurst entry had *Waking Life*'s text, picture and link. Essay numbers show on Home again.

9. **A fourth visitor, final build only** (no comparison). Keyboards 9, True, Running, Writing and essays 8, Home and Colophon 7, Reading and Favourite things 6, Questions & ideas 5. Fixed afterwards: "Show my favourites" now shows only the favourites and says how many; phones show whole covers instead of half; the plain list of truths is a third shorter; Indonesian essays end in Indonesian. Not changed: essays keep their own paper colour in dark mode, on purpose.

## Measured
| | Before | After |
|---|---|---|
| Accessibility problems (axe, 25 essays, light / dark) | 9 / 12 essays | 0 / 0 |
| Accessibility problems (axe, 15 page types) | 2 pages | 0 |
| *Sales Essentials* on a phone, first load, without fonts | 5.5 MB | 0.55 MB |
| *Mr. Krabs* | 696 KB | 229 KB |
| The whole shelf, scrolled | 4.0 MB | 1.8 MB |
| Shelf length on a phone | 26,777 px | 17,006 px |

## Still weak
- **Mr. Krabs** still jumps on a phone when its font loads (layout shift about 0.2, as before).
- **Book quotes** are not checked against the books. Several read like quotes from the internet; see the pull request.
- **Questions & ideas** still has its old, rough English. It was not in the brief.
- **True** is still one very long page.
- The full seven-seat panel in `.claude/skills/design-panel` was not run. The brief asked for three outside reviewers instead.

Before and after pictures: `screens/`. Lines to approve: `APPROVAL.md`.
