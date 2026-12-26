// One real run. Writes trace.json, and keeps the model's answers so the tests can replay them.
import { existsSync, writeFileSync } from "node:fs";
import { runLoop } from "./loop.ts";
import { callOpenRouter, MODEL, type ModelResponse } from "./model.ts";

const task = "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why.";
const recorded: ModelResponse[] = [];

const result = await runLoop({
  task,
  model: MODEL,
  callModel: async (request) => {
    const response = await callOpenRouter(request);
    recorded.push(response);
    return response;
  },
});

writeFileSync("trace.json", JSON.stringify({ date: new Date().toISOString(), model: MODEL, task, ...result }, null, 2) + "\n");
// Keep the first recording: the tests expect its answers. Delete the file to record again.
if (!existsSync("test/fixtures/run.json")) writeFileSync("test/fixtures/run.json", JSON.stringify(recorded, null, 2) + "\n");
console.log(JSON.stringify(result, null, 2));
