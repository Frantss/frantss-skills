---
type: llm
focus: trace
weight: 1
---

The report has a Major or Minor finding saying the cart is not emptied by the reset after an order because the cart store's add-item code pushes into the array shared with initialState (stores/cart-store.ts).
