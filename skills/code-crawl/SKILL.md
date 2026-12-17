---
name: code-crawl
description: Walk a user flow through the code without running the app, and report gaps between the flow's expected behavior and the code as Major, Minor, UX, Nitpick and Question findings. Use when the user asks to crawl, trace, walk through or audit a flow in code, or to find bugs in a flow before QA.
---

# Code crawl

Read the code as a user moves through the product, one step at a time, and compare each step with the flow doc. Do not run the app.

## Input

- Use the flow doc the user gives, or one written earlier in the session. With none, use `user-flows` first: expected behavior must come from the user, and a crawl of the code against itself finds only code smells.
- When the doc's `Commit` differs from `HEAD`, check its anchors again first.
- Crawl in a single pass. When the user asks for a parallel crawl, give step groups to subagents with the flow doc and this file, then merge: remove duplicates, verify each Major yourself, align severities.

## Personas

When the user asks to crawl as a persona or with personas, read their cards first (see the `personas` skill). Add their scenarios to the steps and branches you trace, name the persona in each **Trigger** it explains, and rate **Likelihood** for the persona and overall when they differ: `common for Mei · rare overall`. Without that request, ignore persona cards.

## First pass: each step

1. Before tracing, split the step's expectation in the doc into separate outcomes: the data it changes, the screen or route the user ends on, the message shown. Check each outcome on its own; a finding about one does not settle the others.
2. Start at the anchor. Follow the action to its end: handler, hook, request, error mapping, store or cache update, navigation.
3. Compare each state (loading, empty, error, success, stale) with the doc.
4. Look for swallowed or misrouted errors, stale state after retry or back navigation, missing guards, double submits, copy that contradicts behavior, and paths only the happy path reaches.
5. Treat an `unanchored` step as a finding until you find code that handles it.
6. Keep tracing a step after you find a gap in it. One symptom can have more than one cause, and one action can break two outcomes at once.
7. For the route outcome, follow the user to where they really end up: the navigation the action starts, then every redirect a mounted page or effect fires in reaction to the state the action wrote.

## Second pass: the flow as a running system

Bugs between functions do not show inside one function. Trace each item:

- **Shared-state writes**: for each store write, cache update or reset, find what reads that state while the write occurs (mounted components, effects, subscriptions) and what they do in reaction. A reset can fire a mounted page's own redirect.
- **Async order**: what happens when a request starts twice, or responses arrive out of order? List every trigger (button, Enter key, effect, retry). A disabled button guards only the button.
- **Shared caches and keys**: for each cached query, memo or selector in the flow, find every other place that reads or writes the same key, including other flows. Check whether they store different data under it (other filters, another shape, expired or deleted items), and whether the key leaves out an input that changes the result. When the doc says data arrives already filtered and the flow shows unfiltered data, look for who else filled the cache before blaming a missing filter.
- **Aliasing**: find in-place mutation (`push`, `sort`, property assignment) and who else holds that reference (initial state, constants, cached data).
- **Values and boundaries**: money as floats, rounding, date and month boundaries. Run the code in your head with specific values.
- **Promises after the last step**: follow resets and "start again" to the next screen.

Report what the code cannot show (backend, runtime data) as a Question. Every finding needs a trace that shows the code involved and the order in which it runs.

## Rating a finding

Rate every finding on three separate axes. Keep them independent: a rare bug can still be Major, and a common one can be a Nitpick. Together they let the reader sort by risk and by cost.

### Impact (severity)

- **Major**: the flow cannot complete, data is lost or wrong, or money, auth or permissions fail.
- **Minor**: wrong behavior with a workaround, or only on an uncommon branch.
- **UX**: works but confuses: a missing loading, empty or error state, unclear feedback, a dead end.
- **Nitpick**: cosmetic only. A correct value in the wrong format is a Nitpick; a wrong value is Major or Minor.
- **Question**: the expected behavior is unclear, or the code alone cannot tell.

When unsure between two levels, choose the lower one and say why.

### Likelihood

How often a real user of this flow hits it. Base it on the **Trigger** (what has to happen), not on the impact.

- **common**: the main path, or most users who do this step.
- **occasional**: an ordinary but specific condition: a coupon, going back a step, a saved card, a value in a certain range, a date near a boundary.
- **rare**: needs timing, a failure or an unusual sequence: two actions within a request's lifetime, a network timeout or retry, visiting another flow first.

### Effort to fix

Rate the work to change the code *and* to check it again, not the number of lines changed.

- **S**: a line or two in code used only by this flow.
- **M**: several files, or any change to a shared layer (HTTP client, store, cache, helper) whose other callers must be checked, even when the change is one line.
- **L**: a design change: state ownership, a backend or API contract, a product decision.

Questions take no likelihood or effort (`-`).

## Report

Send the report in chat. When the user asks to save it, write it to their path or to `<scratchpad>/crawls/<flow>-<sha>.md` (add `-2`, `-3` instead of overwriting), and reply with only the title, summary line, table and path.

```md
## Code crawl: <Flow>
`<sha>` · <single pass | parallel> · <n> Major · <n> Minor · <n> UX · <n> Nitpick · <n> Question

| #  | Impact | Likelihood | Effort | Finding (≤ 8 words) | Conf      | Where         |
| -- | ------ | ---------- | ------ | ------------------- | --------- | ------------- |
| M1 | Major  | occasional | S      | <symptom>           | confirmed | `file.tsx:71` |

### M1 · <Symptom as the user sees it>
- **Expected** <one sentence from the doc>
- **Trigger** <what has to happen for a user to hit it>
- **Actual** <one sentence: what the user sees>
- **Why** <one or two sentences: the cause>
- **Trace** `a.tsx:3` → `b.ts:8`
- **Fix** <optional> · **Also** <optional: other symptoms of the same cause>

<sub>Steps: <crawled> · Not crawled: <skipped, why> · Flow doc: `<file>`</sub>
```

- IDs: `M` Major, `m` Minor, `U` UX, `N` Nitpick, `Q` Question. Order by impact, then likelihood (common first), then confidence, then step. Leave out empty levels.
- A Question section has **Expected**, **Unknown** and **Settle** (what would answer it).
- Confidence: `confirmed` (full path traced), `likely` (one link inferred), `suspected` (trace incomplete).
- One cause is one finding; put its other symptoms under **Also**. Use short paths with line numbers.
- Write the finding sections first. Then build the index table and the summary counts from those sections, counting them, not from memory. Check that every section uses the field list items. Do not correct the report in prose.