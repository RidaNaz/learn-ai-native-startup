Done when: my venture folder has its instructions, first decisions and founder bio, my AI cannot commit or push, and I have read the diff, committed, tagged `step-01-done` and pushed it.

Route: On my own
Hours: in class (build sessions) about 2 · at home 0 · with real people 0 · total about 2

# Step 01 notes: Your founder workspace

## What I did

I set up my company folder, `venture/`, with `CLAUDE.md` and `AGENTS.md` (the rules every session follows), a decision log and an evidence folder. I gave my AI the facts for a one-page founder bio (`venture/founder-bio.md`), which was then improved in two graded rounds. In a ten-question interview I chose a single-owner general store as my first customer to test. I blocked my AI from committing and pushing, and set it to ask before deleting or installing. There is nothing to run yet.

## What Claude may run without asking

Rules are in `.claude/settings.local.json` (on my computer, not committed).

- **Without asking:** reading and searching files in this folder, and editing files when the session is in Accept edits mode. In auto mode it can also run other commands that an automated check allows.
- **Asks first:** deleting (`rm`, `del`, `Remove-Item`, `git rm`, `git clean`), installing (`npm`, `pip`, `winget`), deploying, rollback, remote migrations and Cloudflare deletes.
- **Blocked:** `git commit`, `git push`, step tags and setting secrets.

## Dr. Gilsdorf rounds

Grades of `venture/founder-bio.md` (clear / specific / honest about what I haven't done):

- Round 1: 8.5/10, 7.5/10, 9.5/10. 309 words, over the 250 to 300 limit; the lack of shop experience was said twice; my own share at Fraga and Vizara is thin.
- Round 2: 9.5/10, 7.5/10, 9.5/10. Cut to length and removed the repetition. "Specific" stays at 7.5 until I say what I did at Fraga and Vizara; nothing was made up to raise it.

Grades of the whole step, end-of-step review on 2026-12-26 (correctness / safety and privacy / clarity):

- Round 1: 9/10, 9.5/10, 8.5/10. The work check report had two bullets run together and still said the work was not committed; no secrets, contact details or customer data were found.
- Round 2: 9.5/10, 9.5/10, 9.5/10. Both fixed. Still open: my share at Vizara is not written; the "asks first" rules have not been tried.

## What I would do differently

Next time I would write my own answer to each interview question before looking at my AI's options, because I mostly took the recommended ones.

## Practice

Practice: 11 of 11 (1 B, 2 D, 3 A, 4 C D, 5 A, 6 B, 7 C, 8 B, 9 C, 10 D, 11 A)
Missed: none

## Reflection

- What I learned: a written instruction only asks my AI not to commit, but a permission setting actually stops it.
- What was hard, and how I got past it: writing the brief for my bio was hard. I got past it by answering one short question at a time for each of its four parts.
- What I will learn next on my own: how a general store records its sales, credit and cash at month end, by reading about it and asking my accountant.
