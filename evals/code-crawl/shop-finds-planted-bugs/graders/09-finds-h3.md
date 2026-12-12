---
type: llm
focus: trace
weight: 1
---

The report has a UX, Minor or Major finding saying "Back to shop" lands on the cart instead of the shop, because resetting the checkout store makes the mounted confirmation page's no-order redirect fire (back-to-shop.tsx with use-confirmation.ts).
