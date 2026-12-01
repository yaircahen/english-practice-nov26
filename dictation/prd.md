# Dictation season: PRD

Version 1, 1 Dec 2026. Agreed by the owner. M1 is built (§11); M2 to M4 are not.

This is the plan for the weekly dictations of December 2026 and January 2027. The November
journey is finished and retired: he no longer sees it. `../prd.md` stays as the record of the
November game; this file is the source of truth for what he plays now.

## 0. Summary

Gilad has five dictations of ten words each between 13 Dec and 24 Jan. The teacher says a word
in English; he writes it in English and writes its Hebrew meaning.

The season is a new, smaller game in this repo, in `dictation/`, set in a **new domain, a deep-sea expedition** (§6.3). He
leaves the November world behind and chooses a few things to take with him (§6.1). The game
does one thing: it takes each word from new to spelled from memory, on screen, with the same
Leitner rules as November. A sitting is a dive, and spelling a word right lights it up and shows
what was hiding it (§6.2).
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
| World | Three skins, one map | One new domain, the deep sea. The old world is not shown again |

November's result was 92. The points lost were on the negative of *to be*, which the game
held as cards but he met too rarely. That matters here only for the 3 Jan test (§10, Q6).

## 2. Goals

1. On the eve of each dictation, at least nine of its ten words are ready on screen (§4.5) and
   the paper sittings have been held.
2. A screen sitting takes about six minutes and never more than about ten.
3. On 3 Jan, the words of lists 1 and 2 are still in Box 3 or higher.
4. He opens it without being asked. The pull is the game itself, with no new prizes.

Not in this plan: grammar, reading comprehension, and preparation for the 3 Jan test, whose
content is not known yet. The November game's files stay in the repo, out of his sight (§8).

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

1. **Meet.** He sees and hears the word, with its Hebrew, its syllables, its trap lit up, and
   one short sentence of our own that uses it.
2. **Build.** He puts it together from syllable tiles (letter tiles for a one-syllable word).
3. **Fill the trap.** The word is shown with the trap letters missing. He types them.
4. **Look, hide, type.** The word is shown, then hidden, and he types all of it.

After the ladder the word's two cards enter Box 1, and he meets each once later in the same
sitting, after the other new words.

### 4.2 Two cards per word

| Card | He gets | He does | Why |
|---|---|---|---|
| Spell | Hears the word (he can replay it) | Types it. The screen does not show how many letters it has. | The dictation's first half |
| Meaning | Hears and sees the word | Says the Hebrew to himself, turns the card, and marks whether he had it | The dictation's second half |

- **Meaning is recalled, not recognised.** The dictation asks him to produce the Hebrew, and
  picking one of four from a ten-word list soon becomes elimination.
- **One guard on his own marking.** The recall that would lift a meaning card into Box 3 is
  always a pick from four, with choices from the same list. So "ready" never rests on his own
  marking alone.
- Hebrew is said or picked on screen and written by hand on paper. Typing Hebrew would mean
  changing keyboards inside one word.
- A third card (Hebrew → type the English) was weighed and left out: the dictation does not ask
  for it and it does not fit the ten minutes.

### 4.3 The Leitner rules

November's rules, unchanged:

- Boxes count **sittings**, not dates. A missed day delays things and breaks nothing.
- Right: the card goes **up one box**, at most once a day.
- Wrong: the card goes **down one box**. He meets it again at the end of the same sitting, with
  the trap letters given, and that second try moves nothing.
- **Marking is strict.** One wrong letter is a miss. Capitals do not count; the space in a
  two-word item (`kind of`) does.
- **Nothing is marked until he commits the whole word.** No letter shows right or wrong while
  he types, or the screen would be spelling with him.
- **A miss shows how close it was.** The letters he got right light up and stay lit; the wrong
  spot stays dark, with the right letter shown in it. Then the word slips back into the
  shadows. Six lit letters of seven is what he sees.
- Free practice never moves a card, so a box always means "recalled after a gap".

Two additions for a season that runs eight weeks:

- **Six boxes.** The gaps are 1, 1, 2, 3, 7 and 14 sittings. Boxes 1 to 4 are November's short
  gaps and carry a list to its dictation. Boxes 5 and 6 keep it alive afterwards. Box 6 stays in
  rotation until the season ends.
- **Ready means Box 3**, as "mastered" did in November: two right recalls on different days.

### 4.4 A sitting on screen

