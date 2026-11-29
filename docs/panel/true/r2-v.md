# r2-v: Voice (V seat), loop 2 review of /true/

**SCORE 7/10** · **SIGN-OFF: no** (yes once the MUST-FIX list is applied and Ganis confirms the open facts)

**Verdict.** The voice is strong and mostly sourced. Most entries quote the vault faithfully, end on a quiet turn, and contain no em dashes or en dashes (checked by script: 0 in 199). The page copy is clean. Problems: one inverted fact (#1), one wrong year (#11), a handful of unsourced claims (#6, #7, #12, #172), hindsight in dated entries (#133), and tics repeated too often (the "I didn't list them / I didn't need to" tag, "less X than Y", a few LLM-sounding closers).

## MUST-FIX (item = 1-based position in `truths`)

1. **#1 "At parties I'm a chicken..."** The vault line (and the previous list) says lion at **ping-pong**. Mario Kart appears only as a family ritual with Zen, Zia and Gita. Replace "At Mario Kart I'm a lion." with **"At ping-pong I'm a lion."**
2. **#11 "Every legal document I've seen at an Indonesian notary..."** Wrong year. The source note (`how-do-the-typograpy-in-notary.md`) is dated 2022-07-14. Change `y: 2013` to **`y: 2022`**.
3. **#12 "I once wrote that my pen and notebook could do anything..."** "Stir coffee and stab a man in the eye" and "It was a product review" have no source in the vault or in the mined file. Either Ganis confirms it, or **cut**.
4. **#7 "If I'm ever in a coma..."** "He has forty albums" is not in any source (Niklas Åman is only a name in the 2020 and 2021 annual reviews). Replace with: **"If I'm ever in a coma, please play me Niklas Åman. Either I'll wake up before the last album, or I'll finally have the time to hear them all."** (still needs Ganis to confirm the back catalogue is long).
5. **#6 "I've finished two marathons..."** The 5-hour and 12-hour times have no source. The 2021 annual review lists only "First marathon". The ending "Fingers crossed. It's just, yeah, yikes." is flat. If Ganis confirms the times, replace with: **"I've finished two marathons. One took five hours. The other took twelve, which is a full working day. I don't plan on a third."** If he cannot confirm, replace with: **"I've finished two marathons and I don't plan on a third."**
6. **#133 "A rule from 2022: no coffee after 10 AM..."** Dated 2022 but cites a 2025 rule. Hindsight breaks the dated-entry rule. Replace with: **"A rule from 2022: no coffee after 10 AM, because it isn't worth destroying my sleep. The rule is still in force, in the sense that it exists."**
7. **#172 "Thank you, Efek Rumah Kaca..."** "I admitted it on this website a year later" is not sourced. Replace the last sentence with: **"I'm really bad at remembering names."** (full line: "...Thank you Adrian, Cholil and... some other guy I can't remember. I'm really bad at remembering names.")
8. **#173 "My body remembers..."** Repeats the premise of #25 (21 km with no preparation). Keep one. Recommend **cut #173** and keep #25.
9. **#74 "Before the half marathon at the foot of Merapi..."** Third use of the "I didn't ... I didn't need to" tag (also #44, #102). Replace the ending with: **"...and somehow felt a little superior. To whom, the entry doesn't say."**
10. **#102 "I'm grateful I was blessed with no fear of ghosts..."** Same tag. Replace the ending with: **"...opens up a lot of opportunities. The ghosts have not commented."**
11. **#78 "I'm grateful to the inventor of air conditioning..."** This is the third "less X than Y" (with #6 and #15). Replace the last sentence with: **"In Yogyakarta it's closer to armour."** After fix 5, #6 no longer has the pattern, so only #15 keeps it.
12. **#38 "I really enjoy the ping pong table..."** "The 'almost' is carrying a lot" is a stock LLM phrase. Replace with: **"The 'almost' would not survive cross-examination."**
13. **#84 "Wes Anderson's films are usually very slow..."** "says more about me than about the films" is a stock closer, as is #46 "says a lot about what I expect from cities". Replace #84's last sentence with: **"I can't tell you the plots, but I can tell you the colours."** Keep #46 (it is specific enough).
14. **#157 "Once you're past 30..."** The "It isn't a complaint. It's a calendar." pattern ("not X, it's Y") is an AI tell. Replace with: **"It isn't a complaint. I just read the calendar."**
15. **#175 "The square in front of the palace..."** "long before anyone charged for it" is an invented aside. Replace the last sentence with: **"It has been minimalist for centuries."**
16. **#174 "People in Yogyakarta are quick to forgive you for clipping them in traffic..."** The ending "I wouldn't test both on the same day" reads as a filler tag, and the religion claim is the only unsourced social generalisation on the page. **Cut** (a private-person and religion risk for BB to rule on as well).
17. **#190 "Breakfast, some news that Liverpool had lost again..."** "Some mornings build themselves" is flat. Replace with: **"Breakfast, some news that Liverpool had lost again (yay!), and a cup of coffee. I did nothing to earn it."**

## Page copy (`layouts/true/list.html`, `layouts/index.html` teaser, `content/true/_index.md`)

- **`content/true/_index.md` description** says "journals kept since 2011". The 2011 entries (#9, #10) come from an essay dated 2011-03-23, and the journals in the vault begin in 2019. Replace with: **"Small true things about one person in Yogyakarta, taken from essays and journals written since 2011 and shown one at a time."** (`description` may be rewritten under the front-matter rule.)
- The dek "199 so far. Keep scrolling and they come to you." is fine and under 100 characters. The slug "One at a time", the h1 "Things that are true", the teaser "You kept scrolling, so here are three." and "196 more, one at a time" are in sentence case with no em dashes.

## Rhythm note (not a blocker)

Items 76 to 118 are about 30 entries that open "I'm grateful...", so the middle of the stage feels like one voice repeating. After the fixes, the applier should lead items 90, 94, 95, 105 and 109 with a different opening word (for example "A reliable printer...", "Our roof hasn't flown off yet...") or cut #116 ("How amazing was that? I'll admit the outdoors is bigger.", flat) to break the run.

## Facts only Ganis can confirm

- #3 "dropped out of college twice": no source found.
- #2 the two ratings, 10 and 6: no source found (assumed from the old list).
- #6 marathon times (5 h and 12 h) and that there are two. The 2021 annual review says "First marathon", and #62 is dated 2020 but mentions "a day before Marathon" (the 2020 goal was to run a first marathon), so the **year of #62 may be wrong**.
- #7 the album count for Niklas Åman.
- #8 vs #50 vs #140: Malang at age two (2013 essay), Papua in 1998, "moved from Papua to Malang" in 2001. Plausible, but he must confirm he went back to Papua in between.
- #107 Dragon Ball at three in Jakarta (source says "When I was 3!!"), against #8 where he lived in Malang from age two.
- #12 the pen and notebook line.
- #112 "I was 36" in 2021 and #125 "I'm 38" in 2022 (consistent only if his birthday falls late in the year).
- #173 the 2024 Volcano Run 21 km (source file not located; ignore if #173 is cut).
- #199 dated 2026 (source is the 2026 weekly notes; confirm he wants it public).
- #1 the Mario Kart claim is replaced by ping-pong, so no confirmation is needed after fix 1.

## Verified against sources (no change)

#8 (KM Rinjani, 2013 essay), #9 and #10 (2011 essay), #13 (2017-10-26), #14 ("Gagal total"), #15 and #16 (2018 list), #17, #18 (2019-07-16, 93 percent, three alarms), #47, #50 (12,500 per hour, Davor Suker), #51, #52, #87 (179 runs, 821 km, 68 runs, 245 km), #107, #119, #128 (September 2022), #140, #179, #188, #195 to #199 area (2025 daily notes).
