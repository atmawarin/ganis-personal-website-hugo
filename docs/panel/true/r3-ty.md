# Loop 3: TY seat (verify)

SCORE: 9/10
SIGN-OFF: yes

FIXED
- Item 12 (was 14) now renders with correct curly quotes: 'total failure.' opens with a left quote and closes with a right quote.
- `.tail--page .tail__dek { text-wrap: balance }` is present. Dek reads "193 so far."

NOT FIXED
- None.

Checked: all 193 rendered items. No straight quotes remain. All 40 single-quote openers are left quotes, apostrophes are right quotes, ellipses are real ellipsis characters. No hyphen-as-dash.

BLOCKERs: none.

Nice-to-have (unchanged): `.tail__year` 0.72rem is small; `.tail__dek` could take lining-nums.
