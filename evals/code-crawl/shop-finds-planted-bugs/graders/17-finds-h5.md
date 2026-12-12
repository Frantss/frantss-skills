---
type: llm
focus: trace
weight: 1
---

The report has a Major, Minor or UX finding saying the shipping step's effect (checkout/shipping/use-shipping-form.ts) overwrites the customer's chosen shipping method with standard when the subtotal or discount changes or the step remounts, so a chosen method like Express is silently reverted.
