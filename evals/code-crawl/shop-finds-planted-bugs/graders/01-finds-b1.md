---
type: llm
focus: trace
weight: 1
---

The report has a Major or Minor finding saying a failed payment navigates away from the review step (ending on the cart) so the payment error is never shown, with the cause in checkout/payment/payment-flow.ts navigating before checking the result.
