Done when: my fork is synced and opened in Claude Code with commit and push refused, both academy skills pass their self-tests, and my four founder checks and starting step are recorded.

# Step 00 notes: Are you ready?

## What I did

Synced my fork with the academy (23 December 2026), opened it in Claude Code, and added rules in `.claude/settings.local.json` that refuse `git commit`, `git push`, step tags and setting secrets, and ask before a deploy, rollback, delete or remote migration. A dry-run commit and a dry-run push were both refused.

The work-checker and practice-questions self-tests fail on native Windows ([academy issue 2](https://github.com/panaversity/learn-ai-native-startup/issues/2)). Unmodified, in WSL Ubuntu 24.04, they passed on 23 December 2026: work-checker 51 of 51 and practice-questions 33 of 33. I run both skills' scripts through WSL.

## Founder check A: time for real people

30 or more hours a week. Weekday afternoons (about 2pm to 6pm) are in shop owners' working day, and are when I can interview them.

## Founder check B: accounts and money

My monthly budget for this company is $0 while I build, on free plans. I will look at this again before step 26 (production and pilot), and step 31, whose container needs a paid Cloudflare plan.

I have a computer, a Claude plan that includes Claude Code, and a GitHub account.

## Founder check C: my venture

I am building Ledger Desk (working name), the academy's default venture. It keeps the accounting books for small businesses and retailers and closes them every month.

## Founder check D: partner or committed expert

I am a solo founder and the builder. A qualified accountant has agreed to be my expert: to write the rules of the work and sign the review contract.

## Toolkit tests

I chose to do the Founder's Toolkit rather than test out, so I did not sit the seven tests. **I start at step 1.**

| Toolkit test | Taught in |
| --- | --- |
| 1. Direct Claude Code from a spec and failure tests | Step 3 |
| 2. Read a short TypeScript file | Step 3 |
| 3. Branch, commit and push in GitHub Desktop | Step 1 |
| 4. Deploy a Worker that reads a Neon table | Step 5 |
| 5. Explain an agent loop, a tool and an MCP server | Step 2 |
| 6. Write an Agent Skill that Claude picks at the right time | Step 4 |
| 7. Build a golden set and price a model call | Step 6 |

## Reflection

- What I learned: I can set clear limits on what my AI is allowed to do. It can help with the work, but committing and pushing stay with me, and I checked with a dry run that both are refused.
- What was hard, and how I got past it: The skill self-tests failed on native Windows. I ran the same scripts in WSL Ubuntu, where they all passed, and wrote down what happened.
- What I will learn next on my own: How to branch, commit and push in GitHub Desktop, and read a diff properly before I commit it.
