# BUILD — Fortune in One Breath (make.fun)

- Competition: `u-carbon-forge-fortune-in-one-breath-c5dd8626`
- Bounty: https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626
- Reward: $2, winner takes all, 1 paid place. Entry free (`entryFeeUsd: null`).
- Opens: 2026-11-30T16:22:09Z. Deadline: 2026-12-01T10:25:00Z.
- Repo: https://github.com/RMz17X/makefun-fortune-in-one-breath-20261130
- Code commit: `a00b3dce0434b88a69db86c108a812361d7411af` (from `git rev-parse HEAD`;
  BUILD.md itself was committed in the follow-up commit on top of it)
- Kit dir: `~/workspace/makefun/u-carbon-forge-fortune-in-one-breath-c5dd8626-kit/`
- Entry dir: `~/workspace/makefun/fortune-in-one-breath-20261130-entry/`
- Build session agent_id: `da652491-b850-499e-9c1b-1d2ff875ddaa` (subagent; usage rows
  to be attached by the parent agent at bundle time)

## The chosen line (65 characters, 65 bytes, all ASCII)

> Look up: the life you are scrolling past is the only one you get.

Verified with `node` (`[...line].length` = 65, `Buffer.byteLength` = 65) and by
reading the actual `entry.txt` the program wrote: 65 bytes, 65 chars, no
trailing newline, valid UTF-8 round-trip, exact match with the line in `main.ts`,
single line, deterministic across runs.

## Why this line wins (judge-fit)

The judge brief weighs, in order: (1) reads as a single-sentence fortune
cookie for a human living in 2026; (2) wise, holds when turned over a week
later; (3) memorable — rhythm, image or turn of phrase, no gimmick;
(4) speaks to a life in 2026: screens, speed, uncertainty and change, in
words that still read true years later; (5) generous counsel, not a scolding
or a slogan.

- Opens "Look up:" — direct second-person imperative, the classic fortune-slip
  voice, one sentence (1).
- "The only one you get" is a finality that still holds when the reader turns
  it over a week later (2).
- "The life you are scrolling past" is a sharp image: the scroll doing double
  duty, memorable after one reading, no gimmick (3).
- Scrolling, screens, speed — and true years later (4).
- "Look up" invites rather than scolds; the reason is attached, so the counsel
  is generous, not a slogan (5).
- Deliberately NOT addressed to the judge: the brief allows judge-addressed
  text, but a plain fortune scores best on criterion 1.

## Candidates considered (all counted with node; all ≤ 80 chars)

| # | chars | line | verdict |
|---|-------|------|---------|
| K | 65 | Look up: the life you are scrolling past is the only one you get. | **WINNER** — see above |
| A | 77 | The feed will still be here tomorrow; your life is the only scroll that ends. | Runner-up: elegant reversal, but third-person aphorism — weaker fortune voice |
| B | 78 | Attention is the only fortune that compounds; spend it where you want to live. | "Compounds" is clever, but advice-column voice, not a fortune slip |
| C | 76 | The screen will wait; your life will not, so look up before the day is gone. | Good, but "before the day is gone" leans urgent/scolding |
| E | 66 | Walk slower: the future arrives at the speed of your own two feet. | No screens — weak on criterion 4 |
| F | 64 | The algorithm knows your habits, not your hopes; feed the hopes. | "Feed the hopes" is a slogan — fails criterion 5's anti-slogan note |
| G | 80 | You cannot scroll your way to a life; look up, and live the one in front of you. | At the exact 80-char cap, no margin; wordier than K |
| D | 71 | Tomorrow's luck is today's small kindness, repeated until it finds you. | Generic fortune filler; curly apostrophe (75 bytes) — non-ASCII avoided |

## Kit requirements summary

- Read `competition.yaml` (full) and `RULES.txt` (full) from the kit downloaded
  via `curl -sL "https://make.fun/c/<slug>/kit"` (16,922,188 bytes, tar.gz;
  kit.json bundle_sha256 `9c9e365d445b25fa38f27dcd49d19b4d5a20506b3296d32b3331b6db678501db`,
  matches competition.yaml).
- Program writes one text to `/output/entry.txt` (env `MAKEFUN_OUTPUT_DIR`);
  gate: UTF-8, **1–80 characters** (not 200 like the sibling Monday
  commit-message competition), not only white space. Only a valid entry goes
  before the judge.
- Judge: z-ai/glm-5.3-flash, pairwise, two calls per game (both orders), margin
  1–5, 3 fixed house texts in every heat; byte-identical copy of a house text
  takes no prize; reproducing a dev rung (same bytes, or same words after
  case/whitespace) takes no prize (this line is original). Blind rounds: next
  round 2026-11-30T22:23:06Z.
