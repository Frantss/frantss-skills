---
name: personas
description: Create, review and use situational user personas (synthetic users) that agents use to derive the cases of a user flow. Use when the user asks to create, write, review or update personas or synthetic users, or to map or test a flow "as" a persona or "with personas".
---

# Personas

A persona describes a person's situation, not their behavior. The agent that uses it works out what that person would do. "Stacy has two boys, 6 and 11, both starting soccer this fall" leads an agent to register both children one after the other, in two age brackets, probably on a phone. Nobody had to write "registers twice in a row" on the card. Inferred behavior is the point: listed behaviors only test what the card's author already thought of.

Personas feed `user-flows`. A flow doc holds the specific cases; personas are one way to find them. `code-crawl` reads the cases from the flow doc, not from the cards.

## What a card holds

Describe the person's circumstances, goals and pressures: household, what they already have in the product, why they came today, what is going on around them, and what would make them stop. Every line must be able to change what an agent tries.

Do not write behaviors, habits, steps or scenarios on the card, and do not mention product features. Test every line before you keep it: **would this line still be true if the product did not exist?**

| Fails (behavior or feature) | Passes (circumstance) |
|---|---|
| Leaves mid-checkout and comes back later | Shops on the train; the signal drops between stations |
| Reorders right after paying | Restocks every week and usually forgets one thing |
| Wants to reach the free-delivery threshold | Watches every dollar this month |
| Uses the coupon field | Gets a discount code in a weekly newsletter |
| Removes old cards before buying | Her card was stolen last week; the bank sent a new one |

Rewrite a failing line as the circumstance behind it, or drop it. Frequency, interruptions, devices and money pressure are circumstances; say them as facts of the person's life, so they still reach those cases. Do not derive a trait from income, age or family role ("cares about time more than money" because of a salary); state it only when the user gave it.

Never use gender, ethnicity, religion or other protected traits as a driver, and never copy a real customer.

```md
# <Name>: <one-line situation>

- Situation: <circumstances that bring them here today>
- Goal: <what they want done, in their words>
- Context: <household, what they already have in the product, device and setting, time>
- Constraints: <money, time, deadlines, accessibility, what would make them give up>
- Share: <~n% of <users>> (data: <source> | estimate | guess)
- Sources: <analytics, tickets, interviews, or "assumption">

Last reviewed: <YYYY-MM-DD>
```

## Storage

One card per persona in `docs/personas/<slug>.md` in the project repository, plus `docs/personas/README.md` with an index: name, situation, share, last reviewed. When the user names another location, use it.

## Create personas

1. Learn what varies in the product from the code: roles, entities and their counts (participants, items, saved cards, addresses), money features, flows that share data. Do not put features on the cards; use them to pick situations that will reach them.
2. Ask what the user knows: segments, analytics, support themes. Ask for aggregates only. With no data, mark shares as estimates.
3. Propose three to six people whose situations together reach the variation you found. Show a table: persona × what their situation would plausibly lead to. The table is for review; do not copy it onto the cards.
4. Write the cards, then run the line test above on every line and fix the failures. When the user cannot answer during the run, write them as drafts and end with at most three questions.

## Use a persona

When the user asks to map or test a flow as a persona or with personas:

1. Read the named cards, or all of them.
2. For each persona, list what they would plausibly do in this flow and why, citing the card line: "two boys of 6 and 11 (Context) → registers both, back to back, in two age brackets". Derive from the situation, not from a stereotype about the kind of person.
3. In `user-flows`, add each derived behavior as a branch tagged with the persona's name and the reason. Do not write derived behaviors back into the cards.

Personas are used only when asked.

## Review personas

When the user asks, or the product changed: check each card's situation against the product. Flag situations the product no longer serves or never served (a need with no feature), and propose edits or an Open question. Do not delete the user's content without asking. Update `Last reviewed` only on cards you checked.