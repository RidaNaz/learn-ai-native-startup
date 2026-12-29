# Check of step 3 before commit

Checked on 2026-12-29 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are the AI's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code in my fork, through WSL, with `--run`. There is no `venture/product/` yet, so the toolkit's tests (25 of 25) and typecheck were run separately in `venture/toolkit/match-bank-line/`.

## 1. What the code found

0 exceptions. The first run had one: no line in the decision log named step 3. The three rows now start with "Step 3:".

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced.** The academy had 3 new commits on 2026-12-29. Check: sync the fork before tagging.
- [ ] **Work committed, notes in `NOTES.md`.** The last changes are not committed yet.
- [ ] **No secrets, personal details or customer data.** Evidence found: the code's secrets and people checks passed.
- [ ] **At least six cases, two awkward.** Evidence found: 25 cases, among them "one payment for two bills" (case 7) and "refund received" (case 8) (`venture/toolkit/match-bank-line/SPEC.md`).
- [ ] **Tests committed before the code.** Evidence found: `bd8f313` (tests) comes before `d6dad49` (code). Cases 16 to 20 and 22 to 25 passed the first time; `NOTES.md` says so.
- [ ] **All tests pass, none changed to make them pass.** Evidence found: 25 of 25. Case 14's expected answer changed once, with rule 8, and failed until the code followed (`e11bec2`). The checklist also expects the tests to be yours: read each one and be ready to explain it.
- [ ] **`REVIEW.md` names one mistake.** Evidence found: "`cleanReference(null)` crashes".
- [ ] **"Done when", what you did, grades, what you would do differently.** All present.
- [ ] **Practice questions.** Evidence found: "Practice: 10 of 10" (`NOTES.md`).
- [ ] **Decision log.** Evidence found: "Step 3: match-bank-line never guesses", marked "Me", committed in `9b2159b` before the code.
- [ ] **Reflection.** Three lines present. Check that each is true for you and how you would say it.
- [ ] **Tagged `step-03-done` and pushed.** Evidence missing: not done yet.

## 3. Not checked

Whether the practice questions were answered before the answers were seen, whether the rules match how a bookkeeper works, and anything on GitHub.

## 4. Your decisions

- [ ] Whether you can explain every line of `match.ts` and every test on your own.
- [ ] When to show `SPEC.md` to the accountant.
