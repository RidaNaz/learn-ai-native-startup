// The agent loop: call the model, run the tool it asks for, send the result back, repeat.
import type { Block, CallModel, Message, ModelResponse } from "./model.ts";
import { lookupCategories, lookupCategoriesDefinition } from "./tool.ts";

export type Price = { inputPerMillion: number; outputPerMillion: number };

export type Options = {
  task: string;
  model: string;
  callModel: CallModel;
  price?: Price; // only needed when the provider doesn't report the bill
  maxTurns?: number;
  maxUsd?: number;
};

// One line of the trace: what a single call used, cost and asked for.
export type Call = {
  turn: number;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  milliseconds: number;
  stopReason: string;
  toolRequests: { name: string; input: unknown }[];
};

export type Result = {
  stopped: "answer" | "turn_cap" | "dollar_cap" | "other";
  answer: string | null;
  totalCostUsd: number;
  calls: Call[];
};

// The real bill for one call. It never guesses $0 for a paid model, or the dollar cap would be silently off.
function billFor(model: string, usage: ModelResponse["usage"], price?: Price): number {
  if (typeof usage.cost === "number") return usage.cost;
  if (model.endsWith(":free")) return 0;
  if (!price) throw new Error(`No cost reported and no price given for ${model}: the dollar cap can't work`);
  return (usage.input_tokens * price.inputPerMillion + usage.output_tokens * price.outputPerMillion) / 1_000_000;
}

export async function runLoop({ task, model, callModel, price, maxTurns = 5, maxUsd = 0.05 }: Options): Promise<Result> {
  // Stop before spending anything if a paid model has no price to fall back on.
  if (!model.endsWith(":free") && !price) throw new Error(`Give a price for the paid model ${model}`);

  const messages: Message[] = [{ role: "user", content: task }];
  const calls: Call[] = [];
  let totalCostUsd = 0;
  const end = (stopped: Result["stopped"], answer: string | null = null): Result => ({ stopped, answer, totalCostUsd, calls });

  // Turn cap: a confused model can't keep the loop going for ever.
  for (let turn = 1; turn <= maxTurns; turn++) {
    const started = Date.now();
    // The whole conversation goes every time: the model remembers nothing between calls.
    const response = await callModel({ messages, tools: [lookupCategoriesDefinition] });
    const costUsd = billFor(model, response.usage, price);
    totalCostUsd += costUsd;

    const toolRequests = response.content.filter((block) => block.type === "tool_use");
    calls.push({
      turn,
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
      costUsd,
      milliseconds: Date.now() - started,
      stopReason: response.stop_reason,
      toolRequests: toolRequests.map(({ name, input }) => ({ name, input })),
    });

    const text = response.content.flatMap((block) => (block.type === "text" ? [block.text] : [])).join("\n");
    if (response.stop_reason === "end_turn") return end("answer", text);
    // Cut off, refused, or anything else: say so instead of passing it off as an answer.
    if (response.stop_reason !== "tool_use") return end("other", text || null);
    // Dollar cap: checked before we pay for another call.
    if (totalCostUsd > maxUsd) return end("dollar_cap");

    // Run each requested tool. An error goes back to the model, so it can correct itself.
    const results: Block[] = toolRequests.map((request) => {
      try {
        if (request.name !== lookupCategoriesDefinition.name) throw new Error(`Unknown tool: ${request.name}`);
        return { type: "tool_result", tool_use_id: request.id, content: JSON.stringify(lookupCategories(request.input)) };
      } catch (error) {
        return { type: "tool_result", tool_use_id: request.id, content: (error as Error).message, is_error: true };
      }
    });
    messages.push({ role: "assistant", content: response.content }, { role: "user", content: results });
  }
  return end("turn_cap");
}
