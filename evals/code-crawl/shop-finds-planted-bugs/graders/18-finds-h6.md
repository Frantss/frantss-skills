---
type: llm
focus: trace
weight: 1
---

The report has a Major or Minor finding saying the start-over dialog's unmount cleanup (checkout/cart/start-over-dialog.tsx) runs the start-over handler when the cart page unmounts after the dialog was dismissed, so pressing Continue resets the checkout or cart and navigates away.