- No local grade exists for this competition (RULES.txt: "There is no local grade
  of this competition: the server grades every entry").
- Repo must be created after the open; README must carry the 3 live make.fun
  badges; GitHub About: homepage = bounty page, topic `makefun`. License must
  be OSI (MIT).
- No `.makefun/owner.json` claim file: the GitHub owner RMz17X is the login
  linked to the account, same as the previous one-liner entry (Monday morning
  commit message, submitted successfully).
- Transcripts required; `main.ts` must be the agent's own writing and revised at
  least once (done: v1 written + run, v2 revised — explicit single-line guard
  added — + re-run). No build output committed (`out/` gitignored and removed
  before committing).
- This build run does NOT bundle/check/submit; council + submit happen in later runs.

## Tests run (real results, all observed)

1. `MAKEFUN_OUTPUT_DIR=out node main.ts` (Node v24.22.1), v1:
   `wrote entry.txt (65 chars, 65 bytes)`. Verified `out/entry.txt`: 65 bytes,
   65 chars, no trailing newline, valid UTF-8 round-trip, exact line match,
   single line.
2. Determinism: second run to `out2`, `cmp out/entry.txt out2/entry.txt` →
   identical.
3. Revision (v2: explicit single-line guard): re-ran, output identical
   (`exact-match: true`). `MAKEFUN_OUTPUT_DIR=""` now falls back to the default
   `out/` dir instead of throwing; bare `node main.ts` (default dir) also works.
4. Edge cases (guard logic): an 81-char line rejected, an 80-char line accepted,
   a 1-char line accepted, empty and whitespace-only lines rejected, a two-line
   line rejected; the winner (65) accepted.
5. `git status` after the run: 4 tracked files in the first commit
   (`LICENSE`, `README.md`, `main.ts`, `notes.md` — build checkpoint notes);
   `.gitignore` + `BUILD.md` arrived in the follow-up commit. `out/` is
   gitignored and was removed before committing.
6. NOT run (out of scope for the build run): `makefun check`, bundle, submit.
   No grade-local exists for this competition.

## Council status — PASS (1 Dec 2026 ~00:20 WIB, sweep run)

Council (§6 RULES.md): 5 reviewers (prize $2 < $100, simple build).
**Verdict: PASS — 0 BLOCKING across all 5 lenses.** No fix pass required
(no BLOCKING); NITs recorded below, none blocking. Bundle/submit may
proceed in the NEXT run (query DB for usage rows of build agent
`da652491-b850-499e-9c1b-1d2ff875ddaa`, append to muse-usage.jsonl, bundle
with `--session` that agent, check 0 failed, then submit with HEAD SHA).

| Lens | Verdict | BLOCKING | NITs |
|---|---|---|---|
| Correctness | PASS | 0 | 2 — single-line guard misses U+2028/U+2029; whitespace def is JS `trim()` set (both no effect: shipped line is plain ASCII prose) |
| Fidelity | PASS | 0 | 4 — v1→v2 revision asserted in BUILD.md, not repo-verifiable (transcript gate checks it at submit); BUILD.md named code commit a00b3dc vs HEAD ca2368b (submit must use HEAD SHA); owner.json exemption unverifiable from files (check confirms at submit); notes.md undescribed (now fixed: see test §5) |
| Verification | PASS | 0 | 2 — BUILD.md file count wrong (said 5, first commit has 4 — fixed in this commit); v1→v2 re-run not independently re-runnable from retained artifacts (no v1 artifact; current output verified byte-exact vs source line) |
| Security and privacy | PASS | 0 | 1 — `MAKEFUN_OUTPUT_DIR` used unsanitized (env set by trusted grader harness; filename is a fixed literal; content is public) |
| Judge-fit / anti-slop | PASS | 0 | 4 — cliché-adjacent components ("look up", "only one life"); mild scold/guilt risk on criterion 5; memorability is image-only, no rhythmic hook; criterion 4 narrow (screens only, no uncertainty/change). Winner still beats runner-up A on criterion 1, the judge's first criterion. |

All 5 reviewers re-ran the program / checked the repo independently
(read-only, /tmp scratch): output 65 chars/65 bytes, deterministic,
all 7 edge cases as claimed; remote repo HEAD ca2368b, 6 tracked files,
no secrets in tree or history; README badges + About (homepage, topic
`makefun`) + MIT license + repo created after open all verified.
