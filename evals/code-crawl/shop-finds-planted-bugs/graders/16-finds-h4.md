---
type: llm
focus: trace
weight: 1
---

The report has a Major or Minor finding saying the cart page's checkout-store subscription is never cleaned up (checkout/cart/use-order-cleanup.ts), so when the order id is stored the stale handler clears the cart and the confirmation shows a wrong (for example $0.00) total.
