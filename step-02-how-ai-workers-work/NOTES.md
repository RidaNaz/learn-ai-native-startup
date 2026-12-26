Done when: my tiny worker suggests a category for a made-up bank line with one tool and two caps, its trace shows the cost, its tests pass with no key, and I can explain what it will and will not do.

Route: On my own
Hours: in class (build sessions) about 2 · at home 0 · with real people 0 · total about 2

# Step 02 notes: How AI Workers Work

## What I did

In this step I added a small worker in `venture/toolkit/tiny-worker/`. It has one tool, `lookupCategories`, which returns a made-up chart of accounts for a bakery. Its loop stops when the model gives its answer, after five model calls, or when the real bill passes five cents. Every call is written to a trace. In the real run (2026-12-26) it suggested "Ingredients" for a made-up flour line, in two calls, at $0 (`trace.json`). To run it, I put a key in `.env`, then run `npm install` and `npm start`. `npm test` works without a key.

What it will do: suggest a category for a bank line and say why. What it will not do: record anything, change any books, or replace a check by an accountant.

## The six words

- **Model:** it reads text and writes what should come next. It can't run anything itself, and it doesn't remember one call in the next.
- **Token:** a small piece of a word. The model counts text in tokens, and a paid model charges for them.
- **Tool:** a function in my code. The model asks for it, and my code runs it.
- **Agent loop:** I call the model, run the tool it asks for, send the result back, and repeat until it answers or a limit stops it.
- **MCP server:** a standard way to offer tools, so different AI apps can use the same ones.
- **AI Worker:** an agent loop I can rely on, with a job, tools, memory, limits, someone who reviews it, and a known cost for each result.

## Dr. Gilsdorf rounds

AI's grades, end-of-step review on 2026-12-26 (correctness / safety and privacy / clarity). No second AI: step 2 is not a milestone.

- Round 1: 9/10, 9.5/10, 7.5/10. Running the worker again would overwrite the recorded answers the tests depend on; the notes did not say what the step added.
- Round 2: 9.5/10, 9.5/10, 8.5/10. The recording is now kept; 5 tests and the typecheck pass; a summary was added. Still open: the Console spending limit item is not met.

## Done by hand or skipped

- Model provider: I use a free model on OpenRouter, not an Anthropic Console key, because my budget is $0. So the checklist item "Your Console workspace has a spending limit" is not met as written.
- Model that ran: `nvidia/nemotron-3.5-lightning:free` (2026-12-26). `z-ai/glm-5.3:free` and `google/gemma-4-31b-it:free` answered 429 (busy), and `nvidia/nemotron-3-ultra-550b-a55b:free` answered 404.

## Practice

Practice: 11 of 11 (1 D, 2 C, 3 A, 4 B, 5 C D, 6 B, 7 A, 8 C, 9 D, 10 A, 11 B)
Missed: none

## What I would do differently

Next time I would put the key in `.env` from the start and check the files before committing, and I would try my AI's check questions on the loop myself before asking for the answers.

## Reflection

- What I learned: my code runs the tool, not the model. A cap works because the code enforces it; a prompt only asks. The 5-cent cap is for the whole run, not for each turn.
- What was hard, and how I got past it: my key went into `.env.example`, which Git saves, so I moved it to `.env` before committing. Some free models were busy (429) or missing (404), so I kept trying until a `nemotron` model ran.
- What I will learn next on my own: TypeScript, and how to build an MCP server.
