# Dictation season: PRD

Draft 1, 1 Dec 2026. Status: for the owner's review. Nothing is built yet.

This is the plan for the weekly dictations of December 2026 and January 2027. It lives beside
the November game and replaces nothing in it. `../prd.md` stays the source of truth for the
November game; where the two disagree about the season, this file wins.

## 0. Summary

Gilad has five dictations of ten words each between 13 Dec and 24 Jan. The teacher says a word
in English; he writes it in English and writes its Hebrew meaning.

The season is a second, smaller game in this repo, in `dictation/`. It does one thing: it takes
each word from new to spelled from memory, on screen, with the same Leitner rules as November.
When a list is done on screen, and only then, it moves to paper: three or four short dictations
at the table in the teacher's format. Paper and screen stay separate, and paper never changes
anything in the game except opening a seal.

The schedule was checked with a model (`model.py`, §5). It works if lists open well before
their week, and list 1 is the tight one: every day the first sitting slips costs it.

## 1. What changed since November

| | November game | Dictation season |
|---|---|---|
| The test | One test, seven tasks, mostly reading and choosing | Five dictations: spelling and meaning, from hearing |
| The skill | Recognise, choose, sort | Produce every letter |
| Rhythm | Twelve days to one date | A list a week, with old lists kept warm |
| Input | Tiles and choices, no keyboard | Typed letters, on the game's own keyboard |
| Paper | Printed tests, its own sitting | Printed dictations, only after the screen work is done |

November's result was 92. The points lost were on the negative of *to be*, which the game
held as cards but he met too rarely. That matters here only for the 3 Jan test (§10, Q6).

## 2. Goals

1. On the eve of each dictation, at least nine of its ten words are ready on screen (§4.5) and
   the paper sittings have been held.
2. A screen sitting takes about six minutes and never more than about ten.
3. On 3 Jan, the words of lists 1 and 2 are still in Box 3 or higher.
4. He opens it without being asked. The pull is the game itself, with no new prizes.

Not in this plan: grammar, reading comprehension, and preparation for the 3 Jan test, whose
content is not known yet. The November game stays as it is and stays playable.

## 3. Calendar and words

All five dictations are on Sundays. The sheet marks 3 Jan as a test, with no words.

| List | Screen opens | Paper, at the earliest | Dictation |
|---|---|---|---|
| 1 | the day M1 ships (§11) | when done on screen | Sun 13 Dec |
| 2 | three days after list 1 | when done on screen | Sun 20 Dec |
| 3 | Mon 21 Dec | Mon 4 Jan | Sun 10 Jan |
| 4 | Mon 21 Dec | Mon 11 Jan | Sun 17 Jan |
| 5 | Mon 21 Dec | Mon 18 Jan | Sun 24 Jan |

Lists 3 to 5 do their screen work in the three weeks between 20 Dec and 10 Jan, five new words
a sitting. Their own weeks are then paper weeks. A list's paper never starts more than six days
before its dictation, so the last look is fresh.

The words, with the Hebrew as read from the handwriting on the sheet. **The owner checks this
table before M1** (§10, Q2). Where two meanings are given, the game accepts and shows both.

| List | Words |
|---|---|
| 1 | call (לקרוא, להתקשר) · celebrate (לחגוג) · clean (לנקות, נקי) · clothes (בגדים) · get (לקבל) · home (בית) · rice (אורז) · supper (ארוחת ערב) · throw (לזרוק) · visit (לבקר) |
| 2 | everyone (כולם) · fall (ליפול, סתיו) · flag (דגל) · guess (לנחש) · kind of (סוג של) · many (הרבה) · outside (בחוץ) · inside (בפנים) · parents (הורים) · pull (למשוך) |
| 3 | spoon (כף) · weekend (סוף שבוע) · cupboard (ארון) · dining room (חדר אוכל) · kitchen (מטבח) · living room (סלון) · bathroom (חדר אמבטיה) · mirror (מראה) · roof (גג) · shower (מקלחת) |
| 4 | wood (עץ) · artist (אמן) · castle (טירה) · forest (יער) · lunch (ארוחת צהריים) · paint (לצבוע) · rich (עשיר) · thing (דבר) · poor (עני) · afternoon (אחר הצהריים) |
| 5 | pick up (להרים) · river (נהר) · town (עיר) · until (עד) · work (לעבוד, עבודה) · breakfast (ארוחת בוקר) · cousin (בן דוד) · evening (ערב) · sometimes (לפעמים) · think (לחשוב) |

