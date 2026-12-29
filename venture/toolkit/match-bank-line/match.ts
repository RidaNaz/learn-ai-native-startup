// Matches one bank line to a transaction already in the books, or says why not. The rules are in SPEC.md.

export type BankLine = {
  date: string; // YYYY-MM-DD
  amount: number; // whole cents; positive is money in, negative is money out
  currency: string; // three letters
  reference?: string | null;
};

export type Transaction = BankLine & { id: string };

type Answer =
  | { status: "matched"; transactionId: string }
  | { status: "no_match" }
  | { status: "needs_review"; reason: "several_matches" | "reference_mismatch" | "foreign_currency" | "invalid_candidate"; candidateIds: string[] };

// skippedIds is there only when an invalid transaction was left out.
export type MatchResult = Answer & { skippedIds?: string[] };

const MAX_DAYS_APART = 3;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function matchBankLine(line: BankLine, transactions: Transaction[], businessCurrency: string): MatchResult {
  // Rule 7: an invalid bank line stops the call; an invalid transaction is skipped and reported.
  if (!isCurrency(businessCurrency)) throw new Error(`Business currency must be three letters: ${businessCurrency}`);
  const problem = problemWith(line);
  if (problem) throw new Error(problem);

  const valid = transactions.filter((transaction) => !problemWith(transaction));
  const skipped = transactions.filter((transaction) => problemWith(transaction));

  const answer = findMatch(line, valid, businessCurrency);
  if (skipped.length === 0) return answer;
  return { ...doubtIfSkipped(answer, line, skipped), skippedIds: skipped.map((transaction) => transaction.id) };
}

// Rule 8: a skipped transaction with the line's amount could be the real one, so a person decides.
function doubtIfSkipped(answer: Answer, line: BankLine, skipped: Transaction[]): Answer {
  if (answer.status === "needs_review" || !skipped.some((transaction) => transaction.amount === line.amount)) return answer;
  return { status: "needs_review", reason: "invalid_candidate", candidateIds: answer.status === "matched" ? [answer.transactionId] : [] };
}

function findMatch(line: BankLine, transactions: Transaction[], businessCurrency: string): Answer {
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
function decide(candidates: Transaction[]): Answer {
  const [first, second] = candidates;
  if (!first) return { status: "no_match" };
  if (!second) return { status: "matched", transactionId: first.id };
  return review("several_matches", candidates);
}

function review(reason: Extract<Answer, { status: "needs_review" }>["reason"], candidates: Transaction[]): Answer {
  return { status: "needs_review", reason, candidateIds: candidates.map((candidate) => candidate.id) };
}

// Both undefined and null mean there is no reference.
function cleanReference(reference: string | null | undefined): string {
  return (reference ?? "").trim().toLowerCase();
}

function daysApart(a: string, b: string): number {
  return Math.abs(toTime(a) - toTime(b)) / MS_PER_DAY;
}

// Midnight UTC, so a clock change never makes a day longer or shorter.
function toTime(date: string): number {
  return Date.parse(`${date}T00:00:00Z`);
}

// Says what is wrong with an entry, or nothing if it is valid.
function problemWith({ date, amount, currency, reference }: BankLine): string | undefined {
  const time = toTime(date);
  // Writing the date back out catches one that doesn't exist, such as 2026-02-30.
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== date) return `Not a real date: ${date}`;
  if (!Number.isInteger(amount) || amount === 0) return `Amount must be whole cents and not zero: ${amount}`;
  if (!isCurrency(currency)) return `Currency must be three letters: ${currency}`;
  if (reference != null && typeof reference !== "string") return `Reference must be text: ${reference}`;
}

function isCurrency(currency: string): boolean {
  return /^[a-z]{3}$/i.test(currency);
}
