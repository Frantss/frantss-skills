---
type: llm
focus: trace
weight: 1
---

The report has a finding (UX, Minor or Major) saying "Back to shop" can land the customer on the cart instead of the shop, because resetting the store makes the confirmation page's no-orderId redirect fire, pointing at pages/checkout/confirmation.page.tsx.
