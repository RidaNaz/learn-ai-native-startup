import { expect, test } from "vitest";
import { matchBankLine } from "./match.ts";

// A normal bank line or transaction: each test states only what differs.
function line(fields: { amount?: number; currency?: string; reference?: string | null } = {}) {
  return { date: "2026-03-10", amount: -5000, currency: "USD", ...fields };
}

function tx(
  id: string,
  fields: { date?: string; amount?: number; currency?: string; reference?: string | null } = {},
) {
  return { id, ...line(), ...fields };
}

const run = (bankLine: ReturnType<typeof line>, transactions: ReturnType<typeof tx>[]) =>
  matchBankLine(bankLine, transactions, "USD");

const matched = (transactionId: string) => ({ status: "matched", transactionId });
const noMatch = { status: "no_match" };
const review = (reason: string, candidateIds: string[]) => ({
  status: "needs_review",
  reason,
  candidateIds,
});

test("case 1: one transaction a day earlier matches", () => {
  expect(run(line(), [tx("T1", { date: "2026-03-09" })])).toEqual(matched("T1"));
});

test("case 2: 3 days apart still matches", () => {
  expect(run(line(), [tx("T1", { date: "2026-03-07" })])).toEqual(matched("T1"));
});

test("case 3: 4 days apart does not match", () => {
  expect(run(line(), [tx("T1", { date: "2026-03-06" })])).toEqual(noMatch);
});

test("case 4: two candidates go to review, not to the closest date", () => {
  const transactions = [tx("T1"), tx("T2", { date: "2026-03-09" })];
  expect(run(line(), transactions)).toEqual(review("several_matches", ["T1", "T2"]));
});

test("case 5: the same reference wins, ignoring capital letters", () => {
  const transactions = [tx("T1"), tx("T2", { reference: "inv-7" })];
  expect(run(line({ reference: "INV-7" }), transactions)).toEqual(matched("T2"));
});

test("case 6: a different reference goes to review", () => {
  const transactions = [tx("T1", { reference: "INV-8" })];
  expect(run(line({ reference: "INV-7" }), transactions)).toEqual(
    review("reference_mismatch", ["T1"]),
  );
});

test("case 7: transactions are not added together", () => {
  const transactions = [tx("T1", { amount: -3000 }), tx("T2", { amount: -2000 })];
  expect(run(line(), transactions)).toEqual(noMatch);
});

test("case 8: a refund matches the recorded refund, not the purchase", () => {
  const transactions = [tx("T1", { amount: -2500 }), tx("T2", { amount: 2500 })];
  expect(run(line({ amount: 2500 }), transactions)).toEqual(matched("T2"));
});

test("case 9: money in does not match money out", () => {
  expect(run(line({ amount: 2500 }), [tx("T1", { amount: -2500 })])).toEqual(noMatch);
});

test("case 10: a foreign currency goes to review with no candidates", () => {
  const transactions = [tx("T1", { currency: "EUR" })];
  expect(run(line({ currency: "EUR" }), transactions)).toEqual(review("foreign_currency", []));
});

test("case 11: no recorded transactions means no match", () => {
  expect(run(line(), [])).toEqual(noMatch);
});

test("case 12: an amount of zero is an error", () => {
  expect(() => run(line({ amount: 0 }), [tx("T1")])).toThrow();
});

test("case 13: a null reference counts as no reference", () => {
  expect(run(line({ reference: null }), [tx("T1", { reference: null })])).toEqual(matched("T1"));
});

test("case 14: a skipped transaction with the same amount stops the match", () => {
  const transactions = [tx("T1"), tx("T2", { date: "2026-02-30" })];
  expect(run(line(), transactions)).toEqual({ ...review("invalid_candidate", ["T1"]), skippedIds: ["T2"] });
});

test("case 15: a bank line whose reference is not text is a clear error", () => {
  expect(() => run(line({ reference: 7 as never }), [tx("T1")])).toThrow(/^Reference must be/);
});

test("case 16: 3 days after the bank line still matches", () => {
  expect(run(line(), [tx("T1", { date: "2026-03-13" })])).toEqual(matched("T1"));
});

test("case 17: 4 days after the bank line does not match", () => {
  expect(run(line(), [tx("T1", { date: "2026-03-14" })])).toEqual(noMatch);
});

test("case 18: a line with no reference matches the only candidate, even if that one has a reference", () => {
  expect(run(line(), [tx("T1", { reference: "INV-8" })])).toEqual(matched("T1"));
});

test("case 19: with no matching reference, every candidate goes to review", () => {
  const transactions = [tx("T1"), tx("T2", { reference: "INV-8" })];
  expect(run(line({ reference: "INV-7" }), transactions)).toEqual(
    review("reference_mismatch", ["T1", "T2"]),
  );
});

test("case 20: a skipped transaction with another amount does not stop the match", () => {
  const transactions = [tx("T1"), tx("T2", { amount: -3000, date: "2026-02-30" })];
  expect(run(line(), transactions)).toEqual({ ...matched("T1"), skippedIds: ["T2"] });
});

test("case 21: a skipped transaction with the same amount is not reported as no match", () => {
  expect(run(line(), [tx("T1", { date: "2026-02-30" })])).toEqual({
    ...review("invalid_candidate", []),
    skippedIds: ["T1"],
  });
});

test("case 22: a bank line with a date that doesn't exist is an error", () => {
  expect(() => run({ ...line(), date: "2026-02-30" }, [tx("T1")])).toThrow(/^Not a real date/);
});

test("case 23: an amount that is not whole cents is an error", () => {
  expect(() => run(line({ amount: -50.5 }), [tx("T1")])).toThrow(/^Amount must be/);
});

test("case 24: a currency that is not three letters is an error", () => {
  expect(() => run(line({ currency: "US" }), [tx("T1")])).toThrow(/^Currency must be/);
});

test("case 25: spaces around a reference are ignored", () => {
  expect(run(line({ reference: " INV-7 " }), [tx("T1", { reference: "INV-7" })])).toEqual(matched("T1"));
});
