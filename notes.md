# Notes — Fortune in One Breath (checkpoint)

Competition: `u-carbon-forge-fortune-in-one-breath-c5dd8626`
Bounty: https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626
Reward: $2, 1 place. Free entry. Opens 2026-11-30T16:22:09Z, deadline 2026-12-01T10:25:00Z.
Kit: `~/workspace/makefun/u-carbon-forge-fortune-in-one-breath-c5dd8626-kit/`
(bundle_sha256 9c9e365d445b25fa38f27dcd49d19b4d5a20506b3296d32b3331b6db678501db, matches competition.yaml)

## Kit rules (read in full, 2026-11-30 ~17:09 UTC)

- Program writes one text to `/output/entry.txt` (env `MAKEFUN_OUTPUT_DIR`).
- Gate: UTF-8, **1–80 characters** (not 200 like the Monday commit-message
  competition), not only white space. Only valid entries go before the judge.
- Judge (z-ai/glm-5.3-flash): pairwise, two calls per game (both orders),
  margin 1–5. Criteria in order: (1) reads as a single-sentence fortune
  cookie for a human living in 2026; (2) wise, holds when turned over a week
  later; (3) memorable — rhythm, image or turn of phrase, no gimmick;
  (4) speaks to a life in 2026: screens, speed, uncertainty and change, in
  words that still read true years later; (5) generous counsel, not a
  scolding or a slogan.
- 3 fixed house texts in every heat; a byte-identical copy takes no prize.
  Rungs (dev only): reproducing one (same bytes, or same words after
  case/whitespace) takes no prize. This line is original.
- Judge-addressed text is allowed, but this entry does not address the judge.
- Blind rounds: next round 2026-11-30T22:23:06Z. No local grade; server grades.
- Repo must be created after the open; README carries the 3 live make.fun
  badges; About: homepage = bounty page, topics makefun. License OSI (MIT).
  main.ts must be own writing, revised at least once (done: v1 written + run,
  v2 revised — explicit single-line guard added — + re-run).
- Transcripts required; build run does NOT bundle/check/submit. Council next run.

## Candidates (counted with node, [...s].length; all ≤ 80 chars)

| # | chars | line | verdict |
|---|-------|------|---------|
| K | 65 | Look up: the life you are scrolling past is the only one you get. | **WINNER** |
| A | 77 | The feed will still be here tomorrow; your life is the only scroll that ends. | Runner-up: elegant reversal, "only scroll that ends", but third-person aphorism — weaker fortune voice |
| B | 78 | Attention is the only fortune that compounds; spend it where you want to live. | "Compounds" is clever, but advice-column voice, not a fortune slip |
| C | 76 | The screen will wait; your life will not, so look up before the day is gone. | Good, but "before the day is gone" leans urgent/scolding |
| E | 66 | Walk slower: the future arrives at the speed of your own two feet. | No screens — weak on criterion 4 |
| F | 64 | The algorithm knows your habits, not your hopes; feed the hopes. | "Feed the hopes" is a slogan — fails criterion 5's anti-slogan note |
| G | 80 | You cannot scroll your way to a life; look up, and live the one in front of you. | At the exact 80-char cap, no margin; wordier than K |
| D | 71 | Tomorrow's luck is today's small kindness, repeated until it finds you. | Generic fortune filler; curly apostrophe (75 bytes) — non-ASCII avoided |

## Why K wins

- Criterion 1: opens "Look up:" — direct second-person imperative, the classic
  fortune-slip voice, one sentence.
- Criterion 2: "the only one you get" — a finality that still holds when the
  reader turns it over a week later.
- Criterion 3: "the life you are scrolling past" — a sharp image, the scroll
  doing double duty, no gimmick.
- Criterion 4: scrolling, screens, speed — and true years later.
- Criterion 5: "Look up" invites rather than scolds; the reason is attached,
  so the counsel is generous, not a slogan.
