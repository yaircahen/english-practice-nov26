"""Schedule model for the January test (prd.md section 5). Run: python3 model.py

Accuracy and seconds per card are guesses until there are real sittings.
"""
import random

RUNS = 2000
GAP = {1: 1, 2: 1, 3: 2, 4: 3}           # sittings until a card is due again
P = {1: .70, 2: .80, 3: .88, 4: .92}     # chance of a right answer, by box
# kind: (cards, seconds per review)
KINDS = {"plural": (32, 15), "there": (8, 10), "where": (14, 8)}
TEACH, RETRY, WRITING = 30, 12, 180      # seconds
NEW_PER_SITTING = {"plural": 11, "there": 8, "where": 7}


def play(sittings, shift, cap):
    cards = [dict(kind=k, sec=s, box=0, due=0) for k, (n, s) in KINDS.items() for _ in range(n)]
    minutes = []
    for day in range(sittings):
        used = WRITING
        due = [c for c in cards if c["box"] and c["due"] <= day]
        due.sort(key=lambda c: -c["box"])
        fresh, quota = [], dict(NEW_PER_SITTING)
        for c in cards:
            if not c["box"] and quota[c["kind"]]:
                fresh.append(c)
                quota[c["kind"]] -= 1
        for c in fresh:
            used += TEACH
            c["box"], c["due"] = 1, day
        for c in fresh + due:
            if used >= cap:
                break
            used += c["sec"]
            if random.random() < max(.05, min(.99, P[c["box"]] + shift)):
                if c not in fresh:        # a first meeting's recall moves no box
                    c["box"] = min(4, c["box"] + 1)
            else:
                c["box"] = max(1, c["box"] - 1)
                used += RETRY
            c["due"] = day + GAP[c["box"]]
        minutes.append(used / 60)
    ready = {k: sum(c["kind"] == k and c["box"] >= 3 for c in cards) / n for k, (n, _) in KINDS.items()}
    seen = sum(c["box"] > 0 for c in cards) / len(cards)
    return ready, seen, minutes


def report(sittings, shift, cap_min):
    out = [play(sittings, shift, cap_min * 60) for _ in range(RUNS)]
    ready = {k: sum(o[0][k] for o in out) / RUNS for k in KINDS}
    mins = [m for o in out for m in o[2]]
    print(f"{sittings} sittings, accuracy {shift:+.0%}, cap {cap_min:>2} min: "
          + ", ".join(f"{k} {v:.0%}" for k, v in ready.items())
          + f" ready; seen {sum(o[1] for o in out)/RUNS:.0%}; "
          + f"mean {sum(mins)/len(mins):.1f} min, max {max(mins):.1f}")


random.seed(1)
for sittings in (6, 7, 8, 9):
    report(sittings, 0, 14)
for shift in (-.10, .10):
    report(8, shift, 14)
report(8, 0, 11)
