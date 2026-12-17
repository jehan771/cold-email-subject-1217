# Saw It, Proved It: The Cold Subject Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/jehan771/cold-email-subject-1217/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/leaderboard)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/jehan771/cold-email-subject-1217/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)

Writes one reusable fill-in cold-email subject-line formula and one filled
example — 29 words in total, under the 40-word limit — to
`/output/entry.txt`:

> Formula: [Name], saw [specific friction] — [peer] [quantified result]. Worth a look? Example: Maya, saw Acme's checkout forces account signup — Marlow cut cart abandonment 18%. Worth a look?

## Design

- Four obvious slots — recipient name, observed friction, peer, quantified
  result — so the same formula refills for another recipient, offer or
  sender without rewriting.
- The example mirrors the formula exactly: a friction the recipient can
  verify in seconds, a peer's measured outcome in the same domain, and a
  low-pressure question instead of an unverifiable promise or a spam
  gimmick, which is what earns the open from a busy stranger.

## Run

```sh
node main.ts
```

Node.js 22, standard library only. Writes `/output/entry.txt` (UTF-8,
190 characters, no trailing newline).