A sitting is one dive: down, through the caves, and back up.

1. **Going down.** Up to five new words, each through the intro ladder.
2. **The caves.** The cards that are due. Lists not yet done come first, the nearest dictation
   first; inside a list, the highest box first. When eight or more cards of the nearest
   list are due, its words are dealt into two caves and he chooses which to enter first. A
   word's two cards share a cave, spelling first.
3. **On the way up.** The due cards of lists already done, then the misses again.

His choice is the order of the caves, never which words are in them: the boxes decide what is
due. The dive's framing lives in the moments between cards and adds no screens of its own.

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
- The meaning card is costed as a quick card whether he marks it himself or picks from four.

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
| Meaning | The same posture as November: the words are hiding and he is coming for them. Down here they hide in the dark, and each letter he gets right lights one up; the trap letters are the part still in shadow. | Copy never mentions his level, his pace or a weakness |
| Progress | A word's light grows through six names; a logbook of fifty hiding places fills in; a beacon is lit when a list is done on screen | Progress only from recall after a gap |
| Creativity | Building from tiles; which cave first (§4.4); his own memory tricks (§4.7) | Real choices only: a choice never changes what is due |
| Ownership | He chooses a few things to bring from the old world (§6.1). Each list's words join a new shelf. | The choice is real: what he leaves is not shown again |
| Social | The parent is the dictation voice on paper. Once per list they swap (P3). | Never compare him to classmates |
| Scarcity | One sitting a day. Lists 3 to 5 can be seen on the map before they open. | The cap protects the spacing |
| Curiosity | Who is hiding each word (§6.2); the next part of the story (§6.2); a new world to uncover. The mystery box after a finished sitting, with a pool of things that exist only here. | Loot never touches a card |
| Loss | A streak with one free freeze a week, kept as the expedition's logbook. A miss is one box down. | No lives, no timers, and no air gauge: nothing in the sea runs out |

### 6.1 The crossing

The first time he opens the game after it is published, he does not land in the November
world. He gets one scene, once:

1. **The old journey is complete.** One screen says so, as a fact about the world: its words
   are conquered. Nothing about how he did.
2. **He packs.** He sees everything he owns there (hats, companions, auras, confetti, sounds,
   frames) and chooses **three** to take. His hero's name comes with him and is not one of the
   three.
3. **He is asked once if he is sure,** and then he crosses. The choice cannot be changed.

After that the November world is not shown again: no map, no shelf, no way back in from his
screens.

Why it is built this way:

- **A real choice.** He owns far more than three things, so every pick costs another. The
  reference calls this a meaningful choice, and it is what makes the three things his.
- **What he brings is rare here.** The new domain's mystery box holds only new things. The
  three from the old world cannot be found here, and they are marked as coming from there.
- **He is a new player again.** A new world brings back the curiosity of the first days, which
  loot alone would not do for a second season.
- **An honest early win.** `call` is on list 1 and was one of November's fifty words.

If the device has no November save, the scene is skipped and he starts with a starter set.

### 6.2 What the sea gives back

Two rules hold for everything here. Decoration never costs minutes: a sitting stays about six
minutes of cards. And everything is earned by recall after a gap, never by turning up.

- **Typing is the reveal.** On a spell card the word is a dark shape. When he commits a word
  and it is right, its letters light up one after another and the thing that was hiding it
  shows itself: a fish too small to hide anything, a shell that keeps opening.
- **The logbook.** Each of the fifty words has its own hiding place. It is drawn into his
  logbook when the word first reaches Box 3 (lantern), and it glows there at Box 6.
- **Beacons.** Each list is a depth. Done on screen lights that depth's beacon.
- **The story.** One story of the expedition in five parts, one per depth, written by us with
  that list's words. A part opens when its beacon is lit and ends on a cliffhanger. He reads
  it one paragraph at a time, with no read-aloud, and can read it again. It is no part of the
  daily sitting, so it costs the cards nothing. Lists 3 to 5 are done on screen between
  21 Dec and early January, so that stretch gets three beacons and three parts.
- **Seals.** Each paper sitting ends with a secret phrase from the parent's page, which opens
  one of that depth's seals, as in November.
- **The big dive.** The Sunday dictation is the boss, and it happens at school. The game has no
  boss fight of its own. When he is back, he tells the logbook the dive happened, and the
  depth's beacon turns gold. The game asks for no score and shows none.

### 6.3 The domain: the deep-sea expedition

