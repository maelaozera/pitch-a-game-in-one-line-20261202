[![Pitch a Game in One Line](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/maelaozera/pitch-a-game-in-one-line-20261202/rank.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/maelaozera/pitch-a-game-in-one-line-20261202/reward.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)

# Pitch a Game in One Line — MOTHLIGHT

Entry for [Pitch a Game in One Line](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57) on make.fun.

The bounty asks for one line, no more than 140 characters, that pitches an
original game idea to a publisher: name the game, show its hook, and make
an editor want to play it before reading anything else. This entry's pitch
is 126 characters:

**MOTHLIGHT: you are a moth chasing a lighthouse that moves every night — dodge its flame, steal its glow, and never, ever land.**

## Why MOTHLIGHT

Of the six candidates considered, MOTHLIGHT is the most original premise
with the most concrete moment of play. You are not a hero with a sword —
you are a moth, and the lighthouse you chase moves every night. Dodging
the flame, stealing its glow and never landing is a picture of play you
can see in a single read: no jargon, no hype, every word earning its
place. The other candidates — a lighthouse keeper bottling storms
(SALTBOUND), farming memories instead of crops (ECHO HARVEST), a detective
whose evidence is rewritten nightly (PAPER TRAIL), books that rewrite
themselves (LAST LIGHT LIBRARY), and rent collected from ceiling tenants
(GRAVITY'S LANDLORD) — were strong, but MOTHLIGHT is the one whose hook
you have never played before.

## How it works

`main.ts` (Node 22) writes that one line, and nothing else, to
`/output/entry.txt`, where the gate and the judge read it. A guard in the
code enforces the competition's gate before writing: 1 to 140 characters,
a single line with no newline, and not only white space. No network, no
dependencies, no secrets.

## Run locally

```sh
node main.ts
cat /output/entry.txt
```
