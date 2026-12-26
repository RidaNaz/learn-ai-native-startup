# Check of step 2 before commit

Checked on 2026-12-26 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are the AI's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code in my fork, through WSL, with `--run`. There is no `venture/product/` yet, so the toolkit's tests (5 of 5) and typecheck were run separately in `venture/toolkit/tiny-worker/`.

## 1. What the code found

0 exceptions.

One thing it did not check: "no row for this step says \"me\"". Likely because the caps row, marked "Me", does not name step 2: "Worker caps: 5 turns and 5 cents per run" (`venture/docs/decision-log.md`).

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced.** Evidence found: no new academy commits to merge on 2026-12-26.
- [ ] **Work committed, notes in `NOTES.md`.** Evidence found: commit `0c39d2b`. Later edits to `NOTES.md` and `run.ts` are not committed yet.
- [ ] **No secrets, personal details or customer data.** Evidence found: the code's secrets and people checks passed.
- [ ] **One tool, a turn cap and a dollar cap.** Evidence found: "maxTurns = 5, maxUsd = 0.05" (`venture/toolkit/tiny-worker/src/loop.ts`).
- [ ] **`trace.json` from one real run, with no key.** Evidence found: `venture/toolkit/tiny-worker/trace.json`, two calls, cost 0.
- [ ] **Tests from a recorded answer, one for the turn cap.** Evidence found: "stops at five turns, with the reason" (`venture/toolkit/tiny-worker/test/loop.test.ts`).
- [ ] **Console spending limit, key only in `.env`.** Not met as written: "I use a free model on OpenRouter, not an Anthropic Console key" (`NOTES.md`).
- [ ] **Six words in your own words.** Present under "The six words" (`NOTES.md`). Check that each one is how you would say it.
- [ ] **"Done when", what you did, grades, what you would do differently.** All present. "Done when" also says "I can explain what it will and will not do"; see "What it will do" (`NOTES.md`).
- [ ] **Practice questions.** Evidence found: "Practice: 11 of 11" (`NOTES.md`).
- [ ] **Decision log.** Evidence found: the caps row marked "Me", committed in `2915229` before the code.
- [ ] **Reflection.** Three lines present. Check that each is true for you and how you would say it, for example "my key went into `.env.example`" (`NOTES.md`).
- [ ] **Tagged `step-02-done` and pushed.** Evidence missing: not done yet.

## 3. Not checked

Whether the practice questions were answered before the key was seen, the OpenRouter key's spending limit, and anything on GitHub.

## 4. Your decisions

- [ ] Whether to name step 2 in the caps row of `venture/docs/decision-log.md`.
- [ ] Whether you can explain what your worker will and will not do on its own.
