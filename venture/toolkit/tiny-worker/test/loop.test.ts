// The loop, tested from the model's recorded answers: no key, no network, no cost.
import { readFileSync } from "node:fs";
import { describe, expect, test, vi } from "vitest";
import { runLoop } from "../src/loop.ts";
import type { CallModel, Message, ModelResponse } from "../src/model.ts";

const recorded = JSON.parse(readFileSync(new URL("fixtures/run.json", import.meta.url), "utf8")) as ModelResponse[];
const [asksForTool] = recorded as [ModelResponse];

// Any real network call fails the test.
vi.stubGlobal("fetch", () => {
  throw new Error("tests must not use the network");
});

// Plays the given answers in order, and keeps what the loop sent each time.
function replay(answers: ModelResponse[]) {
  const sent: Message[][] = [];
  const callModel: CallModel = async ({ messages }) => {
    sent.push(structuredClone(messages));
    const answer = answers[sent.length - 1];
    if (!answer) throw new Error("the loop made more calls than were recorded");
    return answer;
  };
  return { callModel, sent };
}

const forever = (answer: ModelResponse): CallModel => async () => answer;
const costing = (answer: ModelResponse, cost: number): ModelResponse => ({ ...answer, usage: { ...answer.usage, cost } });

describe("the recorded run", () => {
  test("calls the tool once with the right input, sends the result back, and stops on the answer", async () => {
    const { callModel, sent } = replay(recorded);
    const result = await runLoop({ task: "suggest a category", model: "recorded:free", callModel });

    expect(result.calls.flatMap((call) => call.toolRequests)).toEqual([{ name: "lookupCategories", input: { direction: "money_out" } }]);
    expect(JSON.stringify(sent[1]?.at(-1))).toContain("Ingredients");
    expect(result.stopped).toBe("answer");
    expect(result.answer).toContain("Ingredients");
    expect(result.calls).toHaveLength(2);
  });
});

describe("the caps", () => {
  test("a model that keeps asking for the tool stops at five turns, with the reason", async () => {
    const result = await runLoop({ task: "x", model: "recorded:free", callModel: forever(asksForTool) });
    expect(result).toMatchObject({ stopped: "turn_cap", answer: null });
    expect(result.calls).toHaveLength(5);
  });

  test("the run stops when the real bill passes five cents", async () => {
    const result = await runLoop({ task: "x", model: "paid", price: { inputPerMillion: 1, outputPerMillion: 5 }, callModel: forever(costing(asksForTool, 0.03)) });
    expect(result.stopped).toBe("dollar_cap");
    expect(result.calls).toHaveLength(2);
    expect(result.totalCostUsd).toBeCloseTo(0.06);
  });

  test("without a reported bill, a paid model is priced from its tokens", async () => {
    const result = await runLoop({ task: "x", model: "paid", price: { inputPerMillion: 100, outputPerMillion: 500 }, callModel: forever(costing(asksForTool, undefined as unknown as number)) });
    expect(result.stopped).toBe("dollar_cap");
  });

  test("a paid model with no price is refused before any call", async () => {
    const callModel = vi.fn(forever(asksForTool));
    await expect(runLoop({ task: "x", model: "paid", callModel })).rejects.toThrow("price");
    expect(callModel).not.toHaveBeenCalled();
  });
});
