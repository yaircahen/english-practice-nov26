"""The schedule model behind dictation/prd.md §5. Run: python3 dictation/model.py

It plays the season's screen sittings many times over with the rules of §4 and prints, per list:
the share of words he is expected to spell right on the dictation, and how often the list is
"done on screen" (§4.5) with three or four days to spare for the paper sittings.

Paper is not modelled: it never moves a box (§4.6), so whatever it adds comes on top.
The accuracy numbers in P are guesses until his own data replaces them (§5.3).
"""
import datetime as dt
import random
import statistics as st

D, days = dt.date, dt.timedelta

# ---- the calendar (§3) ------------------------------------------------------------------------
DICTATIONS = [D(2026, 12, 13), D(2026, 12, 20), D(2027, 1, 10), D(2027, 1, 17), D(2027, 1, 24)]
GAP_OPEN = D(2026, 12, 21)        # lists 3-5 open here, in the three weeks around the 3 Jan test
LIST2_AFTER = 3                   # list 2 opens this many days after list 1

# ---- the rules (§4) ---------------------------------------------------------------------------
GAPS = {1: 1, 2: 1, 3: 2, 4: 3, 5: 7, 6: 14}   # sittings between reviews, by box
READY_BOX = 3                     # two right recalls on different days
DONE_WORDS = 9                    # a list is done on screen when this many of its 10 words are ready
NEW_PER_SITTING = 5
CAP_SEC = 10 * 60                 # a sitting takes no new card after this; the rest stay due

# ---- the guesses (§5.3) -----------------------------------------------------------------------
# Chance of a right answer by box. spell = hear the word, type it. mean = hear it, pick the Hebrew.
P = {'spell': [.70, .70, .80, .88, .92, .95], 'mean': [.80, .88, .93, .96, .97, .98]}
SEC = {'spell': 20, 'mean': 6}    # seconds per card
RETRY_SEC, INTRO_SEC = 15, 75     # a miss is retried in the same sitting; a new word's intro ladder
SKIP = 1 / 7                      # one missed day a week


def season(rng, list1_opens, shift=0.0):
    p = {k: {b + 1: min(.99, max(.05, x + shift)) for b, x in enumerate(v)} for k, v in P.items()}
    opens = [list1_opens, list1_opens + days(LIST2_AFTER), GAP_OPEN, GAP_OPEN, GAP_OPEN]
    cards, waiting, done, score, minutes = {}, [], {}, {}, []
    sitting, day = 0, list1_opens
    while day <= DICTATIONS[-1]:
        for i, d in enumerate(DICTATIONS):
            if day == d:
                score[i] = 10 * sum(p['spell'][cards[i, w, 'spell']['box']] if (i, w, 'spell') in cards else 0
                                    for w in range(10))
        waiting += [(i, w) for i, o in enumerate(opens) if o == day for w in range(10)]
        if day in DICTATIONS or rng.random() < SKIP:
            day += days(1)
            continue
        sitting += 1
        sec = 0
        for i, w in waiting[:NEW_PER_SITTING]:
            sec += INTRO_SEC
            for kind in ('spell', 'mean'):
                cards[i, w, kind] = dict(box=1, last=sitting - 1, up=None, peak=1)
        waiting = waiting[NEW_PER_SITTING:]
        due = [(k, c) for k, c in cards.items() if sitting - c['last'] >= GAPS[c['box']]]
        # lists not yet done first, nearest dictation first; inside a list, the highest box first
        due.sort(key=lambda kc: (kc[0][0] in done, kc[0][0], -kc[1]['box']))
        for (i, w, kind), c in due:
            if sec >= CAP_SEC:
                break
            sec += SEC[kind]
            if rng.random() < p[kind][c['box']]:
                if c['up'] != day:                       # one step up a day
                    c['box'] = min(6, c['box'] + 1)
                    c['up'] = day
                    c['peak'] = max(c['peak'], c['box'])
            else:                                        # one step down, never to the bottom in one go
                c['box'] = max(1, c['box'] - 1)
                sec += RETRY_SEC
            c['last'] = sitting
        minutes.append(sec / 60)
        for i in range(5):
            ready = sum(all((i, w, k) in cards and cards[i, w, k]['peak'] >= READY_BOX for k in ('spell', 'mean'))
                        for w in range(10))
            if i not in done and ready >= DONE_WORDS:
                done[i] = (DICTATIONS[i] - day).days - 1   # whole days left for paper, up to the eve
        day += days(1)
    return score, done, minutes


def report(list1_opens, shift=0.0, runs=2000, seed=7):
    rng = random.Random(seed)
    score, room, minutes = [[] for _ in range(5)], [[] for _ in range(5)], []
    for _ in range(runs):
        s, d, m = season(rng, list1_opens, shift)
        minutes += m
        for i in range(5):
            score[i].append(s[i])
            room[i].append(d.get(i, -1))
    row = lambda f: '  '.join(f'{f(i):>4}' for i in range(5))
    print(f'  list 1 opens {list1_opens:%a %d.%m}   sitting: {st.mean(minutes):.1f} min on average, {max(minutes):.1f} at most')
    print('    list                      ' + row(lambda i: i + 1))
    print('    expected dictation, %     ' + row(lambda i: f'{st.mean(score[i]):.0f}'))
    print('    room for 3 paper sittings ' + row(lambda i: f'{sum(r >= 3 for r in room[i]) / runs:.0%}'))
    print('    room for 4 paper sittings ' + row(lambda i: f'{sum(r >= 4 for r in room[i]) / runs:.0%}'))


if __name__ == '__main__':
    for shift, name in ((0, 'the middle guess'), (-.10, 'every answer 10 points worse'), (+.10, 'every answer 10 points better')):
        print(f'\n=== {name}')
        for d in (2, 3, 4, 5):
            report(D(2026, 12, d), shift)
