# Decision log

**Who decided** is one of: *Me*, *Rail* (a rule of the academy), *Default I kept* (an academy default), *My AI's suggestion I accepted*. A change of mind is a new dated row, never a rewrite.

| Date | Decision | Options considered | Who decided | Why | Evidence | What would change it |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 | Build Ledger Desk (working name), bookkeeping and monthly close for small businesses and retailers | Ledger Desk (academy default); a venture of my own | Default I kept | I studied commerce and accounting, and I have built AI agents, so Ledger Desk uses both. I have not seen a shop's books firsthand, so I still have to test the problem. | [Step 00, founder check C](../../step-00-readiness-check/NOTES.md) | Fewer than 3 of 10 shop owners agreeing to a pilot or payment, or finding that they do not see month-end bookkeeping as a problem. |
| 2026-12-25 | First customer to test: a single-owner general store | Medical store (my first pick, then changed); wholesaler; every small business; general store | My AI's suggestion I accepted | A narrow group that should be easier to find for interviews | Assumption only; no shop seen firsthand | Interviews in steps 11 and 12 pointing to another kind of shop |
| 2026-12-25 | The five points below, and three unknowns, from the co-founder interview | Options my AI offered for each question, most marked recommended | My AI's suggestion I accepted (the reach route, online then introductions, was my own pick among them) | A starting position to test with real shop owners | None yet; all assumptions | Fewer than 3 of 10 shop owners agreeing to a pilot or payment |
| 2026-12-26 | Step 2's model calls go to a free model on OpenRouter, in the Messages API format | OpenRouter free model; $5 of Anthropic credit; check the Console for free credit first | My AI's suggestion I accepted | My budget is $0 and step 2 uses only made-up data | [Zero-cost workflow](../../docs/quratulain-zero-cost-ai-workflow.md#getting-an-ai-api-for-free) | Real customer data (a paid key with a spending limit first), or a free model that can't call tools reliably |
| 2026-12-26 | Worker caps: 5 turns and 5 cents per run; the dollar cap counts the real bill | Dollar cap counts the real bill; dollar cap counts a paid model's list price | Me | I think counting the real bill is the best practice, not an imaginary one. | None yet | When we move to a paid model. |
| 2026-12-28 | Step 3: match-bank-line never guesses: two or more matches, a different reference, or a foreign currency go to review | Two matches: review, closest date, or oldest. Different reference: no match, review, or ignore it. Foreign currency: review, match without converting, or convert | Me | Where the function would have to guess, it should not decide; the accountant should | None yet; an accountant has not confirmed the rules ([spec](../toolkit/match-bank-line/SPEC.md)) | The accountant or real bank lines showing that too many correct matches go to review or are refused |
| 2026-12-28 | Step 3: match-bank-line skips a bad transaction in the list and returns its id, instead of stopping the whole call. A bad bank line is still an error | Stop with an error (what the code did); skip it silently; skip it and return its id; send the line to review | Me | The accountant can see the bad record and fix it | None yet; an accountant has not confirmed the rules ([spec](../toolkit/match-bank-line/SPEC.md)) | Bad records turning out to be common, or a skipped one being the real payment |
| 2026-12-28 | Step 3: A skipped transaction with the same amount as the bank line sends the line to review, instead of a match or no match | Review; keep the match and leave the caller to check `skippedIds` | My AI's suggestion I accepted | The bad record may be the real payment, and a wrong match is silent | None yet; an accountant has not confirmed the rules ([spec](../toolkit/match-bank-line/SPEC.md)) | Bad records being common enough to send many lines to review |

## Co-founder interview, 2026-12-25

**What we agree on**

1. **Problem (assumption):** a general store's records are scattered, so the month is closed late or not fully.
2. **First customer:** a single-owner general store that works from a paper ledger and receipts (assumption).
3. **Why me:** commerce studies and experience building AI agents. No firsthand experience of a shop.
4. **Promise (assumption):** send a receipt or voice note on WhatsApp and get the month-end books ready, saving time.
5. **Reach and stop rule:** online first, then introductions. If fewer than 3 of 10 interviewed owners agree to a pilot or payment, I change the idea.

**Three biggest unknowns**

1. Will a general store owner pay every month?
2. Can I reach 10 shop owners? The online route is weak.
3. Do owners see scattered records as a big enough problem to share their data?

**Where my AI disagreed:** it advised also visiting nearby shops in person, not relying on online messages and introductions.
