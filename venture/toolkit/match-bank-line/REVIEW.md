# Review: match.ts

The checklist below is my review of the first version (commit `d6dad49`), against `SPEC.md` on 2026-12-28, with all 12 tests passing and the typecheck clean.

## The checklist

**1. Does the code do only what the spec says?**
Each rule in the spec has its place in the code, and nothing is recorded or changed. The spec left four situations open, and the code reads them like this:

- No reference on the line, one candidate without a reference and one with: review, with both ids.
- Amount zero and a foreign currency together: an error, because the input is checked first.
- One bad transaction in the list: the whole call is an error.
- `usd` and `USD`: different currencies, so review.

I accept three of them. The third should change: one bad transaction should not stop the whole call. It should be skipped, and the answer should list its id.

**2. Did Claude change a test to make it pass?**
No. `match.test.ts` was committed in `bd8f313`, before `match.ts` existed, and Git shows no change to it since.

**3. Is any case in the spec untested?**
All 12 cases have a test. Some rules have none: a transaction dated after the bank line, a date that doesn't exist, an amount that is not a whole number, a currency that is not three letters, spaces around a reference, and the four situations above.

**4. What happens with empty input, a wrong type or a huge list?**

- Empty list: `no_match` (case 11).
- Empty date, or an amount sent as text: a clear error.
- 200,000 transactions: an answer in under a second.
- A `reference` of `null`: the call crashes (see below).

**5. Is there anything I can't explain?**
No. I read every line of `match.ts` and can explain it.

## The mistake or gap I caught

`cleanReference(null)` crashes. The default `= ""` only covers a missing reference (`undefined`), and `null` goes on to `.trim()`. A database often sends `null` for an empty field. The whole call then stops with an error, so the other transactions are not checked either. No test covers it, and all 12 tests passed.

## What changed after the review

- `null` counts as no reference (case 13).
- A bad transaction is skipped, and its id comes back in `skippedIds` (case 20). If it has the same amount as the bank line, the line goes to review, because the bad record could be the real payment (cases 14 and 21).
- A `reference` that is a number now gives a clear error on the bank line (case 15). On a transaction, it is skipped like any other bad record.
- Cases 16 to 19 now test rules that had no test: dates after the bank line, and candidates with and without a reference.
- Cases 22 to 25 test the rules that were still untested: a bad date, amount or currency on the bank line, and spaces around a reference.

All 25 tests pass and the typecheck is clean.