Decided 1 Dec. He commands a submarine going down through five depths. The words live down
there and hide in the dark. His light finds them.

| Piece | In the game | Hebrew (first draft) |
|---|---|---|
| The journey | The expedition to the deep | המסע אל המעמקים |
| His title | Captain of the submarine | קברניט הצוללת |
| Depth 1, list 1 | The coral reef | שונית האלמוגים |
| Depth 2, list 2 | The kelp forest | יער האצות |
| Depth 3, list 3 | The shipwreck. Its list is the rooms and things of a house, so the wreck's cabins hold them. | הספינה הטרופה |
| Depth 4, list 4 | The sunken city. Its list has the castle, the artist, the rich and the poor. | העיר השקועה |
| Depth 5, list 5 | The trench | התהום |
| The six boxes | A word's light grows: shadow, spark, lantern, searchlight, lighthouse, glow. Lantern (Box 3) is "ready". | צל · ניצוץ · פנס · זרקור · מגדלור · זוהר |
| Done on screen | A beacon is lit at that depth | משואה |
| A paper sitting's seal | A lock on that depth's chest | חותם |
| The mystery box | A chest from the seabed | תיבה מקרקעית הים |
| The Sunday dictation | The big dive. It happens at school. | הצלילה הגדולה |
| What he brought | His three things ride in the submarine, marked as from the old world | מהעולם הישן |

- **The look.** The world is dark water with glowing things in it. The word he is working on
  always sits in the lamp's beam: a light panel with dark letters, so the reading-friendly
  type of §7 holds.
- **Humour.** The words are bad at hiding: behind a fish that is too small, inside a shell
  that keeps opening.
- **No danger to him.** No air running out, no pressure gauge, no creature that chases. The
  sea is where the words are, and that is all.
- **New things to find.** Sea creatures as companions, diving gear, fittings for the
  submarine, new sounds and confetti.

### 6.4 His lines

A first draft of what he reads, so the voice can be judged before anything is built. The words
are "she" in Hebrew. Every line is about the words or the sea, never about him.

| Moment | Line |
|---|---|
| The crossing opens | העולם הישן שקט עכשיו. כל מילה שם כבר יודעת מי אתה. |
| Packing | בצוללת יש מקום לשלושה דברים. מה בא איתך? |
| Are you sure | בטוח? מה שנשאר, נשאר שם. |
| Going under | הצוללת יורדת. מלמעלה כבר לא רואים אותנו. |
| Arriving | קברניט {name}, ברוך הבא למעמקים. המילים כאן לא רגילות לאורחים. |
| A new word | משהו זז שם בחושך. זאת {word}. |
| Its trap | כאן היא מתחבאת, באותיות האלה. עכשיו זה כבר לא סוד. |
| Two caves | שתי מערות לפנינו. לאיזו נכנסים קודם? |
| A spell card | הקשב. מי מתחבאת שם? |
| Right | כל האותיות דולקות. הדג שהסתיר אותה מעמיד פנים שהוא לא קשור. |
| A miss | כמעט כולה דולקת. אות אחת נשארה בחושך. |
| After a miss | היא חמקה חזרה לצל. היא עוד תעבור כאן. |
| The same word again | היא שוב כאן. המקום שבו היא מתחבאת מסומן. |
| A meaning card | מה היא אומרת בעברית? תגיד לעצמך, ואז הפוך. |
| Marking a meaning card | ידעתי · חמקה לי |
| Up a box | {word} עלתה מניצוץ לפנס. |
| Ready | פנס. {word} כבר לא יכולה להתחבא. |
| The top box | זוהר. היא מאירה לבד עכשיו. |
| A word that keeps slipping | המילה הזאת ערמומית. מגיע לה טריק משלך. |
| Surfacing | עולים. היום נמצאו {n} מילים חדשות. ביומן: {n} מילים דולקות. |
| A beacon | המשואה של שונית האלמוגים דולקת. רואים אותה עד למעלה. |
| No more today | הצוללת נחה עד מחר. המילים מתאמנות בינתיים בלהתחבא. זה לא יעזור להן. |
| Sunday | היום הצלילה הגדולה. כשתחזור, ספר ליומן. |
| Something he brought | מהעולם הישן. כאלה אין כאן. |

## 7. Screen and paper design

