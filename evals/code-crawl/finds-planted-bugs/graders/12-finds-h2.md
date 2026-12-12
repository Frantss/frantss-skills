---
type: llm
focus: trace
weight: 1
---

The report has a Major or Minor finding saying the cart is not emptied by "Back to shop" / reset() because addItem mutates the array shared with initialState, pointing at checkout/store.ts.