Each word also carries its syllables (`cel·e·brate`), its trap (the letters that are easy to
get wrong: the `th` and silent `e` of `clothes`), and its parts if it is built from smaller
words (`bath` + `room`). Eleven of the fifty are built that way.

## 4. Learning design

### 4.1 A new word: the intro ladder

A word's first meeting is four steps, once, about 75 seconds. Help drops at each step. These
steps are teaching and move no box.

1. **Meet.** He sees and hears the word, with its Hebrew, its syllables and its trap lit up.
2. **Build.** He puts it together from syllable tiles (letter tiles for a one-syllable word).
3. **Fill the trap.** The word is shown with the trap letters missing. He types them.
4. **Look, hide, type.** The word is shown, then hidden, and he types all of it.

After the ladder the word's two cards enter Box 1, and he meets each once later in the same
sitting, after the other new words.

### 4.2 Two cards per word

| Card | He gets | He does | Why |
|---|---|---|---|
| Spell | Hears the word (he can replay it) | Types it | The dictation's first half |
| Meaning | Hears and sees the word | Picks the Hebrew from four | The dictation's second half |

- The four Hebrew choices come from the same list, so they are all plausible.
- Hebrew is picked on screen and written by hand on paper. Typing Hebrew would mean changing
  keyboards inside one word.
- A third card (Hebrew → type the English) was weighed and left out: the dictation does not ask
  for it and it does not fit the ten minutes.

### 4.3 The Leitner rules

November's rules, unchanged:

- Boxes count **sittings**, not dates. A missed day delays things and breaks nothing.
- Right: the card goes **up one box**, at most once a day.
- Wrong: the card goes **down one box**. He meets it again at the end of the same sitting, with
  the trap letters given, and that second try moves nothing.
- **Marking is strict.** One wrong letter is a miss. Capitals do not count; the space in a
  two-word item (`kind of`) does. The feedback shows his letters under the word's and marks the
  spot.
- Free practice never moves a card, so a box always means "recalled after a gap".

Two additions for a season that runs eight weeks:

- **Six boxes.** The gaps are 1, 1, 2, 3, 7 and 14 sittings. Boxes 1 to 4 are November's short
  gaps and carry a list to its dictation. Boxes 5 and 6 keep it alive afterwards. Box 6 stays in
  rotation until the season ends.
- **Ready means Box 3**, as "mastered" did in November: two right recalls on different days.

### 4.4 A sitting on screen

1. Up to five new words, each through the intro ladder.
2. The cards that are due. Lists not yet done come first, the nearest dictation first; inside
   a list, the highest box first.
3. The misses again.

A sitting takes no new card after ten minutes. Cards left over stay due and come first
tomorrow. There is one sitting a day, he does it alone, and nothing in it is timed or shows a
clock.

### 4.5 Done on screen

A list is **done on screen** when nine of its ten words have had both cards in Box 3. This is
the gate to paper.

- Nine, not ten: with ten, one word that keeps slipping holds the whole list, and paper rarely
  fits before Sunday (§5).
- The tenth word goes to §4.7 and stays in the boxes. It is still on every paper page, because
  the dictation has all ten.
- Done is not the end: the list's cards carry on in the boxes at their gaps.

### 4.6 Paper sittings

Three or four per list, one a day at most, at the table with a parent, between the day the
list is done on screen and the eve of the dictation. Paper changes no box. The only thing it
gives the game is a seal (§6).

Each sitting is one printed page in the teacher's shape (numbered lines, an English column and
a Hebrew column) and a parent's page with the words in order and the key.

| Sitting | What happens |
|---|---|
| P1 | The parent reads the ten words in a mixed order. He writes each in English and Hebrew, then checks his page against the key himself. For each word that got away: look, cover, write it once from memory. |
| P2 | The same in a new order, with three words from older lists added. |
| P3 | They swap. He reads the words; the parent writes and slips on three of them (the parent's page says which and how). He marks the parent's page and writes those three correctly. |
| P4 | The dress rehearsal on Saturday: the teacher's format exactly and nothing else. |

If fewer days are left than sittings, the order of priority is P1, P4, P2, P3.

### 4.7 A word that keeps slipping

A card missed four times, or the tenth word of a list that is otherwise done, goes to the
parent's screen. Parent and child make up a memory trick for it together (a picture, a silly
sentence, a way of saying it). The game stores the trick and shows it whenever that word is
missed. This is his own trick, in his own words.