- **The game's own keyboard.** The letters are drawn by the game, in the usual keyboard layout,
  with a space and a delete key. The iPad keyboard would offer corrections and word
  suggestions, which would spell for him, and it covers half the screen.
- **One word at a time.** A dark shape with a slot per letter, the listen button always in
  reach, nothing else on the screen.
- **Short feedback.** The reveal on a right answer takes a second or two and he can tap through
  it. The bigger moments are kept for a word reaching lantern or glow, and for a beacon.
- **The domain's look** is §6.3: one world, not one of November's three skins. No cream cards
  and pill buttons.
- **Reading-friendly type**, as in `../prd.md` §9.1: wide open letters, generous spacing, no
  italics and no capitals-only text.
- **Hebrew interface, English words.** The interface runs right to left; every English word and
  slot runs left to right.
- **Paper looks like the teacher's page**, not like the game, and fits one A4 sheet.

## 8. Product

- **Where it lives.** `dictation/` in this repo: its own `index.html`, `app.js`, `content.js`,
  `styles.css`, and `paper.html` with `papers.js`. Vanilla JS, no build step, as before. The
  pieces it needs from November (speech, the box arithmetic) are copied in.
- **The front door.** The site's address, and so the icon on his home screen, opens the season.
  The November game moves to an address only a parent knows and is linked from nowhere he can
  reach. Its code and his save are otherwise left alone.
- **Same address, new save.** The season reads the November save (`hey1-game-v1`) once, at the
  crossing, to show what he owns and to copy his name and his three things. It never writes to
  it and does not read it again. Its own save is a new key.
- **Audio.** The device's English voice, as in November, with the same slowed rate.
- **Parent's screen.** What is due, which words keep slipping, the memory tricks, and a place
  to note Sunday's real result, which he never sees. Solo comes first, as in November.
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

Each has a recommendation, which stands unless the owner says otherwise. Decided on 1 Dec and
moved into the text: he takes three things (§6.1), and the domain is the deep sea (§6.3).

| # | Question | Recommendation |
|---|---|---|
| Q1 | List 1 may be done on screen with fewer than three days left. What then? | Hold as many paper sittings as fit, in the order P1, P4, P2, P3. The gate stays as it is. |
| Q2 | Is the Hebrew in §3 right? | The owner checks it before M1. The words with two meanings need the most care: call, clean, fall, work. |
| Q3 | Should Sunday's real result be in the game? | Only on the parent's screen, as a note. It is the best check of the model. Nothing about it is shown to him. |
| Q4 | Memory tricks need a parent for a few minutes. Does that fit the week? | Yes, at the start of a paper sitting. |
| Q5 | Is the voice of §6.4 right for him? | The owner reads the lines, and shows him two or three, before M1 is finished. |
| Q6 | What is on the 3 Jan test? | Unknown. When the teacher says, decide then. If it is a unit test, the first thing to add is practice on the negative of *to be*. |
| Q7 | Can the owner export his November save? | If yes, the model's guesses are replaced before list 2 opens. |
| Q8 | Does he play every day, Saturdays included? | The model assumes six sittings a week. Fewer than that, and list 1 and 2 need the Q1 rule. |
| Q9 | If the 3 Jan test needs November's grammar practice, how does he reach it? | Decide with Q6. The likely answer is to bring that practice into the new domain, not to reopen the old world. |

## 11. Build plan

Test-facing work first. Each milestone is a pull request; the owner publishes.

| | What | When |
|---|---|---|
| M1 | The front door and the crossing (§6.1), with the new domain's name, colours and box names. The screen loop: intro ladder, the two cards, the six boxes, the sitting with its cap, the miss, the reveal, the dive with its caves, the game's keyboard, speech, the save, lists 1 and 2 with syllables, traps, sentences and hiding places, the test page. **List 1 opens the day this is published.** | **Built, 1 Dec.** Before he plays, check the Hebrew of §3 and the voice on his iPad. |
| M2 | Paper: the four pages and the parent's pages for lists 1 and 2, the done-on-screen gate, beacons, the logbook, story parts 1 and 2, seals, the Sunday entry, the parent's screen, memory tricks. | Before list 1 is done on screen, about 8 Dec |
| M3 | The domain's map, flags, the new mystery box pool and the streak, lists 3 to 5 with their sentences, hiding places, paper and story parts, free practice. | Before 21 Dec |
| M4 | The model rerun on his own numbers; the gaps or the gate adjusted if they need it; the 3 Jan decision. | When a week of sittings exists |
