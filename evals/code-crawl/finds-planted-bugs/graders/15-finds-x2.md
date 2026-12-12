---
type: llm
focus: trace
weight: 1
---

The report has a Minor or Major finding saying a card is rejected as expired during its own expiry month, because validate-card.ts compares against the first day of the expiry month instead of the end of it.