### 4.8 After a dictation

The list's cards keep moving through Boxes 4, 5 and 6, so a few old words turn up in most
sittings. P2 pages carry three old words as well. Nothing else is asked of an old list.

## 5. The math

`model.py` plays the season's screen sittings 2,000 times with the rules of §4 and the calendar
of §3. Run it with `python3 dictation/model.py`.

### 5.1 What it assumes

- One missed day in seven.
- A new word costs 75 seconds, a spell card 20, a meaning card 6, a retry 15.
- The chance he types a word right: 70% in Boxes 1 and 2, then 80%, 88%, 92%, 95%. For
  the meaning card: 80% rising to 98%. **These are guesses** (§5.3).
- Paper is left out. It moves no box, so whatever it adds comes on top.

### 5.2 What it shows

With the middle guess:

| List 1 opens | List 1: room for 3 paper sittings | Room for 4 | List 2: room for 3 | Expected score, list 1 | Lists 3 to 5 |
|---|---|---|---|---|---|
| Wed 2 Dec | 61% | 43% | 87% | 87% | room for 4 in 99 to 100% of runs; 91 to 94% |
| Thu 3 Dec | 42% | 23% | 79% | 86% | the same |
| Fri 4 Dec | 24% | 8% | 67% | 85% | the same |
| Sat 5 Dec | 8% | 1% | 47% | 83% | the same |

- "Expected score" is the share of the ten words he would spell right, from the screen work
  alone.
- Sittings average 6.1 to 6.4 minutes and never pass 10.6.
- **Lists 3 to 5 are safe** because they open on 21 Dec. Opening each list only in its own week
  was tested and fails: paper almost never fits.
- **List 1 is tight whatever we do.** It has under two weeks, and Box 3 needs two right recalls
  on different days. Each day the first sitting slips costs about 18 points of room.

### 5.3 The weak point

His real accuracy moves these numbers more than any rule does. If every answer is 10 points
worse than the guess, list 1 has room for three paper sittings in 9% of runs (opening 3 Dec)
and the expected score drops to about 73%. If 10 points better: 81% and 97%.

So the guesses are replaced by his own numbers as soon as there are any: from his November
save if the owner can export it, and from the first week of the season in any case (§11, M4).

## 6. Game design

He is not a new player. November's novelty and loot will pull less each week, and the
Octalysis reference is clear that this phase has to run on the activity itself. So the season
adds no new prize and no new currency.

| Drive | In the season | Guardrail |
|---|---|---|
| Meaning | The same posture as November: the words are hiding and he is coming for them. To spell a word is to know its true name; the trap letters are where it hides. | Copy never mentions his level, his pace or a weakness |
| Progress | A ladder per word (the box names of his skin), a territory per list, a flag when a list is done on screen | Progress only from recall after a gap |
| Creativity | Building from tiles; his own memory tricks (§4.7) | Real choices only |
| Ownership | His hero, his pets and his collection come with him (§8). Each list's words join the shelf. | The November save is read, never written |
| Social | The parent is the dictation voice on paper. Once per list they swap (P3). | Never compare him to classmates |
| Scarcity | One sitting a day. Lists 3 to 5 can be seen on the map before they open. | The cap protects the spacing |
| Curiosity | The mystery box after a finished sitting, as in November. A territory done on screen gives a sure rare drop. | Loot never touches a card |
| Loss | A streak with one free freeze a week. A miss is one box down. | No lives, no timers |

**Territories, seals and the boss.** Each list is a territory in a new region of his skin's
map. Done on screen raises its flag. Each paper sitting ends with a secret phrase from the
parent's page, which opens one of the territory's seals, as in November. The Sunday dictation
is the boss, and it happens at school: the game has no boss fight of its own.

**Proposed, not yet agreed (§10, Q5):** one story in his world, told in five parts, each using
that list's words and ending on a cliffhanger. It would be read one paragraph at a time, with
no read-aloud, after the cards.

## 7. Screen and paper design

- **The game's own keyboard.** The letters are drawn by the game, in the usual keyboard layout,
  with a space and a delete key. The iPad keyboard would offer corrections and word
  suggestions, which would spell for him, and it covers half the screen.
