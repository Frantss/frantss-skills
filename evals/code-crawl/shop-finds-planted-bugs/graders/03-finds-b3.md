---
type: llm
focus: trace
weight: 1
---

The report has a Minor or Major finding saying an applied coupon is dropped when the customer goes back to the cart and continues, caused by the coupon field starting empty and continueToShipping clearing the stored code (checkout/coupon/use-coupon-form.ts).
