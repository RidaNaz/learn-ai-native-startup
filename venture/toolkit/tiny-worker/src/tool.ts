// The one tool: the chart of accounts of a made-up bakery. All data is made up.
// Why: the model can't know this business's categories, so it has to ask for them.
const CHART = {
  money_out: ["Ingredients (flour, sugar, dairy)", "Packaging", "Rent", "Electricity and gas", "Staff wages", "Equipment repairs", "Bank charges"],
  money_in: ["Counter sales", "Wholesale orders", "Owner's money put in"],
};

// What the model is told about the tool. It chooses the tool from this text.
// The business is fixed here, in code: the model never picks whose books it reads.
export const lookupCategoriesDefinition = {
  name: "lookupCategories",
  description: "Returns this bakery's bookkeeping categories. Call it before suggesting a category for a bank line.",
  input_schema: {
    type: "object",
    properties: {
      direction: { type: "string", enum: ["money_out", "money_in"], description: "A DR line on the bank statement is money_out, CR is money_in." },
    },
    required: ["direction"],
  },
};

// The function your code runs when the model asks. It checks the input, because a model can send anything.
export function lookupCategories(input: unknown): string[] {
  const direction = (input as { direction?: unknown } | null)?.direction;
  if (direction !== "money_out" && direction !== "money_in") {
    throw new Error("direction must be money_out or money_in");
  }
  return CHART[direction];
}