- **One word at a time.** A slot per letter, the listen button always in reach, nothing else on
  the screen.
- **Calm feedback.** A right answer moves on quietly. The fuss is kept for a word reaching the
  top box and for a flag.
- **His skin.** Colours, box names and icons come from the skin he chose in November. No cream
  cards and pill buttons.
- **Reading-friendly type**, as in `../prd.md` §9.1: wide open letters, generous spacing, no
  italics and no capitals-only text.
- **Hebrew interface, English words.** The interface runs right to left; every English word and
  slot runs left to right.
- **Paper looks like the teacher's page**, not like the game, and fits one A4 sheet.

## 8. Product

- **Where it lives.** `dictation/` in this repo: its own `index.html`, `app.js`, `content.js`,
  `styles.css`, and `paper.html` with `papers.js`. Vanilla JS, no build step, as before. The
  pieces it needs from November (speech, the box arithmetic, the skin's look) are copied in.
  No November file is changed, except one link on November's home screen that opens the season
  (§10, Q9).
- **Same address, new save.** The season is published on the same site, so it can read the
  November save (`hey1-game-v1`) for his hero's name, skin, worn items and collection. It never
  writes to it. Its own save is a new key.
- **Audio.** The device's English voice, as in November, with the same slowed rate.
- **Parent's screen.** What is due, which words keep slipping, the memory tricks, and a place
  to note Sunday's real result. Solo comes first, as in November.
- **A test page** that seeds sample saves, for local addresses only, as `../test.html` does.

## 9. Rules carried over

All of `../CLAUDE.md` holds. The ones that shape this plan:

- Kid-facing copy never mentions his level or a weakness. Humour is aimed at the words.
- Nothing rewards speed, and nothing is said to him about pace.
- Paper and the game are separate. The game is screen only and never asks for a pen.
- No publisher or teacher material in the repo beyond the word list itself. All sentences and
  stories are our own.
- Deployment is manual and is the owner's. Work goes on branches.

## 10. Open questions

Each has a recommendation, which stands unless the owner says otherwise.

| # | Question | Recommendation |
|---|---|---|
| Q1 | List 1 may be done on screen with fewer than three days left. What then? | Hold as many paper sittings as fit, in the order P1, P4, P2, P3. The gate stays as it is. |
| Q2 | Is the Hebrew in §3 right? | The owner checks it before M1. The words with two meanings need the most care: call, clean, fall, work. |
| Q3 | Should Sunday's real result be in the game? | Only on the parent's screen, as a note. It is the best check of the model. Nothing about it is shown to him. |
| Q4 | Memory tricks need a parent for a few minutes. Does that fit the week? | Yes, at the start of a paper sitting. |
| Q5 | The five-part story: in or out, and in which world? | In, at M3, if he still likes Roblox and Minecraft. Out if the sittings run long. |
| Q6 | What is on the 3 Jan test? | Unknown. When the teacher says, decide then. If it is a unit test, the first thing to add is practice on the negative of *to be*. |
| Q7 | Can the owner export his November save? | If yes, the model's guesses are replaced before list 2 opens. |
| Q8 | Does he play every day, Saturdays included? | The model assumes six sittings a week. Fewer than that, and list 1 and 2 need the Q1 rule. |
| Q9 | How does he get in: a link from November's home screen, or a second home-screen icon? | The link. One icon is easier for him. |

## 11. Build plan

Test-facing work first. Each milestone is a pull request; the owner publishes.

| | What | When |
|---|---|---|
| M1 | The screen loop: intro ladder, the two cards, the six boxes, the sitting with its cap, the game's keyboard, speech, his skin's colours, the save, lists 1 and 2 with syllables and traps, the test page. **List 1 opens the day this is published.** | As soon as this plan is agreed |
| M2 | Paper: the four pages and the parent's pages for lists 1 and 2, the done-on-screen gate, seals, the parent's screen, memory tricks. | Before list 1 is done on screen, about 8 Dec |
| M3 | The region on the map, flags, the mystery box and streak, the hero and collection from November, lists 3 to 5 and their paper, free practice, the story if agreed. | Before 21 Dec |
| M4 | The model rerun on his own numbers; the gaps or the gate adjusted if they need it; the 3 Jan decision. | When a week of sittings exists |
