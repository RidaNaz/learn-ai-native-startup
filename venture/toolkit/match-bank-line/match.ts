// Matches one bank line to a transaction already in the books, or says why not. The rules are in SPEC.md.

export type BankLine = {
  date: string; // YYYY-MM-DD
  amount: number; // whole cents; positive is money in, negative is money out
  currency: string; // three letters
  reference?: string;
};

export type Transaction = BankLine & { id: string };

export type MatchResult =
  | { status: "matched"; transactionId: string }
  | { status: "no_match" }
  | { status: "needs_review"; reason: "several_matches" | "reference_mismatch" | "foreign_currency"; candidateIds: string[] };

const MAX_DAYS_APART = 3;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function matchBankLine(line: BankLine, transactions: Transaction[], businessCurrency: string): MatchResult {
  // Rule 7: refuse invalid input before deciding anything.
  checkCurrency(businessCurrency);
  checkEntry(line);
  transactions.forEach(checkEntry);

  // Rule 1: nothing is converted, so a person looks at it.
  if (line.currency !== businessCurrency) return review("foreign_currency", []);

  // Rules 2 and 3.
  const candidates = transactions.filter(
    (transaction) =>
      transaction.currency === line.currency &&
      transaction.amount === line.amount &&
      daysApart(transaction.date, line.date) <= MAX_DAYS_APART,
  );

  // Rule 4: only a line that has a reference can agree or disagree with one.
  const lineReference = cleanReference(line.reference);
  if (lineReference !== "") {
    const sameReference = candidates.filter((candidate) => cleanReference(candidate.reference) === lineReference);
    if (sameReference.length > 0) return decide(sameReference);
    if (candidates.some((candidate) => cleanReference(candidate.reference) !== "")) return review("reference_mismatch", candidates);
  }

  return decide(candidates);
}

// Rule 5: one candidate is a match; with two or more it never picks.
function decide(candidates: Transaction[]): MatchResult {
  const [first, second] = candidates;
  if (!first) return { status: "no_match" };
  if (!second) return { status: "matched", transactionId: first.id };
  return review("several_matches", candidates);
}

function review(reason: Extract<MatchResult, { status: "needs_review" }>["reason"], candidates: Transaction[]): MatchResult {
  return { status: "needs_review", reason, candidateIds: candidates.map((candidate) => candidate.id) };
}

function cleanReference(reference = ""): string {
  return reference.trim().toLowerCase();
}

function daysApart(a: string, b: string): number {
  return Math.abs(toTime(a) - toTime(b)) / MS_PER_DAY;
}

// Midnight UTC, so a clock change never makes a day longer or shorter.
function toTime(date: string): number {
  return Date.parse(`${date}T00:00:00Z`);
}

function checkEntry({ date, amount, currency }: BankLine): void {
  const time = toTime(date);
  // Writing the date back out catches one that doesn't exist, such as 2026-02-30.
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== date) throw new Error(`Not a real date: ${date}`);
  if (!Number.isInteger(amount) || amount === 0) throw new Error(`Amount must be whole cents and not zero: ${amount}`);
  checkCurrency(currency);
}

function checkCurrency(currency: string): void {
  if (!/^[a-z]{3}$/i.test(currency)) throw new Error(`Currency must be three letters: ${currency}`);
}
