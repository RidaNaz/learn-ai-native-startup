# Spec: match-bank-line

Match one bank line to a transaction already recorded in the books, or say why not. It only reads and answers: it changes nothing. A wrong match is worse than no match.

The rules are a draft. A qualified accountant must confirm them before a customer relies on them.

## Input

`matchBankLine(line, transactions, businessCurrency)`

- `line`: `date` (`YYYY-MM-DD`), `amount` (whole cents; positive is money in, negative is money out), `currency` (three letters), `reference` (optional text; may be `null`)
- `transactions`: a list of the same fields, each with an `id`. The caller passes only transactions not matched yet.
- `businessCurrency`: three letters

## Output

One of:

- `{ status: "matched", transactionId }`
- `{ status: "no_match" }`
- `{ status: "needs_review", reason: "several_matches" | "reference_mismatch" | "foreign_currency" | "invalid_candidate", candidateIds }`

When a transaction was skipped (rule 7), the answer also has `skippedIds`, in input order. Otherwise it is left out.

## Rules

1. If the line's currency is not the business currency: `needs_review`, `foreign_currency`, with no candidates. Nothing is converted.
2. A candidate has the same currency and exactly the same amount, sign included.
3. Its date is at most 3 calendar days before or after the line's date. Day 3 counts; day 4 does not.
4. References are compared without capital letters or spaces at either end. An empty reference or `null` counts as none.
   - If any candidate has the same reference as the line, only those candidates stay.
   - Otherwise, if the line has a reference and any candidate has a different one: `needs_review`, `reference_mismatch`, with the ids of all candidates.
5. Otherwise, one candidate: `matched`. None: `no_match`. Two or more: `needs_review`, `several_matches`, with their ids in input order. Never pick the closest date.
6. Transactions are never added together.
7. An entry is invalid if its date doesn't exist, its amount is zero or not a whole number, its currency is not three letters, or its reference is neither text nor `null`. An invalid bank line throws an error, and so does an invalid business currency. An invalid transaction is skipped, and its id is listed in `skippedIds`.
8. If a skipped transaction has the same amount as the line, it could be the real one. An answer that would be `matched` or `no_match` becomes `needs_review`, `invalid_candidate`, with the ids of the valid candidates that were left.

## Cases

The business currency is USD. The line is dated 2026-03-10 unless said otherwise.

| # | Bank line | Recorded transactions | Expected |
| --- | --- | --- | --- |
| 1 | -5000, no reference | T1: -5000, 03-09 | matched T1 |
| 2 | -5000 | T1: -5000, 03-07 (3 days) | matched T1 |
| 3 | -5000 | T1: -5000, 03-06 (4 days) | no_match |
| 4 | -5000 | T1: -5000, 03-10; T2: -5000, 03-09 | needs_review, several_matches, T1 and T2 |
| 5 | -5000, ref `INV-7` | T1: -5000, no reference; T2: -5000, ref `inv-7` | matched T2 |
| 6 | -5000, ref `INV-7` | T1: -5000, ref `INV-8` | needs_review, reference_mismatch, T1 |
| 7 | -5000 (one payment for two bills) | T1: -3000; T2: -2000 | no_match |
| 8 | +2500 (refund received) | T1: -2500 (the purchase); T2: +2500 (the recorded refund) | matched T2 |
| 9 | +2500 | T1: -2500 | no_match |
| 10 | -5000 EUR | T1: -5000 EUR | needs_review, foreign_currency, no ids |
| 11 | -5000 | empty list | no_match |
| 12 | amount 0 | any | error |
| 13 | -5000, ref `null` | T1: -5000, ref `null` | matched T1 |
| 14 | -5000 | T1: -5000; T2: -5000, date 2026-02-30 | needs_review, invalid_candidate, T1; skippedIds T2 |
| 15 | -5000, ref `7` (a number, not text) | T1: -5000 | error |
| 16 | -5000 | T1: -5000, 03-13 (3 days after) | matched T1 |
| 17 | -5000 | T1: -5000, 03-14 (4 days after) | no_match |
| 18 | -5000, no reference | T1: -5000, ref `INV-8` | matched T1 |
| 19 | -5000, ref `INV-7` | T1: -5000, no reference; T2: -5000, ref `INV-8` | needs_review, reference_mismatch, T1 and T2 |
| 20 | -5000 | T1: -5000; T2: -3000, date 2026-02-30 | matched T1, skippedIds T2 |
| 21 | -5000 | T1: -5000, date 2026-02-30 | needs_review, invalid_candidate, no ids; skippedIds T1 |
| 22 | -5000, date 2026-02-30 | T1: -5000 | error |
| 23 | amount -50.5 | T1: -5000 | error |
| 24 | -5000 `US` | T1: -5000 | error |
| 25 | -5000, ref ` INV-7 ` (spaces around it) | T1: -5000, ref `INV-7` | matched T1 |

## Not in scope

Currency conversion, split or part payments, bank fees taken from an amount, matching by names, and recording or changing anything.
