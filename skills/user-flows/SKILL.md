---
name: user-flows
description: Map a user flow from the code, confirm its expected behavior with the user, and write a flow doc that code-crawl can trace. Use when the user asks to map, write, document or outline a flow, and as the first step of a code crawl without a flow doc.
---

# User flows

A flow doc records what *should* happen when one actor completes one goal, step by step, anchored to the code for each step. `code-crawl` reads it to find where the code differs.

Expected behavior comes from the user, not from the code. A doc written only from the code repeats its bugs: the code proposes a draft, and the user decides what is correct.

Write one file per flow to `<scratchpad>/flows/<flow>.md`, never into the repository, and give its full path at the end.

## 1. Draft from the code

Find the entry point (a route, page, command or trigger) and follow the flow forward:

- what each screen shows and which actions it offers;
- each action's handler: submits, requests, navigation, guards (auth, role, flags);
- the states of each step: loading, empty, error, success, stale or partial data;
- branches: roles, payment methods, flags, retry, refresh, back navigation.

Write each step as a user action and the system's response, with `file:line` anchors. Keep the doc readable without the code. Check domain terms against the project's glossary when one exists.

When the user asks to map the flow with personas, read their cards (see the `personas` skill). The cards describe situations, not behaviors: for each persona, infer what they would do in this flow and why, citing the card line, and add each inference as a branch tagged `<Persona>: <reason>`, with an anchor (anchored or unanchored) like any other branch. Add only inferences that lead to a case to check; drop ones that rule a case out ("shops in one sitting → no interruption"). Ask the user which persona branches to keep.

## 2. Interview the user

Show the draft and ask in batches of two or three questions; use a choice tool when answers are discrete. Ask about steps where the draft guessed, behavior that looks surprising ("the card error stays after you switch to a saved card; intended?"), edge cases with no code, and scope. Do not ask what the code settles clearly. Stop when each step has an expectation the user stated or accepted.

When the request already states expectations, record them as stated and do not ask about them again, even when the code disagrees. That difference is what the crawl looks for.

When the user cannot answer during the run (a subagent or batch job), write every open question into the doc, mark the doc as an unconfirmed draft, and end with at most three questions: the ones that affect the most steps.

## 3. Check against the code

For each step, confirm that the anchor exists and handles the step. Mark it `anchored`, or `unanchored` when no code handles an expected behavior; that is often a bug already. Fix wrong anchors. Do not change the user's expectations.

## Template

```md
# <Flow>

- Actor: <role> · Goal: <one sentence> · Entry: <route or trigger>
- Preconditions: <…>
- Commit: <short sha> · Out of scope: <…>

## Steps

1. **<User action>** → <expected response>
   - States: loading <…> · error <…> · empty <…> (on every step; `n/a` when a state cannot occur)
   - Anchor: `path/file.tsx:42` (anchored | unanchored)

## Branches

- **<Condition>** (at step N): <expected behavior>. Anchor: `…`

## Open questions

- <undecided items; code-crawl reports them as Questions>
```