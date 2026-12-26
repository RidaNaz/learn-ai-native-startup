// One model call: OpenRouter's copy of the Anthropic Messages API, with plain fetch.
// Why its own file: tests swap this function for recorded answers, so they need no key.
export const MODEL = "nvidia/nemotron-3.5-lightning:free";

export type Block =
  | { type: "text"; text: string }
  | { type: "tool_use"; id: string; name: string; input: unknown }
  | { type: "tool_result"; tool_use_id: string; content: string; is_error?: boolean };

export type Message = { role: "user" | "assistant"; content: string | Block[] };

export type ModelResponse = {
  content: Block[];
  stop_reason: string; // "tool_use": it wants a tool. "end_turn": it has answered.
  usage: { input_tokens: number; output_tokens: number; cost?: number | null }; // cost: the real bill, in US dollars
};

export type CallModel = (request: { messages: Message[]; tools: object[] }) => Promise<ModelResponse>;

export const callOpenRouter: CallModel = async ({ messages, tools }) => {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key || key === "put-your-key-here") throw new Error("Put your key in .env as OPENROUTER_API_KEY");

  const response = await fetch("https://openrouter.ai/api/v1/messages", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    // max_tokens limits one answer; the loop's caps limit the whole run.
    body: JSON.stringify({ model: MODEL, max_tokens: 2000, messages, tools }),
    signal: AbortSignal.timeout(120_000), // so a stuck call can't hang the run
  });
  if (!response.ok) throw new Error(`Model call failed: ${response.status} ${await response.text()}`);
  return (await response.json()) as ModelResponse;
};
