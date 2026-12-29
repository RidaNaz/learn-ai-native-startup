Done when: my match-bank-line function passes tests committed before the code that they check, my review has caught at least one real mistake or gap, and I can explain what the function does.

Route: On my own
Hours: in class (build sessions) about 3 · at home 0 · with real people 0 · total about 3

# Step 03 notes: Code You Can Direct

## What I did

This step added one small function for Ledger Desk, in `venture/toolkit/match-bank-line/`. It takes a bank line and the transactions already in the books, and says which transaction the line belongs to, that there is none, or that a person must look at it. It never changes the books. To run its tests: `npm install`, then `npm test`. It needs no key.

- `SPEC.md`: the rules and 25 cases.
- `match.test.ts`: one test for each case.
- `match.ts`: the code.
- `REVIEW.md`: my review, and the gap I caught.

The rules are a draft. An accountant has not confirmed them yet.

## How the tests came first

- Cases 1 to 12: tests in `bd8f313`, code after them in `d6dad49`.
- Cases 13 to 15: tests in `6111138`, failing; the fix is in `2cd7445`.
- Cases 14 and 21, for the rule about a skipped transaction with the same amount: tests in `e11bec2`, failing; the code came after.
- Cases 16 to 20 and 22 to 25 passed the first time. They protect rules the code already followed. Case 14 changed once, because I changed the rule, not to make the code pass.

## Dr. Gilsdorf rounds

AI's grades, end-of-step review (correctness / safety and privacy / clarity). No second AI: step 3 is not a milestone.

- Round 1: 9/10, 9.5/10, 8.5/10. All 21 tests passed, but four parts of rules 4 and 7 had no test, and `REVIEW.md` did not say which version of the code it reviewed.
- Round 2: 9.5/10, 9.5/10, 9.5/10. Cases 22 to 25 cover those parts, all 25 tests and the typecheck pass, and `REVIEW.md` names the commit. The files hold no secrets and only made-up data.
- Still open: an accountant has not confirmed the rules.

## Done by hand or skipped

- TypeScript lessons: I did five of the six, and skipped the last one, on Vitest.

## Practice

Practice: 10 of 10 (1 A, 2 A, 3 C, 4 B, 5 C, 6 B D, 7 D, 8 C, 9 A, 10 C)
Missed: none

## What I would do differently

I would settle the rule for bad records in the spec first, not after the code was written.

## Reflection

- What I learned: a default value like `= ""` only covers `undefined`, not `null`. All 12 tests passed and the code could still crash, because tests only check the cases someone thought of.
- What was hard, and how I got past it: finding the gap in `cleanReference`. I first said `undefined`, which was wrong, and then saw that `null` gets through and stops the whole call.
- What I will learn next on my own: how a bookkeeper really reconciles bank lines, so I can judge these rules.
