---
name: personas
description: Create, review and use behavioral user personas (synthetic users) that agents use to generate test cases and flow branches. Use when the user asks to create, write, review or update personas or synthetic users, or to evaluate, map, crawl or test a flow "as" a persona or "with personas".
---

# Personas

A persona exists to change what an agent tries. "A user buys a registration" produces one happy path. "Stacy, two boys aged 6 and 11, buys on her phone between practices" produces two participants in different age brackets, a second purchase right after the first, a saved card and an interrupted session. Write personas as sources of test cases, not as marketing profiles.

Every field must change the data an agent uses or the actions it takes. Include an age, a job or a location only when it changes behavior, and say how ("kids aged 6 and 11 → two age brackets, two prices"). Never use gender, ethnicity, religion or other protected traits as a driver, and never copy a real customer: no names, emails or records of real people.

## Storage

One card per persona in `docs/personas/<slug>.md` in the project repository, plus `docs/personas/README.md` with an index: name, goal, share of users, last reviewed. When the user names another location, use it.

## Create personas

1. **Learn the product from the code.** List the roles, the entities and how many a user can have (participants, items, saved cards, addresses), the money features (coupons, saved payment, subscriptions, refunds), and the flows. Write down the variation axes the code supports: quantities, repeat use, payment state, device, interruption and back navigation, timing, other flows visited first, roles.
2. **Ask what the user knows.** Real segments, analytics, support themes, sales notes. Ask for aggregates only ("about 30% of accounts have 2+ participants"), never individual users' data. When there is no data, say that shares will be estimates.
3. **Propose a cast.** Three to six personas that together cover the axes, each a realistic bundle of behaviors rather than one axis each. Show a coverage table (personas × axes) so gaps and overlaps are visible. Ask in batches of two or three questions; when the user cannot answer during the run, write the cards as drafts and end with at most three questions.
4. **Write the cards** with the template below.
5. **Check every card:**
   - each habit and each data point produces at least one scenario;
   - each scenario is a concrete sequence of actions, and every feature it uses exists in the product (cite `file:line` in Sources when you checked the code);
   - no scenario needs a feature the product does not have; record a missing feature under Open questions instead;
   - shares carry their basis: `data` (with the source), `estimate` or `guess`.

## Card template

```md
# <Name>: <one-line role>

- Goal: <what they are trying to get done, in their words>
- Share: <~n% of <users>> (data: <source> | estimate | guess)
- Data: <the shapes they bring: how many participants or items, saved cards, addresses, account state>
- Habits: <device · repeat or back-to-back use · back button · interruptions · how they pay>
- Constraints: <time, money, deadlines, accessibility, connectivity>

## Scenarios

- <concrete action sequence> → <what they expect to happen>

## Sources

- <analytics, tickets, interviews, code anchors, or "assumption">

## Open questions

- <what would change the card>

Last reviewed: <YYYY-MM-DD> against `<short sha>`
```

## Use a persona

When the user asks to work "as" a persona or "with personas" (in `user-flows`, `code-crawl`, a test plan or a review):

- Read the named cards, or all cards in `docs/personas/`.
- Turn their Data, Habits and Scenarios into extra branches and test cases, tagged with the persona's name.
- Rate likelihood for the persona and for users overall when they differ: "common for Stacy · rare overall".
- Act on the persona's data and habits. Do not role-play their voice.

Personas are used only when asked. Without that request, work as usual.

## Review personas

When the user asks for a review, or the product changed: check each scenario against the current code, flag scenarios whose features changed or no longer exist, and propose edits. Do not delete the user's content without asking. Update `Last reviewed` only on cards you checked.